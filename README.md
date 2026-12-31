# okiverse-games
OkiVerse BL Games &amp; Quizzes

## Navigation for every new game

Keep both links above the changing game content, visible on the start screen, during play and on results. Open a new tab when embedded and use the same tab when standalone. Check both links in the published Google Sites embed. Copy this into the game page inside the main container.

```html
<style>.oki-nav{display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;margin:0 0 16px}.oki-nav a{display:inline-flex;align-items:center;min-height:44px;padding:8px 14px;border:1px solid #68646c;border-radius:22px;color:#85edf4;text-decoration:none;font:600 14px system-ui}.oki-nav a:hover,.oki-nav a:focus-visible{background:#28363a;border-color:currentColor}.oki-nav a:focus-visible{outline:2px solid currentColor;outline-offset:2px}</style>
<nav aria-label="OkiVerse" class="oki-nav"><a target="_top" href="https://sites.google.com/view/okianas-oddities/quizzes-games?authuser=0">← Quizzes &amp; Games</a><a target="_top" href="https://sites.google.com/view/okianas-oddities/home_1?authuser=0">Home</a></nav>
<script>
if (window.self !== window.top) {
  document.querySelectorAll('.oki-nav a').forEach(link => {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', link.textContent + ' (opens in a new tab)');
    link.textContent += ' ↗';
  });
}
</script>
```
