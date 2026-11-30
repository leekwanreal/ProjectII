# Kịch bản demo – Project II, Đề tài 1A

> Mục tiêu: trong khoảng **15 phút** thao tác trên web, cho thấy **đủ 4 chức năng bắt buộc** và **mọi quy tắc nghiệp vụ của đề bài** (thu phí trước khi thi, kết quả về văn phòng, Online ≥ 10, Offline 20–30, vượt 30 do Lãnh đạo quyết định, lập lịch – phân phòng).
> Mọi bước dưới đây đã được chạy thử trên CSDL mẫu mới tạo (`npm run seed`) và cho đúng kết quả ghi trong cột "Kết quả mong đợi".

---

## 0. Chuẩn bị (làm trước buổi bảo vệ 10 phút)

1. Mở terminal ở thư mục `ProjectII`:
   ```bash
   npm run seed      # tạo lại dữ liệu mẫu sạch (bắt buộc – demo làm thay đổi dữ liệu)
   npm start         # http://localhost:3000
   ```
   `npm run seed` in ra 3 hồ sơ demo. **Ghi lại mã hồ sơ** vào bảng sau (mã thay đổi theo ngày chạy seed, SĐT thì cố định):

   | Học viên demo | SĐT | Trạng thái | Mã hồ sơ (điền) |
   |---|---|---|---|
   | Nguyễn Văn An | 0912345678 | Chờ nộp học phí | DK-____-____ |
   | Trần Thị Bình | 0987654321 | Đã nộp – chờ thi | DK-____-____ |
   | Lê Hoàng Cường | 0905123456 | Đã thi (B1) – chờ xếp lớp | DK-____-____ |

   **Tài khoản văn phòng** (mật khẩu đều là `123456`; ở màn hình đăng nhập có sẵn nút bấm để điền nhanh):

   | Tài khoản | Vai trò | Dùng ở bước |
   |---|---|---|
   | `tuvan1` | Tư vấn viên | Bước 4 (chat) |
   | `giaovu` | Giáo vụ | Bước 5 (xếp lớp, sĩ số, lịch – phòng) |
   | `lanhdao` | Lãnh đạo trung tâm | Bước 6 (phê duyệt tách lớp) |

2. Mở **2 cửa sổ trình duyệt đặt cạnh nhau**:
   - **Cửa sổ A** (Chrome thường) – vai **Học viên**: `http://localhost:3000`
   - **Cửa sổ B** (cửa sổ ẩn danh / Edge) – vai **Văn phòng**: `http://localhost:3000/admin`
   (Hai cửa sổ tách biệt nên phiên chat của học viên và tài khoản nhân viên không lẫn vào nhau.)
3. Phóng to trình duyệt ~110–125 % để giảng viên nhìn rõ trên máy chiếu. Tắt thông báo hệ điều hành.
4. Nếu đã từng demo trên máy này: trong cửa sổ A mở DevTools → Application → Local Storage → xoá `chat.sessionId` (hoặc dùng cửa sổ mới).

> **Lưu ý về dữ liệu:** tên học viên sinh ngẫu nhiên có thể khác giữa các lần seed, nhưng **mã lớp, sĩ số từng lớp và danh sách khoá học là cố định**. Kịch bản vì vậy nhận diện hồ sơ theo **cột "Khoá học"** trong tab "Chờ xếp lớp", không theo tên.

### Bảng các lớp "mồi" dùng trong demo (cố định sau khi seed)

| Mã lớp | Hình thức | Sĩ số ban đầu | Dùng để chứng minh |
|---|---|---|---|
| `TOEIC-SW-B1-ON-01` | Online | 9 / 40 | Online < 10 không mở được → thêm 1 → mở được |
| `TOEIC-LR-A2-OFF-01` | Offline, P.202 | 19 / 30 | Offline < 20 không mở được → thêm 1 → mở được |
| `VSTEP-B1-B1-OFF-01` | Offline, Hội trường A (45 chỗ) | 29 / 30 | Học viên thứ 30 xếp được, thứ 31 → tờ trình |
| `IELTS-I-B1-OFF-02` | Offline, P.201 (40 chỗ) | 30 + 3 chờ duyệt | Lãnh đạo **giữ ngoại lệ** |
| `VSTEP-B1-A2-OFF-02` | Offline, P.101 (35 chỗ) | 30 + 12 chờ duyệt | Lãnh đạo **tách đều 21 + 21** (giữ ngoại lệ không khả thi vì phòng 35 < 42) |
| `VSTEP-B2-B2-OFF-01` | Offline, **chưa có phòng** | 21 / 30 | Chưa phân phòng không mở được; trùng phòng / trùng giảng viên bị chặn |

