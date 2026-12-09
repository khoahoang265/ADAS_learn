window.ADAS_DATA = window.ADAS_DATA || { sections: [], flashcards: [], quizzes: [], glossary: [] };

window.ADAS_DATA.sections.push(
  {
    id: "s1",
    order: 1,
    code: "Phần 1",
    title: "Giới thiệu khóa học",
    enTitle: "Introduction",
    icon: "🚀",
    color: "#0284c7",
    summary: "Khởi động lộ trình làm chủ ADAS (Advanced Driver Assistance Systems) theo định hướng công nghiệp cùng giảng viên Suchit: hiểu vì sao ADAS là bệ phóng của xe tự lái (Autonomous Driving) và nắm trọn bản đồ 7 phần của khóa học từ cảm biến, AI, hơn 20 hệ thống ADAS đến kiểm thử SIL/HIL/DIL.",
    mindmap: [
      {
        label: "L01: Mục tiêu & Giá trị khóa học",
        children: [
          "Định hướng công nghiệp với ví dụ & mô phỏng thực tế",
          "ADAS là bước khởi đầu tất yếu tới xe tự lái",
          ">10–20 hệ thống ADAS trên xe tiêu chuẩn đến cao cấp",
          "Dành cho sinh viên, kỹ sư, nhà nghiên cứu & quản lý"
        ]
      },
      {
        label: "L02: Lộ trình 7 phần cốt lõi",
        children: [
          "Phần 2: Nền tảng ADAS, sơ đồ khối, SAE L0–L5 & thuật ngữ",
          "Phần 3: Cảm biến (Radar, Camera, Lidar, Ultrasonic, GNSS/GPS/IMU)",
          "Phần 4: AI (ML/DL), Sensor Fusion & chip CNN chuyên dụng",
          "Phần 5–6: 21 hệ thống ADAS, an toàn chủ động & bị động",
          "Phần 7: Kiểm thử SIL, HIL, DIL, đường thử & thực địa",
          "Tùy chọn: 7 bài tập Python ghép thành 1 dự án lớn"
        ]
      }
    ],
    lessons: [
      {
        id: "l01",
        lectureNum: 1,
        title: "Tại sao nên học khóa học này?",
        enTitle: "Why this course ?",
        pdfRef: "None",
        tldr: "Mọi công nghệ xe tự lái (Autonomous Driving) đều bắt đầu từ ADAS. Khóa học định hướng công nghiệp giúp bạn hiểu sâu nguyên lý, cảm biến, trường nhìn (FoV), AI và kiểm thử của hơn 20 hệ thống ADAS đang có mặt trên ô tô hiện đại.",
        mnemonic: {
          title: "Công thức 4 trụ cột của khóa học ADAS",
          text: "Cảm biến nhìn (Radar/Lidar/Camera) → AI hiểu (ML/DL & Sensor Fusion) → 20+ Hệ thống ADAS hành động → Kiểm thử thực chiến (Testing) = Nền tảng bước vào ngành xe tự lái."
        },
        keyPoints: [
          {
            heading: "Giảng viên & Định hướng thực chiến công nghiệp",
            bullets: [
              "Giảng viên Suchit có bằng Thạc sĩ Kỹ thuật Điện và nhiều năm phát triển ADAS thực tế với Radar, Camera và Lidar.",
              "Khóa học mang tính ứng dụng công nghiệp cao với nhiều ví dụ thực tế, hoạt ảnh mô phỏng và video minh họa từ các hãng xe.",
              "Tích hợp các bài kiểm tra trắc nghiệm cuối mỗi phần để tự đánh giá mức độ nắm vững kiến thức."
            ]
          },
          {
            heading: "Tại sao ADAS là bước khởi đầu của xe tự lái?",
            bullets: [
              "Các công ty toàn cầu đang chạy đua phát triển xe tự lái (Autonomous Driving), nhưng mọi bước tiến tự hành đều khởi nguồn từ ADAS.",
              "Trên các mẫu xe hiện đại từ phổ thông đến cao cấp đã trang bị hơn 10, thậm chí hơn 20 hệ thống ADAS giúp lái xe an toàn hơn.",
              "Bạn sẽ học trọn vẹn: cảm biến (Radar, Lidar, Camera, Ultrasonic, GPS, IMU, GNSS), trường nhìn (FoV), >20 hệ thống ADAS, phương pháp kiểm thử và vai trò của AI (ML/DL)."
            ]
          },
          {
            heading: "Đối tượng học viên & Bài tập Python mở rộng",
            bullets: [
              "Phù hợp cho mọi cấp độ: sinh viên, kỹ sư, nhà nghiên cứu, người chuyển ngành vào ô tô, và cả cấp quản lý muốn hiểu kỹ thuật để điều phối dự án tốt hơn.",
              "Có 7 bài tập lập trình Python không bắt buộc (ghép thành 1 dự án lớn về ADAS); không giảng dạy code trong video và không tính vào điều kiện hoàn thành khóa học."
            ]
          }
        ],
        terms: [
          {
            en: "ADAS (Advanced Driver Assistance Systems)",
            vi: "Hệ thống Hỗ trợ Lái xe Nâng cao",
            desc: "Tập hợp các hệ thống tự động hóa hỗ trợ người lái nâng cao an toàn, tiền thân trực tiếp của xe tự lái."
          },
          {
            en: "Autonomous Driving",
            vi: "Lái xe tự động / Xe tự lái",
            desc: "Công nghệ cho phép phương tiện tự vận hành mà không cần con người điều khiển, phát triển từ nền tảng ADAS."
          },
          {
            en: "Field of View (FoV)",
            vi: "Trường nhìn của cảm biến",
            desc: "Vùng không gian mà một cảm biến (Radar, Lidar, Camera, Ultrasonic) có thể quan sát và thu nhận dữ liệu."
          },
          {
            en: "IMU (Inertial Measurement Unit)",
            vi: "Thiết bị đo lường quán tính",
            desc: "Cảm biến dùng kết hợp với GPS và GNSS để xác định vị trí và trạng thái chuyển động của xe."
          }
        ],
        quickCheck: {
          q: "Theo bài mở đầu (L01), nhận định nào sau đây ĐÚNG về mối quan hệ giữa ADAS và 7 bài tập Python trong khóa học?",
          options: [
            "ADAS là bước khởi đầu của xe tự lái; 7 bài tập Python là phần mở rộng không bắt buộc và không tính vào điều kiện hoàn thành.",
            "Xe tự lái phát triển độc lập hoàn toàn với ADAS; học viên bắt buộc phải nộp đủ 7 bài Python mới qua khóa học.",
            "Khóa học chỉ dạy sâu lập trình Python và chỉ phân tích 3 hệ thống ADAS cơ bản.",
            "Khóa học chỉ dành riêng cho kỹ sư đã có kinh nghiệm lập trình mạng nơ-ron sâu (DL)."
          ],
          answer: 0,
          explain: "Giảng viên nhấn mạnh mọi bước tiến tới xe tự lái đều bắt đầu từ ADAS, còn 7 bài tập Python gộp thành dự án lớn là hoàn toàn không bắt buộc (optional) và không tính vào điều kiện hoàn thành."
        }
      },
      {
        id: "l02",
        lectureNum: 2,
        title: "Đề cương khóa học",
        enTitle: "Course Outline",
        pdfRef: "None",
        tldr: "Bản đồ tổng thể gồm 7 phần chuyên môn: bắt đầu thực sự từ Phần 2 (Nền tảng ADAS & SAE), qua Phần 3 (Cảm biến), Phần 4 (AI/Sensor Fusion), Phần 5–6 (21 hệ thống ADAS & An toàn), Phần 7 (Kiểm thử SIL/HIL/DIL) và kết thúc bằng tài nguyên + 7 bài tập Python tùy chọn.",
        mnemonic: {
          title: "Bản đồ 7 chặng hành trình ADAS",
          text: "P1 Mở cửa → P2 Khung xương (Khối + SAE + Tọa độ) → P3 Giác quan (Cảm biến) → P4 Bộ não (ML/DL + Fusion) → P5–6 Vũ khí (21 hệ thống) → P7 Thử lửa (SIL/HIL/DIL & Thực địa)."
        },
        keyPoints: [
          {
            heading: "Từ Phần 2 đến Phần 4: Nền tảng, Cảm biến & Trí tuệ nhân tạo",
            bullets: [
              "Phần 2 (ADAS): Giảng viên gọi đây là 'phần đầu tiên' về mặt chuyên môn — giới thiệu Sơ đồ khối tổng quát dùng xuyên suốt khóa học, cấp độ SAE và các thuật ngữ gốc (Ego/Target vehicle, tọa độ, FoV, điểm mù).",
              "Phần 3 (Cảm biến): Đi sâu Radar ô tô, Camera, Lidar, Ultrasonic và bộ ba định vị GNSS, GPS, IMU qua mô phỏng và demo của hãng.",
              "Phần 4 (AI trong ADAS): Tổng quan cách Học máy (ML), Học sâu (DL), Sensor Fusion và chip tính toán chuyên dụng cho CNN thay đổi cách phát triển ADAS truyền thống (không biến bạn thành chuyên gia lập trình AI mà tập trung bức tranh hệ thống)."
            ]
          },
          {
            heading: "Phần 5 & 6: Trái tim khóa học — 21 Hệ thống ADAS",
            bullets: [
              "Trình bày 21 hệ thống ADAS cùng các hệ thống an toàn chủ động (Active Safety) và bị động (Passive Safety), mỗi hệ thống là một video riêng.",
              "Cấu trúc chuẩn cho mỗi hệ thống: Nguyên lý hoạt động → Các cảm biến sử dụng → Trường nhìn (FoV) → Đối chiếu Sơ đồ khối tổng quát → 1–2 video/hoạt ảnh thực tế từ nhà sản xuất."
            ]
          },
          {
            heading: "Phần 7 & Tổng kết: Kiểm thử ADAS & Dự án mở rộng",
            bullets: [
              "Thị trường kiểm thử ADAS thực tế còn lớn hơn cả thị trường phát triển ADAS, vì phát triển mà không kiểm thử được là vấn đề nghiêm trọng.",
              "Các cấp độ kiểm thử: SIL (Software-in-the-Loop) → HIL (Hardware-in-the-Loop) → DIL (Driver-in-the-Loop) → Đường thử chuyên dụng với robot va chạm → Chạy thử thực tế trên đường phố/cao tốc.",
              "Tổng kết cung cấp miễn phí slide bài giảng, sách, bài báo, link web và 7 bài tập Python (cần kiến thức cơ bản Python, Thị giác máy tính, ML; không chấm điểm, hoàn toàn tự nguyện)."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Phần", "Chủ đề trọng tâm", "Điểm nhấn chính"],
          rows: [
            ["Phần 1", "Giới thiệu", "Lý do học ADAS và đề cương toàn khóa"],
            ["Phần 2", "Nền tảng ADAS", "Sơ đồ khối tổng quát, SAE L0–L5, Ego/Target, FoV, điểm mù"],
            ["Phần 3", "Cảm biến ADAS", "Radar, Camera, Lidar, Ultrasonic + định vị GNSS/GPS/IMU"],
            ["Phần 4", "AI (ML/DL) trong ADAS", "Sensor Fusion, CNN trên chip nhúng chuyên dụng"],
            ["Phần 5 & 6", "21 Hệ thống ADAS", "An toàn chủ động & bị động đối chiếu sơ đồ khối + video hãng"],
            ["Phần 7", "Kiểm thử ADAS", "SIL, HIL, DIL, đường thử với robot va chạm & đường thực tế"],
            ["Tổng kết", "Tài nguyên & Thực hành", "Slide, sách, bài báo miễn phí + 7 bài tập Python tùy chọn"]
          ]
        },
        terms: [
          {
            en: "Sensor Fusion",
            vi: "Hợp nhất dữ liệu cảm biến",
            desc: "Kết hợp dữ liệu từ nhiều loại cảm biến khác nhau để trích xuất thông tin môi trường chính xác và tin cậy hơn."
          },
          {
            en: "SIL / HIL / DIL",
            vi: "Kiểm thử Phần mềm / Phần cứng / Người lái trong vòng lặp",
            desc: "Ba phương pháp kiểm thử mô phỏng cốt lõi trong quy trình phát triển ADAS trước khi ra đường thử thực tế."
          },
          {
            en: "CNN (Convolutional Neural Network)",
            vi: "Mạng nơ-ron tích chập",
            desc: "Kiến trúc Học sâu phổ biến trong xử lý ảnh ADAS, hiện được tích hợp chip tính toán chuyên dụng trên ECU."
          }
        ],
        quickCheck: {
          q: "Theo giảng viên Suchit ở bài L02, nhận định nào phản ánh đúng tầm quan trọng của kiểm thử ADAS trong công nghiệp?",
          options: [
            "Chỉ cần chạy thử xe trên cao tốc thực tế là đủ, không cần SIL hay HIL.",
            "Thị trường kiểm thử ADAS thực tế còn lớn hơn cả thị trường phát triển ADAS.",
            "Kiểm thử ADAS chỉ được thực hiện sau khi bán xe ra thị trường.",
            "Kiểm thử DIL (Driver-in-the-Loop) dùng để thay thế hoàn toàn cảm biến Radar."
          ],
          answer: 1,
          explain: "Bài L02 nhấn mạnh: nếu phát triển một hệ thống mà không kiểm thử được thì đó là vấn đề lớn, và thực tế thị trường kiểm thử ADAS còn lớn hơn cả thị trường phát triển ADAS."
        }
      }
    ]
  },
  {
    id: "s2",
    order: 2,
    code: "Phần 2",
    title: "Hệ thống Hỗ trợ Lái xe Nâng cao (ADAS)",
    enTitle: "Advanced Driver Assistance Systems (ADAS)",
    icon: "🛡️",
    color: "#0f766e",
    summary: "Nền móng tư duy kỹ sư ADAS: hiểu 5 giai đoạn tai nạn để phân biệt An toàn chủ động vs Bị động, làm chủ Sơ đồ khối tổng quát 5 khối dùng chung cho hơn 20 hệ thống, nắm trọn 6 cấp độ tự hành SAE (L0–L5) và thành thạo các quy ước cốt lõi (Ego/Target, gốc tọa độ trục bánh sau, FoV 2D/3D, điểm mù, chuẩn ISO 26262).",
    mindmap: [
      {
        label: "L03–L04: Bản chất ADAS & 5 Giai đoạn tai nạn",
        children: [
          "5 giai đoạn: Bình thường → Nguy hiểm → Không thể tránh → Đang va chạm → Sau va chạm",
          "An toàn chủ động (Giai đoạn 1–2) vs An toàn bị động (Giai đoạn 3–4)",
          "3 nguyên nhân tai nạn: Thiếu tập trung, Không nhận định kịp, Xử lý muộn",
          "3 cách hỗ trợ: Trực quan táp-lô, Âm thanh/LED, Tự động can thiệp (AEB/LKA)"
        ]
      },
      {
        label: "L05: Sơ đồ khối tổng quát 5 khối",
        children: [
          "1. Môi trường → 2. Cảm biến → 3. Nhận thức (Sensor Fusion)",
          "4. Xử lý & Ra quyết định → 5. Chấp hành (Cảnh báo/Phanh/Lái)",
          "Đối chiếu ACC (Radar tầm xa, 1 làn) vs LDW/LDP (Camera, 1–2 làn)"
        ]
      },
      {
        label: "L06: Từ ADAS tới Xe tự lái (SAE L0–L5)",
        children: [
          "L0 Không tự động | L1 Ngang HOẶC Dọc | L2 Ngang VÀ Dọc",
          "L3 Có điều kiện (tự lái kẹt xe) | L4 Mức cao (taxi giới hạn vùng) | L5 Hoàn toàn",
          "Waymo (Lidar 360° Point Cloud) vs Tesla (Camera + Radar)"
        ]
      },
      {
        label: "L07–L08: Thuật ngữ, Tọa độ & FoV",
        children: [
          "Ego vehicle: +X tiến, +Y trái, +Z lên; gốc ở trung điểm trục bánh sau",
          "2D: (X, Y, yaw) = 3 tham số | 3D: (X, Y, Z, roll, pitch, yaw) = 6 tham số",
          "FoV: Cự ly Min–Max + Góc ngang (+ Góc dọc ở 3D)",
          "Blind Spot (BSD), Cảm biến (Radar/Camera/Ultrasonic/Lidar/GNSS-GPS-IMU) & ISO 26262"
        ]
      }
    ],
    lessons: [
      {
        id: "l03",
        lectureNum: 3,
        title: "Mở đầu phần ADAS",
        enTitle: "Intro",
        pdfRef: "03 - Intro.pdf",
        tldr: "Phần 2 chính là điểm xuất phát chuyên môn thực thụ của khóa học: xây dựng bộ khung tham chiếu thống nhất gồm 5 giai đoạn tai nạn, 1 sơ đồ khối tổng quát cho >20 hệ thống ADAS, lộ trình SAE tiến tới xe tự lái và bộ thuật ngữ tọa độ – trường nhìn.",
        mnemonic: {
          title: "4 mảnh ghép mở đầu Phần 2",
          text: "Tai nạn (5 giai đoạn) → Sơ đồ khối (1 chuẩn chung) → Tự hành (SAE L0–L5) → Thuật ngữ (Ego, Target, FoV, Điểm mù)."
        },
        keyPoints: [
          {
            heading: "Một sơ đồ khối duy nhất liên kết hơn 20 hệ thống ADAS",
            bullets: [
              "Mọi hệ thống ADAS trên thị trường tuy khác tên gọi nhưng đều vận hành theo một nguyên lý nền tảng tương đồng.",
              "Điểm khác biệt giữa các hệ thống chỉ nằm ở: loại cảm biến sử dụng, trường nhìn (FoV), thuật toán logic và đối tượng mục tiêu."
            ]
          },
          {
            heading: "4 nội dung trọng tâm của Phần 2",
            bullets: [
              "Các giai đoạn của tai nạn giao thông (căn nguyên lịch sử sinh ra ADAS) và cách ADAS hỗ trợ tài xế qua 3–4 ví dụ nhập môn.",
              "Sơ đồ khối tổng quát tiêu chuẩn làm trục tham chiếu cho toàn bộ khóa học.",
              "Vai trò của ADAS trong việc mở đường cho xe tự lái và hệ thống phân cấp tự hành của tổ chức SAE.",
              "Các thuật ngữ & định nghĩa nền tảng: Ego vehicle, Target vehicle, hệ tọa độ, vị trí lắp cảm biến, FoV, điểm mù, cùng ví dụ phần cứng và phần mềm ADAS."
            ]
          }
        ],
        terms: [
          {
            en: "Ego Vehicle",
            vi: "Xe chủ thể",
            desc: "Chính chiếc xe được trang bị các cảm biến và hệ thống ADAS mà ta đang thiết kế hoặc khảo sát."
          },
          {
            en: "Target Vehicle",
            vi: "Xe mục tiêu",
            desc: "Các phương tiện khác lưu thông xung quanh xe chủ thể mà cảm biến ADAS cần phát hiện và theo dõi."
          },
          {
            en: "SAE (Society of Automotive Engineers)",
            vi: "Hiệp hội Kỹ sư Ô tô",
            desc: "Tổ chức ban hành chuẩn phân loại các cấp độ tự hành từ Cấp độ 0 đến Cấp độ 5."
          }
        ],
        quickCheck: {
          q: "Theo bài L03, vì sao chúng ta cần học một Sơ đồ khối tổng quát duy nhất ngay từ Phần 2?",
          options: [
            "Vì mỗi hệ thống ADAS trên thị trường bắt buộc phải dùng cùng một cảm biến Radar giống hệt nhau.",
            "Vì >20 hệ thống ADAS đều hoạt động theo nguyên lý nền tảng tương đồng, chỉ thay đổi cảm biến, FoV, logic và mục tiêu.",
            "Vì Sơ đồ khối tổng quát giúp bỏ qua hoàn toàn bước kiểm thử xe ngoài thực tế.",
            "Vì chỉ có Sơ đồ khối tổng quát mới dùng được trong phần mềm Python."
          ],
          answer: 1,
          explain: "L03 giải thích rằng hơn 20 hệ thống ADAS đều có thể liên kết về một sơ đồ khối tổng quát duy nhất; chúng chỉ khác nhau ở loại cảm biến, FoV, thuật toán logic và đối tượng mục tiêu."
        }
      },
      {
        id: "l04",
        lectureNum: 4,
        title: "ADAS là gì?",
        enTitle: "What is ADAS",
        pdfRef: "04 - What is ADAS.pdf",
        tldr: "Theo ADAS Handbook, tai nạn gồm 5 giai đoạn: Lái bình thường → Nguy hiểm → Không thể tránh → Đang va chạm → Sau va chạm. An toàn chủ động & ADAS hoạt động ở giai đoạn 1–2 để ngăn tai nạn, còn An toàn bị động (như túi khí) hoạt động ở giai đoạn 3–4 để giảm chấn thương.",
        mnemonic: {
          title: "Thần chú 5 giai đoạn & '3 Không' gây tai nạn",
          text: "5 Giai đoạn: Bình thường (1) → Nguy hiểm (2) [ADAS & Chủ động cứu!] → Hết cứu (3) → Đâm (4) [Bị động/Túi khí đỡ!] → Cấp cứu (5). Còn 3 lỗi tài xế: Không nhìn (lơ đãng) → Không hiểu (mệt mỏi) → Không kịp (phanh muộn)."
        },
        pipeline: {
          input: "1. Tình huống giao thông & 3 lỗi người lái (Thiếu tập trung / Không nhận định nguy hiểm / Xử lý quá muộn)",
          process: "2. Hệ thống ADAS quan sát ở Giai đoạn 1–2 (Cung cấp thông tin trực quan, cảnh báo âm thanh/LED, đánh giá nguy hiểm nhanh hơn người)",
          output: "3. Ngăn tai nạn hoặc Giảm hậu quả (Can thiệp phanh AEB/đánh lái LKA ở Giai đoạn 2; nếu vẫn va chạm ở Giai đoạn 3–4 thì An toàn bị động giảm chấn thương)"
        },
        keyPoints: [
          {
            heading: "5 giai đoạn tai nạn đường bộ (theo ADAS Handbook)",
            bullets: [
              "Giai đoạn 1 — Lái xe bình thường (Normal drive): Xe chạy êm ái, mọi thứ ổn định.",
              "Giai đoạn 2 — Giai đoạn nguy hiểm (Danger phase): Xuất hiện tình huống bất ngờ (VD: người đi bộ băng qua đường không đúng vạch kẻ khi xe đã ở rất gần).",
              "Giai đoạn 3 — Va chạm không thể tránh khỏi (Collision unavoidable): Không có hệ thống an toàn hoặc tài xế không kịp nhận diện.",
              "Giai đoạn 4 — Trong khi va chạm (During collision): Xe va chạm trực tiếp với người/vật cản.",
              "Giai đoạn 5 — Sau va chạm (After collision): Đưa đi bệnh viện, sơ cấp cứu y tế (thường gắn với hỗ trợ sau tai nạn/khẩn cấp)."
            ]
          },
          {
            heading: "An toàn chủ động (Active Safety) vs An toàn bị động (Passive Safety)",
            bullets: [
              "An toàn chủ động & ADAS (Giai đoạn 1 & 2): Liên tục hỗ trợ lái êm ái (ACC, TSR, BSD, hỗ trợ tránh va chạm) và chủ động hành động để NGĂN CHẶN tai nạn xảy ra.",
              "An toàn bị động (một phần Giai đoạn 3 & Giai đoạn 4): Ví dụ kinh điển là Túi khí (Airbag) — không ngăn được va chạm, nhưng kích hoạt để GIẢM THIỂU chấn thương khi va chạm không thể tránh khỏi."
            ]
          },
          {
            heading: "3 nguyên nhân cốt lõi gây tai nạn & 3 cách ADAS hỗ trợ",
            bullets: [
              "3 nguyên nhân: (1) Thiếu tập trung (nghe điện thoại, trò chuyện rời mắt chỉ 1 giây); (2) Không nhận định được nguy hiểm (lái liên tục 4 giờ mệt mỏi, suy giảm phản xạ); (3) Nhận ra nhưng không kịp xử lý (đạp phanh quá muộn).",
              "Cách 1 — Thông tin trực quan (Visual): Hiển thị giới hạn tốc độ (VD: 90 km/h), làn đường, khoảng cách xe trước (ACC), trạng thái đèn giao thông đỏ/xanh/vàng lên cụm đồng hồ táp-lô.",
              "Cách 2 — Cảnh báo âm thanh/LED: Tiếng bíp bíp kết hợp đèn nháy khi tài xế không nhìn đồng hồ táp-lô.",
              "Cách 3 — Trực tiếp can thiệp: Tự động phanh khẩn cấp (AEB) hoặc tự động đánh lái giữ làn (LKA)."
            ]
          },
          {
            heading: "3 ví dụ ADAS tiêu biểu trong đời thực",
            bullets: [
              "ACC (Adaptive Cruise Control): Giữ khoảng cách an toàn theo xe phía trước trên cao tốc bằng cách tự tăng/giảm tốc, giảm mệt mỏi khi đi đường dài.",
              "Cảnh báo mở cửa xe an toàn (Vehicle Exit Alert): Khi đỗ xe và hé cửa, nếu có xe lao tới từ phía sau ở làn song song, đèn đỏ nhỏ trên gương chiếu hậu nhấp nháy cảnh báo dừng mở cửa.",
              "LDW/LDP (Cảnh báo & ngăn chặn chệch làn): Camera trước đọc vạch kẻ đường; nếu xe lấn vạch mà KHÔNG bật đèn xi-nhan (chuyển làn không chủ ý), hệ thống phát cảnh báo và tự đánh lái đưa xe về lại làn."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Giai đoạn", "Tên giai đoạn", "Bản chất tình huống", "Nhóm an toàn & Vai trò chính"],
          rows: [
            ["Giai đoạn 1", "Lái xe bình thường (Normal drive)", "Xe vận hành ổn định, chưa có rủi ro đột ngột", "ADAS & An toàn chủ động: hỗ trợ lái êm ái (ACC, TSR)"],
            ["Giai đoạn 2", "Giai đoạn nguy hiểm (Danger phase)", "Xuất hiện mối nguy bất ngờ (người băng qua đường đột ngột)", "ADAS & An toàn chủ động: cảnh báo sớm & chủ động can thiệp (AEB, LKA, BSD) để TRÁNH va chạm"],
            ["Giai đoạn 3", "Va chạm không thể tránh (Collision unavoidable)", "Đã quá muộn để tránh né bằng phanh hoặc đánh lái", "Chuyển giao sang An toàn bị động chuẩn bị kích hoạt bảo vệ"],
            ["Giai đoạn 4", "Trong khi va chạm (During collision)", "Xe va chạm trực tiếp với chướng ngại vật/người", "An toàn bị động (Túi khí...): GIẢM THIỂU mức độ chấn thương"],
            ["Giai đoạn 5", "Sau va chạm (After collision)", "Hậu quả sau tai nạn đã xảy ra", "Xử lý sau tai nạn (Tertiary/Post-crash): đưa đi bệnh viện, sơ cấp cứu y tế"]
          ]
        },
        prosCons: {
          pros: [
            "Khắc phục cả 3 điểm yếu sinh học của con người: lơ đãng, mệt mỏi mất phản xạ và xử lý chậm.",
            "Chuyển từ tư duy 'chịu trận giảm thương tích' (Bị động) sang 'ngăn ngừa từ trước khi đâm' (Chủ động).",
            "Kết hợp đa kênh cảnh báo (hình ảnh táp-lô + âm thanh bíp + đèn LED gương) và can thiệp vật lý."
          ],
          cons: [
            "Vẫn có giới hạn vật lý: một số tình huống ở Giai đoạn 3 vẫn không thể tránh khỏi hoàn toàn.",
            "Cảnh báo trực quan trên táp-lô sẽ kém hiệu quả nếu tài xế không nhìn đồng hồ (phải bù bằng âm thanh/can thiệp)."
          ]
        },
        terms: [
          {
            en: "Active Safety",
            vi: "An toàn chủ động",
            desc: "Các hệ thống hoạt động ở Giai đoạn 1–2 nhằm hỗ trợ lái an toàn và chủ động ngăn chặn va chạm xảy ra."
          },
          {
            en: "Passive Safety",
            vi: "An toàn bị động",
            desc: "Các hệ thống như túi khí hoạt động ở Giai đoạn 3–4, không ngăn va chạm nhưng giảm thiểu chấn thương cho người."
          },
          {
            en: "ACC (Adaptive Cruise Control)",
            vi: "Kiểm soát hành trình thích ứng",
            desc: "Tự động điều chỉnh tốc độ tăng/giảm để giữ khoảng cách an toàn với xe phía trước."
          },
          {
            en: "AEB (Autonomous Emergency Braking)",
            vi: "Phanh khẩn cấp tự động",
            desc: "Hệ thống chủ động tự đạp phanh trong tình huống khẩn cấp khi người lái không phản ứng kịp."
          },
          {
            en: "LDW / LDP / LKA",
            vi: "Cảnh báo chệch làn / Ngăn chặn chệch làn / Hỗ trợ giữ làn",
            desc: "Dùng Camera trước phát hiện xe lấn vạch không bật xi-nhan để cảnh báo hoặc tự đánh lái về đúng làn."
          },
          {
            en: "Vehicle Exit Alert",
            vi: "Cảnh báo mở cửa xe an toàn",
            desc: "Nhấp nháy đèn đỏ trên gương chiếu hậu khi người ngồi trong hé cửa mà có phương tiện đang lao tới từ phía sau."
          }
        ],
        quickCheck: {
          q: "Theo bài L04, hệ thống LDW/LDP xác định thế nào là một pha 'chuyển làn không chủ ý' (unintentional lane change)?",
          options: [
            "Khi xe tăng tốc vượt quá 90 km/h trên đường cao tốc.",
            "Khi Camera phát hiện xe lấn qua vạch kẻ đường trong lúc người lái KHÔNG bật đèn xi-nhan.",
            "Khi túi khí phát hiện xe bước sang giai đoạn va chạm không thể tránh khỏi.",
            "Khi người lái hé cửa xe lúc đang đỗ ở làn bên phải."
          ],
          answer: 1,
          explain: "Bài L04 giải thích: bình thường muốn chuyển làn tài xế sẽ bật xi-nhan; nếu xe trôi qua vạch làn (do Camera trước phát hiện) mà không bật xi-nhan, hệ thống hiểu là chuyển làn không chủ ý và tự đánh lái + cảnh báo."
        }
      },
      {
        id: "l05",
        lectureNum: 5,
        title: "Sơ đồ khối tổng quát",
        enTitle: "General Block Diagram",
        pdfRef: "05 - General Block Diagram.pdf",
        tldr: "Từ mô hình tự động hóa 3 khối kinh điển (Cảm biến → Xử lý → Chấp hành), ADAS mở rộng thành Sơ đồ khối tổng quát 5 khối: Môi trường → Cảm biến → Nhận thức (Perception & Sensor Fusion) → Xử lý & Ra quyết định → Chấp hành. Mọi hệ thống ADAS đều quy chiếu được về 5 khối này.",
        mnemonic: {
          title: "Mẹo nhớ 5 khối ADAS: 'Môi - Cảm - Nhận - Quyết - Hành'",
          text: "1. MÔI trường (chỉ nhìn vùng liên quan) → 2. CẢM biến (thu dữ liệu thô) → 3. NHẬN thức (lọc & Sensor Fusion thành thông tin sạch) → 4. QUYẾT định (bộ não phần cứng + phần mềm) → 5. Chấp HÀNH (LED/âm thanh/phanh/đánh lái)."
        },
        pipeline: {
          input: "Khối 1: Môi trường (Environment — phạm vi giới hạn tùy ADAS) → Khối 2: Cảm biến (Sensors — Radar, Lidar, Camera...)",
          process: "Khối 3: Nhận thức (Perception — trích xuất thông tin hữu ích, Sensor Fusion) → Khối 4: Xử lý & Ra quyết định (Bộ não ECU chạy logic phần mềm)",
          output: "Khối 5: Chấp hành (Actuation — Cảnh báo LED/âm thanh, Phanh, Đánh lái; tăng tốc ít dùng hơn)"
        },
        keyPoints: [
          {
            heading: "Tại sao cần tách riêng khối Nhận thức (Perception) thành 5 khối?",
            bullets: [
              "Hệ thống tự động hóa thông thường chỉ có 3 khối: Cảm biến → Bộ xử lý → Chấp hành.",
              "Trong ADAS, dữ liệu thô từ cảm biến rất lớn và phức tạp nên cần thêm khối Nhận thức (Perception) để trích xuất thông tin có ích và thực hiện Sensor Fusion (hợp nhất dữ liệu nhiều cảm biến cho chính xác hơn).",
              "Đồng thời, khối Môi trường được tách ở đầu vào vì mỗi chức năng ADAS chỉ quan tâm một phạm vi môi trường nhất định (không quét bừa bãi toàn thế giới)."
            ]
          },
          {
            heading: "Chi tiết chức năng của 5 khối cơ bản",
            bullets: [
              "1. Môi trường (bên ngoài hoặc bên trong xe): Thay đổi theo từng loại ADAS.",
              "2. Cảm biến: Ghi nhận môi trường (1 hoặc nhiều cảm biến như Radar, Lidar, Camera...).",
              "3. Nhận thức (Perception): Phát hiện vật thể, tính khoảng cách/vận tốc hoặc nhận diện làn đường từ dữ liệu cảm biến; có thể dùng Sensor Fusion.",
              "4. Xử lý & Ra quyết định: 'Bộ não' gồm phần cứng + phần mềm logic quyết định: an toàn (im lặng), cảnh báo (hình/âm), hay can thiệp.",
              "5. Chấp hành (Actuation): Nháy LED, phát âm thanh, phanh hoặc đánh lái (phanh và đánh lái phổ biến nhất; tăng tốc ít dùng hơn)."
            ]
          },
          {
            heading: "Áp dụng thực tế: ACC vs LDW/LDP (cùng là SAE Level 1)",
            bullets: [
              "ACC: Môi trường = phía trước trong CÙNG MỘT LÀN → Cảm biến = Radar tầm xa (LRR) → Nhận thức = phát hiện xe trước, tính cự ly & vận tốc tương đối → Quyết định = tăng hay giảm tốc → Chấp hành = phanh hoặc tăng tốc.",
              "LDW/LDP: Môi trường = phía trước RỘNG HƠN (1 đến ít nhất 2 làn) → Cảm biến = Camera trước (+ vị trí, tốc độ xe) → Nhận thức = phát hiện vạch kẻ, xác định làn hiện tại & ranh giới → Quyết định = cảnh báo hay đánh lái lại → Chấp hành = LED nhấp nháy/âm thanh hoặc đánh lái."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Khối trong sơ đồ tổng quát", "Hệ thống ACC (SAE Level 1)", "Hệ thống LDW/LDP (SAE Level 1)"],
          rows: [
            ["1. Môi trường", "Khu vực phía trước trong cùng 1 làn đường (bỏ qua xe làn bên)", "Vùng phía trước rộng hơn (quan sát 1 đến ít nhất 2 làn đường)"],
            ["2. Cảm biến", "Radar tầm xa (Long-Range Radar)", "Camera phía trước (+ cảm biến vị trí & tốc độ xe)"],
            ["3. Nhận thức (Perception)", "Phát hiện xe phía trước, tính khoảng cách & vận tốc tương đối", "Phát hiện vạch kẻ đường, xác định làn hiện tại & ranh giới cấm vượt"],
            ["4. Xử lý & Ra quyết định", "Quyết định tăng tốc hay giảm tốc giữ khoảng cách an toàn", "Quyết định phát cảnh báo hay tự động đánh lái về làn"],
            ["5. Chấp hành (Actuation)", "Phanh lại hoặc tăng tốc phù hợp", "Nháy đèn LED / phát âm thanh / đánh lái xe trở vào làn"]
          ]
        },
        terms: [
          {
            en: "Perception",
            vi: "Khối Nhận thức",
            desc: "Khối chuyên trích xuất thông tin hữu ích (vật thể, khoảng cách, vạch làn) từ dữ liệu thô của cảm biến."
          },
          {
            en: "Processing & Decision Making",
            vi: "Khối Xử lý & Ra quyết định",
            desc: "'Bộ não' phần cứng + phần mềm logic của ADAS, nhận thông tin từ Perception để chọn phương án cảnh báo hay can thiệp."
          },
          {
            en: "Actuation",
            vi: "Khâu Chấp hành",
            desc: "Thực thi lệnh vật lý hoặc HMI: nháy đèn LED, phát âm thanh, phanh, đánh lái hoặc tăng tốc."
          },
          {
            en: "Long-Range Radar (LRR)",
            vi: "Radar tầm xa",
            desc: "Cảm biến chính thường dùng cho hệ thống ACC để quét phương tiện phía trước trên cao tốc."
          }
        ],
        quickCheck: {
          q: "Trong Sơ đồ khối tổng quát 5 khối của ADAS (L05), khối nào đóng vai trò trích xuất thông tin hữu ích từ dữ liệu cảm biến thô và thường gắn với Sensor Fusion?",
          options: [
            "Khối Môi trường (Environment)",
            "Khối Nhận thức (Perception)",
            "Khối Chấp hành (Actuation)",
            "Khối Bị động (Passive Safety)"
          ],
          answer: 1,
          explain: "Bài L05 nhấn mạnh dữ liệu từ cảm biến rất nhiều và thô, nên cần khối Nhận thức (Perception) để trích xuất thông tin hữu ích và thực hiện Sensor Fusion trước khi đưa sang khối Xử lý & Ra quyết định."
        }
      },
      {
        id: "l06",
        lectureNum: 6,
        title: "Vai trò của ADAS tới xe tự lái",
        enTitle: "Role of ADAS towards Autonomous Driving",
        pdfRef: "06 - Role of ADAS towards Autonomous Driving.pdf",
        tldr: "ADAS là bước tự động hóa đầu tiên (giải từng bài toán hẹp như ACC, LKA), từ đó leo thang qua 6 cấp độ SAE (L0–L5) tới xe tự lái hoàn toàn. Điểm chốt dễ thi/phỏng vấn: L1 là Ngang HOẶC Dọc, còn L2 là Ngang VÀ Dọc; Waymo theo hướng Lidar 360° Point Cloud còn Tesla theo hướng Camera + Radar.",
        mnemonic: {
          title: "Mẹo phân biệt SAE L0–L5: 'Không - HOẶC - VÀ - Kẹt - Vùng - Mọi nơi'",
          text: "L0: Không gì cả | L1: Ngang HOẶC Dọc | L2: Ngang VÀ Dọc | L3: Tự lái có điều kiện (như Kẹt xe) | L4: Tự lái Mức cao nhưng GIỚI HẠN VÙNG (Waymo taxi) | L5: Hoàn toàn MỌI NƠI (chưa có trên thị trường)."
        },
        pipeline: {
          input: "ADAS bài toán hẹp (SAE L1: LKA hoặc ACC; L2: Ngang + Dọc đồng thời)",
          process: "Nâng dần tự động hóa & độ phức tạp (L3: Tự lái tình huống kẹt xe → L4: Taxi tự hành cục bộ như Waymo)",
          output: "Mục tiêu tối thượng SAE L5: Xe tự lái hoàn toàn mọi nơi, có thể không cần vô-lăng hay bàn đạp"
        },
        keyPoints: [
          {
            heading: "Từ ADAS đến Autonomous Driving (Self-driving vehicles)",
            bullets: [
              "Xe tự lái (Self-driving / Autonomous Driving) là chiếc xe đưa bạn từ A đến B hoàn toàn tự động, thậm chí không cần vô-lăng hay bàn đạp phanh/côn.",
              "ADAS là bước khởi đầu của tự động hóa trên ô tô: ban đầu chỉ tự động hóa từng bài toán hẹp (ACC trên cao tốc, LKA giữ làn), sau đó tăng dần cấp độ tự hành đi kèm tăng thách thức kỹ thuật."
            ]
          },
          {
            heading: "Từ khóa vàng phân biệt cấp độ SAE (Society of Automotive Engineers)",
            bullets: [
              "Level 0 (Không tự động hóa): Không tự điều khiển, chỉ có các hệ thống cảnh báo hỗ trợ.",
              "Level 1 (ADAS Cấp 1): Chỉ điều khiển phương ngang (LKA) HOẶC phương dọc (ACC) — KHÔNG đồng thời.",
              "Level 2 (Tự động hóa một phần - Partial): Điều khiển ĐỒNG THỜI cả phương ngang (vuông góc sang hai bên) VÀ phương dọc (theo hướng xe chạy).",
              "Level 3 (Tự động hóa có điều kiện - Conditional): Xe tự vận hành trong tình huống cụ thể (VD: tự lái khi kẹt xe, nhận diện xe quanh, tiến lên, chuyển làn); vẫn đang phát triển.",
              "Level 4 (Tự động hóa mức cao - High): Taxi không người lái hoạt động cục bộ (Google, Waymo), tài xế không cần can thiệp nhưng BỊ GIỚI HẠN KHU VỰC ĐỊA LÝ (đôi khi có người giám sát phòng bất ngờ).",
              "Level 5 (Tự động hóa hoàn toàn - Full): Chạy mọi nơi không cần lái, hiện vẫn chưa có trên thị trường."
            ]
          },
          {
            heading: "Hai trường phái công nghệ: Waymo vs Tesla",
            bullets: [
              "Waymo: Gắn Lidar quét 360° trên nóc xe, thu hàng loạt tia phản xạ tạo Đám mây điểm (Point Cloud) độ chính xác rất cao để định vị & lập bản đồ động thời gian thực (đèn giao thông, xe, người đi bộ), kết hợp nhiều cảm biến khác.",
              "Tesla (Elon Musk): Định hướng đạt xe tự lái chỉ bằng nhiều Camera + Radar, không mặn mà với Lidar. Camera chạy thuật toán phát hiện/phân loại đối tượng, phân đoạn ngữ nghĩa (semantic segmentation), theo dõi xe/người đi bộ, nhận diện làn, TSR, đèn giao thông; nhưng ban đêm & thời tiết rất xấu cần Radar bù đắp. Xe Tesla minh họa tự chạy không chạm vô-lăng nhưng vẫn CHƯA phải Level 5."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Cấp độ SAE", "Tên cấp độ", "Khả năng điều khiển & Giới hạn", "Ví dụ / Trạng thái trong bài"],
          rows: [
            ["Level 0", "Không tự động hóa (No Automation)", "Không tự điều khiển xe; chỉ cảnh báo hỗ trợ", "Các hệ thống cảnh báo thuần túy"],
            ["Level 1", "Hỗ trợ lái (ADAS Level 1)", "Điều khiển phương ngang HOẶC phương dọc (chỉ 1 trong 2)", "LKA (ngang) HOẶC ACC (dọc)"],
            ["Level 2", "Tự động hóa một phần (Partial)", "Điều khiển ĐỒNG THỜI phương ngang VÀ phương dọc", "Kết hợp giữ làn + ACC cùng lúc"],
            ["Level 3", "Tự động hóa có điều kiện (Conditional)", "Tự lái hoàn toàn trong 1 tình huống cụ thể; người ngồi yên", "Tự lái khi kẹt xe (đang phát triển)"],
            ["Level 4", "Tự động hóa mức cao (High)", "Tự hành không cần tài xế nhưng GIỚI HẠN KHU VỰC địa lý", "Taxi không người lái Google / Waymo"],
            ["Level 5", "Tự động hóa hoàn toàn (Full)", "Tự lái mọi nơi, mọi điều kiện, không cần người lái", "Chưa có mặt trên thị trường"]
          ]
        },
        prosCons: {
          pros: [
            "Hướng Waymo (Lidar 360°): Tạo Point Cloud 3D độ chính xác rất cao, định vị & lập bản đồ động thời gian thực mạnh mẽ.",
            "Hướng Tesla (Camera + Radar): Camera kết hợp Semantic Segmentation & DL nhận diện làn, biển báo TSR, màu đèn giao thông cực giàu ngữ nghĩa, thêm Radar hỗ trợ đêm/thời tiết xấu."
          ],
          cons: [
            "Hướng chỉ dùng Camera: Suy giảm mạnh vào ban đêm hoặc thời tiết rất xấu (đó là lý do cần Radar).",
            "Thị trường hiện tại: Dù có xe tự đánh lái/tự chạy như Tesla hay taxi cục bộ Waymo, cả hai vẫn chưa đạt tới SAE Level 5 đại trà mọi nơi."
          ]
        },
        terms: [
          {
            en: "Lateral vs Longitudinal Control",
            vi: "Điều khiển phương ngang vs phương dọc",
            desc: "Phương ngang là đánh lái sang hai bên vuông góc thân xe; phương dọc là tăng tốc/phanh theo hướng xe chạy."
          },
          {
            en: "Point Cloud",
            vi: "Đám mây điểm",
            desc: "Tập hợp hàng loạt điểm phản xạ 3D thu từ Lidar (như trên xe Waymo) dùng để định vị và dựng bản đồ môi trường động."
          },
          {
            en: "Semantic Segmentation",
            vi: "Phân đoạn ngữ nghĩa",
            desc: "Thuật toán thị giác trên Camera phân loại từng vùng/điểm ảnh thuộc về xe cộ, người đi bộ, làn đường hay đèn tín hiệu."
          },
          {
            en: "TSR (Traffic Sign Recognition)",
            vi: "Nhận diện và phân loại biển báo giao thông",
            desc: "Chức năng ADAS dùng Camera nhận biết các biển báo (như giới hạn tốc độ) trên đường."
          }
        ],
        quickCheck: {
          q: "Theo chuẩn SAE được giảng trong L06, điểm khác biệt cốt lõi giữa Cấp độ 1 (Level 1) và Cấp độ 2 (Level 2) là gì?",
          options: [
            "Level 1 dùng Camera còn Level 2 bắt buộc dùng Lidar 360°.",
            "Level 1 chỉ điều khiển phương ngang HOẶC phương dọc, còn Level 2 điều khiển đồng thời cả phương ngang VÀ phương dọc.",
            "Level 1 chạy được khi kẹt xe, còn Level 2 là taxi không người lái giới hạn vùng.",
            "Level 1 không có cảm biến, còn Level 2 có cảm biến."
          ],
          answer: 1,
          explain: "Bài L06 nhấn mạnh hai từ khóa vàng là HOẶC (OR) và VÀ (AND): Level 1 chỉ điều khiển phương ngang HOẶC dọc, còn Level 2 làm được đồng thời cả phương ngang VÀ phương dọc."
        }
      },
      {
        id: "l07",
        lectureNum: 7,
        title: "Một số thuật ngữ và định nghĩa",
        enTitle: "Some Terms and Definitions",
        pdfRef: "07 - Some Terms and Definitions.pdf",
        tldr: "Bộ quy ước sống còn của kỹ sư ADAS: gốc tọa độ Ego nằm ở trung điểm trục bánh sau (+X tiến, +Y trái, +Z lên; 2D dùng 3 tham số, 3D dùng 6 tham số); mọi cảm biến có hệ tọa độ riêng phải quy đổi về Ego để Sensor Fusion; FoV gồm cự ly + góc ngang (+ góc dọc ở 3D); điểm mù cần BSD; phần cứng ADAS bắt buộc tuân thủ an toàn chức năng ISO 26262.",
        mnemonic: {
          title: "Bí kíp trục Ego & Tránh bẫy phỏng vấn L07",
          text: "Bàn tay Ego: Tiến +X, Trái +Y, Lên +Z | Gốc ở TRUNG ĐIỂM TRỤC BÁNH SAU (không phải tâm xe!) | 2D = 3 số (X,Y,yaw), 3D = 6 số (+Z,roll,pitch) | Phỏng vấn hay hỏi: Chuẩn an toàn chức năng ISO 26262!"
        },
        pipeline: {
          input: "Dữ liệu đo tại hệ tọa độ riêng từng cảm biến (Sensor Coordinates — tịnh tiến ở đầu xe hoặc vừa tịnh tiến vừa xoay yaw ở góc xe)",
          process: "Quy đổi toàn bộ về hệ quy chiếu chung của xe chủ thể (Ego Coordinate System — gốc tại trung điểm trục bánh sau)",
          output: "Hợp nhất dữ liệu đa cảm biến (Sensor Fusion) đồng bộ để phát hiện Target Vehicles & vùng Blind Spot chính xác"
        },
        keyPoints: [
          {
            heading: "Ego Vehicle, Ego Coordinate System & Target Vehicle",
            bullets: [
              "Ego vehicle là chiếc xe lắp hệ thống ADAS của ta; Target vehicles là mọi phương tiện khác xung quanh.",
              "Quy ước trục Ego: +X hướng về phía trước (longitudinal), -X phía sau; +Y hướng sang trái (lateral), -Y sang phải; +Z hướng lên trên.",
              "LƯU Ý HAY NHẦM: Gốc tọa độ Ego nằm tại TRUNG ĐIỂM TRỤC BÁNH SAU, không phải tâm hình học xe! (Còn Target vehicle thì tùy công ty lấy tâm xe, trục sau hoặc chính giữa đầu xe).",
              "Không gian 2D cần 3 tham số: (X, Y, yaw — góc xoay quanh trục Z). Không gian 3D cần 6 tham số: (X, Y, Z, roll, pitch, yaw).",
              "Lý do cần hệ Ego: mỗi cảm biến lắp một chỗ khác nhau; muốn hợp nhất (fuse) dữ liệu bắt buộc phải quy đổi hết về cùng hệ tọa độ tham chiếu chung này."
            ]
          },
          {
            heading: "Vị trí lắp đặt, Trường nhìn (FoV) & Hệ tọa độ cảm biến",
            bullets: [
              "Vị trí lắp tiêu biểu: Chính giữa đầu/đuôi xe, 4 góc (trước trái/phải, sau trái/phải), hông trái/phải, nóc xe (rooftop — hay đặt Lidar) và chính giữa kính chắn gió (hay đặt Camera).",
              "Field of View (FoV): Vùng không gian cảm biến thấy được (áp dụng chung cho Radar, Lidar, Camera, Ultrasonic). Ví dụ xe A ngoài FoV không thấy, xe B trong FoV thấy trọn, xe C nửa trong nửa ngoài chỉ thấy một nửa.",
              "Thông số FoV 2D: (1) Cự ly Min–Max (VD LRR: 0–250 m, thực tế có vài cm sát cảm biến không đo ngay được) & (2) Góc mở ngang Min–Max (VD: -5° đến +5° = 10°). FoV 3D thêm thông số thứ 3 là Góc mở dọc (Vertical angle, VD: -10° đến +10° = 20°).",
              "Hệ tọa độ cảm biến: Trường hợp 1 (gắn chính giữa đầu xe) trục X' thẳng hàng X nhưng gốc tịnh tiến về vị trí cảm biến; Trường hợp 2 (gắn ở góc xe) vừa tịnh tiến gốc vừa xoay lệch một góc yaw theo góc lắp đặt."
            ]
          },
          {
            heading: "Điểm mù (Blind Spot), Các cảm biến chính & Phần cứng ISO 26262",
            bullets: [
              "Điểm mù (Blind Spot): Vùng phía sau/bên hông không nhìn thấy qua hai gương chiếu hậu; nếu chuyển làn không quay đầu kiểm tra rất dễ va chạm → cần hệ thống Phát hiện điểm mù (BSD).",
              "5 nhóm cảm biến dùng chung cho cả ADAS và xe tự lái: Radar (tầm xa, tầm trung, tầm ngắn — VD hình ảnh hãng Aptiv), Camera (Mono đơn, Stereo kép), Ultrasonic (siêu âm), Lidar (Solid-State thể rắn, Rotary quay cơ học — VD Velodyne), Định vị (GPS, GNSS, IMU).",
              "Phần cứng ADAS (ECU/Platforms): AVL, bộ điều khiển L3 do Audi thiết kế & Aptiv (trước là Delphi) sản xuất dùng chip NVIDIA, Altera, Infineon Aurix và Mobileye EyeQ 3; nền tảng mở rộng Veoneer tuân thủ tiêu chuẩn an toàn chức năng ISO 26262 (rất hay bị hỏi khi phỏng vấn vào ngành ô tô)."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Khái niệm / Hạng mục", "Dạng 2D / Trường hợp cơ bản", "Dạng 3D / Trường hợp mở rộng", "Ghi chú thực tế / Bẫy hay gặp"],
          rows: [
            ["Hệ tọa độ Ego", "3 tham số: X, Y, yaw", "6 tham số: X, Y, Z, roll, pitch, yaw", "Gốc đặt tại trung điểm trục bánh sau (+X tiến, +Y trái)"],
            ["Trường nhìn (FoV)", "2 thông số: Cự ly Min–Max & Góc mở ngang", "3 thông số: thêm Góc mở dọc (Vertical angle)", "VD LRR: cự ly tới 250 m, góc ngang ±5° (10°)"],
            ["Hệ tọa độ cảm biến", "TH1 (chính giữa đầu xe): tịnh tiến gốc, X' trùng đường X", "TH2 (góc xe): tịnh tiến gốc + xoay góc yaw lắp đặt", "Phải quy đổi về Ego mới Sensor Fusion được"],
            ["Các biến thể cảm biến", "Camera (Mono/Stereo); Lidar (Solid-State/Rotary)", "Radar (Tầm xa/trung/ngắn); Ultrasonic; GPS/GNSS/IMU", "Dùng chung cho cả ADAS và xe tự lái (AV)"]
          ]
        },
        terms: [
          {
            en: "Ego Coordinate System",
            vi: "Hệ tọa độ xe chủ thể",
            desc: "Hệ tham chiếu chung đặt gốc tại trung điểm trục bánh sau (+X phía trước, +Y bên trái, +Z hướng lên) để hợp nhất dữ liệu cảm biến."
          },
          {
            en: "Blind Spot & BSD",
            vi: "Điểm mù & Phát hiện điểm mù",
            desc: "Vùng gương chiếu hậu không quan sát được ở hông/sau xe; được bao quát bằng cảm biến chuyên dụng của hệ thống BSD."
          },
          {
            en: "Lidar (Solid-State vs Rotary)",
            vi: "Lidar thể rắn vs Lidar quay cơ học",
            desc: "Hai loại cảm biến Lidar phổ biến (VD hãng Velodyne làm loại Rotary có đầu quay trên nóc xe)."
          },
          {
            en: "GNSS / GPS / IMU",
            vi: "Hệ thống định vị vệ tinh & Đo lường quán tính",
            desc: "Bộ ba công nghệ kết hợp để xác định vị trí và trạng thái chuyển động của xe."
          },
          {
            en: "ISO 26262",
            vi: "Tiêu chuẩn An toàn Chức năng Ô tô",
            desc: "Tiêu chuẩn bắt buộc mọi công ty phát triển hệ thống điện/điện tử ô tô và ADAS phải tuân thủ; câu hỏi phỏng vấn rất phổ biến."
          }
        ],
        quickCheck: {
          q: "Theo quy ước hệ tọa độ xe chủ thể (Ego coordinate system) trong bài L07, gốc tọa độ nằm ở đâu và hệ 3D cần bao nhiêu tham số?",
          options: [
            "Nằm tại tâm hình học của xe; hệ 3D cần 3 tham số (X, Y, Z).",
            "Nằm tại chính giữa đầu xe nơi gắn Radar; hệ 3D cần 4 tham số.",
            "Nằm tại trung điểm của trục bánh sau; hệ 3D cần 6 tham số (X, Y, Z, roll, pitch, yaw).",
            "Nằm tại gương chiếu hậu bên trái; hệ 3D cần 2 tham số."
          ],
          answer: 2,
          explain: "L07 nhấn mạnh lỗi sinh viên mới vào ngành hay mắc: gốc tọa độ Ego nằm ở trung điểm trục bánh sau (không phải tâm xe), và hệ 3D cần 6 tham số gồm X, Y, Z cùng 3 góc xoay roll, pitch, yaw."
        }
      },
      {
        id: "l08",
        lectureNum: 8,
        title: "Tổng kết Phần 2",
        enTitle: "Outro",
        pdfRef: "08 - Outro.pdf",
        tldr: "Chốt hạ Phần 2 với bức tranh liền mạch: từ 5 giai đoạn tai nạn & cách ADAS hỗ trợ (L04) → Sơ đồ khối tổng quát 5 khối với ACC & LDW/LDP (L05) → Hành trình SAE L0–L5 qua Waymo & Tesla (L06) → Bộ thuật ngữ Ego/Target, FoV, điểm mù & cảm biến/phần cứng (L07), mở đường sang Phần 3 chi tiết từng loại cảm biến.",
        mnemonic: {
          title: "Checklist 4 bài cốt lõi Phần 2 trước khi sang Cảm biến",
          text: "1. Vì sao có ADAS? (5 giai đoạn tai nạn) → 2. ADAS chạy thế nào? (5 khối tổng quát) → 3. ADAS đi tới đâu? (SAE L0–L5, Waymo/Tesla) → 4. Nói chung ngôn ngữ gì? (Ego gốc trục sau, FoV, Điểm mù, ISO 26262)."
        },
        keyPoints: [
          {
            heading: "Ôn lại 4 trụ cột đã hoàn thành trong Phần 2",
            bullets: [
              "5 giai đoạn tai nạn giao thông, an toàn chủ động/bị động và 3 hình thức hỗ trợ (hình ảnh, âm thanh cảnh báo, phanh/đánh lái tự động) kèm 3 ví dụ thực tế.",
              "Sơ đồ khối tổng quát 5 khối và cách đối chiếu hai hệ thống điển hình: LDW/LDP (Camera) và ACC (Radar tầm xa).",
              "Lý do ADAS sống còn với công nghệ xe tự lái, bảng phân cấp tự hành SAE L0–L5 cùng case study thực tế từ Waymo và Tesla.",
              "Các thuật ngữ cốt lõi (Ego/Target, tọa độ, FoV, điểm mù), nhận diện các loại cảm biến ADAS và một số nền tảng phần cứng, phần mềm tiêu biểu."
            ]
          },
          {
            heading: "Bước tiếp theo ở Phần 3: Giải phẫu từng cảm biến",
            bullets: [
              "Nếu Phần 2 mới dừng ở hình ảnh minh họa tổng quan các cảm biến, thì Phần 3 sẽ đi sâu nguyên lý hoạt động chi tiết của từng loại (Radar, Camera, Lidar, Ultrasonic, GNSS/GPS/IMU).",
              "Tìm hiểu kỹ cách tính/hiểu trường nhìn (FoV) và cách bố trí các cảm biến khác nhau trên xe, cùng các công ty phần cứng/phần mềm tiêu biểu."
            ]
          }
        ],
        terms: [
          {
            en: "Active Safety vs ADAS",
            vi: "An toàn chủ động & Hệ thống hỗ trợ lái",
            desc: "Nhóm tính năng hỗ trợ người lái và chủ động can thiệp ở giai đoạn bình thường và nguy hiểm để tránh va chạm."
          },
          {
            en: "General Block Diagram",
            vi: "Sơ đồ khối tổng quát",
            desc: "Khung 5 khối (Môi trường → Cảm biến → Nhận thức → Xử lý/Quyết định → Chấp hành) dùng làm chuẩn đối chiếu xuyên suốt khóa học."
          }
        ],
        quickCheck: {
          q: "Theo bài tổng kết L08, ngay sau khi khép lại Phần 2, Phần 3 tiếp theo của khóa học sẽ tập trung chuyên sâu vào nội dung nào?",
          options: [
            "Lập trình 7 bài tập Python về Thị giác máy tính từ con số 0.",
            "Nguyên lý chi tiết của từng loại cảm biến ADAS, trường nhìn (FoV) và cách bố trí cảm biến trên xe.",
            "Quy trình cấp bằng lái xe tự động cấp độ 5 trên toàn cầu.",
            "Chỉ học về túi khí và thiết kế khung gầm an toàn bị động."
          ],
          answer: 1,
          explain: "Bài L08 nêu rõ sang Phần 3 sẽ bắt đầu tìm hiểu chi tiết tất cả các loại cảm biến (mới chỉ xem hình minh họa ở L07), cùng trường nhìn FoV và cách bố trí cảm biến trên xe."
        }
      }
    ]
  }
);
