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
    }).catch(err => {
      console.error(err);
    });
  });
});
