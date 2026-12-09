window.ADAS_DATA = window.ADAS_DATA || {};

window.ADAS_DATA.flashcards = [
  {
    "id": "fc01",
    "sectionId": "s1",
    "tag": "Tổng quan",
    "front": "Tại sao ADAS được xem là bước khởi đầu tất yếu để tiến tới xe tự lái (Autonomous Driving)?",
    "back": "Vì ADAS là bước tự động hóa đầu tiên trên ô tô (tự động hóa từng bài toán cụ thể như ACC, LKA), dùng chung nền tảng cảm biến (Radar, Camera, Lidar, Ultrasonic, GNSS/IMU) và kiến trúc xử lý với xe tự lái."
  },
  {
    "id": "fc02",
    "sectionId": "s1",
    "tag": "Cấu trúc khóa học",
    "front": "Khóa học ADAS đề cập tổng cộng bao nhiêu hệ thống ADAS và hệ thống an toàn?",
    "back": "Tổng cộng 21 hệ thống (12 hệ thống ở Phần 5 và 9 hệ thống ở Phần 6), bao gồm các hệ thống hỗ trợ lái xe nâng cao (ADAS), an toàn chủ động (Active Safety) và an toàn bị động (Passive Safety)."
  },
  {
    "id": "fc03",
    "sectionId": "s1",
    "tag": "Thực hành",
    "front": "Phần bài tập lập trình Python tùy chọn ở cuối khóa gồm bao nhiêu hoạt động và tập trung vào mảng nào?",
    "back": "Gồm 7 hoạt động lập trình tùy chọn (Python, OpenCV, ML/DL) ghép thành một dự án lớn: phát hiện làn đường, TSR, giới hạn tốc độ, YOLOv3, đèn giao thông, giao diện đồng hồ (GUI) và tích hợp OOP."
  },
  {
    "id": "fc04",
    "sectionId": "s2",
    "tag": "Tai nạn giao thông",
    "front": "5 giai đoạn của một vụ tai nạn giao thông theo Sổ tay ADAS (ADAS Handbook) là gì?",
    "back": "1. Lái xe bình thường (Normal drive) → 2. Giai đoạn nguy hiểm (Danger phase) → 3. Va chạm không thể tránh khỏi (Collision unavoidable) → 4. Trong khi va chạm (During collision) → 5. Sau va chạm (After collision)."
  },
  {
    "id": "fc05",
    "sectionId": "s2",
    "tag": "Phân loại an toàn",
    "front": "Phân biệt An toàn chủ động (Active Safety / ADAS) và An toàn bị động (Passive Safety) theo 5 giai đoạn tai nạn?",
    "back": "Active Safety / ADAS hoạt động ở giai đoạn 1–2 để hỗ trợ lái và ngăn ngừa va chạm xảy ra. Passive Safety (túi khí, căng đai khẩn cấp) hoạt động ở giai đoạn 3–4 để giảm thiểu chấn thương khi va chạm không thể tránh khỏi."
  },
  {
    "id": "fc06",
    "sectionId": "s2",
    "tag": "Nguyên nhân",
    "front": "3 nguyên nhân cốt lõi gây ra tai nạn giao thông mà ADAS hướng tới giải quyết là gì?",
    "back": "1. Thiếu tập trung của người lái (lơ là, nghe điện thoại); 2. Không nhận định được tình huống nguy hiểm (do mệt mỏi, phản xạ chậm); 3. Có nhận biết nhưng không kịp thực hiện hành động khắc phục đúng lúc."
  },
  {
    "id": "fc07",
    "sectionId": "s2",
    "tag": "Cơ chế hỗ trợ",
    "front": "Hệ thống ADAS hỗ trợ người lái theo 3 cách thức chính nào?",
    "back": "1. Cung cấp thông tin trực quan (biểu tượng trên bảng đồng hồ táp-lô); 2. Cảnh báo bằng âm thanh / xúc giác (tiếng bíp, rung vô-lăng); 3. Can thiệp trực tiếp vào điều khiển xe (phanh AEB, đánh lái LKA)."
  },
  {
    "id": "fc08",
    "sectionId": "s2",
    "tag": "Kiến trúc",
    "front": "5 khối trong Sơ đồ khối tổng quát (General Block Diagram) của mọi hệ thống ADAS là gì?",
    "back": "1. Môi trường (Environment) → 2. Cảm biến (Sensors) → 3. Nhận thức (Perception / Sensor Fusion) → 4. Xử lý & Ra quyết định (Processing & Decision Making) → 5. Chấp hành (Actuation)."
  },
  {
    "id": "fc09",
    "sectionId": "s2",
    "tag": "Chuẩn SAE",
    "front": "Điểm khác biệt cốt lõi giữa SAE Cấp độ 1 (L1) và Cấp độ 2 (L2) là gì?",
    "back": "L1 chỉ điều khiển phương ngang (LKA) HOẶC phương dọc (ACC) riêng lẻ (từ khóa: OR). L2 (Partial Automation) điều khiển đồng thời cả phương ngang VÀ phương dọc (từ khóa: AND)."
  },
  {
    "id": "fc10",
    "sectionId": "s2",
    "tag": "Chuẩn SAE",
    "front": "Phân biệt nhanh SAE Cấp độ 3, 4 và 5 trong lộ trình xe tự lái?",
    "back": "L3 (Conditional): tự lái trong điều kiện nhất định (như kẹt xe), người lái phải sẵn sàng tiếp quản. L4 (High): tự hành không cần tài xế nhưng giới hạn khu vực địa lý/ODD (như Waymo). L5 (Full): tự hành hoàn toàn mọi nơi, không cần vô-lăng."
  },
  {
    "id": "fc11",
    "sectionId": "s2",
    "tag": "Thuật ngữ",
    "front": "Phân biệt Xe chủ thể (Ego vehicle) và Xe mục tiêu (Target vehicle)?",
    "back": "Ego vehicle là chính chiếc xe được lắp đặt các cảm biến và hệ thống ADAS đang xét. Target vehicle là tất cả các phương tiện xung quanh trên đường được cảm biến của xe chủ thể quan sát."
  },
  {
    "id": "fc12",
    "sectionId": "s2",
    "tag": "Hệ tọa độ",
    "front": "Gốc tọa độ của Hệ tọa độ xe chủ thể (Ego Coordinate System) nằm ở đâu và các trục quy ước thế nào?",
    "back": "Gốc nằm tại TRUNG ĐIỂM TRỤC BÁNH SAU (không phải tâm hình học xe). Trục +X hướng về phía trước (phương dọc), +Y hướng sang trái (phương ngang), +Z hướng lên trên."
  },
  {
    "id": "fc13",
    "sectionId": "s2",
    "tag": "Hệ tọa độ",
    "front": "Cần bao nhiêu tham số để biểu diễn vị trí/tư thế xe trong không gian 2D và 3D?",
    "back": "2D cần 3 tham số: (X, Y, góc yaw). 3D cần 6 tham số: (X, Y, Z và 3 góc xoay roll, pitch, yaw)."
  },
  {
    "id": "fc14",
    "sectionId": "s2",
    "tag": "Trường nhìn",
    "front": "Trường nhìn (Field of View - FoV) của cảm biến được định nghĩa bởi những thông số nào?",
    "back": "FoV là vùng không gian cảm biến quan sát được. FoV 2D gồm: cự ly tối thiểu/tối đa (Min/Max range) và góc mở ngang (Horizontal angle). FoV 3D bổ sung thêm góc mở dọc (Vertical angle)."
  },
  {
    "id": "fc15",
    "sectionId": "s2",
    "tag": "Hệ tọa độ",
    "front": "Tại sao phải quy đổi dữ liệu từ Hệ tọa độ cảm biến (Sensor Coordinates) về Hệ tọa độ xe chủ thể?",
    "back": "Vì mỗi cảm biến gắn ở vị trí và góc nghiêng (yaw) khác nhau trên thân xe nên đo đạc theo gốc riêng. Cần quy đổi về hệ quy chiếu chung (trục sau xe Ego) để thực hiện Sensor Fusion chính xác."
  },
  {
    "id": "fc16",
    "sectionId": "s2",
    "tag": "Tiêu chuẩn & Phần cứng",
    "front": "Tiêu chuẩn ISO 26262 là gì và bộ điều khiển Audi L3 (zFAS / Aptiv) dùng các dòng chip nào?",
    "back": "ISO 26262 là tiêu chuẩn an toàn chức năng bắt buộc cho phát triển hệ thống điện/điện tử ô tô. Bộ điều khiển L3 của Audi/Aptiv tích hợp chip NVIDIA, Altera, Infineon Aurix và bộ xử lý hình ảnh Mobileye EyeQ3."
  },
  {
    "id": "fc17",
    "sectionId": "s3",
    "tag": "Radar",
    "front": "Radar là viết tắt của gì và Radar ô tô hoạt động ở dải tần số nào?",
    "back": "Radio Detection and Ranging. Radar ô tô dùng băng tần 10–100 GHz, phổ biến nhất là 76–77 GHz (hoặc 77–81 GHz), còn gọi là Radar sóng milimet (millimeter-wave radar) vì bước sóng cực nhỏ."
  },
  {
    "id": "fc18",
    "sectionId": "s3",
    "tag": "Radar",
    "front": "Công nghệ điều chế sóng nào chiếm hơn 80% các cảm biến Radar ADAS/AD hiện nay?",
    "back": "FMCW (Frequency Modulated Continuous Wave - Sóng liên tục điều biến tần số), thuộc nhóm Radar sơ cấp sóng liên tục (CW), phù hợp tầm phát hiện ô tô tối đa ~300–400m (khác Radar xung dùng cho hàng không)."
  },
  {
    "id": "fc19",
    "sectionId": "s3",
    "tag": "Radar",
    "front": "Ưu điểm độc nhất của Radar so với Camera, Lidar và Ultrasonic là gì?",
    "back": "Radar có thể đo TRỰC TIẾP vận tốc tương đối của mục tiêu nhờ hiệu ứng Doppler, đồng thời hoạt động xuất sắc trong mọi điều kiện ánh sáng và thời tiết xấu (mưa, sương mù, tuyết) và xuyên qua cản nhựa."
  },
  {
    "id": "fc20",
    "sectionId": "s3",
    "tag": "Radar",
    "front": "Phân biệt 3 loại Radar theo Trường nhìn: SRR, MRR và LRR?",
    "back": "SRR (Short Range): tầm ~30–50m, góc mở rất rộng (±60°). MRR (Mid Range): tầm ~80–100m, góc mở rộng vừa (~±45°). LRR (Long Range): tầm 200–250m (tới 350m), góc mở rất hẹp (~±4° đến ±7°)."
  },
  {
    "id": "fc21",
    "sectionId": "s3",
    "tag": "Radar",
    "front": "Các chuẩn giao tiếp bus ô tô phổ biến trên giắc kết nối cảm biến Radar là gì?",
    "back": "CAN, FlexRay và BroadR-Reach (Automotive Ethernet), đi kèm chân cấp nguồn và phục vụ đo lường, chẩn đoán."
  },
  {
    "id": "fc22",
    "sectionId": "s3",
    "tag": "Camera",
    "front": "Điểm mạnh không thể thay thế của Camera so với Radar, Lidar và Ultrasonic là gì?",
    "back": "Camera là cảm biến ánh sáng thụ động duy nhất nhìn thấy màu sắc và kết cấu bề mặt, giúp đọc biển báo giao thông (TSR), đèn tín hiệu, vạch kẻ làn đường và phân loại đối tượng chính xác như mắt người."
  },
  {
    "id": "fc23",
    "sectionId": "s3",
    "tag": "Camera",
    "front": "So sánh Camera đơn (Monocular) và Camera kép (Stereo)?",
    "back": "Camera Mono có 1 ống kính, chi phí rẻ nhưng hạn chế ước lượng độ sâu từ 1 ảnh 2D. Camera Stereo có 2 ống kính đặt cách nhau khoảng cố định, tái tạo không gian 3D trực tiếp nhưng khó hiệu chuẩn và tốn gấp đôi năng lực tính toán."
  },
  {
    "id": "fc24",
    "sectionId": "s3",
    "tag": "Camera",
    "front": "Độ chênh lệch thị sai (Disparity) giúp Camera Stereo đo độ sâu Z như thế nào?",
    "back": "Nhờ biết trước tiêu cự F, khoảng cách hai ống kính (Baseline B) và đo độ dịch chuyển ngang điểm ảnh (Disparity d) giữa hai khung hình trái/phải, hệ thống tính được chính xác khoảng cách/độ sâu Z tới vật thể."
  },
  {
    "id": "fc25",
    "sectionId": "s3",
    "tag": "Ultrasonic",
    "front": "Cảm biến siêu âm (Ultrasonic) hoạt động ở tần số nào và có ưu/nhược điểm gì?",
    "back": "Dùng sóng âm có tần số >20 kHz (vượt ngưỡng nghe 20 Hz–20 kHz của người), vận tốc ~340 m/s trong không khí. Rẻ nhất và bền bỉ trong thời tiết xấu, nhưng tầm hoạt động rất ngắn (<20–30m) nên chuyên dùng cho đỗ xe."
  },
  {
    "id": "fc26",
    "sectionId": "s3",
    "tag": "Lidar",
    "front": "Lidar hoạt động theo nguyên lý gì và dữ liệu đầu ra có cấu trúc ra sao?",
    "back": "Light Detection and Ranging: phát xung tia laser (8–128 chùm tia) và đo Thời gian bay (Time of Flight) của photon phản xạ. Đầu ra là Đám mây điểm (Point Cloud) gồm tọa độ (X, Y, Z) và cường độ (intensity), tới 300.000+ điểm/giây."
  },
  {
    "id": "fc27",
    "sectionId": "s3",
    "tag": "Lidar",
    "front": "Tại sao Lidar ít được gắn trên xe ADAS thương mại giá rẻ nhưng lại rất quan trọng trong phát triển ADAS?",
    "back": "Vì Lidar giá thành còn rất đắt (hướng nhiều tới xe tự hành L4/L5). Trong ADAS, Lidar chủ yếu được dùng làm cảm biến tham chiếu chuẩn (Ground Truth) để kiểm thử, xác thực độ chính xác của Radar/Camera."
  },
  {
    "id": "fc28",
    "sectionId": "s3",
    "tag": "Lidar",
    "front": "Hai thư viện mã nguồn mở phổ biến nhất cho Camera và Lidar trong ADAS là gì?",
    "back": "Camera dùng OpenCV (viết bằng C++, có wrapper Python). Lidar dùng PCL (Point Cloud Library - pointclouds.org) để xử lý dữ liệu đám mây điểm 2D/3D."
  },
  {
    "id": "fc29",
    "sectionId": "s3",
    "tag": "Định vị",
    "front": "Phân biệt GNSS và GPS; cần tối thiểu bao nhiêu vệ tinh để định vị chính xác?",
    "back": "GNSS (Hệ thống Vệ tinh Định vị Toàn cầu) là tập hợp tổng thể gồm GPS (Mỹ, >24 vệ tinh), GLONASS (Nga), Galileo (Châu Âu), BeiDou (Trung Quốc), QZSS. Cần tối thiểu 4 vệ tinh (dùng đồng hồ nguyên tử & đo ba cạnh trilateration) để định vị chính xác."
  },
  {
    "id": "fc30",
    "sectionId": "s3",
    "tag": "Định vị",
    "front": "Bộ đo lường quán tính IMU gồm những cảm biến nào và cung cấp bao nhiêu thông số?",
    "back": "Gồm 3 cảm biến: Gia tốc kế (gia tốc X, Y, Z), Con quay hồi chuyển (3 góc quay roll, pitch, yaw) và Từ kế (từ trường 3 trục) → cung cấp tổng cộng 9 thông số. Kết hợp với GNSS tạo thành hệ thống INS (như thiết bị ADMA của GeneSys)."
  },
  {
    "id": "fc31",
    "sectionId": "s3",
    "tag": "Sensor Fusion",
    "front": "Tại sao cần Hợp nhất dữ liệu cảm biến (Sensor Fusion) giữa Camera, Radar và Lidar?",
    "back": "Để bù trừ khuyết điểm: Radar xuất sắc về đo vận tốc trực tiếp, khoảng cách và thời tiết xấu nhưng phân loại/độ phân giải góc kém; Camera xuất sắc về phân loại và khung bao nhưng kém trong bóng tối/đo sâu; Lidar mạnh 3D/góc nhưng đắt và không đo trực tiếp vận tốc."
  },
  {
    "id": "fc32",
    "sectionId": "s4",
    "tag": "Chuyển dịch mô hình",
    "front": "Sự khác biệt giữa Thị giác máy tính cổ điển, Machine Learning (ML) và Deep Learning (DL) trong nhận diện biển báo?",
    "back": "Cổ điển: trích xuất đặc trưng thủ công, không cần dữ liệu huấn luyện. ML (như SVM): trích xuất vector đặc trưng rồi huấn luyện với lượng dữ liệu vừa. DL (như CNN): tự động học đặc trưng từ ảnh thô, cần dữ liệu huấn luyện khổng lồ."
  },
  {
    "id": "fc33",
    "sectionId": "s4",
    "tag": "Động lực AI",
    "front": "Hai yếu tố chính thúc đẩy sự bùng nổ của Deep Learning trong ADAS hiện đại là gì?",
    "back": "1. Khối lượng dữ liệu cực lớn từ từng cảm biến (Velodyne 300k điểm/giây, Astyx Radar 1.000–2.000 điểm/quét, Camera Full HD ~120 MB/s/cam); 2. Số lượng cảm biến trên mỗi xe tăng vọt (từ 17 cảm biến trên Audi Q3 lên 25–40+ trên xe L3/L4)."
  },
  {
    "id": "fc34",
    "sectionId": "s4",
    "tag": "An toàn AI",
    "front": "Tại sao AI hiện nay được ứng dụng mạnh ở khối Nhận thức (Perception) nhưng vẫn hạn chế ở khối Ra quyết định (Decision Making)?",
    "back": "Do bài toán độ tin cậy/an toàn chức năng: trong các hệ thống sống còn như AEB, chỉ 1% xác suất AI nhận định sai không phanh kịp cũng dẫn đến tai nạn chết người. Vì vậy AI chủ yếu dùng ở Perception hoặc đối chiếu kiểm định."
  },
  {
    "id": "fc35",
    "sectionId": "s4",
    "tag": "Radar + DL",
    "front": "Deep Learning xử lý dữ liệu Radar ô tô như thế nào thay cho cách gom cụm (clustering) thủ công?",
    "back": "Dùng trực tiếp phổ Radar như bản đồ Range-Doppler (RD), Range-Azimuth (RA) và Azimuth-Doppler dưới dạng Tensor 2D đưa vào mạng CNN để tự động phân loại đối tượng và phát hiện phương tiện."
  },
  {
    "id": "fc36",
    "sectionId": "s4",
    "tag": "Lidar + DL",
    "front": "Kể tên các kiến trúc mạng Deep Learning tiêu biểu dùng cho đám mây điểm Lidar?",
    "back": "PointNet, PointNet++, VoxNet, 3D ShapeNets và 3D-GAN, phục vụ phát hiện 3D, định vị và phân đoạn đám mây điểm (point cloud segmentation)."
  },
  {
    "id": "fc37",
    "sectionId": "s4",
    "tag": "Camera + DL",
    "front": "Hệ thống VIPER của AdaSky sử dụng công nghệ gì và tuân thủ tiêu chuẩn nào?",
    "back": "VIPER là Camera hồng ngoại xa (FIR - camera nhiệt) kết hợp thuật toán Deep Learning để phát hiện vật thể, không gian trống và tính thời gian va chạm (TTC), được phát triển theo chuẩn Automotive SPICE và ISO 26262."
  },
  {
    "id": "fc38",
    "sectionId": "s4",
    "tag": "Sensor Fusion + DL",
    "front": "Mạng CRF-Net (TUM) và Astyx thực hiện Sensor Fusion giữa Radar và Camera bằng cách nào?",
    "back": "CRF-Net ánh xạ điểm Radar lên ảnh Camera (qua phép biến đổi xạ ảnh) để phát hiện người đi bộ ngay cả trong thời tiết xấu. Astyx kết hợp ảnh RGB với ảnh góc nhìn từ trên xuống (BEV) 7 kênh và RPN để phát hiện đối tượng 3D."
  },
  {
    "id": "fc39",
    "sectionId": "s4",
    "tag": "Bộ dữ liệu",
    "front": "Bộ dữ liệu NuScenes (của Aptiv) có điểm gì đặc biệt hiếm có trong nghiên cứu ADAS/AD?",
    "back": "NuScenes là một trong những bộ dữ liệu công khai hàng đầu thế giới bao gồm đồng bộ cả dữ liệu Radar, Camera và Lidar (cùng với bộ dữ liệu KITTI phổ biến cho thị giác máy tính)."
  },
  {
    "id": "fc40",
    "sectionId": "s4",
    "tag": "Bộ xử lý nhúng",
    "front": "Kiến trúc bộ xử lý thị giác nhúng hiện đại (như Toshiba Visconti) khác gì so với thế hệ cũ?",
    "back": "Thế hệ cũ chỉ có khối xử lý vô hướng 32-bit (chạy C/C++, HoG) và khối Vector DSP (tính toán ROI nặng). Thế hệ mới bổ sung thêm nhân tăng tốc chuyên dụng cho mạng CNN để chạy Deep Learning thời gian thực."
  },
  {
    "id": "fc41",
    "sectionId": "s4",
    "tag": "Quy trình triển khai",
    "front": "Quy trình từ Phát triển (Development) đến Triển khai (Deployment) mô hình DL lên ECU xe diễn ra thế nào?",
    "back": "Huấn luyện và kiểm định mô hình trên PC/GPU mạnh (dùng TensorFlow, PyTorch, Caffe, Keras) để thu được Đồ thị mạng (Graph) và Trọng số (Weights) → Nạp hai thành phần này lên bộ xử lý nhúng để suy luận thời gian thực."
  },
  {
    "id": "fc42",
    "sectionId": "s5",
    "tag": "ACC",
    "front": "Phân biệt 3 thế hệ của Kiểm soát hành trình: Cruise Control, ACC và ACC Stop & Go?",
    "back": "Cruise Control chỉ giữ tốc độ cài đặt. ACC tự tăng/giảm tốc để giữ khoảng cách an toàn (headway) với xe trước nhưng ngắt ở tốc độ thấp (<10 km/h). ACC Stop & Go hoạt động xuống tới 0 km/h và tự chạy lại nếu kẹt xe di chuyển trong ~2–3 giây."
  },
  {
    "id": "fc43",
    "sectionId": "s5",
    "tag": "ACC",
    "front": "Cảm biến chính và thông số trường nhìn của hệ thống ACC là gì?",
    "back": "Dùng Radar tầm xa (LRR) gắn chính giữa đầu xe, tầm quét ~200–250m, góc ngang hẹp khoảng ±4° (tổng 8°), đủ bao quát làn đường rộng 3–4m. Một số hãng (như xe tải MAN) kết hợp thêm Camera sau kính chắn gió."
  },
  {
    "id": "fc44",
    "sectionId": "s5",
    "tag": "RCTA",
    "front": "Hệ thống RCTA (Rear Cross Traffic Alert) dùng cảm biến gì và kích hoạt khi nào?",
    "back": "Dùng 2 Radar tầm ngắn/trung (SRR/MRR) gắn ở hai góc cản sau (thường dùng chung với BSD). RCTA tự động kích hoạt khi xe cài số lùi (R) để phát hiện xe cắt ngang từ hai phía bị che khuất."
  },
  {
    "id": "fc45",
    "sectionId": "s5",
    "tag": "RCTA",
    "front": "3 thách thức thực tế làm giảm hiệu quả của hệ thống RCTA là gì?",
    "back": "1. Bãi đỗ xe chéo góc làm nghiêng FoV cố định của Radar nên phát hiện muộn; 2. Tầm nhìn Radar bị che khuất bởi bụi cây/tường thấp; 3. Giới hạn dải tốc độ phát hiện (ví dụ 3–30 km/h nên dễ bỏ qua xe chạy nhanh khi lùi sát đường lớn)."
  },
  {
    "id": "fc46",
    "sectionId": "s5",
    "tag": "Vehicle Exit Alert",
    "front": "Điều kiện kích hoạt và cơ cấu chấp hành của Cảnh báo mở cửa xe an toàn (Vehicle Exit Alert)?",
    "back": "Kích hoạt khi xe đã dừng hẳn và người ngồi trong xe hé mở cửa (duy trì tới ~3 phút sau khi tắt máy trên xe Audi). Dùng 2 Radar góc sau. Chỉ cảnh báo hình ảnh (dải LED cửa/gương) và âm thanh, KHÔNG phanh hay đánh lái."
  },
  {
    "id": "fc47",
    "sectionId": "s5",
    "tag": "FCTA",
    "front": "FCTA (Front Cross Traffic Alert) hoạt động trong tình huống nào và dưới ngưỡng tốc độ nào?",
    "back": "Dùng 2 Radar góc trước (MRR) tại các giao lộ khuất tầm nhìn khi xe chủ thể tiến tới chậm (Mazda: <10 km/h ở số D/tiến; Lexus: ≤15 km/h phát hiện xe cắt ngang 10–60 km/h). Cảnh báo hình ảnh/HUD/âm thanh và có thể phanh."
  },
  {
    "id": "fc48",
    "sectionId": "s5",
    "tag": "FCW",
    "front": "Sự khác biệt cơ bản giữa Cảnh báo va chạm phía trước (FCW) với ACC và AEB là gì?",
    "back": "FCW là hệ thống CẢNH BÁO nguy cơ đâm đuôi xe trước (dùng LRR hoặc Radar+Camera), không tự duy trì khoảng cách như ACC và thường không tự phanh dừng hẳn như AEB (chỉ cảnh báo và hỗ trợ chuẩn bị phanh)."
  },
  {
    "id": "fc49",
    "sectionId": "s5",
    "tag": "FCW",
    "front": "Các hình thức cảnh báo xúc giác (tactile) và chuẩn bị an toàn mà FCW có thể thực hiện?",
    "back": "Giật nhẹ/căng đai an toàn, phanh xung (pulse brake - tạo cú giật cảnh báo), nạp áp suất phanh trước (pre-charge), điều chỉnh tựa đầu và tự động đóng cửa sổ. Trên Bosch có 2 cấp độ: sơ bộ (biểu tượng) → khẩn cấp (nháy + âm thanh + phanh nhẹ)."
  },
  {
    "id": "fc50",
    "sectionId": "s5",
    "tag": "Turn Assist",
    "front": "Hệ thống Hỗ trợ rẽ (Vehicle Turn Assist) xử lý hai kịch bản rẽ phải và rẽ trái (giao thông bên phải) như thế nào?",
    "back": "Rẽ phải: dùng Radar hông/góc phát hiện xe đạp/người đi bộ chạy song song cùng chiều bên phải (như Continental cho xe tải). Rẽ trái: dùng Radar trước + Camera phát hiện xe đi ngược chiều để tự phanh kịp thời (như Audi Pre-sense)."
  },
  {
    "id": "fc51",
    "sectionId": "s5",
    "tag": "BSD",
    "front": "Phân biệt BSW (Blind Spot Warning) và BSD tích hợp AES?",
    "back": "BSW chỉ cảnh báo (đèn LED trên gương chiếu hậu, âm thanh, rung vô-lăng) khi có xe trong điểm mù và tài xế bật xi-nhan. BSD tích hợp AES (Automatic Emergency Steering) sẽ tự động đánh lái đưa xe về làn cũ nếu tài xế không phản ứng kịp."
  },
  {
    "id": "fc52",
    "sectionId": "s5",
    "tag": "BSD",
    "front": "Hệ thống Side View Assist của Bosch sử dụng loại cảm biến nào và phạm vi hoạt động ra sao?",
    "back": "Là hệ thống giám sát điểm mù dùng 4 cảm biến Ultrasonic độ nhạy cao gắn ở hai đầu cản trước và cản sau, quét phạm vi 3m dọc thân xe chếch về sau, hoạt động từ tốc độ đi bộ lên tới 180 km/h."
  },
  {
    "id": "fc53",
    "sectionId": "s5",
    "tag": "Parking Assist",
    "front": "Hỗ trợ đỗ xe dùng bao nhiêu cảm biến siêu âm và phân biệt bản bán tự động vs tự động hoàn toàn?",
    "back": "Thường dùng 12 cảm biến Ultrasonic (6 trước + 6 sau) để tìm chỗ đỗ song song hoặc vuông góc. Bán tự động chỉ điều khiển VÔ-LĂNG (tài xế đạp ga/phanh/sang số); Tự động hoàn toàn kiểm soát cả vô-lăng, ga và phanh."
  },
  {
    "id": "fc54",
    "sectionId": "s5",
    "tag": "IHC",
    "front": "Điều khiển đèn pha thông minh (IHC / Adaptive Headlights) làm được những gì ngoài việc bật/tắt pha-cốt?",
    "back": "Dùng Camera trước: (1) Chuyển pha/cốt tự động; (2) Xoay góc chiếu theo khúc cua (tăng tầm nhìn tới 60%); (3) Điều chỉnh từng cụm LED độc lập (như MULTIBEAM LED tính 100 lần/giây) tạo vùng tối tránh làm chói xe ngược chiều."
  },
  {
    "id": "fc55",
    "sectionId": "s5",
    "tag": "An toàn bị động",
    "front": "Cơ chế phối hợp giữa dây đai an toàn và túi khí trong Hệ thống bảo vệ người ngồi trên xe?",
    "back": "Khi cảm biến phát hiện giảm tốc mạnh (~20ms), bộ căng đai khẩn cấp siết dây để giữ người ngồi đúng tư thế tối ưu cho túi khí, sau đó bộ giới hạn lực căng (load limiter) nới nhẹ giảm áp lực ngực. Túi khí bơm phồng bằng khí Nitơ trong ~30ms."
  },
  {
    "id": "fc56",
    "sectionId": "s5",
    "tag": "An toàn bị động",
    "front": "Hệ thống bảo vệ chủ động VW Proactive và Mercedes PRE-SAFE PLUS làm gì trước va chạm?",
    "back": "VW Proactive (khi ESC phát hiện thừa/thiếu lái nặng): siết dây đai, tự đóng cửa kính (chừa khe nhỏ) và cửa sổ trời để túi khí rèm bảo vệ tối đa, rồi nới lại nếu thoát nguy hiểm. PRE-SAFE PLUS (dùng Radar sau): nháy đèn hậu nhanh cảnh báo xe sau và khóa chặt phanh nếu xe đang dừng để tránh va chạm thứ cấp."
  },
  {
    "id": "fc57",
    "sectionId": "s5",
    "tag": "An toàn bị động",
    "front": "Hệ thống bảo vệ người đi bộ (Pedestrian Protection System) giảm chấn thương bằng hai cơ cấu nào?",
    "back": "1. Bật nâng nắp ca-pô lên trong <100ms để tạo khoảng đệm hấp thụ xung lực; 2. Bung túi khí bên ngoài phủ lên kính chắn gió (như Volvo V40 ở tốc độ 20–50 km/h). Hệ thống của Bosch dùng cảm biến gia tốc ngoại vi + ống áp suất silicone + Airbag Control Unit."
  },
  {
    "id": "fc58",
    "sectionId": "s5",
    "tag": "Evasive Steering",
    "front": "Khi nào cần đến Hỗ trợ đánh lái né tránh (Evasive Steering Support) thay vì AEB?",
    "back": "Khi vật cản xuất hiện quá gần vào phút chót khiến phanh khẩn cấp (AEB) không đủ quãng đường để dừng kịp, hoặc phanh gấp dễ bị xe sau đâm đuôi. Hệ thống tính toán quỹ đạo vòng tránh an toàn."
  },
  {
    "id": "fc59",
    "sectionId": "s5",
    "tag": "Evasive Steering",
    "front": "Hỗ trợ đánh lái né tránh hoạt động như thế nào và dùng cảm biến gì?",
    "back": "Dùng hợp nhất Radar tầm xa và Camera trước. Khi người lái chủ động đánh lái né chướng ngại vật (xe buýt, người đi bộ, cây đổ), hệ thống bổ sung mô-men trợ lực lái chính xác để lách qua và lấy lại thẳng lái, người lái vẫn có quyền đè lệnh."
  },
  {
    "id": "fc60",
    "sectionId": "s5",
    "tag": "Cảm biến chung",
    "front": "Trong Phần 5, cặp Radar góc sau (Rear Corner Radars) thường được dùng chung cho những hệ thống ADAS nào?",
    "back": "Thường được chia sẻ cho cả 3 hệ thống: Cảnh báo phương tiện cắt ngang phía sau (RCTA), Phát hiện điểm mù (BSD) và Cảnh báo mở cửa xe (Vehicle Exit Alert), giúp tối ưu số lượng cảm biến trên xe."
  },
  {
    "id": "fc61",
    "sectionId": "s5",
    "tag": "An toàn bị động",
    "front": "Phân biệt túi khí trước, túi khí bên hông (side) và túi khí rèm (curtain)?",
    "back": "Túi khí trước (vô-lăng, táp-lô) bảo vệ đầu/ngực khi đâm trực diện. Túi khí bên hông (cạnh ngoài ghế trước) bảo vệ giữa người ngồi và cửa/trụ B khi va chạm ngang. Túi khí rèm (viền trần trụ A–C) che cửa sổ bảo vệ đầu/cổ cả 2 hàng ghế và chống văng người/kính vỡ."
  },
  {
    "id": "fc62",
    "sectionId": "s6",
    "tag": "TSR",
    "front": "Quy trình xử lý 2 giai đoạn bằng Camera + CNN của hệ thống Nhận diện biển báo giao thông (TSR) là gì?",
    "back": "Giai đoạn 1: Định vị (Localization) — tìm vị trí khung chứa biển báo trong ảnh toàn cảnh. Giai đoạn 2: Phân loại (Classification) — cắt vùng ảnh đó đưa vào mạng CNN đã huấn luyện để nhận diện loại biển báo (giới hạn tốc độ, cấm vượt...) và hiển thị lên đồng hồ."
  },
  {
    "id": "fc63",
    "sectionId": "s6",
    "tag": "TSR",
    "front": "Thuật toán làm mờ theo thời gian (aging algorithm) trong TSR của Ford hoạt động ra sao?",
    "back": "Biển báo mới phát hiện hiển thị sáng rõ trên táp-lô; sau một khoảng thời gian màu sắc sẽ tối dần, chuyển sang màu xám và cuối cùng biến mất để phản ánh thông tin theo thời gian thực."
  },
  {
    "id": "fc64",
    "sectionId": "s6",
    "tag": "SLA",
    "front": "Hỗ trợ giới hạn tốc độ chủ động (Active Speed Limit Assist) khác gì với hỗ trợ thông thường?",
    "back": "Ngoài việc đọc biển báo (và lấy dữ liệu bản đồ dẫn đường), Active SLA còn tự động gửi giá trị tốc độ vừa nhận diện tới ACC / DISTRONIC để tự điều chỉnh tốc độ xe (ví dụ trên Mercedes và BMW OS 7)."
  },
  {
    "id": "fc65",
    "sectionId": "s6",
    "tag": "Làn đường",
    "front": "Phân biệt 3 hệ thống làn đường: LDW, LDP và LKA?",
    "back": "LDW (Warning): chỉ cảnh báo (hình ảnh, âm thanh, rung vô-lăng) khi chệch làn không xi-nhan. LDP (Prevention): cảnh báo rồi đánh lái tức thời đưa xe về làn rồi trả quyền lái. LKA (Keep Assist): liên tục điều chỉnh vô-lăng giữ xe đi giữa làn."
  },
  {
    "id": "fc66",
    "sectionId": "s6",
    "tag": "Làn đường",
    "front": "Hệ thống phát hiện làn đường của Bosch bằng Camera trước đạt tầm quét bao xa và nhận diện được những gì?",
    "back": "Phát hiện ở khoảng cách ~60m (lên tới 100m khi tầm nhìn rất tốt), phân loại vạch liền/đứt, màu trắng/vàng/đỏ/xanh dương và cả đinh phân làn nổi (Botts' dots). Hệ thống tạm ngắt cảnh báo khi người lái bật đèn xi-nhan."
  },
  {
    "id": "fc67",
    "sectionId": "s6",
    "tag": "360 View",
    "front": "Hệ thống Quan sát toàn cảnh 360 độ dùng loại Camera gì và 2 bước xử lý ảnh chính là gì?",
    "back": "Dùng 4–6 Camera ống kính mắt cá (fisheye) quan sát phạm vi gần 5–7m quanh xe. Gồm 2 bước (case study TI): 1. Căn chỉnh hình học (khử méo fisheye & chiếu về góc nhìn từ trên cao BEV); 2. Thuật toán tổng hợp ghép 4 ảnh thành góc nhìn 360° liền mạch."
  },
  {
    "id": "fc68",
    "sectionId": "s6",
    "tag": "360 View",
    "front": "Đường dẫn hướng quỹ đạo động (dynamic guidelines) trên màn hình Camera 360° là gì?",
    "back": "Là các vạch ảo do thuật toán thị giác máy tính vẽ chồng lên màn hình dựa trên góc đánh lái thực tế của vô-lăng, tự uốn cong theo hướng rẽ để hỗ trợ căn chỉnh khi lùi và đỗ xe chính xác."
  },
  {
    "id": "fc69",
    "sectionId": "s6",
    "tag": "DMS",
    "front": "Hệ thống Giám sát người lái (DMS) dùng cảm biến gì và theo dõi những hành vi nào?",
    "back": "Dùng Camera hồng ngoại/thị giác bên trong khoang lái hướng vào khuôn mặt tài xế. Phát hiện hướng nhìn/ánh mắt (eye gaze), nhắm mắt/ngủ gật, dùng điện thoại, hút thuốc, thắt dây an toàn, nhận diện danh tính (profile) và điều khiển HMI bằng ánh mắt."
  },
  {
    "id": "fc70",
    "sectionId": "s6",
    "tag": "DMS",
    "front": "Theo biểu đồ mức độ phân tâm trong bài giảng DMS, dùng điện thoại rảnh tay làm chậm phản xạ bao nhiêu phần trăm?",
    "back": "Dùng điện thoại rảnh tay làm chậm phản xạ tới 27%, cao hơn cả sử dụng cần sa (21%) và lái xe ở ngưỡng nồng độ cồn (13%)."
  },
  {
    "id": "fc71",
    "sectionId": "s6",
    "tag": "Drowsiness",
    "front": "Hai phương pháp triển khai Hệ thống phát hiện buồn ngủ (Driver Drowsiness Detection) là gì?",
    "back": "1. Gián tiếp qua cảm biến góc lái (Steering Angle Sensor) + thao tác bàn đạp/gia tốc ngang (như VW Fatigue Detection kích hoạt >65 km/h, lặp lại cảnh báo sau 15 phút); 2. Trực tiếp qua Camera 30fps trích xuất ROI đôi mắt để theo dõi chớp mắt và ngủ gật (microsleep)."
  },
  {
    "id": "fc72",
    "sectionId": "s6",
    "tag": "EBA / AEB",
    "front": "Quy trình can thiệp 3 bước của Hỗ trợ phanh khẩn cấp (AEB / EBA) hãng Bosch ở tốc độ >30 km/h?",
    "back": "1. Chuẩn bị hệ thống phanh & cảnh báo âm thanh/hình ảnh; 2. Giật phanh xung/phanh một phần nếu tài xế chưa phản ứng; 3. Tăng áp suất phanh tối đa (hoặc tự phanh dừng hẳn) nếu tài xế đạp phanh không đủ lực hoặc không phản ứng."
  },
  {
    "id": "fc73",
    "sectionId": "s6",
    "tag": "ABS",
    "front": "ABS có phải là hệ thống ADAS không? 4 thành phần chính và nguyên lý phanh xung của ABS là gì?",
    "back": "ABS KHÔNG phải ADAS mà là tính năng an toàn thuộc hệ thống ESC. Gồm: Cảm biến tốc độ bánh xe, Van (3 trạng thái), Bơm thủy lực và Bộ điều khiển ABS. Thực hiện phanh xung tới 20 lần/giây để ngăn bó cứng bánh, giúp xe vừa phanh vừa đánh lái tránh vật cản."
  },
  {
    "id": "fc74",
    "sectionId": "s6",
    "tag": "Cross Wind",
    "front": "Hỗ trợ ổn định khi có gió ngang (Cross Wind Assist) hoạt động như thế nào?",
    "back": "Dùng cảm biến hệ thống cân bằng điện tử ESP (góc lái, gia tốc ngang, xoay trục đứng). Trên Mercedes CSA (tốc độ >80 km/h / 50 mph), hệ thống tự động phanh có tính toán các bánh trước và sau ở PHÍA GIÓ THỔI TỚI để tạo mô-men đối kháng giữ xe đi thẳng làn."
  },
  {
    "id": "fc75",
    "sectionId": "s6",
    "tag": "EBA / AEB",
    "front": "Dải tốc độ hoạt động của Phanh khẩn cấp chủ động trên Renault Clio là bao nhiêu?",
    "back": "Phát hiện xe đang di chuyển ở tốc độ 7–170 km/h (4–105 mph); phát hiện xe đang dừng, người đi bộ và người đi xe đạp ở tốc độ 7–80 km/h (4–50 mph)."
  },
  {
    "id": "fc76",
    "sectionId": "s7",
    "tag": "Quy trình",
    "front": "Các vai trò chính và phương pháp quản lý trong quy trình phát triển chức năng ADAS?",
    "back": "Bên liên quan/OEM (A) đặt yêu cầu → Kỹ sư phát triển chức năng & SW/HW/Tích hợp hệ thống (B) → Kỹ sư kiểm thử (C). Các công ty ưu tiên quy trình Agile (Scrum, Kanban, XP) kết hợp mô hình chữ V (V-Model) thay vì thác nước."
  },
  {
    "id": "fc77",
    "sectionId": "s7",
    "tag": "Chi phí lỗi",
    "front": "Tại sao phải đẩy mạnh kiểm thử sớm trong nhà (Mô phỏng, SIL, HIL) trước khi chạy thử ngoài trời?",
    "back": "Vì chi phí sửa lỗi tăng theo hàm mũ ở giai đoạn cuối dự án; kiểm thử trong nhà rẻ, an toàn cho các ca va chạm (chạy hàng chục nghìn lần), linh hoạt đổi tham số và tái sử dụng được mô hình xe/cảm biến cho nhiều chức năng ADAS."
  },
  {
    "id": "fc78",
    "sectionId": "s7",
    "tag": "Mô phỏng",
    "front": "Kiểm thử Mô phỏng (Simulation) là gì và các công cụ phổ biến được nhắc đến trong khóa học?",
    "back": "Toàn bộ từ môi trường, người lái, cảm biến, thuật toán ADAS đến chấp hành đều chạy ảo trên máy tính để tạo mẫu nhanh (prototyping). Công cụ tiêu biểu: CARLA (mã nguồn mở), VTD (Virtual Test Drive), ADTF và ROS."
  },
  {
    "id": "fc79",
    "sectionId": "s7",
    "tag": "SIL",
    "front": "Software-in-the-Loop (SIL) khác gì với mô phỏng thuần túy (Simulation)?",
    "back": "Trong SIL, mô hình mẫu trên PC được thay bằng MÃ NGUỒN NHÚNG THẬT (C/C++ sản xuất thương mại) bọc trong một lớp wrapper chạy cùng môi trường/cảm biến ảo trên PC, giúp phát hiện lỗi giới hạn bộ nhớ trước khi nạp xuống ECU thật."
  },
  {
    "id": "fc80",
    "sectionId": "s7",
    "tag": "HIL",
    "front": "Hardware-in-the-Loop (HIL) hoạt động theo hai cấu hình chính nào?",
    "back": "1. ECU thật (đã nạp phần mềm ADAS thật) nhận tín hiệu giả lập từ cảm biến/môi trường ảo (như Vector DYNA4) theo thời gian thực; 2. Cảm biến thật + thuật toán nhận thức thật kết nối với mô phỏng restbus/ECU mềm (như NI + IPG CarMaker)."
  },
  {
    "id": "fc81",
    "sectionId": "s7",
    "tag": "DIL",
    "front": "Driver-in-the-Loop (DIL) là gì?",
    "back": "Là phương pháp kiểm thử thời gian thực trong phòng lab, nơi người lái thật điều khiển vô-lăng, chân ga, phanh thật tác động vào chiếc xe và môi trường giao thông hoàn toàn mô phỏng (ví dụ demo kiểm thử AEB của Claytex)."
  },
  {
    "id": "fc82",
    "sectionId": "s7",
    "tag": "Đường thử",
    "front": "Ưu điểm của kiểm thử trên Đường thử chuyên dụng (Test Track) là gì?",
    "back": "Là môi trường ngoài trời được kiểm soát hoàn toàn (không có dân thường), có tính xác định (deterministic) và tái tạo lại cùng một kịch bản với các tham số tốc độ/giảm tốc khác nhau với độ chính xác cực cao."
  },
  {
    "id": "fc83",
    "sectionId": "s7",
    "tag": "Thiết bị thử nghiệm",
    "front": "Mục tiêu mềm có dẫn hướng (GST) và bệ phóng LaunchPad (hãng AB Dynamics) dùng để làm gì?",
    "back": "GST (Guided Soft Target) là vỏ xe giả bằng xốp mềm đặt trên bệ robot điều khiển từ xa, có thể bị đâm vỡ tung rồi lắp ráp lại tái sử dụng nhiều lần trong bài test va chạm AEB. LaunchPad là bệ robot mang hình nộm VRU (người lớn, trẻ em, xe đạp)."
  },
  {
    "id": "fc84",
    "sectionId": "s7",
    "tag": "Thiết bị thử nghiệm",
    "front": "Tại sao cần lắp Robot lái xe (steering & pedal robots) và đồng bộ thời gian GPS trên đường thử?",
    "back": "Robot điều khiển vô-lăng, ga, phanh, côn theo quỹ đạo phần mềm cực kỳ chính xác mà con người không làm nổi và giữ an toàn cho nhân sự khi thử va chạm; đồng bộ thời gian GPS giúp đồng bộ dữ liệu giữa xe Ego và nhiều mục tiêu."
  },
  {
    "id": "fc85",
    "sectionId": "s7",
    "tag": "Đường thực tế",
    "front": "Tại sao kiểm thử môi trường thực tế (Real-world Testing) là bước bắt buộc cuối cùng dù tốn kém và rủi ro pháp lý?",
    "back": "Vì môi trường thực tế có vô số tham số bất định không thể mô hình hóa hết trong phòng lab hay đường thử. Do rủi ro tai nạn và trách nhiệm pháp lý cao nên cần xin phép chính quyền và chỉ làm sau cùng."
  },
  {
    "id": "fc86",
    "sectionId": "s8",
    "tag": "Tài liệu",
    "front": "Hai đầu sách tham khảo lớn được giảng viên khuyến nghị ở Phần 8 là gì?",
    "back": "1. 'Handbook of Driver Assistance Systems' (Sổ tay hệ thống hỗ trợ lái xe); 2. 'Machine Learning and Embedded Computing for ADAS'."
  },
  {
    "id": "fc87",
    "sectionId": "s8",
    "tag": "Dự án Python",
    "front": "Trong 7 bài tập lập trình tùy chọn, bài toán Phát hiện đèn giao thông phân loại thành mấy lớp (class)?",
    "back": "Dùng YOLOv3 trích xuất vùng đèn giao thông rồi đưa vào CNN (hoặc thuật toán màu) phân loại thành 4 lớp: Đỏ (Red), Vàng (Yellow), Xanh lá (Green) và Tắt/Không hoạt động (Inactive)."
  },
  {
    "id": "fc88",
    "sectionId": "s8",
    "tag": "Dự án Python",
    "front": "Các bộ dữ liệu công khai và thư viện GUI Python nào được gợi ý cho 7 bài thực hành?",
    "back": "Bộ dữ liệu video/ảnh: KITTI, nuScenes. Thuật toán phát hiện vật thể: YOLOv3. Thư viện giao diện mô phỏng cụm đồng hồ (UI): PyQt, Tkinter, wxWidgets."
  }
];

