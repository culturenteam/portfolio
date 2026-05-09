(function () {
  if (localStorage.getItem('poli_auth') === 'true') return;

  var overlay = document.createElement('div');
  overlay.style.cssText = [
    'position:fixed',
    'inset:0',
    'background:#141414',
    'z-index:99999',
    'display:flex',
    'flex-direction:column',
    'align-items:center',
    'justify-content:center',
    'gap:12px',
    'font-family:Inter,sans-serif',
  ].join(';');

  var name = document.createElement('p');
  name.textContent = 'Poliksena Christova';
  name.style.cssText = 'margin:0 0 8px;color:#fff;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.4;';

  var input = document.createElement('input');
  input.type = 'password';
  input.placeholder = 'Password';
  input.autocomplete = 'current-password';
  input.style.cssText = [
    'padding:12px 16px',
    'font-size:16px',
    'font-family:Inter,sans-serif',
    'border:1px solid #333',
    'border-radius:0',
    'background:#1e1e1e',
    'color:#fff',
    'outline:none',
    'width:220px',
    'box-sizing:border-box',
    'transition:border-color 0.15s',
  ].join(';');

  var btn = document.createElement('button');
  btn.textContent = 'Enter';
  btn.style.cssText = [
    'width:220px',
    'padding:12px',
    'background:#fff',
    'color:#141414',
    'border:none',
    'cursor:pointer',
    'font-size:14px',
    'font-family:Inter,sans-serif',
    'font-weight:600',
    'letter-spacing:0.04em',
    'transition:opacity 0.15s',
  ].join(';');

  var err = document.createElement('p');
  err.textContent = 'Wrong password';
  err.style.cssText = 'margin:0;color:#e05252;font-size:13px;opacity:0;transition:opacity 0.2s;';

  function check() {
    if (input.value === 'poli') {
      localStorage.setItem('poli_auth', 'true');
      overlay.style.transition = 'opacity 0.3s';
      overlay.style.opacity = '0';
      setTimeout(function () { overlay.remove(); }, 300);
    } else {
      err.style.opacity = '1';
      input.value = '';
      input.style.borderColor = '#e05252';
      setTimeout(function () {
        err.style.opacity = '0';
        input.style.borderColor = '#333';
      }, 2000);
    }
  }

  btn.addEventListener('mouseover', function () { btn.style.opacity = '0.85'; });
  btn.addEventListener('mouseout',  function () { btn.style.opacity = '1'; });
  btn.addEventListener('click', check);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
  input.addEventListener('focus', function () { input.style.borderColor = '#666'; });
  input.addEventListener('blur',  function () { input.style.borderColor = '#333'; });

  overlay.appendChild(name);
  overlay.appendChild(input);
  overlay.appendChild(btn);
  overlay.appendChild(err);

  // Insert before body content renders visually
  if (document.body) {
    document.body.prepend(overlay);
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      document.body.prepend(overlay);
    });
  }

  // Focus input after DOM is ready
  setTimeout(function () { input.focus(); }, 50);
})();
