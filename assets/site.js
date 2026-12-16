{
  // Previous/Next buttons and arrow keys for each screenshot gallery.
  for (const nav of document.querySelectorAll('.gal-nav')) {
    const gal = document.getElementById(nav.dataset.for);
    const step = dir => {
      const figs = [...gal.children];
      const x = gal.scrollLeft;
      const i = figs.findIndex(f => f.offsetLeft - gal.offsetLeft >= x - 4);
      const next = figs[Math.max(0, Math.min(figs.length - 1, (i < 0 ? 0 : i) + dir))];
      gal.scrollTo({ left: next.offsetLeft - gal.offsetLeft });
    };
    nav.querySelector('[data-dir="-1"]').addEventListener('click', () => step(-1));
    nav.querySelector('[data-dir="1"]').addEventListener('click', () => step(1));
    gal.tabIndex = 0;
    gal.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });
  }
}
