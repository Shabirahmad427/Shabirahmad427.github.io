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
