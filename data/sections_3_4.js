window.ADAS_DATA = window.ADAS_DATA || { sections: [], flashcards: [], quizzes: [], glossary: [] };

window.ADAS_DATA.sections.push(
  {
    id: "s3",
    order: 3,
    code: "Phần 3",
    title: "Các cảm biến trong ADAS",
    enTitle: "Sensors in ADAS",
    icon: "📡",
    color: "#0284c7",
    summary:
      "Khám phá 5 nhóm cảm biến cốt lõi của ADAS — Radar ô tô, Camera (Mono & Stereo), Cảm biến Siêu âm, Lidar và hệ định vị GNSS/GPS/IMU — cùng nguyên lý vật lý, trường quan sát (FOV), ưu/nhược điểm và lý do cần Sensor Fusion.",
    mindmap: [
      {
        label: "L09 · Tổng quan cảm biến trên xe",
        children: [
          "Minh họa Audi Q3: 17 cảm biến (12 Siêu âm + 3 Radar + 2 Camera)",
          "Nút kích hoạt ADAS & cảnh báo âm thanh/hình ảnh",
          "Tình huống: TSR 50, AEB xe đạp, Parking Assist, RCTA"
        ]
      },
      {
        label: "L10 · Automotive Radar (77 GHz)",
        children: [
          "FMCW (>80% xe), đo trực tiếp Khoảng cách, Góc, Vận tốc (Doppler)",
          "Phân loại FOV: SRR (±60°), MRR (±45°), LRR (±5–7°)",
          "Xuyên nhựa sau cản, miễn nhiễm thời tiết & ánh sáng"
        ]
      },
      {
        label: "L11 · Camera (Vision System)",
        children: [
          "Thấy màu sắc, kết cấu, biển báo, đèn & vạch làn",
          "Mono (rẻ, hạn chế độ sâu) vs Stereo (Baseline B, Disparity d → Z)",
          "DMS giám sát mắt/buồn ngủ & thư viện OpenCV (C++/Python)"
        ]
      },
      {
        label: "L12 · Ultrasonic Sensor",
        children: [
          "Sóng âm >20 kHz (~340 m/s), tầm ngắn (<20 m)",
          "Rẻ nhất, bền trong thời tiết xấu → Parking Assist (6 trước + 6 sau)",
          "Ứng dụng công nghiệp đo không tiếp xúc (Microsonic)"
        ]
      },
      {
        label: "L13 · Lidar",
        children: [
          "Time of Flight (ToF) laser → Point Cloud (X, Y, Z, Intensity)",
          "Quay 360° (Velodyne) vs FOV cố định (Blickfeld)",
          "Đắt tiền → dùng tạo Ground Truth kiểm thử ADAS & thư viện PCL"
        ]
      },
      {
        label: "L14 · GNSS, GPS & IMU",
        children: [
          "GNSS (GPS, Galileo, GLONASS, BeiDou) đo ba cạnh ≥4 vệ tinh",
          "IMU 9-DOF: Gyro (Roll/Pitch/Yaw) + Accel (X/Y/Z) + Magnetometer",
          "Thiết bị kiểm thử đồng bộ ADMA (GeneSys) cho xe & VRU"
        ]
      },
      {
        label: "L15 · Tổng kết & Sensor Fusion",
        children: [
          "7 tiêu chí so sánh Camera – Radar – Lidar",
          "Không cảm biến nào hoàn hảo đơn lẻ → Sensor Fusion",
          "Định hướng nghề nghiệp: Environment Perception & AI"
        ]
      }
    ],
    lessons: [
      {
        id: "l09",
        lectureNum: 9,
        title: "Giới thiệu các cảm biến trong ADAS",
        enTitle: "Intro — Sensors in ADAS",
        pdfRef: "09 - Intro.pdf",
        tldr: "Một chiếc xe ADAS thương mại (như Audi Q3) phối hợp đồng thời nhiều loại cảm biến với trường quan sát (FOV) khác nhau: 12 Siêu âm tầm rất gần, 3 Radar xuyên thời tiết và 2 Camera nhận diện hình ảnh để vận hành TSR, AEB, Parking Assist và RCTA.",
        mnemonic: {
          title: "Công thức Audi Q3: 12 - 3 - 2",
          text: "12 mắt Siêu âm ôm sát 2 đầu xe (6 trước, 6 sau) — 3 Radar canh trước và 2 góc sau — 2 Camera nhìn trước và sau. Tổng 17 cảm biến bảo vệ 360° ở các tầm khác nhau."
        },
        keyPoints: [
          {
            heading: "Bố trí cảm biến thực tế trên xe minh họa (Audi Q3)",
            bullets: [
              "12 cảm biến siêu âm (6 phía trước, 6 phía sau): trường quan sát (FOV) rất ngắn (vùng màu đỏ), chuyên dùng cho ứng dụng tầm rất gần.",
              "2 Camera (1 phía trước, 1 phía sau): trường quan sát trung bình-xa (vùng màu xanh lá), nhận diện hình ảnh trực quan.",
              "3 cảm biến Radar (1 Radar phía trước, 2 Radar đặt ở 2 góc sau): trường quan sát màu vàng/cam, số lượng cảm biến thay đổi tùy mẫu xe và nhà sản xuất."
            ]
          },
          {
            heading: "4 tình huống ADAS thực tế từ video minh họa",
            bullets: [
              "Nhận diện biển báo tốc độ (TSR): Camera trước phát hiện biển giới hạn tốc độ 50 và hiển thị lên cụm đồng hồ.",
              "Phanh khẩn cấp tự động (AEB) với người đi xe đạp cắt ngang: ban đầu phát cảnh báo âm thanh (tiếng bíp) + hình ảnh trên táp-lô; nếu khoảng cách quá ngắn và người lái không kịp xử lý, hệ thống tự động phanh toàn phần.",
              "Hỗ trợ đỗ xe (Parking Assist): người lái kích hoạt nút ADAS gần ghế lái → 12 cảm biến siêu âm tự quét tìm ô đỗ phù hợp → cài số lùi, thả tay vô lăng để xe tự đánh lái (người lái vẫn điều khiển ga và phanh).",
              "Cảnh báo phương tiện cắt ngang phía sau (RCTA): khi lùi ra khỏi chỗ đỗ bị xe bên cạnh che khuất tầm nhìn, 2 Radar góc sau quét thấy xe trắng tiến tới và lập tức cảnh báo dừng lại."
            ]
          },
          {
            heading: "Lộ trình 5 nhóm cảm biến trong Phần 3",
            bullets: [
              "Radar ô tô (SRR, MRR, LRR): cảm biến phổ biến nhất nhờ đo vận tốc trực tiếp và ưu thế vật lý.",
              "Camera (Automotive Vision System): Mono vs Stereo, phép đo độ sâu disparity và thư viện OpenCV.",
              "Cảm biến Siêu âm (Ultrasonic): nguyên lý sóng âm và ứng dụng hỗ trợ đỗ xe.",
              "Lidar: chưa phổ biến trên xe ADAS thương mại do chi phí cao, chủ yếu dùng cho xe tự hành tương lai và làm dữ liệu tham chiếu chuẩn (Ground Truth) khi kiểm thử ADAS.",
              "GNSS, GPS và IMU: định vị chính xác vị trí, gia tốc và góc quay của xe."
            ]
          }
        ],
        terms: [
          {
            en: "Field of View (FOV)",
            vi: "Trường quan sát",
            desc: "Vùng không gian (tầm xa và góc mở) mà một cảm biến có thể quét và phát hiện vật thể."
          },
          {
            en: "Ego Vehicle",
            vi: "Xe chủ thể",
            desc: "Chiếc xe đang được trang bị hệ thống ADAS và là gốc tọa độ tham chiếu của mọi phép đo cảm biến."
          },
          {
            en: "Ground Truth",
            vi: "Dữ liệu tham chiếu chuẩn",
            desc: "Dữ liệu thực tế chính xác cao (thường thu từ Lidar hoặc GNSS/IMU) dùng để đối chiếu, kiểm thử độ đúng của ADAS."
          },
          {
            en: "Parking Assist",
            vi: "Hỗ trợ đỗ xe",
            desc: "Tính năng dùng cảm biến siêu âm quét tìm chỗ trống và tự động đánh lái đưa xe vào ô đỗ."
          }
        ],
        quickCheck: {
          q: "Trong minh họa xe Audi Q3, tổng số cảm biến được trang bị trên xe là bao nhiêu và vai trò chính của Lidar trong ADAS hiện nay là gì?",
          options: [
            "17 cảm biến (12 siêu âm, 3 radar, 2 camera); Lidar chủ yếu dùng để kiểm thử tạo Ground Truth vì giá cao",
            "12 cảm biến; Lidar thay thế hoàn toàn Radar trên mọi xe thương mại",
            "25 cảm biến; Lidar chịu trách nhiệm hỗ trợ đỗ xe tầm siêu gần",
            "8 cảm biến; Lidar dùng để đọc biển báo giới hạn tốc độ"
          ],
          answer: 0,
          explain: "Audi Q3 có 12 siêu âm + 3 radar + 2 camera = 17 cảm biến. Lidar chưa dùng đại trà trên xe ADAS thương mại do chi phí cao, mà chủ yếu dùng làm hệ thống tham chiếu chuẩn (Ground Truth) khi kiểm thử và trên xe nghiên cứu tự hành."
        }
      },
      {
        id: "l10",
        lectureNum: 10,
        title: "Radar ô tô",
        enTitle: "Automotive Radar",
        pdfRef: "10 - Automotive Radar.pdf",
        tldr: "Radar ô tô dùng sóng vô tuyến milimet (76–81 GHz, phổ biến nhất công nghệ FMCW >80%) để đo đồng thời khoảng cách, góc, RCS và đặc biệt là vận tốc tương đối trực tiếp qua hiệu ứng Doppler, hoạt động bền bỉ bất chấp mưa, sương mù hay ban đêm.",
        mnemonic: {
          title: "4 chữ vàng Radar: 77 - FMCW - Doppler - Xuyên nhựa",
          text: "Tần số 77 GHz (bước sóng mm nhỏ gọn) + điều chế FMCW (>80% xe) + đo thẳng vận tốc nhờ Doppler + giấu kín sau cản nhựa thẩm mỹ."
        },
        pipeline: {
          input: "Sóng vô tuyến FMCW (76–81 GHz) phát qua lớp cản nhựa, phản xạ từ mục tiêu quay về ăng-ten thu",
          process: "Xử lý tín hiệu số (DSP): lọc thông thấp (low-pass filter), lấy mẫu, phân tích dịch tần Doppler và chuyển đổi tọa độ cực (r, θ) → Descartes (X, Y, Z)",
          output: "Danh sách Detection gồm: Khoảng cách, Góc, Vận tốc tương đối (âm/dương) và Tiết diện phản xạ (RCS) truyền qua CAN / FlexRay / Automotive Ethernet"
        },
        keyPoints: [
          {
            heading: "Nguyên lý Radio Detection and Ranging & Sóng milimet",
            bullets: [
              "Phổ vô tuyến trải dài 3 kHz – 300 GHz; Radar ô tô dùng băng tần cao 10–100 GHz, tiêu chuẩn hiện nay là 76–77 GHz hoặc 77–81 GHz.",
              "Vì tần số GHz rất cao nên bước sóng λ = c/f (với c = 3×10⁸ m/s) chỉ vài milimet → gọi là Millimeter Wave Radar, cho phép thu nhỏ ăng-ten và kích thước cảm biến (ví dụ Radar Aptiv chỉ rộng ~4–5 cm, cao ~6 cm).",
              "Điểm độc nhất: đo trực tiếp vận tốc tương đối (có dấu hướng tiến/lùi) nhờ hiệu ứng Doppler, điều mà Camera, Lidar và Siêu âm không làm trực tiếp được (phải suy ra qua nhiều khung hình)."
            ]
          },
          {
            heading: "Phân loại xử lý tín hiệu & Tại sao chọn FMCW",
            bullets: [
              "Radar sơ cấp chia thành Pulse (Xung: MTI, Doppler — tầm quét hàng chục đến hàng trăm km cho hàng không) và CW (Continuous Wave — sóng liên tục).",
              "Trong CW điều biến, công nghệ FMCW (Frequency Modulated Continuous Wave) chiếm hơn 80% Radar ADAS và xe tự hành vì phù hợp dải khoảng cách ô tô (tối đa ~300–400 m)."
            ]
          },
          {
            heading: "Phân loại theo Trường quan sát (FOV): SRR, MRR, LRR",
            bullets: [
              "SRR (Short Range Radar): tầm 30–50 m nhưng góc mở cực rộng (ví dụ ±60°, tổng 120°).",
              "MRR (Mid Range Radar): tầm 80–100 m, góc mở trung bình (ví dụ ±45°).",
              "LRR (Long Range Radar): tầm 150–300 m (thậm chí 350 m), góc mở hẹp (±5° đến ±7°, vừa đủ bao quát một làn đường rộng 3,5–4 m khi chạy cao tốc 150–200 km/h) → chuyên dùng cho ACC.",
              "Một số Radar hiện đại hỗ trợ luân phiên nhiều FOV theo chu kỳ hoặc cho phép OEM tùy biến cấu hình."
            ]
          },
          {
            heading: "Cấu tạo phần cứng, giao tiếp & ứng dụng ADAS",
            bullets: [
              "Gồm mặt trước bảo vệ (Radome), thân kim loại, giắc kết nối (connector) nhiều chân tích hợp nguồn + tối thiểu 2 giao thức bus như CAN, FlexRay, Automotive Ethernet (BroadR-Reach / BRR) cho đo lường & chẩn đoán.",
              "Ứng dụng tiêu biểu (độc lập hoặc kết hợp cảm biến khác): ACC, FCW, FCTA, Turn Assist, BSD, Vehicle Exit Alert, RCTA."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Loại Radar", "Tầm quét điển hình", "Góc mở (Opening Angle)", "Đặc trưng & Ứng dụng chính"],
          rows: [
            ["SRR (Short Range Radar)", "30 – 50 m", "Rất rộng (VD: ±60°, tổng 120°)", "Bao quát góc gần, RCTA, BSD, hỗ trợ góc hẹp / đỗ xe"],
            ["MRR (Mid Range Radar)", "80 – 100 m", "Trung bình (VD: ±45°)", "FCTA, phát hiện vật cắt ngang & xe lân cận tầm trung"],
            ["LRR (Long Range Radar)", "150 – 350 m", "Rất hẹp (VD: ±5° đến ±7°)", "Bám làn cao tốc (150–200 km/h), ACC, FCW, AEB"]
          ]
        },
        prosCons: {
          pros: [
            "Đo trực tiếp vận tốc tương đối (Doppler), khoảng cách và góc với độ chính xác cao.",
            "Hoạt động xuất sắc trong mưa, sương mù, tuyết và mọi điều kiện ánh sáng (ngày/đêm).",
            "Sóng xuyên qua nhựa nên giấu gọn sau cản xe, không ảnh hưởng thẩm mỹ.",
            "Không có bộ phận chuyển động cơ học, độ bền cao.",
            "Chi phí sản xuất thấp, dễ lắp nhiều cảm biến để phủ 360°."
          ],
          cons: [
            "Độ phân giải góc/không gian hạn chế (Radar thường chỉ trả về ~50–100 điểm/lần quét).",
            "Không nhìn thấy màu sắc, kết cấu bề mặt, chữ viết biển báo hay vạch kẻ làn đường.",
            "Khả năng tạo đường bao (bounding box) và phân loại chi tiết đối tượng kém hơn Camera và Lidar."
          ]
        },
        terms: [
          {
            en: "FMCW",
            vi: "Sóng liên tục điều biến tần số",
            desc: "Frequency Modulated Continuous Wave — công nghệ phát sóng Radar chiếm >80% ứng dụng ADAS ô tô."
          },
          {
            en: "Doppler Effect",
            vi: "Hiệu ứng Doppler",
            desc: "Sự dịch chuyển tần số sóng phản xạ khi mục tiêu chuyển động tương đối, giúp Radar đo thẳng vận tốc."
          },
          {
            en: "RCS (Radar Cross Section)",
            vi: "Tiết diện phản xạ Radar",
            desc: "Thông số mức độ phản xạ sóng Radar của vật thể, hỗ trợ phân biệt loại mục tiêu (ô tô, xe đạp, cột...)."
          },
          {
            en: "Radome",
            vi: "Vòm bảo vệ Radar",
            desc: "Lớp vỏ mặt trước cảm biến Radar cho phép sóng vô tuyến truyền qua mà không suy hao đáng kể."
          }
        ],
        quickCheck: {
          q: "Tại sao Radar ô tô thường sử dụng dải tần 76–81 GHz (sóng milimet) và công nghệ FMCW?",
          options: [
            "Tần số cao giúp Radar nhìn thấy màu sắc đèn giao thông và vạch kẻ đường rõ nét",
            "Bước sóng milimet giúp thu nhỏ ăng-ten/cảm biến; FMCW tối ưu cho tầm quét ô tô (đến ~300–400 m) và đo trực tiếp vận tốc",
            "Vì sóng 77 GHz là sóng âm thanh nên truyền đi với tốc độ 340 m/s",
            "Để thay thế hoàn toàn nhu cầu dùng Camera trong hệ thống nhận diện biển báo TSR"
          ],
          answer: 1,
          explain: "Theo công thức λ = c/f, tần số 76–81 GHz cho bước sóng cực nhỏ (vài mm) giúp chế tạo ăng-ten và cảm biến siêu gọn nhẹ; công nghệ FMCW chiếm >80% Radar ô tô vì đo khoảng cách + vận tốc (Doppler) tối ưu trong tầm vài trăm mét."
        }
      },
      {
        id: "l11",
        lectureNum: 11,
        title: "Camera (Hệ thống Thị giác Ô tô)",
        enTitle: "Camera (Vision System)",
        pdfRef: "11 - Camera (Vision System).pdf",
        tldr: "Camera hoạt động như đôi mắt con người nhờ cảm biến ánh sáng thụ động: là cảm biến DUY NHẤT đọc được màu sắc, biển báo, đèn giao thông và vạch kẻ làn đường. Có 2 loại chính là Mono (rẻ, hạn chế đo độ sâu) và Stereo (đo độ sâu Z qua độ chênh lệch thị sai Disparity).",
        mnemonic: {
          title: "Công thức Stereo Disparity: Z = (F × B) / d",
          text: "Hai mắt cách nhau Baseline B, tiêu cự F, ảnh trái/phải lệch nhau d pixel → suy ra độ sâu Z. Độ lệch d càng nhỏ nghĩa là vật ở càng xa!"
        },
        pipeline: {
          input: "Ánh sáng thụ động từ môi trường ngoài (hoặc trong khoang lái với DMS) đi qua 1 ống kính (Mono) hoặc 2 ống kính (Stereo)",
          process: "Thuật toán thị giác máy tính & AI (OpenCV C++/Python, YOLO, tính Disparity d giữa ảnh trái–phải, trích xuất làn đường/biển báo/đồng tử)",
          output: "Bounding box phân loại vật thể, làn đường, biển báo TSR, tọa độ độ sâu 3D (Stereo) hoặc cảnh báo buồn ngủ DMS"
        },
        keyPoints: [
          {
            heading: "Vai trò độc nhất & Không thể thay thế của Camera",
            bullets: [
              "Cảm biến ánh sáng thụ động tạo ảnh kỹ thuật số 2D; phát hiện được cả vật thể chuyển động lẫn đứng yên.",
              "Là cảm biến duy nhất nhận biết được màu sắc, kết cấu bề mặt, chữ/số trên biển báo (TSR), màu đèn giao thông, vạch kẻ làn đường và phân loại chi tiết đối tượng.",
              "Chi phí phần cứng rất rẻ và sẵn có (từ module <10 USD/EUR cho sinh viên tới camera ô tô của Bosch, ST), nhưng tăng độ phân giải đòi hỏi dung lượng lưu trữ và năng lực xử lý (GPU) lớn."
            ]
          },
          {
            heading: "Camera đơn (Monocular) vs Camera kép (Stereo)",
            bullets: [
              "Monocular Camera (1 cảm biến, 1 ống kính): cực kỳ phổ biến trong ADAS (Camera lùi, Camera 360° AVM, BSD, LDW/LDP/LKA, TSR, phát hiện người đi bộ). Giá rẻ nhưng ảnh 2D nên hạn chế ước lượng độ sâu (cần ít nhất 2 khung hình liên tiếp).",
              "Stereo Camera (2 ống kính đặt cách nhau khoảng cố định Baseline B, mô phỏng hai mắt người): làm được mọi tác vụ của Mono cộng thêm đo trực tiếp khoảng cách/độ sâu 3D nhờ độ chênh lệch thị sai (disparity d) kết hợp tiêu cự F và tham số hiệu chuẩn.",
              "Đổi lại, Stereo Camera khó hiệu chuẩn đồng thời cả hai ống kính và yêu cầu năng lực tính toán gấp đôi."
            ]
          },
          {
            heading: "Ứng dụng DMS & Công cụ lập trình OpenCV",
            bullets: [
              "DMS (Driver Monitoring System): Camera (như loại tích hợp đèn LED của hãng ST) đặt trong khoang xe kiểm tra ~0,5 giây/lần hoặc 5 lần/giây dấu hiệu buồn ngủ (chớp mắt chậm, nhắm mắt lâu, gật gù), bật biểu tượng tách cà phê cảnh báo từ vàng sang đỏ.",
              "OpenCV: thư viện mã nguồn mở chuẩn toàn cầu cho thị giác máy tính, viết lõi bằng C++ và có wrapper Python — hai ngôn ngữ chủ lực cho lập trình ADAS/AD."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Tiêu chí", "Monocular Camera (Đơn)", "Stereo Camera (Kép)"],
          rows: [
            ["Cấu tạo", "1 cảm biến ảnh, 1 ống kính", "2 ống kính đặt cách nhau khoảng Baseline B cố định"],
            ["Ước lượng độ sâu", "Hạn chế (ảnh 2D, phải suy luận qua ≥2 khung hình)", "Đo trực tiếp độ sâu Z qua độ chênh lệch thị sai (Disparity d)"],
            ["Hiệu chuẩn (Calibration)", "Đơn giản hơn (1 ống kính)", "Phức tạp (phải hiệu chuẩn đồng thời 2 ống kính)"],
            ["Chi phí & Tính toán", "Thấp hơn, phổ biến nhất trong ADAS", "Cao hơn, yêu cầu năng lực xử lý gấp ~2 lần"],
            ["Ứng dụng tiêu biểu", "TSR, LDW/LKA, Camera lùi, 360° AVM, DMS", "Tái tạo không gian 3D, đo khoảng cách trực tiếp + mọi tác vụ Mono"]
          ]
        },
        prosCons: {
          pros: [
            "Cảm biến duy nhất thấy màu sắc, kết cấu, chữ trên biển báo, đèn tín hiệu và vạch kẻ đường.",
            "Phân loại đối tượng (xe, người đi bộ, xe đạp) và tạo đường bao (bounding box) xuất sắc.",
            "Chi phí phần cứng thấp, hệ sinh thái phần mềm phong phú (OpenCV, YOLO, CNN)."
          ],
          cons: [
            "Nhạy cảm với thời tiết xấu (mưa to, sương mù), bóng tối hoàn toàn hoặc ánh sáng quá chói.",
            "Camera đơn (Mono) không đo trực tiếp được độ sâu và vận tốc.",
            "Độ phân giải cao tốn nhiều băng thông lưu trữ, tính toán (cần GPU/chip AI) và tỏa nhiệt."
          ]
        },
        terms: [
          {
            en: "Disparity",
            vi: "Độ chênh lệch thị sai",
            desc: "Độ dịch chuyển ngang (d) của cùng một điểm ảnh giữa ảnh trái và ảnh phải trong Camera Stereo, dùng để tính độ sâu Z."
          },
          {
            en: "Baseline (B)",
            vi: "Đường cơ sở",
            desc: "Khoảng cách vật lý cố định giữa tâm hai ống kính của một bộ Camera Stereo."
          },
          {
            en: "DMS (Driver Monitoring System)",
            vi: "Hệ thống giám sát người lái",
            desc: "Camera hướng vào khoang lái theo dõi đồng tử mắt và cử chỉ đầu để cảnh báo buồn ngủ hoặc mất tập trung."
          },
          {
            en: "OpenCV",
            vi: "Thư viện Thị giác Máy tính Mở",
            desc: "Thư viện mã nguồn mở chuẩn công nghiệp (viết bằng C++, hỗ trợ Python) để xử lý ảnh Camera trong ADAS."
          }
        ],
        quickCheck: {
          q: "Điểm vượt trội cốt lõi của Stereo Camera so với Monocular Camera là gì và đánh đổi điều gì?",
          options: [
            "Nhìn xuyên qua sương mù dày đặc như Radar, nhưng không phân biệt được màu sắc",
            "Đo trực tiếp vận tốc bằng hiệu ứng Doppler, nhưng không phát hiện được vật đứng yên",
            "Đo trực tiếp độ sâu 3D nhờ độ chênh lệch thị sai (Disparity), nhưng khó hiệu chuẩn và tốn gấp đôi năng lực xử lý",
            "Giá rẻ hơn một nửa so với Monocular Camera nhưng chỉ dùng được trong khoang lái cho DMS"
          ],
          answer: 2,
          explain: "Stereo Camera dùng 2 ống kính cách nhau khoảng Baseline B để tính Disparity d → độ sâu Z trực tiếp ngay trên 1 cặp khung hình, nhưng phải hiệu chuẩn cả 2 ống kính và cần gấp đôi tài nguyên xử lý."
        }
      },
      {
        id: "l12",
        lectureNum: 12,
        title: "Cảm biến Siêu âm",
        enTitle: "Ultrasonic Sensor",
        pdfRef: "12 - Ultrasonic Sensor.pdf",
        tldr: "Cảm biến siêu âm phát sóng âm tần số >20 kHz (tai người không nghe thấy, tốc độ ~340 m/s trong không khí) với tầm quét rất ngắn (<20 m). Nhờ giá thành rẻ nhất và bền bỉ trong thời tiết xấu, nó là lựa chọn số 1 cho Hỗ trợ đỗ xe (Parking Assist).",
        mnemonic: {
          title: "Siêu âm = >20 kHz · <20 m · 340 m/s · Rẻ nhất",
          text: "Tần số trên ngưỡng nghe 20 kHz, tầm ngắn dưới 20 m, tốc độ âm thanh 340 m/s, giá rẻ nhất để gắn 12 mắt quanh xe đỗ tự động."
        },
        pipeline: {
          input: "Xung sóng âm tần số cao (>20 kHz) phát ra theo hướng định hướng tới vật cản tầm gần",
          process: "Đo thời gian sóng nén truyền trong không khí (~340 m/s) dội ngược trở lại đầu thu",
          output: "Khoảng cách vật cản tầm rất gần để tìm ô đỗ trống và cảnh báo va chạm khi đỗ xe"
        },
        keyPoints: [
          {
            heading: "Nguyên lý vật lý sóng siêu âm (Acoustic Waves)",
            bullets: [
              "Ngưỡng nghe của tai người là 20 Hz – 20 kHz; cảm biến siêu âm phát sóng >20 kHz nên hoàn toàn yên tĩnh với con người ngay cả khi đứng sát vài centimet.",
              "Đặc tính: là dao động nén cơ học của vật chất, tính định hướng cao, truyền trong không khí với tốc độ ~340 m/s (chậm hơn nhiều so với ánh sáng hay sóng vô tuyến; thay đổi trong chất lỏng và chất rắn)."
            ]
          },
          {
            heading: "Vai trò trong ADAS — Hỗ trợ đỗ xe (Parking Assist)",
            bullets: [
              "Tầm hoạt động rất ngắn (không quá ~20 m) nên không dùng cho đường cao tốc hay tầm trung/xa.",
              "Được gắn số lượng lớn (như 12 cảm biến trên Audi Q3: 6 trước, 6 sau — mẫu tiêu biểu từ Bosch) nhờ giá thành rẻ nhất trong tất cả các loại cảm biến và hoạt động ổn định trong thời tiết xấu.",
              "Khi kích hoạt Parking Assist (như mô phỏng bãi đỗ nhiều tầng của dSPACE), các cảm biến siêu âm quét tìm ô đỗ trống và dẫn đường cho xe tự động đánh lái vào đúng vị trí."
            ]
          },
          {
            heading: "Ứng dụng công nghiệp ngoài ô tô (Đo không tiếp xúc)",
            bullets: [
              "Ưu điểm lớn nhất là đo đạc mà không cần chạm vào vật thể (ví dụ từ hãng Microsonic): kiểm tra đường kính cuộn vật liệu, kiểm soát tấm kép (double sheet control), giám sát rách màng (foil tear monitoring).",
              "Đo chiều cao/chiều rộng sản phẩm trên dây chuyền, kiểm soát mức chất lỏng trong bồn xăng/dầu (ngành dầu khí), kiểm soát chất lượng chai lọ, cảm biến robot và phát hiện đứt dây (wire break detection)."
            ]
          }
        ],
        prosCons: {
          pros: [
            "Giá thành rẻ nhất trong các loại cảm biến ADAS.",
            "Hoạt động bền bỉ trong điều kiện thời tiết xấu (mưa, bụi, tối).",
            "Đo không tiếp xúc chính xác ở tầm rất gần, không gây tiếng ồn với người dùng."
          ],
          cons: [
            "Tầm phát hiện rất ngắn (<20 m), không phù hợp cho lái xe tốc độ cao.",
            "Tốc độ truyền sóng (~340 m/s) chậm hơn nhiều so với Radar và Lidar.",
            "Không đo trực tiếp vận tốc (Doppler vô tuyến) hay nhận diện màu sắc/hình dạng chi tiết."
          ]
        },
        terms: [
          {
            en: "Acoustic Waves",
            vi: "Sóng âm",
            desc: "Dao động nén cơ học truyền trong môi trường vật chất (không khí ~340 m/s), khác với sóng điện từ của Radar."
          },
          {
            en: "Ultrasound (>20 kHz)",
            vi: "Sóng siêu âm",
            desc: "Sóng âm có tần số vượt trên ngưỡng nghe của tai người (20 Hz – 20 kHz)."
          },
          {
            en: "Double Sheet Control",
            vi: "Kiểm soát tấm kép",
            desc: "Ứng dụng công nghiệp dùng cảm biến siêu âm phát hiện hai hay nhiều tấm vật liệu chồng lên nhau mà không cần tiếp xúc."
          }
        ],
        quickCheck: {
          q: "Hai lý do chính khiến cảm biến siêu âm vẫn được gắn hàng loạt (12 cái/xe) cho tính năng Hỗ trợ đỗ xe dù tầm quét rất ngắn (<20 m) là gì?",
          options: [
            "Truyền đi với tốc độ ánh sáng và nhận diện được vạch kẻ đường màu trắng/vàng",
            "Có khả năng đo vận tốc trực tiếp ở tốc độ 200 km/h trên cao tốc",
            "Tạo ra đám mây điểm 3D dày đặc hơn cả cảm biến Lidar 128 kênh",
            "Giá thành rẻ nhất trong mọi loại cảm biến và hoạt động bền bỉ trong thời tiết xấu"
          ],
          answer: 3,
          explain: "Cảm biến siêu âm có chi phí thấp nhất trong tất cả các cảm biến ADAS và ít bị ảnh hưởng bởi thời tiết xấu/bóng tối, nên rất lý tưởng cho bài toán tầm gần như Parking Assist."
        }
      },
      {
        id: "l13",
        lectureNum: 13,
        title: "Cảm biến Lidar",
        enTitle: "Lidar",
        pdfRef: "13 - Lidar.pdf",
        tldr: "Lidar (Light Detection and Ranging) dùng chùm tia laser và nguyên lý Time of Flight (ToF) để tạo đám mây điểm 3D (Point Cloud: X, Y, Z, Intensity) độ phân giải cực cao, nhìn rõ cả ban đêm. Vì giá thành rất đắt, Lidar hiện chủ yếu dùng để tạo Ground Truth kiểm thử ADAS và phát triển xe tự hành.",
        mnemonic: {
          title: "Lidar = Laser ToF → Point Cloud (X, Y, Z, Intensity) → PCL",
          text: "8 đến 128 chùm tia bắn photon đo thời gian bay → dựng mô hình 3D bằng thư viện mã nguồn mở PCL (pointclouds.org)."
        },
        pipeline: {
          input: "8–128 chùm tia laser phát photon ánh sáng ra không gian 3D (quét quay 360° hoặc góc cố định)",
          process: "Đo Thời gian bay (Time of Flight) của photon dội ngược về, xử lý dữ liệu thô bằng thư viện Point Cloud Library (PCL)",
          output: "Đám mây điểm (Point Cloud) dày đặc gồm tọa độ (X, Y, Z) và cường độ phản xạ (Intensity) tái tạo hình dạng 3D vật thể"
        },
        keyPoints: [
          {
            heading: "Nguyên lý Time of Flight (ToF) & Đám mây điểm (Point Cloud)",
            bullets: [
              "Lidar = Light Detection and Ranging: tự có nguồn sáng laser riêng (giống loại laser dùng trong siêu thị, trình diễn ánh sáng) nên nhìn rõ ngay cả trong bóng tối hoàn toàn.",
              "Theo dõi thời gian bay của photon từ lúc phát tới lúc phản xạ ngược lại cảm biến để tính khoảng cách.",
              "Mỗi lần quét tạo từ >2.000–5.000 điểm đến hàng trăm nghìn điểm/giây (8 đến 128 chùm tia laser), mỗi điểm mang 4 thông số: X, Y, Z và cường độ (Intensity)."
            ]
          },
          {
            heading: "2 dòng Lidar theo Trường quan sát (FOV)",
            bullets: [
              "Lidar quay 360° (như Velodyne HDL-64E tầm 120 m, góc dọc 30° dùng cho R&D; hay bản nhỏ gọn 16 kênh tầm 100 m, phản hồi kép dual returns, góc dọc ±15°): phần đầu quay tròn trên đế cố định, loại bỏ điểm mù góc ngang, nhận diện vật thể chính xác tới 300 m (theo minh họa Velodyne 101 giúp phân biệt túi giấy bay với trẻ em).",
              "Lidar góc cố định / Fixed FOV (như Blickfeld, Continental): ví dụ góc ngang H=18°, góc dọc V=12°, phát hiện tối đa 250 m (ứng dụng ổn định 5–150 m), tối đa 50 đường quét cấu hình phần mềm, tần số 10 Hz (10 fps), nguồn 12 V, công suất ~15 W."
            ]
          },
          {
            heading: "Vai trò thực tế trong ADAS & Thư viện PCL",
            bullets: [
              "Chưa trang bị phổ biến trên xe ADAS thương mại vì giá rất đắt (từng đắt hơn cả một chiếc xe sang), nhưng là cảm biến chủ chốt cho xe tự hành (SAE Level 2+ đến Level 5).",
              "Trong phát triển ADAS, Lidar được gắn lên xe thử nghiệm đường phố thực tế (nơi không thể gắn thiết bị lên người đi đường) để tạo dữ liệu tham chiếu chuẩn (Reference / Ground Truth) đánh giá hệ thống.",
              "Cộng đồng mã nguồn mở sử dụng thư viện Point Cloud Library (PCL — pointclouds.org) để trích xuất hình dạng và đặc trưng 2D/3D từ dữ liệu đám mây điểm thô."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Thông số", "Lidar quay 360° (VD: Velodyne HDL-64E / 16 kênh)", "Lidar FOV cố định (VD: Blickfeld)"],
          rows: [
            ["Trường quan sát ngang (H)", "360° (phần trên quay tròn)", "Góc hẹp cố định (VD: 18°)"],
            ["Trường quan sát dọc (V)", "~30° (hoặc ±15° với bản 16 kênh)", "Cố định (VD: 12°)"],
            ["Tầm quét", "100 – 120 m (đến 300 m tùy dòng)", "Tối đa 250 m (ứng dụng ổn định 5–150 m)"],
            ["Cấu hình quét & Tần số", "8 – 128 chùm tia, tốc độ khung tùy chọn", "Tối đa 50 đường quét cấu hình phần mềm, 10 Hz (10 fps)"],
            ["Mục đích phổ biến", "R&D xe tự hành 360°, tạo Ground Truth toàn cảnh", "Tích hợp gọn hướng về một phía tương tự Radar/Camera (12V, ~15W)"]
          ]
        },
        prosCons: {
          pros: [
            "Tái tạo góc nhìn 3D thời gian thực có độ phân giải không gian cực cao (Point Cloud).",
            "Tự phát laser nên hoạt động tốt vào ban đêm (vượt trội Camera).",
            "Đo khoảng cách và đường bao vật thể chính xác hơn nhiều so với Radar thường (phân biệt được túi giấy vs trẻ em)."
          ],
          cons: [
            "Chi phí rất đắt đỏ, chưa phổ biến trên xe ADAS thương mại đại trà.",
            "Không đo trực tiếp vận tốc qua Doppler như Radar và không đọc được màu sắc/biển báo như Camera.",
            "Hiệu suất giảm trong mưa rất lớn, tuyết rơi dày hoặc ánh sáng mặt trời quá gắt; loại quay có bộ phận cơ khí chuyển động."
          ]
        },
        terms: [
          {
            en: "Time of Flight (ToF)",
            vi: "Thời gian bay",
            desc: "Nguyên lý đo khoảng cách bằng cách tính thời gian photon ánh sáng laser đi từ cảm biến tới vật thể và phản xạ quay lại."
          },
          {
            en: "Point Cloud",
            vi: "Đám mây điểm",
            desc: "Tập hợp dày đặc hàng nghìn đến hàng trăm nghìn điểm dữ liệu 3D mỗi giây từ Lidar, mỗi điểm gồm (X, Y, Z, Intensity)."
          },
          {
            en: "Point Cloud Library (PCL)",
            vi: "Thư viện Đám mây Điểm",
            desc: "Thư viện mã nguồn mở chuẩn công nghiệp (pointclouds.org) dùng xử lý, trích xuất đặc trưng 2D/3D từ Lidar."
          },
          {
            en: "Dual Returns",
            vi: "Phản hồi kép",
            desc: "Khả năng của cảm biến Lidar ghi nhận nhiều xung phản hồi trên cùng một tia laser (ví dụ xuyên qua tán lá/mưa nhẹ)."
          }
        ],
        quickCheck: {
          q: "Mỗi điểm trong dữ liệu Đám mây điểm (Point Cloud) của Lidar thường mang những thông số nào và tại sao Lidar chưa gắn đại trà trên xe ADAS thương mại?",
          options: [
            "Khoảng cách, góc và vận tốc Doppler trực tiếp; chưa phổ biến vì không dùng được ban đêm",
            "Tọa độ (X, Y, Z) và cường độ phản xạ (Intensity); chưa phổ biến vì chi phí còn rất cao",
            "Giá trị màu RGB và độ chênh lệch thị sai Disparity; chưa phổ biến vì không đo được khoảng cách",
            "Roll, Pitch, Yaw và từ trường; chưa phổ biến vì phải cần 4 vệ tinh đồng bộ"
          ],
          answer: 1,
          explain: "Mỗi điểm phát hiện của Lidar gồm 4 thông số chính: X, Y, Z và cường độ (Intensity). Nhờ có nguồn laser riêng, Lidar nhìn tốt ban đêm, nhưng giá thành còn rất đắt nên chủ yếu dùng cho R&D tự hành và làm chuẩn Ground Truth khi kiểm thử ADAS."
        }
      },
      {
        id: "l14",
        lectureNum: 14,
        title: "Hệ thống Định vị GNSS, GPS và IMU",
        enTitle: "GNSS, GPS & IMU",
        pdfRef: "14 - GNSS, GPS, IMU.pdf",
        tldr: "GNSS (tập hợp các chòm vệ tinh toàn cầu gồm GPS, Galileo, GLONASS, BeiDou, QZSS) dùng đồng hồ nguyên tử và đo ba cạnh từ tối thiểu 4 vệ tinh để định vị tuyệt đối, kết hợp với IMU 9 thông số (Gyro + Accelerometer + Magnetometer) tạo thành INS phục vụ dẫn đường và kiểm thử xác thực ADAS (như bộ ADMA).",
        mnemonic: {
          title: "GPS ⊂ GNSS (≥4 vệ tinh) + IMU 9 trục (3 Gyro + 3 Accel + 3 Mag)",
          text: "4 vệ tinh khóa vị trí ngoài trời; 9 thông số IMU bám sát từng cú lắc Roll-Pitch-Yaw & gia tốc X-Y-Z khi xe thử nghiệm."
        },
        pipeline: {
          input: "Tín hiệu đồng hồ nguyên tử từ tối thiểu 4 vệ tinh GNSS + chuyển động quán tính/từ trường tác động lên chip IMU (và Wheel Encoder)",
          process: "Đo ba cạnh (Trilateration) tính tọa độ tuyệt đối từ GNSS, hợp nhất với dữ liệu Roll/Pitch/Yaw & gia tốc X/Y/Z tần số cao từ IMU (INS)",
          output: "Vị trí, hướng, gia tốc và tốc độ góc cực kỳ chính xác cho xe chủ thể (Ego) và mục tiêu trong kịch bản kiểm thử xác thực ADAS"
        },
        keyPoints: [
          {
            heading: "GNSS vs GPS & Nguyên lý Đo ba cạnh (Trilateration)",
            bullets: [
              "GNSS (Global Navigation Satellite System) là tập hợp tổng thể các chòm vệ tinh đồng bộ toàn cầu cung cấp Vị trí, Dẫn đường và Thời gian (PNT). GPS chỉ là một tập con thuộc Hoa Kỳ (>24 vệ tinh ở độ cao ~20.000 km).",
              "Các chòm vệ tinh chính khác trong GNSS: Galileo (Châu Âu, >27 vệ tinh), GLONASS (Nga, >21 vệ tinh), BeiDou (Trung Quốc, >35 vệ tinh), QZSS (Nhật Bản).",
              "Các vệ tinh mang đồng hồ nguyên tử cực kỳ chính xác; bộ thu dùng phép đo ba cạnh (trilateration) từ tối thiểu 4 vệ tinh để xác định vị trí chính xác (3 vệ tinh thu hẹp vùng giao nhau, vệ tinh thứ 4 giúp tính chính xác; càng nhiều vệ tinh càng chuẩn)."
            ]
          },
          {
            heading: "IMU (Inertial Measurement Unit) & Hệ dẫn đường INS",
            bullets: [
              "Chip/mô-đun IMU chuẩn gồm 3 cảm biến cung cấp tổng cộng 9 thông số: Con quay hồi chuyển (Gyroscope) đo 3 góc quay Roll (lăn ngang), Pitch (chúi/ngóc), Yaw (lệch hướng); Gia tốc kế (Accelerometer) đo gia tốc 3 trục X, Y, Z; Từ kế (Magnetometer) đo từ trường.",
              "Vì GPS đơn lẻ có sai số lớn, người ta hợp nhất GNSS/GPS + IMU (+ cảm biến tốc độ bánh xe Wheel Encoder) tạo thành Hệ thống Dẫn đường Quán tính (INS) để bù sai số và tăng độ mượt."
            ]
          },
          {
            heading: "Ứng dụng kiểm thử xác thực (Validation) trong môi trường kiểm soát",
            bullets: [
              "Ví dụ kịch bản kiểm thử FCTA (Cảnh báo phương tiện cắt ngang phía trước): xe chủ thể cách giao lộ 50 m, xe mục tiêu cách giao lộ 20 m; gắn bộ kit GNSS+IMU đồng bộ lên cả hai xe để biết chính xác tại thời điểm/vị trí nào Radar phát hiện xe cắt ngang và AEB/FCW có kịp phản ứng không.",
              "Thiết bị tiêu biểu trong ngành: ADMA (Automotive Dynamic Motion Analyzer) của hãng GeneSys — có bộ gắn trong xe chủ thể, xe mục tiêu và bộ đeo nhỏ gọn cho người đi bộ/trẻ em/người đi xe đạp (VRU) khi thử tại khu thử nghiệm chuyên dụng."
            ]
          }
        ],
        prosCons: {
          pros: [
            "GNSS cung cấp vị trí tuyệt đối toàn cầu cùng chuẩn thời gian từ đồng hồ nguyên tử.",
            "IMU đo tức thời 9 thông số động lực học (góc quay Roll/Pitch/Yaw, gia tốc X/Y/Z, từ trường) với chi phí mô-đun nhỏ gọn.",
            "Khi hợp nhất GNSS + IMU (như bộ ADMA), độ chính xác đạt mức chuẩn vàng để xác thực (Validation) các tính năng ADAS như ACC, FCW, AEB VRU, LDW, LKA."
          ],
          cons: [
            "GPS/GNSS đơn lẻ có mức sai số tương đối lớn và phụ thuộc tầm nhìn vệ tinh.",
            "Thiết bị gắn thêm lên mục tiêu (như ADMA cho VRU) chỉ dùng trong khu thử nghiệm kiểm soát; khi chạy đường phố thực tế phải dùng Lidar để ghi nhận môi trường."
          ]
        },
        terms: [
          {
            en: "GNSS",
            vi: "Hệ thống Vệ tinh Định vị Toàn cầu",
            desc: "Global Navigation Satellite System — khái niệm bao trùm các chòm vệ tinh GPS, Galileo, GLONASS, BeiDou, QZSS."
          },
          {
            en: "Trilateration",
            vi: "Đo ba cạnh",
            desc: "Phương pháp xác định tọa độ dựa trên giao điểm khoảng cách đo được tới ít nhất 4 vệ tinh GNSS."
          },
          {
            en: "IMU (Roll, Pitch, Yaw)",
            vi: "Bộ đo lường quán tính",
            desc: "Kết hợp Gyroscope (3 góc lăn/chúi/lệch hướng), Accelerometer (gia tốc X/Y/Z) và Magnetometer (từ trường)."
          },
          {
            en: "ADMA (GeneSys)",
            vi: "Bộ phân tích chuyển động động lực học ô tô",
            desc: "Thiết bị kết hợp GNSS + IMU chuyên dụng gắn đồng bộ lên xe chủ thể, xe mục tiêu và VRU để kiểm thử xác thực ADAS."
          }
        ],
        quickCheck: {
          q: "Phát biểu nào sau đây ĐÚNG về mối quan hệ giữa GPS, GNSS và cấu trúc của một bộ IMU đầy đủ?",
          options: [
            "GNSS là một tập con của GPS; IMU chỉ dùng 1 cảm biến duy nhất để đo khoảng cách tới vệ tinh",
            "GPS chỉ cần tối đa 2 vệ tinh là đủ độ chính xác tuyệt đối, không cần kết hợp IMU",
            "GPS là một tập con của GNSS (cần ≥4 vệ tinh đo ba cạnh); IMU gồm Gyroscope (Roll/Pitch/Yaw), Accelerometer (X/Y/Z) và Magnetometer (9 thông số)",
            "IMU dùng sóng siêu âm 340 m/s để đo góc quay thân xe trong khu thử nghiệm"
          ],
          answer: 2,
          explain: "GNSS là hệ thống tổng thể gồm nhiều chòm vệ tinh (trong đó có GPS của Mỹ), cần tối thiểu 4 vệ tinh để đo ba cạnh chính xác. IMU đầy đủ gồm Gyroscope + Accelerometer + Magnetometer cung cấp 9 thông số động lực học."
        }
      },
      {
        id: "l15",
        lectureNum: 15,
        title: "Tổng kết Phần 3 & Bức tranh Hợp nhất Cảm biến",
        enTitle: "Outro — Sensors Comparison & Sensor Fusion",
        pdfRef: "15 - Outro.pdf",
        tldr: "Không có cảm biến đơn lẻ nào đạt điểm 'Xuất sắc' ở mọi tiêu chí: Camera thấy màu sắc/biển báo nhưng sợ tối và mù thời tiết; Radar đo thẳng vận tốc và xuyên mưa sương nhưng độ phân giải góc thấp; Lidar dựng 3D sắc nét nhưng đắt và không thấy màu. Giải pháp tất yếu là Sensor Fusion.",
        mnemonic: {
          title: "Tam giác bù trừ: Camera (Mắt) + Radar (Vận tốc/Thời tiết) + Lidar (3D)",
          text: "Camera mạnh Phân loại & Đường bao; Radar mạnh Vận tốc & Thời tiết; Lidar mạnh 3D & Độ phân giải góc → Hợp nhất (Fusion) để mọi ô đều Xuất sắc!"
        },
        keyPoints: [
          {
            heading: "Đánh giá 7 tiêu chí cốt lõi giữa Camera, Radar và Lidar",
            bullets: [
              "Đo khoảng cách & Phát hiện chướng ngại vật: Radar và Lidar Xuất sắc; Camera chỉ ở mức Hạn chế (khoảng cách) / Khá tốt (chướng ngại vật).",
              "Độ phân giải góc không gian: Lidar Xuất sắc, Camera Khá tốt, Radar Hạn chế.",
              "Đo vận tốc trực tiếp: Radar Xuất sắc (nhờ Doppler), Camera và Lidar đều Hạn chế.",
              "Đường bao (Boundary/Bounding box) & Phân loại đối tượng: Camera Xuất sắc (như mắt người), Lidar Khá tốt/Tốt, Radar Hạn chế hơn.",
              "Độ bền trong thời tiết xấu, ánh sáng & bụi bẩn: Radar Xuất sắc, Lidar ở mức Khá (tốt ban đêm nhưng hạn chế khi mưa/tuyết rất dày hoặc nắng quá gắt), Camera Hạn chế."
            ]
          },
          {
            heading: "Tại sao Sensor Fusion là xu hướng bắt buộc & Cơ hội nghề nghiệp",
            bullets: [
              "Trong ADAS hiện đại, cặp đôi phổ biến nhất là kết hợp Radar + Camera (và mở rộng thêm Lidar cho xe tự hành) để bù khuyết cho nhau sao cho mọi tiêu chí nhận thức đều đạt mức xuất sắc.",
              "Hai nhánh nghề nghiệp rộng mở trong ADAS/AD: trở thành chuyên gia chuyên sâu về một loại cảm biến, hoặc làm kỹ sư Nhận thức môi trường (Environment Perception) & Sensor Fusion.",
              "Hầu hết các thuật toán nhận thức và hợp nhất cảm biến mới hiện nay đang chuyển dịch nhanh chóng sang Trí tuệ nhân tạo (Machine Learning, Deep Learning, Reinforcement Learning)."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Tiêu chí đánh giá", "Camera", "Radar", "Lidar"],
          rows: [
            ["Đo khoảng cách (Distance)", "Hạn chế (Mono phải suy luận)", "Xuất sắc", "Xuất sắc"],
            ["Độ phân giải góc không gian", "Khá tốt", "Hạn chế", "Xuất sắc"],
            ["Đo vận tốc trực tiếp", "Hạn chế (cần ≥2 khung hình)", "Xuất sắc (Doppler)", "Hạn chế"],
            ["Đường bao vật thể (Boundary)", "Xuất sắc (Bounding box)", "Hạn chế", "Khá tốt"],
            ["Phát hiện chướng ngại vật", "Khá tốt", "Xuất sắc", "Xuất sắc"],
            ["Phân loại đối tượng (Classification)", "Xuất sắc (màu, chữ, hình)", "Hạn chế (kém hơn Lidar)", "Khá tốt (hình khối 3D)"],
            ["Thời tiết, ánh sáng & bụi bẩn", "Hạn chế (sợ tối, lóa, sương)", "Xuất sắc (xuyên mưa/sương/tối)", "Khá (tốt ban đêm, yếu khi mưa/tuyết dày)"]
          ]
        },
        terms: [
          {
            en: "Sensor Fusion",
            vi: "Hợp nhất dữ liệu cảm biến",
            desc: "Kỹ thuật kết hợp thông tin từ nhiều cảm biến (như Radar + Camera + Lidar) để bù trừ điểm yếu và nâng cao độ tin cậy nhận thức."
          },
          {
            en: "Environment Perception",
            vi: "Nhận thức môi trường",
            desc: "Khối chức năng xử lý dữ liệu cảm biến để hiểu vật thể, làn đường, biển báo và không gian xung quanh xe."
          },
          {
            en: "Boundary / Bounding Box",
            vi: "Đường bao đối tượng",
            desc: "Khung hình bao quanh xác định kích thước và ranh giới không gian của phương tiện hoặc người đi bộ."
          }
        ],
        quickCheck: {
          q: "Theo bảng tổng kết Phần 3, cảm biến nào đạt mức 'Xuất sắc' ở cả 3 tiêu chí: Đo vận tốc trực tiếp, Đo khoảng cách và Hoạt động trong thời tiết xấu?",
          options: [
            "Monocular Camera",
            "Lidar 360°",
            "Cảm biến Siêu âm",
            "Radar ô tô"
          ],
          answer: 3,
          explain: "Radar ô tô là cảm biến duy nhất đo thẳng vận tốc qua hiệu ứng Doppler, đo khoảng cách chính xác và miễn nhiễm với mưa, sương mù, tuyết hay bóng tối."
        }
      }
    ]
  },
  {
    id: "s4",
    order: 4,
    code: "Phần 4",
    title: "Vai trò của ML & DL trong ADAS",
    enTitle: "Role of Machine Learning & Deep Learning in ADAS",
    icon: "🧠",
    color: "#7c3aed",
    summary:
      "Tìm hiểu sự chuyển dịch từ thuật toán quy tắc cổ điển sang Machine Learning & Deep Learning trong ADAS: động lực từ bùng nổ dữ liệu cảm biến, ứng dụng AI trên Radar/Lidar/Camera & Sensor Fusion, cùng kiến trúc bộ xử lý thị giác nhúng tích hợp nhân CNN.",
    mindmap: [
      {
        label: "L16 · Động lực chuyển dịch sang AI",
        children: [
          "Trước đây (10–15 năm trước): Cảm biến → Logic quy tắc → Chấp hành",
          "Bài toán 2 chiều: Thuật toán AI phải đi kèm Phần cứng ECU thời gian thực"
        ]
      },
      {
        label: "L17 · Tổng quan ML/DL & Bùng nổ dữ liệu",
        children: [
          "TSR: Cổ điển (không cần data) → ML (SVM) → DL (CNN tự học đặc trưng)",
          "AI mạnh ở Perception; Decision Making cần độ tin cậy an toàn cực cao",
          "Dữ liệu khủng: Lidar 300k–600k điểm/s, 11 Camera Mobileye ~1,2 GB/s, 17–40 cảm biến/xe"
        ]
      },
      {
        label: "L18 · AI cho Cảm biến & Sensor Fusion",
        children: [
          "Radar: CNN trên Range-Doppler & Tensor RA/RD/AD",
          "Lidar: PointNet, PointNet++, VoxNet, 3D-GAN",
          "Camera: FIR AdaSky VIPER (ISO 26262, ASPICE) & Continental Mono",
          "Fusion Radar+Camera: CRF-Net (TUM/NuScenes) & BEV 7 kênh (Astyx)"
        ]
      },
      {
        label: "L19 · Bộ xử lý AI & Kiến trúc Nhúng",
        children: [
          "Toshiba Visconti: AI Camera chạy trọn ADAS + DMS + 360°",
          "3 khối: Scalar 32-bit (C/C++) + Vector DSP + Chip CNN chuyên dụng",
          "2 pha: Development (PC/GPU → Graph + Weights) → Deployment (ECU)"
        ]
      },
      {
        label: "L20 · Tổng kết Phần 4",
        children: [
          "Sơ đồ khối AI trong ADAS từ dữ liệu → Perception/Fusion → Chip nhúng CNN"
        ]
      }
    ],
    lessons: [
      {
        id: "l16",
        lectureNum: 16,
        title: "Giới thiệu Vai trò ML & DL trong ADAS",
        enTitle: "Intro — Role of ML & DL in ADAS",
        pdfRef: "16 - Intro.pdf",
        tldr: "Khoảng 10–15 năm trước ADAS dựa hoàn toàn vào thuật toán logic truyền thống. Ngày nay, Machine Learning và Deep Learning giúp nâng vượt trội hiệu năng nhận thức, nhưng đòi hỏi giải quyết đồng bộ bài toán hai chiều: thuật toán AI và năng lực tính toán thời gian thực của phần cứng ECU trên xe.",
        mnemonic: {
          title: "Bài toán 2 chiều: Phần mềm AI ↔ Phần cứng ECU",
          text: "Chạy mượt trên laptop có GPU chưa đủ; muốn lên xe thật, ECU nhúng phải gánh được thuật toán Deep Learning theo thời gian thực!"
        },
        keyPoints: [
          {
            heading: "Từ cách tiếp cận truyền thống đến kỷ nguyên AI",
            bullets: [
              "10–15 năm trước, khi ML/DL chưa phổ biến, các hệ thống ADAS hoạt động theo chuỗi cổ điển: Cảm biến → Thuật toán logic thủ công → Cơ cấu chấp hành.",
              "Hiện nay, việc ứng dụng ML và đặc biệt là DL giúp nhiều hệ thống ADAS đạt hiệu suất vượt trội hẳn so với các thế hệ cũ."
            ]
          },
          {
            heading: "3 trụ cột nội dung của Phần 4",
            bullets: [
              "Tổng quan (Overview): xác định vị trí AI xuất hiện trên sơ đồ khối ADAS và các điều kiện thị trường hiện tại (dữ liệu, số lượng cảm biến) so với 10–20 năm trước.",
              "Cảm biến & Sensor Fusion: xu hướng chuyển dịch từ thuật toán truyền thống sang ML/DL trên Radar, Lidar, Camera, Siêu âm và hợp nhất dữ liệu.",
              "Bộ xử lý ADAS (Processors): bài toán triển khai thực tế — thuật toán chạy tốt trên máy tính cá nhân có GPU vẫn vô dụng nếu ECU nhúng trên xe không đủ sức tính toán thời gian thực."
            ]
          }
        ],
        terms: [
          {
            en: "Machine Learning (ML)",
            vi: "Học máy",
            desc: "Nhánh AI trong đó mô hình học quy luật từ dữ liệu mẫu để dự đoán/phân loại thay vì lập trình mọi quy tắc cứng."
          },
          {
            en: "Deep Learning (DL)",
            vi: "Học sâu",
            desc: "Nhánh con của ML dùng mạng nơ-ron nhiều lớp (như CNN) tự động học đặc trưng từ lượng dữ liệu thô khổng lồ."
          },
          {
            en: "Embedded System / ECU",
            vi: "Hệ thống nhúng / Bộ điều khiển điện tử",
            desc: "Phần cứng máy tính chuyên dụng trên ô tô có giới hạn về điện năng, tỏa nhiệt và phải xử lý thời gian thực."
          }
        ],
        quickCheck: {
          q: "Theo Bài 16, thách thức 'bài toán hai chiều' khi đưa Deep Learning vào hệ thống ADAS thực tế là gì?",
          options: [
            "Một mặt phải có thuật toán/dữ liệu huấn luyện, mặt khác phần cứng ECU nhúng trên xe phải đủ năng lực tính toán thời gian thực",
            "Xe vừa phải chạy trên đường cao tốc vừa phải bay trên không như Radar hàng không",
            "Thuật toán chỉ cần chạy được trên laptop có GPU là tự động chạy được trên mọi ECU xe hơi",
            "Phải thay toàn bộ vô lăng cơ khí bằng màn hình cảm ứng mới chạy được AI"
          ],
          answer: 0,
          explain: "Bài toán hai chiều gồm: (1) có phần mềm, dữ liệu và thuật toán AI hiệu quả, và (2) phần cứng nhúng (ECU, bộ xử lý có chip AI) trên xe phải đủ năng lực tính toán để thực thi mô hình theo thời gian thực."
        }
      },
      {
        id: "l17",
        lectureNum: 17,
        title: "Tổng quan ML & DL và Động lực Dữ liệu trong ADAS",
        enTitle: "ML & DL in ADAS - Overview",
        pdfRef: "17 - ML & DL in ADAS - Overview.pdf",
        tldr: "ADAS đang dịch chuyển từ Rule-based cổ điển → Machine Learning (SVM) → Deep Learning (CNN tự học đặc trưng, ví dụ phân loại 40 biển báo TSR). AI bùng nổ mạnh ở khối Nhận thức (Perception) nhờ lượng dữ liệu khổng lồ từ hàng chục cảm biến trên xe, nhưng vẫn thận trọng ở khối Ra quyết định vì yêu cầu độ tin cậy an toàn tuyệt đối.",
        mnemonic: {
          title: "Tiến hóa TSR: Cổ điển (0 data) → SVM (vừa) → CNN (cực nhiều data)",
          text: "Dữ liệu tăng vọt từ Velodyne 300k–600k điểm/s + 11 Camera Mobileye 1,2 GB/s + 17–40 cảm biến/xe → Nuôi sống Deep Learning ở khối Perception!"
        },
        pipeline: {
          input: "Khối lượng dữ liệu thô khổng lồ từ nhiều cảm biến (Lidar 300k–600k điểm/s, Radar 10k điểm/s, Camera ~120 MB/s mỗi mắt)",
          process: "Mạng Deep Learning (như CNN) tự động học đặc trưng thay vì trích xuất thủ công; huấn luyện, kiểm định (validation) và kiểm thử (testing)",
          output: "Nhận thức môi trường (nhận diện, phân loại, theo dõi đối tượng, phân đoạn ngữ nghĩa, Sensor Fusion) và hỗ trợ dự đoán/lập kế hoạch quỹ đạo"
        },
        keyPoints: [
          {
            heading: "Chuyển dịch mô hình qua ví dụ Nhận diện Biển báo Giao thông (TSR)",
            bullets: [
              "Thị giác máy tính cổ điển (Rule-based): không cần dữ liệu huấn luyện; kỹ sư viết thuật toán trích xuất đặc trưng thủ công từ ảnh rồi áp dụng quy tắc phân loại.",
              "Machine Learning truyền thống: giảm trích xuất thủ công, trích xuất vector đặc trưng (ví dụ dựa trên gradient) đưa vào bộ phân loại Support Vector Machine (SVM / SVC) — cần lượng dữ liệu vừa phải.",
              "Deep Learning (CNN): đưa thẳng hình ảnh vào mạng nơ-ron tích chập; mạng tự động học mọi đặc trưng và xuất ra ví dụ 40 nút tương ứng 40 lớp biển báo — cần lượng dữ liệu huấn luyện rất lớn."
            ]
          },
          {
            heading: "Vị trí AI trên Sơ đồ khối ADAS: Perception vs Decision Making",
            bullets: [
              "Khối Nhận thức (Perception) & Sensor Fusion: AI được ứng dụng cực kỳ rộng rãi để phát hiện/phân loại/theo dõi vật thể (object tracking), phát hiện làn đường, phân đoạn ngữ nghĩa (semantic segmentation — phân biệt vùng đường lái được và không lái được).",
              "Khối Xử lý & Ra quyết định (Decision Making): AI hỗ trợ dự đoán hành vi (behavior prediction), lập kế hoạch quỹ đạo (trajectory planning) và chip AI phần cứng. Tuy nhiên việc dùng AI trực tiếp để ra quyết định vẫn hạn chế do bài toán độ tin cậy (chỉ 1% sai sót khi phanh AEB trước người đi bộ cũng gây tai nạn); thường dùng song song để kiểm định phương pháp cổ điển."
            ]
          },
          {
            heading: "2 động lực dữ liệu giúp Deep Learning khả thi",
            bullets: [
              "Thứ nhất — Lưu lượng dữ liệu khổng lồ trên MỖI cảm biến: Lidar Velodyne đạt ~300.000 điểm/giây (single return) hoặc ~600.000 điểm/giây (dual return); Radar độ phân giải cao Astyx đạt 1.000–2.000 điểm/lần quét × 10 Hz = 10.000+ điểm/giây (so với Radar thường chỉ 50–100 điểm/lần quét); 1 Camera Full HD (1920×1080, 3–4 MB/khung, 30 fps) tạo ~120 MB/giây.",
              "Thứ hai — Số lượng cảm biến trên MỖI xe tăng mạnh: Audi Q3 (ADAS) có 17 cảm biến; xe thử nghiệm Mobileye dùng 11 Camera (~1,2 GB/giây ở Full HD, gấp 4 lần ở 4K → hàng Terabyte chỉ trong vài giờ); Tesla minh họa có 12 siêu âm + 1 radar + 6–8 camera; xe thử nghiệm Ford có tới 25 cảm biến (7 Camera + 2 Lidar + 2 LRR + 4 SRR + 10 Siêu âm); xe tự hành Level 3–4 lên tới 20–40+ cảm biến."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Tiêu chí", "Thị giác cổ điển (Rule-based)", "Machine Learning (VD: SVM)", "Deep Learning (VD: CNN)"],
          rows: [
            ["Trích xuất đặc trưng", "Thủ công hoàn toàn bởi kỹ sư", "Giảm thủ công (vector gradient...)", "Tự động học đặc trưng từ ảnh/dữ liệu thô"],
            ["Nhu cầu dữ liệu huấn luyện", "Không cần (hoặc rất ít)", "Mức trung bình", "Rất lớn (càng nhiều dữ liệu càng chính xác)"],
            ["Độ chính xác & Tổng quát hóa", "Hạn chế khi bối cảnh phức tạp", "Khá tốt với bài toán vừa", "Rất cao trên dữ liệu thực tế phức tạp"],
            ["Nhu cầu tính toán triển khai", "Thấp, chạy tốt trên CPU thường", "Trung bình", "Rất cao, cần GPU/Chip AI chuyên dụng"]
          ]
        },
        terms: [
          {
            en: "CNN (Convolutional Neural Network)",
            vi: "Mạng nơ-ron tích chập",
            desc: "Kiến trúc Deep Learning chủ lực trong xử lý ảnh/bản đồ Radar nhờ khả năng tự động trích xuất đặc trưng không gian."
          },
          {
            en: "Semantic Segmentation",
            vi: "Phân đoạn ngữ nghĩa",
            desc: "Kỹ thuật gán nhãn từng điểm ảnh để phân biệt chính xác vùng đường có thể lái được, vỉa hè, xe cộ và vật cản."
          },
          {
            en: "SVM (Support Vector Machine)",
            vi: "Máy vector hỗ trợ",
            desc: "Thuật toán Machine Learning truyền thống thường dùng để phân loại dựa trên các vector đặc trưng trích xuất sẵn."
          },
          {
            en: "Trajectory Planning",
            vi: "Lập kế hoạch quỹ đạo",
            desc: "Xây dựng đường đi an toàn, tối ưu cho xe dựa trên nhận thức môi trường và dự đoán hành vi vật thể xung quanh."
          }
        ],
        quickCheck: {
          q: "Tại sao hiện nay AI (Machine Learning/Deep Learning) được ứng dụng rộng rãi ở khối Nhận thức (Perception) hơn là trực tiếp thay thế hoàn toàn khối Ra quyết định (Decision Making)?",
          options: [
            "Vì các cảm biến Camera, Radar và Lidar hiện nay tạo ra quá ít dữ liệu nên không đủ cho khối Ra quyết định",
            "Vì bài toán độ tin cậy/an toàn: chỉ một xác suất báo sai nhỏ (ví dụ 1%) ở khối ra quyết định AEB cũng có thể gây tai nạn nghiêm trọng",
            "Vì thuật toán CNN không thể chạy được cho bài toán phân loại biển báo hay phát hiện vật thể",
            "Vì khối Nhận thức không cần chạy trên hệ thống thời gian thực"
          ],
          answer: 1,
          explain: "Trong hệ thống an toàn như AEB, dù chỉ 1% sai sót ở bước ra quyết định phanh trước người đi bộ cũng dẫn tới tai nạn. Vì vậy AI hiện bùng nổ ở Perception (và kiểm định chéo), còn Decision Making vẫn đòi hỏi kiểm soát độ tin cậy cực kỳ nghiêm ngặt."
        }
      },
      {
        id: "l18",
        lectureNum: 18,
        title: "ML & DL cho Cảm biến & Hợp nhất Cảm biến (Sensor Fusion)",
        enTitle: "ML & DL in ADAS - Sensors and Sensor Fusion",
        pdfRef: "18 - ML & DL in ADAS - Sensors and Sensor Fusion.pdf",
        tldr: "Deep Learning thay đổi toàn diện cách xử lý từng cảm biến: CNN đọc thẳng bản đồ Range-Doppler / Tensor 3 góc nhìn (RA, RD, AD) của Radar; PointNet/PointNet++/VoxNet xử lý Point Cloud Lidar; Camera nhiệt FIR kết hợp Radar qua CRF-Net (TUM/NuScenes) và mạng BEV 7 kênh (Astyx) tạo nên Sensor Fusion thế hệ mới.",
        mnemonic: {
          title: "Radar (RD/RA/AD) + Lidar (PointNet) + Camera (FIR) → Fusion (CRF-Net / BEV)",
          text: "Mỗi cảm biến có một mạng DL riêng, rồi ánh xạ xạ ảnh (Projective Transformation) hợp nhất thành lưới 3D vượt trội trong mưa sương."
        },
        pipeline: {
          input: "Dữ liệu thô đa cảm biến: ảnh RGB/FIR Camera + các điểm phát hiện Radar (hoặc đám mây điểm Radar độ phân giải cao Astyx)",
          process: "Phép biến đổi xạ ảnh (Projective Transformation) chiếu điểm Radar lên ảnh Camera (CRF-Net) hoặc chuyển sang góc nhìn từ trên xuống BEV 7 kênh + Region Proposal Network (RPN)",
          output: "Phát hiện & phân loại đối tượng 2D/3D độ chính xác cao ngay cả trong thời tiết xấu (phát hiện được người đi bộ mà Camera đơn lẻ bỏ sót)"
        },
        keyPoints: [
          {
            heading: "Deep Learning trên Radar ô tô",
            bullets: [
              "Phân loại đối tượng (Object Classification): thay vì đo thủ công kích thước và tốc độ, cắt (crop) trực tiếp vùng đối tượng trên phổ Radar — bản đồ Range-Doppler (RD map) — đưa qua CNN để học phân bố không gian & cường độ và phân loại (ví dụ 7 loại đối tượng).",
              "Phát hiện phương tiện (Vehicle Detection): thay vì gom cụm (clustering) + trích xuất đặc trưng thủ công, kết hợp khoảng cách (Range), góc phương vị (Azimuth) và Doppler thành 3 bản đồ Tensor 2D — RA (Range-Azimuth), RD (Range-Doppler) và AD (Azimuth-Doppler) — đưa qua mạng DL để tạo detections."
            ]
          },
          {
            heading: "Deep Learning trên Lidar & Camera nâng cao",
            bullets: [
              "Lidar Point Clouds (bài báo tổng quan >140 nghiên cứu): tiêu biểu gồm 3D ShapeNets, VoxNet, 3D-GAN, PointNet và PointNet++ phục vụ phân đoạn đám mây điểm (kết hợp được với thư viện PCL), phát hiện 3D và định vị.",
              "Camera nhiệt hồng ngoại xa FIR (ví dụ AdaSky VIPER): chạy thuật toán thị giác máy tính DL phát hiện đối tượng, không gian trống (free space) và tính thời gian va chạm TTC cho FCW/AEB; phát triển theo chuẩn chất lượng Automotive SPICE và an toàn ISO 26262.",
              "Camera đơn đa chức năng (Continental Multi-function Mono Camera): bao phủ từ ADAS đến AD (hỗ trợ đèn pha, giữ làn, phanh khẩn cấp, kiểm soát hành trình dựa trên Camera, TSR, nhận diện đèn giao thông)."
            ]
          },
          {
            heading: "Deep Learning trong Sensor Fusion (Radar + Camera)",
            bullets: [
              "Mạng CRF-Net (Đại học Kỹ thuật Munich — TUM, dùng bộ dữ liệu NuScenes của Aptiv vốn gồm cả Radar + Camera + Lidar): dùng phép biến đổi xạ ảnh (projective transformation) ánh xạ các điểm Radar lên mặt phẳng ảnh Camera rồi đưa vào mạng DL. Kết quả: trong điều kiện thời tiết kém, CRF-Net phát hiện được cả người đi bộ mà mạng baseline chỉ dùng Camera đã bỏ sót.",
              "Mạng phát hiện đối tượng 3D của Astyx: kết hợp ảnh RGB Camera với Radar độ phân giải cao (1.000–10.000 điểm/lần quét) dạng góc nhìn từ trên xuống BEV (Bird's Eye View) 7 kênh, qua trích xuất đặc trưng, Mạng đề xuất vùng (Region Proposal Network - RPN) và các lớp kết nối đầy đủ (FC) để ra detections 3D."
            ]
          }
        ],
        prosCons: {
          pros: [
            "Loại bỏ công sức trích xuất đặc trưng thủ công phức tạp trên tín hiệu Radar/Lidar thô.",
            "Sensor Fusion bằng DL (như CRF-Net, Astyx BEV) kết hợp ưu thế hình ảnh Camera và độ bền thời tiết của Radar, phát hiện được VRU trong điều kiện tầm nhìn kém.",
            "Hệ sinh thái bộ dữ liệu chuẩn (như NuScenes của Aptiv) và quy chuẩn công nghiệp (ASPICE, ISO 26262) ngày càng hoàn thiện."
          ],
          cons: [
            "Yêu cầu tập dữ liệu đa cảm biến được gán nhãn (annotated) đồng bộ và cực kỳ tốn kém.",
            "Cần phép biến đổi tọa độ/hiệu chuẩn chặt chẽ (Projective Transformation, BEV) giữa các cảm biến khác bản chất.",
            "Kiến trúc mạng đa nhánh (RPN, Tensor 3 góc nhìn, PointNet++) có chi phí tính toán lớn khi đưa lên phần cứng xe."
          ]
        },
        terms: [
          {
            en: "Range-Doppler (RD) Map",
            vi: "Bản đồ Khoảng cách - Doppler",
            desc: "Biểu diễn phổ 2D của Radar theo trục khoảng cách và vận tốc, dùng làm ảnh đầu vào trực tiếp cho mạng CNN."
          },
          {
            en: "Projective Transformation",
            vi: "Phép biến đổi xạ ảnh",
            desc: "Phép biến đổi hình học dùng để ánh xạ các điểm phát hiện 3D của Radar lên mặt phẳng ảnh 2D của Camera trong Sensor Fusion."
          },
          {
            en: "BEV (Bird's Eye View)",
            vi: "Góc nhìn từ trên xuống",
            desc: "Biểu diễn không gian xung quanh xe theo mặt phẳng chiếu từ trên cao xuống (ví dụ lưới 7 kênh của Astyx)."
          },
          {
            en: "Automotive SPICE & ISO 26262",
            vi: "Chuẩn quy trình phần mềm & An toàn chức năng ô tô",
            desc: "Hai tiêu chuẩn bắt buộc trong ngành ô tô đảm bảo chất lượng phát triển mã nguồn (ASPICE) và an toàn chức năng (ISO 26262)."
          }
        ],
        quickCheck: {
          q: "Trong ví dụ hợp nhất Radar + Camera của mạng CRF-Net (TUM trên bộ dữ liệu NuScenes), bước kỹ thuật nào giúp kết hợp hai nguồn dữ liệu và hiệu quả thực tế mang lại là gì?",
          options: [
            "Chuyển ảnh Camera thành sóng siêu âm 20 kHz; giúp xe tự động đỗ vào bãi đỗ nhiều tầng",
            "Loại bỏ hoàn toàn Camera và chỉ dùng 1 điểm Radar để đọc chữ trên biển báo tốc độ",
            "Ánh xạ điểm Radar lên ảnh Camera bằng phép biến đổi xạ ảnh; giúp phát hiện được người đi bộ trong thời tiết xấu mà mạng baseline bỏ sót",
            "Dùng đồng hồ nguyên tử để tính độ chênh lệch thị sai giữa Radar trước và Radar sau"
          ],
          answer: 2,
          explain: "CRF-Net dùng phép biến đổi xạ ảnh (projective transformation) đưa các điểm Radar vào ảnh Camera trước khi hợp nhất trong mạng DL, nhờ đó phát hiện thành công người đi bộ trong điều kiện thời tiết không quang đãng khi mạng baseline bị mù/sót."
        }
      },
      {
        id: "l19",
        lectureNum: 19,
        title: "Bộ xử lý AI & Kiến trúc Thị giác Nhúng trong ADAS",
        enTitle: "ML & DL in ADAS - Processors",
        pdfRef: "19 - ML & DL in ADAS - Processors.pdf",
        tldr: "Để chạy Deep Learning thời gian thực trên xe, bộ xử lý thị giác nhúng (như Toshiba Visconti) kết hợp 3 khối: Scalar 32-bit (logic C/C++), Vector DSP (tính toán ROI/HoG) và nhân tăng tốc CNN chuyên dụng. Quy trình gồm 2 pha tách biệt: Huấn luyện trên PC/GPU (xuất Graph + Weights) rồi Triển khai suy luận lên ECU nhúng.",
        mnemonic: {
          title: "3 khối Nhúng (Scalar + Vector + CNN) & 2 pha (PC/GPU → ECU)",
          text: "Phát triển trên PC GPU (TensorFlow/PyTorch) thu được Graph + Weights → Nạp sang ECU 3 khối (Scalar C/C++ + Vector DSP + Chip CNN) chạy thời gian thực!"
        },
        pipeline: {
          input: "Pha Phát triển: Tập dữ liệu lớn trên PC/Laptop có GPU (TensorFlow, PyTorch, Keras, Caffe) | Pha Triển khai: Ảnh Camera thời gian thực trên xe",
          process: "Pha Phát triển xuất Graph + Weights → Nạp vào Bộ xử lý Nhúng gồm 3 khối: Scalar 32-bit (C/C++) + Vector DSP (ROI/HoG) + Chip tăng tốc CNN chuyên dụng",
          output: "Suy luận thời gian thực (Real-time Inference): phân loại & định vị xe, người đi bộ, xe đạp, làn đường, TSR, DMS và ghép Camera 360°"
        },
        keyPoints: [
          {
            heading: "Minh họa Bộ xử lý Hình ảnh AI thực tế: Toshiba Visconti",
            bullets: [
              "Chỉ sử dụng hình ảnh Camera nhưng bộ xử lý Toshiba Visconti chạy được hàng loạt chức năng ADAS: phát hiện xe/người đi bộ/xe đạp, nhận diện làn đường, TSR, đèn giao thông.",
              "Chạy cả DMS (phát hiện mất tập trung và rung vô-lăng cảnh báo) và ghép góc nhìn 360° quanh xe hoàn toàn bằng Camera mà không cần siêu âm.",
              "Lịch sử tiến hóa thuật toán (2003–2019): từ biến đổi Affine → CoHOG → Deep Learning và bản đồ lưới chiếm dụng (Occupancy Grid Mapping)."
            ]
          },
          {
            heading: "Kiến trúc 3 khối của Bộ xử lý Thị giác Nhúng (Embedded Vision Processor)",
            bullets: [
              "Khối 1 — Bộ xử lý vô hướng 32-bit (Scalar Unit): thực thi mã C/C++ truyền thống, điều khiển luồng và xử lý cơ bản (ví dụ bước trích xuất đặc trưng ban đầu bằng HoG — Histogram of Oriented Gradients, chuẩn tiên tiến tới cuối 2014).",
              "Khối 2 — Bộ xử lý Vector / DSP (Vector Unit): đảm nhiệm xử lý tín hiệu số cường độ cao trên các vùng quan tâm (Region of Interest - ROI).",
              "Khối 3 — Nhân/Chip tăng tốc CNN chuyên dụng (Dedicated CNN Chip): thành phần mới giúp bộ xử lý hỗ trợ AI, đảm nhận phần tính toán mạng tích chập nặng để xác nhận đối tượng chính xác."
            ]
          },
          {
            heading: "Quy trình 2 pha: Development (Phát triển) → Deployment (Triển khai)",
            bullets: [
              "Pha Development (Phòng thí nghiệm/PC): dùng máy tính có CPU & GPU mạnh cùng các framework như TensorFlow, PyTorch, Keras, Caffe để huấn luyện và kiểm định mô hình → kết quả thu được là Đồ thị mạng (Graph: số lớp, số nút) và Trọng số (Weights).",
              "Pha Deployment (Trên xe thực tế): bỏ lại bước huấn luyện nặng nề, chỉ nạp Graph + Weights lên bộ xử lý thị giác nhúng để thực hiện dự đoán thời gian thực trên từng khung hình Camera mới."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Loại Bộ xử lý", "Điểm mạnh cốt lõi", "Hạn chế trong xe hơi (ECU)", "Vai trò tiêu biểu trong chu trình AI ADAS"],
          rows: [
            ["CPU (Scalar / MCU 32-bit)", "Linh hoạt cao, xử lý logic tuần tự & điều khiển hệ thống bằng C/C++ rất tốt", "Xử lý song song phép nhân ma trận CNN rất chậm", "Chạy pha điều khiển, tiền xử lý cơ bản trong khối Scalar của ECU"],
            ["GPU (Graphics Processing Unit)", "Hàng nghìn nhân tính toán song song cực mạnh cho huấn luyện & suy luận DL", "Tiêu thụ điện năng và tỏa nhiệt cao, chi phí lớn cho ECU phổ thông", "Pha Development (Huấn luyện TensorFlow/PyTorch trên PC/Server) & xe AD cao cấp"],
            ["FPGA (Lập trình phần cứng)", "Tùy biến luồng dữ liệu phần cứng, độ trễ thấp và tiết kiệm điện hơn GPU", "Khó lập trình/tối ưu hơn phần mềm, chi phí đơn chiếc cao khi sản xuất hàng loạt", "Tạo mẫu nhanh (Prototyping) phần cứng tăng tốc AI trước khi đúc chip"],
            ["ASIC / SoC chuyên dụng (VD: Toshiba Visconti)", "Tích hợp sẵn Scalar + Vector DSP + Nhân CNN tối ưu cực cao về điện năng, tỏa nhiệt & giá thành đại trà", "Kiến trúc phần cứng cố định sau khi sản xuất, chỉ linh hoạt qua phần mềm nạp lên", "Pha Deployment (Triển khai suy luận AI thời gian thực trên ECU ADAS thương mại)"]
          ]
        },
        terms: [
          {
            en: "Embedded Vision Processor",
            vi: "Bộ xử lý thị giác nhúng",
            desc: "Vi xử lý tích hợp chuyên cho Camera trên xe (như Toshiba Visconti), thường gồm Scalar + Vector DSP + nhân tăng tốc CNN."
          },
          {
            en: "Graph & Weights",
            vi: "Đồ thị mạng & Trọng số",
            desc: "Hai đầu ra cốt lõi sau khi huấn luyện mô hình DL được đóng gói để nạp xuống phần cứng nhúng thực thi suy luận."
          },
          {
            en: "HoG (Histogram of Oriented Gradients)",
            vi: "Biểu đồ gradient định hướng",
            desc: "Thuật toán thị giác máy tính cổ điển dùng phát hiện người đi bộ, thường chạy phối hợp trước khi đưa vùng nghi ngờ qua CNN."
          },
          {
            en: "Occupancy Grid Mapping",
            vi: "Bản đồ lưới chiếm dụng",
            desc: "Kỹ thuật chia không gian quanh xe thành các ô lưới để biểu diễn khu vực có vật cản hoặc trống trải."
          }
        ],
        quickCheck: {
          q: "Trong quy trình 2 pha đưa Deep Learning lên bộ xử lý thị giác nhúng (như Toshiba Visconti), hai thành phần nào được xuất ra từ pha Huấn luyện (PC/GPU) để nạp xuống pha Triển khai (ECU)?",
          options: [
            "Toàn bộ tập dữ liệu ảnh thô hàng Terabyte và bộ cài đặt TensorFlow/PyTorch",
            "Đồ thị mạng (Graph) và các Trọng số (Weights)",
            "Mã nguồn mô phỏng dSPACE và dữ liệu đồng hồ nguyên tử GNSS",
            "Tệp âm thanh cảnh báo của cảm biến siêu âm và thông số Radome"
          ],
          answer: 1,
          explain: "Quá trình huấn luyện cần PC/GPU mạnh để tối ưu mô hình; khi hoàn tất, hệ thống chỉ cần xuất Đồ thị mạng (Graph) và Trọng số (Weights) để triển khai suy luận thời gian thực trên bộ xử lý thị giác nhúng."
        }
      },
      {
        id: "l20",
        lectureNum: 20,
        title: "Tổng kết Phần 4: Bức tranh AI trong ADAS",
        enTitle: "Outro — ML & DL in ADAS",
        pdfRef: "20 - Outro.pdf",
        tldr: "Toàn bộ chuỗi giá trị AI trong ADAS gắn chặt trên sơ đồ khối hệ thống: bùng nổ dữ liệu từ số lượng lớn cảm biến → Deep Learning làm chủ khối Nhận thức (Radar, Lidar, Camera) & Sensor Fusion → hiện thực hóa trên xe nhờ bộ xử lý nhúng tích hợp nhân CNN chuyên dụng.",
        mnemonic: {
          title: "Chuỗi 3 mắt xích AI ADAS: Big Sensor Data → DL Perception/Fusion → CNN Chip",
          text: "Có Dữ liệu khổng lồ (nhiều cảm biến) mới huấn luyện được DL (Radar/Lidar/Camera/Fusion), và có Nhân CNN nhúng mới chạy được thời gian thực trên xe!"
        },
        keyPoints: [
          {
            heading: "3 điểm chốt cốt lõi của Phần 4",
            bullets: [
              "Nền tảng dữ liệu: mật độ dữ liệu cực lớn trên từng cảm biến (Lidar, High-Res Radar, Multi-Camera) cùng số lượng cảm biến ngày càng tăng trên một chiếc xe là động lực để chuyển sang ML/DL.",
              "Ứng dụng trọng tâm: Deep Learning đang được sử dụng mạnh mẽ cho bài toán phân loại đối tượng, phát hiện phương tiện trên Radar/Lidar/Camera và đặc biệt là Sensor Fusion (hợp nhất Radar + Camera).",
              "Chìa khóa phần cứng: sự xuất hiện của nhân CNN chuyên dụng bên cạnh khối Scalar và Vector DSP trong các bộ xử lý hình ảnh/thị giác nhúng là bước ngoặt giúp triển khai thuật toán Deep Learning vào thực tế xe hơi."
            ]
          }
        ],
        terms: [
          {
            en: "Dedicated CNN Core",
            vi: "Nhân CNN chuyên dụng",
            desc: "Khối phần cứng tăng tốc AI tích hợp trong bộ xử lý nhúng giúp thực thi mạng nơ-ron tích chập theo thời gian thực."
          },
          {
            en: "Real-time Inference",
            vi: "Suy luận thời gian thực",
            desc: "Quá trình bộ xử lý nhúng dùng Graph và Weights đã huấn luyện để dự đoán tức thì trên dữ liệu cảm biến mới."
          }
        ],
        quickCheck: {
          q: "Theo tổng kết Phần 4, điểm khác biệt kiến trúc quan trọng nhất giúp các bộ xử lý thị giác nhúng thế hệ mới chạy được Deep Learning so với thế hệ cũ chỉ có Scalar + Vector DSP là gì?",
          options: [
            "Loại bỏ hoàn toàn khối xử lý vô hướng 32-bit và ngôn ngữ C/C++",
            "Gắn thêm 12 cảm biến siêu âm trực tiếp lên bề mặt vi mạch xử lý",
            "Thay thế Camera bằng vệ tinh GPS để xử lý hình ảnh",
            "Tích hợp thêm một nhân/chip chuyên dụng cho mạng nơ-ron tích chập (CNN)"
          ],
          answer: 3,
          explain: "Các bộ xử lý thế hệ cũ chỉ có khối Scalar (32-bit) và Vector DSP; thế hệ mới bổ sung nhân CNN chuyên dụng để tăng tốc các phép tính Deep Learning theo thời gian thực."
        }
      }
    ]
  }
);