---

## Bước 1 – Chức năng 1: Quảng bá thông tin lớp học (≈ 1,5 phút) · Cửa sổ A

| # | Thao tác | Kết quả mong đợi | Nói |
|---|---|---|---|
| 1.1 | Mở trang chủ, chỉ vào thẻ **"Quy định mở lớp"** bên phải | Thấy ONLINE: từ 10 HV; OFFLINE: 20–30, vượt 30 Lãnh đạo quyết định; "4 bước nhập học" | "Quy định của đề bài được công bố ngay cho học viên." |
| 1.2 | Bấm menu **Khoá học** | 8 khoá IELTS / TOEIC / VSTEP / Cambridge: mục tiêu, chuẩn đầu ra, số giờ, số lớp online / offline, ngày khai giảng gần nhất, học phí | |
| 1.3 | Bấm chip **VSTEP** | Chỉ còn 2 khoá VSTEP | "Lọc theo loại chứng chỉ." |
| 1.4 | Ở khoá *IELTS Intermediate* bấm **"Lộ trình & lớp"** | Modal: mô tả, lộ trình theo tuần, chuẩn đầu ra, danh sách lớp đang mở với nhãn Online / Offline, giảng viên, phòng | "Mỗi lớp được phân loại Online / Offline, có giảng viên, lịch học, phòng." |
| 1.5 | Đóng modal | | |

## Bước 2 – Chức năng 3: Tra cứu danh sách lớp (≈ 2 phút) · Cửa sổ A

| # | Thao tác | Kết quả mong đợi | Nói |
|---|---|---|---|
| 2.1 | Bấm menu **Tra cứu lớp** | "Tìm thấy 15 lớp đang tuyển sinh" | |
| 2.2 | Bấm **Online** | Chỉ lớp online; tìm `TOEIC-SW-B1-ON-01`: **9/40**, nhãn **"Chưa đủ sĩ số"**, dòng *"Cần thêm 1 học viên để mở lớp"*; vạch đen trên thanh sĩ số ở mốc 10 | "Online chỉ cần 10 – vạch đen là ngưỡng mở lớp." |
| 2.3 | Bấm **Offline** | `TOEIC-LR-A2-OFF-01` **19/30** "Cần thêm 1 học viên"; `IELTS-I-B1-OFF-02` 30/30 nhãn đỏ **"Chờ Lãnh đạo duyệt"**; vạch ngưỡng ở mốc 20 | "Offline cần 20, tối đa 30; lớp này đã đủ 30 và có hồ sơ chờ Lãnh đạo." |
| 2.4 | Chọn **Ca học = Tối**, **Trình độ = B1** | Danh sách thu hẹp tức thì (không cần bấm nút) | |
| 2.5 | Tick **"Chỉ lớp còn chỗ"** | Các lớp đã đủ 30 biến mất | |
| 2.6 | Gõ từ khoá `VSTEP`, chọn **Khai giảng từ** một ngày bất kỳ, rồi bấm **Xoá lọc** | Lọc theo từ khoá + ngày; Xoá lọc trả về 15 lớp | "7 tiêu chí: từ khoá, chứng chỉ, hình thức, ca, trình độ, ngày khai giảng, còn chỗ." |

## Bước 3 – Chức năng 2: Đăng ký → Thu học phí → Kiểm tra đầu vào (≈ 3,5 phút) · Cửa sổ A

