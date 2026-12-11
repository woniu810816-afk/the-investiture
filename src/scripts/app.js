(() => {
  const STORAGE_KEY = 'investiture_lang';
  const VALID_LANGS = ['en', 'zhHant', 'zhHans'];
  const HTML_LANG_MAP = {
    en: 'en',
    zhHant: 'zh-Hant',
    zhHans: 'zh-Hans',
  };

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (queryLang === 'zh-Hant' || queryLang === 'zhHant') return 'zhHant';
    if (queryLang === 'zh-Hans' || queryLang === 'zhHans') return 'zhHans';
    if (queryLang === 'en') return 'en';

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && VALID_LANGS.includes(saved)) return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 'en';
  }

  function loadDictionary() {
    const el = document.getElementById('i18n-dict');
    if (!el) return null;
    try {
      return JSON.parse(el.textContent || '{}');
    } catch {
      return null;
    }
  }

  function applyLanguage(lang, dict, persist = true) {
    const safeLang = VALID_LANGS.includes(lang) ? lang : 'en';
    document.documentElement.lang = HTML_LANG_MAP[safeLang];
    document.documentElement.dataset.lang = safeLang;

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang-btn') === safeLang;
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    if (dict && dict.entries) {
      document.querySelectorAll('[data-i18n]').forEach((node) => {
        const key = node.getAttribute('data-i18n');
        const entry = key ? dict.entries[key] : null;
        if (entry && typeof entry[safeLang] === 'string') {
          node.textContent = entry[safeLang];
        }
      });

      if (dict.titleKey && dict.entries[dict.titleKey]?.[safeLang]) {
        document.title = dict.entries[dict.titleKey][safeLang];
      }
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, safeLang);
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  function setupYouTubeFacade() {
    const facade = document.querySelector('[data-yt-facade]');
    if (!facade) return;

    const videoId = facade.getAttribute('data-youtube-id');
    const title = facade.getAttribute('data-video-title') || 'YouTube video player';

    function mountIframe(startSeconds = 0) {
      const start = Math.max(0, Number.parseInt(String(startSeconds), 10) || 0);
      const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
        videoId
      )}?autoplay=1&rel=0&modestbranding=1${start > 0 ? `&start=${start}` : ''}`;

      facade.innerHTML = '';
      const iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = title;
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      facade.appendChild(iframe);
      facade.setAttribute('data-loaded', 'true');
    }

    const trigger = facade.querySelector('[data-yt-trigger]');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const params = new URLSearchParams(window.location.search);
        mountIframe(params.get('t') || 0);
      });
    }

    const chapterButtons = document.querySelectorAll('[data-clip-start]');
    chapterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const start = btn.getAttribute('data-clip-start') || '0';
        chapterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        mountIframe(start);
        facade.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    // If visitor arrived via Google Key Moments link (?t=SECONDS), highlight matching chapter
    const urlStart = Number.parseInt(
      new URLSearchParams(window.location.search).get('t') || '',
      10
    );
    if (!Number.isNaN(urlStart) && urlStart >= 0) {
      chapterButtons.forEach((btn) => {
        if (Number.parseInt(btn.getAttribute('data-clip-start') || '-1', 10) === urlStart) {
          btn.classList.add('is-active');
        }
      });
    }
  }

  function setupFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
      const targetId = group.getAttribute('data-filter-group');
      const grid = targetId ? document.getElementById(targetId) : null;
      if (!grid) return;

      const buttons = group.querySelectorAll('[data-filter-value]');
      const items = grid.querySelectorAll('[data-filter-item]');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-filter-value');
          buttons.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');

          items.forEach((item) => {
            const cat = item.getAttribute('data-filter-item');
            const show = val === 'all' || cat === val;
            item.hidden = !show;
          });
        });
      });
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const navGroup = document.getElementById('site-nav-group');
    if (!toggle || !navGroup) return;

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      navGroup.classList.toggle('is-open', !expanded);
    });
  }

  function setupYouTubeThumbFallbacks() {
    document.querySelectorAll('img[data-yt-fallback]').forEach((img) => {
      const fallback = img.getAttribute('data-yt-fallback');
      if (!fallback) return;

      const verify = () => {
        if (img.dataset.fallbackApplied === 'true') return;
        // YouTube returns a 120x90 grey image when maxresdefault.jpg does not exist
        if (img.naturalWidth > 0 && img.naturalWidth <= 120) {
          img.dataset.fallbackApplied = 'true';
          img.src = fallback;
        }
      };

      img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied === 'true') return;
        img.dataset.fallbackApplied = 'true';
        img.src = fallback;
      });
      img.addEventListener('load', verify);
      if (img.complete) verify();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const dict = loadDictionary();
    const initialLang = getInitialLang();
    if (initialLang !== 'en') {
      applyLanguage(initialLang, dict, false);
    }

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-btn') || 'en';
        applyLanguage(nextLang, dict, true);
      });
    });

    setupYouTubeThumbFallbacks();
    setupYouTubeFacade();
    setupFilters();
    setupMobileMenu();
  });
})();
