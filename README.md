# Website Mercedes-Benz (bản demo frontend)

Website giới thiệu và kinh doanh xe Mercedes-Benz viết bằng **HTML5, CSS3, JavaScript thuần**, không framework, không backend. Dữ liệu chạy trên **SQLite trong trình duyệt** (sql.js) và được lưu lại trong LocalStorage.

## Chạy website

Cách khuyến nghị: mở qua một máy chủ tĩnh, ví dụ với Python:

```powershell
python -m http.server 5520
```

Sau đó mở `http://localhost:5520`.

Bạn cũng có thể mở trực tiếp file `index.html` (file://). Khi đó website tự chuyển sang bản sql.js asm.js (không cần tải file `.wasm`), nên tải trang lần đầu sẽ chậm hơn một chút.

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
├── js/
│   ├── art.js           # Ảnh render SVG cho xe khi chưa có ảnh thật (url dạng "art:...")
│   ├── seed.js          # Schema SQLite + dữ liệu mẫu
│   ├── db.js            # Khởi tạo sql.js, lưu/đọc DB trong LocalStorage, hàm truy vấn
│   ├── common.js        # Header, footer, toast, modal, tìm kiếm, yêu thích, so sánh, báo giá
│   └── pages/           # Mã riêng cho từng trang
├── vendor/sqljs/        # sql.js 1.10.3 (bản WebAssembly + bản asm.js)
└── assets/img/          # favicon; nơi đặt ảnh xe thật nếu muốn
```

## Cơ sở dữ liệu

Các bảng: `cars`, `car_versions`, `car_images`, `car_specs`, `dealers`, `test_drive`, `quote_requests`, `favorites`.

- Lần đầu mở, website tạo DB và nạp dữ liệu mẫu: 22 mẫu xe, 44 phiên bản, 10 đại lý, 20 lượt đăng ký lái thử, 5 yêu cầu báo giá.
- Mỗi lần ghi, DB được xuất ra và lưu vào LocalStorage (`mb_sqlite_db`).
- Danh sách yêu thích và so sánh còn được lưu riêng trong LocalStorage (`mb_favorites`, `mb_compare`).
- Trong **Quản trị → Dữ liệu SQLite** bạn có thể: tải file `.sqlite`, khôi phục từ file, khôi phục dữ liệu mẫu, chạy truy vấn SELECT.

## Hình ảnh

- Banner, mẫu Mercedes-AMG GT 63 và AMG G 63 dùng ảnh thật từ Unsplash (cần có mạng).
- Các mẫu còn lại dùng ảnh render SVG theo kiểu dáng và màu xe. Để thay bằng ảnh thật, vào **Quản trị → Quản lý xe → Sửa → Hình ảnh**, rồi nhập URL ảnh, tải ảnh từ máy (tự động nén) hoặc đặt file vào `assets/img/` và nhập đường dẫn `assets/img/ten-anh.jpg`.
- Nếu một ảnh không tải được (ví dụ khi mất mạng), website tự thay bằng ảnh render.

## Lưu ý

Giá bán, thông số, danh sách đại lý, hotline và email chỉ là dữ liệu tham khảo/minh hoạ. Website không xử lý thanh toán và không kết nối hệ thống bán hàng chính thức.
