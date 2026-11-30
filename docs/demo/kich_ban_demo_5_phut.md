# Kịch bản demo 5 phút – Project II, Đề tài 1A

> Bản rút gọn của [kich_ban_demo.md](kich_ban_demo.md) (bản 15 phút). Trong 5 phút cho thấy **đủ 4 chức năng bắt buộc** và chuỗi nghiệp vụ chính của đề bài: đăng ký → nộp học phí → kiểm tra đầu vào → kết quả về văn phòng → xếp lớp → vượt 30 thì Lãnh đạo quyết định tách lớp.
> 5 phút chỉ đủ khi **không phải gõ và không phải đăng nhập trong lúc demo**, nên phần chuẩn bị ở mục 0 là bắt buộc.

## 0. Chuẩn bị trước khi gặp cô (khoảng 5 phút)

1. Terminal ở thư mục `ProjectII`:
   ```bash
   npm run seed      # bắt buộc: demo làm thay đổi dữ liệu
   npm start         # http://localhost:3000
   ```
2. Mở sẵn **4 cửa sổ**, mỗi cửa sổ một vai. Tài khoản nhân viên lưu theo trình duyệt, nên mỗi vai phải ở một trình duyệt hoặc chế độ ẩn danh riêng:

   | Cửa sổ | Trình duyệt | Địa chỉ | Đăng nhập (mật khẩu `123456`) | Để sẵn ở |
   |---|---|---|---|---|
   | **A – Học viên** | Chrome thường | `localhost:3000` | – | Đầu trang chủ |
   | **B – Tư vấn viên** | Chrome ẩn danh | `localhost:3000/admin` | `tuvan1` | Mục **Tư vấn trực tuyến** |
   | **C – Giáo vụ** | Edge thường | `localhost:3000/admin` | `giaovu` | Mục **Tổng quan** |
   | **D – Lãnh đạo** | Edge InPrivate | `localhost:3000/admin` | `lanhdao` | Mục **Tổng quan** |

   Đặt A và B cạnh nhau (dùng cho chat). C và D để ở **Tổng quan**: khi demo bấm sang mục khác thì trang mới nạp dữ liệu mới nhất.
3. Ở cửa sổ A, kéo xuống form **Đăng ký** và **gõ sẵn** (chưa bấm gửi): họ tên `Phạm Minh Khôi`, SĐT `0901234567`, email `khoi.demo@example.com`. Sau đó kéo lại lên đầu trang. **Không F5 cửa sổ A** sau bước này, nếu F5 thì phải gõ lại.
4. Phóng to trình duyệt 110–125 %.

Nếu chỉ dùng được 2 cửa sổ: ở cửa sổ văn phòng bấm **Đăng xuất** rồi bấm ô tài khoản có sẵn trên màn hình đăng nhập để đổi vai. Mỗi lần đổi mất khoảng 10 giây, khi đó bỏ bước 1.3.

## Trình tự demo

| Thời gian | Phần | Cửa sổ |
|---|---|---|
| 0:00 – 0:30 | 1. Quảng bá lớp học (CN1) | A |
| 0:30 – 1:10 | 2. Tra cứu danh sách lớp (CN3) | A |
| 1:10 – 2:20 | 3. Đăng ký → nộp học phí → kiểm tra đầu vào (CN2) | A |
| 2:20 – 3:15 | 4. Chat tư vấn (CN4) | A ↔ B |
| 3:15 – 4:15 | 5. Giáo vụ xếp lớp, học viên thứ 31 | C |
| 4:15 – 5:00 | 6. Lãnh đạo quyết định tách lớp | D |

### 1. Quảng bá lớp học – CN1 (30 giây) · Cửa sổ A

| # | Thao tác | Trên màn hình | Nói |
|---|---|---|---|
| 1.1 | Chỉ vào thẻ **"Quy định mở lớp"** ở trang chủ | Online từ 10 học viên; Offline 20–30, vượt 30 do Lãnh đạo quyết định | "Quy định mở lớp của đề bài được công bố ngay trên trang chủ." |
| 1.2 | Menu **Khoá học** | 8 khoá IELTS / TOEIC / VSTEP / Cambridge kèm học phí, số lớp Online / Offline | |
| 1.3 | Ở một khoá bấm **"Lộ trình & lớp"**, rồi đóng | Lộ trình, các lớp đang mở có nhãn Online / Offline, giảng viên, lịch học, phòng | "Mỗi lớp được phân loại Online / Offline, có lịch học và phòng." |

### 2. Tra cứu danh sách lớp – CN3 (40 giây) · Cửa sổ A

