# BÁO CÁO DỰ ÁN WEBSITE MERCEDES-BENZ

## 1. Mô tả dự án

- **Tên dự án**: Website Giới thiệu & Kinh doanh Xe Ô tô **Mercedes-Benz Việt Nam** (bản demo frontend).
- **Lĩnh vực**: Thương mại điện tử / Showroom trưng bày & tư vấn bán hàng ô tô hạng sang trực tuyến.
- **Thương hiệu & Nhận diện**:
  - **Thương hiệu**: **Mercedes-Benz** — *"The best or nothing"*.
  - **Logo**: Biểu tượng ngôi sao ba cánh trong vòng tròn đặc trưng của Mercedes-Benz, được chuẩn hóa bằng vector SVG sắc nét tại `assets/img/favicon.svg` (biểu tượng tab trình duyệt) và hàm `STAR_SVG` trong `js/common.js` (hiển thị đồng bộ ở Header, Footer và màn hình tải trang).
  - **Phong cách thiết kế**: Tối giản, sang trọng với tông màu đen – trắng – bạc kim loại đặc trưng của Mercedes-Benz, kết hợp cặp phông chữ *Cormorant Garamond* (tiêu đề) và *Be Vietnam Pro* (nội dung tiếng Việt).
  - **Hình ảnh thực tế**: Toàn bộ **22 mẫu xe** sử dụng **120 ảnh xe thật** từ Wikimedia Commons (lưu cục bộ trong `assets/img/cars/`, có đầy đủ mục **Nguồn ảnh** ghi tác giả và giấy phép CC BY / CC BY-SA ở cuối trang), kèm **22 ảnh dựng showroom** (`assets/img/showroom/`) và **10 ảnh đại lý** (`assets/img/dealers/`).
- **Công nghệ sử dụng**:
  - **Frontend**: HTML5, CSS3, JavaScript thuần (Vanilla JS ES6+, không dùng framework).
  - **Cơ sở dữ liệu**: **SQLite chạy ngay trên trình duyệt** thông qua thư viện `sql.js` (`vendor/sqljs/`), tự động lưu bền vững vào `localStorage` (`mb_sqlite_db`).
  - **Chatbot AI & Bản đồ**: Tích hợp Google Maps nhúng trực tiếp không cần API key; Chatbot AI tư vấn xe kết nối OpenRouter qua máy chủ Python cục bộ `server.py` (không lộ API key ra frontend).

---

## 2. Các trang trong dự án (9 trang liên kết đầy đủ)

Mọi trang đều dùng chung thanh điều hướng **Header**, **Footer**, **Menu Tài khoản**, **Thanh so sánh nổi** và **Ô tìm kiếm nhanh** (`js/common.js`), đảm bảo người dùng di chuyển qua lại mượt mà giữa toàn bộ các trang:

| STT | Tên trang | File | Nội dung & Liên kết chính |
| :---: | :--- | :--- | :--- |
| 1 | **Trang chủ** | `index.html` | Banner slideshow hero, giới thiệu các dòng xe (C-Class, E-Class, S-Class, SUV, AMG, Mercedes-EQ), mẫu xe nổi bật, công nghệ dẫn đầu, dịch vụ & CTA xe điện. Liên kết trực tiếp sang `cars.html`, `electric.html`, `compare.html`, `test-drive.html`, `dealers.html`, `favorites.html`, `car-detail.html`. |
| 2 | **Danh sách dòng xe** | `cars.html` | Toàn bộ 22 mẫu xe kèm bộ lọc đa điều kiện (dòng xe, phân khúc, nhiên liệu, khoảng giá, năm sản xuất), tìm kiếm từ khóa, sắp xếp giá và phân trang. |
| 3 | **Chi tiết xe** | `car-detail.html?id=...` | Xem thông tin chi tiết từng mẫu xe: chọn phiên bản và giá tương ứng, thư viện ảnh ngoại thất/nội thất (có ghi nguồn ảnh), bảng thông số kỹ thuật, trang bị nổi bật, nút Yêu thích, So sánh, Nhận báo giá và Đăng ký lái thử. |
| 4 | **So sánh xe** | `compare.html` | Cho phép chọn và đối chiếu trực tiếp tối đa **3 mẫu xe** song song theo giá bán, động cơ, công suất, kích thước, trang bị an toàn và tiện nghi. |
| 5 | **Xe điện Mercedes-EQ** | `electric.html` | Trang chuyên biệt cho các dòng xe thuần điện (EQA, EQB, EQE, EQS, EQS SUV) với thông số quãng đường di chuyển, dung lượng pin, thời gian sạc và nút đặt lịch lái thử xe điện. |
| 6 | **Đăng ký lái thử** | `test-drive.html` | Biểu mẫu đặt lịch lái thử theo mẫu xe, phiên bản, đại lý, ngày/giờ kèm kiểm tra hợp lệ dữ liệu (họ tên, SĐT Việt Nam, email) và lưu trực tiếp vào bảng `test_drive` trong SQLite. |
| 7 | **Hệ thống đại lý / Liên hệ** | `dealers.html` | Danh sách 10 đại lý trên toàn quốc kèm bộ lọc theo tỉnh/thành phố, ảnh showroom, thông tin liên hệ và bản đồ **Google Maps** tương tác + chỉ đường. |
| 8 | **Xe yêu thích** | `favorites.html` | Lưu và quản lý các mẫu xe người dùng đã đánh dấu yêu thích (đồng bộ `localStorage` và bảng `favorites` trong SQLite). |
| 9 | **Trang quản trị (Admin)** | `admin.html` | Khu vực quản trị (đăng nhập demo `admin` / `admin123`): quản lý CRUD xe, phiên bản, hình ảnh, đại lý, xem danh sách yêu cầu lái thử & báo giá, xuất/nhập file `.sqlite`, khôi phục dữ liệu mẫu và chạy truy vấn `SELECT`. |

