(function () {
  window.ADAS_DATA = window.ADAS_DATA || { sections: [] };

  window.ADAS_DATA.sections.push({
    id: "s6",
    order: 6,
    code: "Phần 6",
    title: "Hệ thống ADAS & An toàn (Phần II)",
    enTitle: "ADAS and Safety Systems - II",
    icon: "🚘",
    color: "#8b5cf6",
    summary:
      "Hoàn thiện bức tranh 21 hệ thống ADAS và an toàn qua 9 công nghệ trọng tâm ở Phần II: Nhận diện biển báo (TSR), Hỗ trợ giới hạn tốc độ, Cảnh báo & phòng tránh chệch làn (LDW/LDP/LKA), Quan sát toàn cảnh 360°, Giám sát người lái (DMS), Phát hiện buồn ngủ, Hỗ trợ phanh khẩn cấp (EBA/AEB), Chống bó cứng phanh (ABS) và Hỗ trợ ổn định khi có gió ngang (Cross Wind Assist).",
    mindmap: [
      {
        label: "Nhận thức đường & biển báo (Camera trước)",
        children: [
          "TSR (L36): Định vị + Phân loại CNN (Suzuki, Mercedes, Ford aging)",
          "Speed Limit Assist (L37): Hiển thị hoặc Active kết hợp ACC/DISTRONIC",
          "LDW / LDP / LKA (L38): Phát hiện vạch 60–100m, bỏ qua khi bật xi-nhan"
        ]
      },
      {
        label: "Quan sát quanh xe & Trong cabin",
        children: [
          "360° Surrounding View (L39): 4–6 Camera mắt cá (5–7m), Bird's Eye View",
          "DMS (L40): Camera cabin + AI/CV, theo dõi mắt, điện thoại, hút thuốc",
          "Drowsiness Detection (L41): Cảm biến góc lái (Bosch/VW >65km/h) hoặc Eye Tracking"
        ]
      },
      {
        label: "Phanh khẩn cấp & Ổn định thân xe",
        children: [
          "EBA / AEB (L42): LRR + Camera (Sensor Fusion), cảnh báo -> phanh xung -> phanh gấp",
          "ABS (L43): Không phải ADAS, phanh xung <=20 lần/giây giữ khả năng đánh lái",
          "Cross Wind Assist (L44): >80 km/h, phanh bánh phía gió thổi tới (ESP)"
        ]
      }
    ],
    lessons: [
      {
        id: "l35",
        lectureNum: 35,
        title: "Giới thiệu Phần 6: ADAS & An toàn (Phần II)",
        enTitle: "Intro",
        pdfRef: "35 - Intro.pdf",
        tldr: "Mở đầu Phần II về các hệ thống ADAS và an toàn, tiếp nối 12 hệ thống đã học ở Phần I để hoàn thiện tổng cộng 21 hệ thống xuyên suốt hai phần.",
        mnemonic: {
          title: "Ghi nhớ nhanh lộ trình 9 hệ thống Phần 6 (3 nhóm x 3)",
          text: "Ngoài xe (TSR – Tốc độ – Làn đường) + Quanh & Trong xe (360° – DMS – Buồn ngủ) + Phanh & Gió (EBA – ABS – Gió ngang)."
        },
        keyPoints: [
          {
            heading: "Bối cảnh nối tiếp Phần 5",
            bullets: [
              "Phần trước (Phần I) đã trình bày chi tiết 12 hệ thống ADAS và an toàn.",
              "Phần 6 (Phần II) tiếp tục giải thích thêm 9 hệ thống quan trọng còn lại, từ nhận diện môi trường, giám sát người lái đến phanh và ổn định thân xe."
            ]
          },
          {
            heading: "Danh sách 9 công nghệ sẽ tìm hiểu",
            bullets: [
              "Nhóm hỗ trợ thông tin & giữ làn: Nhận diện biển báo giao thông (TSR), Hỗ trợ giới hạn tốc độ, Cảnh báo và phòng tránh chệch làn đường (LDW).",
              "Nhóm quan sát & người lái: Quan sát toàn cảnh 360°, Hệ thống giám sát người lái (DMS), Phát hiện buồn ngủ (nhắc nghỉ ngơi uống trà/cà phê).",
              "Nhóm phanh & ổn định: Hỗ trợ phanh khẩn cấp (EBA - gần như trang bị nên có trên mọi xe), Chống bó cứng phanh (ABS) và Hỗ trợ ổn định khi có gió ngang (công nghệ khá mới, mới xuất hiện ở số ít hãng)."
            ]
          }
        ],
        terms: [
          {
            en: "ADAS (Advanced Driver Assistance Systems)",
            vi: "Hệ thống hỗ trợ lái xe nâng cao",
            desc: "Tập hợp các hệ thống điện tử hỗ trợ người lái giảm căng thẳng, phòng tránh tai nạn và nâng cao an toàn vận hành."
          },
          {
            en: "Cross Wind Assist",
            vi: "Hỗ trợ ổn định khi có gió ngang",
            desc: "Công nghệ mới đặt ở cuối chuỗi bài học Phần 6, giúp ổn định xe trước các cơn gió giật ngang bất ngờ."
          }
        ],
        quickCheck: {
          q: "Theo phần giới thiệu của Bài 35, sau khi học xong Phần I (12 hệ thống) và Phần II, khóa học sẽ hoàn thành tổng cộng bao nhiêu hệ thống?",
          options: [
            "15 hệ thống",
            "18 hệ thống",
            "21 hệ thống",
            "24 hệ thống"
          ],
          answer: 2,
          explain: "Phần I đã giới thiệu 12 hệ thống và Phần II (Phần 6) giới thiệu thêm 9 hệ thống (TSR, Speed Limit Assist, LDW, 360°, DMS, Drowsiness Detection, EBA, ABS, Cross Wind Assist), tổng cộng là 21 hệ thống."
        }
      },
      {
        id: "l36",
        lectureNum: 36,
        title: "Hệ thống nhận diện biển báo giao thông (TSR)",
        enTitle: "Traffic Sign Recognition System",
        pdfRef: "36 - Traffic Sign Recognition System.pdf",
        tldr: "TSR sử dụng Camera trước và mạng nơ-ron tích chập (CNN) qua hai bước định vị và phân loại để đọc biển báo quan trọng (tốc độ, cấm vượt, khu vực trẻ em...) và hiển thị lên táp-lô, giúp giảm mệt mỏi cho tài xế.",
        mnemonic: {
          title: "Quy trình 2 bước CNN của TSR: ĐỊNH rồi PHÂN",
          text: "Camera chụp 10–30 fps -> (1) Định vị (Localization) cắt đúng biển ở chiều xe chạy -> (2) Phân loại (Classifier CNN) đọc tên biển -> Hiển thị lên táp-lô."
        },
        pipeline: {
          input: "Môi trường phía trước xe (biển báo giao thông thuộc làn chạy & dải phân cách) thu qua Camera trước gắn phía trên kính chắn gió (10–30 fps), có thể kết hợp dữ liệu dẫn đường.",
          process: "Nhận thức phát hiện vùng biển báo (Localization/Định vị, loại bỏ biển chiều ngược lại), sau đó cắt vùng ảnh đưa vào mạng CNN đã huấn luyện theo từng quốc gia để phân loại (Classification/Nhận diện).",
          output: "Hiển thị biểu tượng biển báo liên quan (giới hạn tốc độ theo thời tiết, cấm vượt, cấm đỗ, hết hiệu lực...) lên cụm đồng hồ táp-lô hoặc màn hình trung tâm; cảnh báo nếu đi vào đường ngược chiều."
        },
        keyPoints: [
          {
            heading: "Vai trò và tính cấp thiết",
            bullets: [
              "Giảm căng thẳng và mệt mỏi khi phải liên tục tìm kiếm biển báo, đặc biệt tại khu vực mới lạ.",
              "Tránh bỏ sót biển quan trọng (cấm vượt, giới hạn tốc độ, cấm đỗ, khu vực có trẻ em vui chơi cần giảm tốc độ đi bộ), giảm nguy cơ bị phạt và tai nạn."
            ]
          },
          {
            heading: "Kiến trúc 2 giai đoạn với Deep Learning (CNN)",
            bullets: [
              "Biển báo thay đổi tùy theo từng quốc gia nên mô hình CNN phải được huấn luyện theo hệ thống biển báo của quốc gia đó.",
              "Giai đoạn 1 — Định vị (Localization): tìm vị trí biển báo trong khung hình rộng, tập trung vào làn cùng chiều và dải phân cách, bỏ qua biển của chiều ngược lại.",
              "Giai đoạn 2 — Phân loại (Classifier): cắt vùng ảnh đã định vị đưa vào mạng CNN đã huấn luyện sẵn để xác định lớp biển báo (ví dụ tốc độ trời mưa vs trời không mưa)."
            ]
          },
          {
            heading: "Triển khai thực tế của các hãng xe (OEM)",
            bullets: [
              "Suzuki: có thể nhận diện và hiển thị đồng thời nhiều biển báo (ví dụ giới hạn 60 km/h cùng biển cấm vượt) trên cụm đồng hồ.",
              "Mercedes: Camera trên kính chắn gió kết hợp quy định chung và dữ liệu dẫn đường (COMAND). Hiển thị 5 giây khi qua biển (hoặc liên tục nếu bật đồ họa hỗ trợ), đọc cả biển kèm điều kiện hạn chế và cảnh báo hình ảnh + âm thanh nếu rẽ vào đường ngược chiều.",
              "Ford: hiển thị giới hạn tốc độ, cấm vượt và biển hết hiệu lực; sử dụng thuật toán làm mờ theo thời gian (aging algorithm): biển mới sáng rõ, sau đó tối dần -> chuyển màu xám -> biến mất."
            ]
          }
        ],
        prosCons: {
          pros: [
            "Giảm tải quan sát và tránh bỏ lỡ biển báo khi giao thông phức tạp.",
            "Hỗ trợ cảnh báo kịp thời các lỗi nguy hiểm như đi ngược chiều (Mercedes) hoặc cập nhật hết hiệu lực (Ford)."
          ],
          cons: [
            "Phụ thuộc chuẩn biển báo từng quốc gia (cần huấn luyện lại theo địa phương).",
            "Suy giảm hiệu quả nếu biển báo bị bẩn/mờ, tầm nhìn kém hoặc Camera bị bẩn."
          ]
        },
        terms: [
          {
            en: "TSR (Traffic Sign Recognition)",
            vi: "Hệ thống nhận diện biển báo giao thông",
            desc: "Hệ thống ADAS đọc biển báo phía trước bằng Camera và hiển thị lên bảng đồng hồ."
          },
          {
            en: "CNN (Convolutional Neural Network)",
            vi: "Mạng nơ-ron tích chập",
            desc: "Thuật toán học sâu (Deep Learning) tích hợp trong xử lý Camera để định vị và phân loại biển báo."
          },
          {
            en: "Localization & Classification",
            vi: "Định vị & Phân loại",
            desc: "Hai bước nối tiếp trong TSR: tìm vị trí biển trong ảnh trước, sau đó cắt vùng ảnh để nhận dạng ý nghĩa biển."
          },
          {
            en: "Aging Algorithm",
            vi: "Thuật toán làm mờ theo thời gian",
            desc: "Cơ chế trên xe Ford làm biểu tượng biển báo mới sáng rõ rồi tối dần, xám dần và biến mất theo thời gian thực."
          }
        ],
        quickCheck: {
          q: "Trong hệ thống TSR của Ford, thuật toán làm mờ theo thời gian (aging algorithm) hoạt động như thế nào?",
          options: [
            "Chỉ hiển thị biển báo đúng 5 giây rồi chuyển sang menu trước đó",
            "Biển mới phát hiện hiển thị sáng rõ, sau đó tối dần, chuyển sang màu xám rồi biến mất hoàn toàn",
            "Tự động giảm tốc độ xe khi biển báo quá cũ",
            "Xóa mọi biển báo ngay khi xe vượt qua giao lộ tiếp theo"
          ],
          answer: 1,
          explain: "Theo minh họa của Ford trong bài 36, thuật toán aging hiển thị biển mới phát hiện sáng rõ, sau một lúc màu tối dần sang xám và biến mất để người lái nhận biết thay đổi theo thời gian thực (còn mốc 5 giây là trên hệ thống của Mercedes)."
        }
      },
      {
        id: "l37",
        lectureNum: 37,
        title: "Hệ thống hỗ trợ giới hạn tốc độ",
        enTitle: "Speed Limit Assist",
        pdfRef: "37 - Speed Limit Assist.pdf",
        tldr: "Là một nhánh con chuyên biệt của TSR tập trung vào biển giới hạn tốc độ; phiên bản thông thường chỉ hiển thị lên táp-lô, còn phiên bản chủ động (Active) có thể truyền tốc độ sang ACC/DISTRONIC để tự điều chỉnh vận tốc xe.",
        mnemonic: {
          title: "2 chế độ Hỗ trợ giới hạn tốc độ: Thụ động HIỂN vs Chủ động CHỈNH",
          text: "Thông thường (phổ biến): quét Camera -> hiển thị. Chủ động (Active): Camera + Bản đồ -> gửi tới ACC/DISTRONIC tự hạ/nâng tốc độ cài đặt."
        },
        pipeline: {
          input: "Khu vực phía trước xe thu qua Camera trước (phát hiện biển giới hạn tốc độ) và có thể bổ sung dữ liệu bản đồ / hệ thống dẫn đường để dự báo sớm.",
          process: "Phát hiện (định vị) và nhận diện (phân loại con số giới hạn trên biển — tương đối dễ do hình dạng biển gần giống nhau); ở hệ thống chủ động sẽ giao tiếp với hệ thống kiểm soát hành trình (ACC/DISTRONIC).",
          output: "Hiển thị mức giới hạn tốc độ lên cụm đồng hồ táp-lô; nếu ở chế độ chủ động (Active), tự động cập nhật tốc độ mục tiêu cho xe (ví dụ từ 90–100 km/h xuống 80 km/h)."
        },
        keyPoints: [
          {
            heading: "Vì sao tách riêng hỗ trợ giới hạn tốc độ?",
            bullets: [
              "Giới hạn tốc độ thay đổi liên tục theo khu vực địa lý (trong thành phố thường 40–50 km/h; ngoài đô thị/cao tốc có thể trên 100 km/h hoặc 150–200 km/h), theo ban ngày/ban đêm, loại phương tiện (xe con hạng nhẹ vs xe tải/thương mại hạng nặng) và khu vực nhạy cảm (trường học, khu dân cư).",
              "Bỏ lỡ biển tốc độ không chỉ gây tai nạn mà còn dẫn tới phạt tiền và trừ điểm trên giấy phép lái xe ở nhiều quốc gia."
            ]
          },
          {
            heading: "Cơ chế nhận diện & Mức độ phổ biến",
            bullets: [
              "Phân loại biển giới hạn tốc độ dễ hơn so với toàn bộ hệ thống biển báo vì hình dáng biển gần như đồng nhất, chỉ thay đổi con số ở giữa.",
              "Loại phổ biến nhất chỉ quét và hiển thị lên táp-lô; loại chủ động (Active Speed Limit Assist) tự điều chỉnh tốc độ xe nhưng hiện ít phổ biến hơn."
            ]
          },
          {
            heading: "Minh họa hãng xe: Mercedes-Benz & BMW",
            bullets: [
              "Mercedes-Benz (Active Speed Limit Assist): kết hợp Camera và dữ liệu dẫn đường (khi vào đô thị) rồi chuyển thông tin tới hệ thống giữ khoảng cách chủ động DISTRONIC. Nếu người lái đạp ga làm DISTRONIC chuyển sang thụ động, chỉ áp dụng các giới hạn cao hơn tốc độ đã cài.",
              "BMW (Operating System 7): mục Speed assistant -> Adjust automatically giúp Thông tin giới hạn tốc độ phối hợp trực tiếp với Kiểm soát hành trình chủ động (ACC) và dữ liệu bản đồ. Nhấn nút SET để quay về giá trị cài đặt gần nhất; hiển thị biểu tượng xanh lá khi cả hai đang bật."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Tiêu chí", "Hỗ trợ giới hạn tốc độ thông thường", "Hỗ trợ giới hạn tốc độ chủ động (Active)"],
          rows: [
            ["Mức độ phổ biến", "Phổ biến rộng rãi trên nhiều dòng xe", "Ít phổ biến hơn đáng kể"],
            ["Nguồn dữ liệu", "Chủ yếu Camera trước", "Camera trước kết hợp dữ liệu bản đồ / dẫn đường"],
            ["Hành động đầu ra", "Chỉ hiển thị mức giới hạn lên táp-lô", "Tự động gửi lệnh cho ACC / DISTRONIC điều chỉnh tốc độ xe"],
            ["Trách nhiệm tài xế", "Tài xế tự tăng/giảm ga phanh", "Vẫn thuộc về người lái (có thể ghi đè bằng bàn đạp ga)"]
          ]
        },
        terms: [
          {
            en: "Speed Limit Assist",
            vi: "Hỗ trợ giới hạn tốc độ",
            desc: "Phân hệ con của TSR chuyên phát hiện và thông báo/điều chỉnh theo biển giới hạn tốc độ."
          },
          {
            en: "Active Speed Limit Assist",
            vi: "Hỗ trợ giới hạn tốc độ chủ động",
            desc: "Phiên bản liên kết với ACC hoặc DISTRONIC để tự động điều chỉnh tốc độ tối đa của xe theo biển báo."
          },
          {
            en: "DISTRONIC",
            vi: "Hệ thống giữ khoảng cách chủ động (Mercedes-Benz)",
            desc: "Hệ thống kiểm soát hành trình thích ứng của Mercedes nhận tốc độ từ Active Speed Limit Assist để điều tiết vận tốc."
          }
        ],
        quickCheck: {
          q: "Theo ví dụ về Mercedes-Benz Active Speed Limit Assist, điều gì xảy ra nếu hệ thống DISTRONIC đã chuyển sang chế độ thụ động vì người lái đạp bàn đạp ga?",
          options: [
            "Hệ thống tự động phanh gấp để đưa xe về đúng biển báo mới",
            "Chỉ các giới hạn tốc độ cao hơn tốc độ đã cài đặt mới được áp dụng",
            "Camera trước sẽ tắt hoàn toàn chức năng nhận diện biển báo",
            "Hệ thống chuyển toàn bộ quyền điều khiển sang chế độ lùi"
          ],
          answer: 1,
          explain: "Bài 37 nêu rõ: khi DISTRONIC chuyển sang chế độ thụ động do người lái đạp bàn đạp ga, hệ thống chỉ áp dụng các giới hạn tốc độ cao hơn tốc độ đã cài đặt, và trách nhiệm duy trì tốc độ phù hợp vẫn thuộc về người lái."
        }
      },
      {
        id: "l38",
        lectureNum: 38,
        title: "Cảnh báo chệch làn đường (LDW)",
        enTitle: "Lane Departure Warning",
        pdfRef: "38 - Lane Departure Warning.pdf",
        tldr: "LDW dùng Camera trước phát hiện vạch kẻ làn đường (tới 60–100 m) để cảnh báo khi xe có xu hướng trôi khỏi làn mà người lái không bật đèn xi-nhan; phiên bản nâng cao có thêm đánh lái phòng tránh (LDP) hoặc giữ làn liên tục (LKA).",
        mnemonic: {
          title: "Phân biệt bộ ba làn đường: W - P - A",
          text: "LDW (Warning) = chỉ BÁO (đèn/bíp/rung); LDP (Prevention) = báo xong mới KÉO về tức thời; LKA (Assistance) = giữ xe đi GIỮA làn LIÊN TỤC."
        },
        pipeline: {
          input: "Vùng quan sát rộng phía trước xe (gồm làn hiện tại và làn bên cạnh) qua Camera gắn trên/gần gương chiếu hậu, kết hợp trạng thái đèn xi-nhan, vị trí và tốc độ xe.",
          process: "Phát hiện các vạch kẻ đường (liền/đứt, trắng/vàng/đỏ/xanh, đinh phân làn Botts' dots), xác định vùng không gian hợp lệ và kiểm tra xem xe có trôi ra ngoài một cách không chủ ý (không bật xi-nhan) hay không.",
          output: "Phát cảnh báo hình ảnh (LED/màn hình), âm thanh (tiếng bíp) hoặc xúc giác (rung vô-lăng/ghế). Ở bản phòng tránh/giữ làn sẽ tác động lực đánh lái hoặc phanh nhẹ."
        },
        keyPoints: [
          {
            heading: "Nguyên tắc 'Không chủ ý' & Cơ chế hoạt động",
            bullets: [
              "Khi người lái bật đèn xi-nhan trái hoặc phải để chuyển làn, hệ thống hiểu là có chủ ý và tạm ngắt cảnh báo.",
              "Nếu xe trôi khỏi làn khi không bật xi-nhan (do phân tâm, mệt mỏi, buồn ngủ), hệ thống kích hoạt cảnh báo để tránh va chạm với xe ngược chiều hoặc xe chạy song song."
            ]
          },
          {
            heading: "Nghiên cứu tình huống Bosch & Ngưỡng hoạt động Toyota",
            bullets: [
              "Bosch: thuật toán Camera phát hiện và phân loại vạch kẻ đường ở khoảng cách tới 60 m (tới 100 m khi tầm nhìn rất tốt), nhận diện cả vạch liền, vạch đứt, màu trắng/vàng/đỏ/xanh dương, đinh phân làn nổi (Botts' dots) và vạch nổi.",
              "Toyota (LDA trên TSS-P): hoạt động ở tốc độ trên ~32 dặm/giờ trên đường tương đối thẳng và bằng phẳng, nhận vạch trắng/vàng rõ nét. Trên màn hình đa thông tin, vạch để rỗng nếu chưa phát hiện được và tô đậm khi phát hiện rõ; có thể bổ sung Steering Assist tạo lực chỉnh lái ngắn."
            ]
          },
          {
            heading: "Mở rộng từ LDW sang Phòng tránh chệch làn và LKA",
            bullets: [
              "Phòng tránh chệch làn (Lane Departure Prevention): sau khi cảnh báo mà tài xế chưa phản ứng, hệ thống đánh lái ngược nhẹ (hoặc phanh nhẹ theo IIHS) để đưa xe về làn rồi trả lại quyền điều khiển.",
              "Hỗ trợ giữ làn (LKA): khác với phòng tránh chỉ can thiệp tức thời, LKA liên tục theo dõi và liên tục điều chỉnh vô-lăng trái/phải để giữ xe chạy đúng trong làn."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Hệ thống", "Cơ chế can thiệp", "Tính chất hoạt động", "Vai trò người lái"],
          rows: [
            ["LDW (Cảnh báo chệch làn)", "Âm thanh, hình ảnh, xúc giác (rung vô-lăng/ghế)", "Không can thiệp vô-lăng hay phanh", "Tự đánh lái điều chỉnh lại xe"],
            ["Lane Departure Prevention (Phòng tránh)", "Cảnh báo trước, sau đó đánh lái nhẹ hoặc phanh nhẹ", "Can thiệp tức thời khi sắp/đang chệch làn", "Nhận lại quyền lái ngay sau khi xe về làn"],
            ["LKA (Hỗ trợ giữ làn)", "Điều chỉnh vô-lăng sang trái/phải", "Giữ làn liên tục khi được kích hoạt", "Vẫn phải giám sát và nắm vô-lăng"]
          ]
        },
        terms: [
          {
            en: "LDW (Lane Departure Warning)",
            vi: "Cảnh báo chệch làn đường",
            desc: "Phát cảnh báo âm thanh/hình ảnh/xúc giác khi xe trôi khỏi làn mà không bật xi-nhan."
          },
          {
            en: "LKA (Lane Keep Assistance)",
            vi: "Hỗ trợ giữ làn đường",
            desc: "Liên tục điều chỉnh vô-lăng để giữ xe ổn định trong làn đường, khác với cơ chế can thiệp tức thời của phòng tránh chệch làn."
          },
          {
            en: "Botts' dots",
            vi: "Đinh phân làn nổi",
            desc: "Các nút/đinh nổi phản quang hoặc đánh dấu làn trên mặt đường mà thuật toán Camera của Bosch có thể phát hiện."
          },
          {
            en: "Haptic Warning",
            vi: "Cảnh báo xúc giác",
            desc: "Cảnh báo bằng rung vô-lăng hoặc rung ghế lái giúp tài xế phản ứng tức thì."
          }
        ],
        quickCheck: {
          q: "Điểm khác biệt cốt lõi giữa Hỗ trợ giữ làn đường (LKA) và Phòng tránh chệch làn đường (Lane Departure Prevention) theo Bài 38 là gì?",
          options: [
            "LKA chỉ phát cảnh báo âm thanh còn Phòng tránh chệch làn tự động phanh dừng hẳn",
            "Phòng tránh chệch làn chỉ can thiệp tức thời đưa xe trở lại làn rồi trả quyền lái, còn LKA liên tục điều chỉnh vô-lăng để giữ xe đi trong làn",
            "LKA sử dụng Radar tầm xa còn Phòng tránh chệch làn dùng cảm biến siêu âm",
            "Phòng tránh chệch làn hoạt động cả khi người lái bật đèn xi-nhan"
          ],
          answer: 1,
          explain: "Bài 38 nhấn mạnh: hệ thống phòng tránh chỉ can thiệp tức thời khi người lái không kịp phản ứng sau cảnh báo và trả lại quyền điều khiển khi xe về làn; trong khi LKA khi bật sẽ liên tục điều chỉnh vô-lăng trái/phải để giữ xe luôn trong làn."
        }
      },
      {
        id: "l39",
        lectureNum: 39,
        title: "Hệ thống quan sát toàn cảnh 360°",
        enTitle: "360° Surrounding View System",
        pdfRef: "39 - 360 Surrounding View System.pdf",
        tldr: "Ghép hình ảnh từ 4–6 Camera mắt cá quanh xe (phạm vi gần 5–7 m mỗi phía) qua bước căn chỉnh hình học và tổng hợp ảnh để tạo góc nhìn từ trên cao (Bird's Eye View) kèm đường dẫn hướng động hỗ trợ đỗ xe tốc độ chậm.",
        mnemonic: {
          title: "Công thức 360° của TI: 4–6 Mắt cá -> CHỈNH -> GHÉP -> CHIM BAY",
          text: "4–6 Camera fisheye (5–7 m) -> Căn chỉnh hình học (khử méo) -> Thuật toán tổng hợp -> Góc nhìn chim bay (Bird's Eye View) + vạch động."
        },
        pipeline: {
          input: "Không gian phạm vi gần xung quanh xe (tối đa 5–7 m mỗi phía) thu từ 4 đến 6 Camera góc rộng/ống kính mắt cá (trước, sau, hai bên thân hoặc hai gương chiếu hậu), kèm góc lái và vị trí cần số (D/R).",
          process: "Thực hiện 2 bước thị giác máy tính (theo TI): (1) Căn chỉnh hình học để khử độ méo ống kính mắt cá và quy chiếu về mặt phẳng từ trên cao; (2) Thuật toán tổng hợp ghép ảnh liền mạch và bù các điểm mù rất nhỏ.",
          output: "Hiển thị đa góc nhìn trên màn hình trung tâm/COMAND (toàn màn hình hoặc chia màn hình): Bird's Eye View, góc nhìn trước/sau/hông, đường dẫn hướng quỹ đạo vẽ động theo góc lái, chế độ móc kéo rơ-moóc và góc nhìn cắt ngang."
        },
        keyPoints: [
          {
            heading: "Cấu hình Camera và phạm vi quan sát",
            bullets: [
              "Sử dụng 4 đến 6 Camera bố trí ở đầu xe, đuôi xe và hai bên thân hoặc dưới hai gương chiếu hậu ngoài.",
              "Chỉ cần bao phủ phạm vi gần quanh xe tối đa khoảng 5–7 mét mỗi phía vì chủ yếu phục vụ xoay xở tốc độ chậm (đỗ xe, lùi, qua giao lộ khuất tầm nhìn, đi sát xe khác hoặc người đi bộ)."
            ]
          },
          {
            heading: "Kỹ thuật xử lý ảnh của Texas Instruments (TI)",
            bullets: [
              "Camera ống kính mắt cá (fisheye lens) có độ méo hình lớn ở ảnh đầu vào.",
              "Bước 1 — Căn chỉnh hình học (Geometric alignment): hiệu chỉnh độ méo và chuyển đổi các khung hình về cùng góc nhìn từ trên cao.",
              "Bước 2 — Thuật toán tổng hợp (Synthesis algorithm): ghép các ảnh đã hiệu chỉnh thành bức ảnh 360° hợp nhất, xử lý bù đắp các điểm mù nhỏ."
            ]
          },
          {
            heading: "Tính năng hiển thị & Minh họa BMW / Mercedes",
            bullets: [
              "Đường dẫn hướng quỹ đạo vẽ động: không tồn tại trên mặt đường, tự nghiêng/uốn theo góc đánh lái để dẫn hướng đỗ xe; ngoài ra có góc nhìn móc kéo rơ-moóc (trailer hitch view) và góc nhìn cắt ngang (cross-path view).",
              "BMW (Surround View): kết hợp Camera 360° với cảm biến siêu âm (Ultrasonic) của hỗ trợ đỗ xe, hiển thị vùng màu xanh/vàng và cảnh báo âm thanh cùng vạch vòng quay đỏ.",
              "Mercedes (COMAND): dùng 4 Camera (gắn riêng một Camera ở mũi xe thay vì dùng Camera TSR trên kính chắn gió, kết hợp 1 Camera lùi và 2 Camera gương). Kích hoạt bằng giữ nút 2 giây hoặc tự bật khi vào số R; hiển thị vạch dẫn hướng đỏ không được vượt quá."
            ]
          }
        ],
        terms: [
          {
            en: "Bird's Eye View",
            vi: "Góc nhìn từ trên cao",
            desc: "Hình ảnh giả lập nhìn thẳng từ trên xuống toàn bộ xe và khu vực 5–7 m xung quanh nhờ thị giác máy tính."
          },
          {
            en: "Fisheye Lens",
            vi: "Ống kính mắt cá",
            desc: "Loại ống kính góc siêu rộng dùng cho Camera 360°, cần khử méo bằng căn chỉnh hình học trước khi ghép ảnh."
          },
          {
            en: "Geometric Alignment & Synthesis",
            vi: "Căn chỉnh hình học & Tổng hợp ảnh",
            desc: "Hai bước cốt lõi trong kiến trúc Texas Instruments để khử méo và hợp nhất dữ liệu từ 4–6 Camera."
          },
          {
            en: "Dynamic Trajectory Guidelines",
            vi: "Đường dẫn hướng quỹ đạo vẽ động",
            desc: "Các vạch ảo hiển thị trên màn hình, tự uốn cong theo góc đánh lái thực tế để hỗ trợ lùi và đỗ xe."
          }
        ],
        quickCheck: {
          q: "Theo nghiên cứu tình huống của Texas Instruments (TI) trong Bài 39, vì sao cần bước 'căn chỉnh hình học' (geometric alignment) trước khi tổng hợp ảnh 360°?",
          options: [
            "Để tăng tầm nhìn của Camera lên trên 250 mét trên cao tốc",
            "Để hiệu chỉnh độ méo hình lớn của ống kính mắt cá và đưa các khung hình về cùng góc nhìn từ trên cao",
            "Để tự động điều khiển vô-lăng lùi vào chuồng mà không cần người lái",
            "Để chuyển đổi tín hiệu Camera thành sóng siêu âm đỗ xe"
          ],
          answer: 1,
          explain: "Camera dùng ống kính mắt cá (fisheye) tạo độ méo hình khá lớn ở ảnh đầu vào; bước căn chỉnh hình học giúp khử méo và quy chiếu tất cả khung hình về cùng góc nhìn từ trên cao trước khi thuật toán tổng hợp ghép thành ảnh hoàn chỉnh."
        }
      },
      {
        id: "l40",
        lectureNum: 40,
        title: "Hệ thống giám sát người lái (DMS)",
        enTitle: "Driver Monitoring System",
        pdfRef: "40 - Driver Monitoring System.pdf",
        tldr: "DMS chuyển hướng quan sát vào bên trong cabin bằng Camera hướng về khuôn mặt tài xế kết hợp AI & thị giác máy tính để phát hiện mất tập trung, buồn ngủ, dùng điện thoại, hút thuốc hoặc rời mắt khỏi mặt đường.",
        mnemonic: {
          title: "DMS = Camera TRONG cabin soi 3 thứ: MẶT – MẮT – TAY",
          text: "Mặt (Person ID, ngả đầu) – Mắt (nhắm mắt, liếc cửa sổ, điều khiển HMI) – Tay/Vật thể (cầm điện thoại, hút thuốc, dây an toàn)."
        },
        pipeline: {
          input: "Bên trong cabin xe (khuôn mặt, đôi mắt, cử chỉ, bàn tay và vật thể quanh tài xế) thu qua 1 (hoặc nhiều) Camera gắn gần cụm đồng hồ táp-lô hướng về người lái.",
          process: "ECU chạy phần mềm AI và thị giác máy tính: tạo khung bao (bounding box) khuôn mặt/mắt, theo dõi hướng nhìn nhãn cầu, độ mở mí mắt, hành vi bất thường (dùng điện thoại, hút thuốc, không thắt dây an toàn) so với trạng thái chuẩn.",
          output: "Phát cảnh báo âm thanh, hình ảnh hoặc xúc giác để kéo lại sự tập trung (can thiệp trực tiếp vào xe rất hiếm); đồng thời hỗ trợ cá nhân hóa (Person ID) và điều khiển HMI bằng ánh mắt."
        },
        keyPoints: [
          {
            heading: "Nguyên nhân tai nạn & Mức độ suy giảm phản xạ",
            bullets: [
              "Tai nạn thường xuất phát từ phân tâm (điện thoại, tin nhắn, nói chuyện, uống cà phê), mệt mỏi/thiếu ngủ hoặc rượu bia/chất kích thích làm tăng thời gian phản xạ.",
              "Theo biểu đồ mức độ phân tâm/phản xạ trong bài: lái xe ở ngưỡng nồng độ cồn làm chậm 13%, chất kích thích như cần sa làm chậm 21%, còn nói chuyện điện thoại ngay cả ở chế độ rảnh tay làm chậm tới 27%."
            ]
          },
          {
            heading: "Kiến trúc NXP / Bosch và tính năng mở rộng",
            bullets: [
              "Bosch: Camera thu ảnh khuôn mặt gửi tới ECU chạy mô hình AI & thị giác máy tính đã huấn luyện để nhận diện bất thường và phát cảnh báo tới bộ chấp hành/hệ thống ngoài.",
              "NXP: ngoài cảnh báo mệt mỏi và mất tập trung, DMS còn nhận diện danh tính người lái để khôi phục cài đặt cá nhân và cho phép điều khiển giao diện người dùng (HMI) bằng ánh mắt."
            ]
          },
          {
            heading: "Minh họa thực tế từ Cipia",
            bullets: [
              "Camera tự tạo bounding box quanh khuôn mặt và theo dõi riêng mắt trái, mắt phải (độ mở mí mắt, hướng nhìn — phát hiện ngay khi nhãn cầu liếc ra cửa sổ bên).",
              "Theo dõi liên tục hàng loạt thuộc tính theo thời gian thực: trạng thái Camera, Person ID, FPS, thắt dây an toàn, cầm điện thoại, hút thuốc (đổi màu biểu tượng + phát âm thanh) và trạng thái ngủ gật."
            ]
          }
        ],
        terms: [
          {
            en: "DMS (Driver Monitoring System)",
            vi: "Hệ thống giám sát người lái",
            desc: "Hệ thống dùng Camera hướng vào người lái và AI/CV để giám sát sự tỉnh táo, hướng nhìn và hành vi trong cabin."
          },
          {
            en: "Bounding Box",
            vi: "Khung bao đối tượng",
            desc: "Khung giới hạn do thuật toán phát hiện vật thể tạo quanh khuôn mặt hoặc đôi mắt để theo dõi trạng thái."
          },
          {
            en: "HMI (Human-Machine Interface)",
            vi: "Giao diện người - máy",
            desc: "Hệ thống hiển thị/điều khiển trên xe; DMS của NXP có thể hỗ trợ chọn vùng HMI tự động nhờ ánh mắt."
          }
        ],
        quickCheck: {
          q: "Theo biểu đồ thời gian phản xạ / mức độ phân tâm được trình bày trong Bài 40, hành vi nào sau đây làm chậm phản xạ tới 27%?",
          options: [
            "Lái xe ở ngưỡng nồng độ cồn (13%)",
            "Sử dụng điện thoại ở chế độ rảnh tay (27%)",
            "Sử dụng cần sa hoặc chất kích thích tương tự (21%)",
            "Điều chỉnh điều hòa trên bảng điều khiển trung tâm"
          ],
          answer: 1,
          explain: "Biểu đồ trong Bài 40 chỉ ra: ngưỡng nồng độ cồn làm chậm 13%, cần sa/chất kích thích tương tự làm chậm 21%, và nói chuyện điện thoại ngay cả khi dùng chế độ rảnh tay làm chậm tới 27%."
        }
      },
      {
        id: "l41",
        lectureNum: 41,
        title: "Hệ thống phát hiện buồn ngủ của tài xế",
        enTitle: "Driver Drowsiness Detection",
        pdfRef: "41 - Driver Drowsiness Detection.pdf",
        tldr: "Chuyên biệt phát hiện tình trạng mệt mỏi và cơn ngủ gật chớp nhoáng (microsleep) qua hai hướng chính: cảm biến góc lái/hành vi vận hành (Bosch, VW >65 km/h) hoặc theo dõi nhãn cầu/vùng ROI mắt bằng Camera DMS (30 fps), nhắc tài xế nghỉ ngơi uống trà/cà phê.",
        mnemonic: {
          title: "2 cách bắt cơn buồn ngủ: VÔ-LĂNG lạng hay MẮT nhắm",
          text: "Cách 1: Cảm biến góc lái + bàn đạp (>65 km/h VW) bắt lỗi đánh lái bất thường. Cách 2: Camera 30 fps cắt ROI đôi mắt -> Eye Tracking -> Cảnh báo tách cà phê!"
        },
        pipeline: {
          input: "Tín hiệu cảm biến góc lái, thao tác bàn đạp, gia tốc ngang (cách gián tiếp) HOẶC chuỗi khung hình khuôn mặt tài xế ở tốc độ 30 fps từ Camera trong xe (cách trực tiếp thuộc DMS).",
          process: "Phân tích mẫu đánh lái bất thường/trệch làn (cách 1) HOẶC tiền xử lý ảnh -> trích xuất vùng quan tâm (ROI) là đôi mắt -> tạo bounding box -> theo dõi nhãn cầu (eye tracking) và độ mở mắt để kết luận buồn ngủ (cách 2).",
          output: "Hiển thị cảnh báo hình ảnh + âm thanh trên bảng đồng hồ (ví dụ thông báo 'Müdigkeit erkannt / Bitte Pause' kèm biểu tượng tách cà phê/trà trên xe VW) và lặp lại nếu không nghỉ."
        },
        keyPoints: [
          {
            heading: "Nguy cơ mệt mỏi & Ngủ gật chớp nhoáng (Microsleep)",
            bullets: [
              "Mệt mỏi do hành trình dài, thiếu ngủ ngày hôm trước hoặc dùng thuốc/rượu bia gây ra những cơn ngủ gật chớp nhoáng cực kỳ nguy hiểm.",
              "Tài xế thường không tự nhận thức được mình đang mất tỉnh táo nên hệ thống cần kích hoạt cảnh báo kịp thời."
            ]
          },
          {
            heading: "Hai phương pháp triển khai chính",
            bullets: [
              "Phương pháp 1 — Cảm biến góc lái (ví dụ Bosch): giám sát liên tục hành vi đánh lái; khi buồn ngủ xe không giữ ổn định trong làn mà lệch trái/phải bất thường.",
              "Phương pháp 2 — Camera theo dõi mắt (thuộc DMS, ~30 fps): thu ảnh -> tiền xử lý -> trích xuất ROI đôi mắt -> tạo bounding box -> eye tracking & kiểm tra mắt mở/nhắm."
            ]
          },
          {
            heading: "Minh họa hệ thống phát hiện mệt mỏi của Volkswagen (VW)",
            bullets: [
              "Hoạt động ở tốc độ trên 65 km/h, đánh giá hành vi đánh lái, thao tác bàn đạp và gia tốc ngang.",
              "Khi phát hiện giảm tập trung: phát âm thanh và hiện cảnh báo tiếng Đức 'Müdigkeit erkannt' (đã phát hiện mệt mỏi) và 'Bitte Pause' (vui lòng nghỉ ngơi) kèm biểu tượng tách cà phê/trà.",
              "Nếu tài xế không nghỉ ngơi trong vòng 15 phút tiếp theo, cảnh báo sẽ được lặp lại."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Tiêu chí", "Hệ thống Giám sát Người lái (DMS - L40)", "Phát hiện Buồn ngủ (Drowsiness Detection - L41)"],
          rows: [
            ["Phạm vi mục tiêu", "Giám sát toàn diện hành vi & trạng thái tài xế (mất tập trung, điện thoại, hút thuốc, dây an toàn, danh tính, HMI)", "Tập trung chuyên biệt vào mệt mỏi và cơn ngủ gật chớp nhoáng (microsleep)"],
            ["Cảm biến sử dụng", "Chủ yếu Camera trong cabin hướng mặt tài xế + ECU chạy AI/CV", "Cảm biến góc lái / bàn đạp / gia tốc ngang HOẶC tận dụng Camera ROI đôi mắt từ DMS"],
            ["Thông số kỹ thuật nổi bật", "Bounding box mặt & mắt trái/phải, Person ID, hướng nhìn", "Ngưỡng tốc độ >65 km/h (VW), trích xuất ROI mắt ở 30 fps, theo dõi nhãn cầu"],
            ["Thông điệp đầu ra điển hình", "Cảnh báo mất tập trung, vi phạm cầm điện thoại/hút thuốc, khôi phục cài đặt", "Khuyên dừng xe nghỉ ngơi, biểu tượng tách trà/cà phê (lặp lại sau 15 phút ở VW)"]
          ]
        },
        terms: [
          {
            en: "Microsleep",
            vi: "Ngủ gật chớp nhoáng",
            desc: "Cơn thiếp đi rất ngắn không kiểm soát khi lái xe đường dài hoặc thiếu ngủ, dễ dẫn đến tai nạn nghiêm trọng."
          },
          {
            en: "ROI (Region of Interest)",
            vi: "Vùng quan tâm",
            desc: "Vùng đôi mắt được cắt lọc từ toàn bộ ảnh khuôn mặt sau tiền xử lý để theo dõi nhãn cầu và độ mở mí mắt."
          },
          {
            en: "Steering Angle Sensor",
            vi: "Cảm biến góc lái",
            desc: "Cảm biến (ví dụ của Bosch) đo thao tác đánh lái nhằm phát hiện dao động bất thường do buồn ngủ."
          }
        ],
        quickCheck: {
          q: "Theo minh họa về hệ thống phát hiện mệt mỏi của Volkswagen (VW) ở Bài 41, hệ thống bắt đầu đánh giá hành vi lái ở ngưỡng tốc độ nào và lặp lại cảnh báo sau bao lâu nếu tài xế chưa nghỉ?",
          options: [
            "Trên 30 km/h; lặp lại sau 5 phút",
            "Trên 50 km/h; lặp lại sau 10 phút",
            "Trên 65 km/h; lặp lại sau 15 phút",
            "Trên 80 km/h; lặp lại sau 30 phút"
          ],
          answer: 2,
          explain: "Video minh họa VW trong Bài 41 cho biết ở tốc độ trên 65 km/h hệ thống sẽ phân tích đánh lái, bàn đạp, gia tốc ngang; nếu đã cảnh báo mà tài xế không nghỉ trong 15 phút tiếp theo, cảnh báo sẽ lặp lại."
        }
      },
      {
        id: "l42",
        lectureNum: 42,
        title: "Hỗ trợ phanh khẩn cấp (EBA / AEB)",
        enTitle: "Emergency Brake Assist",
        pdfRef: "42 - Emergency Brake Assist.pdf",
        tldr: "EBA/AEB dùng Radar tầm xa (LRR) đơn lẻ hoặc kết hợp Camera trước (Sensor Fusion) để giám sát phía trước; khi nguy cơ va chạm tăng cao sẽ cảnh báo trước, giật phanh một phần/tăng trợ lực phanh và tự động phanh dừng xe nếu tài xế không phản ứng.",
        mnemonic: {
          title: "4 nấc thang EBA Bosch: SẴN -> BÁO -> NHẤP -> ĐẠP",
          text: "(1) Chuẩn bị sẵn hệ thống phanh -> (2) Cảnh báo âm thanh/hình ảnh -> (3) Giật phanh xung một phần / tăng áp suất nếu đạp yếu -> (4) Phanh khẩn cấp dừng hẳn."
        },
        pipeline: {
          input: "Môi trường phía trước xe (xe chạy/xe dừng, người đi bộ, xe đạp, động vật, xe tạt đầu hoặc cắt ngang giao lộ) thu qua Radar tầm xa LRR (~250 m) và/hoặc Camera trước (~100 m góc rộng).",
          process: "Hợp nhất dữ liệu (Sensor Fusion), phát hiện đối tượng, đo tốc độ, khoảng cách và hướng di chuyển; đánh giá khả năng phanh an toàn (ví dụ >30 km/h ở Bosch) để quyết định mức cảnh báo hoặc can thiệp phanh.",
          output: "Cảnh báo âm thanh/hình ảnh/haptic -> phanh một phần (giật nhẹ) hoặc tăng áp suất hỗ trợ khi tài xế đạp phanh chưa đủ lực -> tự động phanh khẩn cấp dừng hẳn xe nếu không có phản ứng."
        },
        keyPoints: [
          {
            heading: "Các tình huống khẩn cấp điển hình",
            bullets: [
              "Xe phía trước phanh/dừng đột ngột; xe khác tạt đầu cắt ngang thu hẹp khoảng cách phanh an toàn.",
              "Trẻ em/người lớn bất ngờ bước ra (từ đường nhánh hoặc bị che khuất giữa hai xe đỗ), động vật lao ra từ rừng cây, hoặc đối tượng cắt ngang tại ngã tư."
            ]
          },
          {
            heading: "Cấu hình cảm biến & Vùng quan sát",
            bullets: [
              "Biến thể 1: chỉ dùng Radar tầm xa (LRR) gắn phía trước (vùng quan sát xa tới khoảng 250 m).",
              "Biến thể 2: kết hợp Radar trước (xa ~250 m) và Camera trước (góc rộng hơn, xa ~100 m) qua Sensor Fusion để nhận thức toàn diện hơn (bao gồm cả người đi bộ và xe đạp)."
            ]
          },
          {
            heading: "Nghiên cứu điển hình Bosch & Renault Clio",
            bullets: [
              "Bosch (khi tốc độ >30 km/h và khoảng cách nguy hiểm): chuẩn bị sẵn hệ thống phanh -> cảnh báo âm thanh/hình ảnh -> giật phanh ngắn một phần để giảm tốc & tạo thời gian phản ứng (hoặc tăng áp suất nếu tài xế đạp phanh chưa đủ mạnh) -> kích hoạt phanh khẩn cấp.",
              "Renault Clio (Active Emergency Braking): tự động bật mỗi khi khởi động; phát hiện xe di chuyển (7–170 km/h), xe dừng (7–80 km/h), người đi bộ & xe đạp (7–80 km/h). Nếu xe tự phanh đến khi dừng hẳn, tài xế phải tự đạp giữ phanh vì hệ thống không duy trì lực giữ xe."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Cấu hình cảm biến EBA/AEB", "Phạm vi & Góc nhìn", "Khả năng nhận thức", "Lưu ý vận hành"],
          rows: [
            ["Chỉ dùng Radar tầm xa (LRR)", "Tầm xa lớn (~250 m), góc hẹp hơn", "Đo chính xác khoảng cách & tốc độ tương đối của xe phía trước", "Hạn chế hơn trong phân loại chi tiết đối tượng dễ tổn thương"],
            ["Radar + Camera (Sensor Fusion)", "Vùng chồng lấn Radar (~250 m) + Camera góc rộng (~100 m)", "Phát hiện tốt cả xe chạy, xe dừng, người đi bộ và người đi xe đạp (như Renault Clio)", "Cần giữ sạch cả Radar lẫn Camera; mưa lớn/tầm nhìn kém có thể làm suy giảm"]
          ]
        },
        terms: [
          {
            en: "EBA (Emergency Brake Assist) / AEB",
            vi: "Hỗ trợ phanh khẩn cấp / Phanh khẩn cấp tự động",
            desc: "Hệ thống ADAS cảnh báo nguy cơ va chạm, tăng cường lực phanh hoặc tự động kích hoạt phanh khi tài xế không kịp phản ứng."
          },
          {
            en: "LRR (Long Range Radar)",
            vi: "Radar tầm xa",
            desc: "Cảm biến gắn đầu xe có tầm quét khoảng 250 m dùng để đo khoảng cách và tốc độ vật cản phía trước."
          },
          {
            en: "Sensor Fusion",
            vi: "Hợp nhất dữ liệu cảm biến",
            desc: "Kết hợp dữ liệu từ Radar và Camera trước để nâng cao độ tin cậy nhận thức môi trường."
          }
        ],
        quickCheck: {
          q: "Theo minh họa Renault Clio trong Bài 42, điều gì tài xế PHẢI làm ngay sau khi hệ thống Active Emergency Braking tự động phanh làm xe dừng hẳn?",
          options: [
            "Tắt khóa điện ngay để khởi động lại Radar",
            "Đạp giữ bàn đạp phanh vì hệ thống không duy trì lực phanh giữ xe đứng yên",
            "Chuyển cần số sang R để nhả hệ thống phanh khẩn cấp",
            "Nhấn nút SET trên vô-lăng để giữ xe đứng yên"
          ],
          answer: 1,
          explain: "Video hướng dẫn Renault Clio lưu ý rõ: nếu hệ thống đã tự phanh khiến xe dừng hoàn toàn, người lái phải đạp bàn đạp phanh để giữ xe đứng yên vì hệ thống không duy trì lực giữ xe."
        }
      },
      {
        id: "l43",
        lectureNum: 43,
        title: "Hệ thống chống bó cứng phanh (ABS)",
        enTitle: "Anti Lock Braking System",
        pdfRef: "43 - Anti Lock Braking System.pdf",
        tldr: "ABS không phải là hệ thống ADAS mà là tính năng an toàn nền tảng bắt buộc (thuộc ESC), sử dụng 4 thành phần chính để tạo phanh xung tới 20 lần/giây, ngăn bánh xe bó cứng trượt lết và giữ nguyên khả năng đánh lái khi phanh gấp.",
        mnemonic: {
          title: "4 mảnh ghép ABS: CẢM – VAN – BƠM – BỘ (điều khiển)",
          text: "Cảm biến tốc độ bánh -> Bộ điều khiển ABS -> Van (3 trạng thái: cấp/chặn/xả) + Bơm dầu thủy lực -> Phanh xung tới 20 lần/giây -> Vừa phanh vừa LÁI được!"
        },
        pipeline: {
          input: "Tốc độ quay tức thời của từng bánh xe khi tài xế (hoặc hệ thống phanh) đạp phanh gấp, thu từ các cảm biến tốc độ gắn ở mỗi bánh.",
          process: "Bộ điều khiển ABS (ABS Controller) liên tục so sánh tốc độ quay giữa các bánh; nếu một/nhiều bánh quay chậm bất thường (dấu hiệu sắp bó cứng/ngừng quay), bộ điều khiển phát tín hiệu xung điều tiết van 3 trạng thái và bơm dầu thủy lực.",
          output: "Thực hiện phanh xung (cấp – nhả – tái áp suất tới 20 lần/giây) tới trống phanh/ngàm phanh, tạo rung nhẹ ở bàn đạp phanh nhưng giúp bánh không bị khóa cứng, giữ khả năng đánh lái và rút ngắn quãng đường dừng."
        },
        keyPoints: [
          {
            heading: "Vấn đề của phanh thường & Bản chất của ABS",
            bullets: [
              "ABS không phải là hệ thống ADAS, mà là tính năng an toàn bắt buộc và là một phần của hệ thống cân bằng điện tử (ESC).",
              "Khi phanh gấp trên xe không có ABS (ví dụ >30 km/h), má phanh ép chặt khóa cứng bánh xe; xe trượt lết theo quán tính (lốp rít to) và mất hoàn toàn khả năng đánh lái tránh vật cản."
            ]
          },
          {
            heading: "Cơ chế phanh xung & 4 thành phần tiêu chuẩn",
            bullets: [
              "Cảm biến tốc độ (Speed sensor): đo tốc độ quay từng bánh xe.",
              "Van (Valve): nằm trên đường ống phanh, chuyển đổi 3 trạng thái (cấp, chặn và xả áp suất phanh).",
              "Bơm (Pump): bơm dầu thủy lực (dầu phanh) tạo áp suất đẩy tới trống phanh (phanh tang trống) hoặc ngàm phanh/caliper (phanh đĩa).",
              "Bộ điều khiển ABS (ABS Controller): 'bộ não' so sánh tốc độ các bánh và phát xung điều khiển (lặp lại tới 20 lần/giây theo Mazda, gây cảm giác rung giật nhẹ trên bàn đạp phanh)."
            ]
          },
          {
            heading: "Minh họa mô phỏng Mazda (100 km/h)",
            bullets: [
              "So sánh hai xe chạy 100 km/h cùng đạp phanh khẩn cấp đồng thời với lực như nhau.",
              "Xe có ABS ngăn được hiện tượng bó cứng và trượt bánh, cho phép người lái tiếp tục đánh lái tránh chướng ngại vật và rút ngắn quãng đường phanh."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Tiêu chí", "EBA (Hỗ trợ phanh khẩn cấp - L42)", "AEB (Phanh khẩn cấp tự động - L42)", "ABS (Chống bó cứng phanh - L43)"],
          rows: [
            ["Phân loại", "Hệ thống ADAS", "Hệ thống ADAS (biến thể tự động của EBA)", "Hệ thống an toàn nền tảng bắt buộc (thuộc ESC), không phải ADAS"],
            ["Cảm biến chính", "Radar tầm xa (LRR) và/hoặc Camera trước", "Radar trước + Camera trước (Sensor Fusion)", "Cảm biến tốc độ quay gắn trên từng bánh xe"],
            ["Thời điểm & Điều kiện kích hoạt", "Phát hiện nguy cơ va chạm phía trước; tăng lực khi tài xế đạp phanh chưa đủ", "Cảnh báo xong tài xế không phản ứng -> tự động phanh", "Mỗi khi phanh gấp / đường trơn khiến một hoặc nhiều bánh sắp bị bó cứng"],
            ["Mục tiêu chính", "Giảm tốc, hỗ trợ lực phanh tránh/giảm nhẹ va chạm", "Chủ động dừng xe tránh va chạm ngay cả khi tài xế không đạp phanh", "Ngăn khóa cứng bánh xe bằng phanh xung (tới 20 lần/giây) để giữ khả năng đánh lái"]
          ]
        },
        terms: [
          {
            en: "ABS (Anti-lock Braking System)",
            vi: "Hệ thống chống bó cứng phanh",
            desc: "Tính năng an toàn bắt buộc dùng phanh xung để bánh xe không bị khóa cứng khi phanh gấp, giúp duy trì khả năng đánh lái."
          },
          {
            en: "Pulse Brake",
            vi: "Phanh xung",
            desc: "Cơ chế đóng – nhả – tái áp lực phanh liên tục tới 20 lần/giây giúp lốp vừa hãm tốc vừa giữ độ bám lăn."
          },
          {
            en: "ESC (Electronic Stability Control)",
            vi: "Hệ thống cân bằng điện tử",
            desc: "Hệ thống ổn định thân xe tổng thể mà ABS là một bộ phận nền tảng bên trong."
          },
          {
            en: "Caliper / Drum Brake",
            vi: "Ngàm phanh (đĩa) / Trống phanh (tang trống)",
            desc: "Cơ cấu phanh tại bánh xe nhận áp suất dầu thủy lực từ bơm và van ABS."
          }
        ],
        quickCheck: {
          q: "Theo Bài 43, ba trạng thái chuyển đổi của Van (Valve) trong hệ thống ABS để tạo phanh xung là gì?",
          options: [
            "Khởi động, tăng tốc và dừng hẳn",
            "Cấp áp suất, chặn áp suất và xả áp suất phanh",
            "Quét Radar, hợp nhất Camera và cảnh báo âm thanh",
            "Đánh lái trái, đánh lái phải và giữ thẳng"
          ],
          answer: 1,
          explain: "Bài 43 mô tả 4 thành phần chuẩn của ABS gồm cảm biến tốc độ, van, bơm và bộ điều khiển; trong đó các van trên đường ống phanh cho phép cấp, chặn và xả áp suất phanh qua 3 trạng thái."
        }
      },
      {
        id: "l44",
        lectureNum: 44,
        title: "Hỗ trợ ổn định khi có gió ngang",
        enTitle: "Cross Wind Assist",
        pdfRef: "44 - Cross Wind Assist.pdf",
        tldr: "Công nghệ ADAS khá mới (điển hình là CSA của Mercedes-Benz) hoạt động ở tốc độ trên ~80 km/h (50 mph): tận dụng cảm biến ESP phát hiện gió giật ngang từ cầu, cửa hầm hoặc xe tải lớn chạy lướt qua, rồi phanh có tính toán bánh phía gió thổi tới để triệt tiêu lực đẩy ngang.",
        mnemonic: {
          title: "Quy tắc chống gió ngang >80 km/h: Gió thổi bên NÀO, phanh bánh bên ĐÓ",
          text: "Trên cầu / ra hầm / vượt xe tải (>80 km/h) -> ESP bắt độ lệch ngang -> Phanh bánh trước & sau PHÍA GIÓ THỔI TỚI -> Xe tự giữ làn, tài xế đánh lái mạnh thì hệ thống nhường!"
        },
        pipeline: {
          input: "Chuyển động đột ngột theo phương ngang (lực gió giật trên cầu trống trải, cửa hầm hoặc chênh lệch áp suất từ xe tải lớn) ở tốc độ trên ~50 dặm/giờ (~80 km/h), đo qua cảm biến ESP (góc đánh lái, gia tốc ngang, chuyển động xoay quanh trục đứng).",
          process: "Hệ thống cân bằng điện tử ESP phát hiện chuyển động ngang/xoay bất thường đặc trưng của gió mạnh (phân biệt với chủ ý đánh lái của tài xế) và tính toán lực phanh đối kháng phù hợp.",
          output: "Kích hoạt có tính toán phanh trước và phanh sau ở phía chịu tác động gió thổi tới (kết hợp trợ lực lái điện cơ/treo điện tử nếu có) tạo hiệu ứng đánh lái giữ thẳng làn; tự nhường quyền nếu tài xế đánh lái nhanh/mạnh."
        },
        keyPoints: [
          {
            heading: "Tình huống nguy hiểm do lực gió ngang (Lateral)",
            bullets: [
              "Xảy ra khi qua cầu trống trải, đi vào/ra khỏi đường hầm, hoặc do chênh lệch áp suất khi xe tải thương mại cao lớn chạy vượt qua ở tốc độ cao.",
              "Nếu không xử lý kịp, xe (từ SUV gầm cao đến sedan nhỏ gọn và roadster) có thể bị đẩy chệch làn, xoay ngang tại chỗ hoặc lật nhào."
            ]
          },
          {
            heading: "Cơ chế Crosswind Stabilization Assistance (CSA) của Mercedes-Benz",
            bullets: [
              "Khai thác sẵn hệ thống cân bằng điện tử ESP (giám sát thao tác lái, gia tốc ngang, xoay quanh trục thẳng đứng), phanh thích ứng, lái trợ lực điện cơ và trên một số mẫu là hệ thống treo điều khiển điện tử.",
              "Kích hoạt ở tốc độ trên khoảng 50 mph (~80 km/h) khi phát hiện gió ngang mạnh: phanh bánh trước và sau ở PHÍA GIÓ THỔI TỚI để tạo mô-men đối kháng giữ xe đi thẳng tự nhiên trong làn."
            ]
          },
          {
            heading: "Nguyên tắc tôn trọng quyền kiểm soát người lái",
            bullets: [
              "Trong điều kiện thông thường, tài xế chỉ cảm thấy xe đi ổn định tự nhiên mà không cần vất vả ghì vô-lăng.",
              "Nếu tài xế chủ động thực hiện thao tác đánh lái nhanh hoặc mạnh, hệ thống lập tức nhường quyền để quyền kiểm soát luôn nằm trong tay người lái."
            ]
          }
        ],
        terms: [
          {
            en: "Cross Wind Assist / CSA",
            vi: "Hỗ trợ ổn định khi có gió ngang",
            desc: "Hệ thống ADAS triệt tiêu tác động gió giật ngang bằng cách phanh chọn lọc các bánh ở phía gió thổi tới."
          },
          {
            en: "ESP (Electronic Stability Program)",
            vi: "Hệ thống cân bằng điện tử",
            desc: "Cụm cảm biến và điều khiển theo dõi gia tốc ngang, góc lái và độ xoay thân xe làm nền tảng cho CSA."
          },
          {
            en: "Lateral Force",
            vi: "Lực ngang",
            desc: "Lực tác động từ hai bên hông xe do gió giật hoặc luồng áp suất xe tải lớn, có thể đẩy xe chệch làn hoặc lật."
          }
        ],
        quickCheck: {
          q: "Theo giải thích về tính năng ổn định khi có gió ngang của Mercedes-Benz (Bài 44), ở tốc độ trên khoảng 80 km/h hệ thống sẽ tạo lực đối kháng bằng cách nào?",
          options: [
            "Tăng tốc đột ngột cả 4 bánh để vượt qua vùng gió giật",
            "Kích hoạt phanh có tính toán lên bánh trước và bánh sau ở phía gió thổi tới",
            "Tắt hệ thống cân bằng điện tử ESP và khóa cứng vô-lăng",
            "Kích hoạt phanh bánh ở phía đối diện với hướng gió thổi tới"
          ],
          answer: 1,
          explain: "Bài 44 giải thích rõ: khi xe chạy trên ~50 mph (~80 km/h) và gặp gió ngang mạnh, phanh trước và phanh sau ở phía chịu tác động (phía gió thổi tới) được kích hoạt có tính toán để tạo hiệu ứng đánh lái triệt tiêu lực đẩy ngang."
        }
      },
      {
        id: "l45",
        lectureNum: 45,
        title: "Tổng kết Phần 6 & Bước sang Kiểm thử ADAS",
        enTitle: "Outro",
        pdfRef: "45 - Outro.pdf",
        tldr: "Tổng hợp 9 hệ thống đã học trong Phần 6 (nâng tổng số hệ thống ADAS & An toàn qua 2 phần lên 21 hệ thống) và mở ra Phần tiếp theo chuyên sâu về quy trình kiểm thử ADAS: SIL, HIL, DIL và thử nghiệm thực địa.",
        mnemonic: {
          title: "Cầu nối sang Phần 7 (Kiểm thử ADAS): S – H – D – Thực địa",
          text: "SIL (Software-in-the-Loop) -> HIL (Hardware-in-the-Loop) -> DIL (Driver-in-the-Loop) -> Đường thử chuyên dụng, đô thị & cao tốc."
        },
        keyPoints: [
          {
            heading: "Bức tranh tổng kết 9 hệ thống Phần 6 (và 21 hệ thống cả hai phần)",
            bullets: [
              "9 hệ thống Phần 6 gồm: TSR, Speed Limit Assist, LDW, 360° Surrounding View, DMS, Driver Drowsiness Detection, Emergency Brake Assist (EBA), ABS và Cross Wind Assist.",
              "Kết hợp với 12 hệ thống ở Phần trước, tổng cộng khóa học đã bao phủ chính xác 21 hệ thống ADAS cùng các tính năng an toàn chủ động và thụ động."
            ]
          },
          {
            heading: "Định hướng Phần tiếp theo: Kiểm thử hệ thống ADAS",
            bullets: [
              "Hiểu nguyên lý hệ thống là nền tảng để chuyển sang quy trình kiểm thử — kiến thức thiết yếu cho cả kỹ sư phát triển lẫn kỹ sư kiểm thử.",
              "Các cấp độ kiểm thử sẽ học: Software-in-the-Loop (SIL), Hardware-in-the-Loop (HIL), Driver-in-the-Loop (DIL) và kiểm thử thực địa trên đường thử chuyên dụng, đô thị và cao tốc."
            ]
          }
        ],
        comparisonTable: {
          headers: ["Bài", "Hệ thống", "Cảm biến / Dữ liệu chính", "Chức năng cốt lõi", "Nhóm"],
          rows: [
            ["L36", "Traffic Sign Recognition (TSR)", "Camera trước (CNN) + bản đồ", "Định vị & phân loại biển báo hiển thị lên táp-lô", "ADAS - Thông tin"],
            ["L37", "Speed Limit Assist", "Camera trước + dẫn đường", "Hiển thị hoặc tự chỉnh ACC/DISTRONIC theo giới hạn tốc độ", "ADAS - Tốc độ"],
            ["L38", "Lane Departure Warning (LDW)", "Camera trước + tín hiệu xi-nhan", "Cảnh báo (hoặc chỉnh lái LDP/LKA) khi chệch làn không chủ ý", "ADAS - Giữ làn"],
            ["L39", "360° Surrounding View", "4–6 Camera mắt cá (5–7 m)", "Ghép Bird's Eye View + vạch dẫn hướng động khi đi chậm/đỗ xe", "ADAS - Quan sát"],
            ["L40", "Driver Monitoring System (DMS)", "Camera trong cabin + AI/CV", "Giám sát mặt, mắt, điện thoại, hút thuốc, danh tính người lái", "ADAS - Cabin"],
            ["L41", "Driver Drowsiness Detection", "Cảm biến góc lái / Camera ROI mắt", "Phát hiện mệt mỏi, microsleep và nhắc nghỉ ngơi", "ADAS - Cabin"],
            ["L42", "Emergency Brake Assist (EBA/AEB)", "Radar LRR + Camera trước", "Cảnh báo, tăng lực phanh hoặc tự phanh khẩn cấp", "ADAS - An toàn"],
            ["L43", "Anti Lock Braking System (ABS)", "Cảm biến tốc độ 4 bánh + van/bơm", "Phanh xung <=20 lần/giây chống bó cứng, giữ khả năng đánh lái", "An toàn nền tảng (ESC)"],
            ["L44", "Cross Wind Assist (CSA)", "Cảm biến ESP (gia tốc ngang, xoay)", "Phanh bánh phía gió thổi tới (>80 km/h) giữ ổn định làn", "ADAS - Ổn định"]
          ]
        },
        terms: [
          {
            en: "SIL (Software-in-the-Loop)",
            vi: "Kiểm thử phần mềm trong vòng lặp",
            desc: "Phương pháp kiểm thử thuật toán/phần mềm ADAS trong môi trường mô phỏng trước khi nạp lên phần cứng."
          },
          {
            en: "HIL (Hardware-in-the-Loop)",
            vi: "Kiểm thử phần cứng trong vòng lặp",
            desc: "Kiểm thử ECU/phần cứng thật kết nối với mô hình mô phỏng thời gian thực."
          },
          {
            en: "DIL (Driver-in-the-Loop)",
            vi: "Kiểm thử có người lái trong vòng lặp",
            desc: "Kiểm thử có sự tham gia trực tiếp của người lái trong buồng mô phỏng để đánh giá phản ứng và HMI."
          }
        ],
        quickCheck: {
          q: "Theo Bài 45 (Outro), Phần tiếp theo của khóa học sẽ tập trung chuyên sâu vào chủ đề nào?",
          options: [
            "Thiết kế khung gầm và động cơ đốt trong",
            "Các phương pháp kiểm thử hệ thống ADAS (SIL, HIL, DIL và kiểm thử thực địa)",
            "Luật đăng ký biển số xe tự hành tại châu Âu",
            "Sản xuất tế bào pin cho xe điện"
          ],
          answer: 1,
          explain: "Bài 45 tổng kết 9 hệ thống của Phần 6 (đủ 21 hệ thống sau cả hai phần) và giới thiệu phần tiếp theo chuyên sâu về quy trình kiểm thử ADAS: SIL, HIL, DIL và kiểm thử thực địa trên đường thử, đô thị, cao tốc."
        }
      }
    ]
  });
})();
