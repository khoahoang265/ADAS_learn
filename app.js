(function () {
  const STORAGE_KEY = 'adas_hub_v1';
  const DATA = window.ADAS_DATA;
  DATA.sections.sort((a, b) => a.order - b.order);

  const todayStr = () => new Date().toISOString().slice(0, 10);

  function loadState() {
    const def = {
      completedLessons: {},
      lessonNotes: {},
      flashcardProgress: {},
      quizHistory: { bestScores: {}, wrongIds: [] },
      streak: { count: 0, lastDate: '' },
      theme: 'light',
      lastLessonId: null
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        ...def,
        ...parsed,
        quizHistory: { ...def.quizHistory, ...(parsed.quizHistory || {}) },
        streak: { ...def.streak, ...(parsed.streak || {}) }
      };
    } catch {
      return def;
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function bumpStreak() {
    const t = todayStr();
    if (state.streak.lastDate === t) return;
    if (!state.streak.lastDate) {
      state.streak.count = 1;
    } else {
      const prev = new Date(state.streak.lastDate);
      const cur = new Date(t);
      const diffDays = Math.round((cur - prev) / 86400000);
      state.streak.count = diffDays === 1 ? state.streak.count + 1 : 1;
    }
    state.streak.lastDate = t;
    saveState();
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Flatten all lessons in order
  const allLessons = [];
  const lessonById = {};
  const sectionById = {};
  DATA.sections.forEach((sec) => {
    sectionById[sec.id] = sec;
    (sec.lessons || []).forEach((lec) => {
      const item = { ...lec, sectionId: sec.id, sectionTitle: sec.title, sectionOrder: sec.order };
      allLessons.push(item);
      lessonById[lec.id] = item;
    });
  });

  let currentView = 'learn';
  let currentLessonId = state.lastLessonId && lessonById[state.lastLessonId]
    ? state.lastLessonId
    : (allLessons[0] ? allLessons[0].id : null);
  let expandedSections = {};
  if (currentLessonId && lessonById[currentLessonId]) {
    expandedSections[lessonById[currentLessonId].sectionId] = true;
  }

  // DOM refs
  const mainContent = document.getElementById('mainContent');
  const curriculumNav = document.getElementById('curriculumNav');
  const sidebar = document.getElementById('sidebar');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const searchInput = document.getElementById('globalSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const searchPanel = document.getElementById('searchPanel');

  // Theme setup
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
  }
  applyTheme(state.theme);

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    saveState();
  });

  // Mobile Drawer
  function toggleDrawer(open) {
    sidebar.classList.toggle('open', open);
    drawerBackdrop.classList.toggle('open', open);
  }
  document.getElementById('openDrawerBtn').addEventListener('click', () => toggleDrawer(true));
  document.getElementById('closeDrawerBtn').addEventListener('click', () => toggleDrawer(false));
  drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

  // Due flashcards helper
  function getDueFlashcards(sectionFilter = 'all') {
    const now = Date.now();
    return DATA.flashcards.filter((fc) => {
      if (sectionFilter !== 'all' && fc.sectionId !== sectionFilter) return false;
      const p = state.flashcardProgress[fc.id];
      return !p || !p.dueAt || p.dueAt <= now;
    });
  }

  function updateSidebarStats() {
    const total = allLessons.length || 1;
    const done = allLessons.filter((l) => state.completedLessons[l.id]).length;
    const pct = Math.round((done / total) * 100);
    document.getElementById('sidebarPct').textContent = `${pct}%`;
    document.getElementById('sidebarBar').style.width = `${pct}%`;
    document.getElementById('sidebarDoneCount').textContent = `${done}/${total} bài`;
    document.getElementById('sidebarStreak').textContent = `🔥 ${state.streak.count} ngày`;

    const dueCount = getDueFlashcards('all').length;
    ['dueBadgeTop', 'dueBadgeMob'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = dueCount;
      el.classList.toggle('hidden', dueCount === 0);
    });
  }

  function renderSidebar() {
    curriculumNav.innerHTML = DATA.sections.map((sec) => {
      const isOpen = !!expandedSections[sec.id];
      const secDone = sec.lessons.filter((l) => state.completedLessons[l.id]).length;
      return `
        <div class="sec-group">
          <button class="sec-header-btn ${isOpen ? 'active' : ''}" data-sec="${sec.id}">
            <span class="sec-header-left">
              <span>${sec.icon || '📘'}</span>
              <span class="sec-title-text">${esc(sec.code)}: ${esc(sec.title)}</span>
            </span>
            <span class="sec-count">${secDone}/${sec.lessons.length}</span>
          </button>
          <div class="lesson-list ${isOpen ? '' : 'hidden'}">
            ${sec.lessons.map((l) => {
              const done = !!state.completedLessons[l.id];
              const act = l.id === currentLessonId && currentView === 'learn';
              const num = String(l.lectureNum).padStart(2, '0');
              return `
                <button class="lesson-nav-btn ${done ? 'done' : ''} ${act ? 'active' : ''}" data-lesson="${l.id}">
                  <span class="l-dot">${done ? '✓' : num}</span>
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(l.title)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    curriculumNav.querySelectorAll('[data-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        expandedSections[btn.dataset.sec] = !expandedSections[btn.dataset.sec];
        renderSidebar();
      });
    });

    curriculumNav.querySelectorAll('[data-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLesson(btn.dataset.lesson);
        toggleDrawer(false);
      });
    });

    updateSidebarStats();
  }

  function switchView(view) {
    currentView = view;
    document.querySelectorAll('.nav-tab, .mob-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.view === view);
    });
    renderSidebar();
    if (view === 'learn') renderLearnView();
    else if (view === 'labs') window.renderLabsView(mainContent);
    else if (view === 'flashcards') renderFlashcardsView();
    else if (view === 'quiz') renderQuizView();
    else if (view === 'progress') renderProgressView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.querySelectorAll('.nav-tab, .mob-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  function openLesson(id) {
    if (!lessonById[id]) return;
    currentLessonId = id;
    state.lastLessonId = id;
    expandedSections[lessonById[id].sectionId] = true;
    saveState();
    switchView('learn');
  }

  // ==================== LEARN VIEW ====================
  function renderLearnView() {
    const lec = lessonById[currentLessonId];
    if (!lec) {
      mainContent.innerHTML = '<div class="card">Chưa có dữ liệu bài học.</div>';
      return;
    }
    const sec = sectionById[lec.sectionId];
    const idx = allLessons.findIndex((x) => x.id === lec.id);
    const prevLec = idx > 0 ? allLessons[idx - 1] : null;
    const nextLec = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
    const isDone = !!state.completedLessons[lec.id];
    const noteVal = state.lessonNotes[lec.id] || '';

    mainContent.innerHTML = `
      <div class="hero-card">
        <div class="badge-row">
          <span class="tag primary">${esc(sec.code)} · ${esc(sec.title)}</span>
          <span class="tag">Bài ${String(lec.lectureNum).padStart(2, '0')} / ${allLessons.length}</span>
          ${lec.pdfRef && lec.pdfRef !== 'None' ? `<button id="jumpToSlideBtn" type="button" class="pill-btn" style="padding:4px 10px;font-size:0.78rem">📑 Xem slide bên dưới ↓</button>` : ''}
          ${isDone ? `<span class="tag success">✓ Đã thuộc</span>` : ''}
        </div>
        <h1 class="lesson-title">${esc(lec.title)}</h1>
        <div class="lesson-en-sub">${esc(lec.enTitle)}</div>

        ${sec.mindmap && sec.mindmap.length ? `
          <details style="margin-top:8px">
            <summary style="cursor:pointer;font-weight:700;font-size:0.88rem;color:var(--primary)">🗺️ Xem Sơ đồ Tư duy ${esc(sec.code)} (${sec.lessons.length} bài)</summary>
            <div class="mindmap-grid">
              ${sec.mindmap.map((m) => `
                <div class="mm-branch">
                  <div class="mm-title">${esc(m.label)}</div>
                  <ul>${(m.children || []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
                </div>
              `).join('')}
            </div>
          </details>
        ` : ''}
      </div>

      <div class="card">
        <div class="tldr-box"><strong>⚡ Tóm tắt cốt lõi (TL;DR):</strong> ${esc(lec.tldr)}</div>

        ${lec.mnemonic ? `
          <div class="mnemonic-box">
            <div class="mnemonic-title">💡 Mẹo ghi nhớ: ${esc(lec.mnemonic.title)}</div>
            <div>${esc(lec.mnemonic.text)}</div>
          </div>
        ` : ''}

        ${lec.pipeline ? `
          <h3 style="margin-top:16px">🔄 Luồng hoạt động (Input → Process → Output)</h3>
          <div class="pipeline">
            <div class="pipe-node"><div class="pipe-label">1. Đầu vào (Input)</div><div>${esc(lec.pipeline.input)}</div></div>
            <div class="pipe-arrow">→</div>
            <div class="pipe-node"><div class="pipe-label">2. Xử lý (Process)</div><div>${esc(lec.pipeline.process)}</div></div>
            <div class="pipe-arrow">→</div>
            <div class="pipe-node"><div class="pipe-label">3. Đầu ra (Output)</div><div>${esc(lec.pipeline.output)}</div></div>
          </div>
        ` : ''}

        ${(lec.keyPoints || []).map((kp) => `
          <div class="kp-block">
            <h3>📌 ${esc(kp.heading)}</h3>
            <ul>${(kp.bullets || []).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          </div>
        `).join('')}

        ${lec.comparisonTable && lec.comparisonTable.headers ? `
          <h3>📊 Bảng so sánh nhanh</h3>
          <div class="table-wrap">
            <table>
              <thead><tr>${lec.comparisonTable.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${lec.comparisonTable.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${lec.prosCons ? `
          <div class="pros-cons">
            <div class="pros-box">
              <h4>✅ Ưu điểm</h4>
              <ul style="margin:0;padding-left:18px">${(lec.prosCons.pros || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
            </div>
            <div class="cons-box">
              <h4>⚠️ Hạn chế / Lưu ý</h4>
              <ul style="margin:0;padding-left:18px">${(lec.prosCons.cons || []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
            </div>
          </div>
        ` : ''}
      </div>

      ${lec.terms && lec.terms.length ? `
        <div class="card">
          <h3>🔤 Thuật ngữ Song ngữ cần nhớ</h3>
          <div class="terms-grid">
            ${lec.terms.map((t) => `
              <div class="term-chip">
                <div class="term-en">${esc(t.en)}</div>
                <div class="term-vi">${esc(t.vi)}</div>
                <div class="term-desc">${esc(t.desc)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${lec.pdfRef && lec.pdfRef !== 'None' ? `<div id="slideViewerMount" class="card slide-card"></div>` : ''}

      ${lec.quickCheck ? `
        <div class="card" id="quickCheckCard">
          <h3>🎯 Kiểm tra nhanh sau bài học</h3>
          <div style="font-weight:700">${esc(lec.quickCheck.q)}</div>
          <div class="quiz-options">
            ${lec.quickCheck.options.map((opt, i) => `<button class="quiz-opt" data-qc="${i}">${String.fromCharCode(65 + i)}. ${esc(opt)}</button>`).join('')}
          </div>
          <div id="qcExplain" class="quiz-explain hidden"></div>
        </div>
      ` : ''}

      <div class="card">
        <h3>📝 Ghi chú cá nhân (Tự động lưu)</h3>
        <textarea id="lessonNoteInput" class="note-area" placeholder="Viết ghi nhớ nhanh, câu hỏi hoặc liên hệ thực tế cho bài này...">${esc(noteVal)}</textarea>

        <div class="btn-row">
          <div style="display:flex;gap:8px">
            ${prevLec ? `<button id="prevLecBtn" class="btn">← Bài ${String(prevLec.lectureNum).padStart(2, '0')}</button>` : ''}
            ${nextLec ? `<button id="nextLecBtn" class="btn">Bài ${String(nextLec.lectureNum).padStart(2, '0')} →</button>` : ''}
          </div>
          <button id="toggleDoneBtn" class="btn ${isDone ? 'btn-success' : 'btn-primary'}">
            ${isDone ? '✓ Đã thuộc bài này' : 'Đánh dấu đã thuộc ✓'}
          </button>
        </div>
      </div>
    `;

    // Quick check handler
    const jumpSlideBtn = document.getElementById('jumpToSlideBtn');
    const slideMount = document.getElementById('slideViewerMount');
    if (slideMount && typeof window.mountSlideViewer === 'function') {
      const slideUrl = 'slides/L' + String(lec.lectureNum).padStart(2, '0') + '.pdf';
      window.mountSlideViewer(slideMount, slideUrl, lec.pdfRef);
    }
    if (jumpSlideBtn && slideMount) {
      jumpSlideBtn.addEventListener('click', () => {
        slideMount.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const qcBtns = mainContent.querySelectorAll('[data-qc]');
    qcBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.qc);
        const ans = lec.quickCheck.answer;
        qcBtns.forEach((b, idx) => {
          b.disabled = true;
          if (idx === ans) b.classList.add('correct');
          else if (idx === chosen) b.classList.add('wrong');
        });
        const exp = document.getElementById('qcExplain');
        exp.innerHTML = `<strong>${chosen === ans ? '✅ Chính xác!' : '❌ Chưa đúng.'}</strong> ${esc(lec.quickCheck.explain)}`;
        exp.classList.remove('hidden');
        bumpStreak();
      });
    });

    // Note autosave
    const noteEl = document.getElementById('lessonNoteInput');
    noteEl.addEventListener('input', () => {
      state.lessonNotes[lec.id] = noteEl.value;
      saveState();
    });

    // Mark done
    document.getElementById('toggleDoneBtn').addEventListener('click', () => {
      if (state.completedLessons[lec.id]) delete state.completedLessons[lec.id];
      else {
        state.completedLessons[lec.id] = true;
        bumpStreak();
      }
      saveState();
      renderSidebar();
      renderLearnView();
    });

    if (prevLec) document.getElementById('prevLecBtn').addEventListener('click', () => openLesson(prevLec.id));
    if (nextLec) document.getElementById('nextLecBtn').addEventListener('click', () => openLesson(nextLec.id));
  }

  // ==================== FLASHCARDS VIEW ====================
  let fcFilter = 'all';
  let fcOnlyDue = true;
  let fcIndex = 0;
  let fcFlipped = false;

  function getActiveDeck() {
    let deck = fcOnlyDue ? getDueFlashcards(fcFilter) : DATA.flashcards.filter((f) => fcFilter === 'all' || f.sectionId === fcFilter);
    return deck;
  }

  function rateFlashcard(fcId, quality) {
    // 0: Quen (now), 1: Mo ho (1 day), 2: Nho chac (3-7 days)
    const prev = state.flashcardProgress[fcId] || { box: 0, reps: 0 };
    let box = quality === 0 ? 0 : quality === 1 ? 1 : Math.min(3, prev.box + 1);
    const days = quality === 0 ? 0 : quality === 1 ? 1 : box === 2 ? 3 : 7;
    const dueAt = days === 0 ? Date.now() : Date.now() + days * 86400000;
    state.flashcardProgress[fcId] = { box, dueAt, reps: prev.reps + 1 };
    bumpStreak();
    saveState();
    fcFlipped = false;
    const deck = getActiveDeck();
    if (fcIndex >= deck.length) fcIndex = 0;
    updateSidebarStats();
    renderFlashcardsView();
  }

  function renderFlashcardsView() {
    const deck = getActiveDeck();
    if (fcIndex >= deck.length) fcIndex = 0;
    const card = deck[fcIndex];

    mainContent.innerHTML = `
      <div class="hero-card">
        <div class="badge-row">
          <span class="tag primary">🃏 Flashcards Lặp lại Ngắt quãng (SRS)</span>
          <span class="tag">${DATA.flashcards.length} thẻ tổng cộng</span>
        </div>
        <h1>Ôn tập Ghi nhớ Chủ động</h1>
        <p style="margin:0;color:var(--text-muted)">Chạm thẻ (hoặc nhấn <strong>Space</strong>) để lật. Vuốt trái/phải trên điện thoại hoặc bấm 1 / 2 / 3 trên bàn phím.</p>
      </div>

      <div class="card">
        <div class="btn-row" style="margin-top:0;margin-bottom:12px">
          <select id="fcSecSelect" class="btn" style="font-weight:600">
            <option value="all" ${fcFilter === 'all' ? 'selected' : ''}>Tất cả 8 Phần (${DATA.flashcards.length} thẻ)</option>
            ${DATA.sections.map((s) => `<option value="${s.id}" ${fcFilter === s.id ? 'selected' : ''}>${esc(s.code)}: ${esc(s.title)}</option>`).join('')}
          </select>
          <button id="fcDueToggle" class="pill-btn ${fcOnlyDue ? 'active' : ''}">
            ${fcOnlyDue ? '⏰ Đang lọc: Cần ôn hôm nay' : '📚 Đang xem: Tất cả thẻ'}
          </button>
        </div>

        ${!card ? `
          <div style="text-align:center;padding:36px 16px">
            <h2>🎉 Tuyệt vời! Bạn đã ôn hết thẻ đến hạn!</h2>
            <p style="color:var(--text-muted)">Không còn thẻ nào cần ôn trong mục này ngay lúc này.</p>
            <button id="fcShowAllBtn" class="btn btn-primary">Xem lại toàn bộ thẻ</button>
          </div>
        ` : `
          <div style="display:flex;justify-content:space-between;font-size:0.84rem;color:var(--text-soft)">
            <span>Thẻ ${fcIndex + 1} / ${deck.length}</span>
            <span>${esc(sectionById[card.sectionId]?.code || '')} · ${esc(card.tag || 'Kiến thức')}</span>
          </div>

          <div class="fc-stage">
            <div id="fcCardEl" class="fc-card ${fcFlipped ? 'flipped' : ''}">
              <div class="fc-face">
                <div class="tag primary" style="margin-bottom:12px">CÂU HỎI</div>
                <div class="fc-q">${esc(card.front)}</div>
                <div class="fc-hint">Chạm vào thẻ để xem đáp án</div>
              </div>
              <div class="fc-face fc-back">
                <div class="tag success" style="margin-bottom:12px">ĐÁP ÁN</div>
                <div class="fc-a">${esc(card.back)}</div>
                <div class="fc-hint">Đánh giá mức độ nhớ của bạn bên dưới</div>
              </div>
            </div>
          </div>

          <div class="fc-actions">
            <button class="btn btn-danger" data-rate="0">1 · Quên (Ôn ngay)</button>
            <button class="btn btn-warn" data-rate="1">2 · Mơ hồ (1 ngày)</button>
            <button class="btn btn-success" data-rate="2">3 · Nhớ chắc (3–7 ngày)</button>
          </div>

          <div class="btn-row" style="justify-content:center;margin-top:12px">
            <button id="fcPrevBtn" class="btn">← Trước</button>
            <button id="fcFlipBtn" class="btn btn-primary">🔄 Lật thẻ (Space)</button>
            <button id="fcNextBtn" class="btn">Sau →</button>
          </div>
        `}
      </div>
    `;

    document.getElementById('fcSecSelect').addEventListener('change', (e) => {
      fcFilter = e.target.value;
      fcIndex = 0;
      fcFlipped = false;
      renderFlashcardsView();
    });

    document.getElementById('fcDueToggle').addEventListener('click', () => {
      fcOnlyDue = !fcOnlyDue;
      fcIndex = 0;
      fcFlipped = false;
      renderFlashcardsView();
    });

    const showAllBtn = document.getElementById('fcShowAllBtn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        fcOnlyDue = false;
        fcIndex = 0;
        renderFlashcardsView();
      });
      return;
    }

    const cardEl = document.getElementById('fcCardEl');
    const doFlip = () => {
      fcFlipped = !fcFlipped;
      cardEl.classList.toggle('flipped', fcFlipped);
    };
    cardEl.addEventListener('click', doFlip);
    document.getElementById('fcFlipBtn').addEventListener('click', doFlip);

    // Touch swipe support
    let touchStartX = 0;
    cardEl.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    cardEl.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 55) {
        fcFlipped = false;
        fcIndex = dx < 0 ? (fcIndex + 1) % deck.length : (fcIndex - 1 + deck.length) % deck.length;
        renderFlashcardsView();
      }
    }, { passive: true });

    document.getElementById('fcPrevBtn').addEventListener('click', () => {
      fcFlipped = false;
      fcIndex = (fcIndex - 1 + deck.length) % deck.length;
      renderFlashcardsView();
    });
    document.getElementById('fcNextBtn').addEventListener('click', () => {
      fcFlipped = false;
      fcIndex = (fcIndex + 1) % deck.length;
      renderFlashcardsView();
    });

    mainContent.querySelectorAll('[data-rate]').forEach((b) => {
      b.addEventListener('click', () => rateFlashcard(card.id, Number(b.dataset.rate)));
    });
  }

  // ==================== QUIZ VIEW ====================
  let quizSession = null;

  function startQuiz(mode, sectionId = null) {
    let pool = [];
    let title = '';
    if (mode === 'section') {
      pool = DATA.quizzes.filter((q) => q.sectionId === sectionId);
      title = `Quiz ${sectionById[sectionId]?.code}: ${sectionById[sectionId]?.title}`;
    } else if (mode === 'wrong') {
      const wrongSet = new Set(state.quizHistory.wrongIds || []);
      pool = DATA.quizzes.filter((q) => wrongSet.has(q.id));
      title = 'Ôn lại các câu làm sai';
    } else {
      pool = [...DATA.quizzes].sort(() => Math.random() - 0.5).slice(0, 25);
      title = 'Đề thi Tổng hợp 25 câu (Toàn khóa)';
    }

    if (!pool.length) return;
    quizSession = {
      mode,
      sectionId,
      title,
      questions: pool,
      idx: 0,
      score: 0,
      answers: {},
      finished: false,
      startTime: Date.now()
    };
    renderQuizView();
  }

  function renderQuizView() {
    if (!quizSession) {
      const wrongCount = (state.quizHistory.wrongIds || []).length;
      mainContent.innerHTML = `
        <div class="hero-card">
          <div class="badge-row">
            <span class="tag primary">📝 Kiểm tra & Củng cố Kiến thức</span>
            <span class="tag">${DATA.quizzes.length} câu hỏi trắc nghiệm</span>
          </div>
          <h1>Chọn chế độ làm Quiz</h1>
          <p style="margin:0;color:var(--text-muted)">Làm theo từng phần học, thi thử tổng hợp 25 câu, hoặc ôn tập riêng những câu từng trả lời sai.</p>
        </div>

        <div class="card">
          <h3>🚀 Thử thách Tổng hợp</h3>
          <div class="btn-row" style="margin-top:8px">
            <button id="startMockBtn" class="btn btn-primary">🎯 Làm Đề Tổng hợp 25 câu</button>
            <button id="startWrongBtn" class="btn ${wrongCount ? 'btn-warn' : ''}" ${wrongCount ? '' : 'disabled'}>
              🔁 Ôn lại câu làm sai (${wrongCount} câu)
            </button>
          </div>
        </div>

        <div class="card">
          <h3>📚 Quiz theo từng Phần học</h3>
          <div class="mindmap-grid">
            ${DATA.sections.map((s) => {
              const count = DATA.quizzes.filter((q) => q.sectionId === s.id).length;
              if (!count) return '';
              const best = state.quizHistory.bestScores[s.id];
              return `
                <div class="mm-branch" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px">
                  <div>
                    <div class="mm-title">${s.icon || '📘'} ${esc(s.code)}: ${esc(s.title)}</div>
                    <div style="font-size:0.8rem;color:var(--text-soft)">${count} câu · Điểm cao nhất: <strong>${best !== undefined ? best + '%' : 'Chưa làm'}</strong></div>
                  </div>
                  <button class="btn btn-primary" data-qsec="${s.id}">Bắt đầu</button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      document.getElementById('startMockBtn').addEventListener('click', () => startQuiz('mock'));
      const wb = document.getElementById('startWrongBtn');
      if (wb && wrongCount) wb.addEventListener('click', () => startQuiz('wrong'));
      mainContent.querySelectorAll('[data-qsec]').forEach((b) => {
        b.addEventListener('click', () => startQuiz('section', b.dataset.qsec));
      });
      return;
    }

    if (quizSession.finished) {
      const total = quizSession.questions.length;
      const pct = Math.round((quizSession.score / total) * 100);
      const secs = Math.round((Date.now() - quizSession.startTime) / 1000);
      mainContent.innerHTML = `
        <div class="card" style="text-align:center;padding:28px 18px">
          <div class="tag ${pct >= 80 ? 'success' : 'primary'}" style="margin-bottom:10px">HOÀN THÀNH QUIZ</div>
          <h1>${esc(quizSession.title)}</h1>
          <div class="stat-val" style="font-size:2.4rem;margin:10px 0">${quizSession.score} / ${total} (${pct}%)</div>
          <p style="color:var(--text-muted)">Thời gian hoàn thành: ${secs} giây</p>
          <div class="btn-row" style="justify-content:center">
            <button id="qBackBtn" class="btn">← Danh sách Quiz</button>
            <button id="qRetryBtn" class="btn btn-primary">🔄 Làm lại</button>
          </div>
        </div>
      `;
      document.getElementById('qBackBtn').addEventListener('click', () => { quizSession = null; renderQuizView(); });
      document.getElementById('qRetryBtn').addEventListener('click', () => startQuiz(quizSession.mode, quizSession.sectionId));
      return;
    }

    const q = quizSession.questions[quizSession.idx];
    const chosen = quizSession.answers[q.id];
    const answered = chosen !== undefined;

    mainContent.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <span class="tag primary">${esc(quizSession.title)}</span>
          <button id="qExitBtn" class="pill-btn">✕ Thoát</button>
        </div>
        <div class="progress-track" style="margin-bottom:14px">
          <div class="progress-fill" style="width:${Math.round(((quizSession.idx + 1) / quizSession.questions.length) * 100)}%"></div>
        </div>
        <div style="font-size:0.84rem;color:var(--text-soft);margin-bottom:6px">Câu ${quizSession.idx + 1} / ${quizSession.questions.length} · Điểm hiện tại: ${quizSession.score}</div>
        <h2 style="font-size:1.15rem">${esc(q.q)}</h2>

        <div class="quiz-options">
          ${q.options.map((opt, i) => {
            let cls = 'quiz-opt';
            if (answered) {
              if (i === q.answer) cls += ' correct';
              else if (i === chosen) cls += ' wrong';
            }
            return `<button class="${cls}" data-qopt="${i}" ${answered ? 'disabled' : ''}>${String.fromCharCode(65 + i)}. ${esc(opt)}</button>`;
          }).join('')}
        </div>

        ${answered ? `
          <div class="quiz-explain">
            <strong>${chosen === q.answer ? '✅ Chính xác!' : '❌ Chưa chính xác.'}</strong> ${esc(q.explain)}
          </div>
          <div class="btn-row" style="justify-content:flex-end">
            <button id="qNextBtn" class="btn btn-primary">
              ${quizSession.idx < quizSession.questions.length - 1 ? 'Câu tiếp theo →' : 'Xem kết quả →'}
            </button>
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('qExitBtn').addEventListener('click', () => { quizSession = null; renderQuizView(); });

    mainContent.querySelectorAll('[data-qopt]').forEach((b) => {
      b.addEventListener('click', () => {
        const pick = Number(b.dataset.qopt);
        quizSession.answers[q.id] = pick;
        const wrongSet = new Set(state.quizHistory.wrongIds || []);
        if (pick === q.answer) {
          quizSession.score++;
          wrongSet.delete(q.id);
        } else {
          wrongSet.add(q.id);
        }
        state.quizHistory.wrongIds = Array.from(wrongSet);
        bumpStreak();
        saveState();
        renderQuizView();
      });
    });

    const nextBtn = document.getElementById('qNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (quizSession.idx < quizSession.questions.length - 1) {
          quizSession.idx++;
        } else {
          quizSession.finished = true;
          const pct = Math.round((quizSession.score / quizSession.questions.length) * 100);
          if (quizSession.mode === 'section' && quizSession.sectionId) {
            const old = state.quizHistory.bestScores[quizSession.sectionId] || 0;
            state.quizHistory.bestScores[quizSession.sectionId] = Math.max(old, pct);
            saveState();
          }
        }
        renderQuizView();
      });
    }
  }

  // ==================== PROGRESS & GLOSSARY VIEW ====================
  let glossaryQuery = '';

  function renderProgressView() {
    const done = allLessons.filter((l) => state.completedLessons[l.id]).length;
    const total = allLessons.length || 1;
    const pct = Math.round((done / total) * 100);
    const due = getDueFlashcards('all').length;
    const masteredFc = Object.values(state.flashcardProgress).filter((p) => p.box >= 2).length;

    const terms = DATA.glossary.filter((g) => {
      if (!glossaryQuery.trim()) return true;
      const q = glossaryQuery.toLowerCase();
      return (g.en + ' ' + g.vi + ' ' + g.desc).toLowerCase().includes(q);
    });

    mainContent.innerHTML = `
      <div class="hero-card">
        <div class="badge-row"><span class="tag primary">📊 Thống kê Học tập & Từ điển ADAS</span></div>
        <h1>Theo dõi Tiến độ & Đồng bộ Thiết bị</h1>
      </div>

      <div class="stat-grid">
        <div class="stat-box"><div class="stat-val">${pct}%</div><div class="stat-lbl">Đã học (${done}/${total} bài)</div></div>
        <div class="stat-box"><div class="stat-val">${state.streak.count} 🔥</div><div class="stat-lbl">Chuỗi ngày học liên tiếp</div></div>
        <div class="stat-box"><div class="stat-val">${due}</div><div class="stat-lbl">Flashcards cần ôn hôm nay</div></div>
        <div class="stat-box"><div class="stat-val">${masteredFc}/${DATA.flashcards.length}</div><div class="stat-lbl">Thẻ đã nhớ vững</div></div>
      </div>

      <div class="card">
        <h3>📈 Tiến độ từng Phần học</h3>
        ${DATA.sections.map((s) => {
          const sd = s.lessons.filter((l) => state.completedLessons[l.id]).length;
          const sp = Math.round((sd / (s.lessons.length || 1)) * 100);
          const qBest = state.quizHistory.bestScores[s.id];
          return `
            <div style="margin-bottom:12px">
              <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px">
                <strong>${s.icon || '📘'} ${esc(s.code)}: ${esc(s.title)}</strong>
                <span>${sd}/${s.lessons.length} bài (${sp}%)${qBest !== undefined ? ' · Quiz: ' + qBest + '%' : ''}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${sp}%"></div></div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card">
        <h3>🔄 Đồng bộ tiến độ giữa Điện thoại & Máy tính</h3>
        <p style="font-size:0.88rem;color:var(--text-muted)">Xuất chuỗi JSON để lưu lại hoặc dán vào thiết bị khác để giữ nguyên bài đã học, ghi chú, flashcards & điểm quiz.</p>
        <div class="btn-row" style="margin-top:8px;justify-content:flex-start">
          <button id="exportJsonBtn" class="btn btn-primary">📤 Xuất dữ liệu JSON</button>
          <button id="importJsonBtn" class="btn">📥 Nhập dữ liệu JSON</button>
        </div>
        <textarea id="syncJsonBox" class="note-area hidden" style="margin-top:10px" placeholder="Dán chuỗi JSON tiến độ vào đây rồi bấm Xác nhận nhập..."></textarea>
        <button id="confirmImportBtn" class="btn btn-success hidden" style="margin-top:8px">✓ Xác nhận nhập tiến độ</button>
      </div>

      <div class="card">
        <h3>📖 Từ điển Thuật ngữ ADAS Anh–Việt (${terms.length}/${DATA.glossary.length})</h3>
        <input id="glossarySearch" type="search" class="note-area" style="min-height:42px;margin-bottom:12px;resize:none" placeholder="Lọc thuật ngữ (ví dụ: Radar, AEB, HIL, Lidar)..." value="${esc(glossaryQuery)}" />
        <div id="glossaryGrid" class="terms-grid">
          ${terms.map((g) => `
            <div class="term-chip">
              <div class="term-en">${esc(g.en)}</div>
              <div class="term-vi">${esc(g.vi)}</div>
              <div class="term-desc">${esc(g.desc)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const gInput = document.getElementById('glossarySearch');
    gInput.addEventListener('input', () => {
      glossaryQuery = gInput.value;
      const filtered = DATA.glossary.filter((g) => {
        if (!glossaryQuery.trim()) return true;
        const q = glossaryQuery.toLowerCase();
        return (g.en + ' ' + g.vi + ' ' + g.desc).toLowerCase().includes(q);
      });
      document.getElementById('glossaryGrid').innerHTML = filtered.map((g) => `
        <div class="term-chip">
          <div class="term-en">${esc(g.en)}</div>
          <div class="term-vi">${esc(g.vi)}</div>
          <div class="term-desc">${esc(g.desc)}</div>
        </div>
      `).join('');
    });

    const syncBox = document.getElementById('syncJsonBox');
    const confirmBtn = document.getElementById('confirmImportBtn');
    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      syncBox.classList.remove('hidden');
      confirmBtn.classList.add('hidden');
      syncBox.value = JSON.stringify(state);
      syncBox.select();
      try { navigator.clipboard.writeText(syncBox.value); } catch {}
    });
    document.getElementById('importJsonBtn').addEventListener('click', () => {
      syncBox.classList.remove('hidden');
      confirmBtn.classList.remove('hidden');
      syncBox.value = '';
      syncBox.focus();
    });
    confirmBtn.addEventListener('click', () => {
      try {
        const parsed = JSON.parse(syncBox.value);
        if (!parsed || typeof parsed !== 'object') throw new Error('Invalid');
        state = { ...loadState(), ...parsed };
        saveState();
        applyTheme(state.theme);
        renderSidebar();
        renderProgressView();
      } catch {
        alert('Chuỗi JSON không hợp lệ, vui lòng kiểm tra lại!');
      }
    });
  }

  // ==================== GLOBAL SEARCH ====================
  function runGlobalSearch(q) {
    const query = q.trim().toLowerCase();
    clearSearchBtn.classList.toggle('hidden', !query);
    if (!query) {
      searchPanel.classList.add('hidden');
      return;
    }
    const lecHits = allLessons.filter((l) =>
      (l.title + ' ' + l.enTitle + ' ' + l.tldr).toLowerCase().includes(query)
    ).slice(0, 6);
    const termHits = DATA.glossary.filter((g) =>
      (g.en + ' ' + g.vi + ' ' + g.desc).toLowerCase().includes(query)
    ).slice(0, 5);

    if (!lecHits.length && !termHits.length) {
      searchPanel.innerHTML = '<div style="padding:10px;color:var(--text-soft)">Không tìm thấy kết quả phù hợp.</div>';
    } else {
      searchPanel.innerHTML = `
        ${lecHits.map((l) => `
          <div class="search-item" data-jump-lec="${l.id}">
            <div style="font-weight:700">📘 Bài ${String(l.lectureNum).padStart(2, '0')}: ${esc(l.title)}</div>
            <div style="font-size:0.8rem;color:var(--text-soft)">${esc(l.tldr)}</div>
          </div>
        `).join('')}
        ${termHits.map((g) => `
          <div class="search-item" data-jump-gloss="${esc(g.en)}">
            <div style="font-weight:700">🔤 ${esc(g.en)} — ${esc(g.vi)}</div>
            <div style="font-size:0.8rem;color:var(--text-soft)">${esc(g.desc)}</div>
          </div>
        `).join('')}
      `;
    }
    searchPanel.classList.remove('hidden');

    searchPanel.querySelectorAll('[data-jump-lec]').forEach((el) => {
      el.addEventListener('click', () => {
        searchPanel.classList.add('hidden');
        openLesson(el.dataset.jumpLec);
      });
    });
    searchPanel.querySelectorAll('[data-jump-gloss]').forEach((el) => {
      el.addEventListener('click', () => {
        searchPanel.classList.add('hidden');
        glossaryQuery = el.dataset.jumpGloss;
        switchView('progress');
      });
    });
  }

  searchInput.addEventListener('input', () => runGlobalSearch(searchInput.value));
  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    runGlobalSearch('');
  });
  document.addEventListener('click', (e) => {
    if (!searchPanel.contains(e.target) && e.target !== searchInput) {
      searchPanel.classList.add('hidden');
    }
  });

  // Keyboard shortcuts (ignored when typing)
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (currentView !== 'flashcards') return;
    const deck = getActiveDeck();
    const card = deck[fcIndex];
    if (!card) return;
    if (e.code === 'Space') {
      e.preventDefault();
      const cardEl = document.getElementById('fcCardEl');
      if (cardEl) {
        fcFlipped = !fcFlipped;
        cardEl.classList.toggle('flipped', fcFlipped);
      }
    } else if (e.key === '1') rateFlashcard(card.id, 0);
    else if (e.key === '2') rateFlashcard(card.id, 1);
    else if (e.key === '3') rateFlashcard(card.id, 2);
  });

  // Initial render
  renderSidebar();
  renderLearnView();
})();
