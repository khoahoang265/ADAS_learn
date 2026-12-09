(function () {
  const PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  let activeMountToken = 0;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ensureLightbox() {
    let lb = document.getElementById('slideLightbox');
    if (lb) return lb;
    lb = document.createElement('div');
    lb.id = 'slideLightbox';
    lb.className = 'slide-lightbox hidden';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = `
      <div class="slb-bar">
        <div class="slb-left">
          <button id="slbPrev" class="slb-btn" aria-label="Slide trước">←</button>
          <span id="slbInfo" class="slb-info">1 / 1</span>
          <button id="slbNext" class="slb-btn" aria-label="Slide sau">→</button>
        </div>
        <div class="slb-right">
          <button class="slb-btn" data-slb-zoom="1">100%</button>
          <button class="slb-btn" data-slb-zoom="1.5">150%</button>
          <button class="slb-btn" data-slb-zoom="2">200%</button>
          <button id="slbClose" class="slb-btn slb-close" aria-label="Đóng">✕</button>
        </div>
      </div>
      <div id="slbBody" class="slb-body">
        <canvas id="slbCanvas"></canvas>
      </div>
    `;
    document.body.appendChild(lb);
    return lb;
  }

  window.mountSlideViewer = function (container, pdfUrl, pdfLabel) {
    if (!container) return;
    const token = ++activeMountToken;

    const isFileProto = location.protocol === 'file:';
    const hasPdfJs = !isFileProto && typeof window.pdfjsLib !== 'undefined';

    if (hasPdfJs) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    }

    let pdfDoc = null;
    let totalPages = 0;
    let currentPage = 1;
    let viewMode = 'carousel'; // 'carousel' | 'all'
    let renderTask = null;

    function renderFallback(reasonText) {
      if (token !== activeMountToken) return;
      container.innerHTML = `
        <div class="slide-header">
          <div>
            <h3 style="margin:0">📑 Slide bài giảng gốc</h3>
            <div class="slide-sub">${esc(pdfLabel)} · ${esc(reasonText)}</div>
          </div>
          <a href="${esc(pdfUrl)}" target="_blank" rel="noopener" class="btn btn-primary" style="min-height:38px;padding:6px 12px;font-size:0.84rem">↗ Mở PDF gốc</a>
        </div>
        <iframe src="${esc(pdfUrl)}" class="pdf-fallback-frame" title="${esc(pdfLabel)}"></iframe>
      `;
    }

    if (!hasPdfJs) {
      renderFallback(isFileProto ? 'Chế độ mở file trực tiếp (file://)' : 'Đang dùng trình xem PDF dự phòng');
      return;
    }

    container.innerHTML = `
      <div class="slide-header">
        <div>
          <h3 style="margin:0">📑 Slide bài giảng gốc</h3>
          <div id="slideMeta" class="slide-sub">${esc(pdfLabel)} · Đang tải slide...</div>
        </div>
        <div class="slide-header-actions">
          <button id="slideModeBtn" class="pill-btn" type="button" disabled>📜 Xem tất cả</button>
          <a href="${esc(pdfUrl)}" target="_blank" rel="noopener" class="pill-btn" style="text-decoration:none">↗ PDF gốc</a>
        </div>
      </div>
      <div id="slideViewport" class="slide-viewport">
        <div class="slide-loading">Đang tải slide bài giảng...</div>
      </div>
    `;

    const metaEl = container.querySelector('#slideMeta');
    const modeBtn = container.querySelector('#slideModeBtn');
    const viewport = container.querySelector('#slideViewport');

    async function renderPageToCanvas(pageNum, canvas, maxCssWidth, scaleMult = 1, maxDpr = 2.5) {
      const page = await pdfDoc.getPage(pageNum);
      if (token !== activeMountToken) return;
      const baseVp = page.getViewport({ scale: 1 });
      const fitScale = (maxCssWidth / baseVp.width) * scaleMult;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const vp = page.getViewport({ scale: fitScale * dpr });
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      canvas.style.width = Math.floor(vp.width / dpr) + 'px';
      canvas.style.height = Math.floor(vp.height / dpr) + 'px';
      const ctx = canvas.getContext('2d');
      if (renderTask && viewMode === 'carousel') {
        try { renderTask.cancel(); } catch {}
      }
      const task = page.render({ canvasContext: ctx, viewport: vp });
      if (viewMode === 'carousel') renderTask = task;
      await task.promise;
    }

    function openLightbox(startPage) {
      const lb = ensureLightbox();
      let lbPage = startPage;
      let lbZoom = 1;
      const lbCanvas = lb.querySelector('#slbCanvas');
      const lbInfo = lb.querySelector('#slbInfo');
      const lbBody = lb.querySelector('#slbBody');

      async function drawLb() {
        lbInfo.textContent = `${lbPage} / ${totalPages}`;
        lb.querySelectorAll('[data-slb-zoom]').forEach((b) => {
          b.classList.toggle('active', Number(b.dataset.slbZoom) === lbZoom);
        });
        const targetW = Math.max(300, Math.min(lbBody.clientWidth - 24, 1100));
        await renderPageToCanvas(lbPage, lbCanvas, targetW, lbZoom, 2.5);
      }

      lb.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      drawLb().catch(() => {});

      const close = () => {
        lb.classList.add('hidden');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKey);
      };
      const prev = () => {
        if (lbPage > 1) { lbPage--; drawLb().catch(() => {}); }
      };
      const next = () => {
        if (lbPage < totalPages) { lbPage++; drawLb().catch(() => {}); }
      };
      const onKey = (e) => {
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') prev();
        else if (e.key === 'ArrowRight') next();
      };

      lb.querySelector('#slbClose').onclick = close;
      lb.querySelector('#slbPrev').onclick = prev;
      lb.querySelector('#slbNext').onclick = next;
      lb.querySelectorAll('[data-slb-zoom]').forEach((b) => {
        b.onclick = () => {
          lbZoom = Number(b.dataset.slbZoom);
          drawLb().catch(() => {});
        };
      });
      document.addEventListener('keydown', onKey);
    }

    async function drawCarousel() {
      if (token !== activeMountToken || !pdfDoc) return;
      viewport.innerHTML = `
        <div id="slideCanvasWrap" class="slide-canvas-wrap" title="Chạm để phóng to hoặc vuốt trái/phải">
          <canvas id="slideMainCanvas" class="slide-canvas"></canvas>
        </div>
        <div class="slide-nav-bar">
          <button id="slidePrevBtn" class="btn" type="button" ${currentPage <= 1 ? 'disabled' : ''}>← Trước</button>
          <div class="slide-counter">Slide <strong>${currentPage}</strong> / ${totalPages}</div>
          <div style="display:flex;gap:6px">
            <button id="slideZoomBtn" class="btn" type="button" title="Phóng to toàn màn hình">🔍 Phóng to</button>
            <button id="slideNextBtn" class="btn btn-primary" type="button" ${currentPage >= totalPages ? 'disabled' : ''}>Sau →</button>
          </div>
        </div>
        <div class="slide-page-pills" id="slidePagePills">
          ${Array.from({ length: totalPages }, (_, i) => {
            const p = i + 1;
            return `<button type="button" class="pill-btn ${p === currentPage ? 'active' : ''}" data-spage="${p}">${p}</button>`;
          }).join('')}
        </div>
      `;

      const wrap = viewport.querySelector('#slideCanvasWrap');
      const canvas = viewport.querySelector('#slideMainCanvas');
      const boxW = Math.max(280, wrap.clientWidth - 4);
      await renderPageToCanvas(currentPage, canvas, boxW, 1, 2.5);
      if (token !== activeMountToken) return;

      viewport.querySelector('#slidePrevBtn').addEventListener('click', () => {
        if (currentPage > 1) { currentPage--; drawCarousel().catch(() => {}); }
      });
      viewport.querySelector('#slideNextBtn').addEventListener('click', () => {
        if (currentPage < totalPages) { currentPage++; drawCarousel().catch(() => {}); }
      });
      viewport.querySelector('#slideZoomBtn').addEventListener('click', () => openLightbox(currentPage));
      canvas.addEventListener('click', () => openLightbox(currentPage));

      viewport.querySelectorAll('[data-spage]').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentPage = Number(btn.dataset.spage);
          drawCarousel().catch(() => {});
        });
      });

      // Touch swipe left/right on slide canvas
      let sx = 0;
      wrap.addEventListener('touchstart', (e) => { sx = e.changedTouches[0].screenX; }, { passive: true });
      wrap.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].screenX - sx;
        if (Math.abs(dx) > 50) {
          if (dx < 0 && currentPage < totalPages) {
            currentPage++;
            drawCarousel().catch(() => {});
          } else if (dx > 0 && currentPage > 1) {
            currentPage--;
            drawCarousel().catch(() => {});
          }
        }
      }, { passive: true });
    }

    async function drawAllPages() {
      if (token !== activeMountToken || !pdfDoc) return;
      viewport.innerHTML = `<div id="slideStack" class="slide-stack"></div>`;
      const stack = viewport.querySelector('#slideStack');
      const boxW = Math.max(280, stack.clientWidth - 4);

      for (let p = 1; p <= totalPages; p++) {
        if (token !== activeMountToken) return;
        const item = document.createElement('div');
        item.className = 'slide-stack-item';
        item.innerHTML = `<div class="slide-stack-label">Slide ${p} / ${totalPages}</div>`;
        const c = document.createElement('canvas');
        c.className = 'slide-canvas';
        c.addEventListener('click', () => openLightbox(p));
        item.appendChild(c);
        stack.appendChild(item);
        await renderPageToCanvas(p, c, boxW, 1, 1.5);
      }
    }

    modeBtn.addEventListener('click', () => {
      if (!pdfDoc) return;
      viewMode = viewMode === 'carousel' ? 'all' : 'carousel';
      modeBtn.textContent = viewMode === 'all' ? '🎞️ Lướt từng slide' : `📜 Xem tất cả (${totalPages})`;
      modeBtn.classList.toggle('active', viewMode === 'all');
      if (viewMode === 'all') drawAllPages().catch(() => {});
      else drawCarousel().catch(() => {});
    });

    window.pdfjsLib.getDocument(pdfUrl).promise
      .then((doc) => {
        if (token !== activeMountToken) return;
        pdfDoc = doc;
        totalPages = doc.numPages;
        metaEl.textContent = `${pdfLabel} · ${totalPages} trang`;
        modeBtn.disabled = false;
        modeBtn.textContent = `📜 Xem tất cả (${totalPages})`;
        return drawCarousel();
      })
      .catch(() => {
        renderFallback('Không thể tải bằng PDF.js, dùng trình xem dự phòng');
      });
  };
})();
