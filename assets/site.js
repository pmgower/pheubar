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

{
  // Versions and "What's new" come from each addon's GitHub Releases, so the site never goes stale.
  // A release is made by the same v* tag that publishes to CurseForge. If GitHub can't be reached,
  // the version stays hidden and "What's new" shows only its link to the full changelog.
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'];
  const day = iso => { const d = new Date(iso); return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
  const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const inline = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');

  // Only the release's own section ("## 0.8.0") counts: some notes repeat older versions below it.
  const notes = (body, version) => {
    const lines = (body || '').split(/\r?\n/);
    const start = lines.findIndex(l => l.trim() === `## ${version}`);
    if (start < 0) return [];
    const items = [];
    for (const l of lines.slice(start + 1)) {
      if (/^#/.test(l)) break;
      const m = l.match(/^\s*[-*] (.+)/);
      if (m) items.push(m[1].trim());
    }
    return items;
  };

  const cache = {};
  const releases = repo => cache[repo] ??= (async () => {
    const key = `releases:${repo}`;
    try {
      const hit = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (hit && Date.now() - hit.at < 3600e3) return hit.list;
    } catch { /* no storage: fetch instead */ }
    const res = await fetch(`https://api.github.com/repos/pmgower/${repo}/releases?per_page=6`,
      { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const list = (await res.json()).filter(r => !r.draft && !r.prerelease).map(r => {
      const version = r.tag_name.replace(/^v/, '');
      return { version, date: r.published_at, items: notes(r.body, version) };
    });
    try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), list })); } catch { /* fine */ }
    return list;
  })();

  for (const el of document.querySelectorAll('[data-release]')) {
    releases(el.dataset.release).then(([latest]) => {
      if (!latest) return;
      el.textContent = el.dataset.format === 'long'
        ? `Version ${latest.version}, released ${day(latest.date)}. ` : `Version ${latest.version}`;
      el.hidden = false;
    }).catch(() => {});
  }

  for (const el of document.querySelectorAll('[data-releases]')) {
    releases(el.dataset.releases).then(list => {
      el.innerHTML = list.filter(r => r.items.length).slice(0, 3).map(r =>
        `<article><h3>${esc(r.version)} <span>${day(r.date)}</span></h3><ul>${
          r.items.map(i => `<li>${inline(i)}</li>`).join('')}</ul></article>`).join('');
    }).catch(() => {});
  }
}
