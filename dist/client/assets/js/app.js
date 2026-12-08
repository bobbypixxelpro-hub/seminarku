document.addEventListener('DOMContentLoaded', () => {
  const toastEl = document.getElementById('skToast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // Mobile navbar drawer
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navMenuEl = document.getElementById('navmenu');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = document.body.classList.toggle('mobile-nav-active');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  if (navMenuEl) {
    navMenuEl.addEventListener('click', (e) => {
      if (e.target === navMenuEl && document.body.classList.contains('mobile-nav-active')) {
        document.body.classList.remove('mobile-nav-active');
        mobileToggle?.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.querySelectorAll('.navmenu .dropdown > a').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth < 1200) {
        e.preventDefault();
        link.parentElement.classList.toggle('dropdown-open');
      }
    });
  });

  document.querySelectorAll('.navmenu a').forEach((link) => {
    if (!link.parentElement.classList.contains('dropdown')) {
      link.addEventListener('click', () => {
        document.body.classList.remove('mobile-nav-active');
      });
    }
  });

  // Sticky header & scroll-to-top
  const headerEl = document.getElementById('header');
  const scrollTopBtn = document.getElementById('skScrollTop');
  const handleScroll = () => {
    const y = window.scrollY || 0;
    if (headerEl) headerEl.classList.toggle('is-scrolled', y > 24);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', y > 320);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Admin sidebar toggle
  const adminToggle = document.getElementById('adminSidebarToggle');
  const adminSidebar = document.getElementById('adminSidebar');
  if (adminToggle && adminSidebar) {
    adminToggle.addEventListener('click', () => adminSidebar.classList.toggle('open'));
  }

  // Dismissible flash alerts
  document.querySelectorAll('.sk-alert-close').forEach((btn) => {
    btn.addEventListener('click', () => btn.closest('.sk-alert')?.remove());
  });

  // Animated stat counters
  document.querySelectorAll('[data-count-to]').forEach((el) => {
    const target = Number(el.getAttribute('data-count-to') || 0);
    const suffix = el.getAttribute('data-suffix') || '';
    if (!Number.isFinite(target) || target <= 0) return;
    const duration = 700;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased).toLocaleString('id-ID')}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Portfolio category filter tabs
  const portfolioPills = document.querySelectorAll('[data-portfolio-filter]');
  const portfolioCards = document.querySelectorAll('[data-portfolio-card]');
  if (portfolioPills.length > 0 && portfolioCards.length > 0) {
    portfolioPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const selected = pill.getAttribute('data-portfolio-filter') || 'all';
        portfolioPills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');

        portfolioCards.forEach((card) => {
          const cat = card.getAttribute('data-portfolio-cat') || '';
          const match = selected === 'all' || cat === selected;
          card.classList.toggle('d-none', !match);
          if (match) card.classList.add('is-visible');
        });
      });
    });
  }

  // FAQ Tabs & Accordions
  document.querySelectorAll('[data-faq-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      const targetId = tabBtn.getAttribute('data-faq-tab');
      document.querySelectorAll('[data-faq-tab]').forEach((b) => b.classList.remove('active'));
      tabBtn.classList.add('active');
      document.querySelectorAll('[data-faq-pane]').forEach((pane) => {
        pane.classList.toggle('d-none', pane.getAttribute('data-faq-pane') !== targetId);
      });
    });
  });

  document.querySelectorAll('.sk-faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.sk-faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Testimonial carousel controls
  const testiSlides = document.querySelectorAll('[data-testi-slide]');
  const prevTesti = document.getElementById('prevTestiBtn');
  const nextTesti = document.getElementById('nextTestiBtn');
  if (testiSlides.length > 0 && prevTesti && nextTesti) {
    let idx = 0;
    const renderTesti = () => {
      testiSlides.forEach((slide, i) => {
        slide.classList.toggle('d-none', i !== idx);
      });
    };
    prevTesti.addEventListener('click', () => {
      idx = (idx - 1 + testiSlides.length) % testiSlides.length;
      renderTesti();
    });
    nextTesti.addEventListener('click', () => {
      idx = (idx + 1) % testiSlides.length;
      renderTesti();
    });
  }

  // Bookmarks (localStorage)
  const BOOKMARK_KEY = 'seminarku_saved';
  const loadBookmarks = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };
  const saveBookmarks = (list) => {
    try {
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
  };

  const syncBookmarksUi = () => {
    const saved = loadBookmarks();
    const badge = document.getElementById('savedCountBadge');
    if (badge) badge.textContent = String(saved.length);
    document.querySelectorAll('[data-bookmark-slug]').forEach((btn) => {
      const slug = btn.getAttribute('data-bookmark-slug') || '';
      const active = saved.includes(slug);
      btn.classList.toggle('is-saved', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  document.querySelectorAll('[data-bookmark-slug]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.getAttribute('data-bookmark-slug') || '';
      const title = btn.getAttribute('data-bookmark-title') || 'Item';
      let saved = loadBookmarks();
      if (saved.includes(slug)) {
        saved = saved.filter((x) => x !== slug);
        showToast(`"${title}" dihapus dari daftar simpanan.`);
      } else {
        saved.push(slug);
        showToast(`"${title}" disimpan ke daftar pengadaan Anda.`);
      }
      saveBookmarks(saved);
      syncBookmarksUi();
    });
  });

  syncBookmarksUi();

  // Copy code or share link
  document.querySelectorAll('[data-copy-code]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.getAttribute('data-copy-code') || '';
      try {
        await navigator.clipboard.writeText(code);
        showToast(`Kode ${code} berhasil disalin!`);
      } catch {
        window.prompt('Salin kode:', code);
      }
    });
  });

  document.querySelectorAll('[data-share-url]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Tautan produk berhasil disalin!');
      } catch {
        window.prompt('Salin tautan:', window.location.href);
      }
    });
  });
});