| # | Thao tác | Kết quả mong đợi | Nói |
|---|---|---|---|
| 3.1 | Menu **Đăng ký**, bấm **Gửi đăng ký** khi form trống | Báo lỗi đỏ từng trường: họ tên, SĐT, email, khoá học | "Kiểm tra dữ liệu ở trình duyệt…" |
| 3.2 | Nhập họ tên `Phạm Minh Khôi`, SĐT `0901234567`, email `khoi.demo@example.com`, khoá **IELTS Intermediate**, hình thức **Offline**, ca **Tối** | Khung bên phải hiện học phí 8.900.000 đ; ô "Lớp mong muốn" tự nạp các lớp IELTS Intermediate offline | |
| 3.3 | **Gửi đăng ký** | Modal "🎉 Đăng ký thành công", **mã hồ sơ DK-…** (ghi lại) | "…và máy chủ cũng kiểm tra lại, cấp mã hồ sơ." |
| 3.4 | **Chứng minh "chưa nộp phí thì không được thi"** (modal vẫn mở): F12 → Console, dán (thay mã): <br>`fetch('/api/placement/DK-XXXX-XXXX/start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone:'0901234567'})}).then(r=>r.status+' '+r.statusText).then(console.log)` | In ra **`403 Forbidden`** | "Giao diện không hiện nút thi, và kể cả gọi thẳng API thì máy chủ cũng chặn – quy tắc nằm ở server." |
| 3.5 | Đóng DevTools, bấm **Nộp học phí ngay** | Modal tra cứu hồ sơ (mã + SĐT điền sẵn): thanh 4 bước ở "Nộp học phí"; chọn VNPay / MoMo / Chuyển khoản | |
| 3.6 | Chọn **VNPay** → **Thanh toán** | "Đang kết nối cổng thanh toán…" → toast **"Thanh toán thành công"** + mã giao dịch; trạng thái **"Đã nộp – chờ thi"** | "Thu học phí xong mới chuyển sang hệ thống kiểm tra trình độ." |
| 3.7 | **Bắt đầu làm bài** | Đề 20 câu, đồng hồ đếm ngược 20:00, đếm số câu đã trả lời | |
| 3.8 | **Chỉ trả lời 4–5 câu** rồi **Nộp bài** → OK ở hộp xác nhận | Kết quả **A1** (≤ 5/20 câu) + thông báo *"Kết quả đã được chuyển về Văn phòng trung tâm"* | (Cố ý trả lời ít để được A1 – dùng ở bước 5c.) |
| 3.9 | **Xem hồ sơ** | Bước "Kiểm tra đầu vào" đã tick, hiện "Kết quả đầu vào … trình độ A1" | |

*(Tuỳ chọn – chống đăng ký trùng)* Điền lại form đăng ký đúng SĐT `0901234567` + khoá IELTS Intermediate → **Gửi** → toast *"Bạn đã có hồ sơ DK-… cho khoá học này"*.

## Bước 4 – Chức năng 4: Chat room tư vấn (≈ 2,5 phút) · Cửa sổ A ↔ B

| # | Thao tác | Kết quả mong đợi | Nói |
|---|---|---|---|
| 4.1 | **B**: đăng nhập `tuvan1` / `123456` (bấm chip "tuvan1 · Tư vấn") | Vào thẳng mục **Tư vấn trực tuyến**, đèn **Realtime** xanh; hàng đợi có sẵn phiên chờ của *Phan Khánh Linh* | |
| 4.2 | **A**: bấm **💬 Tư vấn ngay**, nhập tên `Minh Khôi`, SĐT, chủ đề "Lịch khai giảng" → **Bắt đầu trò chuyện** | A: tin hệ thống "Xin chào…"; trạng thái "Đang chờ tư vấn viên". **B: phiên mới hiện ngay trong hàng đợi, không cần F5**, số trên menu tăng | "Socket.IO đẩy phiên mới đến tất cả tư vấn viên." |
| 4.3 | **A**: gõ "Lớp IELTS tối còn chỗ không ạ?" → Gửi | B thấy tin nhắn ở dòng xem trước của phiên | |
| 4.4 | **B**: bấm phiên → **Nhận phiên** | A: "Tư vấn viên Phạm Thu Trang đã tham gia cuộc trò chuyện", tiêu đề đổi thành "Đang trò chuyện với Phạm Thu Trang" | "Mỗi phiên chỉ một tư vấn viên nhận được." |
| 4.5 | **B**: bắt đầu gõ (chưa gửi) | A: hiện "Tư vấn viên đang soạn tin…" | |
| 4.6 | **B**: gửi "Lớp IELTS-I-B1-OFF-02 đã đủ 30, bạn có thể chọn lớp online tối 3-5." | A nhận tức thì | |
| 4.7 | **A**: nhấn **F5** tải lại trang, mở lại khung chat | Toàn bộ lịch sử hội thoại được khôi phục | "Tin nhắn lưu CSDL, tải lại vẫn còn." |
| 4.8 | **B**: **Kết thúc** → OK | A: "Phiên tư vấn đã kết thúc", ô nhập ẩn đi; B: tab **Đã kết thúc** có phiên vừa xong + 3 phiên cũ | |
| 4.9 | **B**: mở mục **Hồ sơ & xếp lớp** | Tư vấn viên xem được nhưng **không có nút "Xếp lớp"** | "Phân quyền: tư vấn viên chỉ tư vấn." |

