(() => {
  const url = window.WANTOMO_CONFIG?.lineUrl?.trim();
  let destination = null;
  if (url) {
    try { const u = new URL(url); if (u.protocol === 'https:' && ['lin.ee','line.me','www.line.me','liff.line.me'].includes(u.hostname)) destination = u.href; } catch (_) {}
  }
  document.querySelectorAll('.line-link').forEach(link => {
    if (destination) { link.href = destination; return; }
    link.addEventListener('click', e => { e.preventDefault(); const dialog = document.getElementById('contact'); if (dialog?.showModal) dialog.showModal(); else alert('LINE公式アカウントは準備中です。'); });
  });
})();
