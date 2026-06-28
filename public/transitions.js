// ============================================================
// transitions.js — Smooth page fade transitions
// Include in every page: <script src="transitions.js"></script>
// ============================================================

(function () {

  // ── Inject fade styles once ───────────────────────────────
  const style = document.createElement('style');
  style.textContent = `
    body {
      animation: pageFadeIn 0.25s ease forwards;
    }
    @keyframes pageFadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    body.page-exit {
      animation: pageFadeOut 0.2s ease forwards;
    }
    @keyframes pageFadeOut {
      from { opacity: 1; transform: translateY(0); }
      to   { opacity: 0; transform: translateY(-8px); }
    }
  `;
  document.head.appendChild(style);

  // ── Intercept all internal link clicks ───────────────────
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href) return;

    // Skip external links, anchors, mailto, tel
    if (
      href.startsWith('http') ||
      href.startsWith('#')    ||
      href.startsWith('mailto') ||
      href.startsWith('tel')  ||
      link.target === '_blank'
    ) return;

    e.preventDefault();

    // Fade out then navigate
    document.body.classList.add('page-exit');
    setTimeout(() => {
      window.location.href = href;
    }, 200);
  });

  // ── Also handle onclick window.location.href ─────────────
  // Wrap programmatic navigation used in playground cards
  const _origAssign = Object.getOwnPropertyDescriptor(window.location, 'href');
  // We patch onclick buttons that use window.location.href = '...'
  // by listening for beforeunload instead — nothing needed,
  // fade-in on the next page handles it automatically.

})();