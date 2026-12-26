# Website Mercedes-Benz (bản demo frontend)

> **Báo cáo nộp bài**: Xem bản PDF tại [Bao_cao_do_an_Mercedes_Benz.pdf](Bao_cao_do_an_Mercedes_Benz.pdf) hoặc bản Markdown tại [BAO_CAO.md](BAO_CAO.md).  
> **Website trực tuyến (GitHub Pages)**: https://phunhuan-sketch.github.io/Mercedes-Benz/

Website giới thiệu và kinh doanh xe Mercedes-Benz viết bằng **HTML5, CSS3, JavaScript thuần**, không framework. Phần máy chủ chỉ có `server.py` (Python, không cần cài thêm gì) để phục vụ file và làm trung gian cho chatbot. Dữ liệu chạy trên **SQLite trong trình duyệt** (sql.js) và được lưu lại trong LocalStorage.

## Chạy website

Trên Windows, bấm đúp **`chay-website.bat`**: máy chủ chạy và trình duyệt tự mở. Giữ cửa sổ đen mở trong lúc dùng. Hoặc chạy bằng lệnh:

```powershell
python server.py
```

Sau đó mở `http://localhost:5520`.

**Không dùng `python -m http.server`**: lệnh đó cho phép người khác trong mạng tải file `openrouter.txt` chứa khóa API.