window.ADAS_DATA.quizzes = [
  {
    "id": "q01",
    "sectionId": "s2",
    "q": "Theo 5 giai đoạn của một vụ tai nạn giao thông trong Sổ tay ADAS, các hệ thống ADAS và An toàn chủ động (Active Safety) hoạt động chủ yếu ở giai đoạn nào?",
    "options": [
      "Giai đoạn 4 (Trong khi va chạm) và Giai đoạn 5 (Sau va chạm)",
      "Giai đoạn 3 (Va chạm không thể tránh khỏi) và Giai đoạn 4 (Trong khi va chạm)",
      "Giai đoạn 1 (Lái xe bình thường) và Giai đoạn 2 (Giai đoạn nguy hiểm)",
      "Chỉ hoạt động ở Giai đoạn 5 (Sau va chạm)"
    ],
    "answer": 2,
    "explain": "Active Safety và ADAS hoạt động liên tục khi lái xe bình thường (GĐ 1) và khi xuất hiện tình huống nguy hiểm (GĐ 2) để ngăn chặn tai nạn. Giai đoạn 3–4 là vai trò của An toàn bị động (túi khí, căng đai)."
  },
  {
    "id": "q02",
    "sectionId": "s2",
    "q": "Túi khí (Airbag) được phân loại vào nhóm hệ thống nào sau đây?",
    "options": [
      "Hệ thống ADAS cấp độ 1",
      "Hệ thống An toàn bị động (Passive Safety)",
      "Hệ thống An toàn chủ động (Active Safety)",
      "Hệ thống hỗ trợ lái phương dọc"
    ],
    "answer": 1,
    "explain": "Túi khí không giúp ngăn chặn va chạm xảy ra mà chỉ bung ra ở giai đoạn va chạm để giảm thiểu chấn thương cho người ngồi, nên thuộc nhóm An toàn bị động (Passive Safety)."
  },
  {
    "id": "q03",
    "sectionId": "s2",
    "q": "Đâu là trình tự đúng của 5 khối trong Sơ đồ khối tổng quát (General Block Diagram) của một hệ thống ADAS?",
    "options": [
      "Môi trường → Cảm biến → Nhận thức → Xử lý & Ra quyết định → Chấp hành",
      "Cảm biến → Môi trường → Xử lý → Nhận thức → Chấp hành",
      "Môi trường → Nhận thức → Cảm biến → Chấp hành → Xử lý",
      "Nhận thức → Môi trường → Cảm biến → Xử lý → Chấp hành"
    ],
    "answer": 0,
    "explain": "Sơ đồ khối chuẩn xuyên suốt khóa học gồm 5 bước tuần tự: Môi trường (Environment) → Cảm biến (Sensors) → Nhận thức (Perception/Sensor Fusion) → Xử lý & Ra quyết định (Processing) → Chấp hành (Actuation)."
  },
  {
    "id": "q04",
    "sectionId": "s2",
    "q": "Theo chuẩn tự hành SAE, điểm khác biệt giữa Cấp độ 1 và Cấp độ 2 nằm ở hai từ khóa nào?",
    "options": [
      "Cấp độ 1 dùng Radar HOẶC Lidar; Cấp độ 2 dùng cả hai",
      "Cấp độ 1 hoạt động ban ngày; Cấp độ 2 hoạt động cả ban đêm",
      "Cấp độ 1 không cần tài xế; Cấp độ 2 chỉ chạy trong khu vực giới hạn",
      "Cấp độ 1 điều khiển phương ngang HOẶC phương dọc; Cấp độ 2 điều khiển đồng thời cả phương ngang VÀ phương dọc"
    ],
    "answer": 3,
    "explain": "Ở SAE L1, xe chỉ tự động điều khiển phương ngang (LKA) HOẶC phương dọc (ACC). Lên SAE L2 (Partial Automation), xe thực hiện đồng thời cả phương ngang VÀ phương dọc."
  },
  {
    "id": "q05",
    "sectionId": "s2",
    "q": "Theo quy ước Hệ tọa độ xe chủ thể (Ego Coordinate System) được giảng trong khóa học, gốc tọa độ (0, 0, 0) được đặt tại đâu?",
    "options": [
      "Tâm hình học của chiếc xe",
      "Chính giữa đầu xe (vị trí gắn Radar trước)",
      "Trung điểm của trục bánh sau",
      "Trung điểm của trục bánh trước"
    ],
    "answer": 2,
    "explain": "Giảng viên nhấn mạnh sinh viên mới hay nhầm gốc tọa độ nằm ở tâm xe, nhưng thực tế gốc tọa độ chuẩn của Ego vehicle nằm ở trung điểm của trục bánh sau, với +X hướng về phía trước và +Y hướng sang trái."
  },
  {
    "id": "q06",
    "sectionId": "s2",
    "q": "Trong hệ tọa độ 3D của xe chủ thể, cần tổng cộng bao nhiêu tham số để xác định đầy đủ vị trí và hướng của xe?",
    "options": [
      "3 tham số (X, Y, yaw)",
      "6 tham số (X, Y, Z, roll, pitch, yaw)",
      "4 tham số (X, Y, Z, yaw)",
      "9 tham số"
    ],
    "answer": 1,
    "explain": "Trong không gian 2D chỉ cần 3 tham số (X, Y và góc yaw). Trong không gian 3D cần 6 tham số gồm 3 tọa độ tịnh tiến (X, Y, Z) và 3 góc xoay (roll, pitch, yaw)."
  },
  {
    "id": "q07",
    "sectionId": "s2",
    "q": "Trường nhìn 2D (2D Field of View) của một cảm biến được xác định bởi hai thông số nào?",
    "options": [
      "Cự ly tối thiểu/tối đa và góc mở ngang tối thiểu/tối đa",
      "Độ phân giải ảnh và tốc độ khung hình",
      "Góc mở dọc và tần số quét",
      "Kích thước ăng-ten và điện áp hoạt động"
    ],
    "answer": 0,
    "explain": "FoV 2D được xác định bởi phạm vi khoảng cách (Min & Max range) và góc mở ngang (Horizontal angle). Nếu chuyển sang FoV 3D thì bổ sung thêm góc mở dọc (Vertical angle)."
  },
  {
    "id": "q08",
    "sectionId": "s2",
    "q": "Cấp độ SAE nào cho phép xe tự hành hoàn toàn không cần tài xế nhưng vẫn bị giới hạn trong một khu vực địa lý nhất định (như dịch vụ robotaxi Waymo)?",
    "options": [
      "SAE Cấp độ 2",
      "SAE Cấp độ 3",
      "SAE Cấp độ 5",
      "SAE Cấp độ 4"
    ],
    "answer": 3,
    "explain": "SAE Cấp độ 4 (High Automation) cho phép xe tự vận hành không cần tài xế nhưng chỉ hoạt động được trong khu vực địa lý/điều kiện xác định, khác với Cấp độ 5 là tự hành ở mọi nơi."
  },
  {
    "id": "q09",
    "sectionId": "s2",
    "q": "Một tình huống nguy hiểm xảy ra: người lái nhìn thấy người đi bộ băng qua đường, nhận thức được nguy hiểm phải phanh, nhưng đạp phanh không kịp thời dẫn tới va chạm. Đây thuộc nguyên nhân cốt lõi nào?",
    "options": [
      "Không nhận định được đó là tình huống nguy hiểm",
      "Thiếu tập trung hoàn toàn do nghe điện thoại",
      "Không thể thực hiện biện pháp xử lý kịp thời",
      "Lỗi cảm biến Ultrasonic"
    ],
    "answer": 2,
    "explain": "Trong 3 nguyên nhân cốt lõi: (1) không nhận thức (lơ là), (2) có nhận thức nhưng không đánh giá được nguy hiểm (mệt mỏi), (3) có nhận thức và đánh giá được nguy hiểm nhưng không kịp hành động khắc phục đúng lúc."
  },
  {
    "id": "q10",
    "sectionId": "s2",
    "q": "Tiêu chuẩn an toàn chức năng nào được giảng viên nhấn mạnh là bắt buộc phải biết nếu muốn làm việc hoặc phỏng vấn trong ngành phát triển ADAS ô tô?",
    "options": [
      "ISO 9001",
      "ISO 26262",
      "IEEE 802.11",
      "OpenCV Standard"
    ],
    "answer": 1,
    "explain": "ISO 26262 là tiêu chuẩn an toàn chức năng bắt buộc đối với mọi công ty phát triển phần cứng/phần mềm ô tô và ADAS (như nền tảng mở rộng của Veoneer tuân thủ ISO 26262)."
  },
  {
    "id": "q11",
    "sectionId": "s3",
    "q": "Tại sao Radar ô tô (76–81 GHz) thường được gọi là Radar sóng milimet (millimeter-wave radar)?",
    "options": [
      "Vì cảm biến chỉ quét được vật thể có kích thước vài milimet",
      "Vì tần số GHz rất cao tạo ra bước sóng cực nhỏ cỡ milimet, giúp thiết kế ăng-ten siêu gọn",
      "Vì tầm quét tối đa của nó chỉ vài milimet",
      "Vì nó sử dụng tia laser có bước sóng milimet"
    ],
    "answer": 1,
    "explain": "Theo công thức λ = c / f, khi tần số rất cao (76–81 GHz), bước sóng giảm xuống chỉ còn vài milimet, cho phép chế tạo ăng-ten và cảm biến Radar kích thước rất nhỏ gọn (~4–6 cm)."
  },
  {
    "id": "q12",
    "sectionId": "s3",
    "q": "Kỹ thuật xử lý tín hiệu nào chiếm hơn 80% các cảm biến Radar dùng trong ADAS và xe tự lái hiện nay?",
    "options": [
      "FMCW (Frequency Modulated Continuous Wave)",
      "Secondary Radar (Radar thứ cấp)",
      "Pulse Radar (Radar xung)",
      "Unmodulated CW Radar"
    ],
    "answer": 0,
    "explain": "Radar xung dùng chủ yếu trong hàng không tầm hàng trăm km. Trong ô tô (tầm tối đa ~300–400m), hơn 80% cảm biến sử dụng công nghệ sóng liên tục điều biến tần số FMCW."
  },
  {
    "id": "q13",
    "sectionId": "s3",
    "q": "Cảm biến nào dưới đây có khả năng đo TRỰC TIẾP vận tốc tương đối của vật thể mục tiêu mà không cần so sánh qua nhiều khung hình?",
    "options": [
      "Camera đơn (Monocular)",
      "Cảm biến siêu âm (Ultrasonic)",
      "Cảm biến Lidar",
      "Cảm biến Radar (nhờ hiệu ứng Doppler)"
    ],
    "answer": 3,
    "explain": "Radar sử dụng hiệu ứng Doppler trên sóng vô tuyến phản xạ để đo trực tiếp vận tốc tương đối (có dấu âm/dương theo hướng). Camera, Lidar và Ultrasonic phải suy ra chuyển động qua nhiều khung hình/lần quét."
  },
  {
    "id": "q14",
    "sectionId": "s3",
    "q": "So sánh Trường nhìn (FoV) giữa Radar tầm xa (LRR) và Radar tầm ngắn (SRR):",
    "options": [
      "LRR có góc mở rất rộng (±60°), SRR có góc mở rất hẹp (±4°)",
      "Cả LRR và SRR đều có tầm quét 100m và góc mở ±45°",
      "LRR tầm ~200–350m với góc mở hẹp (±4° đến ±7°); SRR tầm ~30–50m với góc mở rộng (tới ±60°)",
      "LRR chỉ gắn ở cản sau, SRR chỉ gắn trên nóc xe"
    ],
    "answer": 2,
    "explain": "LRR cần quét xa dọc theo một làn đường cao tốc nên tầm xa 200–350m nhưng góc hẹp (~±4°–7°). SRR cần quan sát góc rộng gần xe nên tầm 30–50m nhưng góc mở rất rộng (~±60°)."
  },
  {
    "id": "q15",
    "sectionId": "s3",
    "q": "Trong các loại cảm biến chính của ADAS, cảm biến nào là duy nhất nhận biết được màu sắc và kết cấu bề mặt để đọc biển báo, đèn giao thông?",
    "options": [
      "Radar",
      "Camera",
      "Lidar",
      "Ultrasonic"
    ],
    "answer": 1,
    "explain": "Camera hoạt động dựa trên cảm biến ánh sáng thụ động nên nhìn thấy được màu sắc và kết cấu như mắt người; Radar, Lidar và Ultrasonic không nhận biết được màu sắc biển báo hay đèn tín hiệu."
  },
  {
    "id": "q16",
    "sectionId": "s3",
    "q": "Trong công thức đo độ sâu Z bằng Camera kép (Stereo Camera), đại lượng 'd' (Disparity) biểu thị điều gì?",
    "options": [
      "Độ dịch chuyển ngang của điểm ảnh cùng vật thể giữa ảnh trái và ảnh phải",
      "Khoảng cách vật lý cố định giữa hai ống kính (Baseline)",
      "Tiêu cự của hai ống kính",
      "Độ phân giải của cảm biến hình ảnh"
    ],
    "answer": 0,
    "explain": "Disparity (độ chênh lệch thị sai) 'd' là độ dịch chuyển ngang giữa hai bức ảnh chụp cùng một khung cảnh từ hai ống kính cách nhau khoảng Baseline 'B'. Biết F, B và d sẽ tính ra độ sâu Z."
  },
  {
    "id": "q17",
    "sectionId": "s3",
    "q": "Đặc tính nào KHÔNG đúng về cảm biến siêu âm (Ultrasonic) trong ADAS?",
    "options": [
      "Sử dụng sóng âm có tần số trên 20 kHz, tai người không nghe thấy",
      "Có giá thành rẻ nhất trong các loại cảm biến và hoạt động bền bỉ trong thời tiết xấu",
      "Tốc độ truyền sóng trong không khí vào khoảng 340 m/s",
      "Có khả năng phát hiện và phân loại biển báo ở khoảng cách 250 mét"
    ],
    "answer": 3,
    "explain": "Ultrasonic có tầm hoạt động rất ngắn (không quá 20–30m) và không thấy màu sắc/hình ảnh nên chuyên dùng cho đỗ xe tầm gần, không thể đọc biển báo hay quét 250m."
  },
  {
    "id": "q18",
    "sectionId": "s3",
    "q": "Cảm biến Lidar hoạt động dựa trên nguyên lý nào và tạo ra dạng dữ liệu gì?",
    "options": [
      "Hiệu ứng Doppler sóng vô tuyến → tạo danh sách điểm RCS",
      "Cảm biến ánh sáng thụ động → tạo ảnh RGB 2D",
      "Thời gian bay (Time of Flight) của tia laser → tạo Đám mây điểm 3D (Point Cloud: X, Y, Z, intensity)",
      "Sóng âm phản xạ → tạo khoảng cách 1D"
    ],
    "answer": 2,
    "explain": "Lidar phát hàng triệu/hàng tỷ photon laser và đo Time of Flight khi tia sáng dội ngược về, tạo ra mạng lưới điểm dày đặc gọi là Point Cloud với tọa độ X, Y, Z và cường độ phản xạ."
  },
  {
    "id": "q19",
    "sectionId": "s3",
    "q": "Vai trò phổ biến nhất của cảm biến Lidar đối với các hệ thống ADAS hiện nay (khi giá thành Lidar còn cao) là gì?",
    "options": [
      "Thay thế hoàn toàn Camera trong nhận diện đèn giao thông",
      "Làm hệ thống cảm biến tham chiếu chuẩn (Ground Truth / Reference) phục vụ kiểm thử chức năng ADAS",
      "Thay thế cảm biến siêu âm để đỗ xe giá rẻ",
      "Thay thế túi khí trong an toàn bị động"
    ],
    "answer": 1,
    "explain": "Do giá thành Lidar còn đắt nên chưa gắn đại trà trên xe ADAS phổ thông, mà được dùng làm cảm biến tham chiếu chuẩn (reference/ground truth) có độ chính xác cao khi kiểm thử hệ thống ADAS."
  },
  {
    "id": "q20",
    "sectionId": "s3",
    "q": "Mối quan hệ giữa GNSS và GPS là gì, và cần tối thiểu bao nhiêu vệ tinh để định vị chính xác?",
    "options": [
      "GNSS là hệ thống vệ tinh định vị toàn cầu tổng thể (gồm GPS, GLONASS, Galileo, BeiDou...); cần tối thiểu 4 vệ tinh",
      "GPS là tập hợp tổng thể, GNSS là một hệ thống con của Nga; cần 2 vệ tinh",
      "GNSS chỉ dùng trong nhà, GPS dùng ngoài trời; cần 1 vệ tinh",
      "GNSS và GPS là hai loại cảm biến IMU đo góc xoay"
    ],
    "answer": 0,
    "explain": "GNSS bao trùm nhiều chòm vệ tinh của các quốc gia, trong đó GPS là hệ thống của Mỹ (>24 vệ tinh). Bộ thu dùng đồng hồ nguyên tử và phương pháp đo ba cạnh (trilateration) với tối thiểu 4 vệ tinh để định vị chính xác."
  },
  {
    "id": "q21",
    "sectionId": "s3",
    "q": "Một bộ IMU đầy đủ (gồm gia tốc kế, con quay hồi chuyển và từ kế) cung cấp bao nhiêu thông số đo lường?",
    "options": [
      "3 thông số",
      "6 thông số",
      "12 thông số",
      "9 thông số (3 gia tốc X/Y/Z, 3 góc quay roll/pitch/yaw, 3 trục từ trường)"
    ],
    "answer": 3,
    "explain": "Bộ IMU gồm 3 cảm biến thành phần: Gia tốc kế (3 trục), Con quay hồi chuyển (3 góc roll, pitch, yaw) và Từ kế (3 trục từ trường), tổng cộng cung cấp 9 thông số."
  },
  {
    "id": "q22",
    "sectionId": "s3",
    "q": "Theo bảng so sánh các cảm biến ở cuối Phần 3, tiêu chí nào mà Camera đạt mức 'Xuất sắc' còn Radar chỉ ở mức 'Hạn chế'?",
    "options": [
      "Đo vận tốc trực tiếp và độ bền bỉ trong sương mù, mưa tuyết",
      "Đo khoảng cách ở tầm 250m",
      "Tạo đường bao (Boundary) và phân loại đối tượng (Object classification)",
      "Phát hiện chướng ngại vật trong đêm tối hoàn toàn"
    ],
    "answer": 2,
    "explain": "Camera xuất sắc về tạo đường bao (bounding box) và phân loại đối tượng (ô tô, người đi bộ, biển báo), trong khi Radar hạn chế ở hai mặt này nhưng xuất sắc ở đo vận tốc trực tiếp, khoảng cách và thời tiết xấu."
  },
  {
    "id": "q23",
    "sectionId": "s4",
    "q": "Ưu điểm lớn nhất của Mạng nơ-ron tích chập (CNN - Deep Learning) so với phương pháp thị giác máy tính cổ điển hay SVM trong bài toán TSR là gì?",
    "options": [
      "Hoàn toàn không cần dữ liệu huấn luyện",
      "Không cần GPU để huấn luyện và chạy được trên vi điều khiển 8-bit",
      "Tự động học các đặc trưng từ ảnh thô mà không cần kỹ sư trích xuất đặc trưng thủ công",
      "Chỉ cần 1 bức ảnh duy nhất để đạt độ chính xác 100%"
    ],
    "answer": 2,
    "explain": "Phương pháp cổ điển và ML (như SVM) cần bước trích xuất đặc trưng thủ công tốn công sức. CNN tự động học trực tiếp các đặc trưng từ lượng dữ liệu ảnh lớn và phân loại ở lớp đầu ra."
  },
  {
    "id": "q24",
    "sectionId": "s4",
    "q": "Lượng dữ liệu thô do 10 Camera Full HD (1920x1080, 30 fps, ~4 MB/khung hình) tạo ra trong 1 giây vào khoảng bao nhiêu?",
    "options": [
      "Khoảng 12 MB/giây",
      "Khoảng 1,2 GB/giây (1.200 MB/giây)",
      "Khoảng 120 MB/giây",
      "Khoảng 100 GB/giây"
    ],
    "answer": 1,
    "explain": "Một Camera Full HD ở 30 fps tạo ~4 MB × 30 = 120 MB/giây. Với 10 Camera (như xe Mobileye 11 Camera), tổng dữ liệu đạt khoảng 1.200 MB/giây (~1,2 GB/s), đòi hỏi lưu trữ hàng TB và năng lực tính toán AI lớn."
  },
  {
    "id": "q25",
    "sectionId": "s4",
    "q": "Tại sao trong thực tế công nghiệp hiện nay, AI/Deep Learning được dùng rộng rãi ở khối Nhận thức (Perception) nhưng vẫn dè dặt ở khối Ra quyết định (Decision Making)?",
    "options": [
      "Vì vấn đề độ tin cậy an toàn: chỉ 1% sai sót của AI trong logic phanh AEB có thể gây tai nạn chết người",
      "Vì khối Ra quyết định không có dữ liệu đầu vào",
      "Vì AI không thể chạy trên phần mềm",
      "Vì Luật giao thông cấm dùng AI ở khối Ra quyết định"
    ],
    "answer": 0,
    "explain": "Trong hệ thống an toàn như AEB, độ chính xác ra quyết định phải gần như tuyệt đối. Nếu logic AI có dù chỉ 1% khả năng bỏ sót khiến xe không phanh, tai nạn sẽ xảy ra nên khối này vẫn ưu tiên logic truyền thống hoặc đối chiếu kiểm định."
  },
  {
    "id": "q26",
    "sectionId": "s4",
    "q": "Để áp dụng Deep Learning vào bài toán phát hiện và phân loại đối tượng cho Radar ô tô, người ta thường dùng dữ liệu đầu vào dạng nào?",
    "options": [
      "Chỉ dùng 1 điểm tọa độ X, Y duy nhất",
      "Tệp âm thanh sóng siêu âm",
      "Ảnh màu RGB lấy từ Radar",
      "Các bản đồ phổ 2D (Tensor) như Range-Doppler (RD), Range-Azimuth (RA) và Azimuth-Doppler"
    ],
    "answer": 3,
    "explain": "Thay vì trích xuất kích thước/tốc độ thủ công, mạng CNN nhận trực tiếp vùng cắt trên bản đồ Range-Doppler (RD) hoặc tổ hợp 3 tensor 2D là Range-Azimuth, Range-Doppler và Azimuth-Doppler."
  },
  {
    "id": "q27",
    "sectionId": "s4",
    "q": "Những mạng Deep Learning nào sau đây được thiết kế chuyên biệt để xử lý dữ liệu đám mây điểm Lidar (Point Clouds)?",
    "options": [
      "YOLOv3 và OpenCV",
      "Support Vector Machine (SVM) và HoG",
      "PointNet, PointNet++, VoxNet, 3D ShapeNets",
      "Tkinter và PyQt"
    ],
    "answer": 2,
    "explain": "Bài báo tổng quan trong Phần 4 liệt kê các mạng DL nổi bật cho Lidar Point Clouds gồm 3D ShapeNets, VoxNet, 3D-GAN, PointNet và PointNet++."
  },
  {
    "id": "q28",
    "sectionId": "s4",
    "q": "Camera VIPER của hãng AdaSky (sử dụng thuật toán Deep Learning cho ADAS/AD) là loại Camera đặc biệt gì?",
    "options": [
      "Camera ống kính mắt cá dưới gầm xe",
      "Camera nhiệt hồng ngoại xa (FIR - Far Infrared) phát hiện vật thể, không gian trống và TTC",
      "Camera quay 360 độ gắn trên cần ăng-ten",
      "Camera chỉ dùng để giám sát vô-lăng"
    ],
    "answer": 1,
    "explain": "VIPER của AdaSky là Camera nhiệt hồng ngoại xa (FIR) độ phân giải cao, dùng thị giác máy tính Deep Learning (chuẩn Automotive SPICE) để phát hiện đối tượng, khoảng trống và tính thời gian va chạm TTC."
  },
  {
    "id": "q29",
    "sectionId": "s4",
    "q": "Khi hợp nhất dữ liệu (Sensor Fusion) giữa Radar và Camera bằng mạng Deep Learning (như CRF-Net của TUM), bước trung gian quan trọng là gì?",
    "options": [
      "Ánh xạ các điểm phát hiện Radar lên khung hình Camera (qua phép biến đổi xạ ảnh - projective transformation)",
      "Xóa toàn bộ ảnh Camera chỉ giữ lại tín hiệu Radar",
      "Chuyển ảnh Camera thành tín hiệu sóng siêu âm",
      "Tắt Radar khi trời mưa"
    ],
    "answer": 0,
    "explain": "Các điểm phát hiện của Radar được chiếu/ánh xạ lên không gian ảnh Camera (projective transformation) rồi đưa vào mạng hợp nhất (như CRF-Net) giúp phát hiện cả người đi bộ trong thời tiết xấu."
  },
  {
    "id": "q30",
    "sectionId": "s4",
    "q": "Trong bộ xử lý thị giác nhúng có hỗ trợ AI (như kiến trúc 3 khối được giảng ở Bài 19), công việc phát hiện người đi bộ được phân chia thế nào?",
    "options": [
      "Cả 3 khối đều chạy cùng một đoạn mã Python",
      "Nhân CNN chạy toàn bộ mã C++, bỏ qua khối vô hướng và Vector DSP",
      "Vector DSP chỉ cấp nguồn điện cho Camera",
      "Khối vô hướng 32-bit chạy thuật toán HoG cơ bản → Vector DSP xử lý nặng các vùng ROI → Nhân CNN chuyên dụng xác nhận có phải người đi bộ hay không"
    ],
    "answer": 3,
    "explain": "Cả 3 khối chia việc hiệu quả: khối vô hướng 32-bit xử lý cơ bản (C/C++, HoG), khối Vector DSP xử lý tín hiệu nặng cho các vùng quan tâm (ROI), và nhân CNN chuyên dụng thực hiện tính toán Deep Learning phân loại cuối cùng."
  },
  {
    "id": "q31",
    "sectionId": "s4",
    "q": "Sau khi huấn luyện và kiểm định mô hình Deep Learning trên PC/GPU (bằng TensorFlow, PyTorch...), hai thành phần nào được trích xuất để triển khai lên bộ xử lý nhúng trên xe?",
    "options": [
      "Toàn bộ tập dữ liệu huấn luyện (Terabytes) và mã nguồn Python thô",
      "Màn hình hiển thị và bàn phím máy tính",
      "Đồ thị của mạng (Network Graph) và các Trọng số (Weights)",
      "Cảm biến Lidar và bộ điều khiển túi khí"
    ],
    "answer": 2,
    "explain": "Quá trình huấn luyện nặng nề chỉ làm trên máy tính/GPU; khi triển khai (deployment) lên ECU nhúng chỉ cần nạp Đồ thị mạng (số lớp, số nút) và Trọng số (Weights) đã huấn luyện để suy luận thời gian thực."
  },
  {
    "id": "q32",
    "sectionId": "s4",
    "q": "Bộ dữ liệu NuScenes của Aptiv nổi bật vì lý do gì?",
    "options": [
      "Chỉ chứa dữ liệu văn bản luật giao thông",
      "Bao gồm đồng bộ dữ liệu của cả Radar, Camera và Lidar",
      "Chỉ chứa hình ảnh biển báo giao thông Đức",
      "Là phần mềm mô phỏng đường thử cơ khí"
    ],
    "answer": 1,
    "explain": "NuScenes (của Aptiv) là một trong những bộ dữ liệu hiếm hoi và chất lượng hàng đầu thế giới tích hợp đầy đủ dữ liệu đa cảm biến gồm Radar, Camera và Lidar."
  },
  {
    "id": "q33",
    "sectionId": "s5",
    "q": "Trên hệ thống ACC có chức năng Stop and Go (như ví dụ của Ford và xe tải MAN), điều gì xảy ra nếu xe dừng hẳn do tắc đường lâu hơn 2–3 giây?",
    "options": [
      "Xe tự động tắt máy và khóa cửa",
      "Người lái phải chủ động nhấn nút RESUME trên vô-lăng hoặc đạp nhẹ bàn đạp ga để xe lăn bánh lại",
      "Hệ thống vẫn tự tăng tốc bất kể bao lâu",
      "Xe tự động chuyển sang số lùi"
    ],
    "answer": 1,
    "explain": "Nếu dòng xe lăn bánh lại trong vòng ~2 giây (MAN) hoặc ~3 giây (Ford), ACC Stop & Go tự động chạy tiếp. Nếu dừng quá khoảng thời gian đó, tài xế cần xác nhận bằng nút RESUME hoặc đạp nhẹ ga."
  },
  {
    "id": "q34",
    "sectionId": "s5",
    "q": "Hệ thống ACC tiêu chuẩn sử dụng loại cảm biến chính nào và vì sao lại chọn trường nhìn đó?",
    "options": [
      "Radar tầm xa (LRR) tầm ~200–250m, góc hẹp (~±4°) để quét xa dọc theo làn đường cao tốc",
      "Cảm biến Ultrasonic tầm 5m vì giá rẻ nhất",
      "Radar tầm ngắn gắn ở hai cửa sau",
      "Camera nội thất hướng vào người lái"
    ],
    "answer": 0,
    "explain": "Ở tốc độ cao trên cao tốc (100–200 km/h), quãng đường phanh rất dài nên ACC bắt buộc dùng LRR quét xa 200–250m với góc mở hẹp ±4° vừa đủ bao phủ làn đường rộng 3–4m."
  },
  {
    "id": "q35",
    "sectionId": "s5",
    "q": "Khi đã bật công tắc trên xe, hệ thống Cảnh báo phương tiện cắt ngang phía sau (RCTA) chỉ thực sự kích hoạt hoạt động khi nào?",
    "options": [
      "Khi xe chạy trên cao tốc ở tốc độ >80 km/h",
      "Khi xe bật đèn pha chiếu xa vào ban đêm",
      "Khi người lái tắt máy và hé mở cửa xe",
      "Khi xe cài số lùi (R) để lùi ra khỏi chỗ đỗ"
    ],
    "answer": 3,
    "explain": "Đúng như tên gọi Rear Cross Traffic Alert, RCTA chỉ tự động kích hoạt khi cần số ở vị trí lùi (R) để giám sát phương tiện cắt ngang từ hai bên phía sau."
  },
  {
    "id": "q36",
    "sectionId": "s5",
    "q": "Hệ thống Cảnh báo mở cửa xe an toàn (Vehicle Exit Alert) trên xe Audi có đặc điểm vận hành nào sau đây?",
    "options": [
      "Chỉ hoạt động khi xe đang chạy trên 50 km/h",
      "Tự động phanh khẩn cấp bánh sau khi có xe máy đi tới",
      "Hoạt động khi xe đã dừng, hé mở cửa, và duy trì hiệu lực khoảng 3 phút sau khi tắt máy",
      "Sử dụng Camera gắn trên trần xe nhìn xuyên qua ghế sau"
    ],
    "answer": 2,
    "explain": "Vehicle Exit Alert trên Audi kích hoạt khi xe đứng yên và người ngồi mở hé cửa (duy trì ~3 phút sau khi tắt máy), dùng 2 Radar góc sau và chỉ cảnh báo bằng dải đèn LED/âm thanh chứ không phanh vì xe đã dừng."
  },
  {
    "id": "q37",
    "sectionId": "s5",
    "q": "Tại sao hệ thống Cảnh báo phương tiện cắt ngang phía trước (FCTA) chỉ hoạt động khi xe chủ thể chạy ở tốc độ rất thấp (ví dụ ≤10 km/h ở Mazda hoặc ≤15 km/h ở Lexus)?",
    "options": [
      "Vì cảm biến Radar trước bị hỏng ở tốc độ cao",
      "Vì khi tiến vào giao lộ không ưu tiên cần nhường đường, xe luôn giảm tốc độ; nếu chạy nhanh tức là đường ưu tiên đi thẳng",
      "Vì hộp số tự động không cho phép chạy quá 15 km/h",
      "Vì FCTA dùng cảm biến siêu âm không bắt kịp tốc độ cao"
    ],
    "answer": 1,
    "explain": "Khi xe giảm tốc tiến vào giao lộ khuất tầm nhìn mới cần FCTA quét xe cắt ngang hai bên; nếu xe ego chạy tốc độ cao (trên tuyến ưu tiên) thì hệ thống không kích hoạt cảnh báo gây phiền nhiễu."
  },
  {
    "id": "q38",
    "sectionId": "s5",
    "q": "Mục đích chính của hệ thống Cảnh báo va chạm phía trước (FCW) là gì và nó khác AEB ở điểm nào?",
    "options": [
      "Ngăn ngừa va chạm từ phía sau (rear-end collision) bằng cảnh báo sớm; FCW chủ yếu cảnh báo và phanh nhẹ/chuẩn bị phanh chứ không tự dừng hẳn xe như AEB",
      "Giúp xe tự đỗ vào chuồng vuông góc",
      "Tự động đánh lái giữ xe ở giữa làn đường",
      "Ngăn ngừa xe bị gió ngang thổi lệch làn trên cầu"
    ],
    "answer": 0,
    "explain": "FCW giảm tỷ lệ tai nạn đâm vào đuôi xe phía trước bằng cảnh báo 2 cấp độ (hình ảnh, âm thanh, căng đai, phanh xung/nạp áp suất phanh), còn việc tự động phanh lực tối đa dừng hẳn xe thuộc chức năng AEB."
  },
  {
    "id": "q39",
    "sectionId": "s5",
    "q": "Trong giao thông đi bên phải, hệ thống Hỗ trợ rẽ (Vehicle Turn Assist) giải quyết hai nguy cơ chính nào?",
    "options": [
      "Chỉ chuyển đổi đèn pha/cốt khi vào cua",
      "Chỉ hỗ trợ lùi xe vào bãi đỗ chéo góc",
      "Chỉ hỗ trợ mở cửa xe bên phụ",
      "Khi rẽ phải dễ va chạm xe đạp/người đi bộ song song cùng chiều; khi rẽ trái dễ va chạm xe đi ngược chiều"
    ],
    "answer": 3,
    "explain": "Khi rẽ phải (RHT) cần phát hiện xe đạp/người đi bộ đi song song bên phải (như Continental cho xe tải); khi rẽ trái cần phát hiện phương tiện đi ngược chiều ưu tiên và tự phanh kịp thời (như Audi Pre-sense)."
  },
  {
    "id": "q40",
    "sectionId": "s5",
    "q": "Sự khác biệt giữa Cảnh báo điểm mù (BSW) và Phát hiện điểm mù có tích hợp AES là gì?",
    "options": [
      "BSW dùng Radar, AES dùng Lidar",
      "AES chỉ hoạt động khi xe cài số lùi",
      "BSW chỉ đưa ra cảnh báo; AES (Automatic Emergency Steering) sẽ tự động đánh lái đưa xe về làn cũ nếu tài xế không kịp xử lý",
      "BSW không cần đèn xi-nhan, AES chỉ hoạt động khi đỗ xe"
    ],
    "answer": 2,
    "explain": "BSW dừng lại ở cảnh báo hình ảnh (gương chiếu hậu), âm thanh hoặc rung vô-lăng. Khi tích hợp AES, nếu tài xế vẫn chuyển làn gây nguy hiểm, hệ thống tự động đánh lái khẩn cấp kéo xe trở lại làn."
  },
  {
    "id": "q41",
    "sectionId": "s5",
    "q": "Trên hệ thống Hỗ trợ đỗ xe BÁN TỰ ĐỘNG (Semi-automatic Parking Assist), tài xế vẫn phải trực tiếp kiểm soát bộ phận nào?",
    "options": [
      "Chỉ điều khiển vô-lăng, hệ thống tự đạp ga và phanh",
      "Điều khiển chân ga, chân phanh và chuyển số; hệ thống chỉ tự động điều khiển vô-lăng",
      "Không phải làm gì cả, hệ thống điều khiển toàn bộ",
      "Chỉ điều khiển cần gạt mưa"
    ],
    "answer": 1,
    "explain": "Đánh lái là phần khó nhất khi đỗ xe nên hệ thống bán tự động tiếp quản hoàn toàn vô-lăng (như trên Audi A4, BMW, Chevrolet), còn tài xế phải giữ kiểm soát bàn đạp ga, phanh và sang số D/R."
  },
  {
    "id": "q42",
    "sectionId": "s5",
    "q": "Công nghệ đèn pha thích ứng hiện đại (như MULTIBEAM LED của Mercedes hay hệ thống của Bosch) làm thế nào để giữ tầm nhìn tối đa vào ban đêm mà không làm chói mắt xe ngược chiều?",
    "options": [
      "Dùng Camera phát hiện xe đối diện/phía trước và tắt độc lập một phần các bóng LED chiếu vào vùng xe đó, vẫn chiếu sáng phần đường còn lại",
      "Tắt hoàn toàn cả hai đèn pha khi thấy xe ngược chiều",
      "Chỉ bật đèn sương mù màu vàng",
      "Giảm tốc độ xe xuống dưới 20 km/h"
    ],
    "answer": 0,
    "explain": "Camera phát hiện xe ngược chiều hoặc xe phía trước, bộ điều khiển điều chỉnh từng mô-đun LED độc lập để tạo vùng bóng mờ che đúng vị trí xe kia trong khi vẫn giữ ánh sáng pha tối đa ở phần đường còn lại."
  },
  {
    "id": "q43",
    "sectionId": "s5",
    "q": "Tại sao hệ thống bảo vệ người ngồi chủ động (như VW Proactive Occupant Protection) lại tự động đóng cửa kính và cửa sổ trời khi phát hiện xe trượt bánh hoặc sắp va chạm?",
    "options": [
      "Để giữ ấm cho khoang lái",
      "Để chống bụi bay vào cảm biến Radar",
      "Để giảm lực cản gió giúp xe chạy nhanh hơn",
      "Để tối ưu hiệu quả bảo vệ của túi khí rèm (head/curtain airbags) và ngăn tay/người văng ra ngoài"
    ],
    "answer": 3,
    "explain": "Túi khí rèm tựa vào khung cửa sổ khi bung ra; việc đóng kín cửa kính (chừa khe nhỏ) và cửa sổ trời đảm bảo túi khí rèm bảo vệ vùng đầu tối ưu nhất và giảm nguy cơ văng ra ngoài."
  },
  {
    "id": "q44",
    "sectionId": "s5",
    "q": "Tính năng độc đáo của hệ thống PRE-SAFE PLUS (Mercedes-Benz) khi phát hiện nguy cơ bị xe khác đâm vào đuôi lúc xe mình đang đứng yên là gì?",
    "options": [
      "Tự động tăng ga phóng vượt đèn đỏ",
      "Bung túi khí ngoài phủ lên kính sau",
      "Nháy đèn hậu cảnh báo nhanh cho xe sau, siết dây đai an toàn và KHÓA CHẶT PHANH để tránh bị đẩy văng gây va chạm thứ cấp",
      "Tự động mở cốp xe để giảm xung lực"
    ],
    "answer": 2,
    "explain": "Radar sau của PRE-SAFE PLUS cảnh báo tài xế xe sau bằng đèn nguy hiểm nháy tần số cao, kéo căng đai và khóa chặt phanh nếu xe đứng yên nhằm tránh xe bị đẩy trượt đâm tiếp vào xe phía trước (va chạm thứ cấp)."
  },
  {
    "id": "q45",
    "sectionId": "s5",
    "q": "Hệ thống bảo vệ người đi bộ (Pedestrian Protection System - ví dụ Bosch, Continental, Volvo V40) sử dụng cảm biến gì và hành động như thế nào?",
    "options": [
      "Dùng Radar tầm xa để tự động phanh dừng xe trước người đi bộ",
      "Dùng cảm biến gia tốc ngoại vi và ống áp suất gắn sau cản trước để phát hiện va chạm, bật nâng nắp ca-pô (<100ms) và bung túi khí phủ kính chắn gió",
      "Dùng 12 cảm biến siêu âm để đánh lái vòng tránh",
      "Dùng Camera trong xe để phát hiện người đi bộ"
    ],
    "answer": 1,
    "explain": "Cần phân biệt rõ: AEB/Evasive Steering là ADAS tránh va chạm; còn Pedestrian Protection System là an toàn bị động — khi va chạm vừa xảy ra (cảm biến áp suất/gia tốc ở cản trước phát hiện), hệ thống nâng ca-pô <100ms và bung túi khí ngoài kính lái để giảm chấn thương."
  },
  {
    "id": "q46",
    "sectionId": "s5",
    "q": "Điều kiện để hệ thống Hỗ trợ đánh lái né tránh (Evasive Steering Support) của Ford/Mercedes can thiệp trợ lực đánh lái là gì?",
    "options": [
      "Người lái chủ động/theo bản năng bắt đầu xoay vô-lăng né vật cản, hệ thống lập tức tính quỹ đạo và bổ sung mô-men trợ lực lái chính xác",
      "Xe tự động đánh lái ngay cả khi người lái buông tay ngủ gật",
      "Chỉ hoạt động khi xe đang cài số lùi",
      "Chỉ hoạt động ở tốc độ dưới 5 km/h"
    ],
    "answer": 0,
    "explain": "Trong thiết lập của Ford và Mercedes, người lái vẫn là người khởi phát thao tác đánh lái né tránh; hệ thống hỗ trợ bằng cách bổ sung mô-men trợ lực lái chuẩn xác để vòng qua chướng ngại vật (xe buýt, người đi bộ, thân cây đổ) rồi lấy lại thẳng lái."
  },
  {
    "id": "q47",
    "sectionId": "s5",
    "q": "Trong một vụ va chạm trực diện được minh họa bởi Mazda, quá trình từ lúc phát hiện giảm tốc đột ngột đến khi túi khí bơm phồng hoàn toàn bằng khí Nitơ mất khoảng bao lâu?",
    "options": [
      "Khoảng 2 giây và 3 giây",
      "Khoảng 1 phút",
      "Khoảng 500 mili-giây và 1.000 mili-giây",
      "Phát hiện/hành động trong ~20 mili-giây và túi khí phồng trong ~30 mili-giây"
    ],
    "answer": 3,
    "explain": "Mô-đun điều khiển túi khí đánh giá lực giảm tốc và hành động trong khoảng ~20 ms, kích hoạt căng đai khẩn cấp và phản ứng hóa học tạo khí Nitơ làm phồng túi khí chỉ trong khoảng ~30 ms."
  },
  {
    "id": "q48",
    "sectionId": "s5",
    "q": "Hệ thống nào sau đây trong Phần 5 KHÔNG thực hiện hành động phanh hay đánh lái mà chỉ cảnh báo bằng âm thanh/hình ảnh?",
    "options": [
      "ACC Stop and Go",
      "Evasive Steering Support",
      "Vehicle Exit Alert (Cảnh báo mở cửa xe an toàn)",
      "Parking Assistance System"
    ],
    "answer": 2,
    "explain": "Vehicle Exit Alert chỉ hoạt động khi xe đã dừng hẳn để người ngồi mở cửa ra ngoài, nên không thể phanh hay đánh lái xe; khâu chấp hành tối đa là đèn LED nhấp nháy và âm thanh cảnh báo."
  },
  {
    "id": "q49",
    "sectionId": "s6",
    "q": "Hệ thống Nhận diện biển báo giao thông (TSR) dùng Camera trước và mạng CNN thường xử lý theo hai bước tuần tự nào?",
    "options": [
      "Phân loại (Classification) trước → Định vị (Localization) sau",
      "Quét Radar trước → Đo siêu âm sau",
      "Định vị biển báo trong ảnh (Localization) → Cắt vùng ảnh đưa qua mạng CNN để Phân loại (Classification)",
      "Chụp ảnh 360 độ → Phóng to kính chắn gió"
    ],
    "answer": 2,
    "explain": "Theo bài báo tham khảo trong Bài 36, bước 1 là Định vị (Localization) tìm tọa độ vùng chứa biển báo trong khung ảnh rộng; bước 2 là cắt vùng đó đưa vào bộ phân loại CNN (Classification) để nhận diện chính xác biển báo nào."
  },
  {
    "id": "q50",
    "sectionId": "s6",
    "q": "Hệ thống Hỗ trợ giới hạn tốc độ chủ động (Active Speed Limit Assist - như trên Mercedes DISTRONIC hay BMW OS 7) có điểm gì vượt trội hơn hiển thị giới hạn tốc độ thông thường?",
    "options": [
      "Có thể tự động gỡ biển báo giao thông trên đường",
      "Tự động truyền mức giới hạn tốc độ phát hiện được (từ Camera và bản đồ dẫn đường) để điều chỉnh tốc độ tối đa cho hệ thống ACC/Kiểm soát hành trình",
      "Chỉ hoạt động trong bãi đỗ xe ngầm",
      "Phát hiện tốc độ bằng cảm biến siêu âm"
    ],
    "answer": 1,
    "explain": "Active SLA liên kết trực tiếp hai chức năng ADAS với nhau: đọc giới hạn tốc độ mới (qua Camera + dữ liệu dẫn đường) và tự động áp dụng mức tốc độ đó cho hệ thống ACC/DISTRONIC."
  },
  {
    "id": "q51",
    "sectionId": "s6",
    "q": "Điều gì làm cho hệ thống Cảnh báo chệch làn đường (LDW) KHÔNG kích hoạt cảnh báo khi tài xế chủ động chuyển làn?",
    "options": [
      "Tài xế bật đèn xi-nhan trái hoặc phải để báo hiệu ý định chuyển làn",
      "Tài xế bấm còi xe",
      "Tài xế bật đèn pha chiếu xa",
      "Xe chạy chậm dưới 100 km/h"
    ],
    "answer": 0,
    "explain": "LDW chỉ cảnh báo khi xe trôi khỏi làn một cách KHÔNG chủ ý. Khi tài xế bật đèn xi-nhan (rẽ trái/phải), hệ thống hiểu đó là chuyển làn có chủ đích và tạm thời vô hiệu hóa cảnh báo."
  },
  {
    "id": "q52",
    "sectionId": "s6",
    "q": "Sự khác nhau giữa Phòng tránh chệch làn đường (LDP) và Hỗ trợ giữ làn đường (LKA) là gì?",
    "options": [
      "LDP chỉ dùng Radar, LKA chỉ dùng Ultrasonic",
      "Hai hệ thống hoàn toàn giống hệt nhau về cách can thiệp",
      "LKA chỉ phát tiếng bíp không tác động vô-lăng",
      "LDP can thiệp đánh lái tức thời khi xe sắp vượt vạch rồi trả quyền lái; LKA liên tục điều chỉnh vô-lăng để giữ xe luôn đi giữa làn"
    ],
    "answer": 3,
    "explain": "LDW chỉ cảnh báo; LDP (Lane Departure Prevention) can thiệp đánh lái ngắn hạn kéo xe trở lại làn khi sắp chệch; còn LKA (Lane Keep Assistance) giữ xe đi ổn định liên tục trong làn đường."
  },
  {
    "id": "q53",
    "sectionId": "s6",
    "q": "Trong hệ thống Quan sát toàn cảnh 360 độ (dùng 4–6 Camera ống kính mắt cá - fisheye), bước 'Căn chỉnh hình học' (Geometric Alignment) thực hiện nhiệm vụ gì?",
    "options": [
      "Tăng độ sáng đèn pha ban đêm",
      "Đo áp suất lốp của 4 bánh xe",
      "Khử độ méo hình lớn của ống kính mắt cá và chiếu chuyển đổi các ảnh về cùng góc nhìn từ trên cao (Bird's Eye View)",
      "Tính khoảng cách tới vệ tinh GNSS"
    ],
    "answer": 2,
    "explain": "Ảnh từ ống kính fisheye bị méo cong nặng ở rìa. Theo nghiên cứu tình huống của Texas Instruments, bước Căn chỉnh hình học giúp hiệu chỉnh độ méo đó và biến đổi ảnh về mặt phẳng Bird's Eye View trước khi tổng hợp ghép ảnh."
  },
  {
    "id": "q54",
    "sectionId": "s6",
    "q": "Phạm vi môi trường quan sát điển hình của hệ thống Camera 360 độ xung quanh xe chủ thể là khoảng bao xa?",
    "options": [
      "Khoảng 250 mét phía trước xe",
      "Khoảng 5 đến 7 mét mỗi phía quanh xe",
      "Khoảng 100 mét mỗi bên hông",
      "Trên 1 kilômét"
    ],
    "answer": 1,
    "explain": "Camera 360 độ phục vụ xoay xở tốc độ chậm, đỗ xe và quan sát chướng ngại vật cận thân nên chỉ cần phạm vi gần khoảng 5–7 mét mỗi phía xung quanh xe."
  },
  {
    "id": "q55",
    "sectionId": "s6",
    "q": "Khác với các hệ thống ADAS quan sát giao thông bên ngoài, Hệ thống Giám sát người lái (DMS) sử dụng cảm biến hướng về đâu và kiểm tra điều gì?",
    "options": [
      "Camera hướng vào bên trong khoang xe (khuôn mặt, mắt, tay tài xế) để phát hiện phân tâm, buồn ngủ, dùng điện thoại, hút thuốc",
      "Radar hướng ra cản sau để đo tốc độ xe khác",
      "Lidar trên nóc xe để quét tòa nhà",
      "Cảm biến siêu âm dưới gầm xe"
    ],
    "answer": 0,
    "explain": "DMS giám sát môi trường bên trong xe bằng Camera nhìn thẳng vào tài xế (kết hợp AI/CV như bản demo của Cipia), theo dõi trạng thái mắt mở/nhắm, hướng nhìn, điện thoại, hút thuốc và danh tính người lái."
  },
  {
    "id": "q56",
    "sectionId": "s6",
    "q": "Trên hệ thống Phát hiện mệt mỏi/buồn ngủ của Volkswagen (VW), ngoài thông số đánh lái/bàn đạp/gia tốc ngang ở tốc độ >65 km/h, chuyện gì xảy ra nếu tài xế không dừng nghỉ sau cảnh báo đầu tiên?",
    "options": [
      "Xe tự động tấp vào lề tắt máy ngay lập tức",
      "Hệ thống bật còi báo động bên ngoài xe",
      "Hệ thống tự động khóa vô-lăng",
      "Hệ thống sẽ lặp lại cảnh báo nghỉ ngơi (biểu tượng tách cà phê) sau khoảng 15 phút"
    ],
    "answer": 3,
    "explain": "Trên hệ thống phát hiện mệt mỏi của VW (kích hoạt >65 km/h), khi thấy dấu hiệu giảm tập trung sẽ hiện thông báo 'Müdigkeit erkannt / Bitte Pause' cùng tách cà phê; nếu tài xế không nghỉ trong 15 phút tiếp theo, cảnh báo được lặp lại."
  },
  {
    "id": "q57",
    "sectionId": "s6",
    "q": "Theo sơ đồ khối xử lý ảnh Camera phát hiện buồn ngủ (30 fps), sau bước tiền xử lý ảnh khuôn mặt, vùng quan tâm (ROI) nào được trích xuất để theo dõi?",
    "options": [
      "Vô-lăng xe",
      "Biển số xe phía trước",
      "Đôi mắt (nhãn cầu và mí mắt)",
      "Đai an toàn hàng ghế sau"
    ],
    "answer": 2,
    "explain": "Camera 30 fps chụp khuôn mặt, tiền xử lý rồi trích xuất vùng quan tâm ROI là đôi mắt để tạo khung giới hạn, theo dõi nhãn cầu (eye tracking) và đo thời gian nhắm mắt nhằm phát hiện ngủ gật chớp nhoáng (microsleep)."
  },
  {
    "id": "q58",
    "sectionId": "s6",
    "q": "Trình tự can thiệp theo cấp độ của hệ thống Hỗ trợ phanh khẩn cấp (AEB / EBA) hãng Bosch khi phát hiện nguy cơ va chạm ở tốc độ >30 km/h là gì?",
    "options": [
      "Phanh chết đột ngột ngay lập tức không báo trước",
      "Chuẩn bị phanh & cảnh báo âm thanh/hình ảnh → Giật phanh xung một phần → Tăng áp suất phanh tối đa để dừng khẩn cấp",
      "Chỉ bật đèn pha chiếu xa để xe trước tránh đường",
      "Chỉ rung vô-lăng và không tác động vào hệ thống phanh"
    ],
    "answer": 1,
    "explain": "Bosch thiết kế can thiệp tăng dần: đầu tiên chuẩn bị phanh và cảnh báo âm thanh/hình ảnh; nếu tài xế không phản ứng sẽ giật phanh ngắn (phanh một phần) tạo thời gian phản xạ; cuối cùng mới tăng lực phanh tối đa dừng xe."
  },
  {
    "id": "q59",
    "sectionId": "s6",
    "q": "Vai trò quan trọng nhất của Hệ thống chống bó cứng phanh (ABS) trong tình huống phanh khẩn cấp là gì?",
    "options": [
      "Thực hiện phanh xung (tới 20 lần/giây) ngăn bó cứng bánh xe, giúp xe vừa giảm tốc vừa giữ được khả năng đánh lái tránh chướng ngại vật",
      "Khóa cứng hoàn toàn 4 bánh xe càng chặt càng tốt",
      "Tự động phát hiện biển báo giới hạn tốc độ",
      "Tự động lùi xe vào bãi đỗ"
    ],
    "answer": 0,
    "explain": "Khi bánh xe bị bó cứng hoàn toàn, xe trượt lết mất độ bám và tài xế KHÔNG THỂ đánh lái tránh vật cản. ABS (một phần của ESC) nhả-ép phanh xung tới 20 lần/s để bánh vẫn quay nhẹ, giữ quyền kiểm soát tay lái và rút ngắn quãng đường phanh."
  },
  {
    "id": "q60",
    "sectionId": "s6",
    "q": "Trong hệ thống ABS tiêu chuẩn, 4 thành phần phần cứng chính gồm những bộ phận nào?",
    "options": [
      "Radar trước, Camera kính lái, Lidar nóc xe và Màn hình HUD",
      "Ăng-ten GNSS, Bộ IMU, Động cơ điện và Vô-lăng",
      "Cảm biến siêu âm, Túi khí rèm, Cửa sổ trời và Bộ căng đai",
      "Cảm biến tốc độ bánh xe, Van điều áp (3 trạng thái), Bơm thủy lực (và ngàm/trống phanh), Bộ điều khiển ABS"
    ],
    "answer": 3,
    "explain": "Bốn thành phần chính của ABS được nêu rõ trong Bài 43 gồm: Cảm biến tốc độ (trên từng bánh xe), Van (cấp/chặn/xả áp suất), Bơm thủy lực (đẩy dầu đến ngàm/trống phanh) và Bộ điều khiển ABS."
  },
  {
    "id": "q61",
    "sectionId": "s6",
    "q": "Hệ thống Hỗ trợ ổn định khi có gió ngang (Cross Wind Assist - CSA của Mercedes-Benz) giữ xe ổn định trên làn đường bằng cơ cấu chấp hành nào?",
    "options": [
      "Phanh đồng loạt cả 4 bánh cho xe dừng hẳn trên cầu",
      "Mở cửa sổ trời để luồng gió đi xuyên qua xe",
      "Kích hoạt phanh có tính toán lên các bánh xe trước và sau ở PHÍA GIÓ THỔI TỚI để tạo lực đối kháng",
      "Kích hoạt túi khí bên hông để cản gió"
    ],
    "answer": 2,
    "explain": "Ở tốc độ >80 km/h (50 mph), khi cảm biến ESP phát hiện gió giật ngang mạnh (trên cầu, cửa hầm, vượt xe tải lớn), CSA kích hoạt phanh bánh trước và sau phía chịu gió tạt để tạo mô-men cân bằng giữ xe đi thẳng."
  },
  {
    "id": "q62",
    "sectionId": "s6",
    "q": "Nhận định nào sau đây ĐÚNG về Hệ thống chống bó cứng phanh (ABS)?",
    "options": [
      "ABS là một hệ thống ADAS cấp độ 2 vì nó tự động phanh",
      "ABS là một tính năng an toàn (thuộc hệ thống cân bằng điện tử ESC), không phải hệ thống ADAS",
      "ABS sử dụng Radar tầm xa để đo tốc độ quay bánh xe",
      "ABS chỉ hoạt động khi xe đang lùi"
    ],
    "answer": 1,
    "explain": "Giảng viên nhấn mạnh ngay đầu Bài 43 rằng ABS không phải một hệ thống ADAS (không dùng cảm biến nhận thức môi trường ngoài như Radar/Camera), mà là một tính năng an toàn thuộc hệ thống ESC."
  },
  {
    "id": "q63",
    "sectionId": "s7",
    "q": "Tại sao trong quản lý dự án phát triển phần mềm/hệ thống ADAS, các công ty ưu tiên phương pháp Agile (Scrum, Kanban, XP) và mô hình chữ V (V-Model) kết hợp kiểm thử sớm?",
    "options": [
      "Vì phương pháp Agile không cần viết tài liệu yêu cầu và không cần kiểm thử",
      "Vì phát hiện lỗi càng sớm ở giai đoạn mô phỏng/SIL thì chi phí sửa chữa càng thấp hơn rất nhiều so với phát hiện ở giai đoạn cuối",
      "Vì mô hình thác nước (Waterfall) không cho phép dùng máy tính",
      "Vì V-Model chỉ dùng cho xe máy"
    ],
    "answer": 1,
    "explain": "Đồ thị chi phí dự án cho thấy phát hiện lỗi ở giai đoạn đầu (Simulation/SIL) tốn chi phí rất nhỏ; nếu để đến giai đoạn cuối mới phát hiện lỗi có thể phải sửa cả phần mềm lẫn phần cứng gây tốn kém khổng lồ."
  },
  {
    "id": "q64",
    "sectionId": "s7",
    "q": "Nhóm công cụ nào sau đây thường được sử dụng cho kiểm thử Mô phỏng (Simulation) và phát triển ADAS trong môi trường ảo?",
    "options": [
      "CARLA, VTD (Virtual Test Drive), ADTF, ROS",
      "AB Dynamics GST và LaunchPad",
      "Bosch Pressure Tube Sensor",
      "GeneSys ADMA gắn trên nóc xe"
    ],
    "answer": 0,
    "explain": "Bài 48 nêu các phần mềm/môi trường mô phỏng phổ biến gồm CARLA (mã nguồn mở), VTD (Virtual Test Drive), ADTF (Automotive Data and Time-Triggered Framework) và ROS (Robot Operating System)."
  },
  {
    "id": "q65",
    "sectionId": "s7",
    "q": "Điểm cốt lõi phân biệt kiểm thử Software-in-the-Loop (SIL) với kiểm thử Mô phỏng (Simulation) ban đầu là gì?",
    "options": [
      "SIL phải dùng xe thật chạy ngoài đường cao tốc",
      "SIL chỉ kiểm tra phần cứng vô-lăng",
      "SIL sử dụng ECU thật và người lái thật ngồi trong buồng lái",
      "SIL thay thế phần mềm mẫu trên PC bằng MÃ NGUỒN NHÚNG THẬT (C/C++ sản xuất) đặt trong một lớp bọc (wrapper) chạy cùng môi trường/cảm biến ảo"
    ],
    "answer": 3,
    "explain": "Trong SIL, cảm biến, môi trường và xe vẫn là mô phỏng trên PC, nhưng phần mềm chạy bên trong là mã nhúng C/C++ thật sẽ nạp xuống sản phẩm thương mại, giúp tìm lỗi liên quan đến bộ nhớ và ràng buộc nhúng."
  },
  {
    "id": "q66",
    "sectionId": "s7",
    "q": "Trong cấu hình kiểm thử Hardware-in-the-Loop (HIL) điển hình dùng phần mềm Vector DYNA4, thành phần nào là THẬT và thành phần nào là ẢO?",
    "options": [
      "Người lái thật điều khiển xe thật trên đường thử thật",
      "Chỉ có bàn đạp ga là thật, ECU chạy mô phỏng trên PC",
      "ECU ADAS (đã nạp phần mềm thật) là phần cứng THẬT; môi trường, cảm biến và cơ cấu chấp hành là ẢO (giả lập thời gian thực)",
      "Tất cả mọi thành phần đều là ảo 100%"
    ],
    "answer": 2,
    "explain": "Trong HIL (ví dụ Vector DYNA4), ECU thật được nạp mã nguồn thật nằm trong phòng lab, nhận tín hiệu cảm biến giả lập giống hệt cảm biến thật (ECU không phân biệt được) và xuất lệnh chấp hành thật ra mô hình xe ảo."
  },
  {
    "id": "q67",
    "sectionId": "s7",
    "q": "Kiểm thử Driver-in-the-Loop (DIL) khác với HIL ở yếu tố cốt lõi nào?",
    "options": [
      "DIL chỉ dành cho xe tự lái cấp độ 5 không có vô-lăng",
      "DIL đưa tín hiệu điều khiển trực tiếp từ một NGƯỜI LÁI THẬT vào hệ thống và môi trường mô phỏng ảo",
      "DIL bắt buộc phải chạy trên đường cao tốc công cộng",
      "DIL không sử dụng màn hình hiển thị"
    ],
    "answer": 1,
    "explain": "Trong DIL (ví dụ demo AEB của Claytex), môi trường và động lực học xe được mô phỏng, nhưng các thao tác đầu vào (đánh lái, đạp ga, phanh) do một người lái thật ngồi điều khiển theo thời gian thực."
  },
  {
    "id": "q68",
    "sectionId": "s7",
    "q": "Lợi thế lớn nhất của việc tái sử dụng mô hình phần mềm trong kiểm thử mô phỏng (Indoor testing) là gì?",
    "options": [
      "Các mô hình xe ego, xe mục tiêu, cảm biến Radar và đường sá xây cho ACC có thể tái sử dụng ngay (chỉ chỉnh ít tham số) để kiểm thử AEB hoặc chức năng khác",
      "Không cần viết bất kỳ thuật toán ADAS nào",
      "Thay thế hoàn toàn việc kiểm thử ngoài đường phố",
      "Giúp cảm biến Radar tự động biến thành Lidar"
    ],
    "answer": 0,
    "explain": "Vì ACC và AEB dùng chung cảm biến Radar trước, xe chủ và xe mục tiêu, nên bộ mô hình phần mềm đã xây cho ACC có thể tái sử dụng nhanh chóng cho AEB, tiết kiệm rất nhiều thời gian và chi phí."
  },
  {
    "id": "q69",
    "sectionId": "s7",
    "q": "Thiết bị GST (Guided Soft Target) của hãng AB Dynamics được sử dụng trong kiểm thử trên đường thử để giải quyết vấn đề gì?",
    "options": [
      "Đo nồng độ cồn của tài xế thử nghiệm",
      "Thay thế bộ điều khiển túi khí trên xe thương mại",
      "Cung cấp tín hiệu vệ tinh GNSS nhân tạo trong nhà",
      "Làm xe mục tiêu giả bằng vật liệu mềm đặt trên bệ robot điều khiển từ xa; khi bị đâm vỡ có thể lắp ghép lại tái sử dụng mà không phá hủy xe thật"
    ],
    "answer": 3,
    "explain": "Khi thử các bài toán va chạm như AEB, không thể dùng hai xe thật đâm vào nhau. GST là vỏ xe giả bằng xốp mềm trên bệ robot di chuyển chính xác, có thể đâm vỡ tung và lắp ghép lại nhanh chóng để dùng nhiều lần."
  },
  {
    "id": "q70",
    "sectionId": "s7",
    "q": "Bệ phóng di động LaunchPad của AB Dynamics trong các bài test va chạm AEB thường chở đối tượng mục tiêu nào?",
    "options": [
      "Các trạm thu phát sóng 5G",
      "Chỉ chở động cơ đốt trong",
      "Các hình nộm VRU (người đi bộ người lớn, trẻ em, người đi xe đạp/xe máy giả)",
      "Chỉ chở máy chủ dữ liệu"
    ],
    "answer": 2,
    "explain": "LaunchPad là bệ robot phẳng điều khiển từ xa, rất linh hoạt để gắn các hình nộm VRU (Vulnerable Road Users) như người lớn, trẻ em hoặc xe đạp/xe máy giả (bánh xe giả không quay mà bệ bên dưới chạy)."
  },
  {
    "id": "q71",
    "sectionId": "s7",
    "q": "Tại sao các kỹ sư kiểm thử lại lắp các cơ cấu Robot điều khiển vô-lăng, chân ga, phanh lên xe thật trên đường thử chuyên dụng?",
    "options": [
      "Vì xe thử nghiệm không có ghế ngồi cho con người",
      "Vì robot thực hiện được quỹ đạo cực kỳ chính xác, lặp lại đồng nhất và tránh rủi ro nguy hiểm cho con người trong các kịch bản cận va chạm",
      "Vì luật pháp cấm người ngồi trong xe tại bãi thử kín",
      "Để biến xe thử nghiệm thành xe tự lái cấp độ 5 bán ra thị trường"
    ],
    "answer": 1,
    "explain": "Robot lái xe điều khiển vô-lăng/bàn đạp theo quỹ đạo lập trình sẵn có độ chính xác cao mà con người khó lặp lại giống hệt nhau, đồng thời bảo vệ an toàn nhân sự trong các bài test nguy hiểm (đồng bộ theo thời gian GPS)."
  },
  {
    "id": "q72",
    "sectionId": "s7",
    "q": "Tại sao bước kiểm thử trên đường phố và cao tốc thực tế (Real-world Testing) lại là bước BẮT BUỘC cuối cùng sau khi đã đạt kết quả tốt ở phòng lab và đường thử?",
    "options": [
      "Vì môi trường thực tế có vô số tham số bất định chưa biết mà không thể mô hình hóa hết trong phòng lab hay bãi thử; cần xin phép chính quyền và làm cuối cùng vì rủi ro pháp lý cao",
      "Vì đường thử chuyên dụng quá đắt tiền",
      "Vì chỉ có đường thực tế mới có ánh sáng mặt trời",
      "Vì mã nguồn C++ không chạy được trong bãi thử"
    ],
    "answer": 0,
    "explain": "Dù mô phỏng, SIL/HIL và đường thử rất chặt chẽ, môi trường giao thông thật luôn chứa các tình huống bất định chưa lường trước. Vì rủi ro tai nạn và trách nhiệm pháp lý cao (cần giấy phép chính quyền), kiểm thử thực tế luôn thực hiện ở bước cuối cùng."
  }
];

