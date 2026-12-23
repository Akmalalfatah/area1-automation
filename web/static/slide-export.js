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
  // Hari (YYYY-MM-DD) ditulis "Sen 10 Nov" untuk slide mingguan per hari.
  const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const dayLabel = p => { const d = new Date(p + 'T00:00:00Z'); return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()].slice(0, 3)}`; };
  const monthLabel = p => { if (String(p || '').length === 10) return dayLabel(p); const [y, m] = String(p || '').split('-'); return m ? `${MONTHS[Number(m) - 1]} ${y}` : String(p || ''); };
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
    // Bulan berurutan ditulis sebagai rentang; bulan pilihan manual yang lompat ditulis satu per satu.
    const idx = p => { const [y, m, d] = String(p).split('-').map(Number); return d ? Date.UTC(y, m - 1, d) / 864e5 : y * 12 + m; }, consecutive = months.every((m, i) => !i || idx(m.period) - idx(months[i - 1].period) === 1);
    const range = count ? (count > 1 ? (consecutive ? `${monthLabel(months[0].period)} – ${monthLabel(months[count - 1].period)}` : months.map(m => monthLabel(m.period)).join(', ')) : monthLabel(months[0].period)) : '';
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
          body += text(cx, base + 20, (String(m.period).length === 10 ? String(Number(m.period.slice(8))) : MONTHS[Number(String(m.period).split('-')[1]) - 1]), { size: Math.min(14, slot * 0.44), weight: 500, fill: SITE.muted, anchor: 'middle' });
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

  /* ---------- Productivity PIC: 4 grafik (sama dengan slide "Productivity PIC MBS & TS") ---------- */
  // Ukuran mengikuti area gambar di slide (944,2 × 455 pt) sehingga tidak perlu
  // di-stretch di PowerPoint: 1920 × 925 px (PNG 3840 × 1850).
  const PW = 1920, PH = 925;
  const ROLE_COLOR = { MBP: '#2F7BD0', TS: '#E8743B' };
  // Sama dengan server/productivity.js: Score = Take Over×1 + Visit×2 + Backup×3 (TS tanpa Backup).
  // Warna Rank (sama dengan Excel dan web): skala hijau (Rank 1) → kuning → merah (terbawah).
  const RANK_SCALE = [[99, 190, 123], [255, 235, 132], [248, 105, 107]];
  const rankColor = (rank, total) => { const n = parseInt(String(rank).replace('#', ''), 10); if (!n || !total) return null; const t = total > 1 ? (n - 1) / (total - 1) : 0, [a, b, u] = t <= 0.5 ? [RANK_SCALE[0], RANK_SCALE[1], t * 2] : [RANK_SCALE[1], RANK_SCALE[2], (t - 0.5) * 2]; return ['rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',') + ')', '#1E2B3C']; };
  const pctText = v => v == null ? '—' : num(v, 1) + '%';
  // Atas: Score per regional dan per NOP, MBP vs TS (sama dengan dua grafik di Excel).
  // Bawah: tabel MBP vs TS per NOP. Ukuran pas area gambar di slide.
  function picChartsSvg(data, mbp, ts, caption) {
    const regions = data.regions || [], nops = data.nops || [], cardH = 360;
    let body = '';
    const card = (x, y, w, hgt, title) => { body += `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${hgt - 2}" fill="#FFFFFF" stroke="${SITE.border}" stroke-width="2"/>`; body += text(x + w / 2, y + 32, title, { size: 19, weight: 600, fill: SITE.navy, anchor: 'middle' }); };
    const legend = (cx, y, items) => { const widths = items.map(([label]) => 34 + label.length * 8.6); let lx = cx - widths.reduce((t, w) => t + w, 0) / 2; items.forEach(([label, color], i) => { body += `<rect x="${lx}" y="${y - 12}" width="13" height="13" fill="${color}"/>` + text(lx + 19, y, label, { size: 15 }); lx += widths[i]; }); };
    const grid = (left, right, top, base, max) => { for (let i = 0; i <= 5; i++) { const gy = base - (base - top) * i / 5; body += `<line x1="${left}" x2="${right}" y1="${gy}" y2="${gy}" stroke="${SITE.grid}" stroke-width="1.5"/>`; body += text(left - 10, gy + 5, num(Math.round(max * i / 5)), { size: 14, fill: SITE.muted, anchor: 'end' }); } };
    const pctOf = m => m?.score || 0;
    const scaleMax = values => { const top = Math.max(10, ...values), step = 10 ** Math.floor(Math.log10(top)) / 2; return Math.ceil(top / step) * step; };
    // Batang vertikal + angka Score diputar di dalam batang (atau di atasnya bila pendek).
    const barWithLabel = (bx, bw, base, top, max, m, color, size) => { const v = pctOf(m), bh = (base - top) * v / max, label = num(v), inside = bh >= label.length * size * 0.58 + 14;
      body += `<rect x="${bx}" y="${base - bh}" width="${bw}" height="${bh}" fill="${color}"/>`;
      const tx = bx + bw / 2 + size * 0.36, ty = inside ? base - 7 : base - bh - 6;
      body += `<text x="${tx}" y="${ty}" font-family="${FONT}" font-size="${size}" font-weight="700" fill="${inside ? '#FFFFFF' : INK}" text-anchor="start" transform="rotate(-90 ${tx} ${ty})">${esc(label)}</text>`; };
    const find = (list, r, keyed) => (list || []).find(n => n.regional === r.regional && (!keyed || n.nop === r.nop));
    // 1. Score per regional: MBP biru, TS oranye.
    { const x = 0, y = 0, w = 600, hgt = cardH; card(x, y, w, hgt, 'Score per Regional · MBP vs TS'); legend(x + w / 2, y + 60, [['MBP', ROLE_COLOR.MBP], ['TS', ROLE_COLOR.TS]]);
      const left = x + 62, right = x + w - 20, top = y + 84, base = y + hgt - 48, rows = regions.map(r => ({ r, MBP: find(mbp?.regions, r), TS: find(ts?.regions, r) }));
      const max = scaleMax(rows.flatMap(t => [pctOf(t.MBP), pctOf(t.TS)]));
      grid(left, right, top, base, max);
      const gw = (right - left) / Math.max(1, rows.length), bw = Math.min(60, gw * 0.32);
      rows.forEach((t, i) => { const gx = left + i * gw + gw / 2;
        barWithLabel(gx - bw - 4, bw, base, top, max, t.MBP, ROLE_COLOR.MBP, 14); barWithLabel(gx + 4, bw, base, top, max, t.TS, ROLE_COLOR.TS, 14);
        body += text(gx, base + 28, regionLabel(t.r.regional), { size: 16, weight: 600, fill: SITE.navy, anchor: 'middle' }); });
      body += `<line x1="${left}" x2="${right}" y1="${base}" y2="${base}" stroke="#C9D3DF" stroke-width="2"/>`; }
    // 2. Score per NOP: dua batang per NOP, dikelompokkan per regional, diurutkan dari
    // Score MBP tertinggi. Angka Score ditulis di dalam batang.
    { const x = 616, y = 0, w = PW - 616, hgt = cardH; card(x, y, w, hgt, 'Score per NOP · MBP vs TS'); body += text(x + 20, y + 30, 'Score MBP tertinggi di kiri tiap regional', { size: 13, fill: SITE.muted }); legend(x + w - 90, y + 30, [['MBP', ROLE_COLOR.MBP], ['TS', ROLE_COLOR.TS]]);
      const groups = regions.map(g => ({ g, rows: nops.filter(n => n.regional === g.regional).map(n => ({ nop: n.nop, MBP: find(mbp?.nops, n, true), TS: find(ts?.nops, n, true) })).sort((p, q) => pctOf(q.MBP) - pctOf(p.MBP) || p.nop.localeCompare(q.nop)) })).filter(t => t.rows.length);
      const left = x + 58, right = x + w - 14, top = y + 92, base = y + hgt - 74, count = groups.reduce((t, g) => t + g.rows.length, 0), gap = 22;
      const slot = (right - left - gap * (groups.length - 1)) / Math.max(1, count), bw = Math.min(34, slot * 0.42);
      const max = scaleMax(groups.flatMap(g => g.rows.flatMap(r => [pctOf(r.MBP), pctOf(r.TS)])));
      grid(left, right, top, base, max);
      let cx = left;
      groups.forEach(({ g, rows }, gi) => { const start = cx;
        rows.forEach(r => { const mid = cx + slot / 2;
          barWithLabel(mid - bw - 1, bw, base, top, max, r.MBP, ROLE_COLOR.MBP, 12.5); barWithLabel(mid + 1, bw, base, top, max, r.TS, ROLE_COLOR.TS, 12.5);
          const lx = mid + 4, ly = base + 14; body += `<text x="${lx}" y="${ly}" font-family="${FONT}" font-size="11" font-weight="600" fill="${SITE.navy}" text-anchor="end" transform="rotate(-25 ${lx} ${ly})">${esc(r.nop)}</text>`;
          cx += slot; });
        if (gi) body += `<line x1="${start - gap / 2}" x2="${start - gap / 2}" y1="${y + 50}" y2="${y + hgt - 8}" stroke="#C9D3DF" stroke-width="2" stroke-dasharray="6 5"/>`;
        body += `<rect x="${start}" y="${y + 52}" width="${cx - start}" height="24" fill="#E8EEF6"/>` + text((start + cx) / 2, y + 69, regionLabel(g.regional), { size: 15, weight: 700, fill: SITE.navy, anchor: 'middle' });
        cx += gap; });
      body += `<line x1="${left}" x2="${right}" y1="${base}" y2="${base}" stroke="#C9D3DF" stroke-width="2"/>`; }
    if (mbp && ts) body += mbpTsNopTable(data, mbp, ts, cardH + 14);
    if (caption) { const CH = 46; return `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH + CH}" viewBox="0 0 ${PW} ${PH + CH}"><rect width="${PW}" height="${CH - 8}" fill="${SITE.navy}"/>${text(18, 26, caption, { size: 18, weight: 600, fill: '#FFFFFF' })}<g transform="translate(0 ${CH})">${body}</g></svg>`; }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${body}</svg>`;
  }
  // Slide dashboard: 4 card KPI, 3 infografik (NOP Analisis, PIC Total vs Aktif,
  // Jenis Kerusakan), lalu tabel MBP vs TS per NOP. Mengikuti filter halaman.
  function picDashboardSvg(data, mbp, ts, opt = {}) {
    const DW = 1920, DH = 1142, regions = data.regions || [], nops = data.nops || [], ts_only = opt.role === 'TS';
    // Tanpa latar & judul: hanya kotak-kotak section (latar PNG transparan).
    let b = '';
    const card = (x, y, w, hh) => { b += `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="10" fill="#FFFFFF" stroke="${SITE.border}" stroke-width="2"/>`; };
    const head = (x, y, n, title, sub) => { b += `<rect x="${x + 14}" y="${y + 12}" width="30" height="30" rx="6" fill="#8EA3C7"/>` + text(x + 29, y + 33, n, { size: 16, weight: 700, fill: '#FFFFFF', anchor: 'middle' }) + text(x + 54, y + 30, title, { size: 18, weight: 700, fill: SITE.navy }) + (sub ? text(x + 54, y + 48, sub, { size: 11.5, fill: SITE.muted }) : ''); };
    // 1. Card KPI
    const tot = regions.reduce((a, r) => { ['take_over', 'check_in', 'backup', 'score'].forEach(k => a[k] += Number(r[k]) || 0); return a; }, { take_over: 0, check_in: 0, backup: 0, score: 0 });
    const tiles = [['TAKE OVER TICKET', tot.take_over, SITE.navy], ['VISIT', tot.check_in, '#2F6FB0'], ...(ts_only ? [] : [['BACKUP', tot.backup, SITE.navy]]), ['SCORE', tot.score, '#B7860B']];
    const ty = 2, th = 104, gap = 18, tw = (DW - 48 - gap * (tiles.length - 1)) / tiles.length;
    const keyOf = { 'TAKE OVER TICKET': 'take_over', VISIT: 'check_in', BACKUP: 'backup', SCORE: 'score' };
    const prevTot = opt.before ? (opt.before.regions || []).reduce((a, r) => { ['take_over', 'check_in', 'backup', 'score'].forEach(k => a[k] += Number(r[k]) || 0); return a; }, { take_over: 0, check_in: 0, backup: 0, score: 0 }) : null;
    tiles.forEach(([label, v, color], i) => { const x = 24 + i * (tw + gap); card(x, ty, tw, th); b += `<rect x="${x}" y="${ty}" width="6" height="${th}" rx="3" fill="${color}"/>` + text(x + 24, ty + 36, label, { size: 15, weight: 700, fill: SITE.muted }) + text(x + 24, ty + 84, num(v), { size: 40, weight: 800, fill: color });
      if (prevTot) { const pv = prevTot[keyOf[label]], d = v - pv, pct = pv ? d / pv * 100 : null, up = d > 0, c = d === 0 ? SITE.muted : up ? SITE.good : SITE.bad, rx = x + tw - 20;
        b += text(rx, ty + 58, (d === 0 ? '= ' : up ? '▲ ' : '▼ ') + (d > 0 ? '+' : '') + num(d) + (pct == null ? '' : ' (' + (pct > 0 ? '+' : '') + num(pct, 1) + '%)'), { size: 20, weight: 700, fill: c, anchor: 'end' });
        b += text(rx, ty + 84, 'vs ' + (opt.beforeName || 'periode sebelumnya') + ': ' + num(pv), { size: 14, fill: SITE.muted, anchor: 'end' }); } });
    // 2. Tiga infografik
    const cy = ty + th + 18, ch = 470, c1w = 560, c2w = 560, c3w = DW - 48 - c1w - c2w - gap * 2, x1 = 24, x2 = x1 + c1w + gap, x3 = x2 + c2w + gap;
    const rowsTop = cy + 76, rowsH = ch - 90;
    // 2a. NOP Analisis
    card(x1, cy, c1w, ch); head(x1, cy, '1', 'NOP Analisis', 'Bar = Take Over · Visit Rate = Visit ÷ Take Over · Median TTR');
    { const list = [...nops].sort((p, q) => q.take_over - p.take_over), rh = Math.min(28, rowsH / Math.max(1, list.length)), max = Math.max(1, ...list.map(r => r.take_over)), lx = x1 + 150, bwMax = c1w - 150 - 200;
      b += text(x1 + c1w - 110, rowsTop - 8, 'Visit Rate', { size: 11.5, weight: 700, fill: SITE.navy, anchor: 'middle' }) + text(x1 + c1w - 40, rowsTop - 8, 'Median TTR', { size: 11.5, weight: 700, fill: SITE.navy, anchor: 'middle' });
      list.forEach((r, i) => { const yy = rowsTop + i * rh, w = Math.max(2, bwMax * r.take_over / max), col = i === 0 ? '#1F3864' : i === 1 ? '#2F4F8F' : i === 2 ? '#4472C4' : '#B4C6E7';
        b += text(lx - 8, yy + rh * 0.66, r.nop, { size: 13, fill: SITE.navy, anchor: 'end' }) + `<rect x="${lx}" y="${yy + 3}" width="${w}" height="${rh - 6}" fill="${col}"/>` + text(lx + w + 4, yy + rh * 0.66, num(r.take_over), { size: 13, weight: 700, fill: SITE.navy });
        const vr = r.visit_rate, vc = vr == null ? SITE.muted : vr >= 50 ? SITE.good : vr > 0 ? '#B7860B' : SITE.bad;
        b += text(x1 + c1w - 110, yy + rh * 0.66, vr == null ? '—' : num(vr, 0) + '%', { size: 13.5, weight: 700, fill: vc, anchor: 'middle' }) + text(x1 + c1w - 40, yy + rh * 0.66, r.median_ttr == null ? '—' : num(r.median_ttr, 1) + ' h', { size: 13.5, weight: 600, fill: '#C25E1A', anchor: 'middle' }); }); }
    // 2b. PIC Total vs PIC Aktif
    card(x2, cy, c2w, ch); head(x2, cy, '2', 'PIC Total vs PIC Aktif', 'PIC Aktif = punya Take Over, Visit, atau Backup');
    { const list = [...nops].sort((p, q) => q.total_pics - p.total_pics || q.active_pics - p.active_pics), rh = Math.min(28, rowsH / Math.max(1, list.length)), max = Math.max(1, ...list.map(r => r.total_pics)), lx = x2 + 150, bwMax = c2w - 150 - 120;
      list.forEach((r, i) => { const yy = rowsTop + i * rh, pct = r.total_pics ? r.active_pics / r.total_pics * 100 : 0, pc = pct >= 50 ? SITE.good : pct > 0 ? SITE.bad : SITE.muted;
        b += text(lx - 8, yy + rh * 0.66, r.nop, { size: 13, fill: SITE.navy, anchor: 'end' }) + `<rect x="${lx}" y="${yy + 3}" width="${bwMax * r.total_pics / max}" height="${rh - 6}" fill="#D6E0F0"/><rect x="${lx}" y="${yy + 3}" width="${bwMax * r.active_pics / max}" height="${rh - 6}" fill="#1F3864"/>`;
        b += text(x2 + c2w - 70, yy + rh * 0.66, `${num(r.active_pics)} / ${num(r.total_pics)}`, { size: 13.5, weight: 700, fill: SITE.navy, anchor: 'end' }) + text(x2 + c2w - 14, yy + rh * 0.66, num(pct, 0) + '%', { size: 13.5, weight: 700, fill: pc, anchor: 'end' }); }); }
    // 2c. Jenis Kerusakan
    const sel = opt.damage ? opt.damage.split(',') : [];
    card(x3, cy, c3w, ch); head(x3, cy, '3', 'Jenis Kerusakan', 'Ticket Take Over unik per jenis (dari Summary SWFM)' + (sel.length ? ' · dipilih: ' + sel.join(', ') : ''));
    { const list = (data.damage_counts || []).filter(d => d.count > 0).sort((p, q) => q.count - p.count), all = list.reduce((a, d) => a + d.count, 0), rh = Math.min(36, rowsH / Math.max(1, list.length)), max = Math.max(1, ...list.map(d => d.count)), lx = x3 + 190, bwMax = c3w - 190 - 130;
      list.forEach((d, i) => { const yy = rowsTop + i * rh, on = !sel.length || sel.includes(d.name), col = on ? (d.name === 'VSWR' ? '#C2410C' : '#2F6FB0') : '#C9D3DF';
        b += text(lx - 10, yy + rh * 0.64, d.name, { size: 13, weight: on && sel.length ? 700 : 500, fill: on ? SITE.navy : SITE.muted, anchor: 'end' }) + `<rect x="${lx}" y="${yy + 5}" width="${Math.max(2, bwMax * d.count / max)}" height="${rh - 10}" rx="3" fill="${col}"/>`;
        b += text(x3 + c3w - 70, yy + rh * 0.64, num(d.count), { size: 13, weight: 700, fill: on ? SITE.navy : SITE.muted, anchor: 'end' }) + text(x3 + c3w - 14, yy + rh * 0.64, all ? num(d.count / all * 100, 1) + '%' : '', { size: 12, fill: SITE.muted, anchor: 'end' }); });
      if (!list.length) b += text(x3 + c3w / 2, cy + ch / 2, 'Tidak ada ticket pada filter ini', { size: 15, fill: SITE.muted, anchor: 'middle' }); }
    // 3. Tabel MBP vs TS
    const tY = cy + ch + 18;
    if (mbp && ts) b += `<g transform="translate(24 0) scale(${(DW - 48) / PW} 1)">${mbpTsNopTable(data, mbp, ts, tY, DH - 2)}</g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${DW}" height="${DH}" viewBox="0 0 ${DW} ${DH}">${b}</svg>`;
  }
  // Tabel MBP | TS per NOP, sama seperti tabel "MBP vs TS PER NOP" di Excel.
  function mbpTsNopTable(data, mbp, ts, y0, yEnd = PH) {
    // TS tidak punya tugas backup: tanpa Backup dan Backup %.
    const headsFor = role => ['Take Over Ticket', 'Visit', ...(role === 'TS' ? [] : ['Backup', 'Backup %']), 'Score', 'Rank'];
    const hMbp = headsFor('MBP'), hTs = headsFor('TS'), nMbp = hMbp.length, nTs = hTs.length, nCols = nMbp + nTs;
    const PAL = { MBP: ['#1F5FA8', '#2F7BD0', '#E3EFFC', '#C4DCF5'], TS: ['#C2410C', '#E8743B', '#FDEBDD', '#F9CFAF'] };
    const days = Math.max(1, Math.round((Date.parse(data.date_to + 'T00:00:00Z') - Date.parse(data.date_from + 'T00:00:00Z')) / 86400000) + 1);
    const sum = rows => { const t = { take_over: 0, check_in: 0, backup: 0, capacity: 0, score_pics: 0 }; rows.forEach(r => Object.keys(t).forEach(k => { t[k] += Number(r[k]) || 0; })); t.backup_percent = t.check_in ? t.backup / t.check_in * 100 : null;
      t.score_take_over = t.take_over; t.score_visit = t.check_in * 2; t.score_backup = t.backup * 3; t.score = t.score_take_over + t.score_visit + t.score_backup; return t; };
    const cellsFor = role => r => { if (!r) return headsFor(role).map(() => '—'); const tsRole = role === 'TS'; return [num(r.take_over), num(r.check_in), ...(tsRole ? [] : [num(r.backup), r.backup_percent == null ? '—' : num(r.backup_percent, 1) + '%']), num(r.score), r.rank ? '#' + r.rank : '—']; };
    const key = r => r.regional + '|' + r.nop, find = (set, r) => set.nops.find(x => key(x) === key(r));
    const list = data.nops || [], noteH = 0;
    const regW = 150, nopW = 170, x0 = 1, colW = (PW - 2 - regW - nopW) / nCols, bandH = 28, headH = 40;
    const blockX = { MBP: x0 + regW + nopW, TS: x0 + regW + nopW + colW * nMbp };
    const rowH = (yEnd - 1 - y0 - bandH - headH - noteH) / (list.length + 1), fs = rowH >= 30 ? 14 : 13, mid = ry => ry + rowH / 2 + fs * 0.36;
    // Score disorot; Rank diberi warna skala sesuai posisinya (rank_total = jumlah NOP se-Area 1).
    const highlightCell = (sx, i, heads, ry, v, total) => { const hd = heads[i]; if (hd === 'Rank') { const c = rankColor(v, total); return c ? `<rect x="${sx}" y="${ry}" width="${colW}" height="${rowH}" fill="${c[0]}"/>` : ''; } if (hd === 'Score') return `<rect x="${sx}" y="${ry}" width="${colW}" height="${rowH}" fill="#E1EAF5"/>`; return ''; };
    const textColorFor = (hd, v, total) => hd === 'Rank' ? (rankColor(v, total) || [0, undefined])[1] : undefined;
    let b = `<rect x="${x0}" y="${y0}" width="${regW}" height="${bandH + headH}" fill="#17365D"/><rect x="${x0 + regW}" y="${y0}" width="${nopW}" height="${bandH + headH}" fill="#29496C"/>`;
    b += text(x0 + regW / 2, y0 + (bandH + headH) / 2 + 6, 'Regional', { size: 16, weight: 600, fill: '#FFFFFF', anchor: 'middle' }) + text(x0 + regW + nopW / 2, y0 + (bandH + headH) / 2 + 6, 'NOP', { size: 16, weight: 600, fill: '#FFFFFF', anchor: 'middle' });
    [['MBP', hMbp, nMbp], ['TS', hTs, nTs]].forEach(([k, heads, n]) => { const sx = blockX[k], bw = colW * n; b += `<rect x="${sx}" y="${y0}" width="${bw}" height="${bandH}" fill="${PAL[k][0]}"/>` + text(sx + bw / 2, y0 + 20, k, { size: 17, weight: 700, fill: '#FFFFFF', anchor: 'middle' });
      b += `<rect x="${sx}" y="${y0 + bandH}" width="${bw}" height="${headH}" fill="${PAL[k][1]}"/>`;
      // Judul panjang dipecah dua baris ("Score Take Over" / "(+1)", "Take Over" / "Ticket").
      heads.forEach((hd, i) => { const cxh = sx + colW * i + colW / 2, m = hd.match(/^(.*?)\s(\(\+\d\))$/) || (hd === 'Take Over Ticket' ? [0, 'Take Over', 'Ticket'] : null);
        if (m) b += text(cxh, y0 + bandH + 17, m[1], { size: 11, weight: 600, fill: '#FFFFFF', anchor: 'middle' }) + text(cxh, y0 + bandH + 32, m[2], { size: 11, weight: 600, fill: '#FFFFFF', anchor: 'middle' });
        else b += text(cxh, y0 + bandH + 25, hd, { size: 11, weight: 600, fill: '#FFFFFF', anchor: 'middle' }); }); });
    const top = y0 + bandH + headH;
    list.forEach((r, i) => { const ry = top + i * rowH;
      b += `<rect x="${x0 + regW}" y="${ry}" width="${nopW}" height="${rowH}" fill="${i % 2 ? '#E8EEF6' : '#FFFFFF'}"/>` + text(x0 + regW + nopW / 2, mid(ry), r.nop, { size: fs, anchor: 'middle' });
      [['MBP', find(mbp, r), hMbp], ['TS', find(ts, r), hTs]].forEach(([k, m, heads]) => { const sx = blockX[k], bw = colW * heads.length; b += `<rect x="${sx}" y="${ry}" width="${bw}" height="${rowH}" fill="${i % 2 ? PAL[k][2] : '#FFFFFF'}"/>`; cellsFor(k)(m).forEach((v, c) => { const cx = sx + colW * c; b += highlightCell(cx, c, heads, ry, v, m?.rank_total); b += text(cx + colW / 2, mid(ry), v, { size: fs, weight: heads[c] === 'Score' || heads[c] === 'Rank' ? 700 : 400, anchor: 'middle', fill: textColorFor(heads[c], v, m?.rank_total) }); }); }); });
    // Regional ditulis sekali per kelompok NOP (seperti merge di Excel).
    let start = 0; list.forEach((r, i) => { const next = list[i + 1]; if (next && next.regional === r.regional) return; const ry = top + start * rowH, gh = (i - start + 1) * rowH;
      b += `<rect x="${x0}" y="${ry}" width="${regW}" height="${gh}" fill="#FFFFFF"/>` + text(x0 + regW / 2, ry + gh / 2 + 6, regionLabel(r.regional), { size: 15, weight: 700, fill: SITE.navy, anchor: 'middle' });
      b += `<line x1="${x0}" x2="${PW - 1}" y1="${ry + gh}" y2="${ry + gh}" stroke="#C9D3DF" stroke-width="1.5"/>`; start = i + 1; });
    const ty = top + list.length * rowH;
    b += `<rect x="${x0}" y="${ty}" width="${regW + nopW}" height="${rowH}" fill="#D9E2EE"/>` + text(x0 + (regW + nopW) / 2, mid(ty), 'TOTAL', { size: fs, weight: 700, fill: SITE.navy, anchor: 'middle' });
    [['MBP', sum(mbp.nops), hMbp], ['TS', sum(ts.nops), hTs]].forEach(([k, m, heads]) => { const sx = blockX[k], bw = colW * heads.length; b += `<rect x="${sx}" y="${ty}" width="${bw}" height="${rowH}" fill="${PAL[k][3]}"/>`; cellsFor(k)(m).forEach((v, c) => { const cx = sx + colW * c; b += highlightCell(cx, c, heads, ty, v); b += text(cx + colW / 2, mid(ty), v, { size: fs, weight: 700, anchor: 'middle', fill: textColorFor(heads[c], v) }); }); });
    return b;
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
  const svgSize = svg => { const m = /<svg[^>]*\bwidth="(\d+)"[^>]*\bheight="(\d+)"/.exec(svg); return m ? [Number(m[1]), Number(m[2])] : [W, H]; };
  async function toPng(svg, scale = 2) {
    const fontCss = await embeddedFontCss();
    if (fontCss) svg = svg.replace(/^(<svg[^>]*>)/, `$1<defs><style>${fontCss}</style></defs>`);
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement('canvas'); const [w, h] = svgSize(svg); canvas.width = w * scale; canvas.height = h * scale;
        const ctx = canvas.getContext('2d'); ctx.scale(scale, scale); ctx.drawImage(image, 0, 0, w, h);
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
        else { await downloadPng(svg, this.props.filename || 'slide.png'); const [w, hh] = svgSize(svg); this.setState({ message: `PNG ${w * 2}×${hh * 2} diunduh.` }); }
      } catch (e) { this.setState({ error: e.message }); } finally { this.setState({ busy: '' }); }
    }
    render() {
      const h = React.createElement, p = this.props, s = this.state;
      return h('div', { className: 'a1-slide-backdrop', onClick: e => { if (e.target === e.currentTarget) p.onClose(); } },
        h('section', { className: 'a1-slide-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': p.title, tabIndex: -1, ref: el => { this.root = el; } },
          h('header', { className: 'a1-slide-head' }, h('div', null, h('h2', null, p.title), h('p', null, `Resolusi ${p.svg ? svgSize(p.svg).map(v => v * 2).join('×') : ''} (pas area konten slide). Klik Image Slide lalu paste ke PowerPoint, atau unduh sebagai PNG.`)),
            h('button', { type: 'button', className: 'a1-slide-close', onClick: p.onClose, 'aria-label': 'Tutup' }, '×')),
          p.controls ? h('div', { className: 'a1-slide-controls' }, p.controls) : null,
          h('div', { className: 'a1-slide-preview', 'aria-busy': !!p.loading },
            p.error ? h('p', { className: 'a1-slide-error', role: 'alert' }, p.error)
              : p.loading || !p.svg ? h('p', { className: 'a1-slide-empty' }, 'Menyiapkan slide…')
                : h('img', { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(p.svg), alt: 'Pratinjau slide ' + p.title })),
          h('footer', { className: 'a1-slide-actions' },
            s.message ? h('span', { className: 'a1-slide-ok', role: 'status' }, s.message) : s.error ? h('span', { className: 'a1-slide-error', role: 'alert' }, s.error) : h('span', null),
            h('button', { type: 'button', className: 'a1-slide-secondary', disabled: !p.svg || !!s.busy, onClick: () => this.run('download') }, s.busy === 'download' ? 'Menyiapkan…' : 'Download PNG'),
            h('button', { type: 'button', className: 'a1-slide-primary', disabled: !p.svg || !!s.busy, onClick: () => this.run('copy') }, s.busy === 'copy' ? 'Menyalin…' : 'Image Slide'))));
    }
  }

  /* MTTR: memuat data slide sendiri berdasarkan bulan akhir & jumlah bulan. */
  class MttrSlideDialog extends React.Component {
    constructor(props) { super(props); this.state = { daily: !!props.range, months: 3, end: props.period, manual: false, picked: [], add: '', payload: null, loading: true, error: '' }; }
    componentDidMount() { this.load(); }
    async load() {
      const token = this.token = (this.token || 0) + 1; this.setState({ loading: true, error: '' });
      try {
        const r = this.props.range, response = await fetch(this.state.daily && r ? `/api/mttr-slide?from=${r.from}&to=${r.to}` : this.state.manual && this.state.picked.length ? `/api/mttr-slide?periods=${encodeURIComponent(this.state.picked.join(','))}` : `/api/mttr-slide?end=${encodeURIComponent(this.state.end)}&months=${this.state.months}`, { cache: 'no-store' }), data = await response.json();
        if (!response.ok) throw new Error(data.detail || 'Data slide MTTR gagal dimuat.');
        if (token === this.token) this.setState({ payload: data, loading: false });
      } catch (e) { if (token === this.token) this.setState({ error: e.message, loading: false }); }
    }
    render() {
      const h = React.createElement, s = this.state;
      const chip = { display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 8px', border: '1px solid #C9D3DF', borderRadius: 4, fontSize: 12, marginRight: 4 };
      const setPicked = picked => this.setState({ picked: [...new Set(picked)].sort().slice(0, 12) }, () => this.load());
      const r = this.props.range;
      const mode = h('label', null, h('span', null, 'Mode'), h('select', { value: s.daily && r ? 'daily' : s.manual ? 'manual' : 'auto', onChange: e => { if (e.target.value === 'daily') return this.setState({ daily: true }, () => this.load()); const manual = e.target.value === 'manual'; this.setState({ daily: false, manual, picked: manual && !s.picked.length ? (s.payload?.months || []).map(m => m.period).filter(Boolean) : s.picked }, () => this.load()); } }, ...(r ? [h('option', { key: 'd', value: 'daily' }, `Per hari (${monthLabel(r.from)} – ${monthLabel(r.to)})`)] : []), h('option', { key: 'a', value: 'auto' }, 'Berurutan'), h('option', { key: 'm', value: 'manual' }, 'Pilih bulan manual')));
      if (s.daily && r) return h(SlideDialog, { title: 'Slide MTTR B.1 per Severity · per hari', controls: mode, loading: s.loading, error: s.error, svg: s.payload ? mttrSvg(s.payload) : '', filename: `MTTR-B1-Severity_${r.from}_${r.to}.png`, onClose: this.props.onClose });
      if (s.manual) {
        const controls = h(React.Fragment || 'span', null, mode,
          h('label', null, h('span', null, 'Tambah bulan'), h('input', { type: 'month', value: s.add, onChange: e => { const v = e.target.value; if (v) setPicked([...s.picked, v]); this.setState({ add: '' }); } })),
          h('div', { style: { flexBasis: '100%', marginTop: 6 } }, s.picked.length ? s.picked.map(p => h('span', { key: p, style: chip }, monthLabel(p), h('button', { type: 'button', title: 'Hapus', style: { border: 0, background: 'none', cursor: 'pointer', padding: 0 }, onClick: () => setPicked(s.picked.filter(x => x !== p)) }, '×'))) : h('small', null, 'Belum ada bulan dipilih.')));
        return h(SlideDialog, { title: 'Slide MTTR B.1 per Severity', controls, loading: s.loading, error: s.error, svg: s.payload ? mttrSvg(s.payload) : '', filename: `MTTR-B1-Severity_${s.picked.join('_') || s.end}.png`, onClose: this.props.onClose });
      }
      const controls = h(React.Fragment || 'span', null, mode,
        h('label', null, h('span', null, 'Bulan terakhir'), h('input', { type: 'month', value: s.end, onChange: e => e.target.value && this.setState({ end: e.target.value }, () => this.load()) })),
        h('label', null, h('span', null, 'Bandingkan'), h('select', { value: s.months, onChange: e => this.setState({ months: Number(e.target.value) }, () => this.load()) }, [2, 3, 4, 6, 9, 12].map(v => h('option', { key: v, value: v }, v + ' bulan')))));
      return h(SlideDialog, { title: 'Slide MTTR B.1 per Severity', controls, loading: s.loading, error: s.error, svg: s.payload ? mttrSvg(s.payload) : '', filename: `MTTR-B1-Severity_${s.end}.png`, onClose: this.props.onClose });
    }
  }

  // Keterangan week & filter di atas gambar slide Productivity.
  const isoWeek = d => { const t = new Date(d + 'T00:00:00Z'), thu = new Date(t); thu.setUTCDate(t.getUTCDate() + 3 - ((t.getUTCDay() + 6) % 7)); const y = thu.getUTCFullYear(), j4 = new Date(Date.UTC(y, 0, 4)); j4.setUTCDate(j4.getUTCDate() - ((j4.getUTCDay() + 6) % 7)); return { y, w: Math.round((thu - j4) / 6048e5) + 1 }; };
  const weekSpan = (from, to) => { if (!from || !to) return null; const a = new Date(from + 'T00:00:00Z'), b = new Date(to + 'T00:00:00Z'); if (a.getUTCDay() !== 1 || b.getUTCDay() !== 0) return null; const x = isoWeek(from), y = isoWeek(to); return { x, y }; };
  const shortDay = d => new Date(d + 'T00:00:00Z').toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const weekTag = (from, to) => { const k = weekSpan(from, to); return k ? (k.x.w === k.y.w ? `W${k.x.w}-${k.x.y}` : `W${k.x.w}-W${k.y.w}-${k.y.y}`) : `${from}_${to}`; };
  const damageTag = f => f && f.damage ? '_' + f.damage.split(',').map(x => x.split(/[ &/]/)[0]).join('-') : '';
  // Rentang pembanding: periode sama panjang tepat sebelum rentang terpilih (week sebelumnya).
  const prevRange = (from, to) => { if (!from || !to) return null; const a = Date.parse(from + 'T00:00:00Z'), b = Date.parse(to + 'T00:00:00Z'), len = b - a + 864e5, iso = t => new Date(t).toISOString().slice(0, 10); return { from: iso(a - len), to: iso(a - 864e5) }; };
  const rangeName = (from, to) => { const k = weekSpan(from, to); return k ? (k.x.w === k.y.w ? `W${k.x.w}` : `W${k.x.w}–${k.y.w}`) : shortDay(from) + ' – ' + shortDay(to); };
  const picCaption = (p, regions) => { const f = p.filters || {}, k = weekSpan(p.dateFrom, p.dateTo), parts = [];
    parts.push((k ? (k.x.w === k.y.w ? `Week ${k.x.w}` : `Week ${k.x.w}–${k.y.w}`) + ' · ' : '') + shortDay(p.dateFrom) + ' – ' + shortDay(p.dateTo));
    parts.push('Kerusakan: ' + (f.damage ? f.damage.split(',').join(', ') : 'Semua'));
    if (f.regional) parts.push(regionLabel(f.regional)); else if (regions && regions.length < 3) parts.push(regions.map(regionLabel).join(', '));
    if (f.nop) parts.push('NOP ' + f.nop); if (f.search) parts.push('Cari: ' + f.search);
    return parts.join('   |   '); };

  /* Productivity: memuat hierarchy (MBP + TS) untuk rentang tanggal yang dipilih. */
  class ProductivitySlideDialog extends React.Component {
    constructor(props) { super(props); this.state = { payload: null, loading: true, error: '', hidden: [] }; }
    async componentDidMount() {
      try {
        // clean=1: slide harus bersih dari PIC MBP+TS ganda dan RH anomali (lihat server/productivity.js).
        const load = async (role, from = this.props.dateFrom, to = this.props.dateTo) => { const f = this.props.filters || {}, q = new URLSearchParams({ date_from: from || '', date_to: to || '', clean: '1', ...(role ? { role } : {}) }); for (const k of ['damage', 'regional', 'nop', 'search']) if (f[k]) q.set(k, f[k]); const response = await fetch('/api/productivity/hierarchy?' + q, { cache: 'no-store' }), data = await response.json(); if (!response.ok) throw new Error(data.detail || 'Data slide Productivity gagal dimuat.'); return data; };
        const prev = prevRange(this.props.dateFrom, this.props.dateTo);
        const [all, mbp, ts, before] = await Promise.all([load(''), load('MBP'), load('TS'), prev ? load('', prev.from, prev.to).catch(() => null) : null]);
        this.setState({ payload: { all, mbp, ts, before, prev }, loading: false });
      } catch (e) { this.setState({ error: e.message, loading: false }); }
    }
    render() {
      const h = React.createElement, s = this.state, p = this.props;
      // Regional yang ditampilkan bisa dipilih manual; grafik dan tabel ikut tersaring.
      const all = s.payload ? s.payload.all.regions.map(r => r.regional) : [], keep = r => !s.hidden.includes(r.regional);
      const pick = d => d && { ...d, regions: (d.regions || []).filter(keep), nops: (d.nops || []).filter(keep) };
      const toggle = reg => { const hidden = s.hidden.includes(reg) ? s.hidden.filter(x => x !== reg) : [...s.hidden, reg]; if (hidden.length < all.length) this.setState({ hidden }); };
      const controls = all.length ? h('label', null, h('span', null, 'Regional'), h('span', { style: { display: 'inline-flex', gap: 10, flexWrap: 'wrap' } }, all.map(reg => h('label', { key: reg, style: { display: 'inline-flex', flexDirection: 'row', alignItems: 'center', gap: 6, fontWeight: 500 } }, h('input', { type: 'checkbox', style: { width: 16, height: 16, minHeight: 0, padding: 0, margin: 0 }, checked: !s.hidden.includes(reg), onChange: () => toggle(reg) }), regionLabel(reg))))) : null;
      const suffix = s.hidden.length ? '_' + all.filter(r => !s.hidden.includes(r)).map(r => r.split('_')[0]).join('-') : '';
      return h(SlideDialog, { title: 'Image Slide Productivity PIC MBP & TS', controls, loading: s.loading, error: s.error, svg: s.payload ? picDashboardSvg(pick(s.payload.all), pick(s.payload.mbp), pick(s.payload.ts), { title: 'Productivity PIC · ' + ((p.filters || {}).damage ? (p.filters.damage.split(',').join(', ')) : 'Semua Jenis Kerusakan'), caption: picCaption(p, all.filter(r => !s.hidden.includes(r))), before: s.payload.before ? pick(s.payload.before) : null, beforeName: s.payload.prev ? rangeName(s.payload.prev.from, s.payload.prev.to) : '', damage: (p.filters || {}).damage || '', role: (p.filters || {}).role }) : '', filename: `Productivity-PIC_${weekTag(p.dateFrom, p.dateTo)}${suffix}${damageTag(p.filters)}.png`, onClose: p.onClose });
    }
  }

  window.ProductivitySlideDialog = ProductivitySlideDialog;
  window.A1Slide = { mttrSvg, picChartsSvg, tableSvg, toPng, copyPng, downloadPng, monthLabel, SlideDialog, num };
  window.MttrSlideDialog = MttrSlideDialog;
})();
