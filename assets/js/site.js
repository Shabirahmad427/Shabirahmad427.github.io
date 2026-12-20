{
  const root = document.documentElement;
  document.getElementById('theme').onclick = () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  };

  for (const b of document.querySelectorAll('.bib')) b.onclick = async () => {
    const pre = b.closest('.pub').querySelector('.bibtex');
    try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copied'; }
    catch (e) { pre.hidden = false; b.textContent = 'BibTeX shown below'; }
    setTimeout(() => { b.textContent = 'Copy BibTeX'; }, 2000);
  };

  // Enzyme figure: turns by itself unless the visitor prefers reduced motion.
  const model = document.querySelector('[data-rotation]');
  if (model) {
    const btn = document.querySelector('.spin'), still = model.getAttribute('src'), moving = model.dataset.rotation;
    let on = false;
    const set = v => {
      on = v;
      btn.textContent = on ? 'Stop rotation' : 'Start rotation';
      if (!on) { model.src = still; return; }
      const next = new Image();
      next.onload = () => { if (on) model.src = moving; };
      next.src = moving;
    };
    btn.hidden = false;
    btn.onclick = () => set(!on);
    set(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  const bar = document.querySelector('.filters');
  if (bar) {
    bar.hidden = false;
    bar.onclick = e => {
      const f = e.target.dataset.f;
      if (!f) return;
      for (const b of bar.children) b.setAttribute('aria-pressed', b === e.target);
      for (const p of document.querySelectorAll('.pub'))
        p.hidden = !(f === 'all' || (f === 'first' ? p.dataset.first === 'yes' : p.dataset.topic === f));
    };
  }

  // Current citation counts from OpenAlex. Cached for a day; the built-in values stay if it fails.
  const pubs = [...document.querySelectorAll('.pub[data-doi]')];
  const showCounts = ({ counts, time }) => {
    for (const p of pubs) {
      const n = counts[p.dataset.doi], a = p.querySelector('.cites');
      if (!Number.isInteger(n)) continue;
      a.innerHTML = `<b>${n}</b> citation${n === 1 ? '' : 's'}`;
      a.hidden = n === 0;
    }
    const total = document.getElementById('total');
    if (!total || !pubs.every(p => Number.isInteger(counts[p.dataset.doi]))) return;
    const all = pubs.map(p => counts[p.dataset.doi]).sort((a, b) => b - a);
    total.textContent = all.reduce((a, b) => a + b, 0);
    document.getElementById('hindex').textContent = all.filter((n, i) => n > i).length;
    document.getElementById('asof').textContent = new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };
  if (pubs.length) (async () => {
    const dois = pubs.map(p => p.dataset.doi);
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem('citations')); } catch (e) {}
    if (saved && saved.counts && Date.now() - saved.time < 864e5 && dois.every(d => d in saved.counts)) return showCounts(saved);
    try {
      const r = await fetch(`https://api.openalex.org/works?filter=doi:${dois.map(encodeURIComponent).join('|')}&select=doi,cited_by_count&per-page=100`);
      if (!r.ok) return;
      const counts = {};
      for (const w of (await r.json()).results) {
        const d = w.doi.replace('https://doi.org/', '').toLowerCase();
        counts[d] = Math.max(counts[d] || 0, w.cited_by_count);
      }
      const fresh = { counts, time: Date.now() };
      showCounts(fresh);
      try { localStorage.setItem('citations', JSON.stringify(fresh)); } catch (e) {}
    } catch (e) {}
  })();

  // RMSF chart. Array index 0 is PDB residue 91.
  const box = document.getElementById('rmsf');
  if (box) {
    const data = JSON.parse(document.getElementById('rmsf-data').textContent);
    const series = [['wt', 'Wild type', '--s1'], ['d416a', 'D416A', '--s2'], ['d405n', 'D405N', '--s3']];
    const loops = [[174, 191, 'Loop 1'], [307, 330, 'Loop 2'], [355, 391, 'Loop 3'], [397, 435, 'Loop 4']];
    const first = 91, n = data.wt.length, last = first + n - 1, max = 5.5;
    const draw = () => {
      const W = box.clientWidth, H = box.clientHeight, l = 26, r = 4, t = 24, b = 40;
      const x = v => l + (v - first) / (last - first) * (W - l - r), y = v => H - b - v / max * (H - t - b);
      let s = '';
      for (const [a, z, name] of loops)
        s += `<rect x="${x(a)}" y="${t}" width="${x(z) - x(a)}" height="${H - t - b}" fill="#fff" opacity=".08"/><text x="${(x(a) + x(z)) / 2}" y="${t - 8}" text-anchor="middle">${W < 480 ? name.slice(5) : name}</text>`;
      if (W < 480) s += `<text x="${l}" y="${t - 8}">Loop</text>`;
      for (let v = 0; v <= 5; v++) s += `<line x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}" stroke="#fff" opacity=".13"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
      for (const v of [100, 200, 300, 400]) s += `<text x="${x(v)}" y="${H - b + 18}" text-anchor="middle">${v}</text>`;
      s += `<text x="${W - r}" y="${H - 4}" text-anchor="end">Residue number</text>`;
      for (const [k, , c] of series) s += `<polyline fill="none" stroke="var(${c})" stroke-width="2" stroke-linejoin="round" points="${data[k].map((v, i) => x(first + i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ')}"/>`;
      box.innerHTML = `<svg>${s}<line class="cross" y1="${t}" y2="${H - b}" stroke="#fff" visibility="hidden"/></svg><div class="tip" hidden></div>`;
      const cross = box.querySelector('.cross'), tip = box.querySelector('.tip');
      box.onpointermove = e => {
        const px = e.clientX - box.getBoundingClientRect().left;
        const i = Math.max(0, Math.min(n - 1, Math.round((px - l) / (W - l - r) * (n - 1)))), cx = x(first + i);
        cross.setAttribute('x1', cx); cross.setAttribute('x2', cx); cross.setAttribute('visibility', 'visible');
        tip.hidden = false;
        tip.innerHTML = `<strong>Residue ${first + i}</strong>` + series.map(([k, name]) => `<br>${name} ${data[k][i].toFixed(2)} Å`).join('');
        tip.style.left = (cx > W / 2 ? cx - tip.offsetWidth - 10 : cx + 10) + 'px';
      };
      box.onpointerleave = () => { tip.hidden = true; cross.setAttribute('visibility', 'hidden'); };
    };
    new ResizeObserver(draw).observe(box);
  }
}
