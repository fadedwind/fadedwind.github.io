// Simple client-side HTML include
// Usage: <div data-include="/basepage/partials/header.html"></div>
document.addEventListener('DOMContentLoaded', function() {
  const includes = document.querySelectorAll('[data-include]');
  includes.forEach(el => {
    const url = el.getAttribute('data-include');
    if (!url) return;
    fetch(url).then(response => {
      if (!response.ok) throw new Error('Include fetch failed: ' + response.status);
      return response.text();
    }).then(html => {
      el.innerHTML = html;
      // 插入后立即应用语言并绑定按钮，避免依赖事件时序导致新页面语言/按钮丢失
      if (typeof window.applySiteLang === 'function') window.applySiteLang();
      document.dispatchEvent(new CustomEvent('include-loaded', { detail: { target: el } }));
    }).catch(err => {
      console.error(err);
    });
  });
});
