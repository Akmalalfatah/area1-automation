/* Slide export: membuat gambar 16:9 resolusi tinggi (3840x2160) yang siap
   di-copy-paste ke PowerPoint. Gambar digambar dari data (SVG -> canvas), bukan
   screenshot DOM, sehingga hasilnya tajam dan konsisten di semua browser. */
(() => {
  const W = 1920, H = 1080, FONT = "'Segoe UI', Arial, Helvetica, sans-serif";
  const NAVY = '#17365D', INK = '#1E2B3C', MUTED = '#5B6B7F', LINE = '#D6DEE8', GOOD = '#1E8E5A', BAD = '#C62828';
  const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const num = (v, d = 0) => Number(v || 0).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const monthLabel = p => { const [y, m] = String(p || '').split('-'); return m ? `${MONTHS[Number(m) - 1]} ${y}` : String(p || ''); };
  const regionLabel = r => String(r || '').replace('_', ' ');
  const text = (x, y, value, { size = 20, weight = 400, fill = INK, anchor = 'start', extra = '' } = {}) =>
    `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(value)}</text>`;
  const today = () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const frame = (title, subtitle, body, footer) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#F4F7FB"/>
<rect width="${W}" height="128" fill="${NAVY}"/><rect y="128" width="${W}" height="6" fill="#E0A526"/>
${text(56, 66, title, { size: 40, weight: 700, fill: '#FFFFFF' })}
${text(56, 106, subtitle, { size: 22, fill: '#C9D6E8' })}
${body}
${text(56, H - 26, footer, { size: 16, fill: MUTED })}
${text(W - 56, H - 26, 'A1 Operations Command Center · ' + today(), { size: 16, fill: MUTED, anchor: 'end' })}
</svg>`;

  /* ---------- MTTR B.1: 4 pilar severity ---------- */
  const SEVERITY_STYLE = { CRITICAL: ['Critical', '#B71C1C'], MAJOR: ['Major', '#E65100'], MINOR: ['Minor', '#B7860B'], LOW: ['Low', '#1565C0'] };
  const HALO = 'stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round" paint-order="stroke"';
  const MONTH_COLORS = ['#BBD3EC', '#8FB5DE', '#5B93CC', '#2F6FB0', '#1F5590', '#123A66'];
  function mttrSvg(payload) {
    const months = payload.months || [], count = months.length, colors = MONTH_COLORS.slice(MONTH_COLORS.length - count);
    const regions = payload.regions || [], top = 222, pillarH = 790, gap = 28, pillarW = (W - 112 - gap * 3) / 4;
    let body = '';
    // Legend
    let lx = 56;
    body += text(lx, 184, 'Bulan:', { size: 18, weight: 600, fill: MUTED }); lx += 70;
    months.forEach((m, i) => { body += `<rect x="${lx}" y="168" width="22" height="22" rx="4" fill="${colors[i]}"/>` + text(lx + 30, 186, monthLabel(m.period), { size: 18, weight: 600 }); lx += 150; });
    body += `<rect x="${lx + 10}" y="168" width="22" height="22" rx="4" fill="#CBD2DB"/>` + text(lx + 40, 186, 'Target SLA', { size: 18, weight: 600 });
    body += text(W - 56, 186, 'Angka = MTTR P90 (jam) · hijau = tercapai, merah = melebihi target', { size: 17, fill: MUTED, anchor: 'end' });
    payload.severities.forEach((severity, si) => {
      const [label, color] = SEVERITY_STYLE[severity] || [severity, NAVY], target = payload.targets[severity], x = 56 + si * (pillarW + gap);
      body += `<rect x="${x}" y="${top}" width="${pillarW}" height="${pillarH}" rx="14" fill="#FFFFFF" stroke="${LINE}" stroke-width="2"/>`;
      body += `<path d="M${x} ${top + 14}a14 14 0 0 1 14-14h${pillarW - 28}a14 14 0 0 1 14 14v70h-${pillarW}z" fill="${color}"/>`;
      body += text(x + 24, top + 50, label.toUpperCase(), { size: 32, weight: 800, fill: '#FFFFFF' });
      body += text(x + pillarW - 24, top + 50, `SLA ≤ ${num(target)} jam`, { size: 22, weight: 700, fill: '#FFFFFF', anchor: 'end' });
      // Skala bersama per pilar agar bar antar regional sebanding.
      const values = [target];
      months.forEach(m => regions.forEach(r => { const v = m.regions?.[r]?.severities?.[severity]?.p90; if (v != null) values.push(v); }));
      const max = Math.max(...values) * 1.05 || 1, labelW = 96, valueW = 118, barX = x + 20 + labelW, barW = pillarW - 40 - labelW - valueW;
      const groupTop = top + 104, groupH = (pillarH - 120) / Math.max(1, regions.length), rowH = Math.min(50, (groupH - 46) / (count + 1)), barH = rowH * 0.72;
      regions.forEach((region, ri) => {
        const gy = groupTop + ri * groupH;
        if (ri) body += `<line x1="${x + 20}" x2="${x + pillarW - 20}" y1="${gy - 8}" y2="${gy - 8}" stroke="${LINE}" stroke-width="1.5"/>`;
        body += text(x + 20, gy + 22, regionLabel(region), { size: 21, weight: 700, fill: NAVY });
        const rowsTop = gy + 36, targetX = barX + barW * target / max;
        // Garis acuan target digambar lebih dulu agar label tetap terbaca di atasnya.
        body += `<line x1="${targetX}" x2="${targetX}" y1="${rowsTop - 4}" y2="${rowsTop + (count + 1) * rowH}" stroke="#7B8794" stroke-width="2" stroke-dasharray="6 5"/>`;
        // Bar target SLA
        body += text(x + 20, rowsTop + barH * 0.75, 'Target', { size: 16, weight: 600, fill: MUTED });
        body += `<rect x="${barX}" y="${rowsTop}" width="${Math.max(2, barW * target / max)}" height="${barH}" rx="4" fill="#CBD2DB"/>`;
        body += text(barX + barW * target / max + 8, rowsTop + barH * 0.75, `${num(target, 2)} jam`, { size: 17, weight: 700, fill: MUTED, extra: HALO });
        months.forEach((m, mi) => {
          const y = rowsTop + (mi + 1) * rowH, item = m.regions?.[region]?.severities?.[severity];
          body += text(x + 20, y + barH * 0.75, monthLabel(m.period).replace(/ \d{2}(\d{2})$/, " '$1"), { size: 16, weight: 600, fill: MUTED });
          if (!item || item.p90 == null) { body += text(barX, y + barH * 0.75, 'Tidak ada data', { size: 16, fill: '#9AA6B4', extra: 'font-style="italic" ' + HALO }); return; }
          const w = Math.max(3, barW * item.p90 / max), ok = item.p90 <= target;
          body += `<rect x="${barX}" y="${y}" width="${w}" height="${barH}" rx="4" fill="${colors[mi]}"/>`;
          body += text(barX + w + 8, y + barH * 0.75, `${num(item.p90, 2)} jam`, { size: 18, weight: 800, fill: ok ? GOOD : BAD, extra: HALO });
        });
      });
    });
    const range = count ? `${monthLabel(months[0].period)} – ${monthLabel(months[count - 1].period)}` : '';
    return frame('MTTR P90 B.1 · ' + (payload.label || 'Restoration Impact Service Incident Alarm'), `Pencapaian per Severity vs Target SLA · 3 Regional · ${range}`, body,
      'Sumber: KPIData B.1–B.3 (utama), Ticket SWFM (fallback) · P90 = PERCENTILE.INC 0,9 seluruh ticket regional');
  }

  /* ---------- Tabel + KPI tile (Productivity PIC) ---------- */
  function tableSvg({ title, subtitle, tiles = [], columns = [], rows = [], total = null, footer = '', note = '' }) {
    let body = '', y = 170;
    if (tiles.length) {
      const tw = (W - 112 - (tiles.length - 1) * 20) / tiles.length;
      tiles.forEach((t, i) => {
        const x = 56 + i * (tw + 20);
        body += `<rect x="${x}" y="${y}" width="${tw}" height="128" rx="14" fill="#FFFFFF" stroke="${LINE}" stroke-width="2"/><rect x="${x}" y="${y}" width="8" height="128" rx="4" fill="${t.color || NAVY}"/>`;
        body += text(x + 28, y + 42, t.label.toUpperCase(), { size: 18, weight: 700, fill: MUTED });
        body += text(x + 28, y + 100, t.value, { size: 46, weight: 800, fill: t.color || NAVY });
      });
      y += 160;
    }
    const tableX = 56, tableW = W - 112, weights = columns.map(c => c.width || 1), sum = weights.reduce((a, b) => a + b, 0);
    const xs = []; let cx = tableX; weights.forEach(w => { xs.push(cx); cx += tableW * w / sum; });
    const available = H - y - 120, rowH = Math.max(34, Math.min(54, available / (rows.length + 1 + (total ? 1 : 0))));
    const fontSize = rowH >= 44 ? 21 : 18;
    body += `<rect x="${tableX}" y="${y}" width="${tableW}" height="${rowH}" rx="8" fill="${NAVY}"/>`;
    columns.forEach((c, i) => { const right = c.align === 'right', x = right ? xs[i] + tableW * weights[i] / sum - 16 : xs[i] + 16; body += text(x, y + rowH * 0.64, c.label, { size: fontSize - 1, weight: 700, fill: '#FFFFFF', anchor: right ? 'end' : 'start' }); });
    // Bar latar untuk kolom yang ditandai `bar` agar perbandingan terlihat cepat.
    const barMax = columns.map((c, i) => c.bar ? Math.max(1, ...rows.map(r => Number(r.raw?.[i]) || 0)) : 0);
    const drawRow = (r, ry, opts = {}) => {
      if (opts.fill) body += `<rect x="${tableX}" y="${ry}" width="${tableW}" height="${rowH}" fill="${opts.fill}"/>`;
      columns.forEach((c, i) => {
        const cellW = tableW * weights[i] / sum, right = c.align === 'right';
        if (c.bar && !opts.total) { const v = Number(r.raw?.[i]) || 0; body += `<rect x="${xs[i] + 8}" y="${ry + 8}" width="${Math.max(0, (cellW - 16) * v / barMax[i])}" height="${rowH - 16}" rx="4" fill="${c.bar}" opacity="0.18"/>`; }
        const color = r.colors?.[i] || INK;
        body += text(right ? xs[i] + cellW - 16 : xs[i] + 16, ry + rowH * 0.64, r.cells[i], { size: fontSize, weight: opts.total || i === 0 ? 700 : 500, fill: color, anchor: right ? 'end' : 'start' });
      });
      body += `<line x1="${tableX}" x2="${tableX + tableW}" y1="${ry + rowH}" y2="${ry + rowH}" stroke="${LINE}" stroke-width="1.5"/>`;
    };
    rows.forEach((r, i) => drawRow(r, y + rowH * (i + 1), { fill: i % 2 ? '#FFFFFF' : '#EEF3F9' }));
    if (total) drawRow(total, y + rowH * (rows.length + 1), { fill: '#DCE6F2', total: true });
    if (note) body += text(56, y + rowH * (rows.length + 1 + (total ? 1 : 0)) + 36, note, { size: 17, fill: MUTED, extra: 'font-style="italic"' });
    return frame(title, subtitle, body, footer);
  }

  /* ---------- Render / copy / download ---------- */
  function toPng(svg, scale = 2) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement('canvas'); canvas.width = W * scale; canvas.height = H * scale;
        const ctx = canvas.getContext('2d'); ctx.scale(scale, scale); ctx.drawImage(image, 0, 0, W, H);
        canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Gambar gagal dibuat.')), 'image/png');
      };
      image.onerror = () => reject(new Error('Gambar gagal dibuat.'));
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }
  async function copyPng(svg) {
    if (!navigator.clipboard || typeof window.ClipboardItem !== 'function') throw new Error('Browser tidak mendukung copy gambar. Gunakan Download PNG.');
    // Promise di dalam ClipboardItem menjaga izin "user gesture" di Safari/Chrome.
    await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': toPng(svg) })]);
  }
  async function downloadPng(svg, filename) {
    const blob = await toPng(svg), url = URL.createObjectURL(blob), link = document.createElement('a');
    link.href = url; link.download = filename; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ---------- Dialog pratinjau (React tanpa hooks) ---------- */
  class SlideDialog extends React.Component {
    constructor(props) { super(props); this.state = { busy: '', message: '', error: '' }; }
    componentDidMount() { this.lastFocus = document.activeElement; this.root?.focus(); this.key = e => { if (e.key === 'Escape') this.props.onClose(); }; document.addEventListener('keydown', this.key); }
    componentWillUnmount() { document.removeEventListener('keydown', this.key); this.lastFocus?.focus?.(); }
    async run(kind) {
      const svg = this.props.svg; if (!svg) return;
      this.setState({ busy: kind, message: '', error: '' });
      try {
        if (kind === 'copy') { await copyPng(svg); this.setState({ message: 'Gambar tersalin. Tempel (Ctrl+V) langsung di slide PowerPoint.' }); }
        else { await downloadPng(svg, this.props.filename || 'slide.png'); this.setState({ message: 'PNG 3840×2160 diunduh.' }); }
      } catch (e) { this.setState({ error: e.message }); } finally { this.setState({ busy: '' }); }
    }
    render() {
      const h = React.createElement, p = this.props, s = this.state;
      return h('div', { className: 'a1-slide-backdrop', onClick: e => { if (e.target === e.currentTarget) p.onClose(); } },
        h('section', { className: 'a1-slide-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': p.title, tabIndex: -1, ref: el => { this.root = el; } },
          h('header', { className: 'a1-slide-head' }, h('div', null, h('h2', null, p.title), h('p', null, 'Resolusi 3840×2160 (16:9). Copy lalu paste ke PowerPoint, atau unduh sebagai PNG.')),
            h('button', { type: 'button', className: 'a1-slide-close', onClick: p.onClose, 'aria-label': 'Tutup' }, '×')),
          p.controls ? h('div', { className: 'a1-slide-controls' }, p.controls) : null,
          h('div', { className: 'a1-slide-preview', 'aria-busy': !!p.loading },
            p.error ? h('p', { className: 'a1-slide-error', role: 'alert' }, p.error)
              : p.loading || !p.svg ? h('p', { className: 'a1-slide-empty' }, 'Menyiapkan slide…')
                : h('img', { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(p.svg), alt: 'Pratinjau slide ' + p.title })),
          h('footer', { className: 'a1-slide-actions' },
            s.message ? h('span', { className: 'a1-slide-ok', role: 'status' }, s.message) : s.error ? h('span', { className: 'a1-slide-error', role: 'alert' }, s.error) : h('span', null),
            h('button', { type: 'button', className: 'a1-slide-secondary', disabled: !p.svg || !!s.busy, onClick: () => this.run('download') }, s.busy === 'download' ? 'Menyiapkan…' : 'Download PNG'),
            h('button', { type: 'button', className: 'a1-slide-primary', disabled: !p.svg || !!s.busy, onClick: () => this.run('copy') }, s.busy === 'copy' ? 'Menyalin…' : 'Copy Gambar'))));
    }
  }

  /* MTTR: memuat data slide sendiri berdasarkan bulan akhir & jumlah bulan. */
  class MttrSlideDialog extends React.Component {
    constructor(props) { super(props); this.state = { months: 3, end: props.period, payload: null, loading: true, error: '' }; }
    componentDidMount() { this.load(); }
    async load() {
      const token = this.token = (this.token || 0) + 1; this.setState({ loading: true, error: '' });
      try {
        const response = await fetch(`/api/mttr-slide?end=${encodeURIComponent(this.state.end)}&months=${this.state.months}`, { cache: 'no-store' }), data = await response.json();
        if (!response.ok) throw new Error(data.detail || 'Data slide MTTR gagal dimuat.');
        if (token === this.token) this.setState({ payload: data, loading: false });
      } catch (e) { if (token === this.token) this.setState({ error: e.message, loading: false }); }
    }
    render() {
      const h = React.createElement, s = this.state;
      const controls = h(React.Fragment || 'span', null,
        h('label', null, h('span', null, 'Bulan terakhir'), h('input', { type: 'month', value: s.end, onChange: e => e.target.value && this.setState({ end: e.target.value }, () => this.load()) })),
        h('label', null, h('span', null, 'Bandingkan'), h('select', { value: s.months, onChange: e => this.setState({ months: Number(e.target.value) }, () => this.load()) }, [2, 3, 4, 6].map(v => h('option', { key: v, value: v }, v + ' bulan')))));
      return h(SlideDialog, { title: 'Slide MTTR B.1 per Severity', controls, loading: s.loading, error: s.error, svg: s.payload ? mttrSvg(s.payload) : '', filename: `MTTR-B1-Severity_${s.end}.png`, onClose: this.props.onClose });
    }
  }

  window.A1Slide = { mttrSvg, tableSvg, toPng, copyPng, downloadPng, monthLabel, SlideDialog, num };
  window.MttrSlideDialog = MttrSlideDialog;
})();
