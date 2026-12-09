(function () {
  const SENSOR_CONFIG = {
    lrr: {
      name: 'Radar tầm xa (77 GHz)',
      range: '200–250 m',
      fov: 'Góc hẹp phía trước (~18°–20°)',
      apps: 'ACC, FCW, AEB tốc độ cao',
      scores: { clear: 98, night: 98, rain: 90, fog: 92 },
      color: '#38bdf8'
    },
    srr: {
      name: 'Radar tầm ngắn/trung (24/77 GHz)',
      range: '30–80 m',
      fov: '4 góc xe (60°–120°)',
      apps: 'BSD, RCTA, FCTA, Vehicle Exit Alert',
      scores: { clear: 96, night: 96, rain: 88, fog: 90 },
      color: '#0ea5e9'
    },
    camera: {
      name: 'Camera (Vision System)',
      range: '50–150 m',
      fov: 'Phía trước + 360° quanh xe',
      apps: 'LDW, TSR, Phân loại vật thể/làn đường, DMS',
      scores: { clear: 98, night: 55, rain: 45, fog: 25 },
      color: '#34d399'
    },
    lidar: {
      name: 'Lidar (Laser 3D Point Cloud)',
      range: '100–200 m',
      fov: '360° hoặc góc rộng độ phân giải cao',
      apps: 'Bản đồ 3D chính xác, Tự hành L3–L5',
      scores: { clear: 99, night: 98, rain: 55, fog: 35 },
      color: '#a855f7'
    },
    ultra: {
      name: 'Cảm biến Siêu âm (Ultrasonic)',
      range: '0.2–5 m',
      fov: 'Vùng gần quanh cản trước/sau',
      apps: 'Parking Assist (Đỗ xe tự động)',
      scores: { clear: 95, night: 95, rain: 85, fog: 88 },
      color: '#fbbf24'
    },
    gnss: {
      name: 'GNSS / GPS + IMU',
      range: 'Toàn cầu',
      fov: 'Định vị vệ tinh + Gia tốc/Con quay hồi chuyển',
      apps: 'Bản đồ dẫn đường, giữ vị trí trong hầm (IMU)',
      scores: { clear: 95, night: 95, rain: 90, fog: 90 },
      color: '#fb7185'
    }
  };

  const WEATHER_LABELS = {
    clear: { label: '☀️ Trời nắng', note: 'Camera và Lidar đạt độ nét tối đa; Radar vẫn đo vận tốc trực tiếp cực chuẩn.' },
    night: { label: '🌙 Ban đêm', note: 'Camera giảm mạnh tầm nhìn do thiếu sáng; Radar và Lidar vẫn hoạt động ổn định.' },
    rain: { label: '🌧️ Mưa lớn', note: 'Giọt mưa tán xạ ánh sáng làm nhiễu Camera & Lidar; Radar xuyên mưa tốt nhờ bước sóng milimet.' },
    fog: { label: '🌫️ Sương mù dày', note: 'Camera gần như "mù", Lidar suy giảm mạnh; Radar 77 GHz trở thành cảm biến chủ lực (Sensor Fusion).' }
  };

  const SAE_LEVELS = [
    { lvl: 'L0', title: 'No Automation', vi: 'Không tự động hóa', steer: 'Tài xế', env: 'Tài xế', fallback: 'Tài xế', ex: 'Chỉ cảnh báo: FCW, LDW, BSD, RCTA' },
    { lvl: 'L1', title: 'Driver Assistance', vi: 'Hỗ trợ lái đơn lẻ', steer: 'Hệ thống HOẶC Tài xế (1 trục)', env: 'Tài xế', fallback: 'Tài xế', ex: 'ACC (chỉ ga/phanh) hoặc LKA (chỉ đánh lái)' },
    { lvl: 'L2', title: 'Partial Automation', vi: 'Tự động một phần', steer: 'Hệ thống (cả lái + ga/phanh)', env: 'Tài xế giám sát 100%', fallback: 'Tài xế', ex: 'ACC + Lane Centering đồng thời (tay vẫn sẵn sàng)' },
    { lvl: 'L3', title: 'Conditional Automation', vi: 'Tự động có điều kiện', steer: 'Hệ thống', env: 'Hệ thống (trong ODD)', fallback: 'Tài xế (khi xe yêu cầu)', ex: 'Tự lái cao tốc khi tắc đường, báo trước để người nhận lại' },
    { lvl: 'L4', title: 'High Automation', vi: 'Tự động hóa cao', steer: 'Hệ thống', env: 'Hệ thống', fallback: 'Hệ thống (trong khu vực ODD)', ex: 'Robotaxi chạy tự động trong vùng bản đồ HD định sẵn' },
    { lvl: 'L5', title: 'Full Automation', vi: 'Tự động hoàn toàn', steer: 'Hệ thống', env: 'Hệ thống (mọi điều kiện)', fallback: 'Hệ thống', ex: 'Xe không cần vô lăng/bàn đạp, chạy mọi nơi như con người' }
  ];

  const ACCIDENT_PHASES = [
    { id: 1, name: 'Giai đoạn 1: Lái bình thường', safety: 'Active Safety / ADAS', color: '#10b981', desc: 'Xe vận hành an toàn. Các hệ thống cung cấp thông tin hỗ trợ tài xế.', systems: 'ACC, TSR (Đọc biển báo), Speed Limit Assist, IHC (Đèn pha thông minh)' },
    { id: 2, name: 'Giai đoạn 2: Tình huống nguy hiểm', safety: 'Active Safety (Phòng ngừa)', color: '#f59e0b', desc: 'Xuất hiện rủi ro va chạm nhưng vẫn còn thời gian né tránh (trước Point of No Return).', systems: 'FCW, LDW, BSD, RCTA, FCTA, DMS / Cảnh báo buồn ngủ, EBA, AEB, Evasive Steering' },
    { id: 3, name: 'Giai đoạn 3: Không thể tránh va chạm', safety: 'Active → Passive chuyển giao', color: '#f97316', desc: 'Đã vượt qua điểm không thể quay đầu (Point of no accident avoidance). Xe giảm tối đa động năng.', systems: 'AEB phanh khẩn cấp hết lực, Occupant Protection siết căng dây an toàn trước va chạm' },
    { id: 4, name: 'Giai đoạn 4: Đang va chạm', safety: 'Passive Safety (Bị động)', color: '#f43f5e', desc: 'Xảy ra va chạm vật lý. Mục tiêu là bảo vệ sinh mạng hành khách.', systems: 'Túi khí (Airbags), Khung xe hấp thụ xung lực, Đai an toàn giới hạn lực' },
    { id: 5, name: 'Giai đoạn 5: Sau va chạm', safety: 'Tertiary Safety (Cứu hộ)', color: '#8b5cf6', desc: 'Sau khi xe dừng lại, hỗ trợ cứu hộ và ngăn va chạm thứ cấp.', systems: 'eCall tự động gọi cấp cứu, ngắt nhiên liệu/pin cao áp, phanh sau va chạm' }
  ];

  const TEST_STAGES = [
    { id: 'sim', name: 'Simulation / MIL', full: 'Model-in-the-Loop', cost: 'Rất thấp', safety: '100% An toàn', realism: 'Mô hình toán học', desc: 'Kiểm thử thuật toán điều khiển ở mức mô hình (MATLAB/Simulink, Python) trước khi sinh mã nhúng.' },
    { id: 'sil', name: 'SIL', full: 'Software-in-the-Loop', cost: 'Thấp', safety: '100% An toàn', realism: 'Mã C/C++ thực tế trên PC', desc: 'Biên dịch mã phần mềm thật của ECU và chạy trong môi trường mô phỏng ảo để bắt lỗi logic & edge cases.' },
    { id: 'hil', name: 'HIL', full: 'Hardware-in-the-Loop', cost: 'Trung bình – Cao', safety: '100% An toàn', realism: 'ECU thật + Tín hiệu giả lập', desc: 'Đưa phần cứng ECU thật lên băng thử; máy tính thời gian thực bơm tín hiệu cảm biến giả lập vào ECU.' },
    { id: 'dil', name: 'DIL', full: 'Driver-in-the-Loop', cost: 'Cao', safety: '100% An toàn', realism: 'Có tài xế thật trong buồng lái ảo', desc: 'Đánh giá phản ứng của tài xế thật với cảnh báo HMI/ADAS trong buồng lái mô phỏng chuyển động.' },
    { id: 'track', name: 'Test Track', full: 'Proving Ground / Đường thử thực', cost: 'Rất cao', safety: 'Cần mục tiêu mềm (Soft Target)', realism: '100% Thực tế vật lý', desc: 'Thử nghiệm xe thật với hình nộm/xe giả (Euro NCAP) trên đường thử khép kín trước khi chạy đường công cộng.' }
  ];

  window.renderLabsView = function (container) {
    let activeLab = 'sensors';
    let weather = 'clear';
    let enabled = { lrr: true, srr: true, camera: true, lidar: true, ultra: true, gnss: true };
    let saeIdx = 2;
    let phaseIdx = 1;
    let testIdx = 2;

    function draw() {
      container.innerHTML = `
        <div class="hero-card">
          <div class="badge-row"><span class="tag primary">🛰️ Phòng Thí nghiệm Mô phỏng ADAS</span></div>
          <h1>Học qua Tương tác Trực quan</h1>
          <p style="margin:0;color:var(--text-muted)">Chạm vào từng lớp cảm biến, thời tiết, bậc tự hành SAE và giai đoạn tai nạn để hiểu bản chất thay vì học vẹt.</p>
        </div>

        <div class="lab-tabs">
          <button class="pill-btn ${activeLab === 'sensors' ? 'active' : ''}" data-lab="sensors">1. Bản đồ Cảm biến 360°</button>
          <button class="pill-btn ${activeLab === 'sae' ? 'active' : ''}" data-lab="sae">2. Thang Tự hành SAE L0–L5</button>
          <button class="pill-btn ${activeLab === 'phases' ? 'active' : ''}" data-lab="phases">3. 5 Giai đoạn Tai nạn</button>
          <button class="pill-btn ${activeLab === 'testing' ? 'active' : ''}" data-lab="testing">4. Chuỗi Kiểm thử X-in-the-Loop</button>
        </div>

        <div id="labBody"></div>
      `;

      container.querySelectorAll('[data-lab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeLab = btn.dataset.lab;
          draw();
        });
      });

      const body = container.querySelector('#labBody');
      if (activeLab === 'sensors') renderSensorsLab(body);
      else if (activeLab === 'sae') renderSaeLab(body);
      else if (activeLab === 'phases') renderPhasesLab(body);
      else renderTestingLab(body);
    }

    function renderSensorsLab(el) {
      const wInfo = WEATHER_LABELS[weather];
      const op = (k) => (enabled[k] ? (SENSOR_CONFIG[k].scores[weather] / 100) * 0.45 : 0);

      el.innerHTML = `
        <div class="lab-grid">
          <div class="svg-stage">
            <svg viewBox="0 0 380 420" aria-label="Bản đồ vùng quét cảm biến ADAS quanh xe">
              <defs>
                <radialGradient id="lidarGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#a855f7" stop-opacity="0.35"/>
                  <stop offset="100%" stop-color="#a855f7" stop-opacity="0.03"/>
                </radialGradient>
              </defs>
              <rect width="380" height="420" rx="14" fill="#0b1120"/>
              <!-- Distance rings -->
              <circle cx="190" cy="215" r="70" fill="none" stroke="#1e293b" stroke-dasharray="4 4"/>
              <circle cx="190" cy="215" r="130" fill="none" stroke="#1e293b" stroke-dasharray="4 4"/>
              <circle cx="190" cy="215" r="185" fill="none" stroke="#1e293b" stroke-dasharray="4 4"/>

              <!-- Lidar 360 -->
              <circle cx="190" cy="215" r="138" fill="url(#lidarGrad)" opacity="${enabled.lidar ? (SENSOR_CONFIG.lidar.scores[weather] / 100) : 0}" stroke="#a855f7" stroke-opacity="${enabled.lidar ? 0.55 : 0}"/>

              <!-- Long Range Radar (Front narrow) -->
              <polygon points="190,175 142,16 238,16" fill="#38bdf8" fill-opacity="${op('lrr')}" stroke="#38bdf8" stroke-opacity="${enabled.lrr ? 0.8 : 0}"/>

              <!-- Front Camera (wider medium) -->
              <polygon points="190,188 100,62 280,62" fill="#34d399" fill-opacity="${op('camera')}" stroke="#34d399" stroke-opacity="${enabled.camera ? 0.8 : 0}"/>

              <!-- Corner SRR Radars -->
              <polygon points="168,180 78,105 95,180" fill="#0ea5e9" fill-opacity="${op('srr')}"/>
              <polygon points="212,180 302,105 285,180" fill="#0ea5e9" fill-opacity="${op('srr')}"/>
              <polygon points="168,262 72,350 130,375" fill="#0ea5e9" fill-opacity="${op('srr')}"/>
              <polygon points="212,262 308,350 250,375" fill="#0ea5e9" fill-opacity="${op('srr')}"/>

              <!-- Ultrasonic close arcs -->
              <ellipse cx="190" cy="220" rx="46" ry="72" fill="none" stroke="#fbbf24" stroke-width="5" stroke-dasharray="8 6" opacity="${enabled.ultra ? 0.85 : 0}"/>

              <!-- Car body -->
              <rect x="164" y="172" width="52" height="96" rx="14" fill="#e2e8f0" stroke="#38bdf8" stroke-width="2"/>
              <rect x="171" y="190" width="38" height="22" rx="4" fill="#0f172a"/>
              <rect x="171" y="230" width="38" height="18" rx="4" fill="#334155"/>
              <circle cx="190" cy="218" r="6" fill="${enabled.gnss ? '#fb7185' : '#475569'}"/>
              <text x="190" y="405" text-anchor="middle" fill="#94a3b8" font-size="11">Hướng xe di chuyển ↑ (${wInfo.label})</text>
            </svg>
          </div>

          <div class="card" style="margin-bottom:0">
            <h3 style="margin-bottom:8px">Điều kiện thời tiết (Sensor Fusion)</h3>
            <div class="toggle-pills">
              ${Object.keys(WEATHER_LABELS).map((w) => `<button class="pill-btn ${weather === w ? 'active' : ''}" data-weather="${w}">${WEATHER_LABELS[w].label}</button>`).join('')}
            </div>
            <div class="tldr-box" style="margin-bottom:12px">${wInfo.note}</div>

            <h3 style="margin-bottom:8px">Bật / Tắt từng cảm biến</h3>
            <div class="toggle-pills">
              ${Object.keys(SENSOR_CONFIG).map((k) => `<button class="pill-btn ${enabled[k] ? 'active' : ''}" data-sensor="${k}" style="border-color:${SENSOR_CONFIG[k].color}">${SENSOR_CONFIG[k].name.split('(')[0].trim()}</button>`).join('')}
            </div>

            <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
              ${Object.keys(SENSOR_CONFIG).filter((k) => enabled[k]).map((k) => {
                const s = SENSOR_CONFIG[k];
                const sc = s.scores[weather];
                return `
                  <div style="padding:8px 10px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border)">
                    <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700">
                      <span style="color:${s.color}">${s.name}</span>
                      <span>Hiệu quả: ${sc}%</span>
                    </div>
                    <div class="progress-track" style="height:6px;margin:5px 0"><div class="progress-fill" style="width:${sc}%;background:${s.color}"></div></div>
                    <div style="font-size:0.78rem;color:var(--text-soft)">Tầm: ${s.range} · ${s.apps}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;

      el.querySelectorAll('[data-weather]').forEach((b) => b.addEventListener('click', () => { weather = b.dataset.weather; renderSensorsLab(el); }));
      el.querySelectorAll('[data-sensor]').forEach((b) => b.addEventListener('click', () => { enabled[b.dataset.sensor] = !enabled[b.dataset.sensor]; renderSensorsLab(el); }));
    }

    function renderSaeLab(el) {
      const cur = SAE_LEVELS[saeIdx];
      el.innerHTML = `
        <div class="card">
          <h3>Chọn cấp độ tự hành SAE (J3016)</h3>
          <div class="toggle-pills">
            ${SAE_LEVELS.map((s, idx) => `<button class="pill-btn ${idx === saeIdx ? 'active' : ''}" data-sae="${idx}">${s.lvl}: ${s.title}</button>`).join('')}
          </div>
          <div class="hero-card" style="margin-top:12px;margin-bottom:0">
            <div class="badge-row">
              <span class="tag primary">${cur.lvl}</span>
              <span class="tag">${cur.title}</span>
            </div>
            <h2>${cur.vi}</h2>
            <div class="pipeline" style="margin-top:12px">
              <div class="pipe-node"><div class="pipe-label">Lái & Ga/Phanh</div><div><strong>${cur.steer}</strong></div></div>
              <div class="pipe-arrow">→</div>
              <div class="pipe-node"><div class="pipe-label">Quan sát môi trường</div><div><strong>${cur.env}</strong></div></div>
              <div class="pipe-arrow">→</div>
              <div class="pipe-node"><div class="pipe-label">Xử lý khẩn cấp (Fallback)</div><div><strong>${cur.fallback}</strong></div></div>
            </div>
            <div class="tldr-box" style="margin-bottom:0"><strong>Ví dụ thực tế trong khóa học:</strong> ${cur.ex}</div>
          </div>
        </div>
      `;
      el.querySelectorAll('[data-sae]').forEach((b) => b.addEventListener('click', () => { saeIdx = Number(b.dataset.sae); renderSaeLab(el); }));
    }

    function renderPhasesLab(el) {
      const cur = ACCIDENT_PHASES[phaseIdx];
      el.innerHTML = `
        <div class="card">
          <h3>5 Giai đoạn Tai nạn & Chuỗi An toàn (Active → Passive → Tertiary)</h3>
          <div class="toggle-pills">
            ${ACCIDENT_PHASES.map((p, idx) => `<button class="pill-btn ${idx === phaseIdx ? 'active' : ''}" data-phase="${idx}" style="border-color:${p.color}">P${p.id}</button>`).join('')}
          </div>
          <div style="padding:16px;border-radius:12px;background:var(--surface-2);border-left:5px solid ${cur.color};margin-top:10px">
            <div class="badge-row"><span class="tag" style="color:${cur.color};border-color:${cur.color}">${cur.safety}</span></div>
            <h2 style="margin-bottom:6px">${cur.name}</h2>
            <p>${cur.desc}</p>
            <div class="tldr-box" style="margin-bottom:0"><strong>Hệ thống kích hoạt:</strong> ${cur.systems}</div>
          </div>
        </div>
      `;
      el.querySelectorAll('[data-phase]').forEach((b) => b.addEventListener('click', () => { phaseIdx = Number(b.dataset.phase); renderPhasesLab(el); }));
    }

    function renderTestingLab(el) {
      const cur = TEST_STAGES[testIdx];
      el.innerHTML = `
        <div class="card">
          <h3>Quy trình Kiểm thử ADAS (Từ mô phỏng đến đường thử)</h3>
          <div class="toggle-pills">
            ${TEST_STAGES.map((t, idx) => `<button class="pill-btn ${idx === testIdx ? 'active' : ''}" data-test="${idx}">${idx + 1}. ${t.name}</button>`).join('')}
          </div>
          <div class="hero-card" style="margin-top:12px;margin-bottom:0">
            <div class="badge-row"><span class="tag primary">${cur.full}</span></div>
            <h2>${cur.name}</h2>
            <p>${cur.desc}</p>
            <div class="stat-grid" style="margin-bottom:0">
              <div class="stat-box"><div class="stat-lbl">Chi phí</div><div style="font-weight:800">${cur.cost}</div></div>
              <div class="stat-box"><div class="stat-lbl">Độ an toàn</div><div style="font-weight:800;color:var(--success)">${cur.safety}</div></div>
              <div class="stat-box"><div class="stat-lbl">Mức độ thực tế</div><div style="font-weight:800;color:var(--primary)">${cur.realism}</div></div>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll('[data-test]').forEach((b) => b.addEventListener('click', () => { testIdx = Number(b.dataset.test); renderTestingLab(el); }));
    }

    draw();
  };
})();
