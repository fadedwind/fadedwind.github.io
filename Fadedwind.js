// 侧边栏中英文切换：切换后更新所有带 data-i18n 的标签，并持久化到 localStorage
(function () {
  const STORAGE_KEY = 'site-lang';

  const translations = {
    en: {
      'nav.home': 'Home',
      'nav.aboutme': 'About me',
      'nav.myblogs': 'My blogs',
      'nav.dailylife': 'Daily Life',
      'nav.myhobbies': 'My hobbies',
      'nav.anime': 'Animation',
      'nav.games': 'Games',
      'nav.favoritemusic': 'FavoriteMusic!',
      'nav.lego': 'Lego',
      'nav.draw': 'Draw',
      'nav.books': 'Books',
      'nav.astrology': 'Astrology',
      'nav.writing': 'Writing',
      'nav.mystudy': 'My study',
      'nav.projects': 'Projects',
      'nav.gamedesign': 'Game Design',
      'nav.gamedev': 'Game Dev',
      'nav.computerbasics': 'Computer Basics',
      'nav.web': 'Web',
      'nav.datastruc': 'Datastruc',
      'nav.computerorg': 'Computerorg',
      'nav.database': 'Database',
      'nav.math': 'Math',
      'nav.others': 'Others'
    },
    zh: {
      'nav.home': '首页',
      'nav.aboutme': '关于我',
      'nav.myblogs': '我的博客',
      'nav.dailylife': '休闲日常',
      'nav.myhobbies': '我的爱好',
      'nav.anime': '动画',
      'nav.games': '游戏',
      'nav.favoritemusic': '喜欢的音乐',
      'nav.lego': '乐高',
      'nav.draw': '绘画',
      'nav.books': '书籍',
      'nav.astrology': '命理学',
      'nav.writing': '写作',
      'nav.mystudy': '我的学习',
      'nav.projects': '项目',
      'nav.gamedesign': '游戏设计',
      'nav.gamedev': '游戏开发',
      'nav.computerbasics': '计算机基础课',
      'nav.web': 'Web',
      'nav.datastruc': '数据结构',
      'nav.computerorg': '计算机组成',
      'nav.database': '数据库',
      'nav.math': '数学',
      'nav.others': '其他'
    }
  };

  function getStoredLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      return (stored === 'zh' || stored === 'en') ? stored : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function setStoredLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function applyLang(lang) {
    var nodes = document.querySelectorAll('[data-i18n]');
    var t = translations[lang];
    if (!t) return;
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });
    var btn = document.getElementById('lang-toggle');
    if (btn) btn.textContent = lang === 'en' ? '中文' : 'English';
  }

  var langBtnBound = false;

  function initLang() {
    var lang = getStoredLang();
    applyLang(lang);
    var btn = document.getElementById('lang-toggle');
    if (btn && !langBtnBound) {
      langBtnBound = true;
      btn.addEventListener('click', function () {
        var next = getStoredLang() === 'en' ? 'zh' : 'en';
        setStoredLang(next);
        applyLang(next);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initLang);
  document.addEventListener('include-loaded', initLang);

  // 供 include-html 在插入 HTML 后同步调用，确保新页面加载后语言和按钮一定生效
  window.applySiteLang = initLang;
})();

// ===================================
// 打字机效果
// ===================================
(function() {
  const typingElement = document.querySelector('.typing-text');
  if (!typingElement) return;

  const cursor = typingElement.querySelector('.cursor');
  if (!cursor) return;

  const phrases = [
    'Hi! Welcome to my webpage!',
    'Hello! 欢迎来到我的主页！'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    const displayedText = currentPhrase.substring(0, charIndex);

    // Remove the cursor before updating
    cursor.remove();

    // Update the text content
    typingElement.textContent = displayedText;

    // Re-add the cursor
    typingElement.appendChild(cursor);

    if (isDeleting) {
      charIndex--;
      typeSpeed = 50;
    } else {
      charIndex++;
      typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typeSpeed = 2000; // Pause at the end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 500; // Pause before typing new phrase
    }

    setTimeout(type, typeSpeed);
  }

  // Start typing after a delay
  setTimeout(type, 500);
})();

// ===================================
// 粒子背景效果
// ===================================
(function() {
  const particleContainer = document.getElementById('particles');
  if (!particleContainer) return;

  const particleCount = 50;

  function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // Random properties
    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;

    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = left + '%';
    particle.style.animationDuration = duration + 's';
    particle.style.animationDelay = delay + 's';

    // Random colors from accent and gold
    const colors = ['var(--accent)', 'var(--gold)', '#ffd89b'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];

    particleContainer.appendChild(particle);
  }

  // Create particles
  for (let i = 0; i < particleCount; i++) {
    createParticle();
  }
})();

// ===================================
// 滚动触发动画
// ===================================
(function() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all cards and list items
  document.querySelectorAll('.card, .hobby-card, [data-page="blog"] ul li').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
})();