| # | Thao tác | Trên màn hình | Nói |
|---|---|---|---|
| 2.1 | Menu **Tra cứu lớp** | "Tìm thấy 15 lớp đang tuyển sinh" | |
| 2.2 | Bấm **Online** | `TOEIC-SW-B1-ON-01` **9/40**, "Cần thêm 1 học viên để mở lớp", vạch ngưỡng ở mốc 10 | "Lớp Online cần ít nhất 10 học viên." |
| 2.3 | Bấm **Offline** | `TOEIC-LR-A2-OFF-01` **19/30** "Cần thêm 1 học viên"; `IELTS-I-B1-OFF-02` 30/30 nhãn đỏ **"Chờ Lãnh đạo duyệt"** | "Lớp Offline cần 20, tối đa 30. Lớp này đã đủ 30 và đang có hồ sơ chờ Lãnh đạo. Ngoài hình thức còn lọc được theo từ khoá, chứng chỉ, ca học, trình độ, ngày khai giảng." |

### 3. Đăng ký → nộp học phí → kiểm tra đầu vào – CN2 (70 giây) · Cửa sổ A

| # | Thao tác | Trên màn hình | Nói |
|---|---|---|---|
| 3.1 | Ở lớp `TOEIC-LR-A2-OFF-01` bấm **"Đăng ký lớp này"** | Trang cuộn xuống form; khoá học, hình thức, ca, lớp mong muốn được điền theo lớp vừa chọn; họ tên, SĐT, email đã gõ sẵn; học phí hiện bên phải | "Từ kết quả tra cứu chuyển thẳng sang đăng ký." |
| 3.2 | **Gửi đăng ký** | "Đăng ký thành công", mã hồ sơ `DK-…` | "Dữ liệu được kiểm tra ở cả trình duyệt và máy chủ, sau đó cấp mã hồ sơ." |
| 3.3 | **Nộp học phí ngay** | Hồ sơ đang ở bước "Nộp học phí", chưa có nút làm bài | "Chưa nộp học phí thì chưa được thi. Gọi thẳng API máy chủ cũng trả về 403." |
| 3.4 | Chọn **VNPay** → **Thanh toán** | "Thanh toán thành công", trạng thái "Đã nộp – chờ thi" | "Cổng thanh toán ở đây là mô phỏng." |
| 3.5 | **Bắt đầu làm bài**, chọn 2–3 câu, **Nộp bài** → OK | Đề 20 câu, đồng hồ 20 phút; kết quả **A1** và dòng "Kết quả đã được chuyển về Văn phòng trung tâm" | "Hệ thống chấm, quy ra trình độ và chuyển kết quả về văn phòng." |

### 4. Chat tư vấn – CN4 (55 giây) · Cửa sổ A ↔ B

| # | Thao tác | Trên màn hình | Nói |
|---|---|---|---|
| 4.1 | **A**: bấm **💬 Tư vấn ngay**, nhập tên `Minh Khôi`, SĐT, chọn chủ đề → **Bắt đầu trò chuyện** | **B**: phiên mới hiện ngay trong hàng đợi, không cần F5 | "Phiên mới được đẩy đến tư vấn viên theo thời gian thực bằng Socket.IO." |
| 4.2 | **A**: gửi `Lớp TOEIC chiều còn chỗ không ạ?` | B thấy tin ở dòng xem trước | |
| 4.3 | **B**: bấm phiên → **Nhận phiên** | A: "Tư vấn viên Phạm Thu Trang đã tham gia cuộc trò chuyện" | "Mỗi phiên chỉ một tư vấn viên nhận được." |
| 4.4 | **B**: gửi `Lớp TOEIC-LR-A2-OFF-01 còn chỗ bạn nhé.` | A nhận ngay | "Tin nhắn được lưu vào cơ sở dữ liệu." |

### 5. Giáo vụ xếp lớp, học viên thứ 31 (60 giây) · Cửa sổ C

| # | Thao tác | Trên màn hình | Nói |
|---|---|---|---|
| 5.1 | Menu **Hồ sơ & xếp lớp** (mở sẵn tab **Chờ xếp lớp**, 12 hồ sơ) | Hồ sơ *Phạm Minh Khôi* vừa thi nằm **trên cùng**, cột Đầu vào **A1** | "Kết quả kiểm tra đầu vào đã về văn phòng để giáo vụ xếp lớp." |
| 5.2 | Gõ `0905123456` vào ô tìm → dòng *Lê Hoàng Cường* → **Xếp lớp** | Gợi ý đầu tiên: `VSTEP-B1-B1-OFF-01`, **29/30** | "Hệ thống gợi ý lớp theo trình độ, hình thức và ca mong muốn." |
| 5.3 | **Xếp vào lớp** | "Xếp lớp thành công", lớp thành 30/30 | "Đây là học viên thứ 30." |
| 5.4 | Xoá ô tìm; ở một dòng khác có khoá **VSTEP Bậc 3 (B1)** bấm **Xếp lớp** | Ở lớp `VSTEP-B1-B1-OFF-01` nút đổi thành **"Lập tờ trình"** | |
| 5.5 | Bấm **Lập tờ trình** | Thông báo vàng: lớp Offline đã đủ 30, hồ sơ chuyển chờ Lãnh đạo phê duyệt | "Học viên thứ 31 không được tự xếp. Hệ thống lập tờ trình, vì đề bài quy định việc tách lớp do Lãnh đạo quyết định. Giáo vụ không có quyền ra quyết định này." |

