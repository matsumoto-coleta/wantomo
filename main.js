// お問い合わせ（.line-link）のリンク先を config.js の lineUrl に設定する。
// 未設定・不正なURLの場合は「準備中」ダイアログを表示する。
(() => {
  const ALLOWED_HOSTS = ['lin.ee', 'line.me', 'www.line.me', 'liff.line.me'];
  const url = window.WANTOMO_CONFIG?.lineUrl?.trim();
  let destination = null;

  if (url) {
    try {
      const u = new URL(url);
      if (u.protocol === 'https:' && ALLOWED_HOSTS.includes(u.hostname)) {
        destination = u.href;
      }
    } catch (_) {
      // 不正なURLは無視して準備中扱いにする
    }
  }

  document.querySelectorAll('.line-link').forEach(link => {
    if (destination) {
      link.href = destination;
      return;
    }
    link.addEventListener('click', e => {
      e.preventDefault();
      const dialog = document.getElementById('contact');
      if (dialog?.showModal) {
        dialog.showModal();
      } else {
        alert('LINE公式アカウントは準備中です。');
      }
    });
  });
})();