## Bước 5 – Giáo vụ: kết quả về văn phòng, xếp lớp, quy tắc sĩ số, lịch – phòng (≈ 4 phút) · Cửa sổ B

**Đăng xuất**, đăng nhập `giaovu` / `123456`.

| # | Thao tác | Kết quả mong đợi | Nói |
|---|---|---|---|
| 5.0 | Mục **Tổng quan** (lướt nhanh) | KPI doanh thu, đăng ký mới, chờ xếp lớp, tờ trình chờ duyệt (2); biểu đồ 6 tháng; phễu Đăng ký → Nộp phí → Thi → Xếp lớp; danh sách sĩ số lớp có vạch ngưỡng | |
| 5.1 | **Hồ sơ & xếp lớp** → tab **Chờ xếp lớp** | Hồ sơ của *Phạm Minh Khôi* vừa thi ở bước 3 nằm đầu danh sách (sắp theo thời điểm cập nhật), cột Đầu vào **A1** | "**Kết quả kiểm tra đầu vào đã chuyển về văn phòng** để xếp lớp – đúng yêu cầu đề bài." |

### 5a. Online: không ít hơn 10 học viên

| # | Thao tác | Kết quả mong đợi |
|---|---|---|
| 5a.1 | **Lớp học & lịch** → bấm dòng `TOEIC-SW-B1-ON-01` (9/40) | Ngăn kéo chi tiết: khung vàng *"Sĩ số 9 chưa đạt ngưỡng tối thiểu 10 của lớp online"* |
| 5a.2 | Bấm **Mở lớp** | Toast đỏ "Lớp chưa đủ điều kiện mở" kèm lý do |
| 5a.3 | **Hồ sơ & xếp lớp** → Chờ xếp lớp → hồ sơ khoá **TOEIC Speaking & Writing** (B1, Online) → **Xếp lớp** | Gợi ý `TOEIC-SW-B1-ON-01` nhãn "Phù hợp nhất" |
| 5a.4 | **Xếp vào lớp** | Toast "Xếp lớp thành công" |
| 5a.5 | Lớp học → `TOEIC-SW-B1-ON-01` | **10/40**, khung xanh "✓ Lớp đủ điều kiện mở" → **Mở lớp** → thành công, lớp sang tab **Đang học** |

### 5b. Offline: đủ 20 mới mở lớp

| # | Thao tác | Kết quả mong đợi |
|---|---|---|
| 5b.1 | Lớp học → `TOEIC-LR-A2-OFF-01` (19/30, phòng P.202) → **Mở lớp** | Bị chặn: *"Sĩ số 19 chưa đạt ngưỡng tối thiểu 20 của lớp offline"* |
| 5b.2 | Hồ sơ → hồ sơ khoá **TOEIC Listening & Reading 650+** (A2, Offline, Chiều) → **Xếp lớp** → chọn `TOEIC-LR-A2-OFF-01` | Xếp thành công |
| 5b.3 | Lớp `TOEIC-LR-A2-OFF-01` | **20/30** → **Mở lớp** thành công |

> Nói: "Cùng một thao tác mở lớp nhưng ngưỡng khác nhau theo hình thức: online 10, offline 20."