Bạn cũng có thể mở trực tiếp file `index.html` (file://). Khi đó website tự chuyển sang bản sql.js asm.js (không cần tải file `.wasm`), nên tải trang lần đầu sẽ chậm hơn một chút, và chatbot không trả lời được mà chỉ dẫn sang trang chạy qua máy chủ.

## Các trang

| Trang | File |
|---|---|
| Trang chủ | `index.html` |
| Danh sách dòng xe (lọc, tìm kiếm, sắp xếp, phân trang) | `cars.html` |
| Chi tiết xe (phiên bản, thư viện ảnh, thông số, trang bị) | `car-detail.html?id=…` |
| So sánh xe (tối đa 3 xe) | `compare.html` |
| Xe điện Mercedes-EQ | `electric.html` |
| Đăng ký lái thử | `test-drive.html` |
| Tìm đại lý | `dealers.html` |
| Danh sách xe yêu thích | `favorites.html` |
| Trang quản trị | `admin.html` |

**Đăng nhập quản trị (demo):** `admin` / `admin123`. Đây chỉ là đăng nhập minh hoạ chạy phía trình duyệt, không phải cơ chế bảo mật thực tế.

## Cấu trúc thư mục

```
├── index.html, cars.html, car-detail.html, compare.html, electric.html,
│   test-drive.html, dealers.html, favorites.html, admin.html
├── css/
│   ├── style.css        # Giao diện chung, responsive
│   └── admin.css        # Giao diện trang quản trị
├── server.py            # Máy chủ: file tĩnh + /api/chat (chỉ mở cho máy này)
├── openrouter.txt       # Khóa API, model, chế độ suy luận của chatbot (bí mật)
├── js/
│   ├── art.js           # Ảnh render SVG cho xe khi chưa có ảnh thật (url dạng "art:...")
│   ├── photos.js        # Ảnh xe thật (Wikimedia Commons), tác giả, giấy phép
│   ├── seed.js          # Schema SQLite + dữ liệu mẫu
│   ├── db.js            # Khởi tạo sql.js, lưu/đọc DB trong LocalStorage, hàm truy vấn
│   ├── common.js        # Header, footer, toast, modal, tìm kiếm, yêu thích, so sánh, báo giá
│   ├── chat.js          # Khung chat tư vấn AI
│   └── pages/           # Mã riêng cho từng trang
├── vendor/sqljs/        # sql.js 1.10.3 (bản WebAssembly + bản asm.js)
└── assets/img/          # favicon; cars/ chứa 120 ảnh xe thật, showroom/ chứa 22 ảnh dựng showroom, dealers/ chứa 10 ảnh đại lý
```

## Cơ sở dữ liệu

Các bảng: `cars`, `car_versions`, `car_images`, `car_specs`, `dealers`, `test_drive`, `quote_requests`, `favorites`.

- Lần đầu mở, website tạo DB và nạp dữ liệu mẫu: 22 mẫu xe, 44 phiên bản, 10 đại lý, 20 lượt đăng ký lái thử, 5 yêu cầu báo giá.
- Mỗi lần ghi, DB được xuất ra và lưu vào LocalStorage (`mb_sqlite_db`).
- Danh sách yêu thích và so sánh còn được lưu riêng trong LocalStorage (`mb_favorites`, `mb_compare`).
- Trong **Quản trị → Dữ liệu SQLite** bạn có thể: tải file `.sqlite`, khôi phục từ file, khôi phục dữ liệu mẫu, chạy truy vấn SELECT.

## Chatbot AI

Nút **Tư vấn AI** có ở mọi trang trừ trang quản trị. Trình duyệt gửi câu hỏi kèm danh sách xe và đại lý hiện có trong SQLite tới `server.py`, máy chủ thêm hướng dẫn cho AI rồi gọi OpenRouter. Giá sửa trong trang quản trị được chatbot dùng ngay.

- Khóa, `model` và `reasoning.enabled` đọc từ `openrouter.txt`, sửa file là có hiệu lực ngay. Đặt `"enabled": false` thì trả lời nhanh hơn nhiều.
- Hướng dẫn cho AI là `SYSTEM_PROMPT` trong `server.py`; sửa xong phải chạy lại máy chủ.
- Đăng ký lái thử, yêu cầu báo giá và danh sách yêu thích không được gửi đi. Nội dung khách tự gõ thì có gửi tới OpenRouter và nhà cung cấp model.
- Giới hạn 15 câu hỏi mỗi phút. Model miễn phí còn có giới hạn riêng của OpenRouter.
- Đừng đưa `openrouter.txt` lên GitHub hay hosting. Khi đưa web lên mạng thật, cần máy chủ có HTTPS, giới hạn theo từng khách, và đổi `check_origin` theo tên miền.

## Bản đồ

Chân mọi trang nhúng Google Maps của showroom **Mercedes-Benz Quận 1**, lấy địa chỉ từ SQLite nên không cần khóa API. Sửa địa chỉ trong trang quản trị thì bản đồ đổi theo. Mã nằm ở `footerMap` trong `js/common.js`.

## Hình ảnh

- Cả 22 mẫu xe dùng ảnh thật từ Wikimedia Commons, khai báo trong `js/photos.js` kèm tác giả và giấy phép. Ảnh đã lưu trong `assets/img/cars/` nên không cần mạng. Banner, mục Công nghệ và nền phần xe điện ở trang chủ cũng dùng các ảnh này (chọn theo số trong `js/pages/home.js`). Chỉ phông chữ Google Fonts, bản đồ Google Maps và chatbot còn cần mạng.
- Ảnh đại diện của mỗi mẫu là ảnh dựng showroom trong `assets/img/showroom/`: xe thật được tách nền, thay biển số và đặt vào showroom dựng bằng đồ hoạ. Ảnh gốc vẫn có trong thư viện ảnh.
- Ảnh đại lý nằm trong `assets/img/dealers/`. Đà Nẵng dùng ảnh do chủ website cung cấp (`da-nang.jpg`), cũng gắn nhãn "Ảnh minh hoạ"; 9 đại lý còn lại dùng ảnh minh hoạ: showroom Mercedes-Benz thật ở nước khác, đã cắt khung và chỉnh màu. Để thay bằng ảnh showroom của bạn, vào **Quản trị → Đại lý → Sửa → URL hình ảnh**; nhãn "Ảnh minh hoạ" sẽ tự mất.
- Phần lớn ảnh theo giấy phép CC BY-SA nên phải ghi nguồn: website hiển thị dưới thư viện ảnh và ở mục **Nguồn ảnh** cuối trang. Đừng bỏ phần này nếu còn dùng ảnh.
- Khi không có ảnh đúng phiên bản, website dùng ảnh xe cùng thế hệ và ghi rõ trong chú thích. Mục động cơ của Maybach S 680, EQE, EQS và EQS SUV vẫn là hình minh hoạ.
- Để đổi ảnh, vào **Quản trị → Quản lý xe → Sửa → Hình ảnh**, rồi nhập URL ảnh, tải ảnh từ máy (tự động nén) hoặc đặt file vào `assets/img/` và nhập đường dẫn `assets/img/ten-anh.jpg`.
- Nếu một ảnh không tải được (ví dụ khi mất mạng), website tự thay bằng ảnh render.

## Lưu ý

Giá bán, thông số, danh sách đại lý, hotline và email chỉ là dữ liệu tham khảo/minh hoạ. Website không xử lý thanh toán và không kết nối hệ thống bán hàng chính thức.
