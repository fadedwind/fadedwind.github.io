(() => {
  const main = document.querySelector('main');
  if (!main) return;
  main.id = 'main-content';
  const scene = document.body.dataset.background;
  if (scene) document.body.style.setProperty('--scene', 'url("' + scene + '")');

  const translations = {
    home: 'Home', aboutme: 'About me', myblogs: 'My blogs',
    dailylife: 'Daily life', gamedesign: 'Game design', essays: 'Philosophy essays',
    mystudy: 'My study', projects: 'Projects', psychology: 'Psychology',
    philosophy: 'Philosophy', technology: 'Technology & development',
    myhobbies: 'My hobbies', anime: 'Animation', games: 'Game experiences',
    favoritemusic: 'Favorite music', draw: 'Drawing', astrology: 'Astrology',
    writing: 'Writing', others: 'Others'
  };

  function initLanguage(nav) {
    const labels = Array.from(nav.querySelectorAll('[data-i18n]'), node => ({
      node, zh: node.textContent, en: translations[node.dataset.i18n.slice(4)]
    }));
    const toggle = nav.querySelector('#lang-toggle');
    let english = false;
    try { english = localStorage.getItem('site-lang') === 'en'; } catch {}

    function render() {
      labels.forEach(({ node, zh, en }) => {
        node.textContent = english ? en : zh;
      });
      nav.lang = english ? 'en' : 'zh-CN';
      toggle.querySelector('span').textContent = english ? '中文' : 'English';
      nav.querySelectorAll('.nav-row button').forEach(button => {
        const name = button.previousElementSibling.textContent;
        button.setAttribute('aria-label', english ? 'Toggle ' + name : '展开或收起' + name);
      });
    }

    toggle.addEventListener('click', () => {
      english = !english;
      render();
      try { localStorage.setItem('site-lang', english ? 'en' : 'zh'); } catch {}
    });
    render();
  }

  function initNavigation(nav, toggle) {
    nav.id = 'site-navigation';
    const path = location.pathname === '/' ? '/index.html' : location.pathname;
    const page = document.documentElement.dataset.page;
    const sections = { home: 'home', about: 'aboutme', study: 'mystudy', hobbies: 'myhobbies', others: 'others' };
    const current = path.startsWith('/basepage/Mystudy/') || path === '/src/Myblogs/Gamedev.html'
      ? 'mystudy' : sections[page] || 'myblogs';
    const activeRow = nav.querySelector('[data-i18n="nav.' + current + '"]').closest('.nav-row');
    activeRow.classList.add('is-current');
    nav.querySelectorAll('.nav-list a').forEach(link => {
      if (link.pathname === path) link.setAttribute('aria-current', 'page');
    });

    const narrow = matchMedia('(max-width: 800px)');
    function setMenu(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    }
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    narrow.addEventListener('change', () => setMenu(false));
    document.addEventListener('click', event => {
      if (narrow.matches && !nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    nav.addEventListener('focusout', event => {
      if (event.relatedTarget && !nav.contains(event.relatedTarget) && event.relatedTarget !== toggle) setMenu(false);
    });
    nav.querySelectorAll('.nav-row button').forEach(button => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      button.addEventListener('click', () => {
        panel.hidden = !panel.hidden;
        button.setAttribute('aria-expanded', String(!panel.hidden));
      });
    });
    initLanguage(nav);
  }

  // Includes may arrive in any order.
  function onInclude() {
    const nav = document.querySelector('.navbar');
    const toggle = document.querySelector('.menu-toggle');
    if (nav && toggle) {
      document.removeEventListener('include-loaded', onInclude);
      initNavigation(nav, toggle);
    }
  }
  document.addEventListener('include-loaded', onInclude);

  const stars = document.querySelector('.stardust');
  if (stars) {
    for (let i = 0; i < 85; i++) {
      const star = document.createElement('i');
      const size = 1 + Math.random() * 2;
      star.style.width = star.style.height = size + 'px';
      star.style.top = Math.random() * 100 + '%';
      star.style.left = Math.random() * 100 + '%';
      star.style.animationDelay = -Math.random() * 8 + 's';
      stars.append(star);
    }
  }

  if (main.querySelector('article') || document.documentElement.dataset.page === 'blog-post') {
    const progress = document.createElement('div');
    progress.className = 'reading-progress';
    progress.setAttribute('aria-hidden', 'true');
    const topButton = document.createElement('button');
    topButton.className = 'back-to-top';
    topButton.textContent = '↑';
    topButton.setAttribute('aria-label', '返回顶部');
    topButton.addEventListener('click', () => {
      main.tabIndex = -1;
      main.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    });
    document.body.append(progress, topButton);
    function updateProgress() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
      progress.style.transform = 'scaleX(' + fraction + ')';
      topButton.hidden = scrollY < innerHeight * .7;
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    new ResizeObserver(updateProgress).observe(document.body);
    updateProgress();
  }
})();