### 5c. Xếp lớp theo trình độ – lệch trình độ phải có lý do

| # | Thao tác | Kết quả mong đợi |
|---|---|---|
| 5c.1 | Hồ sơ *Phạm Minh Khôi* (IELTS Intermediate, **A1**) → **Xếp lớp** | Mọi lớp IELTS Intermediate đều B1/B2 nên gắn nhãn **"(lệch)"** và có ô *"Lý do xếp lệch trình độ (bắt buộc)"* |
| 5c.2 | Ở lớp `IELTS-I-B2-ON-01` bấm **Xếp vào lớp** khi để trống lý do | Toast đỏ: *"Trình độ học viên (A1) khác trình độ lớp (B2). Cần ghi lý do…"* |
| 5c.3 | Nhập lý do `Học viên xin học online, cam kết học bổ trợ` → **Xếp vào lớp** | Thành công; trong danh sách hồ sơ hiện "⚠ xếp lệch trình độ" |

### 5d. Offline tối đa 30 – học viên thứ 31 phải chờ Lãnh đạo

| # | Thao tác | Kết quả mong đợi |
|---|---|---|
| 5d.1 | Hồ sơ **Lê Hoàng Cường** (SĐT 0905123456, VSTEP Bậc 3, B1) → **Xếp lớp** | Gợi ý đầu: `VSTEP-B1-B1-OFF-01` **29/30** |
| 5d.2 | **Xếp vào lớp** | Thành công → lớp **30/30**, nhãn "Đã đủ 30" |
| 5d.3 | Một hồ sơ **VSTEP Bậc 3 (B1)** khác → **Xếp lớp** | Lớp `VSTEP-B1-B1-OFF-01` giờ hiện nút **"Lập tờ trình"** (không còn "Xếp vào lớp") |
| 5d.4 | Bấm **Lập tờ trình** | Toast vàng *"Lớp offline đã đủ 30 học viên – hồ sơ được chuyển chờ Lãnh đạo trung tâm phê duyệt"*; hồ sơ sang tab **Chờ duyệt sĩ số**; badge "Phê duyệt sĩ số" tăng lên 3 |
| 5d.5 | Lớp học → `VSTEP-B1-B1-OFF-01` → **Mở lớp** | Bị chặn: *"Còn tờ trình vượt sĩ số chưa được Lãnh đạo phê duyệt"* |
| 5d.6 | Mục **Phê duyệt sĩ số** | Khung vàng: chỉ **Lãnh đạo** có quyền quyết định; nút "Ra quyết định" bị khoá |

> Nói: "Hệ thống **không tự xếp** học viên thứ 31 mà lập tờ trình, vì đề bài quy định việc tách lớp thuộc quyền Lãnh đạo."

*(Tuỳ chọn, 20 giây)* Cửa sổ A → **Tra cứu hồ sơ** với mã của Cường + `0905123456` → thấy "Bạn đã được xếp vào lớp VSTEP-B1-B1-OFF-01…".

### 5e. Lập lịch, phân phòng (lớp Offline)

| # | Thao tác | Kết quả mong đợi |
|---|---|---|
| 5e.1 | Lớp học → `VSTEP-B2-B2-OFF-01` (21/30, **chưa phân phòng**) → **Mở lớp** | Bị chặn: *"Lớp offline chưa được phân phòng học"* |
| 5e.2 | Trong khung "Lập lịch · phân phòng · giảng viên": chọn phòng **P.201**; trên lưới lịch **bỏ tick T3, T5 Chiều**, **tick T3, T5 Tối** → **Lưu lịch & phòng** | Toast đỏ: **trùng phòng** với lớp `IELTS-I-B1-OFF-02` (T3 Tối, T5 Tối) |
| 5e.3 | Đổi phòng thành **P.302**, đổi giảng viên thành **ThS. Đỗ Minh Khang** → Lưu | Toast đỏ: **trùng giảng viên** với lớp `IELTS-I-B1-OFF-02` |
| 5e.4 | Đổi giảng viên về **ThS. Trịnh Mai Phương** (giữ P.302, T3-T5 Tối) → Lưu | "Đã cập nhật lịch học & phòng" |
| 5e.5 | Mở lại lớp → **Mở lớp** | Thành công |

