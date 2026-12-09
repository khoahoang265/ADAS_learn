window.ADAS_DATA.sections.push({
  id: "s5",
  order: 5,
  code: "Phần 5",
  title: "Hệ thống ADAS & An toàn (Phần I)",
  enTitle: "ADAS and Safety Systems - I",
  icon: "🛡️",
  color: "#10b981",
  summary:
    "Phần 5 đi sâu vào 12 hệ thống ADAS và hệ thống an toàn cốt lõi trên ô tô (Bài 21–34): từ kiểm soát hành trình thích ứng (ACC), cảnh báo cắt ngang trước/sau (FCTA, RCTA), cảnh báo mở cửa (Vehicle Exit Alert), cảnh báo va chạm phía trước (FCW), hỗ trợ rẽ (Turn Assist), phát hiện điểm mù (BSD), hỗ trợ đỗ xe (Parking Assist), điều khiển đèn pha thông minh (IHC), hỗ trợ đánh lái né tránh (Evasive Steering Support), cho tới hai hệ thống an toàn thụ động quan trọng là Bảo vệ người ngồi trên xe (Occupant Protection) và Bảo vệ người đi bộ (Pedestrian Protection).",
  mindmap: [
    {
      label: "1. Kiểm soát & An toàn Phía trước",
      children: [
        "ACC: giữ tốc độ + khoảng cách (LRR, Stop & Go)",
        "FCW: cảnh báo va chạm phía trước (LRR / Camera)",
        "Evasive Steering: trợ lực đánh lái né khi AEB không kịp",
        "IHC: Camera + AI điều tiết chùm sáng đèn pha thích ứng"
      ]
    },
    {
      label: "2. Điểm mù, Giao lộ & Chuyển hướng",
      children: [
        "RCTA: Radar góc sau quét xe cắt ngang khi lùi (số R)",
        "FCTA: Radar góc trước quét xe cắt ngang tại giao lộ",
        "Vehicle Exit Alert: cảnh báo mở cửa khi xe đã dừng",
        "Turn Assist: hỗ trợ rẽ trái/phải theo chiều giao thông",
        "BSD: Radar góc / Ultrasonic giám sát điểm mù + AES"
      ]
    },
    {
      label: "3. Hỗ trợ Đỗ xe (Parking Assist)",
      children: [
        "12 cảm biến Ultrasonic (6 trước + 6 sau) tìm khoảng trống",
        "Bán tự động: xe tự đánh lái, người lái đạp ga/phanh",
        "Tự động hoàn toàn: xe kiểm soát lái + ga + phanh"
      ]
    },
    {
      label: "4. An toàn Thụ động (Không phải ADAS)",
      children: [
        "Occupant Protection: căng đai, túi khí, đóng kính, khóa phanh",
        "Pedestrian Protection: cảm biến áp suất/gia tốc nâng ca-pô & túi khí kính lái"
      ]
    }
  ],
  lessons: [
    {
      id: "l21",
      lectureNum: 21,
      title: "Giới thiệu Phần 5: Hệ thống ADAS & An toàn (Phần I)",
      enTitle: "Intro - ADAS and Safety Systems - I",
      pdfRef: "21 - Intro.pdf",
      tldr: "Bài mở đầu giới thiệu lộ trình Phần 5 gồm 12 hệ thống ADAS và hệ thống an toàn riêng lẻ (từ ACC đến Evasive Steering Support); gộp cả Phần 5 và Phần 6 sẽ bao phủ hơn 20 hệ thống.",
      mnemonic: {
        title: "Bản đồ 12 hệ thống Phần 5 (4 nhóm)",
        text: "Phía trước (ACC, FCW, IHC, Evasive Steering) — Điểm mù & Giao lộ (RCTA, VEA, FCTA, Turn Assist, BSD) — Đỗ xe (Parking Assist) — Thụ động (Occupant, Pedestrian)."
      },
      keyPoints: [
        {
          heading: "Mục tiêu của Phần 5 & Phần 6",
          bullets: [
            "Cung cấp kiến thức chi tiết về từng hệ thống ADAS và hệ thống an toàn riêng lẻ trên ô tô hiện đại.",
            "Gộp cả Phần 5 và Phần 6, khóa học trình bày hơn 20 hệ thống ADAS (bao gồm cả các hệ thống an toàn thụ động)."
          ]
        },
        {
          heading: "Danh sách 12 hệ thống học trong Phần 5",
          bullets: [
            "Nhóm hỗ trợ phía trước & chiếu sáng: Kiểm soát hành trình thích ứng (ACC), Cảnh báo va chạm phía trước (FCW), Điều khiển đèn pha thông minh (IHC), Hỗ trợ đánh lái né tránh (Evasive Steering Support).",
            "Nhóm giao lộ, rẽ & điểm mù: Cảnh báo phương tiện cắt ngang phía sau (RCTA), Cảnh báo mở cửa xe (Vehicle Exit Alert), Cảnh báo phương tiện cắt ngang phía trước (FCTA / Forward Cross Traffic Alert), Hỗ trợ rẽ (Turn Assist), Phát hiện điểm mù (BSD).",
            "Nhóm đỗ xe & an toàn thụ động: Hỗ trợ đỗ xe (Parking Assist), Hệ thống bảo vệ hành khách (Occupant Protection System), Hệ thống bảo vệ người đi bộ (Pedestrian Protection System)."
          ]
        }
      ],
      terms: [
        {
          en: "ADAS (Advanced Driver Assistance Systems)",
          vi: "Hệ thống hỗ trợ lái xe nâng cao",
          desc: "Các hệ thống chủ động dùng cảm biến hỗ trợ người lái quan sát, cảnh báo hoặc can thiệp điều khiển để tránh va chạm."
        },
        {
          en: "Safety Systems",
          vi: "Hệ thống an toàn",
          desc: "Bao gồm cả an toàn chủ động và an toàn thụ động (như bảo vệ hành khách, bảo vệ người đi bộ) nhằm giảm thiểu chấn thương."
        }
      ],
      quickCheck: {
        q: "Tổng cộng Phần 5 và Phần 6 của khóa học trình bày khoảng bao nhiêu hệ thống ADAS và hệ thống an toàn?",
        options: [
          "Đúng 10 hệ thống",
          "Hơn 20 hệ thống",
          "Chỉ 12 hệ thống cho cả khóa học",
          "Khoảng 5 hệ thống cơ bản"
        ],
        answer: 1,
        explain: "Riêng Phần 5 giới thiệu 12 hệ thống; gộp cả Phần 5 và Phần 6, khóa học trình bày hơn 20 hệ thống ADAS và hệ thống an toàn."
      }
    },
    {
      id: "l22",
      lectureNum: 22,
      title: "Kiểm soát hành trình thích ứng (ACC)",
      enTitle: "Adaptive Cruise Control (ACC)",
      pdfRef: "22 - Adaptive Cruise Control (ACC).pdf",
      tldr: "ACC được xem là 'ông tổ' của ADAS: dùng Radar tầm xa (LRR) phía trước để vừa giữ tốc độ cài đặt vừa tự điều chỉnh ga/phanh giữ khoảng cách an toàn (headway) với xe trước; bản mở rộng Stop and Go hỗ trợ xuống tới 0 km/h khi ùn tắc.",
      mnemonic: {
        title: "3 thế hệ Cruise Control: Giữ Tốc → Giữ Khoảng cách → Dừng & Đi",
        text: "Normal CC chỉ giữ tốc độ; ACC giữ cả tốc độ lẫn khoảng cách bằng LRR (200–250 m, ±4°); ACC Stop & Go chạy tới 0 km/h và tự đi lại trong 2–3 giây."
      },
      pipeline: {
        input: "Radar tầm xa (Long-Range Radar - LRR) gắn chính giữa đầu xe (tầm 200–250 m, góc ±4°/tổng 8°); một số xe (như xe tải MAN) kết hợp thêm Camera sau kính chắn gió.",
        process: "Phát hiện mục tiêu cùng làn (~3–4 m rộng), tính khoảng cách (range), tốc độ tương đối và hướng di chuyển; so sánh với tốc độ cài đặt và mức khoảng cách bám đuôi (headway) người lái chọn.",
        output: "Điều khiển hệ truyền động (tăng tốc) và phanh điện tử (giảm tốc/dừng hẳn ở bản Stop & Go), kèm đèn báo/biểu tượng trên màn hình thông tin."
      },
      keyPoints: [
        {
          heading: "Tiến hóa từ Cruise Control → ACC → ACC Stop and Go",
          bullets: [
            "Normal Cruise Control (hệ thống ADAS đầu tiên): chỉ giữ tốc độ cài đặt (ví dụ 100 km/h) giúp tài xế nhấc chân khỏi bàn đạp ga trên cao tốc, nhưng không phản ứng khi xe trước chậm lại.",
            "Adaptive Cruise Control (ACC): xét cả tốc độ cài đặt lẫn khoảng cách an toàn (headway) với xe phía trước; tự động giảm tốc khi xe trước chậm lại và tăng tốc tối đa về tốc độ cài đặt khi đường thoáng, nhưng thường ngắt khi tốc độ xuống dưới ~10 km/h.",
            "ACC Stop and Go: hoạt động cả ở tốc độ cao lẫn tốc độ thấp tới 0 km/h trong giao thông ùn tắc. Nếu dòng xe chạy lại trong thời gian ngắn (ví dụ 3 giây ở nhiều hãng/Ford hoặc 2 giây trên xe tải MAN), xe tự khởi hành (Auto Go); dừng lâu hơn cần nhấn nút RESUME hoặc đạp nhẹ ga."
          ]
        },
        {
          heading: "Cảm biến Radar tầm xa & Nghiên cứu điển hình OEM",
          bullets: [
            "LRR (Bosch, Continental) có mặt trước là vỏ bọc ăng-ten Radar (RADOME), vỏ kim loại phía sau và giắc kết nối mạng CAN, FlexRay, nguồn điện.",
            "Nghiên cứu Continental gồm 4 tính năng: ACC Stop and Go, phản ứng với vật thể đứng yên từ trước (a priori static object), Auto Go, và tín hiệu hỗ trợ tốc độ từ bên ngoài (external speed assist input).",
            "Minh họa thực tế: Ford cho phép chọn 4 mức khoảng cách trên vô-lăng (1–4 vạch), chuyển đổi Adaptive/Normal trên màn hình Driver Assist, hủy bằng đạp phanh hoặc nhấn CANCEL và khôi phục bằng RESUME."
          ]
        }
      ],
      comparisonTable: {
        headers: ["Biến thể", "Dải tốc độ hỗ trợ", "Giữ khoảng cách xe trước", "Tình huống ùn tắc (0 km/h)"],
        rows: [
          ["Normal Cruise Control", "Tốc độ cao (cao tốc)", "Không (chỉ giữ tốc độ cài đặt)", "Không hỗ trợ, tài xế tự phanh"],
          ["ACC tiêu chuẩn", "Tốc độ cao (ngắt dưới ~10 km/h)", "Có (tự tăng/giảm tốc theo headway)", "Tự ngắt, cảnh báo người lái phanh"],
          ["ACC Stop and Go", "Từ tốc độ cao xuống tới 0 km/h", "Có (duy trì headway tới khi dừng)", "Phanh dừng hẳn, tự đi lại trong ~2–3 giây"]
        ]
      },
      prosCons: {
        pros: [
          "Giảm mệt mỏi, căng thẳng khi lái đường dài trên cao tốc và khi gặp ùn tắc (với bản Stop & Go).",
          "Radar tầm xa gắn đầu xe có thể dùng chung cho nhiều hệ thống ADAS khác như FCW."
        ],
        cons: [
          "ACC thông thường không hoạt động ở tốc độ rất thấp (<10 km/h) nếu không có tính năng Stop and Go.",
          "Người lái vẫn phải luôn tập trung quan sát, sẵn sàng đạp phanh hoặc nhấn RESUME khi dừng quá ngưỡng 2–3 giây."
        ]
      },
      terms: [
        {
          en: "Long-Range Radar (LRR)",
          vi: "Radar tầm xa",
          desc: "Cảm biến chính của ACC gắn giữa đầu xe, tầm quét 200–250 m và góc ngang hẹp khoảng ±4°."
        },
        {
          en: "Headway",
          vi: "Khoảng cách bám đuôi an toàn",
          desc: "Khoảng cách hoặc khoảng thời gian an toàn do người lái chọn giữa xe ego và xe phía trước."
        },
        {
          en: "RADOME",
          vi: "Vỏ bọc ăng-ten Radar",
          desc: "Mặt trước của cụm cảm biến Radar cho phép sóng Radar xuyên qua đồng thời bảo vệ phần cứng bên trong."
        },
        {
          en: "Auto Go / Stop and Go",
          vi: "Tự động khởi hành / Dừng và Đi",
          desc: "Mở rộng của ACC cho phép xe phanh dừng hẳn 0 km/h và tự chạy lại nếu xe trước di chuyển trong 2–3 giây."
        }
      ],
      quickCheck: {
        q: "Trong hệ thống ACC Stop and Go, điều gì xảy ra nếu xe đã dừng hẳn trong dòng ùn tắc quá thời gian quy định (ví dụ quá 2–3 giây tùy hãng)?",
        options: [
          "Xe luôn tự động tăng tốc vọt lên mà không cần người lái",
          "Hệ thống chuyển vĩnh viễn về Normal Cruise Control",
          "Người lái phải nhấn nút kích hoạt lại (như RESUME) hoặc đạp nhẹ bàn đạp ga",
          "Radar tầm xa tự tắt nguồn hoàn toàn"
        ],
        answer: 2,
        explain: "Theo bài giảng (ví dụ Ford 3 giây, xe tải MAN 2 giây), nếu dừng lâu hơn giới hạn thời gian này, người lái cần nhấn nút kích hoạt lại/RESUME hoặc đạp nhẹ chân ga để xe tiếp tục bám theo."
      }
    },
    {
      id: "l23",
      lectureNum: 23,
      title: "Cảnh báo phương tiện cắt ngang phía sau (RCTA)",
      enTitle: "Rear Cross Traffic Alert (RCTA)",
      pdfRef: "23 - Rear Cross Traffic Alert (RCTA).pdf",
      tldr: "RCTA kích hoạt khi xe cài số lùi (R) để ra khỏi chỗ đỗ, sử dụng 2 cảm biến Radar góc phía sau (thường dùng chung với BSD) nhằm phát hiện xe, xe đạp hoặc người đi bộ cắt ngang mà gương chiếu hậu bị che khuất.",
      mnemonic: {
        title: "RCTA = R (Số lùi) + 2 Radar góc sau",
        text: "Lùi ra bãi đỗ bị xe bên cạnh che gương → Radar sau quét cắt ngang → báo mũi tên/đèn gương/tiếng bíp (hoặc phanh)."
      },
      pipeline: {
        input: "2 cảm biến Radar tầm ngắn (SRR) hoặc tầm trung (MRR) gắn ở 2 góc cản sau (ví dụ góc ±60°, phạm vi 0–20/50 m hoặc tới 100 m tùy thiết kế); tín hiệu cài số lùi (R).",
        process: "Phát hiện vật thể ở vùng cắt ngang trái/phải phía sau, tính khoảng cách, tốc độ và hướng di chuyển; lọc bỏ vật đứng yên hoặc đang đi ra xa để tránh báo giả.",
        output: "Cảnh báo hình ảnh (mũi tên trên táp-lô/màn hình Camera lùi, đèn LED trên gương chiếu hậu trong/ngoài), âm thanh (còi/bíp phía sau), và một số hệ thống có thể tự phanh khẩn cấp."
      },
      keyPoints: [
        {
          heading: "Cơ chế kích hoạt & Dùng chung phần cứng",
          bullets: [
            "Sau khi bật công tắc/tính năng trên xe, RCTA chỉ thực sự hoạt động khi người lái cài số lùi (R) ở cả xe số sàn lẫn số tự động.",
            "2 Radar góc cản sau thường được dùng chung cho cả RCTA lẫn hệ thống phát hiện điểm mù (BSD/BSM) — như ví dụ Toyota dùng chung nút BSM trên bảng điều khiển.",
            "Ultrasonic từng được dùng ở một số xe nhưng hiện ít dùng cho RCTA; Radar được ưa chuộng hơn nhờ tầm quét xa và ổn định."
          ]
        },
        {
          heading: "Thông số ví dụ từ hãng xe (Toyota & Audi)",
          bullets: [
            "Toyota RCTA: hoạt động khi xe lùi < 8 km/h và phát hiện phương tiện lớn hơn xe máy 125cc tiến vào vùng giám sát với tốc độ khoảng 8–28 km/h; nhấp nháy đèn BSM trên gương ngoài và phát còi báo trong khoang sau (cảnh báo sớm hơn với xe chạy nhanh hơn).",
            "Audi RCTA: khi cài số lùi, Camera lùi hiển thị vạch dẫn hướng cùng các mũi tên cảnh báo ở bên trái/phải ngay trên màn hình khi có xe tiến tới."
          ]
        },
        {
          heading: "3 thách thức thực tế của RCTA",
          bullets: [
            "Bãi đỗ xe chéo góc: trường nhìn Radar cố định bị nghiêng theo thân xe, khiến phương tiện đang lao tới dù đã rất gần vẫn có thể lọt vào trường nhìn quá muộn.",
            "Bị che khuất bởi bụi cây hoặc tường thấp dọc bãi đỗ cho tới khi xe lùi ra đủ sâu.",
            "Giới hạn dải tốc độ phát hiện (ví dụ 3–30 km/h): khi đỗ sát lề đường có xe chạy tốc độ cao > 30 km/h, một số hệ thống có thể bỏ qua hoặc không cảnh báo kịp."
          ]
        }
      ],
      prosCons: {
        pros: [
          "Giải quyết hiệu quả điểm mù hai bên khi lùi từ bãi đỗ bị xe lớn bên cạnh che khuất gương chiếu hậu.",
          "Tận dụng chung 2 Radar góc sau với BSD, không cần lắp thêm nhiều cảm biến."
        ],
        cons: [
          "Gặp hạn chế tại bãi đỗ chéo góc, khi có bụi cây/tường thấp che chắn, hoặc khi xe cắt ngang chạy quá nhanh ngoài dải tốc độ thiết kế.",
          "Không phải hệ thống RCTA nào cũng phát hiện chính xác được người đi bộ và xe đạp."
        ]
      },
      terms: [
        {
          en: "Rear Cross Traffic Alert (RCTA)",
          vi: "Cảnh báo phương tiện cắt ngang phía sau",
          desc: "Hệ thống ADAS hỗ trợ lùi xe khỏi chỗ đỗ bằng cách phát hiện phương tiện tiến tới từ hai bên phía sau."
        },
        {
          en: "Reverse Gear Trigger",
          vi: "Kích hoạt theo số lùi",
          desc: "Điều kiện để RCTA chuyển từ trạng thái bật chờ sang giám sát chủ động khi xe vào số lùi (R)."
        },
        {
          en: "Blind Spot / Overlap Zone",
          vi: "Vùng điểm mù / Vùng chồng lấp",
          desc: "Hai Radar góc sau tạo vùng chồng lấp ở giữa và một điểm mù nhỏ ngay sát đuôi xe, nhưng không ảnh hưởng mục tiêu cắt ngang."
        }
      ],
      quickCheck: {
        q: "Trong các tình huống sau, trường hợp nào là thách thức điển hình làm RCTA phát hiện muộn hoặc bỏ sót?",
        options: [
          "Xe đang chạy thẳng trên cao tốc ở tốc độ 100 km/h",
          "Đỗ xe trong bãi đỗ chéo góc hoặc có bụi cây/tường thấp che khuất cảm biến Radar góc sau",
          "Người lái quên bật đèn pha chiếu xa vào ban đêm",
          "Xe đứng yên hoàn toàn và đã tắt máy hơn 10 phút"
        ],
        answer: 1,
        explain: "Bài giảng nêu rõ 3 thách thức của RCTA: bãi đỗ chéo góc (lệch trường nhìn Radar cố định), vật cản che khuất như bụi cây/tường thấp, và giới hạn tốc độ mục tiêu (ví dụ 3–30 km/h)."
      }
    },
    {
      id: "l24",
      lectureNum: 24,
      title: "Cảnh báo mở cửa xe (Vehicle Exit Alert)",
      enTitle: "Vehicle Exit Alert",
      pdfRef: "24 - Vehicle Exit Alert.pdf",
      tldr: "Cảnh báo mở cửa xe bảo vệ người lái và hành khách khi xe đã dừng và chuẩn bị mở cửa bước ra, bằng cách dùng 2 Radar góc sau quét xe/xe đạp tiến tới từ phía sau và cảnh báo bằng đèn LED/âm thanh.",
      mnemonic: {
        title: "2 điều kiện + 3 phút + CHỈ cảnh báo",
        text: "Xe dừng + bắt đầu hé cửa → 2 Radar góc sau quét 80–100 m (hoạt động tới ~3 phút sau tắt máy) → chỉ báo đèn/âm thanh vì xe đã đứng yên."
      },
      pipeline: {
        input: "2 cảm biến Radar góc tầm trung phía sau (tầm 80–100 m, góc ±60°); trạng thái xe đứng yên và tín hiệu thao tác bắt đầu mở cửa (dù chỉ hé nhẹ).",
        process: "Phát hiện vật thể (ô tô, xe đạp, người đi bộ) ở hai bên sườn xe, tính khoảng cách, tốc độ và hướng tiến lại gần từ phía sau.",
        output: "CHỈ đưa ra cảnh báo hình ảnh và âm thanh (dải LED sợi quang đỏ + LED nhấp nháy bên trong cửa ở Audi; đèn LED tam giác trên gương ở Mercedes). Không thể phanh/đánh lái vì xe đã dừng."
      },
      keyPoints: [
        {
          heading: "Điều kiện kích hoạt & Thời gian duy trì (Ví dụ Audi)",
          bullets: [
            "Tiêu chí 1: Xe phải ngừng di chuyển hoàn toàn (đã đỗ).",
            "Tiêu chí 2: Người lái hoặc hành khách thực sự bắt đầu thao tác mở cửa (dù chỉ mở hé một chút).",
            "Hệ thống tiếp tục duy trì hoạt động khoảng 3 phút sau khi tắt máy (theo nghiên cứu của Audi về thời gian rời xe thông thường), sau đó tự tắt."
          ]
        },
        {
          heading: "Cảnh báo từ OEM & Giới hạn chấp hành",
          bullets: [
            "Audi sử dụng dải đèn LED sợi quang màu đỏ bên trong cánh cửa kết hợp các đèn LED hiệu suất cao nhấp nháy để thu hút sự chú ý ngay cả với hành khách.",
            "Mercedes minh họa tình huống người đi xe đạp lao tới từ phía sau: đèn LED tam giác nhỏ trên gương chiếu hậu nhấp nháy cảnh báo để người mở cửa kịp dừng lại.",
            "Khác với RCTA hay FCW, khâu chấp hành của Vehicle Exit Alert chỉ là âm thanh và hình ảnh, không can thiệp phanh hay tăng tốc do xe đã dừng hẳn."
          ]
        }
      ],
      terms: [
        {
          en: "Vehicle Exit Alert (Exit Warning)",
          vi: "Cảnh báo mở cửa xe",
          desc: "Hệ thống cảnh báo người ngồi trong xe về phương tiện hoặc người đi xe đạp đang lao tới từ phía sau khi mở cửa."
        },
        {
          en: "Fiber-optic LED Strip",
          vi: "Dải đèn LED sợi quang",
          desc: "Dải đèn cảnh báo màu đỏ gắn bên trong tapi cửa (trên xe Audi) phát sáng/nhấp nháy khi có nguy hiểm lúc mở cửa."
        }
      ],
      quickCheck: {
        q: "Vì sao khâu chấp hành (Actuation) của hệ thống Vehicle Exit Alert KHÔNG bao gồm phanh tự động hay đánh lái?",
        options: [
          "Vì hệ thống không dùng cảm biến Radar",
          "Vì xe đã dừng hẳn nên không thể can thiệp phanh hay chuyển động xe; tối đa chỉ cảnh báo âm thanh và hình ảnh",
          "Vì luật giao thông cấm cảnh báo khi xe đang đỗ",
          "Vì hệ thống chỉ hoạt động khi xe chạy trên 50 km/h"
        ],
        answer: 1,
        explain: "Vehicle Exit Alert hoạt động khi xe đã dừng hẳn để hành khách xuống xe, do đó không thể phanh hay tăng tốc mà chỉ có thể phát cảnh báo âm thanh và hình ảnh."
      }
    },
    {
      id: "l25",
      lectureNum: 25,
      title: "Cảnh báo phương tiện cắt ngang phía trước (FCTA)",
      enTitle: "Front Cross Traffic Alert",
      pdfRef: "25 - Front Cross Traffic Alert.pdf",
      tldr: "FCTA (còn gọi Forward Cross Traffic Alert) dùng 2 Radar tầm trung gắn ở 2 góc cản trước để phát hiện xe cắt ngang tại các giao lộ khuất tầm nhìn khi xe ego đang chạy ở số tiến với tốc độ thấp.",
      mnemonic: {
        title: "FCTA = RCTA đảo lên đầu xe cho Giao lộ",
        text: "2 Radar góc trước (±60°) + tốc độ thấp (Mazda <10 km/h, Lexus ≤15 km/h) + số tiến → cảnh báo mũi tên/HUD/âm thanh và có thể phanh."
      },
      pipeline: {
        input: "2 cảm biến Radar tầm trung (MRR) gắn ở hai góc phía trước (góc quét ví dụ ±60°); tín hiệu tốc độ xe ego và vị trí cần số tiến (D hoặc số 1–6).",
        process: "Phát hiện phương tiện hoặc xe đạp tiến cắt ngang từ phía trước bên trái/phải, tính khoảng cách, tốc độ và hướng; lọc bỏ các xe đang đi ra xa không cắt quỹ đạo.",
        output: "Cảnh báo hình ảnh (mũi tên hướng tiếp cận, màn hình toàn cảnh, kính lái HUD trên Lexus), cảnh báo âm thanh và có thể phanh khẩn cấp nếu cần."
      },
      keyPoints: [
        {
          heading: "So sánh với RCTA & Điều kiện hoạt động ở tốc độ thấp",
          bullets: [
            "Nguyên lý giống RCTA nhưng thay vị trí Radar từ 2 góc sau ra 2 góc trước và dùng chuyên biệt khi tiến vào giao lộ bị che khuất hai bên.",
            "Chỉ kích hoạt dưới ngưỡng tốc độ thấp vì khi qua giao lộ không ưu tiên người lái phải giảm tốc; nếu xe đang chạy quá nhanh (tuyến ưu tiên không dừng), hệ thống sẽ không can thiệp."
          ]
        },
        {
          heading: "Thông số thực tế từ Mazda, Lexus và Audi",
          bullets: [
            "Mazda FCTA: kích hoạt khi xe ego < 10 km/h, cần số ở D (tự động) hoặc số tiến 1–5/6 (số sàn, trừ N và R), phát hiện xe cắt ngang tốc độ ≥ 5 km/h, hiển thị hai mũi tên trái/phải.",
            "Lexus FCTA: hoạt động khi xe Lexus ≤ 15 km/h, phát hiện xe cắt ngang tốc độ 10–60 km/h; hiển thị trên màn hình quan sát toàn cảnh và kính lái HUD (ứng dụng đầu tiên trên thế giới), kèm âm thanh nếu xe vẫn tiến lên.",
            "Audi Cross Traffic Alert: kết hợp Camera và thuật toán logic chỉ cảnh báo phương tiện/xe đạp đang tiến tới cắt qua mũi xe, bỏ qua xe đi theo chiều ra xa để không gây phiền nhiễu."
          ]
        }
      ],
      terms: [
        {
          en: "Front Cross Traffic Alert (FCTA)",
          vi: "Cảnh báo phương tiện cắt ngang phía trước",
          desc: "Hệ thống dùng 2 Radar góc trước hỗ trợ quan sát hai bên khi tiến vào giao lộ khuất tầm nhìn."
        },
        {
          en: "Head-Up Display (HUD)",
          vi: "Màn hình hiển thị trên kính lái",
          desc: "Màn hình chiếu thông tin cảnh báo trực tiếp lên kính chắn gió trước mặt người lái (được Lexus ứng dụng cho FCTA)."
        }
      ],
      quickCheck: {
        q: "Theo ví dụ thực tế của Mazda trong bài giảng, hệ thống FCTA hoạt động khi các điều kiện nào được đáp ứng?",
        options: [
          "Xe ego chạy > 60 km/h và đang cài số lùi (R)",
          "Xe ego chạy < 10 km/h, đang ở số tiến (D hoặc số 1–6) và có xe cắt ngang ≥ 5 km/h",
          "Xe đã tắt máy hoàn toàn và người lái mở hé cửa",
          "Xe đang chạy ở số mo (N) trên đường cao tốc"
        ],
        answer: 1,
        explain: "Ở Mazda, FCTA chỉ hoạt động khi xe ego chạy dưới 10 km/h, cần số ở vị trí tiến (D với số tự động hoặc số tiến trừ N/R với số sàn) và phát hiện xe cắt ngang chạy từ khoảng 5 km/h trở lên."
      }
    },
    {
      id: "l26",
      lectureNum: 26,
      title: "Cảnh báo va chạm phía trước (FCW)",
      enTitle: "Forward Collision Warning (FCW)",
      pdfRef: "26 - Forward Collision Warning.pdf",
      tldr: "FCW dùng Radar tầm xa phía trước (hoặc kết hợp Camera trước như Bosch) giám sát tốc độ xe ego, tốc độ xe trước và khoảng cách cùng làn để cảnh báo sớm nguy cơ va chạm đuôi xe, kèm các bước chuẩn bị an toàn.",
      mnemonic: {
        title: "FCW = Cảnh báo + Chuẩn bị (Không thay ACC hay AEB)",
        text: "Radar (±4°–5°, 250 m) ± Camera → Cảnh báo 2 cấp (đèn + bíp) + Chuẩn bị (pre-charge phanh, phanh xung, căng đai, tựa đầu)."
      },
      pipeline: {
        input: "Radar tầm xa (LRR) phía trước (tầm tới 250 m, góc ±4°/±5° như IIHS) hoặc kết hợp Radar trước + Camera trước (như hệ thống của Bosch).",
        process: "Tính toán tốc độ xe ego, tốc độ tương đối của xe/vật thể cùng làn phía trước và khoảng cách giữa hai xe để đánh giá nguy cơ va chạm đuôi xe.",
        output: "Cảnh báo hình ảnh (biểu tượng táp-lô/HUD), âm thanh; cảnh báo xúc giác và chuẩn bị an toàn (phanh xung, pre-charge áp suất phanh, căng đai, chỉnh tựa đầu, đóng cửa sổ); một số bản tích hợp phanh nhẹ."
      },
      keyPoints: [
        {
          heading: "Mục đích & 4 tình huống nguy hiểm phổ biến",
          bullets: [
            "Mục tiêu chính: ngăn ngừa va chạm từ phía sau (rear-end collision) — loại tai nạn chiếm tỷ lệ rất cao.",
            "4 tình huống điển hình: (1) hàng xe đang dừng dù đèn xanh do sự cố ở giao lộ; (2) bám đuôi quá sát không giữ khoảng cách an toàn; (3) xe trước đột ngột giảm tốc rẽ mà không bật xi-nhan; (4) xe trước phanh gấp nhường người đi bộ sang đường."
          ]
        },
        {
          heading: "Cơ chế cảnh báo 2 cấp độ (Bosch) & Tác động chuẩn bị (IIHS)",
          bullets: [
            "Hệ thống Bosch dùng Radar + Camera, hoạt động với 2 cấp độ: Cấp 1 (cảnh báo sơ bộ: sáng biểu tượng trên bảng đồng hồ + nạp sẵn hệ thống phanh); Cấp 2 (cảnh báo khẩn cấp: biểu tượng nhấp nháy + âm thanh + phanh nhẹ khởi đầu để tài xế đạp phanh hết lực).",
            "Các biện pháp vật lý/chuẩn bị (xúc giác & tiền va chạm): phanh xung (pulse brake — phanh/nhả liên tục tạo độ giật cảnh báo và giảm tốc không khựng gắt), giật/siết dây đai an toàn, nạp áp suất phanh trước (pre-charge), điều chỉnh tựa đầu và tự đóng cửa sổ."
          ]
        },
        {
          heading: "Phân biệt rõ FCW với ACC và AEB",
          bullets: [
            "FCW là hệ thống CẢNH BÁO và can thiệp hạn chế (phanh nhẹ/chuẩn bị), KHÔNG tự động tăng giảm tốc duy trì khoảng cách đều đặn như ACC.",
            "Để dừng xe khẩn cấp hoàn toàn khi tài xế không phản ứng, xe cần đến hệ thống AEB (dù một số OEM tích hợp chung trong gói Pre-Safe Braking / Collision Mitigation)."
          ]
        }
      ],
      comparisonTable: {
        headers: ["Hệ thống", "Mục tiêu chính", "Mức độ can thiệp phanh/ga", "Trạng thái kích hoạt"],
        rows: [
          ["ACC", "Tiện nghi & giữ khoảng cách", "Tự động tăng tốc & phanh liên tục theo headway", "Khi người lái bật Cruise Control"],
          ["FCW", "Cảnh báo tránh đâm đuôi xe trước", "Chủ yếu cảnh báo + pre-charge/phanh xung/phanh nhẹ", "Luôn giám sát khi lái xe (tự động)"],
          ["AEB", "Dừng/giảm tốc khẩn cấp tránh đâm", "Phanh lực tối đa để dừng hẳn hoặc giảm mức va chạm", "Khi sắp va chạm và tài xế không kịp phản ứng"]
        ]
      },
      terms: [
        {
          en: "Forward Collision Warning (FCW)",
          vi: "Cảnh báo va chạm phía trước",
          desc: "Hệ thống cảnh báo sớm nguy cơ đâm vào đuôi phương tiện hoặc vật thể cùng làn phía trước."
        },
        {
          en: "Pulse Brake",
          vi: "Phanh xung",
          desc: "Kỹ thuật phanh-nhả liên tiếp nhanh để vừa giảm tốc nhẹ vừa tạo rung giật xúc giác cảnh báo người lái."
        },
        {
          en: "Brake Pre-charge",
          vi: "Nạp áp suất phanh trước",
          desc: "Hệ thống chuẩn bị sẵn áp suất dầu phanh khi có nguy cơ va chạm để tối đa hóa lực phanh ngay khi tài xế đạp phanh."
        }
      ],
      quickCheck: {
        q: "Trong hệ thống cảnh báo va chạm phía trước (FCW) của Bosch, điều gì xảy ra ở Cấp độ cảnh báo thứ hai (cảnh báo khẩn cấp)?",
        options: [
          "Xe tự động chuyển sang số lùi để tránh xe trước",
          "Biểu tượng trên đồng hồ nhấp nháy, phát tín hiệu âm thanh và tự động phanh nhẹ để khởi đầu quá trình phanh",
          "Hệ thống tự động tắt động cơ và bật điều hòa",
          "Hệ thống tự động tăng tốc vượt qua xe phía trước"
        ],
        answer: 1,
        explain: "Ở cấp độ 1, Bosch FCW chỉ bật sáng biểu tượng và chuẩn bị phanh; sang cấp độ 2 (nguy cơ cận kề), biểu tượng nhấp nháy, phát âm thanh cảnh báo và xe phanh nhẹ để hỗ trợ phản xạ đạp phanh của tài xế."
      }
    },
    {
      id: "l27",
      lectureNum: 27,
      title: "Hỗ trợ rẽ (Vehicle Turn Assistance)",
      enTitle: "Vehicle Turn Assistance",
      pdfRef: "27 - Vehicle Turn Assistance.pdf",
      tldr: "Hỗ trợ rẽ giúp ngăn va chạm khi rẽ trái hoặc rẽ phải tại giao lộ (tùy chỉnh theo giao thông bên phải hay bên trái): giám sát luồng xe đạp/người đi bộ đi song song khi rẽ phải và xe đi ngược chiều khi rẽ trái.",
      mnemonic: {
        title: "Rẽ phải soi Song song — Rẽ trái soi Ngược chiều",
        text: "(Trong giao thông bên phải): Rẽ phải coi chừng xe đạp/người đi bộ đi cùng chiều bên hông; Rẽ trái coi chừng xe ngược chiều được ưu tiên → báo & phanh."
      },
      pipeline: {
        input: "Radar tầm ngắn/tầm trung (như 4 Radar góc hoặc Radar dưới gương chiếu hậu trên xe thương mại Continental) và/hoặc kết hợp Camera trước + Radar trước (như Audi Pre-sense).",
        process: "Phát hiện đối tượng ở cự ly gần bên hông (khi rẽ phải) hoặc phía trước ngược chiều (khi rẽ trái), tính khoảng cách, tốc độ, hướng đi để xác định nguy cơ cắt quỹ đạo rẽ.",
        output: "Cảnh báo âm thanh, đèn LED hình ảnh và tự động phanh xe dừng lại hoàn toàn nếu tình huống khẩn cấp."
      },
      keyPoints: [
        {
          heading: "Hai kịch bản chính (theo giao thông bên phải - Right-hand traffic)",
          bullets: [
            "Kịch bản rẽ phải: người lái chuẩn bị rẽ phải qua làn xe đạp hoặc lối đi bộ song song bên hông, dễ bỏ sót xe đạp/người đi bộ đang đi cùng chiều từ phía sau tới.",
            "Kịch bản rẽ trái: người lái rẽ cắt ngang qua làn đường đối diện, cần phát hiện chính xác các phương tiện đi ngược chiều đang được quyền ưu tiên.",
            "Lưu ý: thuật toán hệ thống cần được điều chỉnh ngược lại đối với các quốc gia lưu thông bên trái (left-hand traffic)."
          ]
        },
        {
          heading: "Bố trí cảm biến & Minh họa OEM (Continental, Audi)",
          bullets: [
            "Phương án 1: Dùng 4 Radar góc của xe để bao quát vùng hông và phía trước (có thể còn điểm mù nhỏ được tinh chỉnh bằng trường nhìn).",
            "Phương án 2 (Continental cho xe thương mại cỡ lớn): gắn cảm biến Radar ngay dưới gương chiếu hậu ngoài để quan sát rộng khu vực bên hông khi rẽ phải, cảnh báo âm thanh/LED và dừng xe tránh xe đạp.",
            "Minh họa rẽ trái (Audi Pre-sense): kết hợp hợp nhất Radar trước và Camera trước để giảm độ trễ, tự động phanh hoàn toàn xe khi người lái rẽ trái cắt mặt xe ngược chiều."
          ]
        }
      ],
      terms: [
        {
          en: "Vehicle Turn Assist",
          vi: "Hệ thống hỗ trợ rẽ",
          desc: "Hệ thống ADAS giám sát luồng giao thông song song hoặc ngược chiều khi xe thực hiện thao tác rẽ tại giao lộ."
        },
        {
          en: "Right-hand / Left-hand Traffic",
          vi: "Giao thông đi bên phải / bên trái",
          desc: "Quy tắc chiều lưu thông của từng quốc gia quyết định hướng rẽ nào cắt mặt xe ngược chiều và hướng nào cắt làn xe đạp."
        }
      ],
      quickCheck: {
        q: "Trong hệ thống giao thông bên phải (right-hand traffic), khi xe muốn RẼ TRÁI, hệ thống hỗ trợ rẽ chủ yếu phải phát hiện đối tượng nào?",
        options: [
          "Xe đang đỗ trong bãi đỗ xe chéo góc phía sau",
          "Phương tiện đi ngược chiều trên làn đường mà xe chuẩn bị cắt ngang qua",
          "Người ngồi hàng ghế sau đang chuẩn bị mở cửa",
          "Ánh sáng đèn đường phía trên cao"
        ],
        answer: 1,
        explain: "Khi rẽ trái trong giao thông bên phải, xe phải cắt ngang làn đối diện nên hệ thống (như Audi Pre-sense) tập trung phát hiện phương tiện đi ngược chiều đang được ưu tiên."
      }
    },
    {
      id: "l28",
      lectureNum: 28,
      title: "Phát hiện điểm mù (BSD)",
      enTitle: "Blind Spot Detection (BSD)",
      pdfRef: "28 - Blind Spot Detection.pdf",
      tldr: "BSD giám sát vùng điểm mù hai bên hông và phía sau xe (nơi gương chiếu hậu ngoài không thấy được) bằng Radar góc, cảm biến Ultrasonic hoặc Camera hông, cảnh báo khi có xe chạy song song/vượt lên và có thể tích hợp AES tự đánh lái.",
      mnemonic: {
        title: "BSD = Soi vùng mù thay 'ngoái vai' + AES",
        text: "Radar góc / 4 Ultrasonic (Bosch 3 m, tới 180 km/h) / Camera → Bật đèn gương → Xi-nhan là nhấp nháy + bíp + rung vô-lăng → Không né thì AES đánh lái về làn."
      },
      pipeline: {
        input: "2 Radar góc sau tầm trung/ngắn (ví dụ ±60°, 100 m dùng chung với RCTA), hoặc 4 cảm biến Ultrasonic (Bosch Side View Assist ở cản trước/sau), hoặc Camera hông.",
        process: "Giám sát các phương tiện chạy song song hoặc vượt lên trong vùng điểm mù (lọc bỏ xe đi ngược chiều, hạ tầng đường bộ và xe bị mình vượt nhanh); kiểm tra tín hiệu đèn xi-nhan.",
        output: "Đèn LED sáng/nhấp nháy trên gương chiếu hậu ngoài, cảnh báo âm thanh, rung vô-lăng (xúc giác như BMW), hoặc tự động đánh lái khẩn cấp (AES) trả xe về làn cũ."
      },
      keyPoints: [
        {
          heading: "Khái niệm điểm mù & Hai phân loại BSD",
          bullets: [
            "Điểm mù là phần làn đường hai bên hông phía sau không thể quan sát qua gương chiếu hậu hai bên, vốn đòi hỏi người lái phải ngoái đầu qua vai trước khi chuyển làn.",
            "Loại 1 — Blind Spot Warning (Cảnh báo điểm mù): chỉ phát tín hiệu cảnh báo hình ảnh, âm thanh, xúc giác (không can thiệp lái).",
            "Loại 2 — BSD tích hợp AES (Automatic Emergency Steering): nếu sau khi cảnh báo mà người lái vẫn không phản ứng và chuyển làn gây nguy hiểm, hệ thống tự động đánh lái đưa xe trở lại làn cũ."
          ]
        },
        {
          heading: "Giải pháp cảm biến & Minh họa OEM (Continental, Bosch, BMW, Audi)",
          bullets: [
            "Radar góc sau (Audi Side Assist, Continental cho xe tải/xe lớn): đặc biệt quan trọng với xe cỡ lớn vì vùng điểm mù rộng và quán tính lớn khó dừng gấp.",
            "Ultrasonic (Bosch Side View Assist): hệ thống giám sát điểm mù dùng siêu âm đầu tiên trên thế giới, gồm 4 cảm biến Ultrasonic ở 2 đầu cản trước/sau, quét phạm vi 3 m dọc thân xe, hoạt động từ tốc độ đi bộ tới 180 km/h (rất hợp đô thị).",
            "BMW Active Blind Spot Detection: đèn trên gương sáng khi có xe trong điểm mù; nếu người lái bật xi-nhan, đèn nhấp nháy và vô-lăng rung lên (cảnh báo xúc giác)."
          ]
        }
      ],
      terms: [
        {
          en: "Blind Spot Detection (BSD)",
          vi: "Phát hiện điểm mù",
          desc: "Hệ thống giám sát hai bên và phía sau xe để cảnh báo phương tiện nằm ngoài tầm nhìn gương chiếu hậu."
        },
        {
          en: "Automatic Emergency Steering (AES)",
          vi: "Đánh lái khẩn cấp tự động",
          desc: "Chức năng mở rộng trong BSD tự động can thiệp vô-lăng đưa xe trở lại làn cũ nếu người lái bỏ qua cảnh báo."
        },
        {
          en: "Side View Assist (Bosch)",
          vi: "Hỗ trợ quan sát bên hông",
          desc: "Hệ thống BSD của Bosch dùng 4 cảm biến Ultrasonic giám sát phạm vi 3 m dọc hai bên thân xe tới 180 km/h."
        }
      ],
      quickCheck: {
        q: "Trong hệ thống phát hiện điểm mù (BSD), chức năng AES (Automatic Emergency Steering) làm nhiệm vụ gì?",
        options: [
          "Tự động bật đèn pha chiếu xa khi đi qua khu rừng tối",
          "Tự động đánh lái đưa xe trở lại làn đường cũ để tránh va chạm nếu người lái không kịp xử lý sau khi đã cảnh báo",
          "Tự động mở cửa sổ trời khi xe chạy quá tốc độ",
          "Tự động lùi xe vào chuồng vuông góc"
        ],
        answer: 1,
        explain: "AES (Automatic Emergency Steering) là phần can thiệp của BSD cao cấp: nếu người lái vẫn chuyển làn dù đã có cảnh báo âm thanh/hình ảnh/xúc giác, hệ thống tự đánh lái đưa xe trở lại làn cũ."
      }
    },
    {
      id: "l29",
      lectureNum: 29,
      title: "Hệ thống hỗ trợ đỗ xe (Parking Assistance System)",
      enTitle: "Parking Assistance System",
      pdfRef: "29 - Parking Assistance System.pdf",
      tldr: "Hỗ trợ đỗ xe chủ yếu dùng dãy cảm biến Ultrasonic (ví dụ 12 cảm biến: 6 trước + 6 sau kết hợp Sensor Fusion) để phát hiện chỗ đỗ song song/vuông góc phù hợp, tính toán quỹ đạo đánh lái và hỗ trợ ở dạng bán tự động hoặc tự động hoàn toàn.",
      mnemonic: {
        title: "12 Ultrasonic → Tìm chỗ trống → Bán tự động (Lái) vs Tự động (Lái + Ga + Phanh)",
        text: "Song song & Vuông góc: Bán tự động chỉ nắm Vô-lăng (S); Tự động hoàn toàn nắm cả Vô-lăng + Phanh + Ga."
      },
      pipeline: {
        input: "Dãy cảm biến Ultrasonic tầm ngắn quanh xe (như Audi A4 dùng 12 cảm biến: 6 trước + 6 sau qua Sensor Fusion; Chevrolet dùng cảm biến bên hông trước) và/hoặc Camera.",
        process: "Nhận thức đồng thời các xe xung quanh và khoảng trống (free space) cho kiểu đỗ song song hoặc vuông góc; tính cách tiếp cận, góc đánh lái và số lần tiến/lùi.",
        output: "Bán tự động: hệ thống tự xoay vô-lăng, người lái kiểm soát ga/phanh/số; Tự động hoàn toàn: xe tự điều khiển cả đánh lái, phanh và tăng tốc (và có thể tự đưa xe ra khỏi chỗ đỗ)."
      },
      keyPoints: [
        {
          heading: "Lợi ích & Hai kiểu đỗ xe cơ bản",
          bullets: [
            "Giảm căng thẳng khi đỗ trong đô thị chật hẹp, bãi đỗ nhiều tầng hoặc khi các xe khác đỗ ẩu chiếm chỗ; giảm nguy cơ trầy xước, móp méo.",
            "Tự động dò tìm khoảng trống (free space) mà người lái dễ bỏ sót khi lái ngang qua.",
            "Hỗ trợ cả đỗ xe song song (parallel parking) và đỗ xe vuông góc (perpendicular parking), cho phép chọn chế độ bằng nút bấm (như nhấn giữ nút APA trên Chevrolet) và chọn bên đỗ bằng đèn xi-nhan."
          ]
        },
        {
          heading: "Phân biệt Bán tự động và Tự động hoàn toàn",
          bullets: [
            "Bán tự động (Semi-automatic — minh họa trên Audi A4, BMW, Chevrolet APA): hệ thống chỉ tiếp quản vô-lăng (phần khó ước lượng nhất); người lái phải bỏ tay khỏi vô-lăng nhưng vẫn trực tiếp điều khiển chân ga, chân phanh và chuyển số D/R theo hướng dẫn trên màn hình và tiếng bíp.",
            "Tự động hoàn toàn (Fully automatic): hệ thống kiểm soát đồng thời cả 3 cơ cấu chấp hành là vô-lăng, phanh và chân ga (và một số hệ thống còn tự đưa xe ra khỏi chỗ đỗ chật hẹp)."
          ]
        }
      ],
      comparisonTable: {
        headers: ["Tiêu chí", "Bán tự động (Semi-automatic)", "Tự động hoàn toàn (Fully automatic)"],
        rows: [
          ["Tìm chỗ trống & Tính quỹ đạo", "Hệ thống tự động (cảm biến Ultrasonic)", "Hệ thống tự động (cảm biến Ultrasonic / Camera)"],
          ["Điều khiển vô-lăng (Steering)", "Hệ thống tự động đánh lái", "Hệ thống tự động đánh lái"],
          ["Điều khiển ga, phanh & chuyển số", "Người lái chủ động thực hiện theo hướng dẫn", "Hệ thống tự động kiểm soát cả ga và phanh"],
          ["Ví dụ minh họa trong bài", "Audi A4 (12 Ultrasonic), BMW, Chevrolet APA", "Hệ thống đỗ xe tự động toàn phần thế hệ cao"]
        ]
      },
      terms: [
        {
          en: "Ultrasonic Sensor Array",
          vi: "Dãy cảm biến siêu âm",
          desc: "Cảm biến tầm ngắn gắn quanh cản trước/sau (ví dụ 6 trước + 6 sau = 12 cảm biến trên Audi A4) chuyên dùng cho đỗ xe."
        },
        {
          en: "Parallel / Perpendicular Parking",
          vi: "Đỗ xe song song / Đỗ xe vuông góc",
          desc: "Hai thao tác đỗ xe phổ biến cần góc đánh lái và số lần tiến-lùi khác nhau mà hệ thống tự tính toán."
        },
        {
          en: "Free Space Detection",
          vi: "Phát hiện khoảng trống",
          desc: "Khâu nhận thức xác định ô đỗ còn trống đủ kích thước xe giữa các phương tiện đang đỗ."
        }
      ],
      quickCheck: {
        q: "Trong hệ thống hỗ trợ đỗ xe BÁN TỰ ĐỘNG (Semi-automatic), hệ thống ADAS sẽ tiếp quản trực tiếp bộ phận nào và người lái phải làm gì?",
        options: [
          "Hệ thống tự kiểm soát ga và phanh, người lái tự xoay vô-lăng",
          "Hệ thống tiếp quản hoàn toàn vô-lăng (đánh lái), còn người lái kiểm soát chân ga, phanh và chuyển số",
          "Hệ thống tự làm mọi thứ, người lái có thể rời khỏi xe trước khi đỗ",
          "Hệ thống chỉ phát nhạc thư giãn, người lái tự đánh lái và đạp phanh"
        ],
        answer: 1,
        explain: "Ở chế độ bán tự động (như ví dụ Audi A4, BMW và Chevrolet APA trong bài), hệ thống tiếp quản vô-lăng vì đánh lái khó ước lượng nhất, còn người lái vẫn phải kiểm soát chân ga, phanh và chuyển số cẩn thận."
      }
    },
    {
      id: "l30",
      lectureNum: 30,
      title: "Điều khiển đèn pha thông minh (IHC)",
      enTitle: "Intelligent Head Light Control (IHC)",
      pdfRef: "30 - Intelligent Head Light Control.pdf",
      tldr: "IHC sử dụng Camera trước (tầm ~100 m) và thuật toán AI để đo ánh sáng môi trường, phát hiện xe ngược chiều/xe trước, từ đó tự động chuyển pha/cốt, xoay góc chiếu theo khúc cua và tắt từng phần cụm đèn LED chống chói tối ưu.",
      mnemonic: {
        title: "Camera + AI → 3 phép biến hóa của Đèn pha Thích ứng",
        text: "1) Pha ↔ Cốt (lên/xuống); 2) Xoay theo khúc cua (trái/phải, tốt hơn 60%); 3) Cắt bóng mờ cụm LED (giữ sáng mặt đường, không chói xe ngược chiều)."
      },
      pipeline: {
        input: "Camera trước gắn sau kính chắn gió (tầm quan sát tới ~100 m, bao quát làn mình và làn bên cạnh); góc đánh lái.",
        process: "Đo cường độ ánh sáng môi trường ban đêm, phát hiện đèn/thân xe ngược chiều và xe chạy phía trước bằng thuật toán AI/ECU (Mercedes MULTIBEAM LED tính 100 lần/giây).",
        output: "Chuyển đổi pha/cốt, xoay hướng chùm sáng theo góc cua, hoặc bật/tắt chọn lọc các mô-đun trong cụm LED để tạo vùng bóng mờ quanh xe khác."
      },
      keyPoints: [
        {
          heading: "Tại sao cần IHC khi lái xe ban đêm?",
          bullets: [
            "Dù lưu lượng xe ban đêm ít hơn ban ngày, tỷ lệ tai nạn chết người lại cao hơn đáng kể do thiếu sáng hoặc sử dụng sai đèn chiếu xa (high beam).",
            "Điều chỉnh đèn thủ công liên tục giữa đường có đèn đường, đường rừng tối và khúc cua dễ gây mất tập trung và dễ làm chói mắt xe ngược chiều."
          ]
        },
        {
          heading: "Đèn pha thích ứng (Adaptive Headlights) & Minh họa Bosch, Mercedes, Continental",
          bullets: [
            "Bosch: đèn pha có thể xoay lên/xuống (pha/cốt) và trái/phải (vào cua); khi phát hiện xe ngược chiều, chùm sáng phân bổ lại tạo vùng bóng mờ đúng vị trí xe đó mà vẫn chiếu sáng phần đường còn lại.",
            "Mercedes-Benz: đèn Bi-Xenon và LED chiếu sáng góc cua chủ động xoay theo góc đánh lái giúp nhìn đoạn cong tốt hơn tới 60%; hệ thống MULTIBEAM LED dùng 1 Camera + 4 bộ điều khiển tính toán kiểu chùm sáng tối ưu tới 100 lần mỗi giây (dự đoán cả khúc cua và giao lộ).",
            "Continental IHC: dùng Camera kỹ thuật số điều tiết liên tục tầm chiếu đèn pha theo khoảng cách xe ngược chiều hoặc xe vừa vượt, tránh sự chuyển đột ngột giữa pha và cốt."
          ]
        }
      ],
      terms: [
        {
          en: "Intelligent Headlight Control (IHC)",
          vi: "Điều khiển đèn pha thông minh",
          desc: "Hệ thống dùng Camera trước tự động điều tiết cường độ, tầm chiếu và hướng chiếu của đèn pha vào ban đêm."
        },
        {
          en: "Adaptive Headlights / Highbeam Assist",
          vi: "Đèn pha thích ứng",
          desc: "Công nghệ xoay chùm sáng theo khúc cua và tắt chọn lọc từng vùng đèn LED để không gây chói xe khác."
        },
        {
          en: "MULTIBEAM LED",
          vi: "Đèn pha LED đa luồng (Mercedes)",
          desc: "Cụm đèn gồm nhiều mô-đun LED độc lập kết hợp 1 Camera và 4 ECU tính toán tối ưu chùm sáng 100 lần/giây."
        }
      ],
      quickCheck: {
        q: "Cảm biến nào được sử dụng phổ biến nhất cho hệ thống Điều khiển đèn pha thông minh (IHC) và vì sao?",
        options: [
          "Cảm biến siêu âm (Ultrasonic) vì đo được màu sắc ánh sáng",
          "Camera trước vì đo lường chính xác điều kiện sáng tối môi trường và phát hiện xe ngược chiều nhờ thuật toán AI",
          "Cảm biến áp suất lốp gắn ở bánh xe",
          "Cảm biến ống áp suất silicone ở cản sau"
        ],
        answer: 1,
        explain: "IHC sử dụng Camera trước (tầm ~100 m) vì Camera cảm nhận chính xác điều kiện ánh sáng sáng/tối bên ngoài và nhận diện xe ngược chiều/xe phía trước."
      }
    },
    {
      id: "l31",
      lectureNum: 31,
      title: "Hệ thống bảo vệ người ngồi trên xe (Occupant Protection)",
      enTitle: "Occupant Protection System",
      pdfRef: "31 - Occupant Protection System.pdf",
      tldr: "Đây là hệ thống AN TOÀN THỤ ĐỘNG (không phải ADAS tránh va chạm), nhằm giữ gia tốc/lực tác động lên người ngồi ở mức thấp khi va chạm hoặc lật xe, đồng thời chuẩn bị phòng ngừa trước va chạm bằng căng đai, túi khí, đóng kính và khóa phanh.",
      mnemonic: {
        title: "Thụ động ≠ Tránh đâm | 20 ms nhận va chạm → 30 ms bung túi khí",
        text: "Cơ cấu giữ an toàn: Căng đai (pre-tensioner + load limiter) → Túi khí (trước, hông, rèm) → Phòng ngừa VW (đóng kính/cửa trời 1–2 s) → Mercedes PRE-SAFE PLUS (nháy đèn + khóa phanh chống đâm đuôi)."
      },
      pipeline: {
        input: "Cảm biến đo độ giảm tốc/gia tốc va chạm, cảm biến lật xe, tín hiệu hệ thống ổn định thân xe ESC/ESP (khi thừa lái/thiếu lái), hoặc Radar cản sau (ở Mercedes PRE-SAFE PLUS).",
        process: "Bộ điều khiển túi khí (Airbag Control Unit - ACU, ví dụ Bosch) lấy mẫu liên tục, đánh giá hướng và cường độ lực trong ~20 mili-giây hoặc nhận diện tình huống mất ổn định/nguy cơ bị đâm từ sau.",
        output: "Kích hoạt bộ căng đai khẩn cấp, bộ giới hạn lực căng (load limiter), bung túi khí (~30 ms bằng khí Nitơ), đóng cửa kính/cửa sổ trời (VW), nhấp nháy đèn hậu & khóa chặt phanh (PRE-SAFE PLUS)."
      },
      keyPoints: [
        {
          heading: "Bản chất An toàn Thụ động & Hệ thống Dây đai - Túi khí (Mazda)",
          bullets: [
            "Lưu ý quan trọng: Occupant Protection là hệ thống an toàn thụ động (không ngăn va chạm xảy ra mà giảm chấn thương khi tai nạn xảy ra hoặc thực hiện hành động phòng ngừa ngay trước va chạm).",
            "Chống lực quán tính khi đâm: khi phát hiện giảm tốc đủ lớn (~20 ms), bộ căng đai khẩn cấp siết chặt dây đai ngang đùi và ngực giữ người đúng tư thế; sau đó bộ giới hạn lực căng (load limiter) nới lỏng có kiểm soát để giảm áp lực ép lên ngực.",
            "3 nhóm túi khí (bung trong ~30 ms nhờ phản ứng hóa học tạo khí Nitơ): Túi khí trước (vô-lăng & táp-lô, bảo vệ đầu/cổ/ngực); Túi khí bên hông (cạnh ngoài 2 ghế trước, chắn giữa người và cửa/trụ B); Túi khí rèm (viền trần giữa trụ A và C, che cửa sổ chống mảnh kính và văng ra ngoài)."
          ]
        },
        {
          heading: "Bảo vệ chủ động phòng ngừa (VW Golf) & Chống đâm sau (Mercedes PRE-SAFE PLUS)",
          bullets: [
            "Volkswagen Proactive Occupant Protection: khi vào cua gắt bị thừa lái (over-steer) hoặc thiếu lái (under-steer) khiến ESC/ESP can thiệp, hệ thống trong 1–2 giây sẽ siết dây đai hàng ghế trước, tự đóng cửa kính bên (chừa khe nhỏ) và đóng cửa sổ trời để túi khí bảo vệ đầu hoạt động tối ưu; nếu thoát nguy hiểm, dây đai tự nới lỏng lại.",
            "Mercedes PRE-SAFE PLUS: Radar cản sau phát hiện xe sắp đâm vào đuôi → nhấp nháy đèn cảnh báo nguy hiểm ở tần suất cao báo cho xe sau → siết dây đai PRE-SAFE → nếu xe đang đứng yên thì khóa chặt phanh để xe không bị đẩy văng gây va chạm thứ cấp với xe phía trước."
          ]
        }
      ],
      terms: [
        {
          en: "Passive Safety System",
          vi: "Hệ thống an toàn thụ động",
          desc: "Hệ thống không nhằm tránh va chạm mà giảm nhẹ mức độ chấn thương cho người ngồi khi xảy ra va chạm hoặc lật xe."
        },
        {
          en: "Seat Belt Pre-tensioner & Load Limiter",
          vi: "Bộ căng đai khẩn cấp & Bộ giới hạn lực căng",
          desc: "Pre-tensioner siết chặt dây đai giữ người đúng tư thế; Load limiter nới lỏng có kiểm soát để giảm lực ép lên ngực."
        },
        {
          en: "Airbag Control Unit (ACU)",
          vi: "Bộ điều khiển túi khí",
          desc: "ECU trung tâm (như của Bosch) giám sát cảm biến giảm tốc và kích hoạt đúng tổ hợp túi khí/căng đai theo hướng va chạm."
        },
        {
          en: "PRE-SAFE PLUS",
          vi: "Hệ thống bảo vệ chống va chạm từ phía sau (Mercedes)",
          desc: "Dùng Radar cản sau để nháy đèn hậu tần suất cao, căng đai và khóa chặt phanh khi xe đứng yên nhằm tránh va chạm thứ cấp."
        }
      ],
      quickCheck: {
        q: "Trong hệ thống PRE-SAFE PLUS của Mercedes-Benz, khi phát hiện nguy cơ sắp bị xe khác đâm vào đuôi lúc xe mình đang ĐỨNG YÊN, hệ thống làm gì thêm ngoài nháy đèn cảnh báo và căng dây đai?",
        options: [
          "Tự động mở hết cửa sổ trời và cửa kính hai bên",
          "Khóa chặt phanh để xe không bị đẩy văng về phía trước gây ra va chạm thứ cấp",
          "Tự động cài số lùi để đâm lại xe phía sau",
          "Ngắt kết nối bộ điều khiển túi khí ACU"
        ],
        answer: 1,
        explain: "Khi xe đang đứng yên trước một cú va chạm sắp xảy ra từ phía sau, PRE-SAFE PLUS khóa chặt phanh để giảm thiểu nguy cơ xe bị trượt văng đâm tiếp vào các xe phía trước (va chạm thứ cấp)."
      }
    },
    {
      id: "l32",
      lectureNum: 32,
      title: "Hệ thống bảo vệ người đi bộ (Pedestrian Protection)",
      enTitle: "Pedestrian Protection System",
      pdfRef: "32 - Pedestrian Protection System.pdf",
      tldr: "Đây là hệ thống AN TOÀN THỤ ĐỘNG (phân biệt với AEB hay đánh lái né tránh chủ động), sử dụng cảm biến ống áp suất và cảm biến gia tốc ở cản trước để nhận diện va chạm với người đi bộ, từ đó nâng nắp ca-pô (<100 ms) và/hoặc bung túi khí phủ kính chắn gió.",
      mnemonic: {
        title: "Ống áp suất + Gia tốc → Nâng ca-pô (<100 ms) + Túi khí kính lái",
        text: "Chỉ kích hoạt TẠI THỜI ĐIỂM VA CHẠM để giảm chấn thương đầu cho người đi bộ (khác AEB chủ động phanh tránh đâm)."
      },
      pipeline: {
        input: "Cảm biến gia tốc ngoại vi (đo hướng & mức lực va chạm) và cảm biến ống áp suất (ống silicone mềm + 2 cảm biến áp suất gắn sau cản trước).",
        process: "Bộ điều khiển túi khí ACU (dùng chung hoặc tách riêng với ACU trong xe) phân tích tín hiệu để xác nhận đúng va chạm với người đi bộ tại cản trước.",
        output: "Kích hoạt nâng nắp ca-pô lên một góc nghiêng chỉ trong < 100 mili-giây để hấp thụ năng lượng (Continental) và/hoặc bung túi khí bên ngoài phủ lên kính chắn gió (Volvo V40 ở dải 20–50 km/h)."
      },
      keyPoints: [
        {
          heading: "Phân biệt rõ với AEB và Evasive Steering Support",
          bullets: [
            "Hệ thống bảo vệ người đi bộ trong bài là hệ thống an toàn THỤ ĐỘNG, không nhằm mục đích phanh dừng xe hay đánh lái tránh va chạm (những chức năng đó thuộc về ADAS chủ động như AEB hoặc Evasive Steering Support).",
            "Mục tiêu: bảo vệ phần mềm yếu của cơ thể con người (đặc biệt là vùng đầu) khỏi va đập trực tiếp vào nắp ca-pô kim loại cứng/khối động cơ và kính chắn gió khi va chạm xảy ra."
          ]
        },
        {
          heading: "Phần cứng cốt lõi & Minh họa từ Bosch, Continental, Volvo",
          bullets: [
            "3 phần cứng chính (Bosch): (1) cảm biến gia tốc ngoại vi (peripheral acceleration sensor); (2) cảm biến ống áp suất (pressure tube sensor); (3) bộ điều khiển túi khí (ACU).",
            "Continental: dùng ống silicone mềm và hai cảm biến áp suất sau cản trước; khi hình nộm/người đi bộ va chạm ở mốc 0 ms, nắp ca-pô được nâng lên trong chưa đầy 100 mili-giây để hấp thụ năng lượng va chạm.",
            "Volvo V40 (dải tốc độ đô thị 20–50 km/giờ): kết hợp nâng nắp ca-pô đồng thời bung túi khí bên ngoài từ khe nắp ca-pô phủ lên kính chắn gió."
          ]
        }
      ],
      terms: [
        {
          en: "Pedestrian Protection System",
          vi: "Hệ thống bảo vệ người đi bộ",
          desc: "Hệ thống an toàn thụ động giảm chấn thương cho người đi bộ tại thời điểm xảy ra va chạm với đầu xe."
        },
        {
          en: "Pressure Tube Sensor",
          vi: "Cảm biến ống áp suất",
          desc: "Ống silicone mềm gắn sau cản trước nối với 2 cảm biến áp suất giúp nhận diện chính xác va chạm với chân người đi bộ."
        },
        {
          en: "External / Pedestrian Airbag",
          vi: "Túi khí bên ngoài cho người đi bộ",
          desc: "Túi khí bung ra từ khe nắp ca-pô phủ lên kính chắn gió (như trên Volvo V40 ở 20–50 km/h) để đỡ vùng đầu nạn nhân."
        }
      ],
      quickCheck: {
        q: "Trong thử nghiệm hệ thống bảo vệ người đi bộ của Continental, bộ phận nâng nắp ca-pô phải kích hoạt trong khoảng thời gian bao lâu kể từ thời điểm va chạm (0 ms) để kịp giảm chấn thương?",
        options: [
          "Khoảng 3 giây",
          "Khoảng 1–2 phút",
          "Chưa đầy 100 mili-giây (vài mili-giây)",
          "Chỉ kích hoạt sau khi xe dừng lại được 5 giây"
        ],
        answer: 2,
        explain: "Thời gian là yếu tố sống còn: ngay khi va chạm xảy ra ở mốc 0 ms, hệ thống phải nâng nắp ca-pô lên trong vài mili-giây (chưa đầy 100 ms) trước khi đầu nạn nhân đập xuống."
      }
    },
    {
      id: "l33",
      lectureNum: 33,
      title: "Hỗ trợ đánh lái né tránh (Evasive Steering Support)",
      enTitle: "Evasive Steering Support",
      pdfRef: "33 - Evasive Steering Support.pdf",
      tldr: "Evasive Steering Support (hay Evasive Steering Assist) dùng Radar tầm xa + Camera trước kết hợp Sensor Fusion để hỗ trợ mô-men trợ lực lái khi người lái bắt đầu đánh lái né vật cản ở cự ly quá gần mà phanh khẩn cấp AEB không kịp dừng.",
      mnemonic: {
        title: "AEB không kịp → Tài xế nhích lái → Hệ thống bơm mô-men né & trả thẳng",
        text: "LRR (250 m, ±4°) + Camera (60–100 m, có thể stereo 3D) → người lái khởi phát đánh lái → hệ thống tính quỹ đạo vòng qua và giữ quyền kiểm soát cho tài xế."
      },
      pipeline: {
        input: "Radar tầm xa phía trước (200–250 m, ±4°) và Camera trước (60–100 m, một số dùng stereo camera 3D) qua Sensor Fusion; tín hiệu đánh lái khởi phát từ người lái.",
        process: "Xác định nguy cơ va chạm quá gần không thể chỉ giải quyết bằng AEB; trong một phần nhỏ của giây, tính toán kích thước vật cản, quỹ đạo vòng tránh và mô-men xoắn trợ lực lái phù hợp.",
        output: "Cảnh báo hình ảnh/âm thanh và can thiệp mô-men xoắn vào hệ thống trợ lực lái trong khoảnh khắc ngắn để vòng qua vật cản (xe, xe buýt, người đi bộ, thân cây đổ) rồi lấy lại thẳng lái cho tài xế tiếp quản."
      },
      keyPoints: [
        {
          heading: "Tại sao cần Evasive Steering khi đã có AEB?",
          bullets: [
            "Nếu vật cản xuất hiện quá muộn ở cự ly cực ngắn (ví dụ xe buýt phía trước đột ngột phanh che khuất tắc đường, thân cây đổ ngay khúc cua trong rừng, hoặc người đi bộ bất ngờ băng qua), quãng đường phanh của AEB không đủ để dừng kịp hoặc phanh gấp trên cao tốc gây đâm đuôi dây chuyền.",
            "Khi đó, đánh lái vòng qua vật cản về vị trí an toàn hiệu quả hơn phanh thẳng."
          ]
        },
        {
          heading: "Cơ chế phối hợp người lái – hệ thống & Thách thức kỹ thuật",
          bullets: [
            "Cách vận hành (Ford & Mercedes-Benz): quá trình do chính người lái kích hoạt bằng cách chủ động xoay vô-lăng né tránh (theo bản năng hoặc quan sát). Hệ thống lập tức bổ sung mô-men trợ lực lái được điều tiết chính xác để tránh quá tay/thiếu lái, lách qua vật cản và trả thẳng lái ngay sau đó; người lái vẫn có thể can thiệp đè lên bất cứ lúc nào.",
            "Thách thức lớn: phải tính toán quỹ đạo mới theo thời gian thực trong tích tắc cho từng hình dạng/kích thước vật cản khác nhau, đồng thời phải kiểm tra khoảng trống an toàn ở làn bên cạnh để tránh lao vào xe đi tới (hướng nghiên cứu tiếp theo của Ford)."
          ]
        }
      ],
      prosCons: {
        pros: [
          "Cứu nguy trong các tình huống khoảng cách quá ngắn mà ngay cả AEB cũng không thể phanh dừng kịp.",
          "Giúp người lái không bị mất lái khi đánh lái gấp theo bản năng nhờ điều tiết mô-men trợ lực chính xác."
        ],
        cons: [
          "Bài toán tính toán quỹ đạo theo thời gian thực cực kỳ phức tạp vì mỗi vật cản và tình huống giao thông đều khác nhau.",
          "Tiềm ẩn rủi ro nếu làn bên cạnh có phương tiện đang tiến tới (cần giám sát khoảng trống xung quanh chính xác)."
        ]
      },
      terms: [
        {
          en: "Evasive Steering Support / Assist (ESA)",
          vi: "Hỗ trợ đánh lái né tránh",
          desc: "Công nghệ ADAS bổ sung mô-men xoắn trợ lực lái giúp người lái đánh lái vòng qua vật cản khi phanh không đủ."
        },
        {
          en: "Stereo Camera",
          vi: "Camera lập thể (3D)",
          desc: "Loại Camera có 2 ống kính cho phép quan sát chiều sâu không gian 3D, thường kết hợp Radar qua Sensor Fusion."
        },
        {
          en: "Steering Torque Intervention",
          vi: "Can thiệp mô-men xoắn trợ lực lái",
          desc: "Lực xoay vô-lăng bổ sung được tính toán tức thời để đưa xe đi đúng quỹ đạo vòng tránh và trả thẳng lái."
        }
      ],
      quickCheck: {
        q: "Trong hệ thống Evasive Steering Assist của Ford và Mercedes-Benz, ai là người khởi phát thao tác đánh lái né tránh trước khi hệ thống trợ lực can thiệp?",
        options: [
          "Xe tự động đánh lái sang làn ngược chiều ngay cả khi người lái đang giữ chặt vô-lăng đi thẳng",
          "Chính người lái chủ động hoặc theo bản năng bắt đầu xoay vô-lăng né tránh, sau đó hệ thống mới hỗ trợ mô-men trợ lực",
          "Cảm biến ống áp suất sau khi xe đã va chạm vào vật cản",
          "Hệ thống chỉ kích hoạt khi xe đang cài số lùi trong bãi đỗ"
        ],
        answer: 1,
        explain: "Quá trình được kích hoạt bởi chính người lái khi họ bắt đầu xoay vô-lăng để né vật cản; hệ thống sẽ bổ sung mô-men trợ lực lái chính xác theo quỹ đạo vòng tránh và người lái vẫn giữ quyền kiểm soát."
      }
    },
    {
      id: "l34",
      lectureNum: 34,
      title: "Tổng kết Phần 5: Toàn cảnh 12 Hệ thống ADAS & An toàn",
      enTitle: "Outro - Summary of Section 5",
      pdfRef: "34 - Outro.pdf",
      tldr: "Bài tổng kết điểm lại toàn bộ 12 hệ thống đã học trong Phần 5 (10 hệ thống ADAS và 2 hệ thống an toàn thụ động) về cảm biến đầu vào và cơ chế cảnh báo/chấp hành, trước khi chuyển sang Phần 6.",
      mnemonic: {
        title: "Quy luật Cảm biến theo Vùng không gian Phần 5",
        text: "Xa phía trước → LRR & Camera (ACC, FCW, ESA, IHC); 4 Góc & Cắt ngang → MRR/SRR (RCTA, VEA, FCTA, Turn, BSD); Sát quanh xe → Ultrasonic (Parking); Va chạm → Gia tốc/Ống áp suất (Occupant, Pedestrian)."
      },
      keyPoints: [
        {
          heading: "Bức tranh tổng thể 12 hệ thống Phần 5",
          bullets: [
            "10 hệ thống ADAS (chủ động/cảnh báo): ACC, RCTA, Vehicle Exit Alert, FCTA, FCW, Vehicle Turn Assistance, BSD, Parking Assistance System, Intelligent Head Light Control, Evasive Steering Support.",
            "2 hệ thống An toàn Thụ động (giảm chấn thương khi va chạm/nguy cơ cao): Occupant Protection System và Pedestrian Protection System.",
            "Xu hướng kiến trúc hiện đại: dùng chung cảm biến (như 2 Radar góc sau dùng chung cho RCTA, Vehicle Exit Alert và BSD; Radar trước + Camera trước dùng chung cho ACC, FCW, Evasive Steering) kết hợp Sensor Fusion và AI."
          ]
        }
      ],
      comparisonTable: {
        headers: ["STT & Hệ thống", "Cảm biến sử dụng chính", "Đầu ra / Hành động (Output / Action)"],
        rows: [
          ["1. ACC (Adaptive Cruise Control)", "Radar tầm xa (LRR) trước (±4°, 200–250 m); một số xe thêm Camera", "Điều khiển ga & phanh điện tử giữ tốc độ/headway; bản Stop & Go dừng 0 km/h và tự đi lại trong 2–3 giây"],
          ["2. RCTA (Rear Cross Traffic Alert)", "2 Radar góc sau (SRR/MRR, ±60°); kích hoạt khi cài số lùi (R)", "Cảnh báo mũi tên/đèn LED gương ngoài/âm thanh; một số xe tự động phanh tránh va chạm"],
          ["3. Vehicle Exit Alert", "2 Radar góc sau (MRR, 80–100 m); kích hoạt khi xe dừng + hé cửa (duy trì ~3 phút)", "Chỉ cảnh báo hình ảnh (dải LED cửa, LED gương) & âm thanh (không phanh/ga vì xe đã dừng)"],
          ["4. FCTA (Front Cross Traffic Alert)", "2 Radar góc trước (MRR, ±60°); xe chạy chậm ở số tiến (Mazda <10, Lexus ≤15 km/h)", "Cảnh báo mũi tên/HUD/màn hình toàn cảnh/âm thanh; có thể phanh khẩn cấp nếu cần"],
          ["5. FCW (Forward Collision Warning)", "Radar tầm xa (LRR) trước và/hoặc Camera trước (như Bosch)", "Cảnh báo 2 cấp (đèn/bíp), pre-charge phanh, phanh xung/phanh nhẹ, căng đai, chỉnh tựa đầu"],
          ["6. Vehicle Turn Assistance", "Radar tầm ngắn/trung (4 góc hoặc dưới gương) ± Camera trước (Audi)", "Cảnh báo âm thanh/LED và tự động phanh hoàn toàn khi rẽ phải gặp xe đạp hoặc rẽ trái gặp xe ngược chiều"],
          ["7. BSD (Blind Spot Detection)", "2 Radar góc sau (MRR), 4 Ultrasonic hông (Bosch 3 m) hoặc Camera hông", "Sáng/nhấp nháy LED gương, bíp âm thanh, rung vô-lăng; bản có AES tự đánh lái trả về làn cũ"],
          ["8. Parking Assistance System", "Dãy cảm biến Ultrasonic tầm ngắn (ví dụ 12 cảm biến: 6 trước + 6 sau) ± Camera", "Tìm chỗ trống; Bán tự động chỉ xoay vô-lăng; Tự động hoàn toàn điều khiển cả lái, ga và phanh"],
          ["9. Intelligent Head Light Control (IHC)", "Camera trước (~100 m) + thuật toán AI", "Tự chuyển pha/cốt, xoay góc chiếu theo khúc cua, tắt chọn lọc cụm LED chống chói xe ngược chiều"],
          ["10. Occupant Protection (Thụ động)", "Cảm biến giảm tốc/va chạm, ESC/ESP, Radar cản sau (PRE-SAFE PLUS)", "Căng đai khẩn cấp + load limiter, bung túi khí (~30 ms), đóng kính/cửa trời (VW), khóa phanh chống đâm sau"],
          ["11. Pedestrian Protection (Thụ động)", "Cảm biến gia tốc ngoại vi + cảm biến ống áp suất sau cản trước", "Nâng nắp ca-pô (<100 ms) hấp thụ lực và/hoặc bung túi khí ngoài phủ kính chắn gió (Volvo 20–50 km/h)"],
          ["12. Evasive Steering Support", "Radar tầm xa trước + Camera trước (hoặc Stereo 3D) qua Sensor Fusion", "Khi tài xế khởi phát đánh lái né vật cản quá gần, bổ sung mô-men trợ lực lái theo quỹ đạo vòng tránh"]
        ]
      },
      terms: [
        {
          en: "Shared Sensors / Sensor Reuse",
          vi: "Dùng chung cảm biến",
          desc: "Chiến lược dùng một cụm cảm biến (như 2 Radar góc sau cho RCTA, VEA, BSD) để tối ưu chi phí cho nhiều tính năng ADAS."
        },
        {
          en: "Active ADAS vs Passive Safety",
          vi: "ADAS chủ động vs An toàn thụ động",
          desc: "ADAS giúp tránh hoặc giảm nguy cơ va chạm trước khi đâm; an toàn thụ động bảo vệ giảm chấn thương khi va chạm xảy ra."
        }
      ],
      quickCheck: {
        q: "Trong 12 hệ thống đã học ở Phần 5, cặp hệ thống nào thuộc nhóm AN TOÀN THỤ ĐỘNG (giảm chấn thương khi va chạm, không phải ADAS tránh va chạm)?",
        options: [
          "ACC và FCTA",
          "BSD và Parking Assistance System",
          "Occupant Protection System và Pedestrian Protection System",
          "Intelligent Head Light Control và Evasive Steering Support"
        ],
        answer: 2,
        explain: "Bài 31 (Occupant Protection System) và Bài 32 (Pedestrian Protection System) là hai hệ thống an toàn thụ động nhằm giảm thiểu chấn thương tại thời điểm va chạm (hoặc chuẩn bị bảo vệ ngay trước va chạm)."
      }
    }
  ]
});