### 6. Lãnh đạo quyết định tách lớp (45 giây) · Cửa sổ D

| # | Thao tác | Trên màn hình | Nói |
|---|---|---|---|
| 6.1 | Menu **Phê duyệt sĩ số** | 3 tờ trình, trong đó có tờ vừa lập ở bước 5 | |
| 6.2 | Ở tờ trình `VSTEP-B1-A2-OFF-02` (30 + 12 chờ, phòng 35 chỗ) | Hệ thống đề xuất **Tách lớp – chia đều 21 + 21**; "Giữ ngoại lệ" bị mờ vì phòng 35 chỗ không chứa được 42 | "Hệ thống chỉ đề xuất, Lãnh đạo là người quyết định." |
| 6.3 | **Ra quyết định** → OK | "Tách lớp – VSTEP-B1-A2-OFF-02: 21 HV; VSTEP-B1-A2-OFF-02-T1: 21 HV" | Câu kết bên dưới |

**Câu kết:** "Điểm em chú ý khi phân tích là nếu tách 31 học viên thành 16 và 15 thì cả hai lớp đều không đủ 20 để mở. Vì vậy hệ thống chỉ đề xuất chia đều khi tổng từ 40 trở lên. Ít hơn thì tách phần dư sang lớp mới tiếp tục tuyển sinh, hoặc giữ ngoại lệ nếu phòng đủ chỗ."

## Phần đã lược – làm thêm nếu cô hỏi

Các bước dưới đây nằm trong bản 15 phút, mỗi bước khoảng 30–40 giây, làm ở cửa sổ C (giáo vụ) trừ khi ghi khác.

| Cô hỏi về | Làm | Bước trong bản 15 phút |
|---|---|---|
| Mở lớp Online khi chưa đủ 10 | **Lớp học & lịch** → `TOEIC-SW-B1-ON-01` (9/40) → **Mở lớp** → bị chặn kèm lý do | 5a |
| Mở lớp Offline khi chưa đủ 20 | **Lớp học & lịch** → `TOEIC-LR-A2-OFF-01` (19/30) → **Mở lớp** → bị chặn | 5b |
| Lập lịch, phân phòng | `VSTEP-B2-B2-OFF-01` (chưa có phòng): chọn phòng **P.201**, đổi lịch sang T3, T5 Tối → báo trùng phòng | 5e |
| Xếp lệch trình độ | Hồ sơ *Phạm Minh Khôi* (A1) → **Xếp lớp** → lớp lệch trình độ bắt buộc ghi lý do | 5c |
| Giữ ngoại lệ, từ chối tờ trình | Cửa sổ D: hai tờ trình còn lại | Bước 6 |
| Phân quyền | Cửa sổ C → **Phê duyệt sĩ số**: nút "Ra quyết định" bị khoá với giáo vụ | 5d.6 |
| Kiểm thử | Terminal: `npm test` → 78/78 ca đạt | Bước 7 |
| Theo dõi quá trình đào tạo (UC-11) | Chưa lập trình, mới phân tích – thiết kế: Hình 2.12 và mục 3.6.4 của báo cáo | – |

## Nếu có sự cố

| Sự cố | Cách xử lý |
|---|---|
| Thao tác sai, dữ liệu lệch | Chạy lại `npm run seed` (không cần tắt server), F5 các cửa sổ. Cửa sổ A phải gõ lại form đăng ký |
| Bấm "Đăng ký lớp này" mà form trống tên | Gõ lại ba ô họ tên, SĐT, email (khoảng 20 giây), bỏ bước 1.3 để bù giờ |
| Khung chat mở lại phiên cũ | Bấm "Kết thúc trò chuyện" → "Bắt đầu cuộc trò chuyện mới" |
| Cửa sổ C hoặc D chưa thấy dữ liệu mới | Bấm sang mục khác rồi bấm lại, hoặc F5 |
| Sắp hết giờ | Bỏ phần 5, sang thẳng phần 6: hai tờ trình có sẵn trong dữ liệu mẫu vẫn đủ để cho thấy việc tách lớp |