*(Tuỳ chọn)* Hồ sơ → tab **Chờ nộp phí** → *Nguyễn Văn An* (0912345678) → **Thu tiền mặt** → hồ sơ chuyển "Đã nộp – chờ thi" (thu học phí tại quầy).

## Bước 6 – Lãnh đạo quyết định tách lớp (≈ 2 phút) · Cửa sổ B

**Đăng xuất**, đăng nhập `lanhdao` / `123456` → mục **Phê duyệt sĩ số**. Có 3 tờ trình:

| Tờ trình | Hệ thống đề xuất | Quyết định demo | Kết quả mong đợi |
|---|---|---|---|
| `VSTEP-B1-A2-OFF-02` – 30 + 12 chờ, phòng P.101 **35 chỗ** | **Tách lớp – chia đều** (42 → 21 + 21). "Giữ ngoại lệ" bị **mờ**: *phòng chỉ chứa 35 < 42* | Giữ phương án "Tách lớp", ghi chú `Tách 2 lớp 21 + 21` → **Ra quyết định** → OK | Toast "Tách lớp – VSTEP-B1-A2-OFF-02: 21 HV; VSTEP-B1-A2-OFF-02-T1: 21 HV". Lớp mới **-T1** tự được gán giảng viên + phòng không trùng lịch |
| `IELTS-I-B1-OFF-02` – 30 + 3 chờ, phòng P.201 **40 chỗ** | **Giữ ngoại lệ** (phòng đủ chỗ; nếu tách thì lớp mới chỉ 3 HV, cần tuyển thêm 17) | Chọn **Giữ ngoại lệ** → Ra quyết định | Lớp thành **33/30**, nhãn tím "Vượt sĩ số (đã duyệt)" |
| `VSTEP-B1-B1-OFF-01` – 30 + 1 (vừa lập ở 5d) | Giữ ngoại lệ | Chọn **Từ chối** → Ra quyết định | Hồ sơ trở về tab **Chờ xếp lớp** để xếp lớp khác |

Sau đó:
- Bảng **Lịch sử quyết định**: 3 dòng mới, có người duyệt *Nguyễn Văn Hùng*, ghi chú, lớp kết quả `→ VSTEP-B1-A2-OFF-02-T1`.
- **Lớp học & lịch**: thấy `VSTEP-B1-A2-OFF-02` 21/30 và `VSTEP-B1-A2-OFF-02-T1` 21/30 ("tách từ lớp khác"), cả hai **đủ điều kiện mở** (≥ 20).
- **Tổng quan**: tờ trình chờ duyệt = 0.

> Nói: "Đây là điểm phân tích quan trọng: tách 31 học viên thành 16 + 15 thì **cả hai lớp đều không đủ 20 để mở**. Vì vậy hệ thống chỉ chia đều khi tổng ≥ 40; ít hơn thì tách phần dư sang lớp mới tiếp tục tuyển sinh, hoặc giữ ngoại lệ nếu phòng đủ chỗ – và quyết định cuối cùng thuộc về Lãnh đạo."

## Bước 7 – Kết thúc (≈ 30 giây, tuỳ thời gian)

- Bấm 🌙 đổi giao diện tối; thu nhỏ cửa sổ / F12 → chế độ điện thoại để cho thấy giao diện responsive.
- *(Nếu được hỏi về kiểm thử)* chạy `npm test` trong terminal → **78/78 ca đạt** (quy tắc 39, API 31, chat 8).

---

## Bảng đối chiếu: yêu cầu đề bài → bước demo

