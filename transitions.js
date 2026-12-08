/* ==========================================================================
   CINEMATIC PAGE TRANSITION VEIL (Tarmaz-inspired) & KINETIC TEXT REVEAL
   - Synchronizes veil title via sessionStorage so text NEVER jumps across pages
   - Continuous single-direction sweep: enters smoothly from bottom -> exits upward
   - Staggered clip-mask typography reveal on scroll
   ========================================================================== */

(function () {
  const PAGE_TITLES = {
    'index.html': 'Không gian Kịch Lưu Quang Vũ',
    'doi-chieu.html': 'Từ Văn bản đến Sân khấu',
    'trien-lam.html': 'Triển lãm Tiếp nhận số',
    'tu-lieu.html': 'Chuyên đề & Thư viện Tư liệu'
  };

  function getCurrentPageTitle() {
    const stored = sessionStorage.getItem('lqv_veil_title');
    if (stored) {
      sessionStorage.removeItem('lqv_veil_title');
      return stored;
    }
    const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    return PAGE_TITLES[file] || 'Không gian Kịch Lưu Quang Vũ';
  }

  // 1. Inject Transition Veil with the EXACT locked title from the clicked link
  let veil = document.getElementById('page-transition-veil');
  if (!veil) {
    veil = document.createElement('div');
    veil.id = 'page-transition-veil';
    veil.className = 'transition-veil is-entering';
    veil.innerHTML = `
      <div class="veil-inner">
        <span class="veil-kicker"></span>
        <div class="veil-line"></div>
      </div>
    `;
    veil.querySelector('.veil-kicker').textContent = getCurrentPageTitle();
    document.body.prepend(veil);
  }

  function liftVeil() {
    requestAnimationFrame(() => {
      veil.classList.remove('is-entering');
      veil.classList.add('is-hidden');
      document.body.classList.add('page-ready');
    });
  }

  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    setTimeout(liftVeil, 110);
  } else {
    document.addEventListener('DOMContentLoaded', () => setTimeout(liftVeil, 110));
  }

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      veil.classList.remove('is-leaving', 'is-entering', 'is-prep');
      veil.classList.add('is-hidden');
      document.body.classList.add('page-ready');
    }
  });

  // 2. Intercept internal .html links for continuous bottom -> center -> top sweep
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return;

    const rawHref = link.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('http') || rawHref.startsWith('mailto:')) return;

    e.preventDefault();

    const targetFile = rawHref.split('?')[0].split('#')[0].split('/').pop().toLowerCase();
    const destTitle =
      link.dataset.transitionTitle ||
      PAGE_TITLES[targetFile] ||
      link.textContent.trim().replace(/[→↓↑]/g, '').trim() ||
      'Không gian Kịch Lưu Quang Vũ';

    sessionStorage.setItem('lqv_veil_title', destTitle);

    const labelEl = veil.querySelector('.veil-kicker');
    if (labelEl) labelEl.textContent = destTitle;

    // Position instantly at bottom (no transition), then sweep cleanly upward to cover screen
    veil.classList.remove('is-hidden', 'is-entering', 'is-leaving');
    veil.classList.add('is-prep');
    void veil.offsetWidth; // Force reflow so start position locks at 102%
    veil.classList.remove('is-prep');
    veil.classList.add('is-leaving');

    setTimeout(() => {
      window.location.href = rawHref;
    }, 560);
  });

  // 3. Kinetic Editorial Text Mask Reveal on Scroll
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
            entry.target.classList.remove('is-revealed');
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }
})();