---

## 3. Các chức năng đã thực hiện trong dự án

1. **Khám phá & Tìm kiếm thông minh**:
   - Slideshow banner tương tác, hiệu ứng cuộn mượt (`IntersectionObserver`) và chuyển trang mượt mà.
   - Hộp tìm kiếm nhanh (Search Overlay) ngay trên Header có gợi ý từ khóa (`C-Class`, `GLC`, `S-Class`, `AMG`, `EQS`, `Maybach`, `Cabriolet`) và lọc tức thì từ SQLite.
   - Bộ lọc nâng cao trên `cars.html` theo dòng xe, kiểu dáng, nhiên liệu, khoảng giá, sắp xếp và phân trang.
2. **Chi tiết xe & So sánh sản phẩm**:
   - Chuyển đổi phiên bản xe cập nhật giá ngay lập tức, xem thư viện ảnh thật có cơ chế tự fallback sang ảnh SVG (`js/art.js`) khi mất mạng.
   - Thanh so sánh nổi cố định cuối màn hình cho phép chọn tối đa 3 xe từ bất kỳ trang nào và so sánh chi tiết tại `compare.html`.
3. **Tương tác khách hàng & Lưu trữ dữ liệu (SQLite trong trình duyệt)**:
   - Quản lý 8 bảng dữ liệu (`cars`, `car_versions`, `car_images`, `car_specs`, `dealers`, `test_drive`, `quote_requests`, `favorites`) với dữ liệu khởi tạo mẫu gồm 22 mẫu xe, 44 phiên bản, 10 đại lý, 20 lượt đăng ký lái thử và 5 yêu cầu báo giá.
   - Form **Nhận báo giá** (Modal gọi được từ mọi trang) và trang **Đăng ký lái thử** có kiểm tra hợp lệ (validation) đầy đủ và cấp mã xác nhận tự động.
   - Lưu danh sách **Yêu thích** bền vững qua `localStorage` và SQLite.
4. **Hệ thống đại lý & Tích hợp bản đồ Google Maps**:
   - Lọc đại lý theo thành phố, xem bản đồ nhúng trực tiếp tại `dealers.html` và chân mọi trang (`footerMap`), tự động cập nhật khi thay đổi địa chỉ trong trang quản trị.
5. **Trang quản trị (`admin.html`)**:
   - Thêm / sửa / xóa mẫu xe, phiên bản, hình ảnh (hỗ trợ tải ảnh từ máy có tự động nén), đại lý.
   - Theo dõi đơn đăng ký lái thử, yêu cầu báo giá.
   - Công cụ quản lý SQLite: xuất file `.sqlite`, nhập khôi phục từ file, reset dữ liệu mẫu và chạy câu lệnh `SELECT` kiểm tra dữ liệu trực tiếp.
6. **Trợ lý Chatbot AI (`js/chat.js` + `server.py`)**:
   - Khung chat tư vấn xe tích hợp ở mọi trang người dùng, đọc dữ liệu xe và đại lý trực tiếp từ SQLite để gợi ý đúng giá, thông số và đính kèm thẻ xe bấm xem chi tiết ngay.
   - *(Lưu ý khi deploy tĩnh trên GitHub Pages: toàn bộ 9 trang, ảnh thật và cơ sở dữ liệu SQLite hoạt động đầy đủ; riêng chức năng Chatbot AI sử dụng proxy cục bộ `server.py` nhằm bảo mật khóa OpenRouter nên chỉ hoạt động khi chạy kèm `python server.py`.)*

---

## 4. Danh sách các file `.md` và chức năng của từng file

| File `.md` | Chức năng & Nội dung |
| :--- | :--- |
| `README.md` | Tài liệu tổng quan kỹ thuật của dự án: hướng dẫn khởi chạy (`chay-website.bat` / `python server.py`), sơ đồ cấu trúc thư mục, mô tả 9 trang, kiến trúc cơ sở dữ liệu SQLite (`sql.js`), cơ chế hoạt động của Chatbot AI, tích hợp Google Maps và bản quyền nguồn ảnh. |
| `BAO_CAO.md` | File báo cáo tổng hợp nộp môn học theo đúng cấu trúc yêu cầu: mô tả dự án & nhận diện thương hiệu/logo Mercedes-Benz, bảng danh sách 9 trang và liên kết giữa các trang, liệt kê đầy đủ các chức năng đã triển khai, giải thích các file `.md` và thông tin link triển khai. |

---

## 5. Đường dẫn nộp bài (GitHub & Website Deploy)

- **Link GitHub (Source code & Báo cáo)**: https://github.com/phunhuan-sketch/Mercedes-Benz
- **Link Báo cáo trực tiếp**: https://github.com/phunhuan-sketch/Mercedes-Benz/blob/main/BAO_CAO.md
- **Link Website đã deploy (GitHub Pages)**: https://phunhuan-sketch.github.io/Mercedes-Benz/
