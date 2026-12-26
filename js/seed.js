/* =========================================================
   seed.js – Schema SQLite & dữ liệu mẫu ban đầu.
   Giá bán chỉ mang tính tham khảo cho bản demo.
   ========================================================= */
(function () {
  'use strict';

  const SCHEMA = `
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS cars (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    line TEXT NOT NULL,
    segment TEXT NOT NULL,
    category TEXT,
    version TEXT,
    price INTEGER NOT NULL,
    engine TEXT,
    power_hp INTEGER,
    fuel TEXT,
    seats INTEGER,
    year INTEGER,
    condition TEXT DEFAULT 'Mới',
    color TEXT,
    description TEXT,
    is_featured INTEGER DEFAULT 0,
    is_electric INTEGER DEFAULT 0,
    range_km INTEGER,
    battery_kwh REAL,
    charge_time TEXT,
    ev_tech TEXT,
    created_at TEXT DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE IF NOT EXISTS car_versions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    car_id INTEGER NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    engine TEXT,
    power_hp INTEGER,
    highlights TEXT,
    sort INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS car_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    car_id INTEGER NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    url TEXT NOT NULL,
    caption TEXT,
    sort INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS car_specs (
    car_id INTEGER PRIMARY KEY REFERENCES cars(id) ON DELETE CASCADE,
    engine TEXT, displacement TEXT, max_power TEXT, torque TEXT, gearbox TEXT, drivetrain TEXT,
    acceleration TEXT, top_speed TEXT, consumption TEXT, dimensions TEXT, seats TEXT,
    f_mbux TEXT, f_display TEXT, f_audio TEXT, f_assist TEXT, f_safety TEXT, f_interior TEXT
  );
  CREATE TABLE IF NOT EXISTS dealers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    address TEXT NOT NULL,
    phone TEXT,
    hours TEXT,
    image TEXT,
    description TEXT
  );
  CREATE TABLE IF NOT EXISTS test_drive (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    city TEXT,
    dealer_id INTEGER REFERENCES dealers(id) ON DELETE SET NULL,
    car_id INTEGER REFERENCES cars(id) ON DELETE SET NULL,
    version_id INTEGER REFERENCES car_versions(id) ON DELETE SET NULL,
    car_label TEXT,
    drive_date TEXT,
    time_slot TEXT,
    note TEXT,
    status TEXT DEFAULT 'Mới',
    created_at TEXT DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE IF NOT EXISTS quote_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    city TEXT,
    car_id INTEGER REFERENCES cars(id) ON DELETE SET NULL,
    version_id INTEGER REFERENCES car_versions(id) ON DELETE SET NULL,
    car_label TEXT,
    note TEXT,
    status TEXT DEFAULT 'Mới',
    created_at TEXT DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE IF NOT EXISTS favorites (
    car_id INTEGER PRIMARY KEY REFERENCES cars(id) ON DELETE CASCADE,
    added_at TEXT DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX IF NOT EXISTS idx_cars_line ON cars(line);
  CREATE INDEX IF NOT EXISTS idx_versions_car ON car_versions(car_id);
  CREATE INDEX IF NOT EXISTS idx_images_car ON car_images(car_id);
  CREATE INDEX IF NOT EXISTS idx_td_date ON test_drive(created_at);
  `;

  /* Ảnh Unsplash của dữ liệu mẫu bản 4, chỉ dùng để nhận ra ảnh cũ khi nâng cấp */
  const OLD_PHOTOS = {
    amgGrey: '1618843479313-40f8afb4b4d8',
    amgDark: '1617814076367-b759c7d7e738',
    amgRed: '1553440569-bcc63803a83d',
    amgYellow: '1605559424843-9e4c228bf1c2',
    amgSilver: '1616788494707-ec28f08d05a1',
    gClass: '1520031441872-265e4ff70366',
    grille: '1514316454349-750a7fd3da3a',
    engine: '1486262715619-67b85e0b08d3',
    service: '1615906655593-ad0386982a0f',
    dark: '1567808291548-fc3ee04dbcf0'
  };

  /* Trang bị theo cấp xe */
  const TIERS = {
    entry: {
      f: ['MBUX thế hệ mới, trợ lý ảo "Hey Mercedes" nhận lệnh bằng giọng nói tự nhiên, cập nhật phần mềm qua mạng (OTA).',
        'Cụm đồng hồ kỹ thuật số 12,3" và màn hình trung tâm cảm ứng 11,9" đặt dọc, hiển thị sắc nét.',
        'Âm thanh vòm Burmester® 3D 15 loa, công suất 710 W.',
        'Gói hỗ trợ đỗ xe: camera 360°, Active Parking Assist với PARKTRONIC.',
        'PRE-SAFE®, 7 túi khí, Active Brake Assist, Blind Spot Assist, Attention Assist.',
        'Ghế bọc da ARTICO chỉnh điện có nhớ, đèn viền nội thất 64 màu, điều hoà THERMATIC 2 vùng.'],
      base: 'Mâm hợp kim 18 inch;Đèn LED High Performance;MBUX tiêu chuẩn;Ghế chỉnh điện có nhớ',
      up: 'Gói ngoại thất AMG Line;Mâm AMG 19 inch;Âm thanh Burmester® 3D;Cửa sổ trời toàn cảnh'
    },
    mid: {
      f: ['MBUX Superscreen với màn hình dành cho hành khách, camera trong xe hỗ trợ họp trực tuyến, MBUX Routines tự động hoá.',
        'Cụm màn hình 12,3" + 14,4" liền khối, giao diện tuỳ biến theo phong cách lái.',
        'Burmester® 4D 17 loa với loa bass gắn trên ghế, công suất 730 W.',
        'Driving Assistance Package: DISTRONIC, Active Steering Assist, Active Lane Change Assist.',
        'PRE-SAFE® Impulse Side, 9 túi khí, đèn DIGITAL LIGHT có chức năng chiếu hình.',
        'Ghế da Nappa có sưởi & thông gió, đèn viền active ambient lighting, điều hoà 4 vùng.'],
      base: 'Mâm 19 inch;Đèn DIGITAL LIGHT;MBUX Superscreen;Điều hoà 4 vùng',
      up: 'Gói AMG Line Plus;Mâm AMG 20 inch;Burmester® 4D;Hệ thống treo AIRMATIC'
    },
    top: {
      f: ['MBUX thế hệ 2 với Augmented Reality Head-up Display, nhận diện cử chỉ và sinh trắc học (vân tay, khuôn mặt).',
        'Màn hình trung tâm OLED 12,8" và cụm đồng hồ 3D 12,3" không cần kính 3D.',
        'Burmester® 4D High-End 31 loa, công suất 1.750 W.',
        'DISTRONIC thế hệ mới, Active Steering Assist, đỗ xe tự động INTELLIGENT PARK PILOT.',
        'PRE-SAFE® 360°, túi khí hàng ghế sau, hệ thống treo E-ACTIVE BODY CONTROL.',
        'Ghế Executive có massage đá nóng, da Nappa Exclusive, ENERGIZING AIR CONTROL Plus.'],
      base: 'Mâm 20 inch;Treo khí nén AIRMATIC;MBUX AR Head-up Display;Ghế massage',
      up: 'Gói Executive hàng ghế sau;Burmester® 4D High-End;Đánh lái bánh sau 10°;Cửa hít tự động'
    },
    amg: {
      f: ['MBUX với ứng dụng AMG TRACK PACE ghi lại hơn 80 dữ liệu vận hành khi chạy trên đường đua.',
        'Màn hình AMG chuyên biệt với chế độ "Supersport" hiển thị vòng tua, nhiệt độ, áp suất tăng áp.',
        'Burmester® 3D Surround Sound, âm thanh ống xả AMG Performance có van điều khiển.',
        'AMG DYNAMIC SELECT, AMG DYNAMICS, AMG RIDE CONTROL+ và hệ dẫn động biến thiên.',
        'Phanh hiệu suất cao AMG (tuỳ chọn gốm carbon), PRE-SAFE®, Active Brake Assist.',
        'Ghế AMG Performance, vô-lăng AMG Performance bọc da Nappa/microfibre DINAMICA.'],
      base: 'Mâm AMG 20 inch;Ống xả AMG Performance;AMG RIDE CONTROL+;Ghế AMG Performance',
      up: 'Gói AMG Night Package;Phanh gốm carbon AMG;AMG Aerodynamics Package;Gói Carbon nội thất'
    },
    ev: {
      f: ['MBUX Hyperscreen (tuỳ phiên bản) – ba màn hình dưới một tấm kính cong rộng 141 cm.',
        'Màn hình trung tâm OLED, hiển thị dòng năng lượng và trạng thái sạc theo thời gian thực.',
        'Burmester® 3D/4D Surround với bộ âm thanh lái xe điện "Silver Waves" và "Vivid Flux".',
        'Navigation with Electric Intelligence – tự lập kế hoạch sạc dọc đường, DISTRONIC thông minh.',
        'PRE-SAFE®, hệ thống phục hồi năng lượng thông minh DAUTO, Active Brake Assist.',
        'Vật liệu bền vững, ghế có sưởi & massage, lọc không khí HEPA ENERGIZING AIR CONTROL.'],
      base: 'Sạc AC 11 kW;Sạc nhanh DC;MBUX tiêu chuẩn;Bơm nhiệt',
      up: 'MBUX Hyperscreen;Sạc AC 22 kW;Burmester® 3D;Đèn DIGITAL LIGHT'
    }
  };

  /*  [name, line, segment, category, version, price, engine, hp, fuel, seats, year, condition, color, featured, tier,
       [displacement, torque, gearbox, drivetrain, accel, top, consumption, dims], v2:[name, price], desc, ev:[range,kwh,charge,tech] ] */
  const CARS = [
    ['Mercedes-Benz C 200 Avantgarde', 'C-Class', 'Sedan', 'Sedan hạng sang cỡ nhỏ', 'C 200 Avantgarde', 1599000000, 'I4 1.5L Turbo + EQ Boost 48V', 204, 'Hybrid', 5, 2025, 'Mới', '#d8dadc', 0, 'entry',
      ['1.496 cc', '300 Nm', '9G-TRONIC tự động 9 cấp', 'Cầu sau (RWD)', '7,3 giây', '246 km/h', '6,6 L/100 km', '4.751 x 1.820 x 1.438 mm'],
      ['C 200 Avantgarde Plus', 1709000000],
      'C-Class thế hệ mới mang ngôn ngữ thiết kế "S-Class thu nhỏ" với khoang lái hướng về người lái, màn hình dọc 11,9" và hệ thống MBUX thế hệ 2. Động cơ 1.5L tăng áp kết hợp máy phát điện tích hợp EQ Boost 48V giúp vận hành êm ái và tiết kiệm.'],
    ['Mercedes-Benz C 300 AMG', 'C-Class', 'Sedan', 'Sedan hạng sang cỡ nhỏ', 'C 300 AMG', 2099000000, 'I4 2.0L Turbo + EQ Boost 48V', 258, 'Hybrid', 5, 2025, 'Mới', '#8c9196', 1, 'entry',
      ['1.999 cc', '400 Nm', '9G-TRONIC tự động 9 cấp', 'Cầu sau (RWD)', '6,0 giây', '250 km/h', '7,0 L/100 km', '4.793 x 1.820 x 1.438 mm'],
      ['C 300 AMG Night Edition', 2229000000],
      'Phiên bản thể thao nhất của C-Class với gói ngoại thất AMG Line, mâm AMG 18-19 inch, vô-lăng thể thao bọc da Nappa và động cơ 2.0L mạnh 258 mã lực.'],
    ['Mercedes-Benz E 200 Avantgarde', 'E-Class', 'Sedan', 'Sedan hạng sang cỡ trung', 'E 200 Avantgarde', 2539000000, 'I4 2.0L Turbo + EQ Boost 48V', 204, 'Hybrid', 5, 2025, 'Mới', '#1f2a3a', 0, 'mid',
      ['1.999 cc', '320 Nm', '9G-TRONIC tự động 9 cấp', 'Cầu sau (RWD)', '7,5 giây', '240 km/h', '7,0 L/100 km', '4.949 x 1.880 x 1.468 mm'],
      ['E 200 Exclusive', 2689000000],
      'E-Class thế hệ W214 là "văn phòng di động" với MBUX Superscreen, camera trên táp-lô cho phép họp trực tuyến và hệ thống tự động hoá MBUX Routines.'],
    ['Mercedes-Benz E 300 AMG', 'E-Class', 'Sedan', 'Sedan hạng sang cỡ trung', 'E 300 AMG', 3209000000, 'I4 2.0L Turbo + EQ Boost 48V', 258, 'Hybrid', 5, 2025, 'Mới', '#141517', 0, 'mid',
      ['1.999 cc', '400 Nm', '9G-TRONIC tự động 9 cấp', 'Cầu sau (RWD)', '6,2 giây', '250 km/h', '7,3 L/100 km', '4.949 x 1.880 x 1.468 mm'],
      ['E 300 AMG Night Edition', 3359000000],
      'E 300 AMG kết hợp sự lịch lãm của E-Class với gói thể thao AMG Line, lưới tản nhiệt hình ngôi sao và cụm đèn hậu hình ngôi sao đặc trưng.'],
    ['Mercedes-Benz S 450 4MATIC', 'S-Class', 'Sedan', 'Sedan hạng sang cỡ lớn', 'S 450 4MATIC', 5039000000, 'I6 3.0L Turbo + EQ Boost 48V', 367, 'Hybrid', 5, 2025, 'Mới', '#0f1012', 1, 'top',
      ['2.999 cc', '500 Nm', '9G-TRONIC tự động 9 cấp', '4MATIC dẫn động 4 bánh', '5,1 giây', '250 km/h', '8,4 L/100 km', '5.289 x 1.954 x 1.503 mm'],
      ['S 450 4MATIC Luxury', 5559000000],
      'Biểu tượng của sự xa xỉ. S-Class định nghĩa chuẩn mực mới với MBUX Head-up Display thực tế tăng cường, ghế sau Executive massage đá nóng và hệ thống treo thông minh.'],
    ['Mercedes-Maybach S 680 4MATIC', 'S-Class', 'Sedan', 'Sedan siêu sang', 'Maybach S 680', 16990000000, 'V12 6.0L Bi-Turbo', 612, 'Xăng', 4, 2025, 'Mới', '#2b2c2e', 0, 'top',
      ['5.980 cc', '900 Nm', '9G-TRONIC tự động 9 cấp', '4MATIC dẫn động 4 bánh', '4,5 giây', '250 km/h', '13,3 L/100 km', '5.469 x 1.921 x 1.510 mm'],
      ['Maybach S 680 Haute Voiture', 19990000000],
      'Đỉnh cao của nghệ thuật chế tác: động cơ V12, khoang sau với ghế ngả 43,5°, tủ lạnh, ly champagne mạ bạc và cửa đóng mở bằng điện cho hàng ghế sau.'],
    ['Mercedes-Benz GLC 200 4MATIC', 'GLC', 'SUV', 'SUV hạng sang cỡ trung', 'GLC 200 4MATIC', 2299000000, 'I4 2.0L Turbo + EQ Boost 48V', 204, 'Hybrid', 5, 2025, 'Mới', '#e9eaeb', 0, 'entry',
      ['1.999 cc', '320 Nm', '9G-TRONIC tự động 9 cấp', '4MATIC dẫn động 4 bánh', '7,8 giây', '217 km/h', '7,8 L/100 km', '4.716 x 1.890 x 1.640 mm'],
      ['GLC 200 4MATIC Avantgarde', 2449000000],
      'SUV bán chạy nhất của Mercedes-Benz với chức năng "Nắp ca-pô trong suốt", khả năng vận hành đa địa hình 4MATIC và khoang hành lý 620 lít.'],
    ['Mercedes-Benz GLC 300 4MATIC Coupé', 'GLC', 'Coupe', 'SUV Coupé hạng sang', 'GLC 300 4MATIC Coupé', 3119000000, 'I4 2.0L Turbo + EQ Boost 48V', 258, 'Hybrid', 5, 2025, 'Mới', '#6b1d22', 0, 'entry',
      ['1.999 cc', '400 Nm', '9G-TRONIC tự động 9 cấp', '4MATIC dẫn động 4 bánh', '6,2 giây', '240 km/h', '8,1 L/100 km', '4.763 x 1.890 x 1.605 mm'],
      ['GLC 300 4MATIC Coupé AMG Plus', 3299000000],
      'Kết hợp vẻ năng động của coupé với sự đa dụng của SUV, đường mái dốc thể thao và gói ngoại thất AMG Line tiêu chuẩn.'],
    ['Mercedes-Benz GLE 450 4MATIC', 'GLE', 'SUV', 'SUV hạng sang cỡ lớn', 'GLE 450 4MATIC', 4369000000, 'I6 3.0L Turbo + EQ Boost 48V', 381, 'Hybrid', 7, 2025, 'Mới', '#2c3e50', 1, 'mid',
      ['2.999 cc', '500 Nm', '9G-TRONIC tự động 9 cấp', '4MATIC dẫn động 4 bánh', '5,6 giây', '250 km/h', '9,3 L/100 km', '4.924 x 1.947 x 1.772 mm'],
      ['GLE 450 4MATIC Exclusive', 4689000000],
      'SUV 7 chỗ mạnh mẽ với động cơ I6 3.0L, hệ thống treo AIRMATIC và không gian rộng rãi cho cả gia đình.'],
    ['Mercedes-Benz GLS 450 4MATIC', 'GLS', 'SUV', 'SUV hạng sang cỡ lớn 7 chỗ', 'GLS 450 4MATIC', 5309000000, 'I6 3.0L Turbo + EQ Boost 48V', 381, 'Hybrid', 7, 2025, 'Mới', '#141517', 0, 'top',
      ['2.999 cc', '500 Nm', '9G-TRONIC tự động 9 cấp', '4MATIC dẫn động 4 bánh', '6,1 giây', '246 km/h', '9,8 L/100 km', '5.209 x 1.956 x 1.838 mm'],
      ['GLS 450 4MATIC Luxury', 5809000000],
      '"S-Class của dòng SUV": 7 ghế chỉnh điện, MBUX hàng ghế sau với tablet riêng và hệ thống treo E-ACTIVE BODY CONTROL.'],
    ['Mercedes-Maybach GLS 600 4MATIC', 'GLS', 'SUV', 'SUV siêu sang', 'Maybach GLS 600', 12990000000, 'V8 4.0L Bi-Turbo + EQ Boost', 557, 'Hybrid', 4, 2025, 'Mới', '#4a3b33', 0, 'top',
      ['3.982 cc', '730 Nm', '9G-TRONIC tự động 9 cấp', '4MATIC dẫn động 4 bánh', '4,9 giây', '250 km/h', '12,0 L/100 km', '5.205 x 2.030 x 1.838 mm'],
      ['Maybach GLS 600 Night Series', 14490000000],
      'SUV siêu sang với cấu hình 4 ghế, khoang sau tách biệt, tủ lạnh, bàn gập và nước sơn hai tông màu thủ công.'],
    ['Mercedes-AMG C 63 S E PERFORMANCE', 'AMG', 'Sedan', 'Hiệu suất cao', 'AMG C 63 S E PERFORMANCE', 4950000000, 'I4 2.0L Turbo + Mô-tơ điện (PHEV)', 680, 'Hybrid', 5, 2025, 'Mới', '#9aa0a6', 0, 'amg',
      ['1.991 cc', '1.020 Nm', 'AMG SPEEDSHIFT MCT 9G', '4MATIC+ dẫn động 4 bánh', '3,4 giây', '280 km/h', '6,9 L/100 km', '4.842 x 1.900 x 1.458 mm'],
      ['AMG C 63 S E PERFORMANCE F1 Edition', 5450000000],
      'Công nghệ hybrid lấy cảm hứng từ F1: động cơ 2.0L tăng áp điện kết hợp mô-tơ điện cầu sau, tổng công suất 680 mã lực và mô-men xoắn 1.020 Nm.'],
    ['Mercedes-AMG GT 63 4MATIC+ Coupé', 'AMG', 'Coupe', 'Xe thể thao hiệu suất cao', 'AMG GT 63 4MATIC+', 10990000000, 'V8 4.0L Bi-Turbo', 585, 'Xăng', 4, 2025, 'Mới', '#8a8d91', 1, 'amg',
      ['3.982 cc', '800 Nm', 'AMG SPEEDSHIFT MCT 9G', '4MATIC+ dẫn động 4 bánh', '3,2 giây', '315 km/h', '14,1 L/100 km', '4.728 x 1.984 x 1.354 mm'],
      ['AMG GT 63 PRO 4MATIC+', 12490000000],
      'Xe thể thao 2+2 chỗ được chế tạo thủ công tại Affalterbach theo triết lý "One man, one engine", hệ thống treo chủ động AMG ACTIVE RIDE CONTROL.'],
    ['Mercedes-AMG SL 43', 'AMG', 'Convertible', 'Mui trần thể thao', 'AMG SL 43', 6909000000, 'I4 2.0L Turbo điện (e-Turbo)', 381, 'Xăng', 4, 2024, 'Xe trưng bày', '#b3131b', 0, 'amg',
      ['1.991 cc', '480 Nm', 'AMG SPEEDSHIFT MCT 9G', 'Cầu sau (RWD)', '4,9 giây', '275 km/h', '9,4 L/100 km', '4.700 x 1.915 x 1.353 mm'],
      ['AMG SL 43 Performance', 7409000000],
      'Huyền thoại SL trở lại với mui vải xếp điện trong 15 giây, cấu hình 2+2 và bộ tăng áp điện kế thừa từ công nghệ F1.'],
    ['Mercedes-AMG G 63', 'AMG', 'SUV', 'SUV địa hình hiệu suất cao', 'AMG G 63', 11750000000, 'V8 4.0L Bi-Turbo + EQ Boost', 585, 'Hybrid', 5, 2025, 'Mới', '#2b2c2e', 0, 'amg',
      ['3.982 cc', '850 Nm', 'AMG SPEEDSHIFT TCT 9G', '4MATIC dẫn động 4 bánh, 3 khoá vi sai', '4,4 giây', '220 km/h', '15,7 L/100 km', '4.873 x 1.984 x 1.966 mm'],
      ['AMG G 63 Grand Edition', 13990000000],
      'Biểu tượng địa hình bất tử với khung gầm rời, 3 khoá vi sai và động cơ V8 Bi-Turbo 585 mã lực.'],
    ['Mercedes-Benz CLE 300 4MATIC Coupé', 'CLE', 'Coupe', 'Coupé hạng sang', 'CLE 300 4MATIC Coupé', 3239000000, 'I4 2.0L Turbo + EQ Boost 48V', 258, 'Hybrid', 4, 2025, 'Mới', '#1d3b5c', 0, 'entry',
      ['1.999 cc', '400 Nm', '9G-TRONIC tự động 9 cấp', '4MATIC dẫn động 4 bánh', '5,6 giây', '250 km/h', '7,4 L/100 km', '4.850 x 1.860 x 1.428 mm'],
      ['CLE 300 4MATIC Coupé AMG Line Plus', 3449000000],
      'Coupé 2 cửa thanh lịch, kế thừa tinh hoa của C-Class Coupé và E-Class Coupé với đường nét không khung cửa kính.'],
    ['Mercedes-Benz CLE 300 4MATIC Cabriolet', 'CLE', 'Convertible', 'Mui trần hạng sang', 'CLE 300 4MATIC Cabriolet', 3469000000, 'I4 2.0L Turbo + EQ Boost 48V', 258, 'Hybrid', 4, 2024, 'Xe lướt', '#e6e2d6', 0, 'entry',
      ['1.999 cc', '400 Nm', '9G-TRONIC tự động 9 cấp', '4MATIC dẫn động 4 bánh', '6,0 giây', '250 km/h', '7,6 L/100 km', '4.850 x 1.860 x 1.425 mm'],
      ['CLE 300 4MATIC Cabriolet AMG Line Plus', 3679000000],
      'Mui vải đóng mở trong 20 giây khi xe chạy đến 60 km/h, hệ thống AIRSCARF sưởi gáy và AIRCAP giảm gió xoáy.'],
    ['Mercedes-Benz EQA 250', 'EQA', 'SUV', 'SUV điện cỡ nhỏ', 'EQA 250', 2199000000, 'Mô-tơ điện đồng bộ (cầu trước)', 190, 'Điện', 5, 2025, 'Mới', '#cfd2d4', 0, 'ev',
      ['—', '385 Nm', 'Hộp số 1 cấp', 'Cầu trước (FWD)', '8,6 giây', '160 km/h', '15,7 kWh/100 km', '4.463 x 1.834 x 1.624 mm'],
      ['EQA 250 AMG Line', 2349000000],
      'Cửa ngõ bước vào thế giới xe điện Mercedes-EQ: nhỏ gọn, linh hoạt trong đô thị với lưới tản nhiệt Black Panel và dải đèn LED nối liền.',
      [528, 66.5, 'DC 100 kW: 10–80% trong 35 phút · AC 11 kW: 5 giờ 45 phút', 'Navigation with Electric Intelligence, bơm nhiệt, phục hồi năng lượng 4 cấp']],
    ['Mercedes-Benz EQB 250+', 'EQB', 'SUV', 'SUV điện 7 chỗ', 'EQB 250+', 2429000000, 'Mô-tơ điện đồng bộ (cầu trước)', 190, 'Điện', 7, 2025, 'Mới', '#53606a', 0, 'ev',
      ['—', '385 Nm', 'Hộp số 1 cấp', 'Cầu trước (FWD)', '8,9 giây', '160 km/h', '16,2 kWh/100 km', '4.684 x 1.834 x 1.701 mm'],
      ['EQB 250+ AMG Line', 2589000000],
      'SUV điện hiếm hoi có 7 chỗ ngồi, không gian linh hoạt cho gia đình và tầm hoạt động trên 500 km.',
      [535, 70.5, 'DC 100 kW: 10–80% trong 32 phút · AC 11 kW: 6 giờ', 'Hàng ghế thứ ba gập phẳng, MBUX tiêu chuẩn, sạc thông minh theo lịch']],
    ['Mercedes-Benz EQE 500 4MATIC', 'EQE', 'Sedan', 'Sedan điện cỡ trung', 'EQE 500 4MATIC', 3999000000, '2 mô-tơ điện (AWD)', 408, 'Điện', 5, 2025, 'Mới', '#2f3a45', 0, 'ev',
      ['—', '858 Nm', 'Hộp số 1 cấp', '4MATIC dẫn động 4 bánh', '4,7 giây', '210 km/h', '17,6 kWh/100 km', '4.946 x 1.961 x 1.512 mm'],
      ['EQE 500 4MATIC AMG Line', 4299000000],
      'Sedan điện thiết kế "one-bow" liền mạch, hệ số cản gió chỉ 0,22 Cd và khoang cabin yên tĩnh như S-Class.',
      [600, 90.6, 'DC 170 kW: 10–80% trong 32 phút · AC 11 kW: 9 giờ 30 phút', 'Đánh lái bánh sau 10°, MBUX Hyperscreen tuỳ chọn, HEPA lọc không khí']],
    ['Mercedes-Benz EQS 450+', 'EQS', 'Sedan', 'Sedan điện hạng sang cỡ lớn', 'EQS 450+', 4839000000, 'Mô-tơ điện (cầu sau)', 333, 'Điện', 5, 2025, 'Mới', '#d9dadb', 1, 'ev',
      ['—', '568 Nm', 'Hộp số 1 cấp', 'Cầu sau (RWD)', '6,2 giây', '210 km/h', '16,7 kWh/100 km', '5.216 x 1.926 x 1.512 mm'],
      ['EQS 450+ Hyperscreen', 5239000000],
      'Sedan điện có tính khí động học tốt nhất thế giới (0,20 Cd), quãng đường gần 770 km và màn hình MBUX Hyperscreen.',
      [769, 107.8, 'DC 200 kW: 10–80% trong 31 phút · AC 22 kW: 5 giờ 30 phút', 'MBUX Hyperscreen 56", đánh lái bánh sau 10°, cửa tự động mở']],
    ['Mercedes-Benz EQS 500 4MATIC SUV', 'EQS SUV', 'SUV', 'SUV điện hạng sang 7 chỗ', 'EQS 500 4MATIC SUV', 5629000000, '2 mô-tơ điện (AWD)', 449, 'Điện', 7, 2025, 'Mới', '#141517', 0, 'ev',
      ['—', '828 Nm', 'Hộp số 1 cấp', '4MATIC dẫn động 4 bánh', '4,8 giây', '210 km/h', '21,7 kWh/100 km', '5.125 x 1.959 x 1.718 mm'],
      ['EQS 580 4MATIC SUV', 6149000000],
      'SUV điện 7 chỗ đầu bảng của Mercedes-EQ, hệ thống treo AIRMATIC, chế độ Offroad và khả năng kéo đến 1.800 kg.',
      [613, 108.4, 'DC 200 kW: 10–80% trong 31 phút · AC 22 kW: 5 giờ 45 phút', 'MBUX Hyperscreen, AIRMATIC, chế độ Offroad với nắp ca-pô trong suốt']]
  ];

  /** Ảnh ban đầu của một mẫu xe: ảnh thật trong photos.js, ảnh render SVG cho phần chưa có ảnh thật */
  function defaultImages(name, isElectric) {
    const real = window.CarPhotos.forCar(name);
    if (!real) {
      return [['thumb', 'art:exterior', 'Ảnh đại diện'], ['exterior', 'art:exterior', 'Ngoại thất – thân xe'], ['exterior', 'art:exterior-rear', 'Ngoại thất – góc đối diện'],
        ['interior', 'art:interior', 'Nội thất'], ['cockpit', 'art:cockpit', 'Khoang lái'], ['engine', 'art:engine', isElectric ? 'Pin & mô-tơ điện' : 'Động cơ']]
        .map(([type, url, caption]) => ({ type, url, caption }));
    }
    if (!real.some((x) => x.type === 'engine')) real.push({ type: 'engine', url: 'art:engine', caption: isElectric ? 'Sơ đồ minh hoạ pin & mô-tơ điện' : 'Hình minh hoạ động cơ' });
    return real;
  }

  /** Nâng cấp DB phiên bản 5: đổi URL Wikimedia sang ảnh đã lưu trong assets/img/cars */
  function localizeImages(db) {
    const res = db.exec("SELECT id, url FROM car_images WHERE url LIKE 'https://thumb.wikimedia.org/%'");
    (res.length ? res[0].values : []).forEach(([id, u]) => {
      const path = window.CarPhotos.localPath(u);
      if (path) db.run('UPDATE car_images SET url = ? WHERE id = ?', [path, id]);
    });
  }

  /** Nâng cấp DB phiên bản 6: thêm ảnh showroom và dùng làm ảnh đại diện nếu quản trị viên chưa đổi ảnh đại diện */
  function addShowroom(db) {
    const res = db.exec('SELECT id, name FROM cars');
    (res.length ? res[0].values : []).forEach(([id, name]) => {
      const old = window.CarPhotos.oldThumb(name);
      if (!old) return;
      const url = window.CarPhotos.showroom(name);
      db.run("UPDATE car_images SET url = ? WHERE car_id = ? AND type = 'thumb' AND url = ?", [url, id, old]);
      db.run("INSERT INTO car_images (car_id,type,url,caption,sort) VALUES (?,'exterior',?,?,(SELECT COALESCE(MIN(sort),0) - 1 FROM car_images WHERE car_id = ?))", [id, url, window.CarPhotos.SHOWROOM_CAPTION, id]);
    });
  }

  /** Nâng cấp DB phiên bản 7: đổi ảnh showroom của EQS 450+ sang xe đen, góc bên hông */
  function swapEqs(db) {
    const old = 'assets/img/showroom/110-mercedes-benz-eqs-450-zaa-297123-front.jpg';
    const res = db.exec(`SELECT DISTINCT car_id FROM car_images WHERE url = '${old}'`);
    (res.length ? res[0].values : []).forEach(([id]) => {
      db.run('UPDATE car_images SET url = ? WHERE car_id = ? AND url = ?', [window.CarPhotos.showroom('Mercedes-Benz EQS 450+'), id, old]);
      db.run("INSERT INTO car_images (car_id,type,url,caption,sort) VALUES (?,'exterior',?,?,(SELECT MAX(sort) FROM car_images WHERE car_id = ? AND type = 'exterior'))",
        [id, window.CarPhotos.path(120), 'Màu đen Obsidian – bên hông', id]);
    });
  }

  /** Nâng cấp DB phiên bản 9 trở xuống: thay hình vẽ (và ảnh Munich của bản 9) của đại lý mẫu bằng ảnh thật, giữ ảnh quản trị viên đã đổi */
  function dealerPhotos(db) {
    DEALERS.forEach(([name]) => db.run("UPDATE dealers SET image = ? WHERE name = ? AND image IN ('art:showroom', 'assets/img/dealers/munich.jpg')", [window.CarPhotos.dealer(name), name]));
  }

  /** Nâng cấp DB phiên bản 4: thay ảnh mẫu cũ bằng ảnh xe thật, giữ nguyên ảnh người quản trị đã thêm và mọi dữ liệu khác */
  function upgradeImages(db) {
    const oldSeed = Object.values(OLD_PHOTOS).map((id) => `https://images.unsplash.com/photo-${id}?`);
    const isSeed = (u) => u.startsWith('art:') || oldSeed.some((p) => u.startsWith(p));
    const res = db.exec('SELECT id, name, is_electric FROM cars');
    db.exec('BEGIN');
    try {
      (res.length ? res[0].values : []).forEach(([id, name, ev]) => {
        if (!window.CarPhotos.forCar(name)) return;
        const rows = db.exec(`SELECT id, type, url FROM car_images WHERE car_id = ${id} ORDER BY sort, id`);
        const all = rows.length ? rows[0].values : [];
        const custom = all.filter((r) => !isSeed(r[2]));
        const customThumb = custom.some((r) => r[1] === 'thumb');
        all.filter((r) => isSeed(r[2])).forEach((r) => db.run('DELETE FROM car_images WHERE id = ?', [r[0]]));
        let s = custom.length;
        custom.forEach((r, i) => db.run('UPDATE car_images SET sort = ? WHERE id = ?', [i, r[0]]));
        defaultImages(name, ev).filter((x) => !(customThumb && x.type === 'thumb'))
          .forEach((x) => db.run('INSERT INTO car_images (car_id,type,url,caption,sort) VALUES (?,?,?,?,?)', [id, x.type, x.url, x.caption, s++]));
      });
      db.exec('COMMIT');
    } catch (e) { db.exec('ROLLBACK'); throw e; }
  }

  const LINES = [
    { key: 'C-Class', name: 'Mercedes-Benz C-Class', lines: ['C-Class'], segment: 'Sedan hạng sang cỡ nhỏ' },
    { key: 'E-Class', name: 'Mercedes-Benz E-Class', lines: ['E-Class'], segment: 'Sedan hạng sang cỡ trung' },
    { key: 'S-Class', name: 'Mercedes-Benz S-Class', lines: ['S-Class'], segment: 'Sedan hạng sang cỡ lớn' },
    { key: 'GLC', name: 'Mercedes-Benz GLC', lines: ['GLC'], segment: 'SUV hạng sang cỡ trung' },
    { key: 'GLE', name: 'Mercedes-Benz GLE', lines: ['GLE'], segment: 'SUV hạng sang cỡ lớn' },
    { key: 'GLS', name: 'Mercedes-Benz GLS', lines: ['GLS'], segment: 'SUV hạng sang 7 chỗ' },
    { key: 'AMG', name: 'Mercedes-AMG', lines: ['AMG'], segment: 'Hiệu suất cao' },
    { key: 'EQE-EQS', name: 'Mercedes-Benz EQE / EQS', lines: ['EQE', 'EQS', 'EQS SUV'], segment: 'Sedan & SUV thuần điện' }
  ];

  const DEALERS = [
    ['Mercedes-Benz Long Biên', 'Hà Nội', 'Số 5 Nguyễn Văn Linh, P. Gia Thụy, Q. Long Biên, Hà Nội', '024 3872 5555', 'Thứ 2 – Chủ nhật: 8:00 – 18:00', 'Showroom 3S tiêu chuẩn MAR2020, xưởng dịch vụ 20 khoang sửa chữa.'],
    ['Mercedes-Benz Láng Hạ', 'Hà Nội', 'Số 8 Láng Hạ, P. Thành Công, Q. Ba Đình, Hà Nội', '024 3514 8888', 'Thứ 2 – Thứ 7: 8:00 – 17:30', 'Showroom trung tâm, trưng bày đầy đủ dải sản phẩm Mercedes-Benz và Mercedes-AMG.'],
    ['Mercedes-Benz Mỹ Đình', 'Hà Nội', 'Số 2 Phạm Hùng, P. Mỹ Đình 2, Q. Nam Từ Liêm, Hà Nội', '024 3787 6868', 'Thứ 2 – Chủ nhật: 8:00 – 18:00', 'Trung tâm trải nghiệm xe điện Mercedes-EQ với trạm sạc nhanh DC.'],
    ['Mercedes-Benz Quận 1', 'TP. Hồ Chí Minh', 'Số 38 Tôn Đức Thắng, P. Bến Nghé, Quận 1, TP. Hồ Chí Minh', '028 3822 6666', 'Thứ 2 – Chủ nhật: 8:00 – 18:00', 'Showroom flagship khu trung tâm, phòng chờ khách hàng hạng thương gia.'],
    ['Mercedes-Benz Phú Mỹ Hưng', 'TP. Hồ Chí Minh', 'Số 801 Nguyễn Văn Linh, P. Tân Phú, Quận 7, TP. Hồ Chí Minh', '028 5413 7777', 'Thứ 2 – Chủ nhật: 8:00 – 18:30', 'Showroom kết hợp xưởng dịch vụ đồng sơn đạt chuẩn Mercedes-Benz toàn cầu.'],
    ['Mercedes-Benz Gò Vấp', 'TP. Hồ Chí Minh', 'Số 18 Phạm Văn Đồng, P. 3, Q. Gò Vấp, TP. Hồ Chí Minh', '028 3984 5555', 'Thứ 2 – Thứ 7: 8:00 – 17:30', 'Chuyên dòng SUV và Mercedes-AMG, khu vực bàn giao xe riêng tư.'],
    ['Mercedes-Benz Đà Nẵng', 'Đà Nẵng', 'Số 100 Nguyễn Văn Linh, P. Nam Dương, Q. Hải Châu, Đà Nẵng', '0236 3655 888', 'Thứ 2 – Chủ nhật: 8:00 – 17:30', 'Đại lý 3S phục vụ khu vực miền Trung – Tây Nguyên.'],
    ['Mercedes-Benz Hải Phòng', 'Hải Phòng', 'Số 15 Lê Hồng Phong, P. Đông Khê, Q. Ngô Quyền, Hải Phòng', '0225 3726 999', 'Thứ 2 – Thứ 7: 8:00 – 17:30', 'Showroom và xưởng dịch vụ cho khu vực Duyên hải Bắc Bộ.'],
    ['Mercedes-Benz Cần Thơ', 'Cần Thơ', 'Số 59 Đại lộ Hòa Bình, P. Tân An, Q. Ninh Kiều, Cần Thơ', '0292 3766 777', 'Thứ 2 – Thứ 7: 8:00 – 17:30', 'Đại lý ủy quyền phục vụ khu vực Đồng bằng sông Cửu Long.'],
    ['Mercedes-Benz Nha Trang', 'Khánh Hòa', 'Số 9 Đường 23/10, P. Phương Sơn, TP. Nha Trang, Khánh Hòa', '0258 3888 666', 'Thứ 2 – Thứ 7: 8:00 – 17:00', 'Điểm bán hàng và dịch vụ khu vực Nam Trung Bộ.']
  ];

  const SAMPLE_PEOPLE = [
    ['Nguyễn Minh Anh', '0912345678', 'minhanh.nguyen@example.com', 'Hà Nội'],
    ['Trần Quốc Bảo', '0987654321', 'quocbao.tran@example.com', 'TP. Hồ Chí Minh'],
    ['Lê Thu Hà', '0909123456', 'thuha.le@example.com', 'TP. Hồ Chí Minh'],
    ['Phạm Đức Huy', '0938222333', 'duchuy.pham@example.com', 'Đà Nẵng'],
    ['Hoàng Ngọc Lan', '0356789012', 'ngoclan.hoang@example.com', 'Hà Nội'],
    ['Vũ Hải Đăng', '0773456789', 'haidang.vu@example.com', 'Hải Phòng'],
    ['Đặng Thảo Vy', '0868123123', 'thaovy.dang@example.com', 'Cần Thơ'],
    ['Bùi Gia Khang', '0911888999', 'giakhang.bui@example.com', 'TP. Hồ Chí Minh'],
    ['Đỗ Khánh Linh', '0326111222', 'khanhlinh.do@example.com', 'Hà Nội'],
    ['Ngô Thành Trung', '0944555666', 'thanhtrung.ngo@example.com', 'Khánh Hòa'],
    ['Phan Mỹ Duyên', '0901222444', 'myduyen.phan@example.com', 'TP. Hồ Chí Minh'],
    ['Lý Quang Vinh', '0965333777', 'quangvinh.ly@example.com', 'Hà Nội'],
    ['Trịnh Bảo Ngọc', '0388999000', 'baongoc.trinh@example.com', 'Đà Nẵng'],
    ['Mai Tuấn Kiệt', '0839777888', 'tuankiet.mai@example.com', 'TP. Hồ Chí Minh']
  ];

  function pad(n) { return String(n).padStart(2, '0'); }
  function fmtDate(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function fmtDT(d) { return `${fmtDate(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}:00`; }

  function apply(db) {
    db.exec(SCHEMA);
    const insCar = db.prepare(`INSERT INTO cars (name,line,segment,category,version,price,engine,power_hp,fuel,seats,year,condition,color,description,is_featured,is_electric,range_km,battery_kwh,charge_time,ev_tech)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
    const insVer = db.prepare('INSERT INTO car_versions (car_id,name,price,engine,power_hp,highlights,sort) VALUES (?,?,?,?,?,?,?)');
    const insImg = db.prepare('INSERT INTO car_images (car_id,type,url,caption,sort) VALUES (?,?,?,?,?)');
    const insSpec = db.prepare(`INSERT INTO car_specs (car_id,engine,displacement,max_power,torque,gearbox,drivetrain,acceleration,top_speed,consumption,dimensions,seats,f_mbux,f_display,f_audio,f_assist,f_safety,f_interior)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);

    db.exec('BEGIN');
    CARS.forEach((c) => {
      const [name, line, segment, category, version, price, engine, hp, fuel, seats, year, condition, color, featured, tier, sp, v2, desc, ev] = c;
      insCar.run([name, line, segment, category, version, price, engine, hp, fuel, seats, year, condition, color, desc, featured, fuel === 'Điện' ? 1 : 0,
        ev ? ev[0] : null, ev ? ev[1] : null, ev ? ev[2] : null, ev ? ev[3] : null]);
      const id = db.exec('SELECT last_insert_rowid()')[0].values[0][0];
      const T = TIERS[tier];
      insVer.run([id, version, price, engine, hp, T.base, 0]);
      insVer.run([id, v2[0], v2[1], engine, hp, T.up, 1]);
      const hpTxt = `${hp} mã lực`;
      insSpec.run([id, engine, sp[0], hpTxt, sp[1], sp[2], sp[3], sp[4], sp[5], sp[6], sp[7], `${seats} chỗ`, ...T.f]);

      defaultImages(name, fuel === 'Điện').forEach((x, s) => insImg.run([id, x.type, x.url, x.caption, s]));
    });

    const insDealer = db.prepare('INSERT INTO dealers (name,city,address,phone,hours,image,description) VALUES (?,?,?,?,?,?,?)');
    DEALERS.forEach((d) => insDealer.run([d[0], d[1], d[2], d[3], d[4], window.CarPhotos.dealer(d[0]) || 'art:showroom', d[5]]));

    // Lượt đăng ký mẫu trải đều 14 ngày gần nhất để có dữ liệu thống kê
    const cars = db.exec('SELECT id, name FROM cars')[0].values;
    const dealers = db.exec('SELECT id, city FROM dealers')[0].values;
    const insTd = db.prepare(`INSERT INTO test_drive (full_name,phone,email,city,dealer_id,car_id,version_id,car_label,drive_date,time_slot,note,status,created_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`);
    const statuses = ['Hoàn thành', 'Đã liên hệ', 'Mới'];
    const slots = ['08:00 – 09:30', '09:30 – 11:00', '13:30 – 15:00', '15:00 – 16:30'];
    const now = new Date();
    const counts = [1, 0, 2, 1, 3, 1, 2, 0, 1, 2, 3, 1, 2, 1];
    let k = 0;
    counts.forEach((cnt, dayIdx) => {
      for (let i = 0; i < cnt; i++) {
        const p = SAMPLE_PEOPLE[k % SAMPLE_PEOPLE.length];
        const car = cars[(k * 5 + 3) % cars.length];
        const ver = db.exec(`SELECT id, name FROM car_versions WHERE car_id=${car[0]} ORDER BY sort LIMIT 1`)[0].values[0];
        const dealer = dealers.find((d) => d[1] === p[3]) || dealers[0];
        const created = new Date(now); created.setDate(now.getDate() - (13 - dayIdx)); created.setHours(9 + (k % 8), (k * 13) % 60);
        const drive = new Date(created); drive.setDate(created.getDate() + 3 + (k % 4));
        const st = dayIdx < 6 ? statuses[0] : dayIdx < 11 ? statuses[k % 2 ? 1 : 0] : statuses[2];
        insTd.run([p[0], p[1], p[2], p[3], dealer[0], car[0], ver[0], `${car[1]} – ${ver[1]}`, fmtDate(drive), slots[k % 4], k % 3 ? '' : 'Muốn trải nghiệm trên cao tốc.', st, fmtDT(created)]);
        k++;
      }
    });

    const insQ = db.prepare('INSERT INTO quote_requests (full_name,phone,email,city,car_id,version_id,car_label,note,status,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)');
    [0, 3, 6, 9, 12].forEach((pi, i) => {
      const p = SAMPLE_PEOPLE[pi];
      const car = cars[(i * 4 + 1) % cars.length];
      const ver = db.exec(`SELECT id, name FROM car_versions WHERE car_id=${car[0]} ORDER BY sort DESC LIMIT 1`)[0].values[0];
      const d = new Date(now); d.setDate(now.getDate() - (i * 2)); d.setHours(10 + i, 15);
      insQ.run([p[0], p[1], p[2], p[3], car[0], ver[0], `${car[1]} – ${ver[1]}`, i % 2 ? 'Báo giá lăn bánh và chương trình trả góp.' : 'Cần báo giá kèm màu sơn có sẵn.', i < 2 ? 'Mới' : 'Đã liên hệ', fmtDT(d)]);
    });
    db.exec('COMMIT');
    [insCar, insVer, insImg, insSpec, insDealer, insTd, insQ].forEach((st) => st.free());
  }

  window.Seed = { VERSION: 10, SCHEMA, apply, upgradeImages, localizeImages, addShowroom, swapEqs, dealerPhotos, LINES };
})();
