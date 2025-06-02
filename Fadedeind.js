// ...existing code...
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('lang-toggle');
    let currentLang = 'en';

    btn.addEventListener('click', function() {
        currentLang = currentLang === 'en' ? 'zh' : 'en';
        document.querySelectorAll('.lang').forEach(el => {
            el.style.display = (el.dataset.lang === currentLang) ? '' : 'none';
        });
        btn.textContent = currentLang === 'en' ? '中文' : 'English';
    });
});
// ...existing code...