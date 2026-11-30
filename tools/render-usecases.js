// Vẽ biểu đồ use case theo ký hiệu UML (tác nhân hình người, use case hình elip, khung hệ thống,
// «include» / «extend» nét đứt) từ đặc tả docs/diagrams/src/usecases.json -> docs/diagrams/png/uc_*.png.
// Bố cục theo cột, đường nối chỉ chạy trong khoảng trống giữa các cột nên không đè qua use case khác:
//   [tác nhân] | [use case gốc] | [use case con] | [use case con cấp 2] | [tác nhân]
// Dùng: node tools/render-usecases.js [bộ lọc tên file]
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const ROOT = path.join(__dirname, '..');
const SPEC = path.join(ROOT, 'docs', 'diagrams', 'src', 'usecases.json');
const OUT = path.join(ROOT, 'docs', 'diagrams', 'png');

// Hàm này chạy trong trình duyệt để đo được bề rộng chữ thật.
function build(spec, actorNames) {
  const FONT = '15px Arial';
  const ctx = document.createElement('canvas').getContext('2d');
  const measure = (s, font = FONT) => { ctx.font = font; return ctx.measureText(s).width; };
  const wrap = (text, maxW, font = FONT) => {
    const lines = []; let cur = '';
    for (const w of text.split(' ')) {
      const t = cur ? cur + ' ' + w : w;
      if (cur && measure(t, font) > maxW) { lines.push(cur); cur = w; } else cur = t;
    }
    if (cur) lines.push(cur);
    return lines;
  };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const LH = 19;

  // ---- nút và quan hệ
  const nodes = {};
  const cols = [[], [], []];
  const rels = [];
  if (spec.overview) {
    for (const [id, label, cls] of spec.nodes) { nodes[id] = { id, label, cls: cls || 'uc', col: 0 }; cols[0].push(nodes[id]); }
  } else {
    nodes.M = { id: 'M', label: spec.title, cls: 'main', col: 0 }; cols[0].push(nodes.M);
    for (const [id, label, rel, base = 'M', cls] of spec.subs) {
      const col = base === 'M' ? 1 : 2;
      nodes[id] = { id, label, cls: cls || 'uc', col }; cols[col].push(nodes[id]);
      rels.push(rel === 'i' ? { from: base, to: id, type: 'include' } : { from: id, to: base, type: 'extend' });
    }
    for (const [from, to, rel] of spec.extra || []) rels.push(rel === 'i' ? { from, to, type: 'include' } : { from, to, type: 'extend' });
  }
  for (const n of Object.values(nodes)) {
    const bold = n.cls === 'main' || n.cls === 'core';
    n.font = (bold ? 'bold ' : '') + FONT;
    n.lines = wrap(n.label, spec.overview ? 260 : (n.col === 0 ? 170 : 220), n.font);
    const w = Math.max(...n.lines.map((l) => measure(l, n.font)));
    n.rx = Math.max(62, (w / 2) * 1.28 + 12);
    n.ry = Math.max(26, ((n.lines.length * LH) / 2) * 1.5 + 9);
  }
  // Các elip trong cùng một cột rộng bằng nhau -> mép trái/phải thẳng hàng, đường nối gặp elip ở đúng mép
  const colW = cols.map((c) => (c.length ? Math.max(...c.map((n) => n.rx)) : 0));
  for (const n of Object.values(nodes)) n.rx = colW[n.col];

  // ---- toạ độ
  const GAP = 20, TOP = 62, AX = 78;
  const stack = (list, y0) => { let y = y0; for (const n of list) { n.y = y + n.ry; y += n.ry * 2 + GAP; } return y - GAP; };
  let bottom;
  if (spec.overview) bottom = stack(cols[0], TOP);
  else {
    bottom = stack(cols[1], TOP);
    nodes.M.y = (TOP + bottom) / 2;
    for (const n of cols[2]) { // ngang hàng với (trung bình) các use case cột 1 liên quan
      const ys = rels.filter((r) => r.from === n.id || r.to === n.id).map((r) => nodes[r.from === n.id ? r.to : r.from]).filter((m) => m.col === 1).map((m) => m.y);
      n.y = ys.reduce((a, b) => a + b, 0) / ys.length;
    }
    cols[2].sort((a, b) => a.y - b.y);
    for (let i = 1; i < cols[2].length; i++) {
      const min = cols[2][i - 1].y + cols[2][i - 1].ry + cols[2][i].ry + GAP;
      if (cols[2][i].y < min) cols[2][i].y = min;
    }
    for (const n of cols[2]) bottom = Math.max(bottom, n.y + n.ry);
  }
  const span = bottom - TOP;
  const gap01 = Math.max(175, span * 0.3);          // cột gốc – cột con: đủ rộng để các tia không quá dốc
  const x0 = AX + 125 + colW[0];
  const x1 = x0 + colW[0] + (cols[1].length ? gap01 + colW[1] : 0);
  const x2 = x1 + colW[1] + (cols[2].length ? 150 + colW[2] : 0);
  cols[0].forEach((n) => { n.x = x0; }); cols[1].forEach((n) => { n.x = x1; }); cols[2].forEach((n) => { n.x = x2; });
  const lastX = cols[2].length ? x2 + colW[2] : cols[1].length ? x1 + colW[1] : x0 + colW[0];

  // ---- tác nhân: y = trung bình các use case liên kết, giãn cách tối thiểu, giữ nhóm cân đối
  const place = (list, x) => {
    const acts = (list || []).map(([key, to]) => ({ key, to, x, name: actorNames[key], y: to.map((id) => nodes[id].y).reduce((a, b) => a + b, 0) / to.length }));
    if (!acts.length) return acts;
    acts.sort((a, b) => a.y - b.y);
    const want = acts.reduce((t, a) => t + a.y, 0) / acts.length;
    for (let i = 1; i < acts.length; i++) if (acts[i].y < acts[i - 1].y + 150) acts[i].y = acts[i - 1].y + 150;
    const shift = want - acts.reduce((t, a) => t + a.y, 0) / acts.length;
    const minY = Math.min(...acts.map((a) => a.y + shift));
    for (const a of acts) a.y += shift + Math.max(0, 110 - minY);
    return acts;
  };
  const left = place(spec.left, AX);
  const right = place(spec.right, lastX + 160);
  for (const a of [...left, ...right]) bottom = Math.max(bottom, a.y + 80);
  const W = right.length ? lastX + 160 + 95 : lastX + 46;
  const H = bottom + 34;

  // ---- vẽ
  const edgePt = (n, tx, ty) => { // giao điểm của elip n với tia hướng về (tx, ty)
    const dx = tx - n.x, dy = ty - n.y;
    const t = 1 / Math.sqrt((dx / n.rx) ** 2 + (dy / n.ry) ** 2);
    return [n.x + dx * t, n.y + dy * t];
  };
  const back = [], front = [];
  const bx = x0 - colW[0] - 30, bw = lastX + 30 - bx;
  back.push(`<rect x="${bx}" y="14" width="${bw}" height="${H - 28}" rx="6" fill="#F8FAFD" stroke="#5B6B86" stroke-width="1.6"/>`);
  back.push(`<text x="${bx + bw / 2}" y="38" text-anchor="middle" class="sys">${esc(spec.overview ? spec.title : 'Hệ thống quản lý trung tâm luyện thi ngoại ngữ')}</text>`);

  // liên kết tác nhân – use case (nét liền): gặp elip ở mép trái (tác nhân bên trái) hoặc mép phải
  const assoc = (a, side) => {
    const ax = a.x + side * 19, ay = a.y - 6;
    for (const id of a.to) {
      const n = nodes[id];
      // use case gốc đứng một mình trong cột thì nối theo hướng tia cho tự nhiên
      const [px, py] = cols[n.col].length === 1 ? edgePt(n, ax, ay) : [n.x - side * n.rx, n.y];
      back.push(`<line x1="${ax}" y1="${ay}" x2="${px}" y2="${py}" class="assoc"/>`);
    }
  };
  left.forEach((a) => assoc(a, 1)); right.forEach((a) => assoc(a, -1));

  // «include» / «extend» (nét đứt, mũi tên hở): luôn đi từ mép phải cột trước sang mép trái cột sau
  for (const r of rels) {
    const a = nodes[r.from], b = nodes[r.to];
    const [lo, hi] = a.col < b.col ? [a, b] : [b, a];            // lo: cột bên trái, hi: cột bên phải
    const hx = hi.x - hi.rx, hy = hi.y;
    const [lx0, ly0] = lo.col === 0 ? edgePt(lo, hx, hy) : [lo.x + lo.rx, lo.y];
    const [sx, sy, ex, ey] = a === lo ? [lx0, ly0, hx, hy] : [hx, hy, lx0, ly0];
    back.push(`<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" class="dep" marker-end="url(#open)"/>`);
    // nhãn: nằm trong khoảng trống giữa hai cột, cách mép cột bên phải một khoảng cố định
    const t = lo.col === 0 ? Math.min(0.5, 62 / (hx - lx0)) : 0.5;
    const tx = hx + (lx0 - hx) * t, ty = hy + (ly0 - hy) * t;
    const text = `«${r.type}»`;
    const tw = measure(text, '13px Arial') + 8;
    front.push(`<rect x="${tx - tw / 2}" y="${ty - 10}" width="${tw}" height="19" fill="#F8FAFD"/><text x="${tx}" y="${ty + 4}" text-anchor="middle" class="st">${text}</text>`);
  }

  const FILL = { main: ['#FFF4D6', '#C9A227', 2.2], core: ['#FFF4D6', '#C9A227', 2.2], rule: ['#FDECEC', '#B3261E', 1.6], other: ['#F1F2F4', '#6B7280', 1.6], uc: ['#EAF1FB', '#1F4E8C', 1.6] };
  for (const n of Object.values(nodes)) {
    const [fill, stroke, sw] = FILL[n.cls] || FILL.uc;
    front.push(`<ellipse cx="${n.x}" cy="${n.y}" rx="${n.rx}" ry="${n.ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${n.cls === 'other' ? ' stroke-dasharray="6 4"' : ''}/>`);
    const y0 = n.y - ((n.lines.length - 1) * LH) / 2 + 5;
    front.push(`<text text-anchor="middle" style="font:${n.font}">${n.lines.map((l, i) => `<tspan x="${n.x}" y="${y0 + i * LH}">${esc(l)}</tspan>`).join('')}</text>`);
  }
  for (const a of [...left, ...right]) {
    const { x, y } = a;
    front.push(`<g class="actor"><circle cx="${x}" cy="${y - 34}" r="9.5"/><line x1="${x}" y1="${y - 24}" x2="${x}" y2="${y + 4}"/><line x1="${x - 17}" y1="${y - 13}" x2="${x + 17}" y2="${y - 13}"/><line x1="${x}" y1="${y + 4}" x2="${x - 14}" y2="${y + 26}"/><line x1="${x}" y1="${y + 4}" x2="${x + 14}" y2="${y + 26}"/></g>`);
    const lines = wrap(a.name, 130, 'bold 14.5px Arial');
    // nền trắng sau tên tác nhân để đường nối đi ngang qua không làm khó đọc
    const nw = Math.max(...lines.map((l) => measure(l, 'bold 14.5px Arial'))) + 10;
    front.push(`<rect x="${x - nw / 2}" y="${y + 32}" width="${nw}" height="${lines.length * 18 + 4}" fill="#fff"/>`);
    front.push(`<text text-anchor="middle" class="an">${lines.map((l, i) => `<tspan x="${x}" y="${y + 46 + i * 18}">${esc(l)}</tspan>`).join('')}</text>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs><marker id="open" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="11" markerHeight="11" orient="auto"><path d="M1,1 L11,6 L1,11" fill="none" stroke="#33415C" stroke-width="1.5"/></marker></defs>
  <style>
    text { font-family: Arial, Helvetica, sans-serif; fill: #14213D; }
    .sys { font: bold 15.5px Arial; }
    .st { font: 13px Arial; fill: #33415C; }
    .an { font: bold 14.5px Arial; }
    .assoc { stroke: #33415C; stroke-width: 1.5; }
    .dep { stroke: #33415C; stroke-width: 1.3; stroke-dasharray: 6 4; fill: none; }
    .actor circle, .actor line { stroke: #14213D; stroke-width: 2.2; fill: none; }
    .actor circle { fill: #fff; }
  </style>
  ${back.join('\n  ')}
  ${front.join('\n  ')}</svg>`;
}

(async () => {
  const data = JSON.parse(fs.readFileSync(SPEC, 'utf8'));
  const filter = process.argv[2] || '';
  const specs = data.diagrams.filter((d) => d.file.includes(filter));
  const exe = ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'].find((p) => fs.existsSync(p));
  const browser = await puppeteer.launch({ executablePath: exe, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1800, height: 1200, deviceScaleFactor: 2.5 });
  fs.mkdirSync(OUT, { recursive: true });
  for (const spec of specs) {
    await page.setContent('<body style="margin:0;background:#fff"></body>');
    const svg = await page.evaluate(build, spec, data.actors);
    await page.setContent(`<body style="margin:0;background:#fff">${svg}</body>`);
    await (await page.$('svg')).screenshot({ path: path.join(OUT, `${spec.file}.png`) });
    console.log('✔', spec.file);
  }
  await browser.close();
  console.log(`Đã vẽ ${specs.length} biểu đồ use case.`);
})().catch((e) => { console.error(e); process.exit(1); });
