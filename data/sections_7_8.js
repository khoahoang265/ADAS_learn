window.ADAS_DATA = window.ADAS_DATA || { sections: [], flashcards: [], quizzes: [], glossary: [] };

window.ADAS_DATA.sections.push(
  {
    id: "s7",
    order: 7,
    code: "Phần 7",
    title: "Kiểm thử hệ thống ADAS",
    enTitle: "ADAS Testing",
    icon: "🧪",
    color: "#0ea5e9",
    summary:
      "Tổng quan quy trình phát triển và kiểm thử ADAS (từ yêu cầu đến Agile/V-Model), phân loại kiểm thử trong nhà (Simulation, SIL, HIL, DIL) và kiểm thử ngoài trời trên đường thử chuyên dụng (dùng robot lái xe, mục tiêu mềm GST, bệ phóng VRU LaunchPad) trước khi thử nghiệm trên đường công cộng thực tế.",
    mindmap: [
      {
        label: "Quy trình & Phân loại (L46–L47)",
        children: [
          "Stakeholder (A) -> Nhà phát triển chức năng (B) -> Kiểm thử (C)",
          "Agile (Scrum, Kanban, XP) & V-Model",
          "Trong nhà (Indoor): Simulation -> SIL -> HIL -> DIL",
          "Ngoài trời (Outdoor): Đường thử chuyên dụng -> Đường thực tế"
        ]
      },
      {
        label: "Kiểm thử ảo & Trong vòng lặp (L48)",
        children: [
          "Simulation: CARLA, VTD, ADTF, ROS (tất cả đều ảo)",
          "SIL: Mã nhúng C/C++ thật qua wrapper trong môi trường ảo",
          "HIL: ECU thật + cảm biến giả (Vector DYNA4) hoặc Camera thật + ECU mềm (NI/IPG CarMaker)",
          "DIL: Người lái thật điều khiển trong mô phỏng (Claytex AEB)"
        ]
      },
      {
        label: "Kiểm thử trên đường thử (L49–L50)",
        children: [
          "Mục tiêu mềm: GST (xe giả xốp) & LaunchPad (VRU: xe đạp, trẻ em, xe máy)",
          "Robot lái xe (AB Dynamics): vô lăng, ga, phanh, côn & đồng bộ GPS",
          "Kịch bản: AEB (xe đạp, trẻ em, GST 50 km/h - 12 m), Highway Assist chuyển làn, đâm vỡ GST",
          "Đường thử kiểm soát chặt -> Cuối cùng mới ra thành phố thực tế"
        ]
      }
    ],
    lessons: [
      {
        id: "l46",
        lectureNum: 46,
        title: "Giới thiệu phần Kiểm thử ADAS",
        enTitle: "Intro - ADAS Testing",
        pdfRef: "46 - Intro.pdf",
        tldr: "Mở đầu Phần 7 giới thiệu lộ trình tìm hiểu cách các chức năng ADAS được kiểm chứng từ mô phỏng phần mềm đến đường thử thực tế với robot và thiết bị chuyên dụng.",
        mnemonic: {
          title: "3 chặng kiểm thử ADAS",
          text: "Ảo trước (Simulation/SIL) -> Bán thật trong lab (HIL/DIL) -> Đường thử thật (Test Track với robot & mục tiêu giả)."
        },
        keyPoints: [
          {
            heading: "Mục tiêu của Phần 7",
            bullets: [
              "Hiểu quy trình phát triển một chức năng ADAS và lý do cần nhiều tầng kiểm thử khác nhau.",
              "Nắm ưu điểm và vai trò của từng phương pháp kiểm thử trước khi đưa xe ra môi trường thực tế."
            ]
          },
          {
            heading: "Lộ trình 3 trụ cột kiểm thử trong phần này",
            bullets: [
              "Tổng quan phát triển chức năng ADAS và phân nhóm kiểm thử trong nhà vs ngoài trời.",
              "Các phương pháp thiên về phần mềm và phòng thí nghiệm: Simulation, Software-in-the-Loop (SIL), Hardware-in-the-Loop (HIL) và Driver-in-the-Loop (DIL) qua ví dụ công nghiệp.",
              "Kiểm thử trên đường thử chuyên dụng (sở hữu riêng hoặc thuê theo ngày) với kịch bản nguy hiểm sử dụng robot điều khiển xe và thiết bị mục tiêu giả."
            ]
          }
        ],
        terms: [
          {
            en: "SIL / HIL / DIL",
            vi: "Kiểm thử Phần mềm / Phần cứng / Người lái trong vòng lặp",
            desc: "Các cấp độ kiểm thử trong phòng thí nghiệm kết hợp dần thành phần thật vào môi trường mô phỏng."
          },
          {
            en: "Test Track / Proving Ground",
            vi: "Đường thử / Bãi thử chuyên dụng",
            desc: "Khu vực ngoài trời biệt lập do hãng xe tự sở hữu hoặc thuê chung để kiểm thử kịch bản ADAS an toàn và chính xác."
          }
        ],
        quickCheck: {
          q: "Theo bài giới thiệu L46, thiết bị nào thường được sử dụng khi kiểm thử các kịch bản ADAS nguy hiểm trên đường thử chuyên dụng?",
          options: [
            "Chỉ dùng người lái tình nguyện viên không qua đào tạo",
            "Robot lái xe và các thiết bị mục tiêu giả chuyên dụng",
            "Bắt buộc phải thử trực tiếp giữa dòng xe công cộng giờ cao điểm",
            "Chỉ kiểm tra bằng mắt thường mà không cần kịch bản thiết kế sẵn"
          ],
          answer: 1,
          explain: "Trong các bài kiểm thử nguy hiểm trên đường thử chuyên dụng, các công ty sử dụng robot và thiết bị máy móc/mục tiêu giả để thay thế con người và tránh hư hỏng xe thật."
        }
      },
      {
        id: "l47",
        lectureNum: 47,
        title: "Tổng quan về Kiểm thử ADAS",
        enTitle: "Testing of ADAS - Overview",
        pdfRef: "47 - Testing of ADAS - Overview.pdf",
        tldr: "Trình bày luồng phát triển chức năng ADAS (ví dụ ACC qua các công ty A, B, C), phương pháp Agile & V-Model, đồng thời phân tách 2 nhóm kiểm thử Trong nhà (Indoor) và Ngoài trời (Outdoor) cùng lợi ích của từng nhóm.",
        mnemonic: {
          title: "Quy tắc chi phí lỗi theo thời gian",
          text: "Lỗi tìm thấy càng sớm (Simulation/SIL) chi phí sửa càng rẻ; để lọt ra cuối dự án hoặc đường thật sẽ tốn kém gấp bội và dính trách nhiệm pháp lý."
        },
        pipeline: {
          input: "Yêu cầu sơ bộ từ Stakeholder (Công ty A: quản lý dự án, lãnh đạo, kỹ sư viết yêu cầu chức năng & phi chức năng để mời thầu)",
          process: "Phát triển chức năng & Hệ thống (Công ty B: Function Developers viết đặc tả chi tiết -> Đội Phần mềm + Đội Phần cứng cảm biến + System Integrators ghép nối; lặp theo Agile Scrum/Kanban/XP hoặc V-Model)",
          output: "Kiểm thử & Xác nhận (Công ty C: Test Engineers viết test cases -> Chạy Indoor: Simulation, SIL, HIL, DIL -> Chạy Outdoor: Đường thử chuyên dụng -> Cuối cùng là Đường công cộng có giấy phép)"
        },
        keyPoints: [
          {
            heading: "Luồng phát triển chức năng ADAS (ví dụ hệ thống ACC)",
            bullets: [
              "Công ty A (Stakeholder chính chi trả dự án): xây dựng yêu cầu chức năng và phi chức năng ban đầu để mời thầu.",
              "Công ty B (chuyên gia phát triển phần mềm/hệ thống ADAS): đội Function Developers chi tiết hóa đặc tả cảm biến, bộ xử lý, use cases; tiếp đó đội phần mềm, đội phần cứng (cảm biến) và đội tích hợp hệ thống (System Integrators) cùng triển khai.",
              "Công ty C (hoặc chính A/B tự làm): Test Engineers xây dựng ca kiểm thử (test cases), thực hiện kiểm thử phòng lab (SIL, HIL, DIL) rồi phối hợp đội lái chuyên nghiệp trên bãi thử.",
              "Quy trình không cứng nhắc kiểu Waterfall mà phổ biến dùng Agile (Scrum, Kanban, XP) để linh hoạt, kết hợp tư duy đối xứng phát triển-kiểm thử theo mô hình chữ V (V-Model)."
            ]
          },
          {
            heading: "Phân loại kiểm thử: Trong nhà (Indoor) vs Ngoài trời (Outdoor)",
            bullets: [
              "Indoor (Bước 1 - trên PC & phòng lab): Simulation -> SIL -> HIL (ECU thật trong vòng lặp ảo) -> DIL (tín hiệu người lái thật) / Vehicle-in-the-loop. Chi phí thấp hơn, phải đạt kết quả tốt mới chuyển sang bước 2.",
              "Outdoor (Bước 2 - chi phí cao hơn nhiều): chia làm Đường thử chuyên dụng (không có người dân, kiểm soát hoàn toàn) và Môi trường thực tế (đòi hỏi giấy phép chính quyền địa phương và tiềm ẩn trách nhiệm pháp lý nếu gây tai nạn chết người)."
            ]
          },
          {
            heading: "Lợi ích của kiểm thử trong nhà & lý do vẫn bắt buộc thử ngoài trời",
            bullets: [
              "Indoor giúp phát hiện lỗi từ giai đoạn sớm (tránh chi phí sửa cả phần mềm lẫn phần cứng ở cuối dự án), dễ đổi tham số tạo nhiều use cases và chạy hàng chục nghìn ca va chạm nguy hiểm với chi phí rất thấp.",
              "Khả năng tái sử dụng mô hình: mô hình xe chủ (ego vehicle), xe mục tiêu (target vehicle), Radar phía trước, đường và môi trường tạo cho ACC có thể chỉnh nhẹ tham số để tái sử dụng cho AEB.",
              "Indoor (đặc biệt HIL) cho phép kiểm thử ECU ADAS và cảm biến thật trước khi lắp lên xe thật.",
              "Outdoor vẫn bắt buộc vì môi trường thật có vô số tham số bất định không thể mô hình hóa hết trong lab; đường thử giúp tái tạo kịch bản với độ chính xác xác định (ví dụ lặp lại bài giảm tốc 10 km/h, 20 km/h, phanh khẩn cấp), sau đó thử thực tế tại thành phố là bước chốt cuối cùng."
            ]
          }
        ],
        prosCons: {
          pros: [
            "Indoor: Phát hiện lỗi sớm giúp giảm mạnh chi phí dự án, linh hoạt đổi tham số, chạy được hàng nghìn ca va chạm nguy hiểm an toàn và tái sử dụng mô hình (ACC -> AEB).",
            "Outdoor (Đường thử): Đánh giá hiệu năng trong thế giới thực với tham số bất định, đồng thời vẫn kiểm soát chặt chẽ không có xe đạp/người dân bất ngờ lọt vào."
          ],
          cons: [
            "Indoor: Không thể mô hình hóa 100% các tham số bất định của môi trường thực tế.",
            "Outdoor: Chi phí và công sức rất cao; thử trên đường công cộng đòi hỏi nhiều giấy phép chính quyền và mang rủi ro pháp lý nếu lỗi gây thương tích."
          ]
        },
        terms: [
          {
            en: "V-Model",
            vi: "Mô hình chữ V",
            desc: "Mô hình phát triển và kiểm thử phổ biến trong ngành ô tô, đối chiếu từng cấp đặc tả thiết kế với một cấp kiểm thử tương ứng."
          },
          {
            en: "Ego Vehicle / Target Vehicle",
            vi: "Xe chủ / Xe mục tiêu",
            desc: "Xe chủ là xe mang hệ thống ADAS đang kiểm thử; xe mục tiêu là xe đóng vai đối tượng tương tác (ví dụ chạy phía trước xe chủ)."
          },
          {
            en: "System Integrators",
            vi: "Nhóm tích hợp hệ thống",
            desc: "Đội ngũ chịu trách nhiệm ghép nối phần mềm, cảm biến và các thành phần phần cứng thành hệ thống ADAS hoàn chỉnh."
          }
        ],
        quickCheck: {
          q: "Vì sao các hãng xe vẫn phải thực hiện kiểm thử ngoài trời (Outdoor) dù đã kiểm thử rất kỹ bằng Simulation, SIL, HIL và DIL?",
          options: [
            "Vì phần mềm mô phỏng không thể chạy được thuật toán ACC hay AEB",
            "Vì môi trường thực tế có nhiều tham số bất định/chưa biết mà phòng thí nghiệm không thể mô hình hóa hết",
            "Vì kiểm thử ngoài trời luôn rẻ hơn và ít tốn thời gian hơn kiểm thử trên máy tính",
            "Vì kiểm thử trong nhà không thể tái sử dụng mô hình cảm biến giữa các chức năng"
          ],
          answer: 1,
          explain: "Kiểm thử ngoài trời là bắt buộc để đánh giá hiệu năng trong môi trường thực vì thế giới thực chứa nhiều tham số bất định không thể mô hình hóa hết trong phòng thí nghiệm."
        }
      },
      {
        id: "l48",
        lectureNum: 48,
        title: "Kiểm thử ADAS: Simulation, SIL, HIL và DIL",
        enTitle: "Testing of ADAS - Simulation, SIL, HIL, DIL",
        pdfRef: "48 - Testing of ADAS - Simulation, SIL, HIL, DIL.pdf",
        tldr: "Đi sâu vào 4 cấp độ kiểm thử trong vòng lặp: Simulation (100% ảo trên PC), SIL (chạy mã nhúng C/C++ thật qua wrapper), HIL (đưa ECU thật hoặc cảm biến thật vào vòng lặp thời gian thực trong lab) và DIL (người lái thật điều khiển xe trong môi trường mô phỏng).",
        mnemonic: {
          title: "Thứ tự thay 'ảo' bằng 'thật'",
          text: "Sim (Toàn ảo) -> SIL (Mã C/C++ thật) -> HIL (ECU hoặc Cảm biến thật) -> DIL (Người lái thật)."
        },
        pipeline: {
          input: "Tín hiệu đầu vào ảo từ môi trường/tệp ghi sẵn (recorded files) và mô hình cảm biến (ví dụ Long-Range Radar ảo) hoặc cảm biến thật (Camera trong HIL)",
          process: "Thuật toán ADAS xử lý logic & hợp nhất cảm biến (trên bản mẫu phần mềm, mã C/C++ qua wrapper trong SIL, hoặc nạp/flash trực tiếp vào ECU thật trong HIL)",
          output: "Lệnh chấp hành (góc đánh lái, mô-men xoắn, tăng/giảm tốc, nháy đèn LED, âm thanh cảnh báo hoặc hiển thị thực tế tăng cường) phản hồi ngược vào vòng lặp mô phỏng"
        },
        keyPoints: [
          {
            heading: "1. Kiểm thử Mô phỏng (Simulation - Môi trường ảo hoàn toàn)",
            bullets: [
              "Mọi thành phần đều nằm trên máy tính: mô hình người lái (vô lăng, phanh, ga, côn, cần số), cảm biến ảo (ví dụ Radar tầm xa), kịch bản giao thông, logic ADAS và đầu ra chấp hành.",
              "Công cụ phổ biến: CARLA (mã nguồn mở), VTD (Virtual Test Drive), ADTF (Automotive Data and Time-Triggered Framework), ROS (Robot Operating System).",
              "Ưu điểm lớn nhất là tạo mẫu nhanh (rapid prototyping): phát hiện sai sót -> sửa code -> biên dịch lại -> chạy thử ngay với tốc độ rất cao và an toàn tuyệt đối cho các ca tiến tới xe tự hành."
            ]
          },
          {
            heading: "2. Software-in-the-Loop (SIL)",
            bullets: [
              "Loại bỏ phần mềm mẫu chạy trên PC, chuyển đổi thuật toán sang mã nhúng C/C++ thương mại thực tế rồi gắn vào môi trường mô phỏng thông qua lớp bọc (wrapper).",
              "Bắt buộc thực hiện vì phần mềm nhúng sản xuất bị giới hạn bộ nhớ và tài nguyên khắt khe hơn PC rất nhiều, dễ phát sinh lỗi mà giai đoạn mô phỏng mẫu chưa thấy.",
              "Chưa cần ECU thật, cảm biến thật hay xe thật; cũng có các biến thể liên quan như MIL (Model-in-the-Loop) và PIL (Processor-in-the-Loop)."
            ]
          },
          {
            heading: "3. Hardware-in-the-Loop (HIL) - 2 kiến trúc công nghiệp tiêu biểu",
            bullets: [
              "Kiến trúc 1 (ví dụ Vector DYNA4 Studio): Môi trường, cảm biến và cơ cấu chấp hành là ảo; nhưng ECU là phần cứng thật đã được nạp (flash) phần mềm ADAS và chạy thời gian thực. ECU không thể phân biệt tín hiệu giả lập với tín hiệu cảm biến thật.",
              "Kiến trúc 2 (ví dụ NI kết hợp IPG CarMaker): Cảm biến (Camera thật) và thuật toán nhận thức/Sensor Fusion là thật, còn xe, mô phỏng restbus cho Radar và ECU mềm (soft ECU) là giả lập.",
              "Giúp kiểm thử riêng từng phần cứng mục tiêu trong phòng thí nghiệm trước khi lắp lên xe."
            ]
          },
          {
            heading: "4. Driver-in-the-Loop (DIL)",
            bullets: [
              "Người lái thật trực tiếp thao tác đầu vào (đánh lái, đạp ga/phanh) trong một môi trường hoàn toàn mô phỏng.",
              "Ví dụ demo từ Claytex kiểm thử AEB bằng DIL: dù người lái thật có cố đạp ga tăng tốc, hệ thống AEB trong mô phỏng vẫn kích hoạt phanh khẩn cấp để dừng xe đúng lúc."
            ]
          }
        ],
        comparisonTable: {
          headers: [
            "Phương pháp",
            "Thành phần THẬT",
            "Thành phần ẢO (Mô phỏng)",
            "Công cụ / Ví dụ trong bài",
            "Mục tiêu chính"
          ],
          rows: [
            [
              "Simulation (Mô phỏng ảo)",
              "Không có (100% phần mềm trên PC)",
              "Người lái, cảm biến, môi trường, giao thông, bản mẫu ADAS, chấp hành",
              "CARLA, VTD, ADTF, ROS",
              "Tạo mẫu nhanh (prototyping), sửa lỗi logic sớm, thử hàng loạt kịch bản"
            ],
            [
              "SIL (Software-in-the-Loop)",
              "Mã nhúng C/C++ thương mại (gắn qua wrapper)",
              "Cảm biến, môi trường, xe, cơ cấu chấp hành (chạy trên PC)",
              "Wrapper nhúng mã C/C++ vào trình mô phỏng",
              "Bắt lỗi giới hạn bộ nhớ/ràng buộc của mã nhúng trước khi có ECU thật"
            ],
            [
              "HIL (Hardware-in-the-Loop)",
              "ECU thật nạp phần mềm ADAS (kiến trúc Vector) HOẶC Camera + thuật toán nhận thức thật (kiến trúc NI/IPG)",
              "Môi trường, cảm biến giả & chấp hành giả (Vector); hoặc động lực học xe, restbus & soft ECU (NI/IPG)",
              "Vector DYNA4 Studio; NI + IPG CarMaker",
              "Kiểm thử phần cứng thật thời gian thực trong phòng lab như đang chạy trên xe"
            ],
            [
              "DIL (Driver-in-the-Loop)",
              "Người lái xe thật (thao tác vô lăng, ga, phanh)",
              "Xe, cảm biến, môi trường và hệ thống chấp hành",
              "Nghiên cứu điển hình Claytex kiểm thử AEB",
              "Đánh giá tương tác và phản ứng giữa người lái thật với chức năng ADAS"
            ]
          ]
        },
        terms: [
          {
            en: "Wrapper",
            vi: "Lớp bọc phần mềm",
            desc: "Thành phần trung gian dùng trong SIL để gắn mã nhúng C/C++ thực tế vào hệ thống mô phỏng thay cho bản mẫu phần mềm."
          },
          {
            en: "Restbus Simulation",
            vi: "Mô phỏng mạng bus còn lại",
            desc: "Kỹ thuật giả lập các thông điệp mạng xe (như tín hiệu Radar/ECU khác) để phần cứng thật hoặc khối Sensor Fusion hoạt động bình thường trong HIL."
          },
          {
            en: "Soft ECU",
            vi: "ECU mềm",
            desc: "Mô hình phần mềm giả lập hành vi của một bộ điều khiển ECU trong môi trường mô phỏng như IPG CarMaker."
          }
        ],
        quickCheck: {
          q: "Điểm khác biệt cốt lõi giữa kiểm thử Software-in-the-Loop (SIL) và kiểm thử Mô phỏng (Simulation) ban đầu là gì?",
          options: [
            "SIL bắt buộc phải có tài xế thật ngồi trên đường thử ngoài trời",
            "SIL thay bản mẫu phần mềm trên PC bằng mã nhúng C/C++ thực tế (qua wrapper) để kiểm tra trong mô phỏng",
            "SIL nạp trực tiếp phần mềm lên ECU vật lý và dùng Camera thật",
            "SIL loại bỏ hoàn toàn mô hình cảm biến và môi trường giao thông"
          ],
          answer: 1,
          explain: "Trong SIL, mọi thành phần xung quanh vẫn là mô phỏng trên PC nhưng phần mềm mẫu được thay thế bằng mã nhúng C/C++ thực tế thông qua lớp wrapper nhằm phát hiện lỗi do giới hạn bộ nhớ và ràng buộc nhúng."
        }
      },
      {
        id: "l49",
        lectureNum: 49,
        title: "Kiểm thử ADAS trên đường thử chuyên dụng",
        enTitle: "Testing of ADAS - On Test Tracks",
        pdfRef: "49 - Testing of ADAS - On Test Tracks.pdf",
        tldr: "Trình bày cách kiểm thử các chức năng ADAS liên quan đến va chạm trên đường thử chuyên dụng bằng mục tiêu mềm (GST, LaunchPad chở hình nộm VRU), robot lái xe tự động đồng bộ GPS và các kịch bản demo thực tế trước bước kiểm thử thành phố cuối cùng.",
        mnemonic: {
          title: "Bộ 3 bảo hộ trên đường thử va chạm",
          text: "GST (xe xốp vỡ ráp lại được) + LaunchPad (bệ chở VRU trẻ em/xe đạp/xe máy) + Robot lái xe đồng bộ GPS."
        },
        keyPoints: [
          {
            heading: "Lý do cần đường thử chuyên dụng & mục tiêu giả",
            bullets: [
              "Các hệ thống an toàn tiền va chạm (pre-crash safety) và tránh va chạm trước/sau đòi hỏi quỹ đạo cực kỳ chính xác giữa xe chủ (ego) và đối tượng mục tiêu.",
              "Nếu ADAS gặp lỗi trong bài thử va chạm, dùng 2 xe thật đâm nhau sẽ phá hủy xe và gây nguy hiểm cho người lái; vì vậy cần robot lái xe và mục tiêu mềm (soft targets)."
            ]
          },
          {
            heading: "Mục tiêu mềm & Hệ thống robot (ví dụ từ AB Dynamics)",
            bullets: [
              "Guided Soft Target (GST): vỏ xe giả bằng vật liệu xốp mềm đặt trên bệ robot phẳng cỡ lớn (bánh xe trên vỏ là đồ giả không quay); khi bị đâm sẽ vỡ thành nhiều mảnh và kỹ thuật viên có thể lắp ghép lại nhanh chóng để tái sử dụng nhiều lần.",
              "LaunchPad & Soft Pedestrian Target cho VRU (Vulnerable Road Users): một bệ robot di chuyển điều khiển từ xa có thể gắn thay đổi hình nộm người lớn, trẻ em, xe đạp hoặc xe gắn máy (bánh xe đạp/xe máy giả không quay).",
              "Robot lái xe (Driving Robots): gồm cơ cấu robot điều khiển bàn đạp ga, phanh (và côn/cần số nếu xe số sàn) cùng vành robot gắn chồng lên vô lăng thật. Tất cả chạy theo quỹ đạo phần mềm thiết lập sẵn và đồng bộ hóa thời gian GPS giữa nhiều xe/mục tiêu."
            ]
          },
          {
            heading: "Các kịch bản demo tiêu biểu trên đường thử",
            bullets: [
              "AEB với VRU xe đạp: xe đạp trên bệ LaunchPad bất ngờ lao ra trước mũi xe chủ (Volvo) và hệ thống AEB tự động phanh dừng.",
              "AEB với VRU trẻ em: xe chủ rẽ phải tại giao lộ trong khi hình nộm trẻ em bất ngờ băng ngang đường; so sánh trực tiếp kịch bản bật vs tắt ADAS.",
              "AEB với GST trên kịch bản cao tốc/quốc lộ: tốc độ kiểm soát 50 km/h, khoảng cách 12 m, GST phanh khẩn cấp và xe chủ (lái bằng robot để đảm bảo an toàn) tự động phanh khựng lại.",
              "Chuyển làn thời gian ngắn (Highway Assist SAE cấp 2+/3): robot điều khiển cả ngang (đánh lái) và dọc (ga/phanh) thực hiện vượt xe và quay về làn cũ (có người ngồi dự phòng khẩn cấp).",
              "Kiểm thử va chạm với GST: xe thật đâm trực diện làm GST vỡ tung rồi thu gom lắp lại; sau cùng khi mọi bài trên đường thử đạt chuẩn mới mang xe ra thành phố thực tế."
            ]
          }
        ],
        comparisonTable: {
          headers: [
            "Hạng mục / Kịch bản",
            "Thiết bị & Đối tượng sử dụng",
            "Mục tiêu & Thông số kiểm thử",
            "Mức kiểm soát / Rủi ro"
          ],
          rows: [
            [
              "AEB với VRU (Xe đạp / Trẻ em)",
              "Bệ LaunchPad gắn hình nộm xe đạp hoặc trẻ em + Xe chủ (lái thật hoặc robot)",
              "Kiểm tra xe tự phanh khi xe đạp lao ra hoặc trẻ em băng ngang lúc xe rẽ phải tại giao lộ",
              "Đường thử kiểm soát hoàn toàn; so sánh trạng thái bật/tắt ADAS an toàn"
            ],
            [
              "AEB với GST (Car-to-Car)",
              "Xe giả xốp GST trên bệ robot cỡ lớn + Xe chủ gắn robot lái xe",
              "Mô phỏng phanh khẩn cấp trên cao tốc/quốc lộ (ví dụ 50 km/h, khoảng cách 12 m)",
              "Không gây hại người lái; nếu va chạm thật xảy ra, GST vỡ và lắp lại tái sử dụng"
            ],
            [
              "Highway Assist (Chuyển làn ngắn)",
              "Xe thật gắn robot vô lăng + ga/phanh chạy quỹ đạo định sẵn đồng bộ GPS",
              "Kiểm tra điều khiển ngang & dọc khi vượt xe và trở lại làn (SAE Level 2+ / 3)",
              "Quỹ đạo chính xác tuyệt đối; có kỹ thuật viên ngồi dự phòng giành quyền kiểm soát"
            ],
            [
              "Đường thử chuyên dụng (Proving Ground)",
              "Sở hữu riêng hoặc thuê theo ngày; có GST, LaunchPad, robot lái xe",
              "Tái lập kịch bản nhiều lần với độ chính xác xác định; cô lập mọi yếu tố ngoại lai",
              "Môi trường khép kín, không có người dân, an toàn cao cho ca va chạm"
            ],
            [
              "Đường công cộng thực tế (Public Road)",
              "Xe thật hoàn chỉnh đã tích hợp ADAS và có người lái giám sát",
              "Đánh giá hiệu năng tổng thể trong điều kiện giao thông thành phố thực với biến số bất định",
              "Bước cuối cùng; cần giấy phép chính quyền và chịu trách nhiệm pháp lý nếu gây tai nạn"
            ]
          ]
        },
        terms: [
          {
            en: "GST (Guided Soft Target)",
            vi: "Mục tiêu mềm có dẫn hướng",
            desc: "Mô hình ô tô giả làm từ vật liệu xốp mềm đặt trên bệ robot điều khiển từ xa, có thể đâm vỡ và lắp ghép lại nhiều lần."
          },
          {
            en: "VRU (Vulnerable Road Users)",
            vi: "Người tham gia giao thông dễ bị tổn thương",
            desc: "Nhóm đối tượng gồm người đi bộ (người lớn, trẻ em), người đi xe đạp và xe gắn máy được gắn lên bệ LaunchPad khi thử nghiệm."
          },
          {
            en: "Driving Robot",
            vi: "Robot lái xe",
            desc: "Cơ cấu cơ khí gắn vào vô lăng và bàn đạp ga/phanh/côn giúp xe chạy chính xác theo quỹ đạo lập trình sẵn và đồng bộ GPS."
          }
        ],
        quickCheck: {
          q: "Trong kiểm thử AEB với mục tiêu mềm có dẫn hướng (GST), điều gì xảy ra nếu xe chủ thực sự đâm trúng chiếc GST?",
          options: [
            "Cả hai xe thật đều hỏng nặng và không thể tái sử dụng",
            "Chiếc GST vỡ thành nhiều mảnh xốp mềm và kỹ thuật viên có thể dễ dàng lắp ghép lại để dùng tiếp",
            "Bệ LaunchPad tự động phóng chiếc xe thật bay lên không trung",
            "Bắt buộc phải hủy bỏ toàn bộ dự án vì vi phạm luật giao thông công cộng"
          ],
          answer: 1,
          explain: "GST được chế tạo từ vật liệu xốp mềm đặt trên bệ robot phẳng; khi bị đâm sẽ vỡ rời từng mảnh nhưng dễ dàng lắp ráp lại nhanh chóng để tái sử dụng nhiều lần."
        }
      },
      {
        id: "l50",
        lectureNum: 50,
        title: "Tổng kết phần Kiểm thử ADAS",
        enTitle: "Outro - ADAS Testing",
        pdfRef: "50 - Outro.pdf",
        tldr: "Tóm tắt toàn bộ nội dung chính của Phần 7 từ luồng phát triển-kiểm thử, các cấp độ Simulation/SIL/HIL/DIL đến 5 màn trình diễn kiểm thử thực địa trên đường thử chuyên dụng trước khi chuyển sang phần tổng kết khóa học.",
        mnemonic: {
          title: "5 demo nhớ đời ở L49",
          text: "1. AEB Xe đạp -> 2. AEB Trẻ em -> 3. AEB GST -> 4. Chuyển làn ngắn -> 5. Đâm vỡ GST."
        },
        keyPoints: [
          {
            heading: "Hệ thống hóa kiến thức Phần 7",
            bullets: [
              "Quy trình phát triển chức năng ADAS và sơ đồ cây phân loại các phương pháp kiểm thử (Indoor vs Outdoor).",
              "Các phương pháp kiểm thử trong vòng lặp: Simulation, Software-in-the-Loop (SIL), Hardware-in-the-Loop (HIL) và Driver-in-the-Loop (DIL) cùng ví dụ thực tế công nghiệp.",
              "Kiểm thử trên đường thử chuyên dụng dùng robot bên trong xe và mục tiêu giả."
            ]
          },
          {
            heading: "5 màn trình diễn kiểm thử đường thử đã xem",
            bullets: [
              "AEB với mục tiêu xe đạp (VRU trên LaunchPad).",
              "AEB với hình nộm trẻ em bất ngờ băng qua đường tại giao lộ.",
              "AEB với Mục tiêu mềm có dẫn hướng (GST).",
              "Chuyển làn trong thời gian ngắn bằng robot lái xe.",
              "Kiểm thử va chạm trực tiếp làm vỡ GST để chứng minh khả năng tái sử dụng."
            ]
          }
        ],
        terms: [
          {
            en: "ADAS Testing Pipeline",
            vi: "Chuỗi kiểm thử ADAS",
            desc: "Lộ trình kiểm chứng tuần tự từ Simulation -> SIL -> HIL -> DIL -> Đường thử chuyên dụng -> Đường công cộng thực tế."
          }
        ],
        quickCheck: {
          q: "Nội dung nào sau đây KHÔNG nằm trong chuỗi 5 màn trình diễn kiểm thử thực địa được nhắc lại ở bài tổng kết L50?",
          options: [
            "AEB với mục tiêu xe đạp và hình nộm trẻ em",
            "AEB với Mục tiêu mềm có dẫn hướng (GST)",
            "Chuyển làn trong thời gian ngắn và kiểm thử va chạm với GST",
            "Kiểm thử hệ thống đỗ xe tự động dưới hầm ngầm nhiều tầng"
          ],
          answer: 3,
          explain: "L50 tổng kết đúng 5 màn trình diễn đã xem ở L49: AEB xe đạp, AEB trẻ em, AEB với GST, chuyển làn thời gian ngắn và kiểm thử va chạm với GST."
        }
      }
    ]
  },
  {
    id: "s8",
    order: 8,
    code: "Phần 8",
    title: "Tổng kết khóa học & Thực hành mở rộng",
    enTitle: "Wrap Up",
    icon: "🎓",
    color: "#8b5cf6",
    summary:
      "Lời chúc mừng hoàn thành toàn bộ phần lý thuyết ADAS, tổng hợp kho tài liệu tham khảo (bài báo khoa học, sách chuyên khảo, liên kết công nghiệp) và hướng dẫn lộ trình 7 hoạt động lập trình Python tùy chọn xây dựng dự án ADAS tích hợp từ Camera.",
    mindmap: [
      {
        label: "Tổng kết & Định hướng (L51)",
        children: [
          "Hoàn thành khóa học ADAS không yêu cầu lập trình bắt buộc",
          "Tùy chọn 7 bài thực hành Python/CV/ML/DL (không có lời giải mẫu, tự kiểm chứng bằng ground truth)",
          "Khóa học liên quan của giảng viên: Radar ô tô (Automotive Radar)"
        ]
      },
      {
        label: "Tài nguyên bổ sung (L52)",
        children: [
          "Slide tổng hợp link tải về dễ tra cứu",
          "Bài báo nghiên cứu (nhiều bài từ IEEE)",
          "2 sách trọng tâm: Handbook of Driver Assistance Systems & Machine Learning and Embedded Computing for ADAS",
          "Liên kết website các công ty trong ngành"
        ]
      },
      {
        label: "7 Hoạt động Python tùy chọn (L53)",
        children: [
          "1. Lane Detection (KITTI, nuScenes)",
          "2. Traffic Sign Recognition - TSR (CNN)",
          "3. Speed Limit Recognition (CNN + video thực tế)",
          "4. Object Detection (YOLOv3 lọc lớp đường bộ)",
          "5. Traffic Light Detection (4 lớp: Đỏ, Vàng, Xanh, Tắt)",
          "6. UI Instrument Cluster (PyQt, Tkinter, wxWidgets)",
          "7. Tích hợp OOP toàn bộ 6 module + đồng bộ video/GUI"
        ]
      }
    ],
    lessons: [
      {
        id: "l51",
        lectureNum: 51,
        title: "Chúc mừng hoàn thành khóa học",
        enTitle: "Congratulations",
        pdfRef: "None",
        tldr: "Chúc mừng học viên hoàn thành nội dung chính của khóa học ADAS, giới thiệu nhanh hai nội dung phụ trợ cuối khóa (Tài liệu tham khảo bổ sung và 7 bài thực hành lập trình Python tùy chọn) cùng khóa học về Radar ô tô của giảng viên.",
        mnemonic: {
          title: "Tinh thần của phần Wrap Up",
          text: "Lý thuyết đã trọn vẹn — Lập trình Python là tùy chọn để nâng tay nghề, tự đối chiếu kết quả thực tế (ground truth)."
        },
        keyPoints: [
          {
            heading: "Định hướng sau khi hoàn thành nội dung chính",
            bullets: [
              "Kiến thức trong khóa học phục vụ trực tiếp cho công việc trong ngành công nghiệp ô tô hoặc đồ án sinh viên.",
              "Các đường dẫn tài liệu gốc xuyên suốt khóa học luôn đính kèm ở thanh tài nguyên bên dưới mỗi bài giảng."
            ]
          },
          {
            heading: "Giới thiệu phần Tài nguyên & 7 Hoạt động lập trình tùy chọn",
            bullets: [
              "Khóa học hoàn toàn không bắt buộc biết trước Python, Computer Vision (thị giác máy tính), Machine Learning hay Deep Learning.",
              "Dành cho người muốn thực hành sâu: có 7 bài lập trình tập trung vào 4 mảng (Python, ML, DL, Computer Vision) xử lý ảnh từ Camera để trích xuất đặc trưng phục vụ ADAS.",
              "Đề bài được cung cấp không kèm lời giải mẫu vì học viên có thể tự kiểm chứng thuật toán bằng dữ liệu thực tế (ground truth).",
              "Giảng viên giới thiệu thêm khóa học bán chạy của mình về Radar ô tô (Automotive Radar) cho ai muốn đào sâu nguyên lý Radar."
            ]
          }
        ],
        terms: [
          {
            en: "Ground Truth",
            vi: "Dữ liệu thực tế chuẩn",
            desc: "Nhãn hoặc hình ảnh thực tế trong video/bộ dữ liệu dùng để tự đối chiếu và kiểm chứng độ chính xác của thuật toán mà không cần lời giải mẫu."
          },
          {
            en: "Computer Vision (CV)",
            vi: "Thị giác máy tính",
            desc: "Lĩnh vực trích xuất thông tin hữu ích từ hình ảnh hoặc video Camera phục vụ các chức năng ADAS."
          }
        ],
        quickCheck: {
          q: "Vì sao giảng viên không cung cấp sẵn lời giải mẫu (code solution) cho 7 hoạt động lập trình Python ở cuối khóa?",
          options: [
            "Vì khóa học không cho phép học viên chạy thử thuật toán trên máy tính cá nhân",
            "Vì 7 bài tập này bắt buộc phải nộp lên trường đại học để chấm điểm thi",
            "Vì học viên có thể tự kiểm chứng thuật toán trực quan bằng dữ liệu thực tế (ground truth)",
            "Vì ngôn ngữ Python không thể dùng để xử lý hình ảnh từ Camera ô tô"
          ],
          answer: 2,
          explain: "Giảng viên nhấn mạnh phần thực hành hoàn toàn tùy chọn, không chấm thi và không cần lời giải mẫu vì người học có thể tự kiểm chứng thuật toán thông qua dữ liệu thực tế (ground truth)."
        }
      },
      {
        id: "l52",
        lectureNum: 52,
        title: "Tài liệu tham khảo bổ sung",
        enTitle: "Additional References",
        pdfRef: "52 - Additional References.pdf",
        tldr: "Tổng hợp bộ slide tài nguyên tải về gồm các bài báo nghiên cứu (bao gồm nguồn IEEE), hai đầu sách chuyên khảo nổi bật về ADAS và Machine Learning/Embedded Computing, cùng các liên kết công nghiệp để tự đào sâu thêm.",
        mnemonic: {
          title: "3 nhóm tài nguyên L52",
          text: "1. Papers (IEEE & bài báo mở) + 2. Books (Handbook of Driver Assistance Systems & ML/Embedded for ADAS) + 3. Web Links."
        },
        keyPoints: [
          {
            heading: "Các bài báo nghiên cứu (Research Papers)",
            bullets: [
              "Slide PDF có thể tải trực tiếp để tra cứu toàn bộ đường dẫn và tên bài báo.",
              "Một số bài có link tải trực tiếp; các bài khác được ghi rõ tên bài báo và nguồn xuất bản để tìm kiếm trực tuyến.",
              "Lưu ý một số bài từ IEEE có thể yêu cầu quyền truy cập qua trường đại học hoặc công ty."
            ]
          },
          {
            heading: "Hai cuốn sách chuyên khảo được khuyến nghị",
            bullets: [
              "\"Handbook of Driver Assistance Systems\": cuốn sách tra cứu đồ sộ, bao quát rất nhiều chủ đề về hệ thống hỗ trợ người lái (có sẵn link tham khảo).",
              "\"Machine Learning and Embedded Computing for ADAS\": tập trung vào học máy và tính toán nhúng ứng dụng cho ADAS."
            ]
          },
          {
            heading: "Liên kết Internet bổ sung",
            bullets: [
              "Bao gồm danh sách đường dẫn từ nhiều công ty và tổ chức trong ngành công nghiệp ADAS để học viên tiếp tục tự khám phá."
            ]
          }
        ],
        terms: [
          {
            en: "Handbook of Driver Assistance Systems",
            vi: "Sổ tay Hệ thống Hỗ trợ Người lái",
            desc: "Tài liệu tham khảo quy mô lớn được giảng viên khuyến nghị để tra cứu chuyên sâu về các công nghệ ADAS."
          },
          {
            en: "Embedded Computing",
            vi: "Tính toán nhúng",
            desc: "Nền tảng phần cứng và phần mềm nhúng thực thi các thuật toán ADAS/Machine Learning trên xe."
          }
        ],
        quickCheck: {
          q: "Hai đầu sách chuyên khảo nào được giảng viên giới thiệu cụ thể trong bài Tài liệu tham khảo bổ sung (L52)?",
          options: [
            "\"Python Crash Course\" và \"Clean Code\"",
            "\"Handbook of Driver Assistance Systems\" và \"Machine Learning and Embedded Computing for ADAS\"",
            "\"Autonomous Driving with ROS\" và \"Vector HIL Manual\"",
            "\"Automotive Radar Basics\" và \"Euro NCAP Protocols\""
          ],
          answer: 1,
          explain: "Trong L52, giảng viên liệt kê hai cuốn sách lớn là \"Handbook of Driver Assistance Systems\" và \"Machine Learning and Embedded Computing for ADAS\"."
        }
      },
      {
        id: "l53",
        lectureNum: 53,
        title: "Hoạt động lập trình phát triển ADAS với Python (Tùy chọn)",
        enTitle: "Coding Activities for ADAS Development using Python",
        pdfRef: "53 - Coding Activities for ADAS Development using Python.pdf",
        tldr: "Hướng dẫn chi tiết 7 hoạt động lập trình Python/OpenCV/ML/DL tùy chọn liên kết thành một dự án ADAS hoàn chỉnh: từ phát hiện làn đường, biển báo, giới hạn tốc độ, vật thể (YOLOv3), đèn giao thông đến thiết kế cụm đồng hồ GUI và tích hợp OOP tổng thể.",
        mnemonic: {
          title: "Lộ trình 7 bước thành dự án ADAS Camera",
          text: "1. Làn (Lane) -> 2. Biển báo (TSR) -> 3. Tốc độ (Speed) -> 4. Vật thể (YOLOv3) -> 5. Đèn giao thông (4 lớp) -> 6. Cụm đồng hồ (GUI) -> 7. Gộp OOP."
        },
        pipeline: {
          input: "Video đường phố & bộ dữ liệu công khai (KITTI, nuScenes, YouTube, tập ảnh biển báo giao thông)",
          process: "5 module thị giác & AI (OpenCV Lane Detection, CNN cho TSR & Speed Limit, YOLOv3 lọc lớp đường bộ, nhận diện 4 trạng thái đèn giao thông)",
          output: "Ứng dụng tích hợp OOP chạy song song 2 cửa sổ: video đánh dấu đối tượng theo từng khung hình + GUI cụm đồng hồ (PyQt/Tkinter/wxWidgets) cập nhật thời gian thực"
        },
        keyPoints: [
          {
            heading: "Hoạt động 1–3: Làn đường, Biển báo (TSR) & Giới hạn tốc độ",
            bullets: [
              "Hoạt động 1 — Phát hiện làn đường (Lane Detection): tải video có vạch kẻ làn liên tục từ bộ dữ liệu công khai như KITTI hoặc nuScenes, nạp vào Python/OpenCV để phát hiện làn đường xuyên suốt video.",
              "Hoạt động 2 — Nhận diện biển báo giao thông (TSR): dùng bộ dữ liệu ảnh biển báo để xây dựng và huấn luyện mạng nơ-ron sâu dựa trên CNN, sau đó đánh giá (validation) và kiểm thử (testing).",
              "Hoạt động 3 — Nhận diện giới hạn tốc độ (Speed Limit Recognition): tách tập con biển báo giới hạn tốc độ (hoặc tải dataset riêng), huấn luyện CNN tương tự hoạt động 2 rồi kiểm thử trực tiếp trên video thực tế (YouTube hoặc dataset công khai)."
            ]
          },
          {
            heading: "Hoạt động 4–5: Phát hiện vật thể (YOLOv3) & Đèn giao thông",
            bullets: [
              "Hoạt động 4 — Phát hiện vật thể (Object Detection): tải trọng số và tệp cấu hình mô hình YOLOv3 vẽ khung bao (bounding box) trên ảnh đường phố; tùy chọn lọc giữ lại các lớp liên quan giao thông (ô tô, xe buýt, người đi bộ, xe đạp, đèn đường, biển báo giao thông...).",
              "Hoạt động 5 — Phát hiện đèn giao thông (Traffic Light Detection): dùng YOLOv3 trích xuất vùng ảnh đèn giao thông rồi đưa qua thuật toán nhận diện màu, hoặc huấn luyện trực tiếp CNN trên bộ dữ liệu đèn giao thông phân thành 4 lớp: Đỏ, Vàng, Xanh lá và Không hoạt động (tắt hoàn toàn)."
            ]
          },
          {
            heading: "Hoạt động 6–7: Giao diện cụm đồng hồ (GUI) & Tích hợp OOP tổng thể",
            bullets: [
              "Hoạt động 6 — Giao diện người dùng (UI/GUI): dùng PyQt, Tkinter hoặc wxWidgets thiết kế cụm đồng hồ (Instrument Cluster) giả lập gồm 2 đồng hồ hai bên và vùng trung tâm hiển thị trạng thái làn đường, biển báo, giới hạn tốc độ và đèn giao thông.",
              "Hoạt động 7 — Kết hợp và kiểm thử tổng thể: tạo dự án mới theo lập trình hướng đối tượng (OOP), tích hợp cả 6 hoạt động trên. Khi chạy video kiểm thử (ví dụ ở khung hình số 5 phát hiện biển giới hạn 30 hay 50), video đánh dấu nổi bật biển báo đồng thời cụm đồng hồ GUI tự động cập nhật con số tương ứng theo thời gian thực.",
              "Ghi chú: Toàn bộ dùng chủ yếu Python, OpenCV và thư viện ML/DL (nhưng người học tự do đổi ngôn ngữ/thư viện), hoàn toàn không chấm điểm hay thi cử."
            ]
          }
        ],
        comparisonTable: {
          headers: [
            "Hoạt động",
            "Nhiệm vụ kỹ thuật",
            "Công nghệ / Dữ liệu gợi ý",
            "Đầu ra kiểm chứng"
          ],
          rows: [
            [
              "1. Lane Detection",
              "Phát hiện liên tục vạch kẻ làn đường trên video",
              "Python, OpenCV; dữ liệu KITTI, nuScenes",
              "Đường kẻ làn được nhận diện chính xác xuyên suốt video"
            ],
            [
              "2. Traffic Sign Recognition (TSR)",
              "Phân loại biển báo giao thông",
              "Mạng nơ-ron sâu CNN (Train / Validation / Test)",
              "Mô hình phân loại đúng các loại biển báo"
            ],
            [
              "3. Speed Limit Recognition",
              "Nhận diện riêng biển báo giới hạn tốc độ",
              "CNN trên tập con biển tốc độ + video YouTube/công khai",
              "Nhận diện chính xác giá trị tốc độ (30, 50...) trong video"
            ],
            [
              "4. Object Detection",
              "Phát hiện vật thể & lọc lớp đường bộ",
              "YOLOv3 (tải weights/files hỗ trợ), Python",
              "Bounding box quanh ô tô, xe buýt, người đi bộ, xe đạp, biển báo..."
            ],
            [
              "5. Traffic Light Detection",
              "Xác định trạng thái đèn giao thông",
              "YOLOv3 + nhận diện màu hoặc CNN trực tiếp",
              "Phân biệt 4 lớp: Đỏ, Vàng, Xanh lá, Không hoạt động (tắt)"
            ],
            [
              "6. Instrument Cluster UI",
              "Thiết kế giao diện cụm đồng hồ xe",
              "PyQt, Tkinter, wxWidgets",
              "Dashboard giả lập hiển thị làn, biển báo, tốc độ, đèn"
            ],
            [
              "7. Tích hợp & Kiểm thử tổng thể",
              "Ghép module 1–6 thành một ứng dụng thống nhất",
              "Lập trình hướng đối tượng (OOP) trên IDE",
              "Video highlight đồng bộ thời gian thực với GUI cụm đồng hồ"
            ]
          ]
        },
        terms: [
          {
            en: "YOLOv3",
            vi: "Thuật toán phát hiện vật thể YOLOv3",
            desc: "Mô hình học sâu tiên tiến dùng trong Hoạt động 4 & 5 để phát hiện nhiều đối tượng và vẽ khung bao (bounding box) nhanh trên ảnh đường phố."
          },
          {
            en: "CNN (Convolutional Neural Network)",
            vi: "Mạng nơ-ron tích chập",
            desc: "Kiến trúc mạng nơ-ron sâu được gợi ý để huấn luyện, đánh giá và kiểm thử cho bài toán nhận diện biển báo, giới hạn tốc độ và trạng thái đèn giao thông."
          },
          {
            en: "Instrument Cluster UI",
            vi: "Giao diện cụm đồng hồ táp-lô",
            desc: "Cửa sổ GUI (xây dựng bằng PyQt, Tkinter, wxWidgets) hiển thị kết quả tổng hợp từ các thuật toán ADAS như xe thật."
          }
        ],
        quickCheck: {
          q: "Trong Hoạt động 5 (Phát hiện đèn giao thông) ở L53, mô hình phân loại cần nhận diện đủ 4 lớp trạng thái nào?",
          options: [
            "Đỏ, Vàng, Xanh lá và Đèn pha ô tô",
            "Đỏ, Vàng, Xanh lá và Không hoạt động (đèn tắt hoàn toàn)",
            "Rẽ trái, Đi thẳng, Rẽ phải và Dừng khẩn cấp",
            "Người đi bộ, Xe đạp, Xe buýt và Biển giới hạn tốc độ"
          ],
          answer: 1,
          explain: "Giảng viên chỉ rõ cần có 4 lớp cho bài toán đèn giao thông: Đỏ, Vàng, Xanh lá và một lớp Không hoạt động (inactive/tắt) vì thực tế có trường hợp đèn giao thông bị tắt hoàn toàn."
        }
      }
    ]
  }
);