window.ADAS_DATA.glossary = [
  {
    "en": "ABS",
    "vi": "Hệ thống chống bó cứng phanh (Anti-lock Braking System)",
    "desc": "Tính năng an toàn (thuộc ESC, không phải ADAS) dùng cảm biến tốc độ bánh xe, van, bơm và bộ điều khiển thực hiện phanh xung tới 20 lần/giây để ngăn bó cứng bánh, giúp tài xế vẫn đánh lái tránh chướng ngại vật khi phanh gấp."
  },
  {
    "en": "ACC",
    "vi": "Kiểm soát hành trình thích ứng (Adaptive Cruise Control)",
    "desc": "Hệ thống ADAS cấp độ 1 dùng Radar tầm xa (LRR, 200–250m) tự động tăng/giảm tốc độ để giữ tốc độ cài đặt và khoảng cách an toàn (headway) với xe phía trước; bản Stop & Go hỗ trợ dừng hẳn và tự chạy lại."
  },
  {
    "en": "ADAS",
    "vi": "Hệ thống hỗ trợ lái xe nâng cao (Advanced Driver Assistance Systems)",
    "desc": "Tập hợp các hệ thống tự động hóa và an toàn chủ động trên ô tô (hoạt động ở giai đoạn 1–2 của tai nạn) giúp hỗ trợ người lái bằng cảnh báo trực quan, âm thanh/xúc giác và can thiệp trực tiếp, mở đường tới xe tự lái."
  },
  {
    "en": "AEB",
    "vi": "Phanh khẩn cấp tự động (Autonomous Emergency Braking)",
    "desc": "Hệ thống ADAS dùng Radar tầm xa kết hợp Camera trước để phát hiện nguy cơ va chạm cận kề (với ô tô, người đi bộ, xe đạp), cảnh báo tài xế và tự động phanh lực tối đa nếu tài xế không kịp phản ứng."
  },
  {
    "en": "AES",
    "vi": "Đánh lái khẩn cấp tự động (Automatic Emergency Steering)",
    "desc": "Chức năng nâng cao tích hợp trong Phát hiện điểm mù (BSD): nếu tài xế vẫn chuyển làn sau khi đã có cảnh báo nguy hiểm ở điểm mù, hệ thống tự động đánh lái đưa xe trở lại làn cũ."
  },
  {
    "en": "ASIC",
    "vi": "Mạch tích hợp chuyên dụng (Application-Specific Integrated Circuit)",
    "desc": "Vi mạch bán dẫn được thiết kế tối ưu cho một tác vụ chuyên biệt (như xử lý tín hiệu cảm biến hoặc nhân tăng tốc mạng nơ-ron CNN trong các bộ xử lý thị giác ADAS)."
  },
  {
    "en": "Automotive SPICE",
    "vi": "Quy trình cải tiến và đánh giá năng lực phần mềm ô tô",
    "desc": "Khung quy trình phát triển và đảm bảo chất lượng phần mềm chuẩn trong ngành công nghiệp ô tô (được nhắc cùng ISO 26262 khi phát triển hệ thống ADAS như Camera nhiệt AdaSky VIPER)."
  },
  {
    "en": "BSD",
    "vi": "Phát hiện điểm mù (Blind Spot Detection)",
    "desc": "Hệ thống ADAS dùng Radar góc sau (MRR/SRR) hoặc cảm biến Ultrasonic hai bên hông giám sát vùng điểm mù mà gương chiếu hậu không thấy được, cảnh báo bằng đèn LED trên gương, âm thanh hoặc rung vô-lăng."
  },
  {
    "en": "Camera",
    "vi": "Cảm biến thị giác ô tô (Monocular & Stereo Camera)",
    "desc": "Cảm biến ánh sáng thụ động duy nhất nhận biết màu sắc, kết cấu bề mặt, biển báo và vạch làn đường. Camera đơn (Mono) rẻ nhưng hạn chế đo sâu; Camera kép (Stereo) đo độ sâu 3D qua độ chênh lệch thị sai (Disparity)."
  },
  {
    "en": "CAN / FlexRay / Automotive Ethernet",
    "vi": "Các giao thức mạng bus truyền thông trên ô tô",
    "desc": "Các chuẩn giao tiếp kết nối cảm biến ADAS (như Radar) với ECU và mạng xe để truyền dữ liệu đo lường, điều khiển và chẩn đoán (BroadR-Reach là tên gọi Automotive Ethernet)."
  },
  {
    "en": "CNN",
    "vi": "Mạng nơ-ron tích chập (Convolutional Neural Network)",
    "desc": "Kiến trúc Deep Learning cốt lõi trong ADAS (TSR, phát hiện người đi bộ, xử lý phổ Range-Doppler Radar) có khả năng tự động học đặc trưng từ dữ liệu thô và chạy trên nhân AI chuyên dụng."
  },
  {
    "en": "CPU",
    "vi": "Bộ xử lý trung tâm (Central Processing Unit)",
    "desc": "Đơn vị xử lý tổng quát (như khối vô hướng 32-bit chạy mã C/C++ trong ECU/bộ xử lý nhúng) đảm nhiệm điều phối logic hệ thống và tiền xử lý trước khi đẩy tác vụ nặng sang DSP, GPU hoặc nhân CNN."
  },
  {
    "en": "Cross Wind Assist",
    "vi": "Hỗ trợ ổn định khi có gió ngang",
    "desc": "Hệ thống ADAS mới (như Mercedes CSA ở tốc độ >80 km/h) dùng cảm biến ESP phát hiện gió giật ngang trên cầu/cửa hầm/khi vượt xe tải lớn và phanh các bánh phía gió tạt để giữ xe đi thẳng làn."
  },
  {
    "en": "DIL",
    "vi": "Kiểm thử người lái trong vòng lặp (Driver-in-the-Loop)",
    "desc": "Phương pháp kiểm thử trong phòng lab kết hợp thao tác lái xe thật của con người (vô-lăng, chân ga, phanh) vào môi trường giao thông và mô hình xe hoàn toàn mô phỏng."
  },
  {
    "en": "DL",
    "vi": "Học sâu (Deep Learning)",
    "desc": "Nhánh của Machine Learning sử dụng mạng nơ-ron nhiều lớp (như CNN, PointNet) tự động trích xuất đặc trưng từ dữ liệu cảm biến khổng lồ trong ADAS; cần bộ dữ liệu huấn luyện rất lớn."
  },
  {
    "en": "DMS",
    "vi": "Hệ thống giám sát người lái (Driver Monitoring System)",
    "desc": "Hệ thống dùng Camera trong khoang xe hướng vào mặt tài xế để theo dõi ánh mắt, phát hiện buồn ngủ, mất tập trung (dùng điện thoại, hút thuốc), nhận diện danh tính và điều khiển HMI bằng ánh mắt."
  },
  {
    "en": "Doppler Effect",
    "vi": "Hiệu ứng Doppler",
    "desc": "Hiện tượng vật lý làm thay đổi tần số sóng vô tuyến phản xạ khi vật thể chuyển động tương đối với bộ phát, cho phép Radar ô tô đo trực tiếp vận tốc mục tiêu."
  },
  {
    "en": "EBA",
    "vi": "Hỗ trợ phanh khẩn cấp (Emergency Brake Assist)",
    "desc": "Hệ thống ADAS (còn gọi là AEB) dùng Radar tầm xa và Camera trước để cảnh báo nguy cơ va chạm, giật phanh xung một phần và tự động tăng lực phanh tối đa khi tài xế đạp phanh chưa đủ mạnh."
  },
  {
    "en": "ECU",
    "vi": "Bộ điều khiển điện tử (Electronic Control Unit)",
    "desc": "Nền tảng phần cứng nhúng đóng vai trò bộ não xử lý và ra quyết định của hệ thống ADAS trên xe, chạy phần mềm C/C++ và mô hình AI thời gian thực."
  },
  {
    "en": "Ego Vehicle",
    "vi": "Xe chủ thể",
    "desc": "Chính chiếc xe được trang bị các cảm biến và hệ thống ADAS đang được phân tích hoặc kiểm thử, có hệ tọa độ chuẩn gắn tại trung điểm trục bánh sau."
  },
  {
    "en": "ESC / ESP",
    "vi": "Hệ thống cân bằng điện tử (Electronic Stability Control / Program)",
    "desc": "Hệ thống an toàn ổn định thân xe giám sát góc lái, gia tốc ngang, trượt bánh và tốc độ quay quanh trục đứng; là nền tảng chứa ABS và cung cấp tín hiệu cho Cross Wind Assist, VW Proactive."
  },
  {
    "en": "Evasive Steering Support",
    "vi": "Hỗ trợ đánh lái né tránh",
    "desc": "Công nghệ ADAS dùng Radar + Camera trước hỗ trợ mô-men trợ lực lái và tính quỹ đạo vòng tránh vật cản khi người lái chủ động đánh lái né trong tình huống phanh AEB không kịp dừng."
  },
  {
    "en": "FCTA",
    "vi": "Cảnh báo phương tiện cắt ngang phía trước (Front Cross Traffic Alert)",
    "desc": "Hệ thống ADAS dùng 2 Radar tầm trung ở hai góc trước tại các giao lộ khuất tầm nhìn khi xe chạy chậm (Mazda <10 km/h, Lexus ≤15 km/h), cảnh báo và có thể phanh tránh xe cắt ngang."
  },
  {
    "en": "FCW",
    "vi": "Cảnh báo va chạm phía trước (Forward Collision Warning)",
    "desc": "Hệ thống ADAS dùng Radar trước (hoặc Radar + Camera) cảnh báo sớm nguy cơ đâm đuôi xe phía trước bằng hình ảnh, âm thanh, căng đai và phanh xung chuẩn bị lực phanh."
  },
  {
    "en": "FMCW",
    "vi": "Sóng liên tục điều biến tần số (Frequency Modulated Continuous Wave)",
    "desc": "Kỹ thuật phát sóng Radar sơ cấp phổ biến nhất (>80% Radar ADAS ô tô), cho phép đo đồng thời cả khoảng cách và vận tốc ở dải tầm quét ô tô (tới ~300–400m)."
  },
  {
    "en": "FOV",
    "vi": "Trường nhìn (Field of View)",
    "desc": "Vùng không gian mà cảm biến có thể quan sát được; được định nghĩa trong 2D bằng cự ly min/max và góc mở ngang, và trong 3D bổ sung thêm góc mở dọc."
  },
  {
    "en": "FPGA",
    "vi": "Mảng cổng lập trình được (Field-Programmable Gate Array)",
    "desc": "Vi mạch phần cứng có thể lập trình cấu hình linh hoạt (như chip Altera trong bộ điều khiển Audi L3), thường dùng để xử lý song song dữ liệu cảm biến độ trễ thấp trong ADAS."
  },
  {
    "en": "GNSS",
    "vi": "Hệ thống vệ tinh định vị toàn cầu (Global Navigation Satellite System)",
    "desc": "Thuật ngữ tổng thể chỉ các chòm vệ tinh định vị toàn cầu (gồm GPS, GLONASS, Galileo, BeiDou, QZSS) phát tín hiệu từ đồng hồ nguyên tử để bộ thu xác định vị trí và thời gian."
  },
  {
    "en": "GPS",
    "vi": "Hệ thống định vị toàn cầu (Global Positioning System)",
    "desc": "Nhóm vệ tinh GNSS do Hoa Kỳ vận hành (>24 vệ tinh ở độ cao ~20.000 km); bộ thu cần bắt tín hiệu từ tối thiểu 4 vệ tinh (phương pháp trilateration) để định vị chính xác."
  },
  {
    "en": "GPU",
    "vi": "Bộ xử lý đồ họa (Graphics Processing Unit)",
    "desc": "Bộ xử lý tính toán song song hiệu năng cao (như NVIDIA), dùng để huấn luyện mô hình Deep Learning trên PC và xử lý hình ảnh đa Camera độ phân giải cao trong nền tảng ADAS/AD."
  },
  {
    "en": "Ground Truth",
    "vi": "Dữ liệu tham chiếu chuẩn",
    "desc": "Dữ liệu thực tế có độ chính xác cực cao (thường thu bằng Lidar hoặc hệ thống GNSS+IMU như ADMA) dùng làm chuẩn đối chiếu để đánh giá và xác thực độ chính xác của cảm biến/thuật toán ADAS khi kiểm thử."
  },
  {
    "en": "GST",
    "vi": "Mục tiêu mềm có dẫn hướng (Guided Soft Target)",
    "desc": "Xe mục tiêu giả làm từ vật liệu xốp mềm đặt trên bệ robot điều khiển từ xa (hãng AB Dynamics) dùng trong bài thử va chạm AEB trên đường thử; có thể đâm vỡ rồi lắp lại tái sử dụng."
  },
  {
    "en": "HIL",
    "vi": "Kiểm thử phần cứng trong vòng lặp (Hardware-in-the-Loop)",
    "desc": "Phương pháp kiểm thử thời gian thực trong phòng lab kết nối ECU thật (nạp mã thật) với cảm biến/môi trường mô phỏng (hoặc cảm biến thật với mô phỏng restbus/ECU mềm) để xác minh hành vi phần cứng nhúng."
  },
  {
    "en": "HMI",
    "vi": "Giao diện người – máy (Human-Machine Interface)",
    "desc": "Hệ thống hiển thị và tương tác giữa xe và tài xế gồm cụm đồng hồ táp-lô, màn hình trung tâm, HUD, đèn LED, âm báo và rung vô-lăng; trên DMS mới có thể chọn vùng HMI bằng ánh mắt."
  },
  {
    "en": "IHC",
    "vi": "Điều khiển đèn pha thông minh (Intelligent Headlight Control)",
    "desc": "Hệ thống dùng Camera trước tự động chuyển pha/cốt, xoay chùm sáng theo khúc cua (+60% tầm nhìn) và bật/tắt từng vùng bóng LED (adaptive headlights) để tránh làm chói xe ngược chiều."
  },
  {
    "en": "IMU",
    "vi": "Bộ đo lường quán tính (Inertial Measurement Unit)",
    "desc": "Cụm cảm biến gồm gia tốc kế (3 trục), con quay hồi chuyển (roll, pitch, yaw) và từ kế (từ trường 3 trục) cung cấp 9 thông số chuyển động, kết hợp với GPS để tăng độ chính xác định vị."
  },
  {
    "en": "ISO 26262",
    "vi": "Tiêu chuẩn an toàn chức năng cho phương tiện đường bộ",
    "desc": "Tiêu chuẩn quốc tế bắt buộc về an toàn chức năng đối với các hệ thống điện và điện tử trên ô tô, đảm bảo độ tin cậy cho phần cứng và phần mềm ADAS/xe tự lái."
  },
  {
    "en": "LDP",
    "vi": "Phòng tránh chệch làn đường (Lane Departure Prevention)",
    "desc": "Phiên bản nâng cao của LDW: sau khi phát cảnh báo mà tài xế không phản ứng, hệ thống tự động đánh lái tức thời đưa xe trở lại đúng làn đường cũ rồi trả lại quyền điều khiển."
  },
  {
    "en": "LDW",
    "vi": "Cảnh báo chệch làn đường (Lane Departure Warning)",
    "desc": "Hệ thống ADAS dùng Camera trước phát hiện vạch kẻ đường (tới 60–100m) và phát cảnh báo hình ảnh, âm thanh hoặc rung vô-lăng khi xe vô tình trôi khỏi làn mà không bật xi-nhan."
  },
  {
    "en": "Lidar",
    "vi": "Cảm biến phát hiện và đo khoảng cách bằng ánh sáng (Light Detection and Ranging)",
    "desc": "Cảm biến phát 8–128 chùm tia laser theo nguyên lý Time of Flight tạo đám mây điểm 3D (Point Cloud); gồm loại quay 360° (Velodyne) và góc cố định (Blickfeld). Dùng làm Ground Truth trong ADAS và cảm biến chính cho xe tự lái."
  },
  {
    "en": "LKA",
    "vi": "Hỗ trợ giữ làn đường (Lane Keep Assistance)",
    "desc": "Hệ thống ADAS cấp độ 1 điều khiển phương ngang liên tục theo dõi vạch kẻ làn bằng Camera trước và tự động điều chỉnh vô-lăng liên tục để giữ xe luôn đi giữa làn đường."
  },
  {
    "en": "LRR",
    "vi": "Radar tầm xa (Long-Range Radar)",
    "desc": "Loại Radar có tầm quét 200–250m (tới 350m) và góc mở ngang hẹp (±4° đến ±7°), gắn chính giữa đầu xe để phục vụ ACC, FCW, AEB và Evasive Steering."
  },
  {
    "en": "MIL",
    "vi": "Kiểm thử mô hình trong vòng lặp (Model-in-the-Loop)",
    "desc": "Giai đoạn kiểm thử sớm trong môi trường mô phỏng ảo khi cả mô hình thuật toán điều khiển lẫn mô hình xe/cảm biến/môi trường đều ở dạng mô hình toán học/phần mềm trước khi chuyển sang mã nhúng SIL."
  },
  {
    "en": "ML",
    "vi": "Học máy (Machine Learning)",
    "desc": "Phương pháp huấn luyện thuật toán từ dữ liệu (như bộ phân loại Support Vector Machine - SVM dựa trên đặc trưng gradient) giúp cải thiện độ chính xác nhận thức ADAS so với quy tắc cứng cổ điển."
  },
  {
    "en": "MRR",
    "vi": "Radar tầm trung (Mid-Range Radar)",
    "desc": "Loại Radar có tầm phát hiện khoảng 80–100m và góc mở ngang rộng vừa (~±45° đến ±60°), thường gắn ở 4 góc xe cho BSD, RCTA, FCTA, Vehicle Exit Alert và Turn Assist."
  },
  {
    "en": "ODD",
    "vi": "Miền vận hành thiết kế (Operational Design Domain)",
    "desc": "Điều kiện môi trường, loại đường sá, dải tốc độ và khu vực địa lý giới hạn mà một hệ thống tự động hóa (như xe SAE L3 hoặc robotaxi L4) được thiết kế để vận hành an toàn."
  },
  {
    "en": "OEM",
    "vi": "Nhà sản xuất thiết bị gốc / Hãng xe (Original Equipment Manufacturer)",
    "desc": "Các hãng sản xuất ô tô hoàn chỉnh (như Audi, Mercedes-Benz, BMW, Toyota, Ford, VW, Volvo, Mazda, Renault) đóng vai trò bên đặt hàng yêu cầu và tích hợp hệ thống ADAS từ các nhà cung cấp Tier-1."
  },
  {
    "en": "OpenCV",
    "vi": "Thư viện thị giác máy tính mã nguồn mở (Open Source Computer Vision)",
    "desc": "Thư viện xử lý ảnh và thị giác máy tính chuẩn công nghiệp viết bằng C++ (có wrapper Python), được sử dụng rộng rãi cho các thuật toán Camera ADAS như phát hiện làn đường và vật thể."
  },
  {
    "en": "PCL",
    "vi": "Thư viện đám mây điểm (Point Cloud Library)",
    "desc": "Thư viện mã nguồn mở (pointclouds.org) cung cấp các thuật toán trích xuất đặc trưng, phân đoạn và xử lý dữ liệu đám mây điểm 2D/3D từ cảm biến Lidar."
  },
  {
    "en": "Radar",
    "vi": "Phát hiện và đo khoảng cách bằng sóng vô tuyến (Radio Detection and Ranging)",
    "desc": "Cảm biến chủ chốt của ADAS phát sóng điện từ tần số 76–81 GHz đo trực tiếp khoảng cách, góc, vận tốc tương đối (Doppler) và RCS; xuyên qua cản nhựa và hoạt động xuất sắc trong mọi thời tiết."
  },
  {
    "en": "RCS",
    "vi": "Tiết diện phản xạ Radar (Radar Cross Section)",
    "desc": "Thông số đặc trưng cho mức độ phản xạ sóng vô tuyến của một vật thể về phía Radar, hỗ trợ phân biệt loại mục tiêu (ô tô, xe máy, người đi bộ) trong danh sách điểm phát hiện."
  },
  {
    "en": "RCTA",
    "vi": "Cảnh báo phương tiện cắt ngang phía sau (Rear Cross Traffic Alert)",
    "desc": "Hệ thống ADAS tự động kích hoạt khi cài số lùi (R), dùng 2 Radar góc sau (thường chung với BSD) phát hiện xe, người đi bộ hoặc xe đạp cắt ngang từ hai phía bị che khuất."
  },
  {
    "en": "SAE L0-L5",
    "vi": "6 cấp độ tự động hóa lái xe theo chuẩn Hiệp hội Kỹ sư Ô tô (SAE)",
    "desc": "L0: Không tự động; L1: Ngang HOẶC dọc; L2: Ngang VÀ dọc; L3: Tự động có điều kiện (chờ người lái tiếp quản); L4: Tự động mức cao trong vùng giới hạn; L5: Tự hành hoàn toàn mọi nơi."
  },
  {
    "en": "Sensor Fusion",
    "vi": "Hợp nhất dữ liệu cảm biến",
    "desc": "Quá trình quy đổi và kết hợp dữ liệu từ nhiều cảm biến (như Radar + Camera + Lidar) về hệ tọa độ xe chủ thể bằng thuật toán cổ điển hoặc Deep Learning để tăng độ chính xác nhận thức môi trường."
  },
  {
    "en": "SIL",
    "vi": "Kiểm thử phần mềm trong vòng lặp (Software-in-the-Loop)",
    "desc": "Bước kiểm thử thay thế mô hình mẫu bằng mã nguồn nhúng C/C++ sản xuất thật đặt trong lớp wrapper chạy trên môi trường mô phỏng ảo trên PC, giúp phát hiện lỗi giới hạn bộ nhớ mà chưa cần ECU thật."
  },
  {
    "en": "SLA",
    "vi": "Hỗ trợ giới hạn tốc độ (Speed Limit Assist)",
    "desc": "Tập con của hệ thống TSR chuyên đọc biển báo giới hạn tốc độ bằng Camera trước (và dữ liệu bản đồ); ở phiên bản chủ động (Active SLA), tốc độ phát hiện được tự động áp dụng cho ACC."
  },
  {
    "en": "SoC",
    "vi": "Hệ thống trên một vi mạch (System on Chip)",
    "desc": "Chip tích hợp đa nhân xử lý (như CPU vô hướng 32-bit, Vector DSP và nhân tăng tốc CNN trên Toshiba Visconti hay Mobileye EyeQ) trên một đế bán dẫn duy nhất cho các ECU ADAS."
  },
  {
    "en": "SRR",
    "vi": "Radar tầm ngắn (Short-Range Radar)",
    "desc": "Loại Radar có tầm quét ngắn (~30–50m) nhưng góc mở ngang rất rộng (tới ±60°), phù hợp cho các ứng dụng cận thân xe như đỗ xe, BSD và RCTA."
  },
  {
    "en": "Target Vehicle",
    "vi": "Xe mục tiêu",
    "desc": "Mọi phương tiện xung quanh trên đường được cảm biến của xe chủ thể (Ego vehicle) phát hiện và theo dõi; trong kiểm thử đường thử còn có thể là xe giả GST."
  },
  {
    "en": "TSR",
    "vi": "Nhận diện biển báo giao thông (Traffic Sign Recognition)",
    "desc": "Hệ thống ADAS dùng Camera trước và mạng CNN xử lý qua 2 bước (Định vị → Phân loại) để hiển thị giới hạn tốc độ, biển cấm vượt, cảnh báo đi ngược chiều lên táp-lô (có thuật toán làm mờ theo thời gian)."
  },
  {
    "en": "Ultrasonic",
    "vi": "Cảm biến siêu âm",
    "desc": "Cảm biến phát sóng âm >20 kHz (~340 m/s), giá rẻ nhất, bền bỉ trong thời tiết xấu nhưng tầm ngắn (<20–30m), thường gắn 12 cái quanh cản trước/sau cho Hỗ trợ đỗ xe và một số hệ thống BSD."
  },
  {
    "en": "V-Model",
    "vi": "Mô hình chữ V trong phát triển và kiểm thử ô tô",
    "desc": "Quy trình kỹ thuật tiêu chuẩn ngành ô tô đối xứng giữa nhánh trái (đặc tả yêu cầu → thiết kế chức năng → viết mã) và nhánh phải (kiểm thử đơn vị/SIL → tích hợp/HIL → kiểm thử xe trên đường thử & thực tế)."
  },
  {
    "en": "VEA",
    "vi": "Cảnh báo mở cửa xe an toàn (Vehicle Exit Alert)",
    "desc": "Hệ thống ADAS dùng 2 Radar góc sau khi xe đã dừng (duy trì ~3 phút sau tắt máy trên Audi); khi người ngồi hé mở cửa mà có xe/xe đạp lao tới từ sau, đèn LED cửa/gương và âm thanh sẽ cảnh báo."
  },
  {
    "en": "VRU",
    "vi": "Người tham gia giao thông dễ bị tổn thương (Vulnerable Road Users)",
    "desc": "Nhóm đối tượng không có khung vỏ kim loại bảo vệ như người đi bộ (người lớn, trẻ em), người đi xe đạp và xe máy — đối tượng trọng tâm trong các bài kiểm thử AEB, Turn Assist và Pedestrian Protection."
  }
];
