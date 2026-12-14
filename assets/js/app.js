/* ==========================================================================
   QUÀ TẶNG THÂN THƯƠNG — ANH TUẤN
   Điều hướng 6 Trang Lộc 4D, Nhạc nền "Thời thanh niên sôi nổi" (Tiếng Nga),
   Lightbox Kỷ niệm & Trợ năng đa thiết bị
   ========================================================================== */

(function () {
  'use strict';

  const TOTAL_PAGES = 6;
  const PAGE_TITLES = {
    1: 'Chào Đón & Chân Dung Tỏa Sáng',
    2: 'Dấu Ấn & Hành Trình Trưởng Thành',
    3: 'Nhiệt Huyết & Nguồn Năng Lượng Sống',
    4: 'Những Khoảnh Khắc Đáng Nhớ',
    5: 'Lời Chúc Tri Ân Thân Gửi Anh Tuấn',
    6: 'Kết Nối Facebook & Lời Hẹn Đồng Hành'
  };

  let currentPage = 1;
  let currentScale = 1;
  let isMusicPlaying = false;
  let lightboxIndex = 0;

  // DOM References
  const overlay = document.getElementById('welcomeOverlay');
  const btnOpenGift = document.getElementById('btnOpenGift');
  const audioEl = document.getElementById('bgMusic');
  const btnMusicToggle = document.getElementById('btnMusicToggle');
  const musicLabel = document.getElementById('musicLabel');
  const btnFontDown = document.getElementById('btnFontDown');
  const btnFontUp = document.getElementById('btnFontUp');
  const btnBrandHome = document.getElementById('btnBrandHome');

  const pages = Array.from(document.querySelectorAll('.loc-page'));
  const stepBtns = Array.from(document.querySelectorAll('.step-btn'));
  const btnPrev = document.getElementById('btnPrevPage');
  const btnNext = document.getElementById('btnNextPage');
  const pageIndicator = document.getElementById('pageIndicator');
  const progressFill = document.getElementById('progressFill');
  const bookStage = document.getElementById('bookStage');

  // Lightbox References
  const momentCards = Array.from(document.querySelectorAll('.moment-card'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbClose = document.getElementById('lbClose');

  // Toast & Copy Buttons
  const toastEl = document.getElementById('toast');
  const copyBtns = Array.from(document.querySelectorAll('[data-copy-phone]'));
  const jumpPageBtns = Array.from(document.querySelectorAll('[data-go-page]'));

  /* ------------------------------------------------------------------------
     1. HỆ THỐNG NHẠC NỀN — "THỜI THANH NIÊN SÔI NỔI" (TIẾNG NGA)
     ------------------------------------------------------------------------ */
  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    if (!btnMusicToggle) return;
    btnMusicToggle.classList.toggle('music-playing', playing);
    btnMusicToggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
    if (musicLabel) {
      musicLabel.textContent = playing ? 'Đang phát' : 'Bật nhạc';
    }
  }

  function fadeInVolume(target = 0.78, durationMs = 1400) {
    if (!audioEl) return;
    audioEl.volume = 0.12;
    const steps = 20;
    const interval = durationMs / steps;
    const delta = (target - 0.12) / steps;
    let count = 0;
    const timer = setInterval(() => {
      count += 1;
      if (!audioEl || audioEl.paused || count >= steps) {
        if (audioEl && !audioEl.paused) audioEl.volume = target;
        clearInterval(timer);
        return;
      }
      audioEl.volume = Math.min(target, audioEl.volume + delta);
    }, interval);
  }

  function playMusic() {
    if (!audioEl) return;
    audioEl.loop = true;
    const promise = audioEl.play();
    if (promise !== undefined) {
      promise
        .then(() => {
          fadeInVolume(0.78, 1300);
          updateMusicUI(true);
        })
        .catch(() => {
          updateMusicUI(false);
        });
    } else {
      updateMusicUI(true);
    }
  }

  function pauseMusic() {
    if (!audioEl) return;
    audioEl.pause();
    updateMusicUI(false);
  }

  function toggleMusic() {
    if (!audioEl) return;
    if (audioEl.paused) {
      playMusic();
    } else {
      pauseMusic();
    }
  }

  if (btnOpenGift) {
    btnOpenGift.addEventListener('click', () => {
      if (overlay) {
        overlay.classList.add('is-hidden');
        overlay.setAttribute('aria-hidden', 'true');
      }
      playMusic();
      goToPage(1, false);
    });
  }

  if (btnMusicToggle) {
    btnMusicToggle.addEventListener('click', toggleMusic);
  }

  /* ------------------------------------------------------------------------
     2. ĐIỀU HƯỚNG 6 TRANG LỘC (4D TRANSITION + KEYBOARD + TOUCH SWIPE)
     ------------------------------------------------------------------------ */
  function goToPage(pageNum, shouldScroll = true) {
    const target = Math.max(1, Math.min(TOTAL_PAGES, Number(pageNum) || 1));
    currentPage = target;

    pages.forEach((sec) => {
      const idx = Number(sec.dataset.page);
      const active = idx === currentPage;
      sec.classList.toggle('is-active', active);
      sec.setAttribute('aria-hidden', active ? 'false' : 'true');
    });

    stepBtns.forEach((btn) => {
      const idx = Number(btn.dataset.step);
      const active = idx === currentPage;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });

    if (progressFill) {
      progressFill.style.width = `${(currentPage / TOTAL_PAGES) * 100}%`;
    }

    if (pageIndicator) {
      pageIndicator.innerHTML = `Trang <span>${currentPage} / ${TOTAL_PAGES}</span> — ${PAGE_TITLES[currentPage]}`;
    }

    if (btnPrev) btnPrev.disabled = currentPage <= 1;
    if (btnNext) btnNext.disabled = currentPage >= TOTAL_PAGES;

    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => goToPage(btn.dataset.step));
  });

  jumpPageBtns.forEach((btn) => {
    btn.addEventListener('click', () => goToPage(btn.dataset.goPage));
  });

  if (btnBrandHome) {
    btnBrandHome.addEventListener('click', () => goToPage(1));
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => goToPage(currentPage - 1));
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => goToPage(currentPage + 1));
  }

  // Điều hướng bằng bàn phím (Mũi tên Trái / Phải & ESC)
  document.addEventListener('keydown', (e) => {
    if (overlay && !overlay.classList.contains('is-hidden')) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btnOpenGift && btnOpenGift.click();
      }
      return;
    }

    if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
      if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
      return;
    }

    if (e.key === 'ArrowRight') goToPage(currentPage + 1);
    if (e.key === 'ArrowLeft') goToPage(currentPage - 1);
  });

  // Vuốt cảm ứng mượt mà trên điện thoại
  let touchStartX = 0;
  let touchStartY = 0;
  if (bookStage) {
    bookStage.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    bookStage.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        if (lightbox && lightbox.classList.contains('is-open')) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0 && currentPage < TOTAL_PAGES) goToPage(currentPage + 1);
          if (dx > 0 && currentPage > 1) goToPage(currentPage - 1);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     3. TRỢ NĂNG TĂNG / GIẢM CỠ CHỮ (A- / A+)
     ------------------------------------------------------------------------ */
  function applyFontScale(scale) {
    currentScale = Math.max(0.88, Math.min(1.26, Number(scale) || 1));
    document.documentElement.style.setProperty('--font-scale', currentScale.toFixed(2));
    try {
      localStorage.setItem('qt_anh_tuan_font_scale', currentScale.toFixed(2));
    } catch (_) {}
  }

  try {
    const saved = localStorage.getItem('qt_anh_tuan_font_scale');
    if (saved) applyFontScale(parseFloat(saved));
  } catch (_) {}

  if (btnFontDown) {
    btnFontDown.addEventListener('click', () => {
      applyFontScale(currentScale - 0.08);
      showToast(`Cỡ chữ: ${Math.round(currentScale * 100)}%`);
    });
  }

  if (btnFontUp) {
    btnFontUp.addEventListener('click', () => {
      applyFontScale(currentScale + 0.08);
      showToast(`Cỡ chữ: ${Math.round(currentScale * 100)}%`);
    });
  }

  /* ------------------------------------------------------------------------
     4. HỘP XEM ẢNH LỚN LIGHTBOX (TRANG 4)
     ------------------------------------------------------------------------ */
  function showLightbox(index) {
    if (!momentCards.length || !lightbox) return;
    const total = momentCards.length;
    lightboxIndex = ((index % total) + total) % total;
    const card = momentCards[lightboxIndex];
    const imgEl = card.querySelector('img');
    const title = card.dataset.title || '';
    const desc = card.dataset.desc || '';

    if (lbImg && imgEl) {
      lbImg.src = imgEl.getAttribute('src');
      lbImg.alt = imgEl.getAttribute('alt') || title;
    }
    if (lbTitle) lbTitle.textContent = title;
    if (lbDesc) lbDesc.textContent = desc;

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  momentCards.forEach((card, idx) => {
    card.addEventListener('click', () => showLightbox(idx));
  });

  if (lbPrev) lbPrev.addEventListener('click', () => showLightbox(lightboxIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => showLightbox(lightboxIndex + 1));
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     5. SAO CHÉP SỐ ĐIỆN THOẠI & TOAST
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  function copyPhoneNumber(phone) {
    const cleanText = phone || '0902.65.2225';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(cleanText)
        .then(() => showToast(`Đã sao chép số điện thoại ${cleanText}`))
        .catch(() => fallbackCopy(cleanText));
    } else {
      fallbackCopy(cleanText);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`Đã sao chép số điện thoại ${text}`);
    } catch (_) {
      showToast(`Số điện thoại: ${text}`);
    }
    document.body.removeChild(ta);
  }

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', () => copyPhoneNumber(btn.dataset.copyPhone));
  });

  // Khởi tạo Trang 1
  goToPage(1, false);
})();
