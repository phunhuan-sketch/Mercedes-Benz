/* =========================================================
   photos.js – Ảnh xe thật từ Wikimedia Commons (giấy phép tự do).
   PHOTOS: số ảnh -> [file trong assets/img/cars, tác giả, giấy phép, link giấy phép, trang gốc]
   CARS:   tên mẫu xe -> [[số ảnh, loại, chú thích], ...]
           (ảnh đại diện và ảnh ngoại thất đầu tiên là ảnh trong SHOWROOM)
   Khi thêm hoặc đổi ảnh, giữ đủ tác giả và giấy phép để ghi nguồn.
   ========================================================= */
(function () {
  'use strict';

  const PHOTOS = {
    1: ["assets/img/cars/001-mercedes-benz-c-200-avantgarde-w206-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_C_200_AVANTGARDE_(W206)_front.jpg"],
    2: ["assets/img/cars/002-mercedes-benz-c-200-avantgarde-w206-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_C_200_AVANTGARDE_(W206)_rear.jpg"],
    3: ["assets/img/cars/003-mercedes-benz-c-200-4matic-avantgarde-w206-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_C_200_4MATIC_AVANTGARDE_(W206)_front.jpg"],
    4: ["assets/img/cars/004-mercedes-benz-c-200-4matic-avantgarde-w206-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_C_200_4MATIC_AVANTGARDE_(W206)_rear.jpg"],
    5: ["assets/img/cars/005-mercedes-benz-c-200-avantgarde-w206-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_C_200_AVANTGARDE_(W206)_interior.jpg"],
    6: ["assets/img/cars/006-mb-c236-17.jpg", "Herranderssvensson", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:MB_C236_17.jpg"],
    7: ["assets/img/cars/007-mercedes-benz-w206-c-300-4matic-amg-line-graphite-grey-1.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W206_C_300_4MATIC_AMG_Line_Graphite_Grey_(1).jpg"],
    8: ["assets/img/cars/008-mercedes-benz-w206-c-300-4matic-amg-line-graphite-grey-3.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W206_C_300_4MATIC_AMG_Line_Graphite_Grey_(3).jpg"],
    9: ["assets/img/cars/009-mercedes-benz-w206-c-300-4matic-amg-line-polar-white-15.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W206_C_300_4MATIC_AMG_Line_Polar_White_(15).jpg"],
    10: ["assets/img/cars/010-mercedes-benz-w206-c-300-4matic-amg-line-polar-white-25.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W206_C_300_4MATIC_AMG_Line_Polar_White_(25).jpg"],
    11: ["assets/img/cars/011-mercedes-benz-c-200-4matic-avantgarde-w206-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_C_200_4MATIC_AVANTGARDE_(W206)_interior.jpg"],
    12: ["assets/img/cars/012-mercedes-benz-w214-e-200-avantgarde-high-tech-silver-4.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W214_E_200_AVANTGARDE_High_Tech_Silver_(4).jpg"],
    13: ["assets/img/cars/013-mercedes-benz-w214-e-200-avantgarde-high-tech-silver-10.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W214_E_200_AVANTGARDE_High_Tech_Silver_(10).jpg"],
    14: ["assets/img/cars/014-mercedes-benz-w214-e-200-avantgarde-high-tech-silver-14.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W214_E_200_AVANTGARDE_High_Tech_Silver_(14).jpg"],
    15: ["assets/img/cars/015-mercedes-benz-e-200-avantgarde-4aa-214050c-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_front.jpg"],
    16: ["assets/img/cars/016-mercedes-benz-e-200-avantgarde-4aa-214050c-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_interior.jpg"],
    17: ["assets/img/cars/017-mercedes-benz-w214-e-300-4matic-amg-line-obsidian-black-3.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W214_E_300_4MATIC_AMG_Line_Obsidian_Black_(3).jpg"],
    18: ["assets/img/cars/018-mercedes-benz-w214-e-300-4matic-amg-line-nortic-blue-3.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W214_E_300_4MATIC_AMG_Line_Nortic_Blue_(3).jpg"],
    19: ["assets/img/cars/019-mercedes-benz-w214-e-300-4matic-amg-line-high-tech-silver-4.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W214_E_300_4MATIC_AMG_Line_High_Tech_Silver_(4).jpg"],
    20: ["assets/img/cars/020-2024-mercedes-benz-v223-s450-4matic-in-onyx-black-front-right-06-26-20.jpg", "Ethan Llamas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2024_Mercedes-Benz_V223_S450_4MATIC_in_Onyx_Black,_front_right,_06-26-2024.jpg"],
    21: ["assets/img/cars/021-2024-mercedes-benz-v223-s450-4matic-in-onyx-black-rear-right-06-26-202.jpg", "Ethan Llamas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2024_Mercedes-Benz_V223_S450_4MATIC_in_Onyx_Black,_rear_right,_06-26-2024.jpg"],
    22: ["assets/img/cars/022-mercedes-benz-v223-s450-4matic-diamond-white-bright-front.jpg", "Ethan Llamas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_V223_S450_4MATIC_Diamond_White_Bright_-_front.jpg"],
    23: ["assets/img/cars/023-mercedes-benz-v223-s450-4matic-diamond-white-bright-rear.jpg", "Ethan Llamas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_V223_S450_4MATIC_Diamond_White_Bright_-_rear.jpg"],
    24: ["assets/img/cars/024-mercedes-benz-s-580-4matic-long-v223-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_S_580_4MATIC_long_(V223)_interior.jpg"],
    25: ["assets/img/cars/025-mercedes-benz-s-500-4matic-long-v223-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_S_500_4MATIC_long_(V223)_interior.jpg"],
    26: ["assets/img/cars/026-iaa-2021-munich-iaa10148.jpg", "Matti Blume", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/deed.en", "https://commons.wikimedia.org/wiki/File:IAA_2021,_Munich_(IAA10148).jpg"],
    27: ["assets/img/cars/027-mercedes-maybach-z223-s-680-obsidian-black-13.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_Z223_S_680_Obsidian_Black_(13).jpg"],
    28: ["assets/img/cars/028-mercedes-maybach-z223-s-680-obsidian-black-19.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_Z223_S_680_Obsidian_Black_(19).jpg"],
    29: ["assets/img/cars/029-mercedes-maybach-z223-s-680-v12-high-tech-silver-on-selenite-gray-meta.jpg", "Ethan Llamas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_Z223_S_680_V12_High_Tech_Silver_on_Selenite_Gray_Metallic_01.jpg"],
    30: ["assets/img/cars/030-mercedes-maybach-z223-s-680-v12-high-tech-silver-on-selenite-gray-meta.jpg", "Ethan Llamas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_Z223_S_680_V12_High_Tech_Silver_on_Selenite_Gray_Metallic_02.jpg"],
    31: ["assets/img/cars/031-mercedes-benz-glc-220d-4matic-x254-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLC_220d_4MATIC_(X254)_front.jpg"],
    32: ["assets/img/cars/032-mercedes-benz-glc-200-4matic-avantgarde-x-254-f-12012026.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLC_200_4MATIC_Avantgarde_(X_254)_%E2%80%93_f_12012026.jpg"],
    33: ["assets/img/cars/033-mercedes-benz-glc-200-4matic-avantgarde-x-254-h-12012026.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLC_200_4MATIC_Avantgarde_(X_254)_%E2%80%93_h_12012026.jpg"],
    34: ["assets/img/cars/034-mercedes-benz-glc-220d-4matic-x254-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLC_220d_4MATIC_(X254)_interior.jpg"],
    35: ["assets/img/cars/035-mercedes-benz-glc-220d-4matic-coupe-c254-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLC_220d_4MATIC_Coupe_(C254)_front.jpg"],
    36: ["assets/img/cars/036-mercedes-benz-glc-220d-4matic-coupe-c254-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLC_220d_4MATIC_Coupe_(C254)_rear.jpg"],
    37: ["assets/img/cars/037-mercedes-benz-glc-220-d-4matic-coupe-amg-line-c-254-f-03062024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLC_220_d_4MATIC_Coup%C3%A9_AMG_Line_(C_254)_%E2%80%93_f_03062024.jpg"],
    38: ["assets/img/cars/038-mercedes-benz-glc-220-d-4matic-coupe-amg-line-c-254-h-03062024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLC_220_d_4MATIC_Coup%C3%A9_AMG_Line_(C_254)_%E2%80%93_h_03062024.jpg"],
    39: ["assets/img/cars/039-mercedes-benz-glc-220-d-4matic-coupe-c254-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLC_220_d_4MATIC_Coup%C3%A9_(C254)_interior.jpg"],
    40: ["assets/img/cars/040-2023-mercedes-benz-w167-img-8832.jpg", "Alexander-93", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2023_Mercedes-Benz_W167_IMG_8832.jpg"],
    41: ["assets/img/cars/041-2023-mercedes-benz-w167-img-8833.jpg", "Alexander-93", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2023_Mercedes-Benz_W167_IMG_8833.jpg"],
    42: ["assets/img/cars/042-mercedes-benz-gle-amg-line-v-167-facelift-f-14042024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLE_AMG_Line_(V_167,_Facelift)_%E2%80%93_f_14042024.jpg"],
    43: ["assets/img/cars/043-mercedes-benz-gle-amg-line-v-167-facelift-h-14042024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLE_AMG_Line_(V_167,_Facelift)_%E2%80%93_h_14042024.jpg"],
    44: ["assets/img/cars/044-mercedes-benz-gle-w167-china-version-interior.jpg", "Dinkun Chen", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:MERCEDES-BENZ_GLE_(W167)_CHINA_VERSION_INTERIOR.jpg"],
    45: ["assets/img/cars/045-mercedes-benz-gle300d-4matic-w167-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLE300d_4MATIC_(W167)_interior.jpg"],
    46: ["assets/img/cars/046-26-mercedes-benz-gls450-4matic.jpg", "HJUdall", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:26_Mercedes-Benz_GLS450_4Matic.jpg"],
    47: ["assets/img/cars/047-2024-mercedes-benz-x167-gls-450-4matic-in-polar-white-rear-left-06-26.jpg", "Ethan Llamas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2024_Mercedes-Benz_X167_GLS_450_4MATIC_in_Polar_White,_rear_left,_06-26-2024.jpg"],
    48: ["assets/img/cars/048-mercedes-benz-x167-fl-gls-450-4matic-polar-white.jpg", "Ethan Llamas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_X167_FL_GLS_450_4MATIC_Polar_White.jpg"],
    49: ["assets/img/cars/049-2024-mercedes-benz-x167-gls-450-4matic-dashboard-06-26-2024.jpg", "Ethan Llamas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2024_Mercedes-Benz_X167_GLS_450_4MATIC_dashboard,_06-26-2024.jpg"],
    50: ["assets/img/cars/050-mercedes-maybach-gls600-facelift-img-0302.jpg", "Alexander-93", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_GLS600_(Facelift)_IMG_0302.jpg"],
    51: ["assets/img/cars/051-mercedes-maybach-x167-fl-gls-600-manufaktur-cote-d-azur-light-blue-3.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_X167_FL_GLS_600_MANUFAKTUR_Cote_d%27Azur_Light_Blue_(3).jpg"],
    52: ["assets/img/cars/052-mercedes-maybach-x167-fl-gls-600-manufaktur-cote-d-azur-light-blue-8.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_X167_FL_GLS_600_MANUFAKTUR_Cote_d%27Azur_Light_Blue_(8).jpg"],
    53: ["assets/img/cars/053-2025-mercedes-maybach-gls-600-4matic-night-series.jpg", "Oleg Yunakov", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2025_Mercedes-Maybach_GLS_600_4MATIC_(Night_Series).jpg"],
    54: ["assets/img/cars/054-teh-interior-of-mercedes-maybach-gls-600-x167.jpg", "Tokumeigakarinoaoshima", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Teh_interior_of_Mercedes-Maybach_GLS_600_(X167).jpg"],
    55: ["assets/img/cars/055-mercedes-maybach-gls-600-x167-interior.jpg", "Tokumeigakarinoaoshima", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_GLS_600_(X167)_interior.jpg"],
    56: ["assets/img/cars/056-mercedes-benz-engine-img-3420.jpg", "Alexander Migl", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_engine_IMG_3420.jpg"],
    57: ["assets/img/cars/057-mercedes-amg-c63-s-e-performance-w206-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_C63_S_E_PERFORMANCE_(W206)_front.jpg"],
    58: ["assets/img/cars/058-mercedes-amg-c-63-s-e-performance-w206-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_C_63_S_E_Performance_(W206)_front.jpg"],
    59: ["assets/img/cars/059-mercedes-amg-c-63-s-e-performance-w206-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_C_63_S_E_Performance_(W206)_rear.jpg"],
    60: ["assets/img/cars/060-mercedes-amg-c-63-s-e-performance-w206-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_C_63_S_E_PERFORMANCE_(W206)_interior.jpg"],
    61: ["assets/img/cars/061-mercedes-amg-m139-at-iaa-2019-img-0505.jpg", "Alexander Migl", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_M139_at_IAA_2019_IMG_0505.jpg"],
    62: ["assets/img/cars/062-mercedes-amg-gt-63-4matic-coupe-c192-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GT_63_4MATIC%2B_Coup%C3%A9_(C192)_front.jpg"],
    63: ["assets/img/cars/063-mercedes-amg-gt-63-4matic-coupe-c192-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GT_63_4MATIC%2B_Coup%C3%A9_(C192)_rear.jpg"],
    64: ["assets/img/cars/064-mercedes-amg-gt-63-4matic-coupe-c192-right.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GT_63_4MATIC%2B_Coup%C3%A9_(C192)_right.jpg"],
    65: ["assets/img/cars/065-mercedes-amg-gt-63-4matic-c-192-f-12042026.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GT_63_4MATIC%2B_(C_192)_%E2%80%93_f_12042026.jpg"],
    66: ["assets/img/cars/066-mercedes-amg-gt-63-4matic-c-192-h-12042026.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GT_63_4MATIC%2B_(C_192)_%E2%80%93_h_12042026.jpg"],
    67: ["assets/img/cars/067-mercedes-amg-gt-63-4matic-coupe-c192-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GT_63_4MATIC%2B_Coup%C3%A9_(C192)_interior.jpg"],
    68: ["assets/img/cars/068-mercedes-benz-m177-engine-dsc-8983.jpg", "Alexander Migl", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_M177_engine_DSC_8983.jpg"],
    69: ["assets/img/cars/069-mercedes-amg-sl-43-r232-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_SL_43_(R232)_front.jpg"],
    70: ["assets/img/cars/070-mercedes-amg-sl-43-r232-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_SL_43_(R232)_rear.jpg"],
    71: ["assets/img/cars/071-mercedes-amg-sl-43-r-232-f-21012024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_SL_43_(R_232)_%E2%80%93_f_21012024.jpg"],
    72: ["assets/img/cars/072-mercedes-amg-sl-43-r-232-h-21012024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_SL_43_(R_232)_%E2%80%93_h_21012024.jpg"],
    73: ["assets/img/cars/073-the-rear-seat-of-mercedes-amg-sl-43-r232.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:The_rear_seat_of_Mercedes-AMG_SL_43_(R232).jpg"],
    74: ["assets/img/cars/074-mercedes-amg-sl-43-r232-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_SL_43_(R232)_interior.jpg"],
    75: ["assets/img/cars/075-mercedes-amg-g-63-2024-dsc-0681.jpg", "Alexander-93", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_G_63_(2024%E2%80%93)_DSC_0681.jpg"],
    76: ["assets/img/cars/076-2025-mercedes-benz-g-63-amg-front.jpg", "LuvsMG481", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2025_Mercedes-Benz_G_63_AMG_front.jpg"],
    77: ["assets/img/cars/077-2025-mercedes-benz-g-63-amg-rear.jpg", "LuvsMG481", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2025_Mercedes-Benz_G_63_AMG_rear.jpg"],
    78: ["assets/img/cars/078-mercedes-amg-g-63-w463a-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_G_63_(W463A)_interior.jpg"],
    79: ["assets/img/cars/079-mercedes-benz-cle-200-coupe-sports-c236-3.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_CLE_200_Coup%C3%A9_Sports_(C236)_(3).jpg"],
    80: ["assets/img/cars/080-mercedes-benz-cle-200-coupe-sports-c236-5.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_CLE_200_Coup%C3%A9_Sports_(C236)_(5).jpg"],
    81: ["assets/img/cars/081-mb-c236-01.jpg", "Herranderssvensson", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:MB_C236_01.jpg"],
    82: ["assets/img/cars/082-mb-c236-10.jpg", "Herranderssvensson", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:MB_C236_10.jpg"],
    83: ["assets/img/cars/083-mb-c236-16.jpg", "Herranderssvensson", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:MB_C236_16.jpg"],
    84: ["assets/img/cars/084-mb-c236-14.jpg", "Herranderssvensson", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:MB_C236_14.jpg"],
    85: ["assets/img/cars/085-mercedes-benz-cle-200-cabriolet-a236-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_CLE_200_Cabriolet_(A236)_front.jpg"],
    86: ["assets/img/cars/086-mercedes-benz-cle-200-cabriolet-a236-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_CLE_200_Cabriolet_(A236)_rear.jpg"],
    87: ["assets/img/cars/087-mercedes-benz-cle-300-4matic-cabriolet-amg-line-a-236-f-08122024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_CLE_300_4MATIC_Cabriolet_AMG_Line_(A_236)_%E2%80%93_f_08122024.jpg"],
    88: ["assets/img/cars/088-mercedes-benz-cle-300-4matic-cabriolet-amg-line-a-236-h-08122024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_CLE_300_4MATIC_Cabriolet_AMG_Line_(A_236)_%E2%80%93_h_08122024.jpg"],
    89: ["assets/img/cars/089-mercedes-benz-cle-200-cabriolet-a236-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_CLE_200_Cabriolet_(A236)_interior.jpg"],
    90: ["assets/img/cars/090-mercedes-benz-h243-eqa-250-iridium-silver-metallic-1.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_H243_EQA_250_Iridium_Silver_Metallic_(1).jpg"],
    91: ["assets/img/cars/091-mercedes-benz-h243-eqa-250-iridium-silver-metallic-2.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_H243_EQA_250_Iridium_Silver_Metallic_(2).jpg"],
    92: ["assets/img/cars/092-mercedes-benz-eqa250-h243-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQA250_(H243)_front.jpg"],
    93: ["assets/img/cars/093-mercedes-benz-eqa250-h243-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQA250_(H243)_rear.jpg"],
    94: ["assets/img/cars/094-the-interior-of-mercedes-benz-eqa-250-h243.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:The_interior_of_Mercedes-Benz_EQA_250_(H243).jpg"],
    95: ["assets/img/cars/095-mercedes-benz-eqa250-h243-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQA250_(H243)_interior.jpg"],
    96: ["assets/img/cars/096-the-engineroom-of-mercedes-benz-eqa-250-h243.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:The_engineroom_of_Mercedes-Benz_EQA_250_(H243).jpg"],
    97: ["assets/img/cars/097-mercedes-benz-eqb250-x243-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQB250_(X243)_front.jpg"],
    98: ["assets/img/cars/098-mercedes-benz-eqb250-x243-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQB250_(X243)_rear.jpg"],
    99: ["assets/img/cars/099-mercedes-benz-eqb-250-progressive-x-243-f-30062024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQB_250_Progressive_(X_243)_%E2%80%93_f_30062024.jpg"],
    100: ["assets/img/cars/100-mercedes-benz-eqb-250-progressive-x-243-h-30062024.jpg", "© M 93", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQB_250_Progressive_(X_243)_%E2%80%93_h_30062024.jpg"],
    101: ["assets/img/cars/101-2022-mercedes-benz-eqb-interior.jpg", "deathpallie325", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2022_Mercedes-Benz_EQB_interior.jpg"],
    102: ["assets/img/cars/102-mercedes-benz-eqb-250-x243-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQB_250_(X243)_interior.jpg"],
    103: ["assets/img/cars/103-mercedes-benz-v295-iaa-2021-1x7a0045.jpg", "Alexander Migl", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_V295_IAA_2021_1X7A0045.jpg"],
    104: ["assets/img/cars/104-mercedes-benz-v295-iaa-2021-1x7a0046.jpg", "Alexander Migl", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_V295_IAA_2021_1X7A0046.jpg"],
    105: ["assets/img/cars/105-mercedes-benz-v295-500-1x7a6809.jpg", "Alexander-93", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_V295_500_1X7A6809.jpg"],
    106: ["assets/img/cars/106-mercedes-benz-eqe-500-4matic-v295-2023-53488853292.jpg", "Charles from Port Chester, New York", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQE_500_4MATIC_(V295,_2023)_(53488853292).jpg"],
    107: ["assets/img/cars/107-mercedes-benz-eqe-350-4matic-suv-launch-edition-x294-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQE_350_4MATIC_SUV_Launch_Edition_(X294)_interior.jpg"],
    108: ["assets/img/cars/108-mercedes-benz-v297-eqs-450-polar-white-3.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_V297_EQS_450%2B_Polar_White_(3).jpg"],
    109: ["assets/img/cars/109-mercedes-benz-v297-eqs-450-polar-white-4.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_V297_EQS_450%2B_Polar_White_(4).jpg"],
    110: ["assets/img/cars/110-mercedes-benz-eqs-450-zaa-297123-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQS_450%2B_(ZAA-297123)_front.jpg"],
    111: ["assets/img/cars/111-mercedes-benz-eqs-450-v297-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQS_450%2B_(V297)_rear.jpg"],
    112: ["assets/img/cars/112-mercedes-benz-eqs450-interior.jpg", "deathpallie325", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQS450_interior.jpg"],
    113: ["assets/img/cars/113-mercedes-benz-eqs-450-zaa-297123-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQS_450%2B_(ZAA-297123)_interior.jpg"],
    114: ["assets/img/cars/114-mercedes-benz-x296-580-img-2963.jpg", "Alexander Migl", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_X296_580_IMG_2963.jpg"],
    115: ["assets/img/cars/115-mercedes-benz-x296-580-img-2960.jpg", "Alexander Migl", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_X296_580_IMG_2960.jpg"],
    116: ["assets/img/cars/116-mercedes-benz-eqs-450-4matic-suv-x296-front.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQS_450_4MATIC_SUV_(X296)_front.jpg"],
    117: ["assets/img/cars/117-mercedes-benz-eqs-450-4matic-suv-x296-rear.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQS_450_4MATIC_SUV_(X296)_rear.jpg"],
    118: ["assets/img/cars/118-the-interior-of-mercedes-benz-eqs-450-4matic-suv-x296.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:The_interior_of_Mercedes-Benz_EQS_450_4MATIC_SUV_(X296).jpg"],
    119: ["assets/img/cars/119-mercedes-benz-eqs-450-4matic-suv-x296-interior.jpg", "Tokumeigakarinoaoshima", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_EQS_450_4MATIC_SUV_(X296)_interior.jpg"],
    120: ["assets/img/cars/120-mercedes-benz-v297-eqs-450-obsidian-black-1.jpg", "Damian B Oh", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_V297_EQS_450%2B_Obsidian_Black_(1).jpg"]
  };

  const CARS = {
    "Mercedes-Benz C 200 Avantgarde": [
      [1, 'exterior', "Phía trước"],
      [2, 'exterior', "Phía sau"],
      [3, 'exterior', "Bản C 200 4MATIC Avantgarde"],
      [4, 'exterior', "Bản C 200 4MATIC Avantgarde – phía sau"],
      [5, 'cockpit', "Khoang lái"],
      [6, 'engine', "Động cơ I4 tăng áp M254 (ảnh chụp trên CLE Coupé)"]
    ],
    "Mercedes-Benz C 300 AMG": [
      [7, 'exterior', "Phía trước"],
      [8, 'exterior', "Phía sau"],
      [9, 'exterior', "Màu trắng Polar White"],
      [10, 'exterior', "Màu trắng Polar White – phía sau"],
      [11, 'cockpit', "Khoang lái C-Class W206 (ảnh chụp trên C 200)"],
      [6, 'engine', "Động cơ I4 tăng áp M254 (ảnh chụp trên CLE Coupé)"]
    ],
    "Mercedes-Benz E 200 Avantgarde": [
      [12, 'exterior', "Phía trước"],
      [13, 'exterior', "Góc nghiêng"],
      [14, 'exterior', "Phía sau"],
      [15, 'exterior', "Xe trưng bày"],
      [16, 'cockpit', "Khoang lái"],
      [6, 'engine', "Động cơ I4 tăng áp M254 (ảnh chụp trên CLE Coupé)"]
    ],
    "Mercedes-Benz E 300 AMG": [
      [17, 'exterior', "Phía trước"],
      [18, 'exterior', "Màu xanh Nautic Blue"],
      [19, 'exterior', "Phía sau"],
      [16, 'cockpit', "Khoang lái E-Class W214 (ảnh chụp trên E 200)"],
      [6, 'engine', "Động cơ I4 tăng áp M254 (ảnh chụp trên CLE Coupé)"]
    ],
    "Mercedes-Benz S 450 4MATIC": [
      [20, 'exterior', "Phía trước"],
      [21, 'exterior', "Phía sau"],
      [22, 'exterior', "Màu trắng Diamond White"],
      [23, 'exterior', "Màu trắng Diamond White – phía sau"],
      [24, 'interior', "Nội thất S-Class V223 (ảnh chụp trên S 580)"],
      [25, 'cockpit', "Khoang lái S-Class V223 (ảnh chụp trên S 500)"],
      [26, 'engine', "Động cơ I6 3.0L Turbo M256 trưng bày tại IAA 2021"]
    ],
    "Mercedes-Maybach S 680 4MATIC": [
      [27, 'exterior', "Phía trước"],
      [28, 'exterior', "Phía sau"],
      [29, 'exterior', "Sơn hai tông màu"],
      [30, 'exterior', "Sơn hai tông màu – phía sau"],
      [24, 'cockpit', "Khoang lái S-Class V223 (ảnh chụp trên S 580)"]
    ],
    "Mercedes-Benz GLC 200 4MATIC": [
      [31, 'exterior', "GLC thế hệ X254 (ảnh chụp trên GLC 220 d)"],
      [32, 'exterior', "GLC 200 4MATIC – phía trước"],
      [33, 'exterior', "GLC 200 4MATIC – phía sau"],
      [34, 'cockpit', "Khoang lái GLC X254 (ảnh chụp trên GLC 220 d)"],
      [6, 'engine', "Động cơ I4 tăng áp M254 (ảnh chụp trên CLE Coupé)"]
    ],
    "Mercedes-Benz GLC 300 4MATIC Coupé": [
      [35, 'exterior', "GLC Coupé thế hệ C254 (ảnh chụp trên GLC 220 d)"],
      [36, 'exterior', "Phía sau"],
      [37, 'exterior', "Gói AMG Line"],
      [38, 'exterior', "Gói AMG Line – phía sau"],
      [39, 'cockpit', "Khoang lái GLC Coupé C254 (ảnh chụp trên GLC 220 d)"],
      [6, 'engine', "Động cơ I4 tăng áp M254 (ảnh chụp trên CLE Coupé)"]
    ],
    "Mercedes-Benz GLE 450 4MATIC": [
      [40, 'exterior', "GLE thế hệ W167 nâng cấp 2023"],
      [41, 'exterior', "Phía sau"],
      [42, 'exterior', "Gói AMG Line"],
      [43, 'exterior', "Gói AMG Line – phía sau"],
      [44, 'interior', "Nội thất GLE W167"],
      [45, 'cockpit', "Khoang lái GLE W167 (ảnh chụp trên GLE 300 d)"],
      [26, 'engine', "Động cơ I6 3.0L Turbo M256 trưng bày tại IAA 2021"]
    ],
    "Mercedes-Benz GLS 450 4MATIC": [
      [46, 'exterior', "Phía trước"],
      [47, 'exterior', "Phía sau"],
      [48, 'exterior', "Màu trắng Polar White"],
      [49, 'cockpit', "Khoang lái"],
      [26, 'engine', "Động cơ I6 3.0L Turbo M256 trưng bày tại IAA 2021"]
    ],
    "Mercedes-Maybach GLS 600 4MATIC": [
      [50, 'exterior', "Phía trước"],
      [51, 'exterior', "Màu MANUFAKTUR Côte d'Azur"],
      [52, 'exterior', "Phía sau"],
      [53, 'exterior', "Phiên bản Night Series"],
      [54, 'interior', "Khoang sau"],
      [55, 'cockpit', "Khoang lái"],
      [56, 'engine', "Động cơ V8 4.0L Bi-Turbo M177/M178"]
    ],
    "Mercedes-AMG C 63 S E PERFORMANCE": [
      [57, 'exterior', "Phía trước"],
      [58, 'exterior', "Góc nghiêng"],
      [59, 'exterior', "Phía sau"],
      [60, 'cockpit', "Khoang lái"],
      [61, 'engine', "Động cơ I4 2.0L Turbo M139 trưng bày tại IAA 2019"]
    ],
    "Mercedes-AMG GT 63 4MATIC+ Coupé": [
      [62, 'exterior', "Phía trước"],
      [63, 'exterior', "Phía sau"],
      [64, 'exterior', "Thân xe"],
      [65, 'exterior', "Màu bạc"],
      [66, 'exterior', "Màu bạc – phía sau"],
      [67, 'cockpit', "Khoang lái"],
      [68, 'engine', "Động cơ V8 4.0L Bi-Turbo M177 (ảnh chụp trên mẫu AMG khác)"]
    ],
    "Mercedes-AMG SL 43": [
      [69, 'exterior', "Phía trước"],
      [70, 'exterior', "Phía sau"],
      [71, 'exterior', "Màu xanh, đóng mui"],
      [72, 'exterior', "Màu xanh, đóng mui – phía sau"],
      [73, 'interior', "Hàng ghế sau"],
      [74, 'cockpit', "Khoang lái"],
      [61, 'engine', "Động cơ I4 2.0L Turbo M139 trưng bày tại IAA 2019"]
    ],
    "Mercedes-AMG G 63": [
      [75, 'exterior', "Phía trước"],
      [76, 'exterior', "Màu trắng"],
      [77, 'exterior', "Phía sau"],
      [78, 'cockpit', "Khoang lái G 63 (đời 2018–2024)"],
      [68, 'engine', "Động cơ V8 4.0L Bi-Turbo M177 (ảnh chụp trên mẫu AMG khác)"]
    ],
    "Mercedes-Benz CLE 300 4MATIC Coupé": [
      [79, 'exterior', "CLE Coupé thế hệ C236 (ảnh chụp trên CLE 200)"],
      [80, 'exterior', "Phía sau"],
      [81, 'exterior', "Màu đỏ"],
      [82, 'exterior', "Màu đỏ – góc nghiêng sau"],
      [83, 'interior', "Hàng ghế sau"],
      [84, 'cockpit', "Khoang lái"],
      [6, 'engine', "Khoang động cơ CLE Coupé"]
    ],
    "Mercedes-Benz CLE 300 4MATIC Cabriolet": [
      [85, 'exterior', "CLE Cabriolet thế hệ A236 (ảnh chụp trên CLE 200)"],
      [86, 'exterior', "Phía sau"],
      [87, 'exterior', "CLE 300 4MATIC, đóng mui"],
      [88, 'exterior', "CLE 300 4MATIC, đóng mui – phía sau"],
      [89, 'cockpit', "Khoang lái"],
      [6, 'engine', "Động cơ I4 tăng áp M254 (ảnh chụp trên CLE Coupé)"]
    ],
    "Mercedes-Benz EQA 250": [
      [90, 'exterior', "Phía trước"],
      [91, 'exterior', "Phía sau"],
      [92, 'exterior', "Xe trưng bày"],
      [93, 'exterior', "Xe trưng bày – phía sau"],
      [94, 'interior', "Nội thất"],
      [95, 'cockpit', "Khoang lái"],
      [96, 'engine', "Khoang mô-tơ điện"]
    ],
    "Mercedes-Benz EQB 250+": [
      [97, 'exterior', "EQB thế hệ X243 (ảnh chụp trên EQB 250)"],
      [98, 'exterior', "Phía sau"],
      [99, 'exterior', "Màu trắng"],
      [100, 'exterior', "Màu trắng – phía sau"],
      [101, 'interior', "Nội thất"],
      [102, 'cockpit', "Khoang lái"],
      [96, 'engine', "Khoang mô-tơ điện (ảnh chụp trên EQA cùng nền tảng)"]
    ],
    "Mercedes-Benz EQE 500 4MATIC": [
      [103, 'exterior', "EQE thế hệ V295 tại IAA 2021"],
      [104, 'exterior', "Phía sau"],
      [105, 'exterior', "EQE 500 màu trắng"],
      [106, 'exterior', "EQE 500 4MATIC trên đường"],
      [107, 'cockpit', "Khoang lái dòng EQE (ảnh chụp trên EQE SUV)"]
    ],
    "Mercedes-Benz EQS 450+": [
      [108, 'exterior', "Phía trước"],
      [109, 'exterior', "Phía sau"],
      [110, 'exterior', "Màu đỏ"],
      [111, 'exterior', "Đang cắm sạc"],
      [120, 'exterior', "Màu đen Obsidian – bên hông"],
      [112, 'interior', "Nội thất"],
      [113, 'cockpit', "Khoang lái"]
    ],
    "Mercedes-Benz EQS 500 4MATIC SUV": [
      [114, 'exterior', "EQS SUV thế hệ X296 (ảnh chụp trên EQS 580)"],
      [115, 'exterior', "Phía sau"],
      [116, 'exterior', "Màu đen"],
      [117, 'exterior', "Màu đen – phía sau"],
      [118, 'interior', "Nội thất"],
      [119, 'cockpit', "Khoang lái"]
    ]
  };

  /* Ảnh dựng showroom: tên mẫu xe -> số ảnh gốc. File cùng tên nằm trong assets/img/showroom.
     Xe được tách khỏi nền ảnh gốc, chỉnh màu, thay biển số và đặt vào showroom dựng bằng đồ hoạ. */
  const SHOWROOM = {
    "Mercedes-Benz C 200 Avantgarde": 3,
    "Mercedes-Benz C 300 AMG": 9,
    "Mercedes-Benz E 200 Avantgarde": 13,
    "Mercedes-Benz E 300 AMG": 17,
    "Mercedes-Benz S 450 4MATIC": 22,
    "Mercedes-Maybach S 680 4MATIC": 29,
    "Mercedes-Benz GLC 200 4MATIC": 32,
    "Mercedes-Benz GLC 300 4MATIC Coupé": 37,
    "Mercedes-Benz GLE 450 4MATIC": 42,
    "Mercedes-Benz GLS 450 4MATIC": 48,
    "Mercedes-Maybach GLS 600 4MATIC": 51,
    "Mercedes-AMG C 63 S E PERFORMANCE": 57,
    "Mercedes-AMG GT 63 4MATIC+ Coupé": 65,
    "Mercedes-AMG SL 43": 71,
    "Mercedes-AMG G 63": 75,
    "Mercedes-Benz CLE 300 4MATIC Coupé": 81,
    "Mercedes-Benz CLE 300 4MATIC Cabriolet": 87,
    "Mercedes-Benz EQA 250": 90,
    "Mercedes-Benz EQB 250+": 99,
    "Mercedes-Benz EQE 500 4MATIC": 105,
    "Mercedes-Benz EQS 450+": 120,
    "Mercedes-Benz EQS 500 4MATIC SUV": 114
  };

  const showroomPath = (n) => PHOTOS[n][0].replace('/cars/', '/showroom/');
  /* Ảnh minh hoạ đại lý: tên đại lý -> [file, tác giả, giấy phép, link giấy phép, trang gốc, nơi chụp thật].
     Đây là showroom Mercedes-Benz ở nước khác, đã cắt khung và chỉnh màu. */
  const DEALERS = {
    "Mercedes-Benz Long Biên": ["assets/img/dealers/beijing.jpg", "N509FZ", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_dealership_at_Tianzhu_(20250430130723).jpg", "Bắc Kinh, Trung Quốc"],
    "Mercedes-Benz Láng Hạ": ["assets/img/dealers/nagoya.jpg", "円周率３パーセント", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Nagoya_20210225-05.jpg", "Nagoya, Nhật Bản"],
    "Mercedes-Benz Mỹ Đình": ["assets/img/dealers/zhengzhou.jpg", "Windmemories", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:20210627_Zhengzhou_Lei_Shing_Mercedes-Benz_dealership.jpg", "Trịnh Châu, Trung Quốc"],
    "Mercedes-Benz Quận 1": ["assets/img/dealers/singapore.jpg", "Terence Ong", "CC BY 2.5", "https://creativecommons.org/licenses/by/2.5", "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Center.JPG", "Singapore"],
    "Mercedes-Benz Phú Mỹ Hưng": ["assets/img/dealers/breda.jpg", "Renée Kools", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", "https://commons.wikimedia.org/wiki/File:Breda_Louwman_Mercedes-Benz_2024-11-04.jpg", "Breda, Hà Lan"],
    "Mercedes-Benz Gò Vấp": ["assets/img/dealers/markville.jpg", "Raysonho @ Open Grid Scheduler / Grid Engine", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:MercedesBenzMarkvilleShowroom.jpg", "Markham, Canada"],
    "Mercedes-Benz Hải Phòng": ["assets/img/dealers/markham.jpg", "Raysonho @ Open Grid Scheduler / Scalable Grid Engine", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:MercedesBenzMarkham.jpg", "Markham, Canada"],
    "Mercedes-Benz Cần Thơ": ["assets/img/dealers/vicenza.jpg", "Trivellato", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Nuovo_Centro_Usato_Trivellato.jpg", "Vicenza, Ý"],
    "Mercedes-Benz Nha Trang": ["assets/img/dealers/tokyo.jpg", "CEFICEFI", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mercedes_me_Tokyo_JPN_01.JPG", "Tokyo, Nhật Bản"]
  };

  const byPath = new Map(Object.values(PHOTOS).map((p) => [p[0], p]));
  Object.values(SHOWROOM).forEach((n) => byPath.set(showroomPath(n), [...PHOTOS[n], true]));
  const toCredit = (p) => ({ author: p[1], license: p[2], licenseUrl: p[3], source: p[4], edited: p[5] ? 'tách nền, dựng showroom' : '' });

  const SHOWROOM_CAPTION = 'Trưng bày trong showroom (ảnh dựng)';
  const showroom = (name) => showroomPath(SHOWROOM[name]);
  /** Ảnh đại diện của bản 5–6, dùng khi nâng cấp dữ liệu */
  const oldThumb = (name) => (CARS[name] ? PHOTOS[CARS[name][0][0]][0] : null);

  /** Đường dẫn ảnh theo số */
  const path = (n) => PHOTOS[n][0];

  /** Danh sách ảnh của một mẫu xe, theo đúng cột của bảng car_images */
  function forCar(name) {
    const list = CARS[name];
    if (!list) return null;
    return [{ type: 'thumb', url: showroom(name), caption: 'Ảnh đại diện' }, { type: 'exterior', url: showroom(name), caption: SHOWROOM_CAPTION }]
      .concat(list.map(([n, type, caption]) => ({ type, url: PHOTOS[n][0], caption })));
  }
  /** Thông tin ghi nguồn theo đường dẫn ảnh; null nếu không phải ảnh trong danh sách này */
  function credit(u) { const p = byPath.get(u); return p ? toCredit(p) : null; }
  /** Đổi URL thumb Wikimedia (dữ liệu bản 5) sang file nội bộ; null nếu không khớp */
  const fileKey = (s) => decodeURIComponent(s).replace(/ /g, '_');
  const byFile = new Map(Object.values(PHOTOS).map((p) => [fileKey(p[4].split('/File:')[1]), p[0]]));
  function localPath(u) {
    const m = /^https:\/\/thumb\.wikimedia\.org\/.*\/\d+px-([^/]+)$/.exec(u);
    return (m && byFile.get(fileKey(m[1]))) || null;
  }
  /* Ảnh đại lý do chủ website cung cấp, không lấy từ Wikimedia Commons */
  const OWN_DEALERS = { 'Mercedes-Benz Đà Nẵng': 'assets/img/dealers/da-nang.jpg' };
  const DEALER_EDIT = 'cắt khung, chỉnh màu';
  const dealerBy = new Map(Object.values(DEALERS).map((d) => [d[0], { ...toCredit(d), edited: DEALER_EDIT, place: d[5] }]));
  /** Ảnh của đại lý mẫu; null nếu là đại lý khác */
  const dealer = (name) => OWN_DEALERS[name] || (DEALERS[name] ? DEALERS[name][0] : null);
  /** Nguồn và nơi chụp của ảnh đại lý; null nếu là ảnh do quản trị viên thêm */
  const dealerCredit = (u) => dealerBy.get(u) || null;
  /** Ảnh đại lý có phải ảnh minh hoạ không (gồm cả ảnh chủ website cung cấp) */
  const isDealerSample = (u) => dealerBy.has(u) || Object.values(OWN_DEALERS).includes(u);
  const dealerCredits = () => Object.entries(DEALERS).map(([name, d]) => ({ caption: `${name} (chụp tại ${d[5]})`, ...dealerBy.get(d[0]) }));
  function credits() {
    return Object.entries(CARS).map(([name, list]) => ({ name, items: [{ caption: SHOWROOM_CAPTION, ...credit(showroom(name)) }].concat(list.map(([n, , caption]) => ({ caption, ...toCredit(PHOTOS[n]) }))) }));
  }

  window.CarPhotos = { path, showroom, oldThumb, SHOWROOM_CAPTION, forCar, credit, credits, dealer, dealerCredit, isDealerSample, dealerCredits, localPath };
})();