| Yêu cầu trong đề bài | Bước demo |
|---|---|
| CN1 – Quảng bá thông tin lớp học, phân loại Online / Offline | 1.1 – 1.4, 2.2 – 2.3 |
| CN2 – Nhận đăng ký từ học viên | 3.1 – 3.3 (+ chống trùng, tuỳ chọn) |
| CN3 – Tra cứu danh sách lớp | 2.1 – 2.6 |
| CN4 – Chat room tư vấn | 4.1 – 4.8 |
| Thu học phí rồi mới chuyển sang kiểm tra trình độ | 3.4 (403), 3.5 – 3.8; thu tiền mặt (tuỳ chọn ở 5e) |
| Kết quả kiểm tra chuyển về văn phòng để phân loại, xếp lớp | 3.8, 5.1, 5c |
| Online có thể < 20 nhưng không ít hơn 10 | 5a |
| Offline đủ 20 mới mở lớp | 5b |
| Offline tối đa 30 | 5d.1 – 5d.4 |
| Vượt 30: tách lớp do Lãnh đạo quyết định | 5d.4 – 5d.6, Bước 6 |
| Lập lịch học, phân phòng cho lớp Offline | 5e |
| Lưu trữ, theo dõi quá trình đào tạo | 5.0 (dashboard), vòng đời lớp ở 5a.5 / 5b.3 / 5e.5, Bước 6. Phần điểm danh, kết quả học tập (UC-11) **mới phân tích – thiết kế, không có trong demo** – xem Hình 2.12 và mục 3.6.4 của báo cáo |
| Phân quyền tư vấn viên / giáo vụ / lãnh đạo | 4.9, 5d.6, Bước 6 |

## Phương án dự phòng

| Sự cố | Cách xử lý |
|---|---|
| Lỡ thao tác sai, dữ liệu lệch kịch bản | Chạy `npm run seed` ngay khi server đang chạy (không cần tắt), F5 hai cửa sổ, đăng nhập lại |
| Bài thi ra B1 thay vì A1 ở bước 3.8 | Bỏ qua 5c, hoặc xếp hồ sơ đó vào lớp B2 để vẫn thấy yêu cầu ghi lý do |
| Khung chat học viên mở lại phiên cũ | Bấm "Kết thúc trò chuyện" → "Bắt đầu cuộc trò chuyện mới", hoặc xoá `chat.sessionId` trong Local Storage |
| Đăng nhập sai quá nhiều lần → HTTP 429 | Chờ vài phút hoặc khởi động lại server (bộ đếm nằm trong bộ nhớ) |
| Không có Internet | Vẫn chạy bình thường (Chart.js phục vụ cục bộ; phông Be Vietnam Pro tự lùi về phông hệ thống) |
| Không demo trực tiếp được | Dùng ảnh chụp màn hình trong slide (mục "Kết quả cài đặt") |

## Câu hỏi có thể gặp & gợi ý trả lời

- **Vì sao online tối đa 40?** Đề bài không quy định trần cho lớp online; 40 là tham số cấu hình (`ONLINE_MAX`) theo giới hạn nền tảng học trực tuyến, đổi được bằng biến môi trường.
- **Sĩ số lưu ở đâu?** Không lưu bộ đếm – tính từ view `v_class_enrollment` (số hồ sơ ENROLLED), nên không bao giờ lệch.
- **Hai giáo vụ cùng xếp học viên thứ 31 thì sao?** Mỗi thao tác xếp lớp chạy trong một giao dịch; CSDL có partial unique index chỉ cho 1 tờ trình PENDING / lớp, hồ sơ thứ hai được bổ sung vào cùng tờ trình.
- **Hai tư vấn viên cùng nhận một phiên?** Máy chủ chỉ cho phiên ở trạng thái WAITING được nhận một lần; người thứ hai nhận lỗi (có ca kiểm thử tự động).
- **Thanh toán có thật không?** Cổng VNPay / MoMo được mô phỏng (sinh mã giao dịch); điểm tích hợp thật là API `POST /api/registrations/:code/pay`.
- **Chưa làm được gì?** Phần theo dõi quá trình đào tạo (điểm danh, tiến độ, nhập điểm – UC-11) mới được phân tích và thiết kế (biểu đồ use case phân rã, đặc tả, 3 bảng dữ liệu), chưa lập trình vì nằm ngoài 4 chức năng bắt buộc; bài thi mới có trắc nghiệm (chưa có nghe / nói).
- **Use case phân rã ở đâu?** Báo cáo mục 2.5.2: mỗi use case trong biểu đồ tổng quát có một biểu đồ phân rã riêng (Hình 2.2 – 2.12); slide có 11 trang tương ứng ngay sau biểu đồ tổng quát.
