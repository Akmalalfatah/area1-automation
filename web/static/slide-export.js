/* Slide export: membuat gambar resolusi tinggi (3840x1860, rasio area konten slide) yang siap
   di-copy-paste ke PowerPoint. Gambar digambar dari data (SVG -> canvas), bukan
   screenshot DOM, sehingga hasilnya tajam dan konsisten di semua browser. */
(() => {
  const W = 1920, H = 930, // rasio 2,06:1 = ukuran area konten template slide Telkomsel
  FONT = "Poppins, 'Segoe UI', Arial, Helvetica, sans-serif";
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

  /* ---------- MTTR B.1: 4 kotak grafik per severity ---------- */
  // Gaya mengikuti website: latar abu kebiruan, kartu putih bergaris tipis, sudut
  // siku (tanpa radius), label kapital berjarak, warna navy situs.
  const SITE = { bg: '#EBF0F6', card: '#FFFFFF', border: '#D5DFEB', navy: '#173E68', muted: '#62748A', grid: '#E6ECF3', good: '#0B8A5B', bad: '#C34451' };
  const SEVERITY_STYLE = { CRITICAL: ['Critical', '#B71C1C'], MAJOR: ['Major', '#E65100'], MINOR: ['Minor', '#B7860B'], LOW: ['Low', '#1565C0'] };
  const halo = width => `stroke="#FFFFFF" stroke-width="${width}" stroke-linejoin="round" paint-order="stroke"`;
  // Campur warna dengan putih: t=0 warna asli, t=1 putih. Bulan lama lebih terang, bulan terbaru paling pekat.
  const tint = (hex, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) + (255 - parseInt(hex.slice(i, i + 2), 16)) * t).toString(16).padStart(2, '0')).join('');
  const monthShades = (hex, count) => Array.from({ length: count }, (_, i) => tint(hex, count > 1 ? 0.55 * (count - 1 - i) / (count - 1) : 0));
  const spaced = spacing => `letter-spacing="${spacing}"`;
  function mttrSvg(payload) {
    const months = payload.months || [], count = months.length, regions = payload.regions || [];
    const margin = 2, gap = 24, cardW = (W - margin * 2 - gap) / 2, cardH = (H - margin * 2 - gap) / 2;
    const range = count ? (count > 1 ? `${monthLabel(months[0].period)} – ${monthLabel(months[count - 1].period)}` : monthLabel(months[0].period)) : '';
    let body = ''; // transparan: tanpa latar abu-abu di antara kotak
    payload.severities.forEach((severity, si) => {
      const [label, color] = SEVERITY_STYLE[severity] || [severity, SITE.navy], target = payload.targets[severity], colors = monthShades(color, count);
      const x = margin + (si % 2) * (cardW + gap), y = margin + Math.floor(si / 2) * (cardH + gap);
      // Kartu
      body += `<rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" fill="${SITE.card}" stroke="${SITE.border}" stroke-width="1.5"/>`;
      body += `<rect x="${x}" y="${y}" width="${cardW}" height="6" fill="${color}"/>`;
      body += text(x + 28, y + 50, `MTTR P90 B.1 · ${label.toUpperCase()}`, { size: 24, weight: 700, fill: SITE.navy, extra: spaced(1.2) });
      body += text(x + 28, y + 78, `${range} · angka hijau = tercapai, merah = melewati target`, { size: 15, fill: SITE.muted });
      const badge = `TARGET SLA ≤ ${num(target)} JAM`, badgeW = badge.length * 10.2 + 28;
      body += `<rect x="${x + cardW - 28 - badgeW}" y="${y + 28}" width="${badgeW}" height="34" fill="${tint(color, 0.88)}" stroke="${tint(color, 0.6)}" stroke-width="1"/>`;
      body += text(x + cardW - 28 - badgeW / 2, y + 51, badge, { size: 14, weight: 700, fill: color, anchor: 'middle', extra: spaced(1) });
      body += `<line x1="${x}" x2="${x + cardW}" y1="${y + 98}" y2="${y + 98}" stroke="${SITE.border}" stroke-width="1.5"/>`;
      // Area grafik
      // Kolom kiri (gutter) untuk label jam pada garis target.
      const gutter = 76, innerX = x + 20 + gutter, innerW = cardW - 40 - gutter, groupW = innerW / Math.max(1, regions.length);
      const slot = (groupW - 16) / Math.max(1, count), bw = slot * 0.74, rotate = slot < 46;
      const fs = rotate ? Math.max(12, Math.min(16, slot * 0.62)) : Math.max(14, Math.min(19, slot / 3));
      const values = [target];
      months.forEach(m => regions.forEach(r => { const v = m.regions?.[r]?.severities?.[severity]?.p90; if (v != null) values.push(v); }));
      const max = Math.max(...values) * (rotate ? 1.3 : 1.14) || 1;
      const plotTop = y + 98 + 26, base = y + cardH - 62, plotH = base - plotTop, yOf = v => base - plotH * v / max;
      regions.forEach((region, ri) => {
        const gx = innerX + ri * groupW, bx0 = gx + 8;
        if (ri) body += `<line x1="${gx}" x2="${gx}" y1="${plotTop}" y2="${base + 48}" stroke="${SITE.grid}" stroke-width="1.5"/>`;
        months.forEach((m, mi) => {
          const item = m.regions?.[region]?.severities?.[severity], bx = bx0 + mi * slot + (slot - bw) / 2, cx = bx + bw / 2;
          body += text(cx, base + 20, MONTHS[Number(String(m.period).split('-')[1]) - 1], { size: Math.min(14, slot * 0.44), weight: 500, fill: SITE.muted, anchor: 'middle' });
          if (!item || item.p90 == null) { body += text(cx, base - 8, '–', { size: fs + 2, weight: 700, fill: '#A3B1C2', anchor: 'middle' }); return; }
          const by = Math.min(base - 2, yOf(item.p90)), tone = item.p90 <= target ? SITE.good : SITE.bad;
          body += `<rect x="${bx}" y="${by}" width="${bw}" height="${base - by}" fill="${colors[mi]}"/>`;
          if (rotate) body += text(cx + fs * 0.36, by - 6, num(item.p90, 2), { size: fs, weight: 700, fill: tone, extra: `transform="rotate(-90 ${cx + fs * 0.36} ${by - 6})" ` + halo(5) });
          else body += text(cx, by - 8, num(item.p90, 2), { size: fs, weight: 700, fill: tone, anchor: 'middle', extra: halo(6) });
        });
        body += text(gx + groupW / 2, base + 46, regionLabel(region).toUpperCase(), { size: 15, weight: 700, fill: SITE.navy, anchor: 'middle', extra: spaced(1.2) });
      });
      // Garis target di atas bar agar batasnya tetap terlihat.
      const ty = yOf(target);
      body += `<line x1="${x + 20 + gutter - 6}" x2="${innerX + innerW}" y1="${ty}" y2="${ty}" stroke="${SITE.navy}" stroke-opacity="0.6" stroke-width="1.6" stroke-dasharray="7 5"/>`;
      body += `<rect x="${x + 16}" y="${ty - 15}" width="${gutter - 2}" height="30" fill="${SITE.navy}"/>`;
      body += text(x + 16 + (gutter - 2) / 2, ty + 5.5, `${num(target)} jam`, { size: 15, weight: 700, fill: '#FFFFFF', anchor: 'middle' });
      body += `<line x1="${innerX}" x2="${innerX + innerW}" y1="${base}" y2="${base}" stroke="#9AA9BA" stroke-width="1.5"/>`;
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`;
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
  // Gambar SVG di dalam <img> tidak bisa memakai web font halaman, jadi Poppins
  // (font website) disematkan sebagai data URL. Bila gagal (offline), gambar
  // tetap dibuat dengan font cadangan.
  let fontCssPromise;
  const toDataUrl = blob => new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(blob); });
  function embeddedFontCss() {
    if (!fontCssPromise) fontCssPromise = (async () => {
      const css = await (await fetch('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700&display=swap')).text();
      const blocks = css.match(/\/\* latin \*\/\s*@font-face\s*\{[^}]*\}/g) || [];
      const embedded = await Promise.all(blocks.map(async block => {
        const url = (block.match(/url\((https:[^)]+)\)/) || [])[1];
        return url ? block.replace(url, await toDataUrl(await (await fetch(url)).blob())) : '';
      }));
      return embedded.join('\n');
    })().catch(() => '');
    return fontCssPromise;
  }
  async function toPng(svg, scale = 2) {
    const fontCss = await embeddedFontCss();
    if (fontCss) svg = svg.replace(/^(<svg[^>]*>)/, `$1<defs><style>${fontCss}</style></defs>`);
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
        else { await downloadPng(svg, this.props.filename || 'slide.png'); this.setState({ message: 'PNG 3840×1860 diunduh.' }); }
      } catch (e) { this.setState({ error: e.message }); } finally { this.setState({ busy: '' }); }
    }
    render() {
      const h = React.createElement, p = this.props, s = this.state;
      return h('div', { className: 'a1-slide-backdrop', onClick: e => { if (e.target === e.currentTarget) p.onClose(); } },
        h('section', { className: 'a1-slide-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': p.title, tabIndex: -1, ref: el => { this.root = el; } },
          h('header', { className: 'a1-slide-head' }, h('div', null, h('h2', null, p.title), h('p', null, 'Resolusi 3840×1860 (pas area konten slide). Copy lalu paste ke PowerPoint, atau unduh sebagai PNG.')),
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
        h('label', null, h('span', null, 'Bandingkan'), h('select', { value: s.months, onChange: e => this.setState({ months: Number(e.target.value) }, () => this.load()) }, [2, 3, 4, 6, 9, 12].map(v => h('option', { key: v, value: v }, v + ' bulan')))));
      return h(SlideDialog, { title: 'Slide MTTR B.1 per Severity', controls, loading: s.loading, error: s.error, svg: s.payload ? mttrSvg(s.payload) : '', filename: `MTTR-B1-Severity_${s.end}.png`, onClose: this.props.onClose });
    }
  }

  window.A1Slide = { mttrSvg, tableSvg, toPng, copyPng, downloadPng, monthLabel, SlideDialog, num };
  window.MttrSlideDialog = MttrSlideDialog;
})();
