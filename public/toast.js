// ============================================================
// toast.js — Global Toast Notification System
// Include in every page: <script src="toast.js"></script>
// Usage: Toast.success('Saved!') | Toast.error('Failed') | Toast.info('...') | Toast.warning('...')
// ============================================================

const Toast = (() => {
  // Create container once
  let container = null;

  function getContainer() {
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = `
        position: fixed;
        bottom: 28px;
        right: 28px;
        display: flex;
        flex-direction: column-reverse;
        gap: 10px;
        z-index: 9999;
        pointer-events: none;
      `;
      document.body.appendChild(container);
    }
    return container;
  }

  const icons = {
    success: 'fa-check-circle',
    error:   'fa-exclamation-circle',
    warning: 'fa-exclamation-triangle',
    info:    'fa-info-circle',
  };

  const colors = {
    success: { bg: 'rgba(16,185,129,0.12)',  border: 'rgba(16,185,129,0.3)',  text: '#10b981' },
    error:   { bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.3)',   text: '#ef4444' },
    warning: { bg: 'rgba(245,158,11,0.12)',  border: 'rgba(245,158,11,0.3)',  text: '#f59e0b' },
    info:    { bg: 'rgba(125,211,252,0.12)', border: 'rgba(125,211,252,0.3)', text: '#7dd3fc' },
  };

  function show(message, type = 'info', duration = 3000) {
    const c      = colors[type] || colors.info;
    const icon   = icons[type]  || icons.info;
    const wrap   = getContainer();

    const toast  = document.createElement('div');
    toast.style.cssText = `
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 13px 18px;
      background: #141f35;
      border: 1px solid ${c.border};
      border-left: 4px solid ${c.text};
      border-radius: 10px;
      font-family: 'Inter', system-ui, sans-serif;
      font-size: 14px;
      font-weight: 500;
      color: #e2e8f0;
      box-shadow: 0 8px 28px rgba(0,0,0,0.35);
      pointer-events: all;
      min-width: 260px;
      max-width: 360px;
      opacity: 0;
      transform: translateX(40px);
      transition: opacity 0.28s ease, transform 0.28s ease;
      cursor: pointer;
    `;

    toast.innerHTML = `
      <i class="fas ${icon}" style="color:${c.text};font-size:16px;flex-shrink:0"></i>
      <span style="flex:1">${message}</span>
      <i class="fas fa-times" style="color:#64748b;font-size:12px;flex-shrink:0"></i>
    `;

    // click to dismiss
    toast.addEventListener('click', () => dismiss(toast));

    wrap.appendChild(toast);

    // animate in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
      });
    });

    // auto dismiss
    const timer = setTimeout(() => dismiss(toast), duration);
    toast._timer = timer;

    return toast;
  }

  function dismiss(toast) {
    clearTimeout(toast._timer);
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    setTimeout(() => toast.remove(), 300);
  }

  return {
    success: (msg, duration) => show(msg, 'success', duration),
    error:   (msg, duration) => show(msg, 'error',   duration),
    warning: (msg, duration) => show(msg, 'warning', duration),
    info:    (msg, duration) => show(msg, 'info',    duration),
  };
})();