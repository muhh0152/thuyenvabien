# THE ART OF XUÂN QUỲNH — Thuyền và Biển

Trang trình chiếu điện ảnh, điều khiển bằng tay (SPACE). Mỗi lần bấm là một **moment**. Bản này có **58 moment, 9 chương**.

## 1. Cấu trúc (đúng 4 file)
`index.html` · `style.css` · `script.js` · `README.md` — ảnh đặt **cạnh** 4 file này (không tạo thư mục con).

## 2. Chạy
Cần máy chủ tĩnh (BroadcastChannel không chạy qua `file://`):
```
python3 -m http.server
```
Mở `http://localhost:8000/?view=presenter`, bấm **Mở màn hình khán giả**, kéo cửa sổ mới sang máy chiếu rồi bấm F. Dùng một cửa sổ thì mở `http://localhost:8000/` và bấm P để hiện bảng người nói. Cần mạng (GSAP 3.12.5 từ cdnjs, Google Fonts).

## 3. Phím
SPACE / → tiếp · ← lùi · HOME / END · P bảng người nói (1 cửa sổ) · F toàn màn hình · M âm thanh (tắt mặc định) · ESC.

## 4. Đã làm (đã chạy thử trong Chromium headless)
- Chạy hết 58 moment bằng SPACE, lùi, HOME, nhảy thẳng vào giữa bảo tàng: không lỗi console. Chưa thử Safari/Firefox, máy chiếu thật, điện thoại.
- Chatbot mở đầu → nhiễu hình → **hạt vàng nổ rồi lắng thành sóng** → thuyền → tiêu đề.
- **Bảo tàng 2.5D (chương 7)**: không phải 3D thật. Hành lang tranh dùng CSS `perspective`; camera tự trượt từ tranh này sang tranh kia, tranh được chọn quay thẳng về khán giả, các tranh khác mờ và lùi xa. 12 tranh, lùi hoặc nhảy tới moment bất kỳ vẫn đúng trạng thái.
- Lớp điện ảnh: hạt phim, tối góc, dải đen letterbox (chỉ ở cảnh tối), tiêu đề trồi lên qua mặt nạ, ảnh mở bằng màn quét và phóng chậm, bụi vàng trên biển, tiếng gió lướt khi camera đi (bật M).
- Biển canvas 2D đổi bảng màu theo cảnh; chương 8 có Cảnh A–F, so sánh Xuân Diệu – Xuân Quỳnh.
- Hai cửa sổ đồng bộ; ghi chú không vẽ lên màn khán giả (nhưng vẫn nằm trong `script.js`).
- Hỗ trợ `prefers-reduced-motion`.

## 5. Chưa làm
- Three.js / 3D thật; hiệu ứng ScrollTrigger; âm thanh sóng, gió, piano; chỉnh âm lượng.
- 58 moment, chưa đủ 60–70. Chương 2, 3 còn mỏng vì chưa có nguồn đã kiểm chứng cho thông tin về con cái, tuổi thơ.
- Không tìm được trang antiantiart.com qua tìm kiếm; các kỹ thuật điện ảnh lấy từ bài viết về cinematic scroll, parallax 2.5D, camera trục z kiểu Unseen Studio.
- Phòng ~6 m² chỉ là sơ đồ SVG có nhãn MINH HOẠ.

## 6. Ảnh cần bạn tự thêm (đặt cạnh index.html)
Nhân vật: `xuan-quynh-portrait.jpg`, `xuan-quynh-young.jpg`, `luu-quang-vu.jpg`, `to-uyen.jpg`, `xuan-quynh-luu-quang-vu.jpg`.
12 tranh bảo tàng: `choi-biec.jpg`, `hoa-doc-chien-hao.jpg`, `gio-lao-cat-trang.jpg`, `san-ga-chieu-em-di.jpg`, `tu-hat.jpg`, `loi-ru-tren-mat-dat.jpg`, `hoa-co-may.jpg`, `trong-day-mat-troi-xanh.jpg`, `ban-thao.jpg`, `sgk-thuyen-va-bien.jpg`, `giai-thuong.jpg`, `doodle-2019.jpg` (tỉ lệ đứng 2:3 là đẹp nhất).
Thiếu ảnh thì hiện khung "Chưa có ảnh: tên-file", không có ảnh giả. Đổi danh sách tranh ở mảng `WORKS` trong `script.js`. Ghi nguồn và giấy phép từng ảnh vào bảng dưới:

| File | Nguồn | Giấy phép |
|---|---|---|

## 7. Sửa nội dung
Mỗi moment là một dòng `add(chương, tiêu đề, {...})` trong `script.js`: `n` lời dẫn, `f` dữ kiện `[nhãn, giá trị, nguồn]`, `sea` cảnh biển, `th` bảng màu (`ink|ivory|white|violet|gold|grey`).

## 8. Đã đối chiếu và đã sửa
- *Thuyền và biển* in trong tập **Hoa dọc chiến hào (1968)** (báo Nhân Dân, SGK). Các nguồn không thống nhất về năm sáng tác nên **không** đưa năm lên màn hình. Bản cũ ghi 1963 là sai.
- Bài thơ có trước cuộc hôn nhân với Lưu Quang Vũ; đừng nói thuyền và biển là chuyện của hai người.
- Không chép lại câu thơ nào; muốn trích hai dòng ngắn thì tự thêm từ văn bản gốc.

## 9. Cần kiểm chứng trước khi trình chiếu
Ngày sinh, quê quán, mốc 1955 và 1959, nghề múa, diện tích ~6 m², ngày 29/8/1988, tuổi người con (13), hai giải thưởng 2001 và 2017, thông tin về Tố Uyên, năm các tập thơ (đặc biệt *Chồi biếc*), tác phẩm của Xuân Diệu. Giai thoại "giúp chồng cũ tìm người bạn đời mới" và chuyện "học hết lớp 4 mà giỏi tiếng Pháp": chưa kiểm chứng, **cố ý không đưa lên màn hình**.
