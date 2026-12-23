var __defProp2 = Object.defineProperty;
var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField2 = (obj, key, value) => __defNormalProp2(obj, typeof key !== "symbol" ? key + "" : key, value);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const React = window.React;
const ReactDOM = window.ReactDOM;
// A failed or stale lazy-loaded module must never be passed directly to React.
// React error #130 is otherwise raised when a global component is undefined.
const EmptyRuntimeModule = () => null;
const runtimeComponent = (name, fallback = EmptyRuntimeModule) => typeof window[name] === "function" ? window[name] : fallback;
// Final protection for every local and lazy module. A missing component used
// to reach React directly and caused the opaque production invariant #130.
// Keep the application alive and emit an actionable console message instead.
const createElementSafely = React.createElement.bind(React);
const missingElementWarnings = new Set();
React.createElement = (type, ...args) => {
  if (type == null) {
    const key = String(type);
    if (!missingElementWarnings.has(key)) {
      missingElementWarnings.add(key);
      console.error("[A1] Komponen halaman belum dimuat. Periksa seluruh file web/static pada deployment, lalu reload halaman.");
    }
    return createElementSafely(EmptyRuntimeModule, ...args);
  }
  return createElementSafely(type, ...args);
};
const ICON_PATHS = {
  Activity: ['<path d="M3 12h4l2-7 4 14 2-7h6"/>'],
  BarChart3: ['<path d="M3 3v18h18"/>', '<path d="M7 16v-4M12 16V8M17 16V5"/>'],
  CalendarDays: ['<rect x="3" y="5" width="18" height="16"/>', '<path d="M16 3v4M8 3v4M3 10h18"/>'],
  Check: ['<path d="m5 12 4 4L19 6"/>'],
  ChevronDown: ['<path d="m6 9 6 6 6-6"/>'],
  ChevronRight: ['<path d="m9 18 6-6-6-6"/>'],
  Clipboard: ['<rect x="8" y="8" width="12" height="12"/>', '<path d="M16 8V4H4v12h4"/>'],
  Download: ['<path d="M12 3v12"/>', '<path d="m7 10 5 5 5-5"/>', '<path d="M5 21h14"/>'],
  FileSpreadsheet: ['<rect x="3" y="3" width="18" height="18"/>', '<path d="M8 3v18M3 9h18M3 15h18"/>'],
  Filter: ['<path d="M4 5h16l-6 7v5l-4 2v-7z"/>'],
  RefreshCw: ['<path d="M20 6v5h-5"/>', '<path d="M4 18v-5h5"/>', '<path d="M18.5 9A7 7 0 0 0 6 6.5L4 9M5.5 15A7 7 0 0 0 18 17.5l2-2.5"/>'],
  Settings2: ['<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4"/>', '<circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="14" cy="18" r="2"/>'],
  Share2: ['<circle cx="18" cy="5" r="3"/>', '<circle cx="6" cy="12" r="3"/>', '<circle cx="18" cy="19" r="3"/>', '<path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>'],
  Trash2: ['<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v5M14 11v5"/>'],
  TrendingDown: ['<path d="m3 7 6 6 4-4 8 8"/>', '<path d="M15 17h6v-6"/>'],
  TrendingUp: ['<path d="m3 17 6-6 4 4 8-8"/>', '<path d="M15 7h6v6"/>'],
  Upload: ['<path d="M12 16V4"/>', '<path d="m7 9 5-5 5 5"/>', '<path d="M5 20h14"/>'],
  X: ['<path d="M6 6l12 12M18 6 6 18"/>']
};
function SvgIcon({ name, size = 16, className = "" }) {
  return /* @__PURE__ */ React.createElement("svg", { className, width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "square", strokeLinejoin: "miter", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: (ICON_PATHS[name] || []).join("") } });
}
const Activity = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "Activity", ...p });
const BarChart3 = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "BarChart3", ...p });
const CalendarDays = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "CalendarDays", ...p });
const Check = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "Check", ...p });
const ChevronDown = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "ChevronDown", ...p });
const ChevronRight = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "ChevronRight", ...p });
const Clipboard = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "Clipboard", ...p });
const Download = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "Download", ...p });
const FileSpreadsheet = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "FileSpreadsheet", ...p });
const Filter = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "Filter", ...p });
const RefreshCw = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "RefreshCw", ...p });
const Settings2 = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "Settings2", ...p });
const Share2 = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "Share2", ...p });
const Trash2 = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "Trash2", ...p });
const TrendingDown = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "TrendingDown", ...p });
const TrendingUp = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "TrendingUp", ...p });
const Upload = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "Upload", ...p });
const X = (p) => /* @__PURE__ */ React.createElement(SvgIcon, { name: "X", ...p });
const RUN_KEY = "kpi-a1-run-id";
const PROMPT_KEY = "kpi-a1-custom-prompt-single-period";
const CATEGORY_COLORS = { IS: "#92D050", BS: "#00B050", B: "#00B0F0", C: "#FFC000", K: "#C00000" };
const SCALE = { min: [248, 105, 107], mid: [255, 235, 132], max: [99, 190, 123] };
async function api(url, options) {
  const response = await fetch(url, options);
  if (response.ok) {
    const payload = await response.json();
    if ((options == null ? void 0 : options.method) === "POST" && (url.endsWith("/upload") || url.includes("/sources/"))) {
      window.dispatchEvent(new Event("pm-data-uploaded"));
      try {
        localStorage.setItem("pm-upload-revision", String(Date.now()));
      } catch (e) {
      }
    }
    return payload;
  }
  let message = `Request gagal (${response.status})`;
  try {
    message = (await response.json()).detail || message;
  } catch (e) {
  }
  throw new Error(message);
}
const getConfig = () => api("/api/config");
const createRun = () => api("/api/runs", { method: "POST" });
const getRun = (id) => api(`/api/runs/${id}`);
const isMissingRunError = (error) => /run tidak ditemukan|request gagal \(404\)/i.test(String((error == null ? void 0 : error.message) || error || ""));
const getDashboard = (id, region = "", nop = "", baselineRunId = "") => {
  const params = new URLSearchParams();
  if (region) params.set("region", region);
  if (nop) params.set("nop", nop);
  if (baselineRunId) params.set("baseline_run_id", baselineRunId);
  return api(`/api/runs/${id}/dashboard${params.size ? `?${params}` : ""}`);
};
const getHistory = (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.day) params.set("day", filters.day);
  if (filters.month) params.set("month", filters.month);
  if (filters.year) params.set("year", filters.year);
  return api(`/api/history${params.size ? `?${params}` : ""}`);
};
async function getKpiExport(id, region = "", nop = "") {
  var _a;
  const params = new URLSearchParams();
  if (region) params.set("region", region);
  if (nop) params.set("nop", nop);
  const response = await fetch(`/api/runs/${id}/export.xlsx${params.size ? `?${params}` : ""}`);
  if (!response.ok) {
    let message = `Export gagal (${response.status})`;
    try {
      message = (await response.json()).detail || message;
    } catch (e) {
    }
    throw new Error(message);
  }
  const disposition = response.headers.get("content-disposition") || "";
  const filename = ((_a = disposition.match(/filename="?([^";]+)"?/i)) == null ? void 0 : _a[1]) || `kpi-${id}.xlsx`;
  return { blob: await response.blob(), filename };
}
const generateReport = (id, prompt, region = "", nop = "", analysis = null) => api(`/api/runs/${id}/report`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prompt, region: region || null, nop: nop || null, analysis })
});
async function uploadKpi(id, file, date, reportingType = "current") {
  const form = new FormData();
  form.append("file", file);
  form.append("upload_date", date);
  form.append("reporting_type", reportingType);
  return api(`/api/runs/${id}/upload`, { method: "POST", body: form });
}
async function uploadKpiCategoryExport(file, date) {
  const form = new FormData();
  form.append("file", file);
  form.append("upload_date", date);
  const result = await api("/api/kpi-category-export", { method: "POST", body: form });
  window.dispatchEvent(new Event("kpi-category-uploaded"));
  return result;
}
const getKpiCategoryExport = ({ runId, region, nop, periods } = {}) => {
  const params = new URLSearchParams();
  if (runId) params.set("run_id", runId);
  if (region) params.set("region", region);
  if (nop) params.set("nop", nop);
  if (periods && periods.length) params.set("periods", periods.join(","));
  return api(`/api/kpi-category-export${params.size ? `?${params}` : ""}`);
};
const PAGE_ASSETS = {
  productivity: { styles: ["/static/productivity.css?v=20261218-slidebare"], scripts: ["/static/productivity.js?v=20261218-slidebare"] },
  "preventive-dashboard": { styles: ["/static/pm-site.css?v=20261105-asset-integrity"] },
  "preventive-punchlist": { styles: ["/static/pm-punchlist.css?v=20261106-pagination-spread-v1"] },
  "preventive-site": { styles: ["/static/pm-site.css?v=20261105-asset-integrity"], scripts: ["/static/pm-site.js?v=20261105-asset-integrity"] },
  "preventive-genset": { styles: ["/static/pm-site.css?v=20261105-asset-integrity", "/static/pm-genset.css?v=20261105-asset-integrity"], scripts: ["/static/pm-site.js?v=20261105-asset-integrity", "/static/pm-genset.js?v=20261105-asset-integrity"] },
  rca: { styles: ["/static/rca.css?v=20261105-asset-integrity", "/static/rca-template.css?v=20261105-asset-integrity", "/static/rca-typography.css?v=20261105-asset-integrity"], scripts: ["/static/rca.js?v=20261105-asset-integrity"] },
  "improvement-sumbagsel": { styles: ["/static/improvement-sumbagsel.css?v=20261106-pm-visual-style-v4"], scripts: ["/static/improvement-sumbagsel.js?v=20261109-shared-sync"] }
};
const PAGE_MODULES = {
  productivity: ["ProductivityWorkspace"],
  "preventive-site": ["PMSiteModule"],
  "preventive-genset": ["PMSiteModule", "PMGensetWorkspace"],
  rca: ["RCAWorkspace"],
  "improvement-sumbagsel": ["SumbagselImprovement"]
};
const loadedPageAssets = new Map();
const loadStylesheet = (href) => new Promise((resolve, reject) => {
  const absoluteHref = new URL(href, window.location.href).href;
  if ([...document.styleSheets].some((sheet) => sheet.href === absoluteHref)) return resolve();
  const existing = [...document.querySelectorAll("link[rel='stylesheet']")].find((link) => link.href === absoluteHref);
  if (existing) {
    if (existing.dataset.a1Loaded === "true") return resolve();
    if (existing.dataset.a1Failed === "true") existing.remove();
    else {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", () => reject(new Error(`Gagal memuat ${href}`)), { once: true });
      return;
    }
  }
  const link = document.createElement("link");
  link.rel = "stylesheet"; link.href = href;
  link.onload = () => { link.dataset.a1Loaded = "true"; resolve(); };
  link.onerror = () => { link.dataset.a1Failed = "true"; link.remove(); reject(new Error(`Gagal memuat ${href}`)); };
  document.head.appendChild(link);
});
const loadScript = (src) => new Promise((resolve, reject) => {
  const absoluteSrc = new URL(src, window.location.href).href;
  const existing = [...document.scripts].find((script) => script.src === absoluteSrc);
  if (existing) {
    if (existing.dataset.a1Loaded === "true") return resolve();
    if (existing.dataset.a1Failed === "true") existing.remove();
    else {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", () => reject(new Error(`Gagal memuat ${src}`)), { once: true });
      return;
    }
  }
  const script = document.createElement("script");
  script.src = src; script.async = true;
  script.onload = () => { script.dataset.a1Loaded = "true"; resolve(); };
  script.onerror = () => { script.dataset.a1Failed = "true"; script.remove(); reject(new Error(`Gagal memuat ${src}`)); };
  document.body.appendChild(script);
});
const loadPageAssets = (page) => {
  const assets = PAGE_ASSETS[page];
  if (!assets) return Promise.resolve();
  if (!loadedPageAssets.has(page)) {
    const request = Promise.all((assets.styles || []).map(loadStylesheet)).then(async () => {
      for (const script of assets.scripts || []) await loadScript(script);
      const missing = (PAGE_MODULES[page] || []).filter((name) => typeof window[name] !== "function" || window[name].__a1Placeholder);
      if (missing.length) throw new Error(`Modul halaman belum tersedia: ${missing.join(", ")}. Muat ulang halaman setelah semua file deployment diperbarui.`);
    });
    loadedPageAssets.set(page, request);
    request.catch(() => loadedPageAssets.delete(page));
  }
  return loadedPageAssets.get(page);
};
const preventiveQueryParams = (filters = {}, maintenanceType = "") => {
  const params = new URLSearchParams();
  if (filters.dateFrom) params.set("date_from", filters.dateFrom);
  if (filters.dateTo) params.set("date_to", filters.dateTo);
  if (filters.regional) params.set("regional", filters.regional);
  if (filters.nop) params.set("nop", filters.nop);
  if (filters.siteId) params.set("site_id", filters.siteId);
  if (filters.search) params.set("search", filters.search);
  if (filters.status) params.set("status", filters.status);
  if (filters.pic) params.set("pic", filters.pic);
  if (filters.interval) params.set("interval", filters.interval);
  if (filters.typePower) params.set("type_power", filters.typePower);
  if (filters.scopeItem) params.set("scope_item", filters.scopeItem);
  if (filters.scheduleState) params.set("schedule_state", filters.scheduleState);
  if (filters.needsAttention) params.set("needs_attention", filters.needsAttention);
  if (maintenanceType || filters.maintenanceType) params.set("maintenance_type", maintenanceType || filters.maintenanceType);
  return params;
};
const getPreventiveDashboard = (filters = {}, maintenanceType = "") => {
  const params = preventiveQueryParams(filters, maintenanceType);
  return api(`/api/preventive/dashboard${params.size ? `?${params}` : ""}`);
};
async function getPreventiveProgressExport(filters = {}) {
  const response = await fetch(`/api/preventive/dashboard/export.xlsx?${preventiveQueryParams(filters)}`);
  if (!response.ok) throw new Error(`Export Excel gagal (${response.status})`);
  const disposition = response.headers.get("content-disposition") || "";
  const filename = (disposition.match(/filename="?([^";]+)"?/i) || [])[1] || "Progress-PM.xlsx";
  return { blob: await response.blob(), filename };
}
async function uploadPreventive(file, date, page = "dashboard") {
  const form = new FormData();
  form.append("file", file);
  form.append("upload_date", date);
  form.append("upload_page", page);
  return api("/api/preventive/upload", { method: "POST", body: form });
}
function formatNumber(value, digits = 2) {
  if (value === null || value === void 0 || Number.isNaN(Number(value))) return "-";
  return new Intl.NumberFormat("id-ID", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(Number(value));
}
function formatWeight(value) {
  if (value === null || value === void 0) return "";
  return Number.isInteger(Number(value)) ? String(Number(value)) : String(value).replace(".", ",");
}
function shortDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(/* @__PURE__ */ new Date(`${value}T00:00:00`));
}
function shortDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hour12: false }).format(date) + " WIB";
}
function wibDateTime(value, fallbackDate) {
  const date = value ? new Date(value) : null;
  if (date && !Number.isNaN(date.getTime())) return new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(date).replace(",", "") + " WIB";
  return fallbackDate ? shortDate(fallbackDate) : "-";
}
function excelDateLabel(value) {
  if (!value) return "-";
  const date = /* @__PURE__ */ new Date(`${value}T00:00:00`);
  const month = new Intl.DateTimeFormat("en-US", { month: "short" }).format(date);
  return `${month}-${String(date.getDate()).padStart(2, "0")}`;
}
function compactNop(value) {
  return String(value || "").replace(/^NOP\s+/i, "");
}
function deltaText(value) {
  return `${Number(value) >= 0 ? "+" : ""}${formatNumber(value)}`;
}
function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  if (!sorted.length) return 0;
  const m = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[m] : (sorted[m - 1] + sorted[m]) / 2;
}
function mix(a, b, t) {
  return a.map((v, i) => Math.round(v + (b[i] - v) * t));
}
function rgb(v) {
  return `rgb(${v[0]},${v[1]},${v[2]})`;
}
function heatColor(value, values) {
  const numeric = values.filter((v) => typeof v === "number" && Number.isFinite(v));
  if (typeof value !== "number" || !numeric.length) return "#fff";
  const min = Math.min(...numeric), max = Math.max(...numeric), mid = median(numeric);
  if (max === min) return rgb(SCALE.mid);
  if (value <= mid) return rgb(mix(SCALE.min, SCALE.mid, mid === min ? 1 : (value - min) / (mid - min)));
  return rgb(mix(SCALE.mid, SCALE.max, max === mid ? 1 : (value - mid) / (max - mid)));
}
function todayIso() {
  const d = /* @__PURE__ */ new Date();
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function currentMonthIso() {
  return todayIso().slice(0, 7);
}
function firstDayOfCurrentMonth() {
  return `${currentMonthIso()}-01`;
}
function preventiveMonthRange(month = currentMonthIso()) {
  if (!/^\d{4}-\d{2}$/.test(String(month))) return { month: currentMonthIso(), dateFrom: firstDayOfCurrentMonth(), dateTo: todayIso() };
  const [year, value] = month.split("-").map(Number);
  const last = new Date(Date.UTC(year, value, 0)).getUTCDate();
  return { month, dateFrom: `${month}-01`, dateTo: `${month}-${String(last).padStart(2, "0")}` };
}
function defaultPreventiveFilters(month = currentMonthIso()) {
  return { ...preventiveMonthRange(month), regional: "", nop: "", siteId: "", search: "", status: "", pic: "", interval: "", typePower: "", scopeItem: "", scheduleState: "", maintenanceType: "", needsAttention: "", insightMetric: "approved" };
}
function monthLabel(value) {
  if (!value) return "-";
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
}
function inferDateFromFilename(name) {
  const raw = String(name || "");
  let match = raw.match(/(20\d{2})(0[1-9]|1[0-2])([0-2]\d|3[01])/);
  if (match) return `${match[1]}-${match[2]}-${match[3]}`;
  match = raw.match(/(20\d{2})[-_](0[1-9]|1[0-2])[-_]([0-2]\d|3[01])/);
  if (match) return `${match[1]}-${match[2]}-${match[3]}`;
  return todayIso();
}
function mergeRangeDashboards(dashboards, dates = []) {
  const latest = dashboards[dashboards.length - 1];
  if (!latest) return null;
  const nops = dashboards.flatMap((dashboard, dashboardIndex) => dashboard.dataset.nops.map((item, itemIndex) => ({
    ...item,
    date: dates[dashboardIndex] || dashboard.dataset.date,
    entryKey: `${dates[dashboardIndex] || dashboard.dataset.date}-${item.name}-${dashboardIndex}-${itemIndex}`
  })));
  return { ...latest, dataset: { ...latest.dataset, nops } };
}
class HoverDetail extends React.Component {
  constructor(props) {
    super(props);
    this.state = { position: null };
    this.show = this.show.bind(this);
    this.hide = this.hide.bind(this);
  }
  show(event) {
    const text = this.props.text;
    if (!text) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const boxWidth = Math.min(480, Math.max(280, window.innerWidth - 24));
    const left = Math.min(Math.max(12, rect.left), Math.max(12, window.innerWidth - boxWidth - 12));
    const showAbove = rect.bottom + 220 > window.innerHeight && rect.top > 220;
    this.setState({ position: showAbove ? { left, bottom: window.innerHeight - rect.top + 8 } : { left, top: rect.bottom + 8 } });
  }
  hide() {
    this.setState({ position: null });
  }
  exportImage(groups) {
    const canvas = document.createElement("canvas"), width = 1600, height = 900, context = canvas.getContext("2d"), palette = { K: "#C00000", C: "#FFC000", B: "#1683BA", BS: "#13C66B" }, labels = { K: "Kurang", C: "Cukup", B: "Baik", BS: "Baik Sekali" };
    canvas.width = width; canvas.height = height; context.fillStyle = "#FFFFFF"; context.fillRect(0, 0, width, height);
    context.fillStyle = "#173E68"; context.font = "700 34px Arial"; context.fillText("REKAP DISTRIBUSI KATEGORI KPI", 80, 76);
    context.fillStyle = "#64758B"; context.font = "22px Arial"; context.fillText("Satu NOP dihitung sekali berdasarkan upload terakhir pada filter aktif", 80, 112);
    const rows = groups.map((group) => { const counts = { K: 0, C: 0, B: 0, BS: 0 }; group.bars.forEach((bar) => Object.keys(counts).forEach((key) => counts[key] += Number(bar.counts[key] || 0))); return { name: group.name, counts, total: Object.values(counts).reduce((sum, value) => sum + value, 0) }; }).filter((row) => row.total);
    const baseline = 700, chartHeight = 430, startX = 140, chartWidth = width - 260, barWidth = Math.min(250, Math.max(140, chartWidth / Math.max(rows.length, 1) * .48));
    context.strokeStyle = "#CBD5E1"; context.lineWidth = 2; context.beginPath(); context.moveTo(80, baseline); context.lineTo(width - 80, baseline); context.stroke();
    rows.forEach((row, index) => { const x = startX + (index + .5) * chartWidth / rows.length - barWidth / 2; let y = baseline; ["K", "C", "B", "BS"].forEach((key) => { const value = row.counts[key], h = chartHeight * value / row.total; if (!value) return; y -= h; context.fillStyle = palette[key]; context.fillRect(x, y, barWidth, h); if (h > 28) { context.fillStyle = "#FFFFFF"; context.font = "700 22px Arial"; context.textAlign = "center"; context.fillText(String(value), x + barWidth / 2, y + h / 2 + 8); } }); context.fillStyle = "#334155"; context.font = "700 20px Arial"; context.textAlign = "center"; context.fillText(row.name, x + barWidth / 2, baseline + 40); context.font = "18px Arial"; context.fillText(`${row.total} NOP`, x + barWidth / 2, baseline + 70); });
    context.textAlign = "left"; let legendX = 80; Object.keys(labels).forEach((key) => { context.fillStyle = palette[key]; context.fillRect(legendX, 790, 22, 22); context.fillStyle = "#475569"; context.font = "18px Arial"; context.fillText(labels[key], legendX + 32, 808); legendX += 220; });
    canvas.toBlob((blob) => { if (blob) downloadBlob(blob, `Rekap-Kategori-KPI-${todayIso()}.png`); }, "image/png");
  }
  render() {
    const { text, children, className = "" } = this.props;
    return /* @__PURE__ */ React.createElement("div", { className: `hover-detail-trigger ${className}`, onMouseEnter: this.show, onMouseLeave: this.hide, onFocus: this.show, onBlur: this.hide, tabIndex: text ? 0 : void 0 }, children, this.state.position && ReactDOM.createPortal(/* @__PURE__ */ React.createElement("div", { className: "hover-detail-box", role: "tooltip", style: this.state.position }, text), document.body));
  }
}
function Sidebar({ activePage, preventiveOpen, onPage, onTogglePreventive }) {
  var _a, _b, _c, _d;
  const h = React.createElement;
  const menu = (page, label) => h("button", { onClick: () => onPage(page), className: `sidebar-nav-button sidebar-sub-item flex h-[42px] items-center gap-2 text-left text-xs font-semibold ${activePage === page ? "is-active" : ""}` }, h(ChevronRight, { size: 14, className: `sidebar-arrow ${activePage === page ? "is-open" : ""}` }), h("span", null, label));
  return h(
    "aside",
    { className: "sidebar-shell fixed left-0 top-0 z-40 h-screen w-[250px] text-white" },
    h(
      "nav",
      { className: "py-2" },
      h("button", { onClick: () => onPage("ekpi"), className: `sidebar-nav-button sidebar-main-item flex h-[42px] items-center text-left text-xs font-semibold ${activePage === "ekpi" ? "is-active" : ""}` }, h("span", null, "eKPI Automation")),
      h("button", { onClick: () => onPage("data-upload"), className: `sidebar-nav-button sidebar-main-item flex h-[42px] items-center text-left text-xs font-semibold ${activePage === "data-upload" ? "is-active" : ""}` }, h("span", null, "Data Upload")),
      h("button", { onClick: onTogglePreventive, "aria-expanded": preventiveOpen, className: `sidebar-nav-button sidebar-main-item flex h-[42px] items-center gap-2 text-left text-xs font-semibold ${preventiveOpen ? "is-active" : ""}` }, h(ChevronRight, { size: 15, className: `sidebar-arrow ${preventiveOpen ? "is-open" : ""}` }), h("span", null, "Preventive Management")),
      preventiveOpen && h("div", { className: "sidebar-subnav py-1" }, menu("preventive-dashboard", "Dashboard"), menu("preventive-site", "PM Site"), menu("preventive-punchlist", "PM Punchlist"), menu("preventive-genset", "PM Genset")),
      h("button", { onClick: () => onPage("improvement-sumbagsel"), className: `sidebar-nav-button sidebar-main-item flex h-[42px] items-center text-left text-xs font-semibold ${activePage === "improvement-sumbagsel" ? "is-active" : ""}` }, h("span", null, "Improvement Sumbagsel")),
      h("button", { onClick: () => onPage("productivity"), className: `sidebar-nav-button sidebar-main-item flex h-[42px] items-center text-left text-xs font-semibold ${activePage === "productivity" ? "is-active" : ""}` }, h("span", null, "Productivity PIC")),
      h("button", { onClick: () => onPage("rca"), className: `sidebar-nav-button sidebar-main-item flex h-[42px] items-center text-left text-xs font-semibold ${activePage === "rca" ? "is-active" : ""}` }, h("span", null, "RCA Alarm Down"))
    ),
    h(
      "div",
      { className: "sidebar-links-bottom" },
      h("a", { href: "https://simulatorkpi.3e-sumatera.com/", target: "_blank", rel: "noreferrer", className: "sidebar-nav-button sidebar-main-item sidebar-external flex min-h-[48px] items-center justify-between text-left text-xs font-semibold" }, h("span", null, "Simulator Recon KPI"), h("small", null, "HYPERLINK \u2197")),
      h("a", { href: "https://cdsticketing.3e-sumatera.com/", target: "_blank", rel: "noreferrer", className: "sidebar-nav-button sidebar-main-item sidebar-external flex min-h-[48px] items-center justify-between text-left text-xs font-semibold" }, h("span", null, "CDS Monitoring"), h("small", null, "HYPERLINK \u2197"))
    ),
    activePage === "data-upload" && ReactDOM.createPortal(h("div", { className: "data-upload-page" }, h(MasterSiteUploadSection, { revision: (_a = window.UploadCenterBridge) == null ? void 0 : _a.revision, onImported: (_b = window.UploadCenterBridge) == null ? void 0 : _b.onImported, onUploadKpi: (_c = window.UploadCenterBridge) == null ? void 0 : _c.onUploadKpi, onUploadPreventive: (_d = window.UploadCenterBridge) == null ? void 0 : _d.onUploadPreventive })), document.body)
  );
}
async function getImprovementExport(id, region = "", nop = "", dateFrom = "", dateTo = "") {
  var _a;
  const params = new URLSearchParams();
  if (region) params.set("region", region);
  if (nop) params.set("nop", nop);
  if (dateFrom) params.set("date_from", dateFrom);
  if (dateTo) params.set("date_to", dateTo);
  const response = await fetch(`/api/runs/${id}/mttr-boosting/export.xlsx?${params}`);
  if (!response.ok) {
    let message = `Export gagal (${response.status})`;
    try {
      message = (await response.json()).detail || message;
    } catch (e) {
    }
    throw new Error(message);
  }
  const disposition = response.headers.get("content-disposition") || "", filename = ((_a = disposition.match(/filename="?([^";]+)"?/i)) == null ? void 0 : _a[1]) || `Peningkatan-KPI-B-${dateFrom || id}-${dateTo || dateFrom}.xlsx`;
  return { blob: await response.blob(), filename };
}
async function uploadTicketSummary(id, nop, file) {
  const form = new FormData();
  form.append("file", file);
  form.append("nop", nop);
  return api(`/api/runs/${id}/ticket-summary`, { method: "POST", body: form });
}
class UploadHistoryButton extends React.Component {
  constructor(props) {
    super(props);
    __publicField2(this, "close", () => this.setState({ open: false }, () => {
      var _a;
      return (_a = this.trigger) == null ? void 0 : _a.focus();
    }));
    __publicField2(this, "open", async () => {
      this.setState({ open: true, loading: true, error: "" }, () => {
        var _a;
        return (_a = this.dismiss) == null ? void 0 : _a.focus();
      });
      try {
        const result = await api(`/api/uploads?page=${this.props.page}`);
        this.setState({ items: result.items || [] });
      } catch (error) {
        this.setState({ error: error.message });
      } finally {
        this.setState({ loading: false });
      }
    });
    this.state = { open: false, loading: false, items: [], error: "" };
  }
  render() {
    const h = React.createElement, s = this.state, label = this.props.label;
    return h("div", { className: "pm-upload-history" }, h("button", { type: "button", className: "pm-upload-history-button"+(this.props.showLabel?" source-history-button":""), "aria-label": `Riwayat upload ${label}`, title: `Riwayat upload ${label}`, onClick: this.open, ref: (node) => this.trigger = node }, h(CalendarDays, { size: 17 }),this.props.showLabel?h("span",null,"Riwayat Upload"):null), s.open && h("div", { className: "pm-upload-history-overlay", onClick: (event) => {
      if (event.target === event.currentTarget) this.close();
    }, onKeyDown: (event) => {
      if (event.key === "Escape") this.close();
    } }, h("section", { role: "dialog", "aria-modal": true, "aria-label": `Riwayat upload ${label}`, className: "pm-upload-history-dialog" }, h("header", null, h("div", null, h("h3", null, `Riwayat upload ${label}`), h("p", null, "File tersimpan pada halaman ini")), h("button", { type: "button", "aria-label": "Tutup riwayat upload", onClick: this.close, ref: (node) => this.dismiss = node }, h(X, { size: 18 }))), s.loading ? h("p", { className: "pm-history-message", role: "status" }, "Memuat riwayat\u2026") : s.error ? h("p", { className: "pm-history-message", role: "alert" }, s.error) : s.items.length ? h("div", { className: "pm-history-table-scroll" }, h("table", null, h("thead", null, h("tr", null, h("th", null, "File upload"), h("th", null, "Waktu upload (WIB)"))), h("tbody", null, ...s.items.map((item) => {
      var _a, _b, _c, _d, _e;
      return h("tr", { key: item.upload_id || item.run_id }, h("td", null, item.filename || ((_b = (_a = item.history) == null ? void 0 : _a.upload) == null ? void 0 : _b.filename) || ((_c = item.history) == null ? void 0 : _c.file) || "Nama file belum tersedia"), h("td", null, wibDateTime(item.updated_at, item.upload_date || ((_e = (_d = item.history) == null ? void 0 : _d.upload) == null ? void 0 : _e.date) || item.date_end)));
    })))) : h("p", { className: "pm-history-message" }, "Belum ada upload tersimpan pada halaman ini."))));
  }
}
class MasterSiteUploadSection extends React.Component {
  constructor() {
    super(...arguments);
    __publicField2(this, "state", { kind: "master", drafts: {}, busy: false, items: [], loading: true, error: "", message: "" });
    __publicField2(this, "onStorage", (event) => {
      if (event.key === "pm-upload-revision") this.load();
    });
    __publicField2(this, "load", async () => {
      try {
        const data = await api("/api/data-freshness");
        this.setState({ items: data.items || [], loading: false, error: "" });
      } catch (error) {
        this.setState({ error: error.message, loading: false });
      }
    });
    __publicField2(this, "setDraft", (change) => {
      const kind = this.state.kind;
      this.setState((current) => ({ drafts: { ...current.drafts, [kind]: { ...current.drafts[kind], ...change } }, error: "", message: "" }));
    });
    __publicField2(this, "upload", async () => {
      var _a, _b;
      const kind = this.state.kind, draft = this.state.drafts[kind] || {};
      this.setState({ busy: true, error: "", message: "" });
      try {
        let result;
        if (kind === "ekpi") result = await this.props.onUploadKpi(draft.file, draft.date, draft.reportingType || "current");
        else if (kind === "kpi_category") result = await uploadKpiCategoryExport(draft.file, draft.date);
        else if (["dashboard", "genset", "site"].includes(kind)) result = await this.props.onUploadPreventive(kind, draft.file, draft.date);
        else {
          const form = new FormData();
          form.append("file", draft.file);
          form.append("upload_date", draft.date);
          result = await api("/api/pm-site/sources/" + kind, { method: "POST", body: form });
        }
        this.setState((current) => {
          var _a2;
          return { drafts: { ...current.drafts, [kind]: {} }, message: (((_a2 = result == null ? void 0 : result.row_count) == null ? void 0 : _a2.toLocaleString("id-ID")) || "File") + " berhasil disimpan dan data freshness diperbarui." };
        });
        await this.load();
        (_b = (_a = this.props).onImported) == null ? void 0 : _b.call(_a);
      } catch (error) {
        this.setState({ error: error.message });
      } finally {
        this.setState({ busy: false });
      }
    });
  }
  componentDidMount() {
    this.load();
    window.addEventListener("pm-data-uploaded", this.load);
    window.addEventListener("storage", this.onStorage);
  }
  componentWillUnmount() {
    window.removeEventListener("pm-data-uploaded", this.load);
    window.removeEventListener("storage", this.onStorage);
  }
  componentDidUpdate(previous) {
    if (previous.revision !== this.props.revision) this.load();
  }
  render() {
    const h=React.createElement,s=this.state,draft=s.drafts[s.kind]||{};
    const groups=[
      {name:'KPI',items:[['ekpi','eKPI Automation'],['kpi_category','SON L1 / SOMSA L0'],['kpi_b13_r01','KPIData B.1–B.3 R01'],['kpi_b13_r02','KPIData B.1–B.3 R02'],['kpi_b13_r10','KPIData B.1–B.3 R10']]},
      {name:'Preventive Management',items:[['dashboard','PM Punchlist'],['genset','PM Genset'],['site','PM Site']]},
      {name:'Referensi & Ticket',items:[['master','Master Site'],['ggr','GGR'],['inap','Ticket INAP'],['swfm','Ticket SWFM']]}
    ];
    const types=groups.flatMap(group=>group.items),label=types.find(([key])=>key===s.kind)[1],latest=s.items.find(item=>item.key===s.kind)?.latest;
    const dateLabel=value=>value&&/^\d{4}-\d{2}-\d{2}/.test(value)?value.slice(8,10)+'/'+value.slice(5,7)+'/'+value.slice(0,4):'—';
    const dateTime=value=>{const date=value?new Date(value):null;return date&&!Number.isNaN(date.getTime())?new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(date)+' WIB':dateLabel(value);};
    const svg=(name,size=20)=>h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:{upload:'M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4',file:'M14 2H5v20h14V7l-5-5Zm0 0v6h5M8 12h8m-8 4h8',chevron:'m9 5 7 7-7 7',down:'m6 9 6 6 6-6',check:'m5 12 4 4L19 6'}[name]}));
    const choose=kind=>this.setState({kind,error:'',message:''});
    const tabKey=(event,key)=>{const keys=types.map(([value])=>value),index=keys.indexOf(key);let next;if(['ArrowDown','ArrowRight'].includes(event.key))next=keys[(index+1)%keys.length];else if(['ArrowUp','ArrowLeft'].includes(event.key))next=keys[(index-1+keys.length)%keys.length];else if(event.key==='Home')next=keys[0];else if(event.key==='End')next=keys.at(-1);if(next&&!s.busy){event.preventDefault();this.setState({kind:next,error:'',message:''},()=>document.getElementById('source-tab-'+next)?.focus());}};
    const catalog=h('nav',{className:'source-catalog','aria-label':'Pilih jenis data'},
      h('p',{className:'source-catalog-title',id:'source-catalog-label'},'JENIS DATA'),h('select',{className:'source-mobile-kind','aria-labelledby':'source-catalog-label',value:s.kind,disabled:s.busy,onChange:event=>choose(event.target.value)},...groups.map(group=>h('optgroup',{key:group.name,label:group.name},...group.items.map(([key,name])=>h('option',{key,value:key},name))))),
      h('div',{className:'source-catalog-tabs',role:'tablist','aria-orientation':'vertical','aria-label':'Jenis data upload'},...groups.map(group=>h('div',{key:group.name,className:'source-catalog-group'},h('h3',null,group.name),...group.items.map(([key,name])=>h('button',{key,id:'source-tab-'+key,type:'button',role:'tab','aria-selected':key===s.kind,'aria-controls':'source-upload-panel',tabIndex:key===s.kind?0:-1,disabled:s.busy,onClick:()=>choose(key),onKeyDown:event=>tabKey(event,key)},h('span',null,name),key===s.kind?svg('chevron',14):null))))));
    const picker=h('div',{className:'source-file-field'},h('span',{className:'source-control-label'},'FILE EXCEL'),
      h('label',{className:'source-file-picker'+(draft.file?' has-file':''),'aria-disabled':s.busy},svg(draft.file?'file':'upload',30),
        h('span',{className:'source-picker-copy'},h('strong',{title:draft.file?.name||''},draft.file?.name||'Pilih file Excel'),h('small',null,draft.file?((draft.file.size/1024/1024).toLocaleString('id-ID',{maximumFractionDigits:2})+' MB · Klik untuk mengganti file'):'Klik untuk memilih file .xlsx')),
        h('input',{key:s.kind+'-'+Boolean(draft.file),type:'file',accept:s.kind==='ekpi'?'.xlsx,.xls':'.xlsx','aria-label':'File upload '+label,disabled:s.busy,onChange:event=>{const nextFile=event.target.files?.[0]||null;this.setDraft({file:nextFile,date:nextFile?(draft.reportingType==='closing_previous_month'?todayIso():inferDateFromFilename(nextFile.name)):draft.date});}})));
    const dateChange=event=>{if(event.target.value!==(this.state.drafts[this.state.kind]?.date||''))this.setDraft({date:event.target.value});};
    const dateField=h('label',{className:'source-date-field'},h('span',{className:'source-control-label'},'TANGGAL DATA'),h('input',{type:'date',className:'control','aria-label':'Tanggal data upload '+label,value:draft.date||'',disabled:s.busy,onInput:dateChange,onChange:dateChange}));
    const period=s.kind==='ekpi'?h('label',{className:'source-period-field'},h('span',{className:'source-control-label'},'JENIS PERIODE KPI'),h('select',{className:'control','aria-label':'Jenis periode KPI',value:draft.reportingType||'current',disabled:s.busy,onChange:event=>{const reportingType=event.target.value;this.setDraft({reportingType,date:reportingType==='closing_previous_month'?todayIso():draft.file?inferDateFromFilename(draft.file.name):draft.date});}},h('option',{value:'current'},'Bulan berjalan'),h('option',{value:'closing_previous_month'},'Closing bulan sebelumnya (H+1 tanpa batas)'))):null;
    const note=s.kind==='kpi_category'?'Menerima KPIData_SONL1 dan KPIData_SOMSAL0; file raw dapat memuat beberapa bulan sekaligus. Histori bulan lain tetap tersimpan.':s.kind==='ekpi'&&draft.reportingType==='closing_previous_month'?'Periode file Closing harus bulan sebelumnya. Tanggal data otomatis memakai hari ini dan dapat diubah untuk data historis.':null;
    const panel=h('div',{className:'source-upload-panel',id:'source-upload-panel',role:'tabpanel','aria-labelledby':'source-tab-'+s.kind},
      h('div',{className:'source-panel-heading'},h('div',null,h('p',{className:'source-overline'},'UPLOAD FILE'),h('h3',null,label)),h(UploadHistoryButton,{key:s.kind,page:s.kind,label,showLabel:true})),
      h('div',{className:'source-last-file'},h('span',{className:'source-last-icon'},svg('file',21)),h('div',null,h('span',{className:'source-control-label'},'FILE TERAKHIR'),h('strong',{title:latest?.filename||''},latest?.filename||'Belum ada file tersimpan'),h('small',null,latest?'Terakhir upload: '+dateLabel(latest.upload_date):'Pilih file pertama untuk jenis data ini.')),h('span',{className:'source-availability'+(latest?' is-available':'')},latest?'Tersedia':'Belum upload')),
      h('div',{className:'source-upload-form'},picker,h('div',{className:'source-fields-row'},dateField,period),note?h('p',{className:'source-upload-note'},note):null,
        s.error?h('p',{role:'alert',className:'source-upload-error'},s.error):null,
        h('div',{className:'source-submit-row'},h('p',null,(s.kind==='ekpi'?'Format .xlsx / .xls':'Format .xlsx')+' · Maksimal 150 MB'),h('button',{type:'button',className:'btn-primary',disabled:!draft.file||!draft.date||s.busy,onClick:this.upload},svg('upload',17),s.busy?'Mengunggah…':'Upload File'))),
      s.message?h('p',{role:'status',className:'source-upload-success'},svg('check',17),s.message):null);
    const available=s.items.filter(item=>item.latest).length;
    const freshness=h('details',{className:'corporate-panel data-freshness'},
      h('summary',null,h('div',null,h('h2',{className:'section-title'},'DATA FRESHNESS'),h('p',null,'Status file sumber dan waktu pembaruan')),h('span',{className:'freshness-summary-count'},s.loading?'Memuat status…':s.items.length?available+' dari '+s.items.length+' data tersedia':'Status belum tersedia'),svg('down',18)),
      h('div',{className:'freshness-grid'},...s.items.map(item=>h('article',{key:item.key,className:'freshness-item'},h('div',{className:'freshness-item-head'},h('strong',null,item.label),h('span',{className:'freshness-status '+(item.needs_upload?'needs-update':item.status==='Tanggal perlu validasi'?'invalid-date':'current')},item.status)),h('p',{className:'freshness-file',title:item.latest?.filename||''},item.latest?.filename||'Belum ada file tersimpan'),h('div',{className:'freshness-item-foot'},'Terakhir: '+dateTime(item.latest&&(item.latest.updated_at||item.latest.upload_date))),h('p',{className:'freshness-renewal '+(item.needs_update?'due':'')},item.renewal_label)))));
    return h('div',{className:'data-upload-workspace'},h('section',{className:'corporate-panel source-upload-section','aria-label':'Upload seluruh data'},h('header',null,h('h2',{className:'section-title'},'UPLOAD DATA'),h('p',null,'Pilih jenis data, tentukan file dan tanggal, lalu unggah.')),h('div',{className:'source-upload-layout'},catalog,panel)),freshness,this.props.children);
  }
}
function PreventiveUploadPanel({ file, date, busy, latest, onFile, onDate, onUpload, label = "Preventive", historyPage }) {
  return null;
  const display = file ? { filename: file.name, upload_date: date, row_count: null } : latest;
  return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel flex h-full min-h-[285px] flex-col p-5" }, /* @__PURE__ */ React.createElement("div", { className: "flex min-h-[72px] items-center border border-[#D8E0EA] bg-[#F7F9FC] px-3" }, /* @__PURE__ */ React.createElement("div", { className: "icon-box mr-3 flex h-10 w-10 items-center justify-center bg-[#087D4B] text-[10px] font-semibold text-white" }, "XLS"), /* @__PURE__ */ React.createElement("div", { className: "min-w-0 flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("p", { className: "truncate text-[11px] font-semibold text-[#26384F]" }, (display == null ? void 0 : display.filename) || `Belum ada file ${label} dipilih`), display && /* @__PURE__ */ React.createElement("span", { className: "status-ready" }, "Ready")), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-[10px] text-slate-400" }, display ? `${display.upload_date ? shortDate(display.upload_date) : "Tanggal otomatis"} \xB7 1 file ${label}` : `Pilih satu file ${label} untuk diproses`)), display && /* @__PURE__ */ React.createElement(Check, { size: 16, className: "text-[#0C8A5B]" })), /* @__PURE__ */ React.createElement("label", { className: "mt-3 grid h-[42px] cursor-pointer grid-cols-[92px_1fr] border border-[#D8E0EA] bg-white" }, /* @__PURE__ */ React.createElement("span", { className: "flex items-center justify-center border-r border-[#D8E0EA] bg-[#E9EEF4] text-[10px] font-semibold text-[#26384F]" }, "Choose File"), /* @__PURE__ */ React.createElement("span", { className: "flex min-w-0 items-center px-3 text-[10px] text-slate-400" }, /* @__PURE__ */ React.createElement("span", { className: "truncate" }, (file == null ? void 0 : file.name) || `Select ${label} file...`)), /* @__PURE__ */ React.createElement("input", { type: "file", accept: ".xlsx,.xls", onChange: (e) => {
    var _a;
    const selected = ((_a = e.target.files) == null ? void 0 : _a[0]) || null;
    onFile(selected);
    if (selected) onDate(inferDateFromFilename(selected.name));
  }, className: "hidden" })), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-right text-[9px] text-slate-400" }, "Format: .xlsx / .xls"), /* @__PURE__ */ React.createElement("div", { className: "mt-3 grid grid-cols-[92px_1fr] items-center gap-3" }, /* @__PURE__ */ React.createElement("label", { className: "text-[10px] font-semibold tracking-[.04em] text-[#53657A]" }, "UPLOAD DATE"), /* @__PURE__ */ React.createElement("input", { "aria-label": `Tanggal data upload ${label}`, type: "date", value: date || "", onChange: (e) => onDate(e.target.value), className: "control h-[38px] w-full px-3 text-[10px] font-semibold text-[#44556B]" })), /* @__PURE__ */ React.createElement("div", { className: "pm-upload-actions" }, React.createElement("button", { disabled: !file || !date || busy, onClick: onUpload, className: "btn-primary mt-3 flex h-[42px] w-full items-center justify-center gap-2 text-[10px] font-semibold tracking-[.04em] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:border-slate-300" }, busy ? /* @__PURE__ */ React.createElement(RefreshCw, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ React.createElement(Upload, { size: 14 }), " ", busy ? "UPLOADING..." : "UPLOAD FILE"), React.createElement(UploadHistoryButton, { page: historyPage || (label === "PM GENSET" ? "genset" : label === "PM SITE" ? "site" : "dashboard"), label: label === "Preventive" ? "Dashboard" : label })), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }));
}
function PreventiveSummaryCard({ label, value, detail, tone }) {
  const colors = { navy: "#173E68", green: "#0B8A5B", orange: "#E27B2B", red: "#D64B55" };
  return /* @__PURE__ */ React.createElement("div", { className: "corporate-panel min-h-[130px] border-t-[7px] p-4", style: { borderTopColor: colors[tone] || colors.navy } }, /* @__PURE__ */ React.createElement("p", { className: "text-[10px] font-semibold tracking-[.05em] text-[#607086]" }, label), /* @__PURE__ */ React.createElement("p", { className: "mt-4 text-[26px] font-semibold leading-none text-[#243A55]" }, value), /* @__PURE__ */ React.createElement("p", { className: "mt-3 text-[10px] text-slate-400" }, detail));
}
function masterActiveLabel(value) {
  const text = String(value != null ? value : "").trim().toLowerCase();
  return ["true", "1", "yes", "y", "ya"].includes(text) ? "Ya" : ["false", "0", "no", "n", "tidak"].includes(text) ? "Tidak" : value;
}
/* PM-IMAGE-KIT:START
   Gambar unduhan Preventive Management. Tampilan mengikuti website (Poppins, navy, tabel bergaris).
   Urutan regional dan angka total memakai helper yang sama dengan tabel di layar. */
const PM_REGIONAL_ORDER = ["R01_Sumbagut", "R02_Sumbagsel", "R10_Sumbagteng"];
const PM_PROGRESS_STATUSES = [["new", "NEW"], ["assigned", "ASSIGNED"], ["in_progress", "IN PROGRESS"], ["submitted", "SUBMITTED"], ["closed", "CLOSED"], ["waiting_approval", "WAITING APPROVAL"], ["waiting_approval_amnesty", "WAITING APPROVAL AMNESTY"], ["rejected", "REJECTED"], ["take_out", "TAKE OUT"]];
const PM_IMG_FONT = "Poppins, 'Segoe UI', Arial, sans-serif";
function pmRegionalCompare(left, right) {
  const l = PM_REGIONAL_ORDER.indexOf(left), r = PM_REGIONAL_ORDER.indexOf(right);
  return (l < 0 ? 999 : l) - (r < 0 ? 999 : r) || String(left).localeCompare(String(right));
}
function pmGroupByRegional(nopSummary) {
  const groups = {};
  (nopSummary || []).forEach((item) => { const regional = item.regional || "Belum ditentukan"; (groups[regional] ||= []).push(item); });
  return Object.entries(groups).sort(([left], [right]) => pmRegionalCompare(left, right));
}
function pmProgressTotal(items) {
  return items.reduce((total, item) => {
    total.plan += Number(item.plan) || 0; total.approved += Number(item.approved) || 0; total.submitted += Number(item.submitted) || 0; total.pending += Number(item.pending) || 0;
    PM_PROGRESS_STATUSES.forEach(([key]) => { total.progress_statuses[key] += Number(item.progress_statuses?.[key]) || 0; });
    return total;
  }, { plan: 0, approved: 0, submitted: 0, pending: 0, progress_statuses: Object.fromEntries(PM_PROGRESS_STATUSES.map(([key]) => [key, 0])) });
}
async function pmLoadImageFonts() {
  try { if (document.fonts && document.fonts.load) await Promise.all(["400", "500", "600"].map((weight) => document.fonts.load(`${weight} 16px Poppins`))); } catch (error) { /* font bawaan dipakai bila Poppins gagal dimuat */ }
}
function pmText(ctx, text, x, y, { size = 14, weight = 500, color = "#243A55", align = "left", spacing = 0 } = {}) {
  ctx.font = `${weight} ${size}px ${PM_IMG_FONT}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = "alphabetic";
  if ("letterSpacing" in ctx) ctx.letterSpacing = spacing ? `${spacing}px` : "0px";
  ctx.fillText(String(text), x, y);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
}
function pmNewCanvas(width, height, factory) {
  const scale = 2, canvas = factory ? factory(width * scale, height * scale) : document.createElement("canvas");
  canvas.width = width * scale; canvas.height = height * scale;
  const ctx = canvas.getContext("2d"); ctx.scale(scale, scale);
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, width, height); ctx.fillStyle = "#173E68"; ctx.fillRect(0, 0, width, 14);
  return { canvas, ctx };
}
function pmHeader(ctx, title, subtitle, margin) {
  pmText(ctx, "PREVENTIVE MANAGEMENT", margin, 58, { size: 12, weight: 600, color: "#64748B", spacing: 1.6 });
  pmText(ctx, title, margin, 92, { size: 27, weight: 600, color: "#263F5F", spacing: 0.8 });
  pmText(ctx, subtitle, margin, 120, { size: 14, weight: 500, color: "#64748B" });
}
function pmFooter(ctx, margin, height, note) {
  const stamp = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }).format(new Date());
  if (note) pmText(ctx, note, margin, height - 50, { size: 12, weight: 500, color: "#64748B" });
  pmText(ctx, `A1 Operations Command Center · dibuat ${stamp} WIB`, margin, height - 24, { size: 12, weight: 500, color: "#64748B" });
}
function saveCanvas(canvas, filename) {
  canvas.toBlob((blob) => { if (blob) downloadBlob(blob, filename); }, "image/png");
}
/* Progress PM per Regional: bar bertumpuk Belum Submit / Submitted / Closed. */
async function pmBuildInsightsCanvas(data, filters, options = {}) {
  if (!options.skipFonts) await pmLoadImageFonts();
  const regional = [...(data && data.regional_summary || [])].sort((a, b) => pmRegionalCompare(a.regional, b.regional));
  const colors = { pending: "#D64B55", submitted: "#E27B2B", approved: "#0B8A5B" };
  const width = 1500, margin = 40, rowHeight = 104, top = 196, height = top + Math.max(regional.length, 1) * rowHeight + 76;
  const { canvas, ctx } = pmNewCanvas(width, height, options.createCanvas);
  pmHeader(ctx, "PROGRESS OPERASIONAL PER REGIONAL", `${monthLabel(filters.month || filters.dateFrom?.slice(0, 7))} · Komposisi Plan Site: belum submit, submitted, closed`, margin);
  [["Belum Submit", colors.pending], ["Submitted", colors.submitted], ["Closed", colors.approved]].forEach(([label, color], index) => {
    const x = margin + index * 170; ctx.fillStyle = color; ctx.fillRect(x, 150, 13, 13); pmText(ctx, label, x + 22, 162, { size: 13, weight: 500, color: "#53657A" });
  });
  const trackWidth = width - margin * 2;
  regional.forEach((item, index) => {
    const y = top + index * rowHeight, plan = Number(item.plan) || 0, pending = Number(item.pending) || 0, approved = Number(item.approved) || 0, submittedOnly = Math.max(0, Number(item.submitted || 0) - approved);
    pmText(ctx, item.regional, margin, y + 20, { size: 18, weight: 600, color: "#263F5F" });
    pmText(ctx, `${plan} plan`, margin + trackWidth, y + 20, { size: 15, weight: 600, color: "#173E68", align: "right" });
    ctx.fillStyle = "#E8EEF4"; ctx.fillRect(margin, y + 32, trackWidth, 32);
    let cursor = margin;
    [[pending, colors.pending], [submittedOnly, colors.submitted], [approved, colors.approved]].forEach(([value, color]) => {
      const segment = plan ? trackWidth * value / plan : 0; ctx.fillStyle = color; ctx.fillRect(cursor, y + 32, segment, 32);
      if (segment >= 46) pmText(ctx, value, cursor + segment / 2, y + 53, { size: 14, weight: 600, color: "#FFFFFF", align: "center" });
      cursor += segment;
    });
    pmText(ctx, `${pending} belum submit · ${submittedOnly} submitted · ${approved} closed`, margin, y + 88, { size: 13, weight: 500, color: "#607086" });
    pmText(ctx, `${approved}/${plan} closed`, margin + trackWidth, y + 88, { size: 13, weight: 600, color: "#173E68", align: "right" });
  });
  if (!regional.length) pmText(ctx, "Belum ada regional pada filter aktif.", margin, top + 30, { size: 15, weight: 500, color: "#64748B" });
  pmFooter(ctx, margin, height);
  return canvas;
}
async function downloadPreventiveInsightsImage(data, filters) {
  try { saveCanvas(await pmBuildInsightsCanvas(data, filters), `Progress-PM-Regional-${filters.month || todayIso()}.png`); }
  catch (error) { window.alert("Gambar belum dapat dibuat: " + error.message); }
}
/* Progress PM per NOP: tabel yang sama dengan layar (urutan R01, R02, R10; baris total regional; total akhir). */
async function pmBuildProgressCanvas(data, filters, options = {}) {
  if (!options.skipFonts) await pmLoadImageFonts();
  const columns = [["NOP", 300], ["PLAN SITE", 150], ["CLOSED", 150], ["SUBMITTED DATE", 180], ["BELUM SUBMITTED", 210], ...PM_PROGRESS_STATUSES.map(([, label]) => [label, label.includes("WAITING APPROVAL") ? 250 : label === "IN PROGRESS" ? 170 : label === "ASSIGNED" ? 160 : 140])];
  const groups = pmGroupByRegional(data && data.nop_summary), grand = pmProgressTotal((data && data.nop_summary) || []);
  const margin = 40, tableWidth = columns.reduce((sum, [, w]) => sum + w, 0), width = tableWidth + margin * 2;
  const headH = 54, regionH = 48, rowH = 46, grandH = 54, top = 150;
  const height = top + headH + groups.reduce((sum, [, items]) => sum + regionH + items.length * rowH, 0) + grandH + 96;
  const { canvas, ctx } = pmNewCanvas(width, height, options.createCanvas);
  pmHeader(ctx, "PROGRESS PM PER NOP", `Rekap plan ${monthLabel(filters.month || filters.dateFrom?.slice(0, 7))} berdasarkan status PM.`, margin);
  const valuesOf = (item) => [Number(item.plan) || 0, Number(item.approved) || 0, Number(item.submitted) || 0, Number(item.pending) || 0, ...PM_PROGRESS_STATUSES.map(([key]) => Number(item.progress_statuses?.[key]) || 0)];
  const xs = []; { let cursor = margin; columns.forEach(([, w]) => { xs.push(cursor); cursor += w; }); }
  let y = top;
  ctx.fillStyle = "#173E68"; ctx.fillRect(margin, y, tableWidth, headH);
  columns.forEach(([label, w], index) => pmText(ctx, label, index ? xs[index] + w / 2 : xs[0] + 18, y + 33, { size: 12.5, weight: 600, color: "#FFFFFF", align: index ? "center" : "left", spacing: 0.8 }));
  y += headH;
  const line = (yy, color = "#E3E8F0", h = 1) => { ctx.fillStyle = color; ctx.fillRect(margin, yy, tableWidth, h); };
  const drawRow = (label, item, kind, stripe) => {
    const h = kind === "region" ? regionH : kind === "grand" ? grandH : rowH, values = valuesOf(item);
    ctx.fillStyle = kind === "region" ? "#DFE7F0" : kind === "grand" ? "#D2DEEB" : stripe ? "#F7F9FC" : "#FFFFFF"; ctx.fillRect(margin, y, tableWidth, h);
    values.forEach((value, index) => {
      const col = index + 1, cx = xs[col] + columns[col][1] / 2;
      if (kind === "nop") {
        if (col === 1) { ctx.fillStyle = "#E9F0FA"; ctx.fillRect(xs[col], y, columns[col][1], h); }
        if (col === 2 && value) { ctx.fillStyle = "#E9F8F1"; ctx.fillRect(xs[col], y, columns[col][1], h); }
        if (col === 4) { ctx.fillStyle = value >= 50 ? "#FBE7E9" : "#FFF1F2"; ctx.fillRect(xs[col], y, columns[col][1], h); }
      }
      const color = kind !== "nop" ? "#173E68" : col === 1 ? "#173E68" : col === 2 && value ? "#087D4B" : col === 4 ? "#BD3340" : value ? "#243A55" : "#8492A3";
      pmText(ctx, value, cx, y + h / 2 + 6, { size: kind === "nop" ? 15 : 16, weight: 600, color, align: "center" });
    });
    pmText(ctx, label, xs[0] + 18, y + h / 2 + 6, { size: kind === "nop" ? 14 : 16, weight: 600, color: "#173E68", spacing: kind === "nop" ? 0.2 : 0.4 });
    y += h; line(y - (kind === "grand" ? 0 : 1), "#E3E8F0", 1);
  };
  groups.forEach(([regional, items]) => {
    drawRow(regional, pmProgressTotal(items), "region");
    items.forEach((item, index) => drawRow(compactNop(item.nop), item, "nop", index % 2 === 1));
  });
  const grandTop = y;
  drawRow("TOTAL", grand, "grand");
  ctx.fillStyle = "#173E68"; ctx.fillRect(margin, grandTop, tableWidth, 2);
  ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 1; ctx.strokeRect(margin + 0.5, top + 0.5, tableWidth - 1, y - top - 1);
  pmFooter(ctx, margin, height, "Belum Submitted = Plan Site dikurangi Submitted. Latar merah lebih pekat menandai Belum Submitted 50 atau lebih.");
  return canvas;
}
async function downloadPreventiveProgressImage(data, filters) {
  try { saveCanvas(await pmBuildProgressCanvas(data, filters), `Progress-PM-per-NOP-${filters.month || todayIso()}.png`); }
  catch (error) { window.alert("Gambar belum dapat dibuat: " + error.message); }
}
/* PM-IMAGE-KIT:END */
function PreventiveOperationalInsights({ data, filters, onFilter }) {
  const h = React.createElement, regional = [...(data && data.regional_summary || [])].sort((a, b) => pmRegionalCompare(a.regional, b.regional));
  const rows = regional.length ? regional.map((item) => {
    const total = Number(item.plan) || 0, pending = Number(item.pending) || 0, approved = Number(item.approved) || 0, submittedOnly = Math.max(0, Number(item.submitted || 0) - approved);
    const share = (value) => total ? value / total * 100 : 0, segment = (value, className) => h("i", { className, style: { width: `${share(value)}%` } }, share(value) >= 4 ? value : "");
    return h("div", { className: "pm-reg-row", key: item.regional },
      h("div", { className: "pm-reg-label" }, h("span", null, item.regional), h("b", null, `${total} plan`)),
      h("div", { className: "pm-reg-track", title: `${pending} belum submit, ${submittedOnly} submitted, ${approved} closed` }, segment(pending, "is-pending"), segment(submittedOnly, "is-submitted"), segment(approved, "is-approved")),
      h("div", { className: "pm-reg-foot" }, h("span", null, `${pending} belum submit · ${submittedOnly} submitted · ${approved} closed`), h("b", null, `${approved}/${total} closed`)));
  }) : [h("p", { className: "preventive-insight-empty", key: "empty" }, "Belum ada regional pada filter aktif.")];
  return h("section", { className: "corporate-panel p-5 preventive-insights pm-reg-card" },
    h("div", { className: "pm-reg-head" }, h("div", null, h("p", { className: "pm-img-eyebrow" }, "PREVENTIVE MANAGEMENT"), h("h2", { className: "section-title pm-img-title" }, "PROGRESS OPERASIONAL PER REGIONAL"), h("p", { className: "pm-img-sub" }, `${monthLabel(filters.month || filters.dateFrom?.slice(0, 7))} · Komposisi Plan Site: belum submit, submitted, closed`)), h("button", { type: "button", className: "pm-export-button pm-export-image", onClick: () => downloadPreventiveInsightsImage(data, filters) }, h(Download, { size: 14 }), "Download Image")),
    h("div", { className: "pm-stacked-legend" }, h("span", { className: "is-pending" }, "Belum Submit"), h("span", { className: "is-submitted" }, "Submitted"), h("span", { className: "is-approved" }, "Closed")),
    h("div", { className: "pm-reg-list" }, ...rows)
  );
}
function renderPreventiveDashboardCards({ data, file, date, busy, loading, filters, onFile, onDate, onUpload, onFilter, onReview, onRefresh }, page, setPage) {
  const h = React.createElement;
  const WorkStatus = runtimeComponent("PMWorkStatus");
  const ConditionBadge = runtimeComponent("PMConditionBadge");
  const rows = data && data.rows || [];
  const pageSize = 50;
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const visibleRows = rows.slice((safePage - 1) * pageSize, safePage * pageSize);
  const pageFrom = rows.length ? (safePage - 1) * pageSize + 1 : 0;
  const pageTo = Math.min(safePage * pageSize, rows.length);
  const details = (row) => [
    ["SCHEDULE DATE", shortDate(row.schedule_date)],
    ["SUBMITTED DATE", shortDate(row.submitted_date)],
    ["STATUS", row.status || "-"],
    ["TICKET NO", row.ticket_no || "-"],
    ["REGIONAL", row.regional || "-"],
    ["CLUSTER", row.cluster || "-"],
    ["PIC", row.pic || "-"],
    ["CLASS SITE", row.class_site || "-"],
    ["TYPE SITE", row.type_site || "-"],
    ["INTERVAL", row.interval || "-"],
    ["LAST MAINTENANCE", shortDate(row.last_maintenance)],
    ["DIFF DAYS", row.diff_days || "-"],
    ["AREA", row.area || "-"],
    ["CREATED DATE", shortDate(row.created_date)]
  ];
  const summary = h(
    "div",
    { className: "grid grid-cols-4 gap-4" },
    h(PreventiveSummaryCard, { label: "PLAN TICKET", value: data && data.plan != null ? data.plan : 0, detail: monthLabel(filters.month || filters.dateFrom?.slice(0, 7)), tone: "navy" }),
    h(PreventiveSummaryCard, { label: "CLOSED", value: data && data.approved != null ? data.approved : 0, detail: `${formatNumber(data && data.approved_achievement != null ? data.approved_achievement : 0)}% plan berstatus Closed`, tone: "green" }),
    h(PreventiveSummaryCard, { label: "SUBMITTED", value: data && data.submitted != null ? data.submitted : 0, detail: `${formatNumber(data && data.achievement != null ? data.achievement : 0)}% dari Plan Site`, tone: "orange" }),
    h(PreventiveSummaryCard, { label: "BELUM SUBMIT", value: data && data.pending != null ? data.pending : 0, detail: "Site plan yang belum memiliki Submitted Date", tone: "red" })
  );
  const progressFilters = h(
    "div",
    { className: "preventive-filter-row" },
    h("div", null, h("label", { className: "filter-label mb-1 block" }, "BULAN / TAHUN"), h("input", { type: "month", value: filters.month || filters.dateFrom?.slice(0, 7) || currentMonthIso(), onChange: (event) => onFilter("month", event.target.value), className: "control h-10 w-[165px] px-3 text-[10px] font-semibold" })),
    h("div", null, h("label", { className: "filter-label mb-1 block" }, "REGIONAL"), h("select", { value: filters.regional || "", onChange: (event) => onFilter("regional", event.target.value), className: "control h-10 w-[180px] px-3 text-[10px] font-semibold" }, h("option", { value: "" }, "All Regional"), ...((data == null ? void 0 : data.regional_options) || []).map((item) => h("option", { key: item, value: item }, item)))),
    h("div", null, h("label", { className: "filter-label mb-1 block" }, "NOP"), h("select", { value: filters.nop || "", onChange: (event) => onFilter("nop", event.target.value), className: "control h-10 w-[180px] px-3 text-[10px] font-semibold" }, h("option", { value: "" }, "All NOP"), ...((data == null ? void 0 : data.nop_options) || []).map((item) => h("option", { key: item, value: item }, compactNop(item)))))
  );
  const generalFilters = h(
    "div",
    { className: "preventive-filter-row mt-4" },
    h("div", null, h("label", { className: "filter-label mb-1 block" }, "JENIS PM"), h("select", { value: filters.maintenanceType || "", onChange: (event) => onFilter("maintenanceType", event.target.value), className: "control h-10 w-[155px] px-3 text-[10px] font-semibold" }, h("option", { value: "" }, "PM Site & Genset"), h("option", { value: "site" }, "PM Site"), h("option", { value: "genset" }, "PM Genset"))),
    h("div", null, h("label", { className: "filter-label mb-1 block" }, "KEBUTUHAN PERBAIKAN"), h("select", { value: filters.needsAttention || "", onChange: (event) => onFilter("needsAttention", event.target.value), className: "control h-10 w-[190px] px-3 text-[10px] font-semibold" }, h("option", { value: "" }, "Semua Kondisi"), h("option", { value: "yes" }, "Perlu Tindak Lanjut"), h("option", { value: "no" }, "Tidak Ada Indikasi"))),
    h("div", null, h("label", { className: "filter-label mb-1 block" }, "STATUS PM"), h("select", { value: filters.status || "", onChange: (event) => onFilter("status", event.target.value), className: "control h-10 w-[155px] px-3 text-[10px] font-semibold", "aria-label": "Status PM Dashboard" }, h("option", { value: "" }, "All Status"), ...((data == null ? void 0 : data.status_options) || []).map((status) => h("option", { key: status, value: status }, status)))),
    h("div", { className: "preventive-filter-search" }, h("label", { className: "filter-label mb-1 block" }, "SEARCH"), h("input", { type: "search", value: filters.search, onChange: (event) => onFilter("search", event.target.value), placeholder: "Cari Site ID, Site Name, NOP, atau Notes", className: "control h-10 w-full px-3 text-[10px]" }))
  );
  const statuses = PM_PROGRESS_STATUSES, nopSummary = (data == null ? void 0 : data.nop_summary) || [];
  // Satu schema dipakai oleh header dan seluruh baris. Ini mencegah sel status
  // lama/tersisa muncul tanpa pasangan header pada tabel progress.
  const progressColumns = [
    { key: "plan", label: "PLAN SITE", className: "is-plan", value: item => Number(item.plan) || 0 },
    { key: "approved", label: "CLOSED", className: item => Number(item.plan) && Number(item.approved) ? "is-approved" : "is-zero", value: item => Number(item.approved) || 0 },
    { key: "submitted", label: "SUBMITTED DATE", value: item => Number(item.submitted) || 0 },
    { key: "pending", label: "BELUM SUBMITTED", className: item => Number(item.pending) >= 50 ? "is-pending is-high" : "is-pending", value: item => Number(item.pending) || 0 },
    ...statuses.map(([key, label]) => ({ key, label, className: item => `is-status is-status-${key}${Number(item.progress_statuses?.[key]) ? "" : " is-zero"}`, value: item => Number(item.progress_statuses?.[key]) || 0 }))
  ];
  const columns = ["REGIONAL", "NOP", ...progressColumns.map(column => column.label)];
  const progressTotal = pmProgressTotal;
  const progressCells = (item, prefix) => progressColumns.map(column => h("td", { key: `${prefix}-${column.key}`, className: typeof column.className === "function" ? column.className(item) : column.className }, column.value(item)));
  const progressRows = pmGroupByRegional(nopSummary).flatMap(([regional, items], groupIndex) => { const total = progressTotal(items), tone = `pm-region-tone-${groupIndex % 3}`, rowSpan = items.length + 1; return [...items.map((item, index) => h("tr", { className: `preventive-nop-row ${tone}` + (index % 2 ? " is-stripe" : ""), key: `${regional}-${item.nop}` }, index === 0 ? h("th", { scope: "rowgroup", rowSpan, className: "preventive-progress-regional" }, regional) : null, h("th", { scope: "row", className: "preventive-progress-nop" }, compactNop(item.nop)), ...progressCells(item, `${regional}-${item.nop}`))), h("tr", { className: `preventive-progress-regional-total ${tone}`, key: `regional-${regional}` }, h("th", { scope: "row", className: "preventive-progress-total-label" }, "GRAND TOTAL"), ...progressCells(total, `regional-${regional}`))]; });
  const allProgressTotal = progressTotal(nopSummary);
  progressRows.push(h("tr", { className: "preventive-progress-grand", key: "progress-total" }, h("th", { scope: "row", colSpan: 2 }, "TOTAL SELURUH REGIONAL"), ...progressCells(allProgressTotal, "progress-total")));
  const progressTable = h("div", { className: "preventive-progress-panel" }, h("div", { className: "preventive-progress-heading" }, h("div", null, h("p", { className: "pm-img-eyebrow" }, "PREVENTIVE MANAGEMENT"), h("h2", { className: "section-title pm-img-title" }, "PROGRESS PM PER NOP"), h("p", { className: "pm-img-sub" }, `Rekap plan ${monthLabel(filters.month || filters.dateFrom?.slice(0, 7))} berdasarkan status PM.`)), h("div", { className: "pm-export-actions" }, h("button", { type: "button", className: "pm-export-button pm-export-excel", onClick: async () => { try { const result = await getPreventiveProgressExport(filters); downloadBlob(result.blob, result.filename); } catch (error) { window.alert(error.message); } } }, h(FileSpreadsheet, { size: 14 }), "Download Excel"), h("button", { type: "button", className: "pm-export-button pm-export-image", onClick: () => downloadPreventiveProgressImage(data, filters) }, h(Download, { size: 14 }), "Download Image"))), h("div", { className: "preventive-progress-scroll kpi-scrollbar" }, h("table", { className: "preventive-table preventive-progress-table" }, h("thead", { className: "bg-[#173E68] text-white" }, h("tr", null, ...columns.map(label => h("th", { key: label }, label)))), h("tbody", null, ...progressRows))), h("p", { className: "pm-img-note" }, "Belum Submitted = Plan Site dikurangi Submitted. Latar merah lebih pekat menandai Belum Submitted 50 atau lebih."));
  const cards = visibleRows.length ? visibleRows.map((row, index) => {
    var _a, _b;
    const key = `${row.site_id}-${row.schedule_date}-${row.ticket_no}-${index}`;
    return h(
      "details",
      { key, className: "preventive-info-card pm-dashboard-work-card" },
      h(
        "summary",
        { className: "preventive-card-head" },
        h("div", { className: "preventive-card-section" }, h("p", { className: "preventive-card-label" }, "SITE ID"), h("p", { className: "pm-site-work-value" }, row.site_id)),
        h("div", { className: "preventive-card-section with-divider" }, h("p", { className: "preventive-card-label" }, "SITE NAME"), h("p", { className: "pm-site-work-value" }, row.site_name)),
        h("div", { className: "preventive-card-section with-divider" }, h("p", { className: "preventive-card-label" }, "NOP"), h("p", { className: "pm-site-work-value" }, compactNop(row.nop))),
        h("div", { className: "preventive-card-section with-divider" }, h("p", { className: "preventive-card-label" }, "STATUS PM"), h("div", { className: "pm-card-statuses" }, h(WorkStatus, { status: row.status || "Belum tersedia" }), h(ConditionBadge, { row }))),
        h(ChevronRight, { size: 15, className: "preventive-card-chevron" })
      ),
      h(
        "div",
        { className: "preventive-card-details" },
        h("div", { className: `pm-dashboard-review ${((_a = row.review_reasons) == null ? void 0 : _a.length) ? "needs-review" : ""}` }, h("div", null, h("strong", null, row.review_label || "Memerlukan pemeriksaan"), h("p", null, ((_b = row.review_reasons) == null ? void 0 : _b.length) ? row.review_reasons.join(" \xB7 ") : "Pemeriksaan ringkas jadwal dan Master Site; riwayat gangguan ditinjau pada halaman evaluasi.")), ["site", "genset"].includes(row.maintenance_kind) && h("button", { type: "button", onClick: () => onReview(row) }, `Evaluasi ${row.maintenance_kind === "genset" ? "PM Genset" : "PM Site"} \u2192`)),
        h("div", { className: "preventive-detail-grid" }, ...details(row).map(([label, value]) => h("div", { key: label }, h("p", { className: "preventive-card-label" }, label), label === "STATUS" ? h(WorkStatus, { status: value }) : h("p", { className: "mt-1 text-[10px] font-medium leading-4 text-[#42536A]" }, value)))),
        h("div", { className: "pm-dashboard-master" }, h("h3", null, "MASTER SITE"), row.master ? h("div", { className: "preventive-detail-grid" }, ...[["CLASS / TYPE", [row.master.class_site, row.master.type_site].filter(Boolean).join(" \xB7 ")], ["REGIONAL / NOP", [row.master.regional, row.master.nop].filter(Boolean).join(" \xB7 ")], ["CLUSTER", row.master.cluster], ["SITE AKTIF", masterActiveLabel(row.master.active)], ["GENSET AKTIF", masterActiveLabel(row.master.genset_active)], ["OWNER", row.master.owner]].map(([label, value]) => h("div", { key: label }, h("p", { className: "preventive-card-label" }, label), h("p", { className: "mt-1 text-[10px] text-[#42536A]" }, value || "Belum tersedia")))) : h("p", null, "Site belum ditemukan pada Master Site. Upload atau periksa data referensi di Dashboard.")),
        h("div", { className: "preventive-notes" }, h("p", { className: "preventive-card-label" }, row.punchlist_note ? "PUNCHLIST SITE" : "NOTES"), h("p", { className: "mt-1 text-[10px] leading-5 text-[#42536A]" }, row.punchlist_note || row.notes || "-"))
      )
    );
  }) : [h("div", { key: "empty", className: "flex h-[180px] items-center justify-center text-[10px] text-slate-400" }, "Belum ada data preventive pada rentang tanggal dan filter ini.")];
  return h(
    "div",
    { className: "space-y-4" },
    summary,
    h(PreventiveOperationalInsights, { data, filters, onFilter }),
    h("section", { className: "corporate-panel p-5 preventive-dashboard-combined" },
      progressFilters,
      h("div", { className: "mt-5" }, progressTable),
      h("div", { className: "mt-6 border-t border-slate-200 pt-5" },
        h("div", { className: "flex items-center justify-between" }, h("div", null, h("h2", { className: "section-title" }, "GENERAL INFORMATION"), h("p", { className: "mt-1 text-[10px] text-slate-400" }, `Schedule ${data && data.period_start ? shortDate(data.period_start) : "-"} sampai ${data && data.period_end ? shortDate(data.period_end) : "-"} \xB7 Menampilkan ${pageFrom}-${pageTo} dari ${rows.length} site`)), loading && h(RefreshCw, { size: 15, className: "animate-spin text-[#173E68]" })),
        generalFilters,
        h("div", { className: "kpi-scrollbar preventive-card-list" }, ...cards),
        h("nav", { className: "pm-work-pagination", "aria-label": "Navigasi daftar PM Dashboard" }, h("button", { className: "pm-page-button", disabled: safePage <= 1, onClick: () => setPage((value) => Math.max(1, value - 1)) }, "← Sebelumnya"), h("span", { className: "pm-page-position" }, "Halaman ", safePage, " / ", totalPages), h("button", { className: "pm-page-button", disabled: safePage >= totalPages, onClick: () => setPage((value) => Math.min(totalPages, value + 1)) }, "Berikutnya →"))
      )
    )
  );
}
class PreventiveDashboardCards extends React.Component {
  constructor(props) { super(props); this.state = { page: 1, filterKey: this.filterKey(props) }; }
  filterKey(props) { const f = props.filters || {}; return [f.month, f.regional, f.nop, f.search, f.status, f.maintenanceType, f.needsAttention].join('|'); }
  componentDidUpdate() { const key = this.filterKey(this.props); if (key !== this.state.filterKey) this.setState({ page: 1, filterKey: key }); }
  render() { return renderPreventiveDashboardCards(this.props, this.state.page, (next) => this.setState({ page: typeof next === 'function' ? next(this.state.page) : next })); }
}
function PreventivePlaceholder({ title }) {
  return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel flex min-h-[360px] items-center justify-center p-8 text-center" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, title.toUpperCase()), /* @__PURE__ */ React.createElement("p", { className: "mt-3 text-[11px] text-slate-400" }, "Section ini sudah disiapkan pada navigasi dan dapat dilanjutkan setelah desain serta data Excel-nya ditentukan.")));
}
function renderPreventiveRoutinePage({ data, file, date, busy, loading, filters, onFile, onDate, onUpload, onFilter, kind, onOpenGenset }, page, setPage) {
  if (kind === "site") return React.createElement(runtimeComponent("PMSiteModule"), { filters, pmData: data, upload: onFilter.uploadProps || {}, UploadPanel: () => null, SummaryCard: PreventiveSummaryCard });
  const h = React.createElement;
  const WorkStatus = runtimeComponent("PMWorkStatus");
  const ConditionBadge = runtimeComponent("PMConditionBadge");
  const AttentionCharts = runtimeComponent("PMAttentionCharts");
  const upload = onFilter.uploadProps || {};
  const rows = data && data.rows || [];
  const pageSize = 50;
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const pageRows = rows.slice((safePage - 1) * pageSize, safePage * pageSize);
  const pageFrom = rows.length ? (safePage - 1) * pageSize + 1 : 0;
  const pageTo = Math.min(safePage * pageSize, rows.length);
  const cards = pageRows.map((row, index) => h("button", {
    type: "button",
    key: `${row.site_id}-${row.schedule_date}-${row.ticket_no}-${index}`,
    className: "preventive-info-card genset-list-card",
    onClick: () => onOpenGenset && onOpenGenset(row)
  }, h(
    "div",
    { className: "preventive-card-head" },
    ...[["SITE ID", row.site_id], ["SITE NAME", row.site_name], ["NOP", compactNop(row.nop)], ["PIC", row.pic || "Belum tersedia"], ["STATUS PM", row.status || "Belum tersedia"]].map(([label, value], i) => h("div", { key: label, className: `preventive-card-section ${i ? "with-divider" : ""}` }, h("p", { className: "preventive-card-label" }, label), label === "STATUS PM" ? h("div", { className: "pm-card-statuses" }, h(WorkStatus, { status: value }), h(ConditionBadge, { row })) : h("p", { className: "pm-site-work-value" }, value))),
    h(ChevronRight, { size: 15, className: "preventive-card-chevron" })
  )));
  const routineSelect = (label, field, items, placeholder, width) => h("div", null, h("label", { className: "filter-label mb-1 block" }, label), h("select", { value: filters[field] || "", onChange: (e) => onFilter(field, e.target.value), className: `control h-10 ${width} px-3 text-[10px] font-semibold` }, h("option", { value: "" }, placeholder), ...items.map((item) => h("option", { key: item, value: item }, field === "nop" ? compactNop(item) : { overdue: "Terlambat", upcoming: "Belum Jatuh Tempo", submitted: "Submitted" }[item] || item))));
  const dateRow = h("div", { className: "preventive-filter-row preventive-date-filters" }, h("div", null, h("label", { className: "filter-label mb-1 block" }, "BULAN / TAHUN"), h("input", { type: "month", value: filters.month || filters.dateFrom?.slice(0, 7) || currentMonthIso(), onChange: (e) => onFilter("month", e.target.value), className: "control h-10 w-[165px] px-3 text-[10px] font-semibold" })), routineSelect("REGIONAL", "regional", data && data.regional_options || [], "All Regional", "w-[175px]"), routineSelect("NOP", "nop", data && data.nop_options || [], "All NOP", "w-[170px]"));
  const generalFilters = h("div", { className: "preventive-filter-row border-b-0 pb-0" }, routineSelect("PIC", "pic", data && data.pic_options || [], "All PIC", "w-[170px]"), routineSelect("TYPE POWER", "typePower", data && data.type_power_options || [], "All Type Power", "w-[180px]"), routineSelect("SCOPE ITEM", "scopeItem", data && data.scope_item_options || [], "All Scope Item", "w-[210px]"), routineSelect("STATUS PM", "status", data && data.status_options || [], "All Status", "w-[160px]"), h("div", { className: "min-w-[245px] flex-1" }, h("label", { className: "filter-label mb-1 block" }, "SEARCH"), h("input", { value: filters.search || "", onChange: (e) => onFilter("search", e.target.value), className: "control h-10 w-full px-3 text-[10px] font-semibold", placeholder: "Cari Site ID, Site Name, atau ticket" })));
  const filtersBar = h("div", { className: "space-y-3" }, dateRow);
  const title = kind === "genset" ? "PM GENSET" : "PM SITE";
  return h("div", { className: "space-y-4" }, h("div", { className: "grid grid-cols-4 gap-4" }, h(PreventiveSummaryCard, { label: `PLAN ${kind === "genset" ? "GENSET" : "SITE"}`, value: data && data.plan != null ? data.plan : 0, detail: `${shortDate(filters.dateFrom)} sampai ${shortDate(filters.dateTo)}`, tone: "navy" }), h(PreventiveSummaryCard, { label: "SUBMITTED", value: data && data.submitted != null ? data.submitted : 0, detail: "Site unik dengan Submitted Date terisi", tone: "green" }), h(PreventiveSummaryCard, { label: "ACHIEVEMENT", value: `${formatNumber(data && data.achievement != null ? data.achievement : 0)}%`, detail: "Submitted dibanding Plan pada filter aktif", tone: "orange" }), h(PreventiveSummaryCard, { label: "BELUM SUBMIT", value: data && data.pending != null ? data.pending : 0, detail: "Site plan yang belum memiliki Submitted Date", tone: "red" })), h("section", { className: "corporate-panel p-5" }, filtersBar, h("div", { className: "pm-filter-charts" }, h(AttentionCharts, { rows, kind: "genset", loading })), h("div", { className: "mt-4 flex items-center justify-between" }, h("div", null, h("h2", { className: "section-title" }, `${title} - GENERAL INFORMATION`), h("p", { className: "mt-1 text-[10px] text-slate-400" }, `Schedule ${data && data.period_start ? shortDate(data.period_start) : "-"} sampai ${data && data.period_end ? shortDate(data.period_end) : "-"} · Menampilkan ${pageFrom}-${pageTo} dari ${rows.length} site`)), loading && h(RefreshCw, { size: 15, className: "animate-spin text-[#173E68]" })), generalFilters, h("div", { className: "kpi-scrollbar preventive-card-list" }, ...(cards.length ? cards : [h("div", { key: "empty", className: "flex h-[180px] items-center justify-center text-[10px] text-slate-400" }, `Belum ada data ${title} pada rentang tanggal dan filter ini.`)])), h("nav", { className: "pm-work-pagination", "aria-label": `Navigasi daftar ${title}` }, h("button", { className: "pm-page-button", disabled: safePage <= 1, onClick: () => setPage((value) => Math.max(1, value - 1)) }, "← Sebelumnya"), h("span", { className: "pm-page-position" }, "Halaman ", safePage, " / ", totalPages), h("button", { className: "pm-page-button", disabled: safePage >= totalPages, onClick: () => setPage((value) => Math.min(totalPages, value + 1)) }, "Berikutnya →"))));
}
class PreventiveRoutinePage extends React.Component {
  constructor(props) { super(props); this.state = { page: 1, filterKey: this.filterKey(props) }; }
  filterKey(props) { const f = props.filters || {}; return [f.month, f.dateFrom, f.dateTo, f.regional, f.nop, f.search, f.pic, f.typePower, f.scopeItem, f.status].join('|'); }
  componentDidUpdate() { const key = this.filterKey(this.props); if (key !== this.state.filterKey) this.setState({ page: 1, filterKey: key }); }
  render() { return renderPreventiveRoutinePage(this.props, this.state.page, (next) => this.setState({ page: typeof next === 'function' ? next(this.state.page) : next })); }
}
function UploadPanel({ run, draftFile, draftDate, busyUpload, setDraftFile, setDraftDate, onUpload }) {
  return null;
  const uploaded = run == null ? void 0 : run.upload;
  const displayFile = draftFile ? { filename: draftFile.name, date: draftDate, valid: false } : uploaded;
  const ready = Boolean(draftFile && draftDate);
  const chooseFile = (selected) => {
    setDraftFile(selected);
    if (selected) setDraftDate(inferDateFromFilename(selected.name));
  };
  return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel flex h-full min-h-[285px] flex-col p-5" }, /* @__PURE__ */ React.createElement("div", { className: "flex min-h-[72px] items-center border border-[#D8E0EA] bg-[#F7F9FC] px-3" }, /* @__PURE__ */ React.createElement("div", { className: "icon-box mr-3 flex h-10 w-10 items-center justify-center bg-[#087D4B] text-[10px] font-semibold text-white" }, "XLS"), /* @__PURE__ */ React.createElement("div", { className: "min-w-0 flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("p", { className: "truncate text-[11px] font-semibold text-[#26384F]" }, (displayFile == null ? void 0 : displayFile.filename) || "Belum ada file KPI dipilih"), displayFile && /* @__PURE__ */ React.createElement("span", { className: "status-ready" }, "Ready")), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-[10px] text-slate-400" }, displayFile ? `${displayFile.date ? shortDate(displayFile.date) : "Tanggal otomatis"} \xB7 1 file KPI` : "Pilih satu file raw KPI untuk diproses")), displayFile && /* @__PURE__ */ React.createElement(Check, { size: 16, className: "text-[#0C8A5B]" })), /* @__PURE__ */ React.createElement("label", { className: "mt-3 grid h-[42px] cursor-pointer grid-cols-[92px_1fr] border border-[#D8E0EA] bg-white" }, /* @__PURE__ */ React.createElement("span", { className: "flex items-center justify-center border-r border-[#D8E0EA] bg-[#E9EEF4] text-[10px] font-semibold text-[#26384F]" }, "Choose File"), /* @__PURE__ */ React.createElement("span", { className: "flex min-w-0 items-center px-3 text-[10px] text-slate-400" }, /* @__PURE__ */ React.createElement("span", { className: "truncate" }, (draftFile == null ? void 0 : draftFile.name) || "Select RAW eKPI file...")), /* @__PURE__ */ React.createElement("input", { type: "file", accept: ".xlsx", onChange: (e) => {
    var _a;
    return chooseFile(((_a = e.target.files) == null ? void 0 : _a[0]) || null);
  }, className: "hidden" })), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-right text-[9px] text-slate-400" }, "Format: .xlsx"), /* @__PURE__ */ React.createElement("div", { className: "mt-3 grid grid-cols-[92px_1fr] items-center gap-3" }, /* @__PURE__ */ React.createElement("label", { className: "text-[10px] font-semibold tracking-[.04em] text-[#53657A]" }, "UPLOAD DATE"), /* @__PURE__ */ React.createElement("input", { "aria-label": "Tanggal data upload", type: "date", value: draftDate || "", onChange: (e) => setDraftDate(e.target.value), className: "control h-[38px] w-full px-3 text-[10px] font-semibold text-[#44556B]" })), /* @__PURE__ */ React.createElement("div", { className: "pm-upload-actions" }, React.createElement("button", { disabled: !ready || busyUpload, onClick: onUpload, className: "btn-primary mt-3 flex h-[42px] w-full items-center justify-center gap-2 text-[10px] font-semibold tracking-[.04em] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:border-slate-300" }, busyUpload ? /* @__PURE__ */ React.createElement(RefreshCw, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ React.createElement(Upload, { size: 14 }), " ", busyUpload ? "UPLOADING..." : "UPLOAD FILE"), React.createElement(UploadHistoryButton, { page: "ekpi", label: "eKPI Automation" })), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }));
}
function HistoryPanel({ items, selectedRunId, selectedHistory, onToggleHistory, onSelectAllHistory, onDeleteHistory, deletingHistory, onSelectHistory, databaseEnabled, scope, onScope, dateValue, onDateFilter, deleteMode, onDeleteMode }) {
  const visibleItems = items.slice(0, 5);
  const allSelected = visibleItems.length > 0 && visibleItems.every((item) => selectedHistory.includes(item.run_id));
  return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel flex h-full min-h-[285px] flex-col p-5" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-end gap-2 border-b border-slate-200 pb-3" }, /* @__PURE__ */ React.createElement("select", { value: scope, onChange: (e) => onScope(e.target.value), className: "control h-8 min-w-[130px] px-2 text-[10px] font-semibold text-[#44556B]" }, /* @__PURE__ */ React.createElement("option", { value: "recent" }, "All Recent"), /* @__PURE__ */ React.createElement("option", { value: "today" }, "Today"), /* @__PURE__ */ React.createElement("option", { value: "month" }, "This Month"), /* @__PURE__ */ React.createElement("option", { value: "year" }, "This Year")), /* @__PURE__ */ React.createElement("input", { "aria-label": "Filter KPI history berdasarkan tanggal", type: "date", value: dateValue || "", onChange: (e) => onDateFilter(e.target.value), className: "control h-8 w-[150px] px-2 text-[10px] font-semibold text-[#44556B]" }), deleteMode && /* @__PURE__ */ React.createElement("label", { className: "flex h-8 items-center gap-2 border border-[#CBD5E1] bg-white px-2 text-[10px] font-semibold text-[#52647A]" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: allSelected, onChange: (e) => onSelectAllHistory(e.target.checked, visibleItems.map((item) => item.run_id)) }), "All"), /* @__PURE__ */ React.createElement("button", { onClick: deleteMode && selectedHistory.length ? onDeleteHistory : onDeleteMode, className: "icon-button flex h-8 items-center gap-1.5 border border-red-200 bg-white px-2 text-[10px] font-semibold text-red-600" }, /* @__PURE__ */ React.createElement(Trash2, { size: 13 }), deleteMode ? selectedHistory.length ? "Delete" : "Cancel" : "Delete")), !databaseEnabled ? /* @__PURE__ */ React.createElement("div", { className: "mt-4 border border-amber-200 bg-amber-50 p-3 text-[10px] leading-5 text-amber-700" }, "History belum aktif pada konfigurasi saat ini.") : items.length ? /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex-1 space-y-1.5" }, visibleItems.map((item) => {
    var _a, _b, _c, _d;
    const selected = selectedRunId === item.run_id;
    const sites = ((_c = (_b = (_a = item.history) == null ? void 0 : _a.dataset) == null ? void 0 : _b.nops) == null ? void 0 : _c.length) || ((_d = item.history) == null ? void 0 : _d.nop_count) || 0;
    return /* @__PURE__ */ React.createElement("div", { key: item.run_id, className: `grid min-h-[42px] w-full ${deleteMode ? "grid-cols-[24px_1fr_auto]" : "grid-cols-[1fr_auto]"} items-center border px-2.5 text-left ${selected ? "border-[#AFC8E6] bg-[#EFF6FF]" : "border-[#D9E1EB] bg-[#F9FBFD]"}` }, deleteMode && /* @__PURE__ */ React.createElement("input", { "aria-label": `Pilih history ${shortDate(item.date_end)}`, type: "checkbox", checked: selectedHistory.includes(item.run_id), onChange: (e) => onToggleHistory(item.run_id, e.target.checked) }), /* @__PURE__ */ React.createElement("div", { className: "flex min-w-0 items-center gap-2" }, /* @__PURE__ */ React.createElement("span", { className: `h-2 w-2 shrink-0 rounded-full ${selected ? "bg-[#1B5C9B]" : "bg-[#A6B3C2]"}` }), /* @__PURE__ */ React.createElement("p", { className: "truncate text-[10px] font-semibold text-[#26384F]" }, shortDate(item.date_end)), /* @__PURE__ */ React.createElement("span", { className: "truncate text-[9px] text-slate-400" }, sites ? `${sites} Sites \xB7 ` : "", item.updated_at ? `Today ${shortDateTime(item.updated_at)}` : "Saved KPI")), /* @__PURE__ */ React.createElement("span", { role: "button", tabIndex: "0", onClick: () => onSelectHistory(item.run_id), className: "cursor-pointer px-2 py-1 text-[9px] font-semibold text-[#173E68]" }, "View"));
  })) : /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex flex-1 items-center justify-center border border-dashed border-slate-300 text-[10px] text-slate-400" }, "Belum ada KPI history."));
}
function FilterBar({ config, region, nop, rowGroup, onRegion, onNop, onRowGroup }) {
  const regions = config.regions;
  const options = Object.entries(regions).flatMap(([regional, nops]) => nops.map((nopName) => ({ regional, nop: nopName }))).filter((item) => !region || item.regional === region);
  return /* @__PURE__ */ React.createElement("div", { className: "kpi-main-filterbar border-b border-slate-200 pb-4" }, /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 items-end gap-x-5 gap-y-3" }, /* @__PURE__ */ React.createElement("div", { className: "grid min-w-0 gap-1" }, /* @__PURE__ */ React.createElement("label", { className: "filter-label" }, "REGIONAL"), /* @__PURE__ */ React.createElement("select", { value: region, onChange: (e) => onRegion(e.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, /* @__PURE__ */ React.createElement("option", { value: "" }, "All Regional"), Object.keys(regions).map((r) => /* @__PURE__ */ React.createElement("option", { key: r, value: r }, r)))), /* @__PURE__ */ React.createElement("div", { className: "grid min-w-0 gap-1" }, /* @__PURE__ */ React.createElement("label", { className: "filter-label" }, "NOP"), /* @__PURE__ */ React.createElement("select", { value: nop, onChange: (e) => onNop(e.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, /* @__PURE__ */ React.createElement("option", { value: "" }, "All NOP Cluster"), options.map((item) => /* @__PURE__ */ React.createElement("option", { key: `${item.regional}-${item.nop}`, value: item.nop }, compactNop(item.nop))))), /* @__PURE__ */ React.createElement("div", { className: "grid min-w-0 gap-1" }, /* @__PURE__ */ React.createElement("label", { className: "filter-label" }, "CATEGORY"), /* @__PURE__ */ React.createElement("select", { value: rowGroup, onChange: (e) => onRowGroup(e.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, /* @__PURE__ */ React.createElement("option", { value: "" }, "All Parameters (A & B)"), /* @__PURE__ */ React.createElement("option", { value: "A" }, "A. Availability Site NE Base Aggregate Cell"), /* @__PURE__ */ React.createElement("option", { value: "B" }, "B. Ticketing Activity & Alarm Handling")))));
}
function KpiTable({ dashboard, region, nop, rowGroup, tableRef }) {
  const dataset = dashboard.dataset;
  const achievementColor = (raw, row) => {
    if (!Number.isFinite(Number(raw))) return null;
    const weight = Number(row.weight);
    const percentage = row.type === "component" && weight > 0 ? Number(raw) / weight * 100 : Number(raw);
    if (percentage > 85) return "#81B982";
    if (percentage >= 80) return "#F6DF88";
    return "#DF706E";
  };
  const displayLabel = (value) => String(value || "").replace(/\s+per\s+NOP\b/gi, "").replace(/\bNOP\b/gi, "").replace(/\s+/g, " ").trim();
  const regionOrder = ["R01_Sumbagut", "R02_Sumbagsel", "R10_Sumbagteng"];
  const nops = dataset.nops.filter((item) => (!region || item.region === region) && (!nop || item.name === nop)).sort((a, b) => {
    const byRegion = regionOrder.indexOf(a.region) - regionOrder.indexOf(b.region);
    const byName = String(a.name).localeCompare(String(b.name));
    return byRegion || byName || String(a.date || dataset.date).localeCompare(String(b.date || dataset.date));
  });
  const nopGroups = nops.reduce((groups, item) => {
    const existing = groups.find((group) => group.name === item.name);
    if (existing) existing.items.push(item);
    else groups.push({ name: item.name, items: [item] });
    return groups;
  }, []);
  const regionGroups = nops.reduce((groups, item) => {
    const name = item.region || "Regional belum tersedia", last = groups[groups.length - 1];
    if ((last == null ? void 0 : last.name) === name) last.count++;
    else groups.push({ name, count: 1 });
    return groups;
  }, []);
  const rows = dataset.rows.filter((row) => {
    if (!rowGroup) return true;
    if (row.type === "score" || row.type === "category") return true;
    return row.key === rowGroup || row.key.startsWith(`${rowGroup}_`);
  });
  const rowValues = Object.fromEntries(rows.map((row) => [row.key, nops.map((n) => n.values[row.key]).filter((v) => typeof v === "number")]));
  return /* @__PURE__ */ React.createElement("div", { ref: tableRef, className: "kpi-capture min-w-0 max-w-full overflow-hidden bg-white" }, /* @__PURE__ */ React.createElement("div", { className: "kpi-scrollbar max-w-full overflow-x-auto border border-[#C9D3DF]" }, /* @__PURE__ */ React.createElement("table", { className: "kpi-table border-collapse text-[10px] text-[#26384F]" }, /* @__PURE__ */ React.createElement("thead", { className: "sticky top-0 z-20" }, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { rowSpan: 3, className: "sticky left-0 z-40 min-w-[390px] border-b border-r border-[#102C4D] bg-[#1D426E] px-3 py-3 text-left font-semibold text-white" }, "Skor KPI"), /* @__PURE__ */ React.createElement("th", { rowSpan: 3, className: "sticky left-[390px] z-40 min-w-[78px] border-b border-r border-[#102C4D] bg-[#1D426E] px-2 py-3 text-center font-semibold text-white" }, "Bobot"), regionGroups.map((group) => React.createElement("th", { key: group.name, colSpan: group.count, scope: "colgroup", className: "border-b border-r border-[#102C4D] bg-[#1D426E] px-3 py-3 text-center font-semibold text-white" }, group.name))), React.createElement("tr", null, nopGroups.map((group) => /* @__PURE__ */ React.createElement("th", { key: group.name, colSpan: group.items.length, className: "min-w-[110px] border-b border-r border-[#102C4D] bg-[#1D426E] px-3 py-3 text-center font-semibold text-white" }, displayLabel(group.name)))), /* @__PURE__ */ React.createElement("tr", null, nops.map((n) => /* @__PURE__ */ React.createElement("th", { key: `${n.entryKey || n.name}-${n.date || dataset.date}`, className: "min-w-[110px] border-b border-r border-[#102C4D] bg-[#1D426E] px-2 py-2 text-center font-semibold text-white" }, excelDateLabel(n.date || dataset.date))))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((row) => {
    const aggregate = row.type === "aggregate", score = row.type === "score", categoryRow = row.type === "category";
    return /* @__PURE__ */ React.createElement("tr", { key: row.key, className: aggregate ? "font-semibold" : "" }, /* @__PURE__ */ React.createElement("td", { className: `sticky left-0 z-10 border-b border-r border-[#C6D0DC] px-3 py-2 text-left ${score || categoryRow ? "bg-[#1D426E] font-semibold text-white" : aggregate ? "bg-[#E8EDF2]" : "bg-white"} ${categoryRow ? "kpi-category-cell" : ""}` }, displayLabel(row.label)), /* @__PURE__ */ React.createElement("td", { className: `${categoryRow ? "kpi-category-cell" : "kpi-numeric-cell"} sticky left-[390px] z-10 border-b border-r border-[#C6D0DC] px-2 py-2 text-center ${score || categoryRow ? "bg-[#1D426E] text-white" : aggregate ? "bg-[#E8EDF2]" : "bg-white"}` }, row.key === "kpi_score" ? "100%" : formatWeight(row.weight)), nops.map((n) => {
      const raw = n.values[row.key];
      let bg = "#fff", color = "#26384F";
      if (categoryRow) {
        bg = CATEGORY_COLORS[String(raw || "")] || "#fff";
        color = "#fff";
      } else if (score) {
        bg = CATEGORY_COLORS[String(n.values.category || "")] || "#fff";
        color = "#fff";
      } else {
        bg = aggregate ? "#E8EDF2" : achievementColor(raw, row) || "#fff";
        color = "#26384F";
      }
      const zeroAsDash = Number(raw) === 0 && (/^A_[1-5]$/.test(row.key) || row.key === "B_2.2");
      if (zeroAsDash) {
        bg = "#E5E7EB";
        color = "#64748B";
      }
      return /* @__PURE__ */ React.createElement("td", { key: `${n.entryKey || n.name}-${row.key}`, style: { background: bg, color }, className: `border-b border-r border-[#C6D0DC] px-2 py-2 text-center tabular-nums ${categoryRow ? "kpi-category-cell" : "kpi-numeric-cell"}` }, zeroAsDash ? "-" : categoryRow ? raw || "" : formatNumber(raw));
    }));
  })))));
}
function KpiImprovementPanel({ dashboard, region, nop }) {
  const latest = /* @__PURE__ */ new Map();
  for (const item of dashboard.dataset.nops) {
    if (region && item.region !== region || nop && item.name !== nop) continue;
    const previous = latest.get(item.name);
    if (!previous || String(item.date || dashboard.dataset.date) >= String(previous.date || dashboard.dataset.date)) latest.set(item.name, item);
  }
  const regionOrder = ["R01_Sumbagut", "R02_Sumbagsel", "R10_Sumbagteng"];
  const rows = [...latest.values()].map((item) => {
    const score = Number(item.values.kpi_score);
    const tickets = Number.isFinite(score) ? Math.max(0, Math.ceil(85.01 - score)) : null;
    return { ...item, score, tickets };
  }).sort((a, b) => regionOrder.indexOf(a.region) - regionOrder.indexOf(b.region) || String(a.name).localeCompare(String(b.name)));
  const regionGroups = rows.reduce((groups, item) => {
    const last = groups[groups.length - 1];
    if ((last == null ? void 0 : last.name) === item.region) last.count++;
    else groups.push({ name: item.region || "Regional belum tersedia", count: 1 });
    return groups;
  }, []);
  const cell = (item, value, className = "", style = {}) => /* @__PURE__ */ React.createElement("td", { key: `${item.region}-${item.name}-${className}`, style, className: `border-b border-r border-[#C6D0DC] px-2 py-3 text-center tabular-nums ${className}` }, value);
  const scoreColor = (score) => score > 85 ? "#81B982" : score >= 80 ? "#F6DF88" : "#DF706E";
  return /* @__PURE__ */ React.createElement("section", { className: "mt-5", "aria-label": "Peningkatan KPI" }, /* @__PURE__ */ React.createElement("div", { className: "mb-3 border-l-4 border-[#E2A72B] bg-[#FFF9E8] px-4 py-3 text-[10px] leading-5 text-[#5A6472]" }, "Angka menunjukkan estimasi minimum artificial ticket untuk membawa KPI melewati 85%. Nilainya selalu dibulatkan ke atas. Setiap NOP hanya ditampilkan satu kali dengan data tanggal terbaru pada rentang aktif."), /* @__PURE__ */ React.createElement("div", { className: "kpi-capture min-w-0 max-w-full overflow-hidden bg-white" }, /* @__PURE__ */ React.createElement("div", { className: "kpi-scrollbar max-w-full overflow-x-auto border border-[#C9D3DF]" }, /* @__PURE__ */ React.createElement("table", { className: "kpi-table border-collapse text-[10px] text-[#26384F]" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { rowSpan: "2", className: "min-w-[390px] border-b border-r border-[#102C4D] bg-[#1D426E] px-3 py-3 text-left font-semibold text-white" }, "Peningkatan KPI"), /* @__PURE__ */ React.createElement("th", { rowSpan: "2", className: "min-w-[78px] border-b border-r border-[#102C4D] bg-[#1D426E] px-2 py-3 text-center font-semibold text-white" }, "Target"), regionGroups.map((group) => /* @__PURE__ */ React.createElement("th", { key: group.name, colSpan: group.count, className: "border-b border-r border-[#102C4D] bg-[#1D426E] px-3 py-3 text-center font-semibold text-white" }, group.name))), /* @__PURE__ */ React.createElement("tr", null, rows.map((item) => /* @__PURE__ */ React.createElement("th", { key: `${item.region}-${item.name}`, className: "min-w-[110px] border-b border-r border-[#102C4D] bg-[#1D426E] px-3 py-3 text-center font-semibold text-white" }, compactNop(item.name))))), /* @__PURE__ */ React.createElement("tbody", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("td", { className: "border-b border-r border-[#C6D0DC] bg-white px-3 py-3 text-left font-semibold" }, "KPI Score saat ini"), /* @__PURE__ */ React.createElement("td", { className: "border-b border-r border-[#C6D0DC] bg-white px-2 py-3 text-center" }, "> 85%"), rows.map((item) => cell(item, Number.isFinite(item.score) ? `${formatNumber(item.score)}%` : "-", "current-score font-semibold", Number.isFinite(item.score) ? { background: scoreColor(item.score), color: item.score >= 80 ? "#26384F" : "#fff" } : {}))), /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("td", { className: "border-b border-r border-[#C6D0DC] bg-[#E8EDF2] px-3 py-3 text-left font-semibold" }, "Kategori KPI"), /* @__PURE__ */ React.createElement("td", { className: "border-b border-r border-[#C6D0DC] bg-[#81B982] px-2 py-3 text-center font-semibold text-white" }, "BS"), rows.map((item) => /* @__PURE__ */ React.createElement("td", { key: `${item.name}-category`, style: { background: CATEGORY_COLORS[String(item.values.category || "")] || "#fff", color: "#fff" }, className: "border-b border-r border-[#C6D0DC] px-2 py-3 text-center font-semibold" }, item.values.category || "-"))), /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("td", { className: "border-b border-r border-[#C6D0DC] bg-white px-3 py-3 text-left font-semibold" }, "Tambahan Ticket Dibutuhkan"), /* @__PURE__ */ React.createElement("td", { className: "border-b border-r border-[#C6D0DC] bg-white px-2 py-3 text-center" }), rows.map((item) => cell(item, item.tickets === null ? "-" : item.tickets === 0 ? "Tercapai" : item.tickets, "ticket-need font-semibold text-[13px]"))))))));
}
class TicketSummaryUpload extends React.Component {
  constructor(props) {
    super(props);
    __publicField2(this, "upload", async () => {
      var _a, _b;
      const { file } = this.state;
      if (!file) return;
      this.setState({ busy: true, error: "" });
      try {
        await uploadTicketSummary(this.props.runId, this.props.nop, file);
        this.setState({ file: null });
        await ((_b = (_a = this.props).onUploaded) == null ? void 0 : _b.call(_a));
      } catch (error) {
        this.setState({ error: error.message });
      } finally {
        this.setState({ busy: false });
      }
    });
    this.state = { file: null, busy: false, error: "" };
  }
  render() {
    var _a;
    const s = this.state;
    return /* @__PURE__ */ React.createElement("div", { className: "kpi-ticket-upload" }, /* @__PURE__ */ React.createElement("p", null, "Tambahkan file Ticket Summary NOP ini untuk menghitung MTTR P90 dari ticket aktual."), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "btn-secondary" }, /* @__PURE__ */ React.createElement("input", { type: "file", accept: ".xlsx", className: "hidden", onChange: (event) => {
      var _a2;
      return this.setState({ file: ((_a2 = event.target.files) == null ? void 0 : _a2[0]) || null, error: "" });
    } }), ((_a = s.file) == null ? void 0 : _a.name) || "Pilih file Ticket Summary"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn-primary", disabled: !s.file || s.busy, onClick: this.upload }, s.busy ? "Menyimpan..." : "Upload MTTR")), s.error && /* @__PURE__ */ React.createElement("small", { role: "alert" }, s.error));
  }
}
const B_IMPROVEMENT_LABELS = {
  B_1: { label: "Restoration Impact Service Incident Alarm", mttr: true },
  "B_2.1": { label: "Restoration Potential Impact Service Non Incident Alarm Enva", mttr: true },
  "B_2.2": { label: "Restoration Impact Service Non Incident Alarm Controller", mttr: true },
  "B_2.3": { label: "Restoration Impact Service Non Incident Alarm Impact Service Alarm", mttr: true },
  B_3: { label: "Restoration Impact Service Degraded Service (P2 & P3) & Others alarm", mttr: true }
};
function MttrCard({ item }) {
  const ok = item.achievement <= item.target, gap = item.achievement - item.target, scale = Math.max(item.target, item.achievement);
  const sites = !ok && Array.isArray(item.affected_sites) ? item.affected_sites : [];
  const renderSite = (site) => React.createElement("li", { key: site.site },
    React.createElement("b", null, site.site),
    site.site_name && site.site_name !== site.site ? ` - ${site.site_name}` : "",
    `: ${site.tickets} ticket, MTTR tertinggi ${formatNumber(site.max_mttr)} jam`
  );
  const affected = sites.length ? React.createElement("div", { className: "kpi-affected-sites" },
    React.createElement("span", null, "Site penyumbang MTTR P90"),
    React.createElement("ul", null, sites.slice(0, 10).map(renderSite)),
    sites.length > 10 && React.createElement("details", null,
      React.createElement("summary", null, `Lihat ${sites.length - 10} site lainnya`),
      React.createElement("ul", null, sites.slice(10).map(renderSite))
    )
  ) : null;
  return React.createElement("article", { className: `kpi-mttr-card ${ok ? "is-achieved" : "is-review"}` },
    React.createElement("header", null,
      React.createElement("div", null, React.createElement("span", null, "MTTR P90"), React.createElement("h3", null, item.severity)),
      React.createElement("span", { className: `kpi-status-tag ${ok ? "is-achieved" : "is-review"}` }, ok ? "Target tercapai" : "Perlu ditingkatkan")
    ),
    React.createElement("div", { className: "kpi-mttr-values" },
      React.createElement("div", null, React.createElement("span", null, "Target SLA"), React.createElement("strong", { className: "kpi-num" }, formatNumber(item.target), " jam")),
      React.createElement("div", null, React.createElement("span", null, "Pencapaian"), React.createElement("strong", { className: "kpi-num" }, formatNumber(item.achievement), " jam"))
    ),
    React.createElement("div", { className: "kpi-mttr-track" }, React.createElement("i", { style: { width: `${Math.min(100, item.target / scale * 100)}%` } }), React.createElement("em", { style: { left: `${Math.min(100, item.achievement / scale * 100)}%` } })),
    React.createElement("p", null, React.createElement("span", { className: "kpi-num" }, item.tickets, " ticket"), " dianalisis. ", ok ? ["Lebih cepat ", React.createElement("span", { key: "g", className: "kpi-num" }, formatNumber(Math.abs(gap)), " jam"), " dari target."] : ["Perlu turun ", React.createElement("span", { key: "g", className: "kpi-num" }, formatNumber(gap), " jam"), " lagi untuk mencapai target."]),
    affected
  );
}
function TicketNeedGrid({ metrics }) {
  const opportunities = metrics.filter((item) => Number(item.needed) > 0);
  return /* @__PURE__ */ React.createElement("div", { className: "kpi-need-block" }, /* @__PURE__ */ React.createElement("h3", { className: "kpi-focus-subtitle" }, "KEBUTUHAN TICKET UNTUK MENCAPAI TARGET MTTR P90"), !opportunities.length && /* @__PURE__ */ React.createElement("p", { className: "kpi-boosting-empty" }, "Seluruh severity yang tersedia sudah memenuhi target MTTR P90."), /* @__PURE__ */ React.createElement("div", { className: "kpi-simulation-grid" }, opportunities.map((item) => /* @__PURE__ */ React.createElement("article", { key: item.severity, className: "is-needed" }, /* @__PURE__ */ React.createElement("span", null, item.severity), /* @__PURE__ */ React.createElement("strong", { className: "kpi-num" }, item.needed, " ticket"), /* @__PURE__ */ React.createElement("small", null, "P90 ", /* @__PURE__ */ React.createElement("span", { className: "kpi-num" }, formatNumber(item.achievement), " jam"), " menjadi ", /* @__PURE__ */ React.createElement("span", { className: "kpi-num" }, formatNumber(item.simulated), " jam"))))));
}
function AchievementCard({ label, weight, score }) {
  const w = Number(weight) || 0, s = Number(score), available = Number.isFinite(s);
  const ok = available && s >= w - 1e-9, gap = available ? Math.max(0, w - s) : null, scale = Math.max(w, available ? s : 0) || 1;
  return /* @__PURE__ */ React.createElement("article", { className: `kpi-mttr-card ${!available ? "is-review" : ok ? "is-achieved" : "is-review"}` }, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", null, "PENCAPAIAN SKOR"), /* @__PURE__ */ React.createElement("h3", null, label)), /* @__PURE__ */ React.createElement("span", { className: `kpi-status-tag ${!available ? "is-review" : ok ? "is-achieved" : "is-review"}` }, !available ? "Data belum tersedia" : ok ? "Target tercapai" : "Perlu ditingkatkan")), /* @__PURE__ */ React.createElement("div", { className: "kpi-mttr-values" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", null, "Bobot Maksimal"), /* @__PURE__ */ React.createElement("strong", { className: "kpi-num" }, formatWeight(w), " poin")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", null, "Skor Saat Ini"), /* @__PURE__ */ React.createElement("strong", { className: "kpi-num" }, available ? `${formatNumber(s)} poin` : "-"))), /* @__PURE__ */ React.createElement("div", { className: "kpi-mttr-track" }, /* @__PURE__ */ React.createElement("i", { style: { width: `${Math.min(100, w / scale * 100)}%` } }), /* @__PURE__ */ React.createElement("em", { style: { left: `${Math.min(100, (available ? s : 0) / scale * 100)}%` } })), /* @__PURE__ */ React.createElement("p", null, !available ? "Skor komponen ini belum tersedia pada data KPI yang diunggah." : ok ? "Skor sudah mencapai bobot maksimal untuk komponen ini." : ["Perlu tambahan ", /* @__PURE__ */ React.createElement("span", { key: "g", className: "kpi-num" }, formatNumber(gap), " poin"), " lagi untuk mencapai bobot maksimal."]), /* @__PURE__ */ React.createElement("footer", { className: "kpi-mttr-note" }, "Dihitung dari skor KPI Table (KPIData_SONL1); belum ada rincian ticket per kejadian untuk komponen ini."));
}
function ComponentBBody({ code, label, weight, score, mttr, ticketSummary, nop }) {
  var _a;
  if (!mttr) return /* @__PURE__ */ React.createElement("div", { className: "kpi-nop-focus" }, /* @__PURE__ */ React.createElement(AchievementCard, { label, weight, score }));
  const metrics = (((_a = ticketSummary == null ? void 0 : ticketSummary.components) == null ? void 0 : _a[code]) || (code === "B_1" ? (ticketSummary == null ? void 0 : ticketSummary.metrics) || [] : [])).filter((item) => Number(item.tickets) > 0);
  if (!metrics.length) return /* @__PURE__ */ React.createElement("p", { className: "kpi-b-simple-empty" }, "Data Ticket SWFM untuk ", code.replace("_", "."), " belum tersedia pada NOP dan periode ini.");
  const potential = Number.isFinite(Number(score)) && Number.isFinite(Number(weight)) ? Math.max(0, Number(weight) - Number(score)) : null;
  return /* @__PURE__ */ React.createElement("div", { className: "kpi-nop-focus" }, /* @__PURE__ */ React.createElement("div", { className: "kpi-boosting-summary" }, /* @__PURE__ */ React.createElement("span", null, "MTTR KPI BOOSTING"), /* @__PURE__ */ React.createElement("strong", null, nop), /* @__PURE__ */ React.createElement("p", null, potential === null ? "Potensi peningkatan skor belum dapat dihitung." : /* @__PURE__ */ React.createElement("span", null, "Potensi kenaikan komponen hingga ", /* @__PURE__ */ React.createElement("b", { className: "kpi-num" }, "+", formatNumber(potential), " poin"), " jika seluruh target MTTR tercapai."))), /* @__PURE__ */ React.createElement("div", { className: "kpi-mttr-grid" }, metrics.map((item) => /* @__PURE__ */ React.createElement(MttrCard, { key: item.severity, item }))), /* @__PURE__ */ React.createElement(TicketNeedGrid, { metrics }));
}
class NopImprovementCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = { activeCode: "B_1" };
  }
  render() {
    var _a, _b;
    const { item, dashboard, rowLookup, ticketSummary } = this.props;
    const activeCode = this.state.activeCode;
    const activeMeta = B_IMPROVEMENT_LABELS[activeCode];
    const activeRow = rowLookup[activeCode] || {};
    return /* @__PURE__ */ React.createElement("details", { className: "preventive-info-card kpi-nop-improve-card" }, /* @__PURE__ */ React.createElement("summary", { className: "preventive-card-head kpi-nop-improve-head" }, /* @__PURE__ */ React.createElement("div", { className: "preventive-card-section" }, /* @__PURE__ */ React.createElement("p", { className: "preventive-card-label" }, "REGIONAL"), /* @__PURE__ */ React.createElement("p", { className: "pm-site-work-value" }, item.region)), /* @__PURE__ */ React.createElement("div", { className: "preventive-card-section with-divider" }, /* @__PURE__ */ React.createElement("p", { className: "preventive-card-label" }, "NOP"), /* @__PURE__ */ React.createElement("p", { className: "pm-site-work-value" }, compactNop(item.name))), /* @__PURE__ */ React.createElement("div", { className: "preventive-card-section with-divider" }, /* @__PURE__ */ React.createElement("p", { className: "preventive-card-label" }, "DATA"), /* @__PURE__ */ React.createElement("p", { className: "pm-site-work-value" }, excelDateLabel(item.date || dashboard.dataset.date))), /* @__PURE__ */ React.createElement("div", { className: "preventive-card-section with-divider" }, /* @__PURE__ */ React.createElement("p", { className: "preventive-card-label" }, "KPI SCORE"), /* @__PURE__ */ React.createElement("p", { className: "pm-site-work-value" }, /* @__PURE__ */ React.createElement("span", { className: "kpi-num" }, formatNumber(item.values.kpi_score), "%"), " ", /* @__PURE__ */ React.createElement("span", { className: "kpi-category-tag", style: { background: CATEGORY_COLORS[String(item.values.category || "")] || "#64748B" } }, item.values.category || "-"))), /* @__PURE__ */ React.createElement(ChevronRight, { size: 15, className: "preventive-card-chevron" })), /* @__PURE__ */ React.createElement("div", { className: "preventive-card-details kpi-nop-improve-details" }, /* @__PURE__ */ React.createElement("nav", { className: "kpi-b-tabs", role: "tablist", "aria-label": "Komponen Ticketing Activity & Alarm Handling" }, Object.keys(B_IMPROVEMENT_LABELS).map((key) => /* @__PURE__ */ React.createElement("button", { key, role: "tab", "aria-selected": activeCode === key, type: "button", className: activeCode === key ? "is-active" : "", onClick: () => this.setState({ activeCode: key }) }, key.replace("_", ".")))), /* @__PURE__ */ React.createElement("div", { className: "kpi-b-tab-heading" }, /* @__PURE__ */ React.createElement("span", null, activeCode.replace("_", ".")), /* @__PURE__ */ React.createElement("strong", null, activeMeta.label), /* @__PURE__ */ React.createElement("small", null, "Skor ", /* @__PURE__ */ React.createElement("b", { className: "kpi-num" }, formatNumber((_a = item.values) == null ? void 0 : _a[activeCode])), " dari bobot ", /* @__PURE__ */ React.createElement("b", { className: "kpi-num" }, formatWeight(activeRow.weight)))), /* @__PURE__ */ React.createElement("div", { className: "kpi-b-component-body" }, /* @__PURE__ */ React.createElement(ComponentBBody, { code: activeCode, label: activeMeta.label, weight: activeRow.weight, score: (_b = item.values) == null ? void 0 : _b[activeCode], mttr: activeMeta.mttr, ticketSummary, nop: item.name }))));
  }
}
function NopKpiImprovementView({ config, region, nop, dashboard, onRegion, onNop, onBack, period, setPeriod, boosting, boostingLoading, boostingError, exportLoading, shareLoading, onExport, onShare }) {
  const initialPeriod = String(dashboard.dataset.date || "").slice(0, 7);
  const rowLookup = Object.fromEntries(dashboard.dataset.rows.map((row) => [row.key, row]));
  const options = Object.entries(config.regions).flatMap(([regional, nops2]) => nops2.map((name) => ({ regional, name }))).filter((item) => !region || item.regional === region);
  const latest = /* @__PURE__ */ new Map();
  for (const item of dashboard.dataset.nops) {
    if (region && item.region !== region || nop && item.name !== nop) continue;
    const previous = latest.get(item.name);
    if (!previous || String(item.date || dashboard.dataset.date) >= String(previous.date || dashboard.dataset.date)) latest.set(item.name, item);
  }
  const activeBoosting = boosting || { ticket_summaries: {}, available_periods: [initialPeriod] };
  const nops = [...latest.values()].filter((item) => {
    var _a, _b;
    return Number((_b = (_a = activeBoosting.ticket_summaries) == null ? void 0 : _a[item.name]) == null ? void 0 : _b.source_rows) > 0;
  });
  return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel kpi-nop-detail" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "pm-site-back kpi-improvement-back", onClick: onBack }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2190"), " Kembali ke KPI Table"), /* @__PURE__ */ React.createElement("div", { className: "kpi-nop-detail-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "pm-site-eyebrow" }, "PENINGKATAN KPI NOP"), /* @__PURE__ */ React.createElement("h2", null, "Evaluasi KPI Ticketing Activity & Alarm Handling B.1 - B.3"), /* @__PURE__ */ React.createElement("p", null, "Setiap card mewakili satu NOP. Buka card, lalu gunakan tab B.1 sampai B.3 untuk melihat MTTR KPI Boosting yang terdeteksi.")), /* @__PURE__ */ React.createElement("div", { className: "kpi-nop-count" }, /* @__PURE__ */ React.createElement("strong", { className: "kpi-num" }, nops.length), /* @__PURE__ */ React.createElement("span", null, "NOP ditampilkan"))), /* @__PURE__ */ React.createElement("div", { className: "kpi-improvement-filters" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "filter-label" }, "REGIONAL"), /* @__PURE__ */ React.createElement("select", { value: region, onChange: (event) => onRegion(event.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, /* @__PURE__ */ React.createElement("option", { value: "" }, "All Regional"), Object.keys(config.regions).map((name) => /* @__PURE__ */ React.createElement("option", { key: name, value: name }, name)))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "filter-label" }, "NOP"), /* @__PURE__ */ React.createElement("select", { value: nop, onChange: (event) => onNop(event.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, /* @__PURE__ */ React.createElement("option", { value: "" }, "All NOP Cluster"), options.map((item) => /* @__PURE__ */ React.createElement("option", { key: `${item.regional}-${item.name}`, value: item.name }, compactNop(item.name))))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "filter-label" }, "BULAN / TAHUN"), /* @__PURE__ */ React.createElement("select", { value: period, onChange: (event) => setPeriod(event.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, [.../* @__PURE__ */ new Set([...activeBoosting.available_periods || [], initialPeriod])].filter(Boolean).sort().reverse().map((value) => /* @__PURE__ */ React.createElement("option", { key: value, value }, new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${value}-01T00:00:00Z`)))))), /* @__PURE__ */ React.createElement("div", { className: "kpi-improvement-export-actions" }, /* @__PURE__ */ React.createElement("label", { className: "filter-label" }, "EXPORT & SHARE"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn-secondary", disabled: exportLoading || shareLoading, onClick: onExport }, /* @__PURE__ */ React.createElement(Download, { size: 12 }), exportLoading ? "Preparing..." : "Export Excel"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn-primary", disabled: exportLoading || shareLoading, onClick: onShare }, /* @__PURE__ */ React.createElement(FileSpreadsheet, { size: 12 }), shareLoading ? "Preparing..." : "Share Excel")))), boostingError && /* @__PURE__ */ React.createElement("p", { className: "pm-site-error", role: "alert" }, boostingError), boostingLoading ? /* @__PURE__ */ React.createElement("div", { className: "kpi-nop-empty" }, /* @__PURE__ */ React.createElement("strong", null, "Memuat data MTTR P90..."), /* @__PURE__ */ React.createElement("p", null, "Menentukan sumber KPIData B.1-B.3 dan fallback Ticket SWFM untuk periode aktif.")) : /* @__PURE__ */ React.createElement("div", { style: { display: "contents" } }, /* @__PURE__ */ React.createElement("div", { className: "kpi-scrollbar preventive-card-list kpi-nop-improve-list" }, nops.map((item) => {
    var _a;
    return /* @__PURE__ */ React.createElement(NopImprovementCard, { key: item.name, item, dashboard, rowLookup, ticketSummary: ((_a = activeBoosting.ticket_summaries) == null ? void 0 : _a[item.name]) || {} });
  })), !nops.length && /* @__PURE__ */ React.createElement("div", { className: "kpi-nop-empty" }, /* @__PURE__ */ React.createElement("strong", null, "Tidak ada ticket yang terdeteksi"), /* @__PURE__ */ React.createElement("p", null, "Belum ada kombinasi NOP, komponen B, severity, dan periode yang sesuai dengan filter aktif."))));
}
class NopKpiImprovement extends React.Component {
  constructor(props) {
    super(props);
    __publicField2(this, "load", async () => {
      var _a;
      const [year, month] = this.state.period.split("-"), revision = ++this.requestRevision;
      (_a = this.requestController) == null ? void 0 : _a.abort();
      const controller = new AbortController();
      this.requestController = controller;
      this.setState({ boosting: null, boostingLoading: true, boostingError: "" });
      try {
        const boosting = await api(`/api/runs/${this.props.runId}/mttr-boosting?year=${year}&month=${month}&region=${encodeURIComponent(this.props.region || "")}&nop=${encodeURIComponent(this.props.nop || "")}`, { signal: controller.signal });
        if (revision === this.requestRevision) this.setState({ boosting, boostingError: "" });
      } catch (error) {
        if (error.name !== "AbortError" && revision === this.requestRevision) this.setState({ boostingError: error.message });
      } finally {
        if (revision === this.requestRevision) this.setState({ boostingLoading: false });
      }
    });
    __publicField2(this, "setPeriod", (period) => this.setState({ period }, this.load));
    __publicField2(this, "exportExcel", async () => {
      this.setState({ exportLoading: true, boostingError: "" });
      try {
        const file = await getImprovementExport(this.props.runId, this.props.region, this.props.nop, this.state.period);
        downloadBlob(file.blob, file.filename);
      } catch (error) {
        this.setState({ boostingError: error.message });
      } finally {
        this.setState({ exportLoading: false });
      }
    });
    __publicField2(this, "shareExcel", async () => {
      var _a;
      this.setState({ shareLoading: true, boostingError: "" });
      try {
        const result = await getImprovementExport(this.props.runId, this.props.region, this.props.nop, this.state.period), file = new File([result.blob], result.filename, { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
        if (navigator.share && ((_a = navigator.canShare) == null ? void 0 : _a.call(navigator, { files: [file] }))) await navigator.share({ title: "Peningkatan KPI B.1 - B.3", files: [file] });
        else downloadBlob(result.blob, result.filename);
      } catch (error) {
        if (error.name !== "AbortError") this.setState({ boostingError: error.message });
      } finally {
        this.setState({ shareLoading: false });
      }
    });
    const period = String(props.dashboard.dataset.date || "").slice(0, 7);
    this.requestRevision = 0;
    this.requestController = null;
    this.state = { period, boosting: null, boostingLoading: true, boostingError: "", exportLoading: false, shareLoading: false };
  }
  componentDidMount() {
    this.load();
  }
  componentDidUpdate(previous) {
    if (previous.runId !== this.props.runId || previous.region !== this.props.region || previous.nop !== this.props.nop) this.load();
  }
  componentWillUnmount() {
    var _a;
    (_a = this.requestController) == null ? void 0 : _a.abort();
  }
  render() {
    return /* @__PURE__ */ React.createElement(NopKpiImprovementView, { ...this.props, period: this.state.period, setPeriod: this.setPeriod, range: this.state.range, setRange: this.setRange, boosting: this.state.boosting, boostingLoading: this.state.boostingLoading, boostingError: this.state.boostingError, exportLoading: this.state.exportLoading, shareLoading: this.state.shareLoading, onExport: this.exportExcel, onShare: this.shareExcel });
  }
}
// Peningkatan KPI menggunakan batas tanggal inklusif, bukan grup bulan.
NopImprovementCard = class NopImprovementCard extends React.Component {
  constructor(props) { super(props); this.state = { activeCode: "B_1" }; }
  render() {
    const { item, dashboard, rowLookup, ticketSummary, periodLabel, onExportNop } = this.props, activeCode = this.state.activeCode, activeMeta = B_IMPROVEMENT_LABELS[activeCode], activeRow = rowLookup[activeCode] || {};
    return React.createElement("details", { className: "preventive-info-card kpi-nop-improve-card" },
      React.createElement("summary", { className: "preventive-card-head kpi-nop-improve-head" },
        React.createElement("div", { className: "preventive-card-section" }, React.createElement("p", { className: "preventive-card-label" }, "REGIONAL"), React.createElement("p", { className: "pm-site-work-value" }, item.region)),
        React.createElement("div", { className: "preventive-card-section with-divider" }, React.createElement("p", { className: "preventive-card-label" }, "NOP"), React.createElement("p", { className: "pm-site-work-value" }, compactNop(item.name))),
        React.createElement("div", { className: "preventive-card-section with-divider" }, React.createElement("p", { className: "preventive-card-label" }, "PERIODE UPLOAD"), React.createElement("p", { className: "pm-site-work-value" }, periodLabel || "Belum dipilih")),
        React.createElement("div", { className: "preventive-card-section with-divider" }, React.createElement("p", { className: "preventive-card-label" }, "TICKET DIANALISIS"), React.createElement("p", { className: "pm-site-work-value" }, React.createElement("span", { className: "kpi-num" }, Number(ticketSummary.source_rows || 0)), " ticket")), React.createElement(ChevronRight, { size: 15, className: "preventive-card-chevron" })),
      React.createElement("div", { className: "preventive-card-details kpi-nop-improve-details" }, React.createElement("div", { className: "mb-3 flex items-center justify-between gap-3" }, React.createElement("p", { className: "text-[10px] text-slate-500" }, "Skor eKPI snapshot: ", React.createElement("b", { className: "kpi-num" }, formatNumber(item.values.kpi_score), "%"), " ", React.createElement("span", { className: "kpi-category-tag", style: { background: CATEGORY_COLORS[String(item.values.category || "")] || "#64748B" } }, item.values.category || "-")), React.createElement("button", { type: "button", className: "btn-secondary kpi-nop-export-button", onClick: () => onExportNop?.(item.name) }, React.createElement(FileSpreadsheet, { size: 11 }), "Download Excel NOP")), React.createElement("nav", { className: "kpi-b-tabs", role: "tablist", "aria-label": "Komponen Ticketing Activity & Alarm Handling" }, Object.keys(B_IMPROVEMENT_LABELS).map((key) => React.createElement("button", { key, role: "tab", "aria-selected": activeCode === key, type: "button", className: activeCode === key ? "is-active" : "", onClick: () => this.setState({ activeCode: key }) }, key.replace("_", ".")))), React.createElement("div", { className: "kpi-b-tab-heading" }, React.createElement("span", null, activeCode.replace("_", ".")), React.createElement("strong", null, activeMeta.label), React.createElement("small", null, "Skor eKPI snapshot ", React.createElement("b", { className: "kpi-num" }, formatNumber(item.values?.[activeCode])), " dari bobot ", React.createElement("b", { className: "kpi-num" }, formatWeight(activeRow.weight)))), React.createElement("div", { className: "kpi-b-component-body" }, React.createElement(ComponentBBody, { code: activeCode, label: activeMeta.label, weight: activeRow.weight, score: item.values?.[activeCode], mttr: activeMeta.mttr, ticketSummary, nop: item.name }))));
  }
};
// Filter mingguan per tahun (minggu ISO, Senin–Minggu): Week 1 = minggu yang memuat
// Kamis pertama bulan Januari. Pilih Tahun lalu Week dari–Week sampai; rentangnya mengisi
// Date From–Date To. Dipakai di halaman Productivity PIC dan MTTR (window.YearWeekPicker).
const isoDay = (d) => new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)));
const ymd = (t) => t.toISOString().slice(0, 10);
function isoWeekStart(year, week) { const jan4 = new Date(Date.UTC(year, 0, 4)), monday = new Date(jan4); monday.setUTCDate(jan4.getUTCDate() - ((jan4.getUTCDay() + 6) % 7) + (week - 1) * 7); return monday; }
function isoWeeksInYear(year) { const dec28 = new Date(Date.UTC(year, 11, 28)), start = isoWeekStart(year, 1); return Math.round((dec28 - start) / 864e5 / 7) + 1; }
function isoWeekOf(date) { const t = isoDay(date), thu = new Date(t); thu.setUTCDate(t.getUTCDate() + 3 - ((t.getUTCDay() + 6) % 7)); const year = thu.getUTCFullYear(); return { year, week: Math.floor((thu - isoWeekStart(year, 1)) / 864e5 / 7) + 1 }; }
function isoWeekRange(year, week) { const a = isoWeekStart(year, week), b = new Date(a); b.setUTCDate(a.getUTCDate() + 6); return { from: ymd(a), to: ymd(b) }; }
function YearWeekPicker({ dateFrom, dateTo, onRange, available }) {
  const has = available ? new Set(available) : null, daysIn = (x) => { if (!has) return 0; let n = 0; for (let t = isoDay(x.from), i = 0; i < 7; i++, t.setUTCDate(t.getUTCDate() + 1)) if (has.has(ymd(t))) n++; return n; };
  const today = ymd(new Date()), base = isoWeekOf(dateFrom || today), year = base.year, total = isoWeeksInYear(year);
  const short = (d) => isoDay(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", timeZone: "UTC" });
  const weeks = Array.from({ length: total }, (_, i) => ({ w: i + 1, ...isoWeekRange(year, i + 1) }));
  const fromWeek = weeks.find((x) => x.from === dateFrom), toWeek = weeks.find((x) => x.to === dateTo);
  const exact = fromWeek && toWeek && fromWeek.w <= toWeek.w, current = isoWeekOf(today);
  const pick = (a, b) => { const lo = Math.min(a, b), hi = Math.max(a, b); onRange(weeks[lo - 1].from, weeks[hi - 1].to); };
  const setYear = (y) => { const last = isoWeeksInYear(y), w = Math.min(fromWeek ? fromWeek.w : 1, last), r = isoWeekRange(y, w); onRange(r.from, r.to); };
  const years = []; for (let y = Math.min(current.year, year) - 2; y <= Math.max(current.year, year) + 1; y++) years.push(y);
  const sel = (label, value, onChange, opts) => React.createElement("label", { className: "yw-field" }, React.createElement("span", null, label), React.createElement("select", { className: "control", value, onChange: (e) => onChange(+e.target.value) }, opts));
  const weekOpts = [React.createElement("option", { key: 0, value: 0, disabled: true }, "Pilih week")].concat(weeks.map((x) => { const n = daysIn(x); return React.createElement("option", { key: x.w, value: x.w, className: n ? "yw-has" : has ? "yw-empty" : undefined }, (n ? "● " : has ? "○ " : "") + "Week " + x.w + " · " + short(x.from) + " – " + short(x.to) + (n ? " · " + n + " hari data" : "")); }));
  return React.createElement("div", { className: "prod-weeks yw-picker", role: "group", "aria-label": "Filter mingguan" },
    React.createElement("span", { className: "prod-weeks-label" }, "Weekly"),
    sel("TAHUN", year, setYear, years.map((y) => React.createElement("option", { key: y, value: y }, y))),
    sel("WEEK DARI", exact ? fromWeek.w : 0, (w) => pick(w, exact ? Math.max(w, toWeek.w) : w), weekOpts),
    sel("WEEK SAMPAI", exact ? toWeek.w : 0, (w) => pick(exact ? Math.min(fromWeek.w, w) : w, w), weekOpts));
}
window.YearWeekPicker = YearWeekPicker;
NopKpiImprovementView = function({ config, region, nop, dashboard, onRegion, onNop, onBack, dateFrom, dateTo, setDate, setRange, boosting, boostingLoading, boostingError, exportLoading, onExportAll, onExportNop }) {
  const rowLookup = Object.fromEntries(dashboard.dataset.rows.map((row) => [row.key, row]));
  const options = Object.entries(config.regions).flatMap(([regional, nops2]) => nops2.map((name) => ({ regional, name }))).filter((item) => !region || item.regional === region);
  const latest = new Map();
  dashboard.dataset.nops.forEach((item) => { if ((!region || item.region === region) && (!nop || item.name === nop)) { const previous = latest.get(item.name); if (!previous || String(item.date || dashboard.dataset.date) >= String(previous.date || dashboard.dataset.date)) latest.set(item.name, item); } });
  const activeBoosting = boosting || { ticket_summaries: {} }, nops = [...latest.values()].filter((item) => Number((activeBoosting.ticket_summaries?.[item.name])?.source_rows) > 0);
  const input = (label, value, field) => React.createElement("div", null, React.createElement("label", { className: "filter-label" }, label), React.createElement("input", { type: "date", value, onChange: (event) => setDate(field, event.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }));
  return React.createElement("section", { className: "corporate-panel kpi-nop-detail" },
    React.createElement("button", { type: "button", className: "pm-site-back kpi-improvement-back", onClick: onBack }, "← Kembali ke KPI Table"),
    React.createElement("div", { className: "kpi-nop-detail-head" }, React.createElement("div", null, React.createElement("p", { className: "pm-site-eyebrow" }, "PENINGKATAN KPI NOP"), React.createElement("h2", null, "Evaluasi KPI Ticketing Activity & Alarm Handling B.1 - B.3")), React.createElement("div", { className: "kpi-nop-count" }, React.createElement("strong", { className: "kpi-num" }, nops.length), React.createElement("span", null, "NOP ditampilkan"))),
    React.createElement("div", { className: "kpi-improvement-filters" },
      React.createElement("div", { className: "kpi-improvement-filter-date-row" }, input("DATE FROM", dateFrom, "dateFrom"), input("DATE TO", dateTo, "dateTo")),
      setRange && React.createElement(YearWeekPicker, { dateFrom, dateTo, onRange: setRange }),
      React.createElement("div", { className: "kpi-improvement-filter-secondary-row" },
        React.createElement("div", null, React.createElement("label", { className: "filter-label" }, "REGIONAL"), React.createElement("select", { value: region, onChange: (event) => onRegion(event.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, React.createElement("option", { value: "" }, "All Regional"), Object.keys(config.regions).map((name) => React.createElement("option", { key: name, value: name }, name)))),
        React.createElement("div", null, React.createElement("label", { className: "filter-label" }, "NOP"), React.createElement("select", { value: nop, onChange: (event) => onNop(event.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, React.createElement("option", { value: "" }, "All NOP Cluster"), options.map((item) => React.createElement("option", { key: `${item.regional}-${item.name}`, value: item.name }, compactNop(item.name))))),
        React.createElement("div", { className: "kpi-improvement-export-actions" }, React.createElement("label", { className: "filter-label" }, "EXPORT"), React.createElement("button", { type: "button", className: "btn-secondary kpi-export-all-button", disabled: exportLoading, onClick: onExportAll }, React.createElement(FileSpreadsheet, { size: 11 }), exportLoading ? "Preparing..." : "Download Semua KPI Ticketing")))),
    React.createElement("p", { className: "mt-2 text-[10px] text-slate-400" }, React.createElement("b", null, "Periode Ticket (Date Occurred)."), " Analisis memakai snapshot sumber yang di-upload pada bulan terpilih, lalu memfilter ticket yang terjadi pada bulan tersebut."),
    boostingError && React.createElement("p", { className: "pm-site-error", role: "alert" }, boostingError),
    boostingLoading ? React.createElement("div", { className: "kpi-nop-empty" }, React.createElement("strong", null, "Memuat data MTTR P90...")) : React.createElement("div", { style: { display: "contents" } }, React.createElement("div", { className: "kpi-scrollbar preventive-card-list kpi-nop-improve-list" }, nops.map((item) => React.createElement(NopImprovementCard, { key: item.name, item, dashboard, rowLookup, periodLabel: `${dateFrom} s.d. ${dateTo}`, onExportNop, ticketSummary: activeBoosting.ticket_summaries?.[item.name] || {} }))), !nops.length && React.createElement("div", { className: "kpi-nop-empty" }, "Tidak ada ticket yang terdeteksi"))
  );
};
NopKpiImprovement = class NopKpiImprovement extends React.Component {
  constructor(props) { super(props); const fallback = String(props.dashboard.dataset.date || "").slice(0, 10), dateFrom = props.rangeStart || fallback, dateTo = props.rangeEnd || dateFrom; this.requestRevision = 0; this.requestController = null; this.state = { dateFrom, dateTo, boosting: null, boostingLoading: true, boostingError: "", exportLoading: false, shareLoading: false }; }
  componentDidMount() { this.load(); }
  componentDidUpdate(previous) { if (previous.runId !== this.props.runId || previous.region !== this.props.region || previous.nop !== this.props.nop) this.load(); }
  componentWillUnmount() { this.requestController?.abort(); }
  async load() { const { dateFrom, dateTo } = this.state, revision = ++this.requestRevision; this.requestController?.abort(); const controller = new AbortController(); this.requestController = controller; this.setState({ boosting: null, boostingLoading: true, boostingError: "" }); try { const params = new URLSearchParams({ date_from: dateFrom, date_to: dateTo, region: this.props.region || "", nop: this.props.nop || "" }), boosting = await api(`/api/runs/${this.props.runId}/mttr-boosting?${params}`, { signal: controller.signal }); if (revision === this.requestRevision) this.setState({ boosting, boostingError: "" }); } catch (error) { if (error.name !== "AbortError" && revision === this.requestRevision) this.setState({ boostingError: error.message }); } finally { if (revision === this.requestRevision) this.setState({ boostingLoading: false }); } }
  setRange = (dateFrom, dateTo) => this.setState({ dateFrom, dateTo }, () => this.load());
  setDate = (field, value) => this.setState((state) => { const next = { ...state, [field]: value }; if (field === "dateFrom" && value > next.dateTo) next.dateTo = value; if (field === "dateTo" && value < next.dateFrom) next.dateFrom = value; return next; }, () => this.load());
  exportAll = async () => { this.setState({ exportLoading: true, boostingError: "" }); try { const file = await getImprovementExport(this.props.runId, "", "", this.state.dateFrom, this.state.dateTo); downloadBlob(file.blob, file.filename); } catch (error) { this.setState({ boostingError: error.message }); } finally { this.setState({ exportLoading: false }); } };
  exportNop = async (nopName) => { this.setState({ exportLoading: true, boostingError: "" }); try { const file = await getImprovementExport(this.props.runId, "", nopName, this.state.dateFrom, this.state.dateTo); downloadBlob(file.blob, file.filename); } catch (error) { this.setState({ boostingError: error.message }); } finally { this.setState({ exportLoading: false }); } };
  shareExcel = async () => { this.setState({ shareLoading: true, boostingError: "" }); try { const result = await getImprovementExport(this.props.runId, this.props.region, this.props.nop, this.state.dateFrom, this.state.dateTo), file = new File([result.blob], result.filename, { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); if (navigator.share && navigator.canShare?.({ files: [file] })) await navigator.share({ title: "Peningkatan KPI B.1 - B.3", files: [file] }); else downloadBlob(result.blob, result.filename); } catch (error) { if (error.name !== "AbortError") this.setState({ boostingError: error.message }); } finally { this.setState({ shareLoading: false }); } };
  render() { return React.createElement(NopKpiImprovementView, { ...this.props, dateFrom: this.state.dateFrom, dateTo: this.state.dateTo, setDate: this.setDate, setRange: this.setRange, boosting: this.state.boosting, boostingLoading: this.state.boostingLoading, boostingError: this.state.boostingError, exportLoading: this.state.exportLoading, onExportAll: this.exportAll, onExportNop: this.exportNop }); }
};
// Override filter Peningkatan KPI: satu periode bulanan berdasarkan Date Occurred.
function monthlyBoostingPeriod(fallback) {
  const parts = {}, values = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  values.forEach((part) => { parts[part.type] = part.value; });
  const year = Number(parts.year), month = Number(parts.month);
  return `${year}-${String(month).padStart(2, "0")}` || String(fallback || "").slice(0, 7);
}
function monthlyPeriodLabel(period) { return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(`${period}-01T00:00:00Z`)); }
function kpiDataDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) return "-";
  return new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
function sourcePeriodForSnapshot(item) {
  const upload = item.history && item.history.upload || {}, explicit = String(upload.reporting_period && upload.reporting_period.source_period || "");
  if (/^\d{4}-\d{2}$/.test(explicit)) return explicit;
  const filename = String(upload.filename || item.history && item.history.file || item.filename || ""), match = filename.match(/(20\d{2})(0?[1-9]|1[0-2])(?:\D|$)/);
  return match ? `${match[1]}-${String(match[2]).padStart(2, "0")}` : String(item.date_end || "").slice(0, 7);
}
async function snapshotDashboardForPeriod(period, region, nop, fallback) {
  const history = await getHistory(), currentPeriod = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", timeZone: "Asia/Jakarta" }).format(new Date()).slice(0, 7);
  const candidates = (history.items || []).filter((item) => sourcePeriodForSnapshot(item) === period);
  if (!candidates.length) return { dashboard: fallback, label: "Snapshot eKPI aktif (tidak ada snapshot tersimpan untuk periode ini)" };
  const preferredType = period === currentPeriod ? "current" : "closing_previous_month";
  const preferred = candidates.filter((item) => ((item.history && item.history.upload || {}).reporting_type || "current") === preferredType);
  const selected = (preferred.length ? preferred : candidates).sort((a, b) => String(b.updated_at || b.date_end).localeCompare(String(a.updated_at || a.date_end)))[0];
  const dashboard = await getDashboard(selected.run_id, region, nop);
  return { dashboard, label: preferredType === "closing_previous_month" ? "Snapshot eKPI terakhir Closing bulan sebelumnya" : "Snapshot eKPI terbaru bulan berjalan" };
}
async function getMonthlyImprovementExport(id, region, nop, period, range = null) {
  const params = new URLSearchParams(), split = String(period || "").split("-");
  if (range) { params.set("date_from", range.from); params.set("date_to", range.to); }
  if (region) params.set("region", region); if (nop) params.set("nop", nop); if (split[0]) params.set("year", split[0]); if (split[1]) params.set("month", split[1]);
  const response = await fetch(`/api/runs/${id}/mttr-boosting/export.xlsx?${params}`);
  if (!response.ok) { let message = `Export gagal (${response.status})`; try { message = (await response.json()).detail || message; } catch (e) {} throw new Error(message); }
  const disposition = response.headers.get("content-disposition") || "", match = disposition.match(/filename="?([^";]+)"?/i);
  return { blob: await response.blob(), filename: match ? match[1] : `Peningkatan-KPI-B-${period || id}.xlsx` };
}
NopKpiImprovementView = function(props) {
  const { config, region, nop, dashboard, onRegion, onNop, onBack, period, setPeriod, range, setRange, boosting, boostingLoading, boostingError, exportLoading, onExportAll, onExportNop, snapshotLabel } = props;
  const rowLookup = Object.fromEntries(dashboard.dataset.rows.map((row) => [row.key, row])), options = Object.entries(config.regions).flatMap(([regional, nops]) => nops.map((name) => ({ regional, name }))).filter((item) => !region || item.regional === region), latest = new Map();
  dashboard.dataset.nops.forEach((item) => { if ((!region || item.region === region) && (!nop || item.name === nop)) { const previous = latest.get(item.name); if (!previous || String(item.date || dashboard.dataset.date) >= String(previous.date || dashboard.dataset.date)) latest.set(item.name, item); } });
  const activeBoosting = boosting || { ticket_summaries: {}, available_periods: [] }, dataWindow = activeBoosting.data_window || {}, nops = [...latest.values()].filter((item) => Number((activeBoosting.ticket_summaries[item.name] || {}).source_rows) > 0);
  return React.createElement("section", { className: "corporate-panel kpi-nop-detail" },
    React.createElement("button", { type: "button", className: "pm-site-back kpi-improvement-back", onClick: onBack }, React.createElement("span", { "aria-hidden": true }, "←"), " Kembali ke KPI Table"),
    React.createElement("div", { className: "kpi-nop-detail-head" }, React.createElement("div", null, React.createElement("p", { className: "pm-site-eyebrow" }, "PENINGKATAN KPI NOP"), React.createElement("h2", null, "Evaluasi KPI Ticketing Activity & Alarm Handling B.1 - B.3"), React.createElement("p", null, "Pilih Bulan/Tahun untuk memakai versi file data yang diunggah pada bulan tersebut.")), React.createElement("div", { className: "kpi-nop-count" }, React.createElement("strong", { className: "kpi-num" }, nops.length), React.createElement("span", null, "NOP ditampilkan"))),
    React.createElement("div", { className: "kpi-improvement-filters" }, React.createElement("div", { className: "kpi-improvement-filter-monthly-row" },
      React.createElement("div", null, React.createElement("label", { className: "filter-label" }, "REGIONAL"), React.createElement("select", { value: region, onChange: (event) => onRegion(event.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, React.createElement("option", { value: "" }, "All Regional"), Object.keys(config.regions).map((name) => React.createElement("option", { key: name, value: name }, name)))),
      React.createElement("div", null, React.createElement("label", { className: "filter-label" }, "NOP"), React.createElement("select", { value: nop, onChange: (event) => onNop(event.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" }, React.createElement("option", { value: "" }, "All NOP Cluster"), options.map((item) => React.createElement("option", { key: `${item.regional}-${item.name}`, value: item.name }, compactNop(item.name))))),
      React.createElement("div", null, React.createElement("label", { className: "filter-label" }, "BULAN / TAHUN"), React.createElement("input", { type: "month", value: period, onChange: (event) => setPeriod(event.target.value), className: "control h-9 min-w-0 w-full px-3 text-[10px] font-semibold" })),
      React.createElement("div", { className: "kpi-improvement-export-actions" }, React.createElement("label", { className: "filter-label" }, "SLIDE PPT"), React.createElement("button", { type: "button", className: "pm-export-button kpi-slide-button kpi-export-all-button", onClick: props.onOpenSlide, title: "Buat gambar resolusi tinggi 4 pilar severity B.1 untuk slide PowerPoint" }, React.createElement("svg", { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, "aria-hidden": true }, React.createElement("rect", { x: 3, y: 4, width: 18, height: 16, rx: 2 }), React.createElement("path", { d: "m3 16 5-5 4 4 3-3 6 6" }), React.createElement("circle", { cx: 16, cy: 9, r: 1.6 })), "Buat Image Slide MTTR")))),
    React.createElement(YearWeekPicker, { dateFrom: range ? range.from : period + "-01", dateTo: range ? range.to : period + "-" + String(new Date(Date.UTC(+period.slice(0, 4), +period.slice(5, 7), 0)).getUTCDate()).padStart(2, "0"), onRange: setRange, available: activeBoosting.available_dates || null }),
    React.createElement("div", { className: "kpi-data-window", "aria-label": "Cakupan tanggal data KPI B.1 sampai B.3" }, React.createElement("div", null, React.createElement("span", null, "CAKUPAN DATA B.1–B.3"), React.createElement("strong", null, dataWindow.start && dataWindow.end ? `${kpiDataDate(dataWindow.start)} — ${kpiDataDate(dataWindow.end)}` : "Tanggal data belum tersedia")), React.createElement("div", { className: "kpi-data-window-metric" }, React.createElement("span", null, "DATA TERAKHIR"), React.createElement("b", null, kpiDataDate(dataWindow.end))), React.createElement("div", { className: "kpi-data-window-metric" }, React.createElement("span", null, "RECORD BULAN INI"), React.createElement("b", null, Number(dataWindow.records || 0).toLocaleString("id-ID")))),
    boostingError && React.createElement("p", { className: "pm-site-error", role: "alert" }, boostingError),
    boostingLoading ? React.createElement("div", { className: "kpi-nop-empty" }, React.createElement("strong", null, "Memuat data MTTR P90..."), React.createElement("p", null, "Menentukan sumber KPIData B.1-B.3 dan fallback Ticket SWFM pada bulan aktif.")) : React.createElement("div", { style: { display: "contents" } }, React.createElement("div", { className: "kpi-scrollbar preventive-card-list kpi-nop-improve-list" }, nops.map((item) => React.createElement(NopImprovementCard, { key: item.name, item, dashboard, rowLookup, periodLabel: monthlyPeriodLabel(period), onExportNop, ticketSummary: activeBoosting.ticket_summaries[item.name] || {} }))), !nops.length && React.createElement("div", { className: "kpi-nop-empty" }, React.createElement("strong", null, "Tidak ada ticket yang terdeteksi"), React.createElement("p", null, "Belum ada kombinasi NOP, komponen B, severity, dan bulan yang sesuai dengan filter aktif."))));
};
NopKpiImprovement = class NopKpiImprovement extends React.Component {
  constructor(props) { super(props); this.requestRevision = 0; this.requestController = null; this.state = { period: monthlyBoostingPeriod(props.dashboard.dataset.date), range: null, boosting: null, snapshotDashboard: props.dashboard, snapshotLabel: "Snapshot eKPI aktif", boostingLoading: true, boostingError: "", exportLoading: false, slideOpen: false }; }
  componentDidMount() { this.load(); }
  componentDidUpdate(previous) { if (previous.runId !== this.props.runId || previous.region !== this.props.region || previous.nop !== this.props.nop) this.load(); }
  componentWillUnmount() { if (this.requestController) this.requestController.abort(); }
  async load() { const period = this.state.period, split = period.split("-"), revision = ++this.requestRevision; if (this.requestController) this.requestController.abort(); const controller = new AbortController(); this.requestController = controller; this.setState({ boosting: null, boostingLoading: true, boostingError: "" }); try { const params = new URLSearchParams({ year: split[0], month: split[1], region: this.props.region || "", nop: this.props.nop || "" }); if (this.state.range) { params.set("date_from", this.state.range.from); params.set("date_to", this.state.range.to); } const [boosting, snapshot] = await Promise.all([api(`/api/runs/${this.props.runId}/mttr-boosting?${params}`, { signal: controller.signal }), snapshotDashboardForPeriod(period, this.props.region, this.props.nop, this.props.dashboard)]); if (revision === this.requestRevision) this.setState({ boosting, snapshotDashboard: snapshot.dashboard, snapshotLabel: snapshot.label, boostingError: "" }); } catch (error) { if (error.name !== "AbortError" && revision === this.requestRevision) this.setState({ boostingError: error.message }); } finally { if (revision === this.requestRevision) this.setState({ boostingLoading: false }); } }
  setPeriod = (period) => this.setState({ period, range: null }, () => this.load());
  // Filter mingguan: range { from, to } membatasi ticket; mengganti Bulan/Tahun menghapusnya.
  setRange = (from, to) => this.setState({ range: { from, to } }, () => this.load());
  exportAll = async () => { this.setState({ exportLoading: true, boostingError: "" }); try { const file = await getMonthlyImprovementExport(this.props.runId, "", "", this.state.period, this.state.range); downloadBlob(file.blob, file.filename); } catch (error) { this.setState({ boostingError: error.message }); } finally { this.setState({ exportLoading: false }); } };
  exportNop = async (nopName) => { this.setState({ exportLoading: true, boostingError: "" }); try { const file = await getMonthlyImprovementExport(this.props.runId, "", nopName, this.state.period, this.state.range); downloadBlob(file.blob, file.filename); } catch (error) { this.setState({ boostingError: error.message }); } finally { this.setState({ exportLoading: false }); } };
  render() { return React.createElement("div", { style: { display: "contents" } }, this.renderView(), this.state.slideOpen && window.MttrSlideDialog ? React.createElement(window.MttrSlideDialog, { period: this.state.period, range: this.state.range, onClose: () => this.setState({ slideOpen: false }) }) : null); }
  renderView() { return React.createElement(NopKpiImprovementView, { ...this.props, dashboard: this.state.snapshotDashboard || this.props.dashboard, snapshotLabel: this.state.snapshotLabel, period: this.state.period, setPeriod: this.setPeriod, range: this.state.range, setRange: this.setRange, boosting: this.state.boosting, boostingLoading: this.state.boostingLoading, boostingError: this.state.boostingError, exportLoading: this.state.exportLoading, onExportAll: this.exportAll, onExportNop: this.exportNop, onOpenSlide: () => this.setState({ slideOpen: true }) }); }
};
class KpiDetailBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    return this.state.error ? /* @__PURE__ */ React.createElement("section", { className: "corporate-panel p-5 text-red-700" }, "Detail NOP gagal ditampilkan: ", this.state.error.message) : this.props.children;
  }
}
class KpiWorkspace extends React.Component {
  constructor(props) {
    super(props);
    this.state = { showImprovement: new URLSearchParams(window.location.search).get("view") === "improvement" };
  }
  componentDidMount() {
    this.resetFromSidebar = () => this.setState({ showImprovement: false });
    window.addEventListener("app:navigate", this.resetFromSidebar);
  }
  componentWillUnmount() {
    window.removeEventListener("app:navigate", this.resetFromSidebar);
  }
  render() {
    const { config, dashboard, region, nop, rowGroup, onRegion, onNop, onRowGroup, rangeStart, rangeEnd, rangeLoading, onRangeDate, onClearRange, tableRef, runId, onTicketUploaded } = this.props;
    const { showImprovement } = this.state;
    const hasNop = dashboard.dataset.nops.length > 0;
    if (showImprovement) return /* @__PURE__ */ React.createElement(KpiDetailBoundary, null, /* @__PURE__ */ React.createElement(NopKpiImprovement, { config, region, nop, dashboard, rangeStart, rangeEnd, onRegion, onNop, runId, onTicketUploaded, onBack: () => this.setState({ showImprovement: false }) }));
    return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel min-w-0 p-5" }, /* @__PURE__ */ React.createElement(FilterBar, { config, region, nop, rowGroup, onRegion, onNop, onRowGroup }), /* @__PURE__ */ React.createElement("div", { className: "mt-4 border-b border-slate-200 pb-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-end gap-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "filter-label mb-1 block" }, "DATE FROM"), /* @__PURE__ */ React.createElement("input", { "aria-label": "Tanggal awal KPI table", type: "date", value: rangeStart, onChange: (e) => onRangeDate("rangeStart", e.target.value), className: "control h-9 w-[135px] px-3 text-[10px] font-semibold" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "filter-label mb-1 block" }, "DATE TO"), /* @__PURE__ */ React.createElement("input", { "aria-label": "Tanggal akhir KPI table", type: "date", value: rangeEnd, onChange: (e) => onRangeDate("rangeEnd", e.target.value), className: "control h-9 w-[135px] px-3 text-[10px] font-semibold" })), /* @__PURE__ */ React.createElement("button", { onClick: onClearRange, disabled: !rangeStart && !rangeEnd, className: "btn-secondary h-9 whitespace-nowrap px-3 text-[10px] font-semibold disabled:opacity-40" }, "Reset date"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "filter-label mb-1 block" }, "ANALISIS"), /* @__PURE__ */ React.createElement("button", { type: "button", disabled: !hasNop, onClick: () => hasNop && this.setState({ showImprovement: true }), className: "btn-primary h-9 whitespace-nowrap px-4 text-[10px] font-semibold disabled:cursor-not-allowed disabled:opacity-40", title: "Buka peningkatan KPI seluruh komponen B" }, "PENINGKATAN KPI"))), /* @__PURE__ */ React.createElement("p", { className: "mt-2 text-[10px] text-slate-400" }, rangeLoading ? "Memuat data pada rentang tanggal..." : rangeStart && rangeEnd ? "Menampilkan semua upload pada rentang yang dipilih." : nop ? `Analisis card akan dibuka untuk ${compactNop(nop)}.` : "Analisis card akan menampilkan seluruh NOP sesuai filter Regional dan NOP.")), /* @__PURE__ */ React.createElement("div", { className: "mt-5" }, /* @__PURE__ */ React.createElement(KpiTable, { tableRef, dashboard, region, nop, rowGroup })));
  }
}
function kpiClosingPeriodInfo() {
  const pieces = {}, values = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  values.forEach((part) => { pieces[part.type] = part.value; });
  const day = Number(pieces.day); if (day < 1 || day > 5) return null;
  let year = Number(pieces.year), month = Number(pieces.month) - 1; if (!month) { month = 12; year--; }
  const text = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(Date.UTC(year, month - 1, 1)));
  return { label: `${text} +${day}`, detail: `Masa closing H+${day}: KPI Table dan ekspor SWFM masih menggunakan periode ${text}.` };
}
KpiWorkspace = class KpiWorkspace extends React.Component {
  constructor(props) { super(props); this.state = { showImprovement: new URLSearchParams(window.location.search).get("view") === "improvement" }; }
  componentDidMount() { this.resetFromSidebar = () => this.setState({ showImprovement: false }); window.addEventListener("app:navigate", this.resetFromSidebar); }
  componentWillUnmount() { window.removeEventListener("app:navigate", this.resetFromSidebar); }
  render() {
    const { config, dashboard, region, nop, rowGroup, onRegion, onNop, onRowGroup, rangeStart, rangeEnd, rangeLoading, onRangeDate, onClearRange, tableRef, runId, onTicketUploaded } = this.props, showImprovement = this.state.showImprovement, hasNop = dashboard.dataset.nops.length > 0, closing = kpiClosingPeriodInfo();
    if (showImprovement) return React.createElement(KpiDetailBoundary, null, React.createElement(NopKpiImprovement, { config, region, nop, dashboard, rangeStart, rangeEnd, onRegion, onNop, runId, onTicketUploaded, onBack: () => this.setState({ showImprovement: false }) }));
    return React.createElement("section", { className: "corporate-panel min-w-0 p-5" }, React.createElement(FilterBar, { config, region, nop, rowGroup, onRegion, onNop, onRowGroup }), React.createElement("div", { className: "mt-4 border-b border-slate-200 pb-4" },
      React.createElement("div", { className: "flex items-end gap-3" }, React.createElement("div", null, React.createElement("label", { className: "filter-label mb-1 block" }, "DATE FROM"), React.createElement("input", { "aria-label": "Tanggal awal KPI table", type: "date", value: rangeStart, onChange: (e) => onRangeDate("rangeStart", e.target.value), className: "control h-9 w-[135px] px-3 text-[10px] font-semibold" })), React.createElement("div", null, React.createElement("label", { className: "filter-label mb-1 block" }, "DATE TO"), React.createElement("input", { "aria-label": "Tanggal akhir KPI table", type: "date", value: rangeEnd, onChange: (e) => onRangeDate("rangeEnd", e.target.value), className: "control h-9 w-[135px] px-3 text-[10px] font-semibold" })), React.createElement("button", { onClick: onClearRange, disabled: !rangeStart && !rangeEnd, className: "btn-secondary h-9 whitespace-nowrap px-3 text-[10px] font-semibold disabled:opacity-40" }, "Reset date"), React.createElement("div", null, React.createElement("label", { className: "filter-label mb-1 block" }, "ANALISIS"), React.createElement("button", { type: "button", disabled: !hasNop, onClick: () => hasNop && this.setState({ showImprovement: true }), className: "btn-primary h-9 whitespace-nowrap px-4 text-[10px] font-semibold disabled:cursor-not-allowed disabled:opacity-40", title: "Buka peningkatan KPI seluruh komponen B" }, "PENINGKATAN KPI"))),
      closing && React.createElement("div", { className: "kpi-closing-period" }, React.createElement("b", null, `Periode KPI: ${closing.label}`), React.createElement("span", null, closing.detail)),
      React.createElement("p", { className: "mt-2 text-[10px] text-slate-400" }, rangeLoading ? "Memuat data pada rentang tanggal..." : rangeStart && rangeEnd ? "Menampilkan semua upload pada rentang yang dipilih." : nop ? `Analisis card akan dibuka untuk ${compactNop(nop)}.` : "Analisis card akan menampilkan seluruh NOP sesuai filter Regional dan NOP.")), React.createElement("div", { className: "mt-5" }, React.createElement(KpiTable, { tableRef, dashboard, region, nop, rowGroup })));
  }
};
// KPI Table dapat membedakan file Closing dan Bulan berjalan pada tanggal upload yang sama.
function closingSnapshotLabel(uploadDate) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(uploadDate || ""))) return "-";
  const date = new Date(`${uploadDate}T00:00:00Z`);
  const previousMonth = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - 1, 1));
  const month = new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: "UTC" }).format(previousMonth);
  return `${month}+${String(date.getUTCDate()).padStart(2, "0")}`;
}
excelDateLabel = function(value) {
  if (!value) return "-";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value))) return String(value);
  const date = new Date(`${value}T00:00:00`), month = new Intl.DateTimeFormat("en-US", { month: "short" }).format(date);
  return `${month}-${String(date.getDate()).padStart(2, "0")}`;
};
mergeRangeDashboards = function(dashboards, dates, labels) {
  const latest = dashboards[dashboards.length - 1]; if (!latest) return null;
  const nops = dashboards.flatMap((dashboard, dashboardIndex) => dashboard.dataset.nops.map((item, itemIndex) => ({ ...item, date: (labels || [])[dashboardIndex] || (dates || [])[dashboardIndex] || dashboard.dataset.date, entryKey: `${(labels || [])[dashboardIndex] || (dates || [])[dashboardIndex] || dashboard.dataset.date}-${item.name}-${dashboardIndex}-${itemIndex}` })));
  return { ...latest, dataset: { ...latest.dataset, nops } };
};
KpiWorkspace = class KpiWorkspace extends React.Component {
  constructor(props) { super(props); this.requestRevision = 0; this.state = { showImprovement: new URLSearchParams(window.location.search).get("view") === "improvement", periodType: "current", filteredDashboard: null, filterLoading: false, filterError: "" }; }
  componentDidMount() { this.resetFromSidebar = () => this.setState({ showImprovement: false }); window.addEventListener("app:navigate", this.resetFromSidebar); this.loadPeriod(); }
  componentDidUpdate(previousProps, previousState) { if (previousProps.rangeStart !== this.props.rangeStart || previousProps.rangeEnd !== this.props.rangeEnd || previousProps.region !== this.props.region || previousProps.nop !== this.props.nop || previousState.periodType !== this.state.periodType) this.loadPeriod(); }
  componentWillUnmount() { window.removeEventListener("app:navigate", this.resetFromSidebar); window.dispatchEvent(new CustomEvent("kpi:filtered-dashboard", { detail: { dashboard: null } })); }
  async loadPeriod() {
    const { rangeStart, rangeEnd, region, nop } = this.props, periodType = this.state.periodType;
    if (!rangeStart || !rangeEnd || rangeStart > rangeEnd) { this.setState({ filteredDashboard: null, filterLoading: false, filterError: "" }, () => window.dispatchEvent(new CustomEvent("kpi:filtered-dashboard", { detail: { dashboard: null } }))); return; }
    const revision = ++this.requestRevision;
    this.setState({ filterLoading: true, filteredDashboard: null, filterError: "" });
    try {
      const history = await getHistory();
      const selected = (history.items || []).filter((item) => {
        const upload = item.history && item.history.upload || {};
        const filename = String(upload.filename || item.history && item.history.file || item.filename || "");
        const source = filename.match(/(20\d{2})(0?[1-9]|1[0-2])(?:\D|$)/);
        const uploadDate = String(item.date_end || "");
        const sourcePeriod = upload.reporting_period && upload.reporting_period.source_period || (source ? `${source[1]}-${String(source[2]).padStart(2, "0")}` : uploadDate.slice(0, 7));
        const previous = new Date(`${uploadDate}T00:00:00Z`);
        previous.setUTCMonth(previous.getUTCMonth() - 1);
        const isClosing = upload.reporting_type ? upload.reporting_type === "closing_previous_month" : Boolean(source && Number(source[1]) === previous.getUTCFullYear() && Number(source[2]) === previous.getUTCMonth() + 1);
        const belongsToSelectedPeriod = periodType === "closing_previous_month" ? isClosing : Boolean(source && !isClosing);
        // DATE FROM/TO selalu berarti tanggal upload. Misalnya saat Closing
        // Oktober di-upload pada 1 dan 2 November, range Nov+01–Nov+02 hanya
        // boleh memilih dua upload tersebut. sourcePeriod hanya metadata isi
        // file, tidak pernah dipakai sebagai rentang pembanding.
        const dateMatches = uploadDate >= rangeStart && uploadDate <= rangeEnd;
        return dateMatches && belongsToSelectedPeriod;
      });
      const byDate = new Map();
      selected.forEach((item) => { const previous = byDate.get(item.date_end); if (!previous || String(item.updated_at || "") >= String(previous.updated_at || "")) byDate.set(item.date_end, item); });
      // Perbandingan mengikuti tanggal upload dalam filter aktif. Jadi dua file
      // Closing Oktober yang diunggah pada Nov+01 dan Nov+02 dibandingkan satu
      // sama lain; source period hanya menjelaskan bahwa isi keduanya Oktober.
      const matches = [...byDate.values()].sort((a, b) => String(a.date_end).localeCompare(String(b.date_end)) || String(a.updated_at || "").localeCompare(String(b.updated_at || "")));
      if (!matches.length) { if (revision !== this.requestRevision) return; this.setState({ filteredDashboard: null, filterError: `Tidak ada data ${periodType === "closing_previous_month" ? "Closing bulan sebelumnya" : "Bulan berjalan"} pada rentang tanggal upload ini.` }, () => window.dispatchEvent(new CustomEvent("kpi:filtered-dashboard", { detail: { dashboard: null } }))); return; }
      const sourcePeriods = matches.map((item) => {
        const upload = item.history && item.history.upload || {};
        const filename = String(upload.filename || item.history && item.history.file || item.filename || "");
        const source = filename.match(/(20\d{2})(0?[1-9]|1[0-2])(?:\D|$)/);
        return upload.reporting_period && upload.reporting_period.source_period || (source ? `${source[1]}-${String(source[2]).padStart(2, "0")}` : String(item.date_end || "").slice(0, 7));
      });
      // Closing menampilkan bulan sebelumnya + hari upload (mis. Okt+09).
      // Tanggal upload asli tetap dipakai untuk filter dan perbandingan snapshot.
      const labels = matches.map((item) => {
        if (periodType !== "closing_previous_month") return excelDateLabel(item.date_end);
        return closingSnapshotLabel(item.date_end);
      });
      const latestSourcePeriod = sourcePeriods[sourcePeriods.length - 1];
      const baselineItem = matches.length > 1 ? matches[matches.length - 2] : null;
      const dashboards = await Promise.all(matches.map((item, index) => getDashboard(item.run_id, region, nop, index === matches.length - 1 ? baselineItem ? baselineItem.run_id : "__none__" : "")));
      const filteredDashboard = mergeRangeDashboards(dashboards, matches.map((item) => item.date_end), labels);
      if (filteredDashboard && filteredDashboard.analysis) {
        filteredDashboard.analysis = { ...filteredDashboard.analysis, date: labels[labels.length - 1], previous_date: baselineItem ? labels[labels.length - 2] : null, reporting_period: { type: periodType, source_period: latestSourcePeriod } };
      }
      if (revision !== this.requestRevision) return;
      this.setState({ filteredDashboard }, () => window.dispatchEvent(new CustomEvent("kpi:filtered-dashboard", { detail: { dashboard: filteredDashboard, periodType, sourcePeriods } })));
    } catch (error) { if (revision === this.requestRevision) this.setState({ filteredDashboard: null, filterError: `Filter KPI gagal: ${error.message}` }, () => window.dispatchEvent(new CustomEvent("kpi:filtered-dashboard", { detail: { dashboard: null } }))); } finally { if (revision === this.requestRevision) this.setState({ filterLoading: false }); }
  }
  render() {
    const { config, region, nop, rowGroup, onRegion, onNop, onRowGroup, rangeStart, rangeEnd, rangeLoading, onRangeDate, onClearRange, tableRef, runId, onTicketUploaded } = this.props;
    const emptyDashboard = { ...this.props.dashboard, dataset: { ...this.props.dashboard.dataset, nops: [] } };
    const dashboard = rangeStart && rangeEnd ? this.state.filteredDashboard || emptyDashboard : this.props.dashboard, showImprovement = this.state.showImprovement, hasNop = dashboard.dataset.nops.length > 0;
    if (showImprovement) return React.createElement(KpiDetailBoundary, null, React.createElement(NopKpiImprovement, { config, region, nop, dashboard, rangeStart, rangeEnd, onRegion, onNop, runId, onTicketUploaded, onBack: () => this.setState({ showImprovement: false }) }));
    return React.createElement("section", { className: "corporate-panel min-w-0 p-5" }, React.createElement(FilterBar, { config, region, nop, rowGroup, onRegion, onNop, onRowGroup }), React.createElement("div", { className: "mt-4 border-b border-slate-200 pb-4" }, React.createElement("div", { className: "flex items-end gap-3" }, React.createElement("div", null, React.createElement("label", { className: "filter-label mb-1 block" }, "DATE FROM"), React.createElement("input", { type: "date", value: rangeStart, onChange: (e) => onRangeDate("rangeStart", e.target.value), className: "control h-9 w-[135px] px-3 text-[10px] font-semibold" })), React.createElement("div", null, React.createElement("label", { className: "filter-label mb-1 block" }, "DATE TO"), React.createElement("input", { type: "date", value: rangeEnd, onChange: (e) => onRangeDate("rangeEnd", e.target.value), className: "control h-9 w-[135px] px-3 text-[10px] font-semibold" })), React.createElement("div", null, React.createElement("label", { className: "filter-label mb-1 block" }, "PERIODE DATA"), React.createElement("select", { value: this.state.periodType, onChange: (e) => this.setState({ periodType: e.target.value }), className: "control h-9 w-[210px] px-3 text-[10px] font-semibold" }, React.createElement("option", { value: "closing_previous_month" }, "Closing bulan sebelumnya"), React.createElement("option", { value: "current" }, "Bulan berjalan"))), React.createElement("button", { onClick: onClearRange, disabled: !rangeStart && !rangeEnd, className: "btn-secondary h-9 whitespace-nowrap px-3 text-[10px] font-semibold disabled:opacity-40" }, "Reset date"), React.createElement("div", null, React.createElement("label", { className: "filter-label mb-1 block" }, "ANALISIS"), React.createElement("button", { type: "button", disabled: !hasNop, onClick: () => hasNop && this.setState({ showImprovement: true }), className: "btn-primary h-9 whitespace-nowrap px-4 text-[10px] font-semibold disabled:cursor-not-allowed disabled:opacity-40" }, "PENINGKATAN KPI"))), React.createElement("p", { className: "mt-2 text-[10px] text-red-600" }, this.state.filterError || (this.state.filterLoading || rangeLoading ? "Memuat data KPI Table..." : ""))), React.createElement("div", { className: "mt-5" }, React.createElement(KpiTable, { tableRef, dashboard, region, nop, rowGroup })));
  }
};
class LegacyKpiCategoryTrend extends React.Component {
  constructor(props) {
    super(props);
    this.state = { items: [], historyItems: [], loading: true, filteredDashboard: null, recapScope: "filtered", recapMonth: "", recapDashboard: null, recapLoading: false };
  }
  componentDidMount() {
    this.onFilteredKpiDashboard = (event) => this.setState({ filteredDashboard: (event.detail == null ? void 0 : event.detail.dashboard) || null });
    window.addEventListener("kpi:filtered-dashboard", this.onFilteredKpiDashboard);
    this.load();
  }
  componentDidUpdate(previous) {
    if (previous.runId !== this.props.runId) this.load();
  }
  componentWillUnmount() {
    window.removeEventListener("kpi:filtered-dashboard", this.onFilteredKpiDashboard);
  }
  async load() {
    this.setState({ loading: true });
    try {
      const history = await getHistory();
      // Gunakan periode sumber data, bukan tanggal upload. File Closing Oktober
      // yang diunggah pada November tetap tampil sebagai Oktober di visualisasi.
      const latestByMonth = /* @__PURE__ */ new Map();
      for (const item of (history.items || []).sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)))) {
        const month = this.sourcePeriod(item);
        if (month && !latestByMonth.has(month)) latestByMonth.set(month, item);
      }
      const selected = [...latestByMonth.values()].sort((a, b) => this.sourcePeriod(a).localeCompare(this.sourcePeriod(b))).slice(-12);
      const dashboards = await Promise.all(selected.map((item) => getDashboard(item.run_id)));
      this.setState({ items: selected.map((item, index) => ({ date: this.sourcePeriod(item), dashboard: dashboards[index] })), historyItems: history.items || [], loading: false });
    } catch (error) {
      this.setState({ items: [], historyItems: [], loading: false });
    }
  }
  sourcePeriod(item) {
    const upload = item.history && item.history.upload || {}, saved = upload.reporting_period && upload.reporting_period.source_period;
    if (saved) return saved;
    const uploadDate = String(item.date_end || "");
    if (upload.reporting_type === "closing_previous_month" && /^\d{4}-\d{2}/.test(uploadDate)) {
      const date = new Date(`${uploadDate.slice(0, 7)}-01T00:00:00Z`); date.setUTCMonth(date.getUTCMonth() - 1);
      return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
    }
    return uploadDate.slice(0, 7);
  }
  async loadRecap() {
    const { recapScope, recapMonth, historyItems } = this.state;
    if (recapScope === "filtered") { this.setState({ recapDashboard: null, recapLoading: false }); return; }
    this.setState({ recapLoading: true, recapDashboard: null });
    try {
      const sourcePeriod = (item) => this.sourcePeriod(item);
      const candidates = historyItems.filter((item) => recapScope === "all" || sourcePeriod(item) === recapMonth).sort((a, b) => String(a.updated_at || a.date_end).localeCompare(String(b.updated_at || b.date_end)));
      const dashboards = await Promise.all(candidates.map((item) => getDashboard(item.run_id)));
      const latestByNop = new Map(); dashboards.forEach((dashboard) => (dashboard.dataset.nops || []).forEach((item) => latestByNop.set(`${item.region}|${item.name}`, item)));
      this.setState({ recapDashboard: { dataset: { nops: [...latestByNop.values()] } }, recapLoading: false });
    } catch (error) { this.setState({ recapDashboard: null, recapLoading: false }); }
  }
  setRecapScope(scope) { this.setState({ recapScope: scope }, () => this.loadRecap()); }
  setRecapMonth(month) { this.setState({ recapMonth: month }, () => this.loadRecap()); }
  exportImage(groups) {
    const canvas = document.createElement("canvas"), width = 1600, height = 900, context = canvas.getContext("2d"), palette = { K: "#C00000", C: "#FFC000", B: "#1683BA", BS: "#13C66B" }, labels = { K: "Kurang", C: "Cukup", B: "Baik", BS: "Baik Sekali" };
    canvas.width = width; canvas.height = height; context.fillStyle = "#FFFFFF"; context.fillRect(0, 0, width, height);
    context.fillStyle = "#173E68"; context.font = "700 34px Arial"; context.fillText("REKAP DISTRIBUSI KATEGORI KPI", 80, 76);
    context.fillStyle = "#64758B"; context.font = "22px Arial"; context.fillText("Satu NOP dihitung sekali berdasarkan upload terakhir pada filter aktif", 80, 112);
    const rows = groups.map((group) => { const counts = { K: 0, C: 0, B: 0, BS: 0 }; group.bars.forEach((bar) => Object.keys(counts).forEach((key) => counts[key] += Number(bar.counts[key] || 0))); return { name: group.name, counts, total: Object.values(counts).reduce((sum, value) => sum + value, 0) }; }).filter((row) => row.total);
    const baseline = 700, chartHeight = 430, startX = 140, chartWidth = width - 260, barWidth = Math.min(250, Math.max(140, chartWidth / Math.max(rows.length, 1) * .48));
    context.strokeStyle = "#CBD5E1"; context.lineWidth = 2; context.beginPath(); context.moveTo(80, baseline); context.lineTo(width - 80, baseline); context.stroke();
    rows.forEach((row, index) => { const x = startX + (index + .5) * chartWidth / rows.length - barWidth / 2; let y = baseline; ["K", "C", "B", "BS"].forEach((key) => { const value = row.counts[key], h = chartHeight * value / row.total; if (!value) return; y -= h; context.fillStyle = palette[key]; context.fillRect(x, y, barWidth, h); if (h > 28) { context.fillStyle = "#FFFFFF"; context.font = "700 22px Arial"; context.textAlign = "center"; context.fillText(String(value), x + barWidth / 2, y + h / 2 + 8); } }); context.fillStyle = "#334155"; context.font = "700 20px Arial"; context.textAlign = "center"; context.fillText(row.name, x + barWidth / 2, baseline + 40); context.font = "18px Arial"; context.fillText(`${row.total} NOP`, x + barWidth / 2, baseline + 70); });
    context.textAlign = "left"; let legendX = 80; Object.keys(labels).forEach((key) => { context.fillStyle = palette[key]; context.fillRect(legendX, 790, 22, 22); context.fillStyle = "#475569"; context.font = "18px Arial"; context.fillText(labels[key], legendX + 32, 808); legendX += 220; });
    canvas.toBlob((blob) => { if (blob) downloadBlob(blob, `Rekap-Kategori-KPI-${todayIso()}.png`); }, "image/png");
  }
  render() {
    const { region, nop } = this.props, monthName = (value) => { const text = String(value || ""); if (!/^\d{4}-\d{2}/.test(text)) return text || "-"; return new Intl.DateTimeFormat("id-ID", { month: "short" }).format(/* @__PURE__ */ new Date(`${text.slice(0, 7)}-01T00:00:00`)).replace(".", ""); };
    const filterDashboard = this.state.filteredDashboard || { dataset: { nops: this.state.items.flatMap((entry) => entry.dashboard && entry.dashboard.dataset && entry.dashboard.dataset.nops || []) } };
    const filteredItems = (() => { const latestByNop = new Map(); (filterDashboard.dataset.nops || []).forEach((item) => latestByNop.set(`${item.region}|${item.name}`, item)); return [{ date: "Rekap akhir periode", dashboard: { dataset: { nops: [...latestByNop.values()] } } }]; })();
    const recapDashboard = this.state.recapScope === "filtered" ? filterDashboard : this.state.recapDashboard;
    const recapItems = recapDashboard ? [{ date: "Rekap akhir periode", dashboard: recapDashboard }] : null;
    const recapMonths = [...new Set(this.state.historyItems.map((item) => this.sourcePeriod(item)).filter(Boolean))].sort().reverse();
    const periodLabel = (month) => new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`));
    const regions = ["R01_Sumbagut", "R02_Sumbagsel", "R10_Sumbagteng"];
    const palette = { K: "#C00000", C: "#FFC000", B: "#1683BA", BS: "#13C66B" };
    const labels = { K: "Kurang", C: "Cukup", B: "Baik", BS: "Baik Sekali" };
    const chartItems = recapItems || this.state.items;
    const groups = regions.filter((name) => !region || region === name).map((name) => ({ name, bars: chartItems.map((entry) => {
      var _a, _b;
      const nops = (((_b = (_a = entry.dashboard) == null ? void 0 : _a.dataset) == null ? void 0 : _b.nops) || []).filter((item) => item.region === name && (!nop || item.name === nop));
      const counts = { K: 0, C: 0, B: 0, BS: 0 };
      nops.forEach((item) => {
        var _a2;
        const key = String(((_a2 = item.values) == null ? void 0 : _a2.category) || "");
        if (key in counts) counts[key]++;
      });
      return { date: entry.date, label: monthName(entry.date), counts, total: nops.length };
    }).filter((bar) => bar.total) })).filter((group) => group.bars.length);
    const graphColors = { K: "#C00000", C: "#FFC000", B: "#1683BA", BS: "#13C66B" }, graphOrder = ["K", "C", "B", "BS"], graphMaximum = Math.max(1, ...groups.flatMap((group) => graphOrder.map((key) => Number(group.bars[0] && group.bars[0].counts[key] || 0))));
    const recapControls = React.createElement("div", { className: "flex flex-wrap items-end gap-2" },
      React.createElement("div", null,
        React.createElement("label", { className: "filter-label mb-1 block" }, "REKAP DATA"),
        React.createElement("select", { value: this.state.recapScope, onChange: (event) => this.setRecapScope(event.target.value), className: "control h-8 min-w-[150px] px-2 text-[9px] font-semibold" },
          React.createElement("option", { value: "filtered" }, "Filter KPI Table"), React.createElement("option", { value: "month" }, "Rekap Bulan"), React.createElement("option", { value: "all" }, "All"))),
      this.state.recapScope === "month" && React.createElement("div", null,
        React.createElement("label", { className: "filter-label mb-1 block" }, "BULAN"),
        React.createElement("select", { value: this.state.recapMonth, onChange: (event) => this.setRecapMonth(event.target.value), className: "control h-8 min-w-[135px] px-2 text-[9px] font-semibold" },
          React.createElement("option", { value: "" }, "Pilih bulan"), recapMonths.map((month) => React.createElement("option", { key: month, value: month }, periodLabel(month))))),
      recapItems && groups.length && React.createElement("button", { type: "button", onClick: () => this.exportImage(groups), className: "btn-secondary flex h-8 items-center gap-2 px-3 text-[9px] font-semibold", style: { background: "#3979A5", borderColor: "#27628B", color: "#fff" } }, React.createElement(Download, { size: 12 }), "Download Image"));
    return React.createElement("section", { className: "corporate-panel p-5", "aria-label": "Rekap distribusi kategori KPI" },
      React.createElement("div", { className: "mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-4" },
        React.createElement("div", null, React.createElement("h3", { className: "section-title" }, "REKAP DISTRIBUSI KATEGORI KPI"), React.createElement("p", { className: "mt-1 text-[10px] text-slate-400" }, "Jumlah NOP pada kategori KPI terakhir sesuai pilihan rekap.")), recapControls),
      this.state.recapLoading ? React.createElement("p", { className: "p-8 text-center text-[10px] text-slate-400" }, "Menyiapkan rekap kategori KPI...") : groups.length ? React.createElement("div", { className: "grid gap-4", style: { gridTemplateColumns: `repeat(${groups.length},minmax(0,1fr))` } },
        groups.map((group) => {
          const bar = group.bars[0];
          const visibleKeys = graphOrder.filter((key) => Number(bar.counts[key] || 0) > 0);
          return React.createElement("article", { key: group.name, className: "border border-slate-200 bg-slate-50 p-4" },
            React.createElement("strong", { className: "block text-center text-[11px] text-[#40516A]" }, group.name),
            React.createElement("div", { className: "mt-4 flex items-end justify-center gap-3 border-b border-slate-300 px-2", style: { height: "250px" } },
              visibleKeys.map((key) => {
                const count = Number(bar.counts[key] || 0), height = count / Math.max(1, bar.total) * 100;
                return React.createElement("div", { key, className: "min-w-0 flex-1" },
                  React.createElement("div", { className: "flex items-end", style: { height: "214px" } },
                    React.createElement("div", { className: "flex w-full items-center justify-center rounded-t text-[11px] font-bold text-white", style: { height: `${height}%`, background: graphColors[key], overflow: "visible" } }, count)),
                  React.createElement("span", { className: "mt-2 block text-center text-[10px] font-semibold text-slate-500" }, key));
              })),
            React.createElement("p", { className: "mt-3 text-center text-[10px] font-semibold text-slate-500" }, `${bar.total} NOP`));
        })) : React.createElement("p", { className: "border border-dashed border-slate-300 p-8 text-center text-[10px] text-slate-400" }, this.state.recapScope === "month" && !this.state.recapMonth ? "Pilih bulan untuk menampilkan rekap." : "Belum ada data kategori KPI untuk pilihan rekap ini."));
    if (true) {
      const selectScope = React.createElement("select", { value: this.state.recapScope, onChange: (event) => this.setRecapScope(event.target.value), className: "control h-8 min-w-[150px] px-2 text-[9px] font-semibold" }, React.createElement("option", { value: "filtered" }, "Filter KPI Table"), React.createElement("option", { value: "month" }, "Rekap Bulan"), React.createElement("option", { value: "all" }, "All"));
      const selectMonth = this.state.recapScope === "month" && React.createElement("select", { value: this.state.recapMonth, onChange: (event) => this.setRecapMonth(event.target.value), className: "control h-8 min-w-[135px] px-2 text-[9px] font-semibold" }, React.createElement("option", { value: "" }, "Pilih bulan"), recapMonths.map((month) => React.createElement("option", { key: month, value: month }, periodLabel(month))));
      const recapContent = this.state.recapLoading ? React.createElement("p", { className: "p-8 text-center text-[10px] text-slate-400" }, "Menyiapkan rekap kategori KPI...") : groups.length ? React.createElement("div", { className: "grid gap-4", style: { gridTemplateColumns: `repeat(${groups.length},minmax(0,1fr))` } }, groups.map((group) => { const bar = group.bars[0], counts = bar.counts; return React.createElement("article", { key: group.name, className: "border border-slate-200 bg-slate-50 p-4" }, React.createElement("strong", { className: "block text-center text-[11px] text-[#40516A]" }, group.name), React.createElement("div", { className: "mt-3 grid grid-cols-4 gap-1 text-center text-[10px]" }, ["K", "C", "B", "BS"].map((key) => React.createElement("span", { key, className: "rounded px-1 py-2 font-semibold text-white", style: { background: palette[key] } }, `${key}: ${counts[key]}`))), React.createElement("p", { className: "mt-3 text-center text-[10px] font-semibold text-slate-500" }, `${bar.total} NOP`)); })) : React.createElement("p", { className: "border border-dashed border-slate-300 p-8 text-center text-[10px] text-slate-400" }, this.state.recapScope === "month" && !this.state.recapMonth ? "Pilih bulan untuk menampilkan rekap." : "Belum ada data kategori KPI untuk pilihan rekap ini.");
      return React.createElement("section", { className: "corporate-panel p-5", "aria-label": "Rekap distribusi kategori KPI" }, React.createElement("div", { className: "mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-4" }, React.createElement("div", null, React.createElement("h3", { className: "section-title" }, "REKAP DISTRIBUSI KATEGORI KPI"), React.createElement("p", { className: "mt-1 text-[10px] text-slate-400" }, "Satu NOP dihitung sekali menggunakan data terakhir sesuai pilihan rekap.")), React.createElement("div", { className: "flex flex-wrap items-end gap-2" }, selectScope, selectMonth, recapItems && groups.length && React.createElement("button", { type: "button", onClick: () => this.exportImage(groups), className: "btn-secondary flex h-8 items-center gap-2 px-3 text-[9px] font-semibold", style: { background: "#3979A5", borderColor: "#27628B", color: "#fff" } }, React.createElement(Download, { size: 12 }), "Download Image"))), recapContent);
    }
    if (filteredItems) return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel p-5", "aria-label": "Rekap distribusi kategori KPI" }, /* @__PURE__ */ React.createElement("div", { className: "mb-5 flex items-start justify-between gap-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { className: "section-title" }, "REKAP DISTRIBUSI KATEGORI KPI"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-[10px] text-slate-400" }, "Satu NOP dihitung sekali berdasarkan upload terakhir pada filter aktif.")), groups.length && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => this.exportImage(groups), className: "btn-secondary flex h-8 shrink-0 items-center gap-2 px-3 text-[9px] font-semibold", style: { background: "#3979A5", borderColor: "#27628B", color: "#fff" } }, /* @__PURE__ */ React.createElement(Download, { size: 12 }), "Download Image")), groups.length ? /* @__PURE__ */ React.createElement("div", { className: "grid gap-4", style: { gridTemplateColumns: `repeat(${groups.length},minmax(0,1fr))` } }, groups.map((group) => { const bar = group.bars[0], order = ["K", "C", "B", "BS"], colors = { K: "#C00000", C: "#FFC000", B: "#1683BA", BS: "#13C66B" }; return /* @__PURE__ */ React.createElement("article", { key: group.name, className: "border border-slate-200 bg-slate-50 p-4" }, /* @__PURE__ */ React.createElement("strong", { className: "block text-center text-[11px] text-[#40516A]" }, group.name), /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex h-[220px] flex-col-reverse overflow-hidden bg-slate-100" }, order.map((key) => bar.counts[key] ? /* @__PURE__ */ React.createElement("div", { key, className: "flex items-center justify-center text-[11px] font-semibold text-white", style: { height: `${bar.counts[key] / bar.total * 100}%`, flex: `0 0 ${bar.counts[key] / bar.total * 100}%`, background: colors[key] } }, bar.counts[key]) : null)), /* @__PURE__ */ React.createElement("p", { className: "mt-3 text-center text-[10px] font-semibold text-slate-500" }, `${bar.total} NOP`)); })) : /* @__PURE__ */ React.createElement("p", { className: "border border-dashed border-slate-300 p-8 text-center text-[10px] text-slate-400" }, "Belum ada data kategori KPI pada filter aktif."), /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex flex-wrap justify-center gap-5 text-[10px] text-[#596579]" }, [["K", "Kurang", "#C00000"], ["C", "Cukup", "#FFC000"], ["B", "Baik", "#1683BA"], ["BS", "Baik Sekali", "#13C66B"]].map(([key, label, color]) => /* @__PURE__ */ React.createElement("span", { key, className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("i", { className: "h-3 w-3", style: { background: color } }), label))));
    return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel p-5", "aria-label": "Distribusi kategori KPI per regional" }, /* @__PURE__ */ React.createElement("div", { className: "mb-5 flex items-center justify-between" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { className: "section-title" }, "DISTRIBUSI KATEGORI KPI"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-[10px] text-slate-400" }, "Komposisi NOP per bulan berdasarkan upload terakhir")), this.state.loading && /* @__PURE__ */ React.createElement(RefreshCw, { size: 15, className: "animate-spin text-[#173E68]" })), groups.length ? /* @__PURE__ */ React.createElement("div", { className: "grid min-h-[285px] items-end border-b border-l border-[#CBD5E1] px-4 pt-5", style: { gridTemplateColumns: `repeat(${groups.length},minmax(0,1fr))` } }, groups.map((group, groupIndex) => {
      const single = group.bars.length === 1, barStyle = single ? { display: "flex", flexDirection: "column-reverse", width: "82%", flex: "0 0 82%", height: 210 } : { display: "flex", flexDirection: "column-reverse", minWidth: 24, maxWidth: 48, flex: "1 1 0", height: 210 }, labelStyle = single ? { width: "82%", flex: "0 0 82%" } : { minWidth: 24, maxWidth: 48, flex: "1 1 0" };
      return /* @__PURE__ */ React.createElement("div", { key: group.name, className: "flex min-w-0 flex-col px-5", style: groupIndex ? { borderLeft: "1px solid #B8C4D2" } : {} }, /* @__PURE__ */ React.createElement("div", { className: "flex h-[210px] items-end justify-center gap-2" }, group.bars.map((bar) => /* @__PURE__ */ React.createElement("div", { key: `${group.name}-${bar.date}`, className: "flex flex-col-reverse overflow-hidden bg-slate-100", style: barStyle, title: `${group.name} ${bar.label}: ${bar.total} NOP` }, ["K", "C", "B", "BS"].map((key) => bar.counts[key] ? /* @__PURE__ */ React.createElement("div", { key, className: "flex items-center justify-center text-[10px] font-semibold text-white", style: { display: "flex", width: "100%", height: `${bar.counts[key] / bar.total * 100}%`, flex: `0 0 ${bar.counts[key] / bar.total * 100}%`, background: palette[key] } }, bar.counts[key]) : null)))), /* @__PURE__ */ React.createElement("div", { className: "mt-2 flex justify-center gap-2" }, group.bars.map((bar) => /* @__PURE__ */ React.createElement("span", { key: bar.date, className: "text-center text-[9px] text-slate-500", style: labelStyle }, bar.label))), /* @__PURE__ */ React.createElement("strong", { className: "mt-3 border-t border-[#D7DFE8] py-3 text-center text-[10px] font-medium text-[#5B6472]" }, group.name));
    })) : !this.state.loading && /* @__PURE__ */ React.createElement("p", { className: "border border-dashed border-slate-300 p-8 text-center text-[10px] text-slate-400" }, "Belum ada riwayat KPI untuk grafik distribusi."), /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex justify-center gap-6" }, Object.keys(labels).map((key) => /* @__PURE__ */ React.createElement("span", { key, className: "flex items-center gap-2 text-[10px] text-[#596579]" }, /* @__PURE__ */ React.createElement("i", { className: "h-3 w-3", style: { background: palette[key] } }), labels[key]))));
  }
}
class KpiCategoryTrend extends React.Component {
  constructor(props) {
    super(props);
    this.state = { dataset: null, loading: false, filteredPeriods: null, metric: "both", activated: false };
  }
  componentDidMount() {
    this.onFiltered = (event) => {
      const periods = (event.detail && event.detail.sourcePeriods || []).filter((value) => /^\d{4}-\d{2}$/.test(String(value)));
      this.setState({ filteredPeriods: periods.length ? periods : null });
    };
    this.onUploaded = () => { if (this.state.activated) this.load(); };
    window.addEventListener("kpi:filtered-dashboard", this.onFiltered);
    window.addEventListener("kpi-category-uploaded", this.onUploaded);
    if ("IntersectionObserver" in window) {
      this.observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        this.observer.disconnect();
        this.setState({ activated: true }, () => this.load());
      }, { rootMargin: "320px 0px" });
      if (this.root) this.observer.observe(this.root);
    } else this.setState({ activated: true }, () => this.load());
  }
  componentDidUpdate(previousProps, previousState) {
    if (!this.state.activated || !previousState.activated) return;
    const periodsChanged = JSON.stringify(previousState.filteredPeriods || []) !== JSON.stringify(this.state.filteredPeriods || []);
    if (previousProps.runId !== this.props.runId || previousProps.region !== this.props.region || previousProps.nop !== this.props.nop || periodsChanged) this.load();
  }
  componentWillUnmount() {
    window.removeEventListener("kpi:filtered-dashboard", this.onFiltered);
    window.removeEventListener("kpi-category-uploaded", this.onUploaded);
    if (this.observer) this.observer.disconnect();
  }
  async load() {
    this.setState({ loading: true });
    try {
      const response = await getKpiCategoryExport({ runId: this.props.runId, region: this.props.region, nop: this.props.nop, periods: this.state.filteredPeriods });
      this.setState({ dataset: response.dataset || null, loading: false });
    } catch (_error) { this.setState({ dataset: null, loading: false }); }
  }
  exportImage(charts, data, meta) {
    const width = charts.length === 1 ? 1800 : 2200, height = 940, margin = 74, gap = 24;
    const canvas = document.createElement("canvas"), context = canvas.getContext("2d");
    canvas.width = width; canvas.height = height;
    context.fillStyle = "#FFFFFF"; context.fillRect(0, 0, width, height);
    context.fillStyle = "#29496C"; context.font = "600 34px Arial"; context.fillText("REKAP DISTRIBUSI KATEGORI KPI", margin, 62);
    context.fillStyle = "#718198"; context.font = "18px Arial"; context.fillText("Kategori SON L1 dan SOMSA L0 sesuai filter aktif", margin, 91);
    const cardWidth = (width - margin * 2 - gap * (charts.length - 1)) / charts.length;
    charts.forEach((chart, chartIndex) => {
      const x = margin + chartIndex * (cardWidth + gap), y = 130, cardHeight = 660;
      // Every card starts from a predictable text alignment. The regional labels
      // below use center alignment, so without this reset the second card title
      // (SOMSA L0) can inherit the first card's alignment and appear misplaced.
      context.textAlign = "left";
      context.strokeStyle = "#D6DFE9"; context.lineWidth = 2; context.strokeRect(x, y, cardWidth, cardHeight);
      context.fillStyle = "#29496C"; context.font = "600 26px Arial"; context.fillText(chart.title, x + 24, y + 46);
      const regionWidth = cardWidth / data.regions.length;
      data.regions.forEach((region, regionIndex) => {
        const groupX = x + regionIndex * regionWidth, monthly = data.periods.map((period) => {
          const source = data.rows.filter((row) => row.region === region && row.period === period && String(row[chart.field] || "").trim()), counts = Object.fromEntries(meta.map((item) => [item.key, 0]));
          source.forEach((row) => { const label = String(row[chart.field] || "").trim().toLowerCase().replace(/\s+/g, " "); const match = meta.find((item) => item.key.toLowerCase() === label); if (match) counts[match.key] += 1; });
          return { period, counts, total: source.length };
        }).filter((item) => item.total);
        if (regionIndex) { context.strokeStyle = "#E1E7EE"; context.beginPath(); context.moveTo(groupX, y + 78); context.lineTo(groupX, y + cardHeight - 24); context.stroke(); }
        context.fillStyle = "#40516A"; context.font = "600 17px Arial"; context.textAlign = "center"; context.fillText(region, groupX + regionWidth / 2, y + 88);
        const barsX = groupX + 16, barsWidth = regionWidth - 32, barGap = 5, barWidth = (barsWidth - barGap * Math.max(0, monthly.length - 1)) / Math.max(monthly.length, 1), base = y + 586, barHeight = 420;
        monthly.forEach((month, index) => {
          let segmentY = base, barX = barsX + index * (barWidth + barGap);
          meta.forEach((item) => { const count = month.counts[item.key], segmentHeight = month.total ? barHeight * count / month.total : 0; if (!count) return; segmentY -= segmentHeight; context.fillStyle = item.color; context.fillRect(barX, segmentY, barWidth, segmentHeight); if (segmentHeight > 16) { context.fillStyle = "#FFFFFF"; context.font = "600 15px Arial"; context.fillText(String(count), barX + barWidth / 2, segmentY + segmentHeight / 2 + 5); } });
          context.fillStyle = "#697A90"; context.font = "600 12px Arial"; context.fillText(new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: "UTC" }).format(new Date(`${month.period}-01T00:00:00Z`)).replace(".", ""), barX + barWidth / 2, base + 25);
        });
      });
    });
    context.textAlign = "left"; let legendX = margin;
    meta.forEach((item) => { context.fillStyle = item.color; context.fillRect(legendX, 850, 18, 18); context.fillStyle = "#596A80"; context.font = "18px Arial"; context.fillText(item.key, legendX + 28, 865); legendX += context.measureText(item.key).width + 72; });
    canvas.toBlob((blob) => { if (blob) downloadBlob(blob, `Rekap-Distribusi-Kategori-KPI-${todayIso()}.png`); }, "image/png");
  }
  renderChart(title, field, data, meta, chartKey) {
    const { periods, regions, rows } = data;
    return React.createElement("article", { key: chartKey, className: "kpi-category-chart" },
      React.createElement("header", null,
        React.createElement("div", null, React.createElement("p", { className: "kpi-category-chart-eyebrow" }, "DISTRIBUSI KATEGORI"), React.createElement("h4", null, title)),
        React.createElement("span", null, `${periods.length} bulan`)),
      React.createElement("div", { className: "kpi-category-chart-groups", style: { gridTemplateColumns: `repeat(${Math.max(regions.length, 1)}, minmax(0, 1fr))` } }, regions.map((region) => {
        const monthly = periods.map((period) => {
          const source = rows.filter((row) => row.region === region && row.period === period && String(row[field] || "").trim());
          const counts = Object.fromEntries(meta.map((item) => [item.key, 0]));
          source.forEach((row) => {
            const label = String(row[field] || "").trim().toLowerCase().replace(/\s+/g, " ");
            const match = meta.find((item) => item.key.toLowerCase() === label);
            if (match) counts[match.key] += 1;
          });
          return { period, counts, total: source.length };
        }).filter((item) => item.total);
        return React.createElement("section", { className: "kpi-category-region", key: region },
          React.createElement("strong", null, region),
          monthly.length ? React.createElement("div", { className: "kpi-category-bars" }, monthly.map((month) => React.createElement("div", { className: "kpi-category-month", key: month.period },
            React.createElement("div", { className: "kpi-category-stack", title: `${region} · ${month.period} · ${month.total} NOP` }, meta.map((item) => {
              const count = month.counts[item.key], percent = month.total ? count / month.total * 100 : 0;
              return count ? React.createElement("i", { key: item.key, style: { flexBasis: `${percent}%`, background: item.color }, "aria-label": `${item.key}: ${count}` }, String(count)) : null;
            })),
            React.createElement("span", null, new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: "UTC" }).format(new Date(`${month.period}-01T00:00:00Z`)).replace(".", ""))))) : React.createElement("p", { className: "kpi-category-no-region" }, "Tidak ada data"));
      })));
  }
  render() {
    const meta = [
      { key: "Kurang", color: "#B42720" }, { key: "Cukup", color: "#E9C644" }, { key: "Baik", color: "#497FB8" },
      { key: "Baik Sekali", color: "#5EAD64" }, { key: "Istimewa", color: "#1C8A73" }
    ];
    const allRows = this.state.dataset && this.state.dataset.rows || [];
    const allowedRegions = ["R01_Sumbagut", "R02_Sumbagsel", "R10_Sumbagteng"];
    const selectedPeriods = this.state.filteredPeriods;
    const rows = allRows.filter((row) => allowedRegions.includes(row.region) && (!selectedPeriods || selectedPeriods.includes(row.period)) && (!this.props.region || row.region === this.props.region) && (!this.props.nop || row.name === this.props.nop));
    const periods = [...new Set(rows.map((row) => row.period))].sort();
    const regions = allowedRegions.filter((region) => (!this.props.region || region === this.props.region) && rows.some((row) => row.region === region));
    const data = { rows, periods, regions };
    const description = periods.length ? `${periods.length} bulan data kategori · SON L1 bulan aktif dari eKPI · ${regions.join(", ") || "sesuai filter aktif"}` : "Histori kategori SON L1 dan SOMSA L0 belum tersedia pada filter aktif.";
    const charts = [{ key: "son", title: "SON L1", field: "son_l1_category" }, { key: "somsa", title: "SOMSA L0", field: "somsa_l0_category" }].filter((chart) => this.state.metric === "both" || this.state.metric === chart.key);
    return React.createElement("section", { ref: (node) => { this.root = node; }, className: "corporate-panel kpi-category-v2", "aria-label": "Rekap distribusi kategori KPI" },
      React.createElement("div", { className: "kpi-category-v2-title" }, React.createElement("div", null, React.createElement("h3", { className: "section-title" }, "REKAP DISTRIBUSI KATEGORI KPI"), React.createElement("p", null, description)), React.createElement("div", { className: "kpi-category-actions" }, React.createElement("div", { className: "kpi-category-metric-filter" }, React.createElement("select", { value: this.state.metric, onChange: (event) => this.setState({ metric: event.target.value }), className: "control kpi-category-metric-select h-9 min-w-[175px] px-3 pr-9 text-[10px] font-semibold", "aria-label": "Tampilan kategori KPI" }, React.createElement("option", { value: "both" }, "SON L1 & SOMSA L0"), React.createElement("option", { value: "son" }, "SON L1"), React.createElement("option", { value: "somsa" }, "SOMSA L0")), React.createElement(ChevronDown, { size: 15, className: "kpi-category-metric-chevron" })), rows.length && React.createElement("button", { type: "button", onClick: () => this.exportImage(charts, data, meta), className: "btn-secondary kpi-category-download flex h-9 items-center gap-2 px-3 text-[10px] font-semibold" }, React.createElement(Download, { size: 14, strokeWidth: 2.25 }), "Download Image"), this.state.loading && React.createElement(RefreshCw, { size: 15, className: "animate-spin text-[#173E68]" }))),
      rows.length ? React.createElement("div", { className: `kpi-category-two-up ${charts.length === 1 ? "is-single" : ""}` }, charts.map((chart) => this.renderChart(chart.title, chart.field, data, meta, chart.key))) : React.createElement("p", { className: "kpi-category-empty" }, !this.state.activated ? "Data kategori akan dimuat saat bagian ini terlihat." : this.state.loading ? "Memuat data distribusi kategori..." : "Belum ada data kategori SOMSA L0 atau KPI Table eKPI pada filter aktif."),
      rows.length && React.createElement("footer", { className: "kpi-category-legend" }, meta.map((item) => React.createElement("span", { key: item.key }, React.createElement("i", { style: { background: item.color } }), item.key))));
  }
}
function SummaryCard({ label, value, detail, footer, tone = "green", delta }) {
  const palette = tone === "red" ? { line: "#E11D48", dot: "#E11D48", value: "#D51B47" } : tone === "navy" ? { line: "#111827", dot: "#111827", value: "#173E68" } : { line: "#0A9B67", dot: "#0A9B67", value: "#078558" };
  return /* @__PURE__ */ React.createElement("div", { className: "corporate-panel relative min-h-[166px] border-t-[12px] p-4", style: { borderTopColor: palette.line } }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("span", { className: "h-2 w-2", style: { background: palette.dot } }), /* @__PURE__ */ React.createElement("p", { className: "text-[10px] font-semibold tracking-[.05em] text-[#53657A]" }, label)), /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex items-end gap-2" }, /* @__PURE__ */ React.createElement("p", { className: "text-[24px] font-semibold leading-none", style: { color: palette.value } }, value), delta && /* @__PURE__ */ React.createElement("span", { className: `pb-0.5 text-[10px] font-semibold ${String(delta).startsWith("-") ? "text-[#D51B47]" : "text-[#078558]"}` }, delta)), /* @__PURE__ */ React.createElement("p", { className: "mt-3 text-[9px] leading-4 text-slate-400" }, detail), footer && /* @__PURE__ */ React.createElement("p", { className: "absolute bottom-3 left-4 text-[9px] text-slate-400" }, footer));
}
function ExportCard({ hasTable, hasReport, reportLoading, tableImageLoading, shareLoading, onDownloadTableImage, onCopyReport, onShareExcel, onSettings }) {
      return /* @__PURE__ */ React.createElement("div", { className: "corporate-panel min-h-[160px] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("p", { className: "text-[10px] font-semibold tracking-[.05em] text-[#53657A]" }, "EXPORT & SHARE"), reportLoading && /* @__PURE__ */ React.createElement(RefreshCw, { size: 13, className: "animate-spin text-[#173E68]" })), /* @__PURE__ */ React.createElement("div", { className: "mt-4 space-y-2" }, /* @__PURE__ */ React.createElement("button", { disabled: !hasTable || tableImageLoading, onClick: onDownloadTableImage, className: "btn-secondary flex h-8 w-full items-center gap-2 px-3 text-[9px] font-semibold disabled:opacity-40" }, tableImageLoading ? /* @__PURE__ */ React.createElement(RefreshCw, { size: 12, className: "animate-spin" }) : /* @__PURE__ */ React.createElement(Download, { size: 12 }), /* @__PURE__ */ React.createElement("span", { className: "truncate" }, tableImageLoading ? "Preparing image..." : "Download KPI Table Image")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-[1fr_32px] gap-1.5" }, /* @__PURE__ */ React.createElement("button", { disabled: !hasReport, onClick: onCopyReport, className: "btn-secondary flex h-8 items-center gap-2 px-3 text-[9px] font-semibold disabled:opacity-40" }, /* @__PURE__ */ React.createElement(Clipboard, { size: 12 }), /* @__PURE__ */ React.createElement("span", { className: "truncate" }, "Copy AI Report"), hasReport && !reportLoading && /* @__PURE__ */ React.createElement("span", { className: "status-ready ml-auto shrink-0" }, "Ready")), /* @__PURE__ */ React.createElement("button", { onClick: onSettings, className: "icon-button flex h-8 items-center justify-center border border-[#CBD5E1] bg-white text-[#52647A]" }, /* @__PURE__ */ React.createElement(Settings2, { size: 12 }))), /* @__PURE__ */ React.createElement("button", { disabled: !hasTable || shareLoading, onClick: onShareExcel, className: "kpi-export-share flex h-8 w-full items-center gap-2 px-3 text-[9px] font-semibold disabled:opacity-40" }, shareLoading ? /* @__PURE__ */ React.createElement(RefreshCw, { size: 12, className: "animate-spin" }) : /* @__PURE__ */ React.createElement(FileSpreadsheet, { size: 12 }), /* @__PURE__ */ React.createElement("span", { className: "truncate" }, shareLoading ? "Preparing Excel..." : "Download Excel (Filter Aktif)"))));
}
function TopImprovementChart({ items, comparisonAvailable }) {
  const visible = items.slice(0, 5);
  const values = visible.map((item) => comparisonAvailable ? Math.max(0, Number(item.delta || 0)) : Math.max(0, Number(item.end || 0)));
  const maxValue = Math.max(...values, 1);
  return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel overflow-hidden p-0" }, /* @__PURE__ */ React.createElement("div", { className: "flex h-[58px] items-center gap-3 border-b border-slate-200 bg-[#F7F8FA] px-5" }, /* @__PURE__ */ React.createElement(BarChart3, { size: 15, className: "text-[#4F6077]" }), /* @__PURE__ */ React.createElement("h3", { className: "text-[12px] font-semibold tracking-[.04em] text-[#40516A]" }, comparisonAvailable ? "TOP NOP IMPROVEMENT" : "TOP NOP PERFORMANCE")), /* @__PURE__ */ React.createElement("div", { className: "space-y-3.5 p-5" }, visible.map((item, index) => {
    const width = Math.max(2, values[index] / maxValue * 100);
    return /* @__PURE__ */ React.createElement("div", { key: `${item.nop}-${index}`, className: "grid grid-cols-[190px_1fr_90px] items-center gap-4" }, /* @__PURE__ */ React.createElement("p", { className: "truncate text-[11px] font-semibold text-[#536177]" }, compactNop(item.nop).toUpperCase()), /* @__PURE__ */ React.createElement("div", { className: "h-[11px] overflow-hidden rounded-sm bg-[#E8EEF6]" }, /* @__PURE__ */ React.createElement("div", { className: "h-full rounded-sm bg-[#5C78AF]", style: { width: `${width}%` } })), /* @__PURE__ */ React.createElement("span", { className: "text-right text-[11px] font-semibold text-[#4F8667]" }, comparisonAvailable ? deltaText(item.delta) : `${formatNumber(item.end)}%`));
  })));
}
function NopComparisonPanel({ best, attention, comparisonAvailable }) {
  return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel flex h-full flex-col overflow-hidden p-0" }, /* @__PURE__ */ React.createElement("div", { className: "grid h-full grid-cols-2 divide-x divide-slate-200" }, /* @__PURE__ */ React.createElement("div", { className: "flex min-w-0 flex-col" }, /* @__PURE__ */ React.createElement("div", { className: "flex h-[54px] items-center gap-2 border-b border-emerald-100 px-4 text-[#4F8667]" }, /* @__PURE__ */ React.createElement(TrendingUp, { size: 15 }), /* @__PURE__ */ React.createElement("h3", { className: "text-[10px] font-semibold tracking-[.04em]" }, comparisonAvailable ? "NOP - KENAIKAN TERBAIK" : "NOP - KPI TERTINGGI")), /* @__PURE__ */ React.createElement("div", { className: "flex-1 divide-y divide-slate-200" }, best.slice(0, 5).map((item, i) => /* @__PURE__ */ React.createElement("div", { key: `${item.nop}-${i}`, className: "grid min-h-[76px] grid-cols-[28px_1fr_auto] items-start gap-2 px-4 py-4" }, /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-semibold text-slate-400" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "min-w-0" }, /* @__PURE__ */ React.createElement("p", { className: "truncate text-[11px] font-semibold text-[#27364B]" }, compactNop(item.nop).toUpperCase()), /* @__PURE__ */ React.createElement("p", { className: "mt-2 text-[10px] text-slate-400" }, comparisonAvailable ? `${formatNumber(item.start)} \u2192 ${formatNumber(item.end)}` : `${formatNumber(item.end)}%`)), /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-semibold text-[#4F8667]" }, comparisonAvailable ? deltaText(item.delta) : `${formatNumber(item.end)}%`))))), /* @__PURE__ */ React.createElement("div", { className: "flex min-w-0 flex-col" }, /* @__PURE__ */ React.createElement("div", { className: "flex h-[54px] items-center gap-2 border-b border-red-100 px-4 text-[#C45A68]" }, /* @__PURE__ */ React.createElement(TrendingDown, { size: 15 }), /* @__PURE__ */ React.createElement("h3", { className: "text-[10px] font-semibold tracking-[.04em]" }, "NOP - TERENDAH")), /* @__PURE__ */ React.createElement("div", { className: "flex-1 divide-y divide-slate-200" }, attention.slice(0, 5).map((item, i) => /* @__PURE__ */ React.createElement("div", { key: `low-${item.nop}-${i}`, className: "grid min-h-[76px] grid-cols-[28px_1fr_auto] items-start gap-2 px-4 py-4" }, /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-semibold text-slate-400" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "min-w-0" }, /* @__PURE__ */ React.createElement("p", { className: "truncate text-[11px] font-semibold text-[#27364B]" }, compactNop(item.nop).toUpperCase()), /* @__PURE__ */ React.createElement("p", { className: "mt-2 text-[10px] text-slate-400" }, comparisonAvailable ? `${formatNumber(item.start)} \u2192 ${formatNumber(item.end)}` : `${formatNumber(item.end)}%`)), /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-semibold text-[#C45A68]" }, comparisonAvailable ? deltaText(item.delta) : `${formatNumber(item.end)}%`)))))));
}
function PointKpiPanel({ best, worst, comparisonAvailable }) {
  return /* @__PURE__ */ React.createElement("section", { className: "corporate-panel flex h-full flex-col overflow-hidden p-0" }, /* @__PURE__ */ React.createElement("div", { className: "grid h-full grid-cols-2 divide-x divide-slate-200" }, /* @__PURE__ */ React.createElement("div", { className: "flex min-w-0 flex-col" }, /* @__PURE__ */ React.createElement("div", { className: "flex h-[54px] items-center gap-2 border-b border-emerald-100 px-4 text-[#4F8667]" }, /* @__PURE__ */ React.createElement(TrendingUp, { size: 15 }), /* @__PURE__ */ React.createElement("h3", { className: "text-[10px] font-semibold tracking-[.04em]" }, "KPI POINT - TERBAIK")), /* @__PURE__ */ React.createElement("div", { className: "flex-1 divide-y divide-slate-200" }, best.slice(0, 5).map((item, i) => /* @__PURE__ */ React.createElement("div", { key: `b-${i}`, className: "grid min-h-[76px] grid-cols-[28px_1fr_auto] items-start gap-2 px-4 py-4" }, /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-semibold text-slate-400" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "min-w-0" }, /* @__PURE__ */ React.createElement(HoverDetail, { text: item.component }, /* @__PURE__ */ React.createElement("p", { className: "truncate text-[11px] font-semibold text-[#27364B]" }, item.component)), /* @__PURE__ */ React.createElement("p", { className: "mt-2 text-[10px] text-slate-400" }, "Achievement score")), /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-semibold text-[#4F8667]" }, formatNumber(item.end), "%"))))), /* @__PURE__ */ React.createElement("div", { className: "flex min-w-0 flex-col" }, /* @__PURE__ */ React.createElement("div", { className: "flex h-[54px] items-center gap-2 border-b border-red-100 px-4 text-[#C45A68]" }, /* @__PURE__ */ React.createElement(TrendingDown, { size: 15 }), /* @__PURE__ */ React.createElement("h3", { className: "text-[10px] font-semibold tracking-[.04em]" }, "KPI POINT - PERLU PERHATIAN")), /* @__PURE__ */ React.createElement("div", { className: "flex-1 divide-y divide-slate-200" }, worst.slice(0, 5).map((item, i) => /* @__PURE__ */ React.createElement("div", { key: `w-${i}`, className: "grid min-h-[76px] grid-cols-[28px_1fr_auto] items-start gap-2 px-4 py-4" }, /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-semibold text-slate-400" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "min-w-0" }, /* @__PURE__ */ React.createElement(HoverDetail, { text: item.component }, /* @__PURE__ */ React.createElement("p", { className: "truncate text-[11px] font-semibold text-[#27364B]" }, item.component)), /* @__PURE__ */ React.createElement("p", { className: "mt-2 text-[10px] text-slate-400" }, "Achievement score")), /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-semibold text-[#C45A68]" }, formatNumber(item.end), "%")))))));
}
function PointKpiPanel({ best, worst }) {
  const h = React.createElement;
  const renderRows = (items, tone) => items.slice(0, 5).map((item, index) => h("div", { key: `${tone}-${item.nop || "all"}-${item.key || item.component}-${index}`, className: "grid min-h-[76px] grid-cols-[28px_1fr_auto] items-start gap-2 px-4 py-4" }, h("span", { className: "text-[11px] font-semibold text-slate-400" }, String(index + 1).padStart(2, "0")), h("div", { className: "min-w-0" }, h(HoverDetail, { text: item.component }, h("p", { className: "truncate text-[11px] font-semibold text-[#27364B]" }, item.component)), h("p", { className: "mt-2 text-[10px] text-slate-400" }, item.nop ? `NOP ${compactNop(item.nop).toUpperCase()}` : "Rata-rata seluruh NOP")), h("span", { className: `text-[11px] font-semibold ${tone === "best" ? "text-[#4F8667]" : "text-[#C45A68]"}` }, formatNumber(item.end), "%")));
  const column = (title, icon, tone, items) => h("div", { className: "flex min-w-0 flex-col" }, h("div", { className: `flex h-[54px] items-center gap-2 border-b px-4 ${tone === "best" ? "border-emerald-100 text-[#4F8667]" : "border-red-100 text-[#C45A68]"}` }, h(icon, { size: 15 }), h("h3", { className: "text-[10px] font-semibold tracking-[.04em]" }, title)), h("div", { className: "flex-1 divide-y divide-slate-200" }, ...renderRows(items, tone)));
  return h("section", { className: "corporate-panel flex h-full flex-col overflow-hidden p-0" }, h("div", { className: "grid h-full grid-cols-2 divide-x divide-slate-200" }, column("KPI POINT - TERBAIK", TrendingUp, "best", best), column("KPI POINT - PERLU PERHATIAN", TrendingDown, "worst", worst)));
}
function PromptModal({ draft, defaultPrompt, setDraft, onClose, onSave }) {
  const basePrompt = defaultPrompt || window.__defaultReportPrompt || draft;
  return /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35" }, /* @__PURE__ */ React.createElement("div", { className: "w-[760px] border border-slate-400 bg-white" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between border-b border-slate-200 px-5 py-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { className: "section-title" }, "CUSTOM REPORT WHATSAPP"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-[10px] text-slate-500" }, "Ubah instruksi dan format report. Prompt custom disimpan pada browser ini.")), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "icon-button flex h-8 w-8 items-center justify-center border border-slate-300" }, /* @__PURE__ */ React.createElement(X, { size: 14 }))), /* @__PURE__ */ React.createElement("div", { className: "p-5" }, /* @__PURE__ */ React.createElement("textarea", { value: draft, onChange: (e) => setDraft(e.target.value), className: "control h-[470px] w-full resize-none p-4 text-xs leading-5" })), /* @__PURE__ */ React.createElement("div", { className: "flex justify-end gap-2 border-t border-slate-200 px-5 py-3" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setDraft(basePrompt), className: "btn-secondary mr-auto px-4 py-2 text-[10px] font-semibold" }, "Gunakan Prompt Bawaan"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "btn-secondary px-4 py-2 text-[10px] font-semibold" }, "Batal"), /* @__PURE__ */ React.createElement("button", { onClick: () => draft.trim() && onSave(draft.trim()), className: "btn-primary px-4 py-2 text-[10px] font-semibold" }, "Simpan & Buat Ulang"))));
}
function drawWrappedText(context, text, x, y, maxWidth, lineHeight) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  });
  if (line) lines.push(line);
  const start = y - (lines.length - 1) * lineHeight / 2;
  lines.forEach((item, index) => context.fillText(item, x, start + index * lineHeight));
}
async function captureElementToBlob(element) {
  if (!element) throw new Error("Area gambar belum tersedia.");
  const table = element.querySelector("table");
  const viewport = element.querySelector(".kpi-scrollbar");
  if (!table || !viewport) {
    const rect = element.getBoundingClientRect();
    const width = Math.ceil(Math.max(element.scrollWidth, rect.width));
    const height = Math.ceil(Math.max(element.scrollHeight, rect.height));
    if (!width || !height) throw new Error("Area gambar belum siap.");
    const clone = element.cloneNode(true);
    const originalNodes = [element, ...element.querySelectorAll("*")];
    const clonedNodes = [clone, ...clone.querySelectorAll("*")];
    originalNodes.forEach((node, index) => {
      const style = getComputedStyle(node);
      clonedNodes[index].setAttribute("style", Array.from(style).map(name => `${name}:${style.getPropertyValue(name)};`).join(""));
    });
    clone.querySelectorAll(".pl-viz-download").forEach(button => button.remove());
    const wrapper = document.createElement("div");
    wrapper.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
    wrapper.style.width = `${width}px`;
    wrapper.style.height = `${height}px`;
    wrapper.appendChild(clone);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject width="100%" height="100%">${new XMLSerializer().serializeToString(wrapper)}</foreignObject></svg>`;
    const image = new Image();
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    await image.decode();
    const scale = Math.min(2, 16000 / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    const context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.scale(scale, scale);
    context.drawImage(image, 0, 0);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Gambar tidak dapat dibuat.");
    return blob;
  }
  const previousLeft = viewport.scrollLeft, previousTop = viewport.scrollTop;
  viewport.scrollLeft = 0;
  viewport.scrollTop = 0;
  table.classList.add("is-capturing");
  await new Promise((resolve) => requestAnimationFrame(resolve));
  const tableRect = table.getBoundingClientRect();
  const width = Math.ceil(table.scrollWidth);
  const height = Math.ceil(table.scrollHeight);
  const imageScale = 3;
  const canvasWidth = width + 32, canvasHeight = height + 32;
  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth * imageScale;
  canvas.height = canvasHeight * imageScale;
  const ctx = canvas.getContext("2d");
  ctx.scale(imageScale, imageScale);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  Array.from(table.querySelectorAll("th,td")).forEach((cell) => {
    const rect = cell.getBoundingClientRect();
    const x = Math.round(rect.left - tableRect.left) + 16, y = Math.round(rect.top - tableRect.top) + 16;
    const w = Math.round(rect.width), h = Math.round(rect.height);
    if (x + w < 16 || x > canvasWidth - 16 || y + h < 16 || y > canvasHeight - 16) return;
    const style = getComputedStyle(cell);
    ctx.fillStyle = style.backgroundColor && style.backgroundColor !== "rgba(0, 0, 0, 0)" ? style.backgroundColor : "#ffffff";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#C6D0DC";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    const fontSize = parseFloat(style.fontSize) || 10;
    const value = cell.innerText.trim();
    const isNumericValue = /^[+-]?(?:\d[\d.,]*|\.\d+)%?$/.test(value);
    const isKpiCategory = cell.classList.contains("kpi-category-cell");
    const emphasizedValue = isNumericValue || isKpiCategory;
    const renderFontSize = emphasizedValue ? Math.max(fontSize, 16) : fontSize;
    ctx.font = `${emphasizedValue ? "700" : style.fontWeight} ${renderFontSize}px ${style.fontFamily}`;
    ctx.fillStyle = style.color || "#26384F";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    drawWrappedText(ctx, cell.innerText, x + w / 2, y + h / 2, Math.max(12, w - 10), Math.max(11, renderFontSize + 4));
  });
  viewport.scrollLeft = previousLeft;
  viewport.scrollTop = previousTop;
  table.classList.remove("is-capturing");
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png", 1));
  if (!blob) throw new Error("Gambar KPI Table tidak dapat dibuat.");
  return blob;
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
window.captureElementToBlob = captureElementToBlob;
window.downloadBlob = downloadBlob;
async function copyText(text) {
  var _a;
  // Clipboard API hanya boleh dipanggil ketika dokumen masih fokus. Copy AI
  // Report dapat terjadi setelah request selesai, sehingga fokus/aktivasi
  // browser kadang sudah tidak tersedia. Coba API modern bila aman, lalu
  // selalu gunakan fallback DOM apabila browser menolaknya.
  if (((_a = navigator.clipboard) == null ? void 0 : _a.writeText) && document.hasFocus()) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      // Lanjut ke fallback execCommand di bawah.
    }
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  textarea.style.opacity = "0";
  textarea.setAttribute("readonly", "");
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Teks tidak dapat disalin oleh browser ini.");
}
class PunchlistWorkspace extends React.Component {
  constructor(props) {
    super(props);
    const scope = window.PMPunchlistScope || {};
    this.state = { rows: [], l0Rows: [], options: { month: [], regional: [], nop: [] }, taxonomy: [], summary: null, summaryL0: null, summaryLevel: "punchlist_l0", search: "", month: scope.month || "", regional: scope.regional || "", nop: scope.nop || "", category: "", findingFilter: null, notes: {}, loading: true, saving: {}, classifying: false, autoReloads: 0, page: 1, manualSite: null, manualCategory: "", manualSubcategory: "", manualSaving: false, error: "", message: "", dialogSite: null, dialogStep: "question", dialogNote: "" };
    this.load = async () => {
      const { search, month, regional, nop, category } = this.state, params = new URLSearchParams();
      if (search) params.set("search", search);
      if (month) params.set("month", month);
      if (regional) params.set("regional", regional);
      if (nop) params.set("nop", nop);
      if (category) params.set("category", category);
      this.setState({ loading: true, error: "" });
      try {
        const data = await api(`/api/punchlist${params.size ? `?${params}` : ""}`), notes = {};
        for (const row of data.rows || []) notes[row.site_id] = row.note || "";
        const autoReload = !!data.auto_classification && this.state.autoReloads < 12;
        this.setState((state) => ({ rows: data.rows || [], l0Rows: data.l0_rows || [], options: data.options || { month: [], regional: [], nop: [] }, taxonomy: data.taxonomy || [], summary: data.summary || null, summaryL0: data.l0_summary || null, month: state.month || data.selected_month || "", notes, page: 1, autoReloads: autoReload ? state.autoReloads + 1 : 0 }));
        if (autoReload) window.setTimeout(() => this.load(), 1e4);
      } catch (error) {
        this.setState({ error: error.message });
      } finally {
        this.setState({ loading: false });
      }
    };
    this.setFilter = (key, value) => {
      if (key === "search") {
        window.clearTimeout(this.searchTimer);
        this.setState({ search: value, page: 1 });
        this.searchTimer = window.setTimeout(() => this.load(), 300);
        return;
      }
      this.setState({ [key]: value, page: 1 }, this.load);
    };
    this.reviewOthers = () => this.setState({ category: "LAINNYA", search: "", regional: "", nop: "", page: 1 }, this.load);
    this.closeOthers = () => this.setState({ category: "", search: "", regional: "", nop: "", page: 1 }, this.load);
    this.selectFinding = (category, subcategory = "") => this.setState({ findingFilter: { category, subcategory }, noteFilter: "", page: 1 }, () => document.getElementById("pm-punchlist-general")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    this.clearFindingFilter = () => this.setState({ findingFilter: null });
    this.classifyOthers = async () => {
      const { search, month, regional, nop, category, summaryLevel } = this.state;
      this.setState({ classifying: true, error: "", message: "Memulai antrean Gemini…" });
      try {
        let processed = 0, classified = 0, manualReview = 0, remaining = 1, batches = 0;
        while (remaining > 0 && batches < 12) {
          const result = await api("/api/punchlist/classify-others", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ search, month, regional, nop, category, level: summaryLevel, limit: 25 }) });
          processed += Number(result.processed || 0); classified += Number(result.classified || 0); manualReview += Number(result.manual_review || 0); remaining = Number(result.remaining || 0); batches++;
          if (!Number(result.processed || 0)) break;
          this.setState({ message: `Gemini memproses ${processed} catatan…` });
        }
        const suffix = remaining > 0 ? ` ${remaining} catatan masih dalam antrean; jalankan kembali untuk melanjutkan.` : "";
        this.setState({ message: processed ? `${classified} temuan berhasil dipetakan Gemini. ${manualReview} tetap Lainnya untuk review manual.${suffix}` : "Tidak ada temuan Lainnya baru untuk diproses." });
        await this.load();
      } catch (error) {
        this.setState({ error: error.message });
      } finally {
        this.setState({ classifying: false });
      }
    };
    this.setNote = (siteId, note) => this.setState((state) => ({ notes: { ...state.notes, [siteId]: note }, message: "" }));
    this.save = async (siteId, noteOverride) => {
      this.setState((state) => ({ saving: { ...state.saving, [siteId]: true }, error: "", message: "" }));
      try {
        const note = noteOverride === void 0 ? this.state.notes[siteId] || "" : noteOverride;
        const saved = await api(`/api/punchlist/${encodeURIComponent(siteId)}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ note, month: this.state.month }) });
        this.setState((state) => ({ rows: state.rows.map((row) => row.site_id === siteId ? { ...row, note: saved.note, updated_at: saved.updated_at } : row), notes: { ...state.notes, [siteId]: saved.note || "" }, dialogSite: null, dialogStep: "question", dialogNote: "", message: saved.note ? `Catatan ${siteId} berhasil disimpan.` : `Catatan ${siteId} dihapus.` }));
      } catch (error) {
        this.setState({ error: error.message });
      } finally {
        this.setState((state) => ({ saving: { ...state.saving, [siteId]: false } }));
      }
    };
    this.openAction = (row) => this.setState({ dialogSite: row, dialogStep: "question", dialogNote: this.state.notes[row.site_id] || "" });
    this.closeAction = () => this.setState({ dialogSite: null, dialogStep: "question", dialogNote: "" });
    this.chooseNoFinding = () => this.save(this.state.dialogSite.site_id, "Tidak ada Temuan.");
    this.saveFinding = () => {
      if (!this.state.dialogNote.trim()) return this.setState({ error: "Temuan tidak boleh kosong. Pilih Tidak Ada Temuan bila tidak ada catatan." });
      this.save(this.state.dialogSite.site_id, this.state.dialogNote);
    };
    this.openManualReview = (row) => {
      const first = (this.state.taxonomy || [])[0] || {};
      this.setState({ manualSite: row, manualCategory: first.category || "", manualSubcategory: first.subcategory || "", error: "" });
    };
    this.closeManualReview = () => this.setState({ manualSite: null, manualCategory: "", manualSubcategory: "", manualSaving: false });
    this.saveManualReview = async () => {
      const { manualSite, manualCategory, manualSubcategory, summaryLevel, month, regional, nop } = this.state;
      if (!manualSite || !manualCategory || !manualSubcategory) return this.setState({ error: "Pilih kategori dan sub kategori terlebih dahulu." });
      this.setState({ manualSaving: true, error: "", message: "" });
      try {
        const result = await api("/api/punchlist/classification", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ site_id: manualSite.site_id, level: summaryLevel, month, regional, nop, category: manualCategory, subcategory: manualSubcategory }) });
        this.setState({ message: result.message || "Klasifikasi manual tersimpan." });
        this.closeManualReview();
        await this.load();
      } catch (error) {
        this.setState({ error: error.message });
      } finally {
        this.setState({ manualSaving: false });
      }
    };
  }
  componentDidMount() { this.load(); }
  componentWillUnmount() { window.clearTimeout(this.searchTimer); }
  render() {
    const h = React.createElement, s = this.state;
    const number = (value) => new Intl.NumberFormat("id-ID").format(Number(value || 0));
    const activeLevel = s.summaryLevel || "punchlist_l0", activeRows = activeLevel === "punchlist_l0" ? s.l0Rows : s.rows;
    const noteOfLevel = (row, level) => String(level === "review_l1" ? s.notes[row.site_id] || row.note || "" : row.note || row.punchlist_l0_note || "").trim();
    const noteOf = (row) => noteOfLevel(row, activeLevel);
    const stateOfLevel = (row, level) => { const note = noteOfLevel(row, level); return !note ? "empty" : row.status_note === "Tidak Ada Temuan" || /^tidak ada temuan\.?$/i.test(note) ? "clear" : "finding"; };
    const stateOf = (row) => stateOfLevel(row, activeLevel);
    const chipLabel = { empty: "Belum dicatat", clear: "Tidak ada temuan", finding: "Ada temuan" };
    const counts = { empty: 0, clear: 0, finding: 0 };
    for (const row of activeRows) counts[stateOf(row)]++;
    const total = activeRows.length, noted = counts.clear + counts.finding, percent = total ? Math.round(noted / total * 100) : 0;
    const noteCounts = (rows, level) => rows.reduce((result, row) => { const state = stateOfLevel(row, level); result[state]++; return result; }, { empty: 0, clear: 0, finding: 0 });
    const l0Kpi = noteCounts(s.l0Rows, "punchlist_l0"), l1Kpi = noteCounts(s.rows, "review_l1");
    const l0Noted = l0Kpi.clear + l0Kpi.finding, l1Noted = l1Kpi.clear + l1Kpi.finding;
    const l0KpiTotal = s.l0Rows.length, l1KpiTotal = s.rows.length;
    const noteFilter = s.noteFilter || "", findingFilter = s.findingFilter || null;
    const rowsByFinding = findingFilter ? activeRows.filter((row) => (row.findings || []).some((finding) => finding.category === findingFilter.category && (!findingFilter.subcategory || finding.subcategory === findingFilter.subcategory))) : activeRows;
    const visibleRows = noteFilter ? rowsByFinding.filter((row) => stateOf(row) === noteFilter) : rowsByFinding;
    const pageSize = 50, totalPages = Math.max(1, Math.ceil(visibleRows.length / pageSize)), page = Math.min(Math.max(1, s.page || 1), totalPages), renderedRows = visibleRows.slice((page - 1) * pageSize, page * pageSize), pageFrom = visibleRows.length ? (page - 1) * pageSize + 1 : 0, pageTo = Math.min(page * pageSize, visibleRows.length);
    const summary = (activeLevel === "punchlist_l0" ? s.summaryL0 : s.summary) || { regions: [], status_by_regional: [], category_counts: [], subcategory_counts: [], total_findings: 0 };
    const regionLabel = (value) => String(value).replace(/_/g, " ");

    /* ---------- Filter ---------- */
    const field = (cls, label, control) => h("div", { className: `pl-field ${cls || ""}` }, h("label", { className: "filter-label" }, label), control);
    const select = (key, allLabel, options, format, allowAll = true) => h("select", { value: s[key], onChange: (event) => this.setFilter(key, event.target.value), className: "control" }, allowAll && h("option", { value: "" }, allLabel), ...(options || []).map((value) => h("option", { key: value, value }, format ? format(value) : value)));
    const monthName = (value) => new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}-01T00:00:00Z`));
    const filters = h("div", { className: "pl-filters" },
      field("", "BULAN / TAHUN", h("input", { type: "month", value: s.month || currentMonthIso(), onChange: (event) => this.setFilter("month", event.target.value), className: "control", "aria-label": "Bulan dan tahun PM Punchlist" })),
      field("", "REGIONAL", select("regional", "All Regional", s.options.regional)),
      field("", "NOP", select("nop", "All NOP", s.options.nop, compactNop)),
      field("", "SEARCH", h("input", { value: s.search, onChange: (event) => this.setFilter("search", event.target.value), className: "control", placeholder: "Cari Site ID, Site Name, NOP, atau review" })));
    const segments = h("div", { className: "pl-segments", role: "group", "aria-label": "Filter status catatan" },
      ...[["", "Semua", total], ["empty", "Belum dicatat", counts.empty], ["finding", "Ada temuan", counts.finding], ["clear", "Tidak ada temuan", counts.clear]].map(([value, label, count]) => h("button", { key: value || "all", type: "button", className: "pl-segment", "aria-pressed": noteFilter === value, onClick: () => this.setState({ noteFilter: value, page: 1 }) }, label, h("b", null, number(count)))));

    /* ---------- Daftar site ---------- */
    const cell = (label, value, extra) => h("div", { className: "pl-cell" }, h("p", { className: "pl-label" }, label), h("p", { className: `pl-value ${extra || ""}` }, value));
    const cards = renderedRows.map((row, index) => {
      const st = stateOf(row), note = noteOf(row);
      return h("details", { key: `${row.site_id}-${row.schedule_date || ""}-${row.ticket_no || ""}-${index}`, className: `pl-card is-${st}` },
        h("summary", { className: "pl-card-summary" },
          h("div", { className: "pl-card-head" },
            cell("SITE ID", row.site_id, "is-id"),
            cell("SITE NAME", row.site_name || "Belum tersedia"),
            cell("NOP", compactNop(row.nop)),
            cell("REGIONAL", row.regional ? regionLabel(row.regional) : "-"),
            cell("PIC", row.pic || "Belum tersedia"),
            h("div", { className: "pl-cell" }, h("p", { className: "pl-label" }, activeLevel === "punchlist_l0" ? "PUNCHLIST L0" : "REVIEW L1"), h("span", { className: `pl-chip is-${st}` }, chipLabel[st])),
            h(ChevronRight, { size: 15, className: "pl-chevron" })),
          st === "finding" && h("p", { className: "pl-preview" }, note)),
        h("div", { className: "pl-card-body" },
          h("div", { className: `pl-note ${note ? "" : "is-empty"}` }, h("p", { className: "pl-label" }, activeLevel === "punchlist_l0" ? "CATATAN PUNCHLIST L0" : "CATATAN REVIEW L1"), h("p", null, note || "Belum ada catatan")),
          h("div", { className: "pl-aside" },
            h("div", null, h("p", { className: "pl-label" }, "TERAKHIR DISIMPAN"), h("p", { className: "pl-value" }, row.updated_at ? wibDateTime(row.updated_at) : "Belum ada catatan")),
            (row.findings || []).some((finding) => finding.category === "LAINNYA") ? h("button", { type: "button", disabled: s.manualSaving, onClick: () => this.openManualReview(row), className: "btn-primary pl-action" }, "REVIEW KATEGORI") : activeLevel === "review_l1" ? h("button", { type: "button", disabled: !!s.saving[row.site_id], onClick: () => this.openAction(row), className: "btn-primary pl-action" }, note ? "UBAH TEMUAN" : "ACTION TEMUAN") : h("span", { className: "pl-source-note" }, "Dari Notes PM Site"))));
    });

    /* ---------- Dialog Action Temuan ---------- */
    if (s.dialogSite) {
      const site = s.dialogSite, saving = !!s.saving[site.site_id];
      const question = h("div", { className: "pl-dialog-body" },
        h("p", { className: "pl-dialog-title" }, "Apakah ada temuan?"),
        h("p", { className: "pl-dialog-text" }, "Pilih salah satu. Review L1 disimpan terpisah di database website dan masuk ke rekap PM Punchlist."),
        h("div", { className: "pl-choices" },
          h("button", { type: "button", disabled: saving, onClick: () => this.setState({ dialogStep: "text", error: "" }), className: "pl-choice" }, h("strong", null, "Ada temuan"), h("span", null, "Tulis temuan, kendala, atau tindak lanjut site.")),
          h("button", { type: "button", disabled: saving, onClick: this.chooseNoFinding, className: "pl-choice is-clear" }, h("strong", null, saving ? "Menyimpan..." : "Tidak ada temuan"), h("span", null, "Simpan status tanpa temuan untuk site ini."))));
      const textForm = h("div", { className: "pl-dialog-body" },
        h("label", null, h("span", { className: "filter-label" }, "TEMUAN"), h("textarea", { autoFocus: true, value: s.dialogNote, maxLength: 5000, onChange: (event) => this.setState({ dialogNote: event.target.value }), className: "control", placeholder: "Tulis temuan, kendala, atau tindak lanjut site..." })),
        s.error && h("p", { role: "alert", className: "pl-alert is-error" }, s.error),
        h("div", { className: "pl-dialog-actions" }, h("button", { type: "button", disabled: saving, onClick: () => this.setState({ dialogStep: "question", error: "" }), className: "btn-secondary" }, "KEMBALI"), h("button", { type: "button", disabled: saving, onClick: this.saveFinding, className: "btn-primary" }, saving ? "MENYIMPAN..." : "SIMPAN TEMUAN")));
      const dialog = h("div", { className: "pm-upload-history-overlay", onClick: (event) => { if (event.target === event.currentTarget && !saving) this.closeAction(); } },
        h("section", { role: "dialog", "aria-modal": true, "aria-label": "Action Temuan", className: "pm-upload-history-dialog pl-dialog" },
          h("header", null, h("div", null, h("h3", null, "Action Temuan"), h("p", null, `${site.site_id}${site.site_name ? ` - ${site.site_name}` : ""}`)), h("button", { type: "button", "aria-label": "Tutup", disabled: saving, onClick: this.closeAction }, h(X, { size: 18 }))),
          s.dialogStep === "question" ? question : textForm));
      cards.push(ReactDOM.createPortal(dialog, document.body, "punchlist-action-modal"));
    }

    /* Catatan yang Gemini tetap tandai LAINNYA dipetakan satu per satu di sini. */
    if (s.manualSite) {
      const site = s.manualSite, saving = !!s.manualSaving;
      const categoryOptions = [...new Set((s.taxonomy || []).map((item) => item.category).filter(Boolean))];
      const subcategoryOptions = (s.taxonomy || []).filter((item) => item.category === s.manualCategory).map((item) => item.subcategory);
      const dialog = h("div", { className: "pm-upload-history-overlay", onClick: (event) => { if (event.target === event.currentTarget && !saving) this.closeManualReview(); } },
        h("section", { role: "dialog", "aria-modal": true, "aria-label": "Review kategori temuan", className: "pm-upload-history-dialog pl-dialog" },
          h("header", null, h("div", null, h("h3", null, "Review Kategori Temuan"), h("p", null, `${site.site_id}${site.site_name ? ` - ${site.site_name}` : ""}`)), h("button", { type: "button", "aria-label": "Tutup", disabled: saving, onClick: this.closeManualReview }, h(X, { size: 18 }))),
          h("div", { className: "pl-dialog-body" },
            h("p", { className: "pl-dialog-text" }, "Gemini belum yakin dengan kategori catatan ini. Pilih pemetaan yang paling tepat; hasilnya disimpan untuk catatan saat ini."),
            h("div", { className: "pl-note" }, h("p", { className: "pl-label" }, "CATATAN"), h("p", null, noteOf(site) || "-")),
            h("label", null, h("span", { className: "filter-label" }, "KATEGORI"), h("select", { className: "control", value: s.manualCategory, onChange: (event) => { const nextCategory = event.target.value, firstSub = (s.taxonomy || []).find((item) => item.category === nextCategory)?.subcategory || ""; this.setState({ manualCategory: nextCategory, manualSubcategory: firstSub }); } }, ...categoryOptions.map((value) => h("option", { key: value, value }, value)))),
            h("label", null, h("span", { className: "filter-label" }, "SUB KATEGORI"), h("select", { className: "control", value: s.manualSubcategory, onChange: (event) => this.setState({ manualSubcategory: event.target.value }) }, ...subcategoryOptions.map((value) => h("option", { key: value, value }, value)))),
            s.error && h("p", { role: "alert", className: "pl-alert is-error" }, s.error),
            h("div", { className: "pl-dialog-actions" }, h("button", { type: "button", disabled: saving, onClick: this.closeManualReview, className: "btn-secondary" }, "BATAL"), h("button", { type: "button", disabled: saving, onClick: this.saveManualReview, className: "btn-primary" }, saving ? "MENYIMPAN..." : "SIMPAN KATEGORI")))));
      cards.push(ReactDOM.createPortal(dialog, document.body, "punchlist-manual-review-modal"));
    }

    /* ---------- Rekap otomatis ---------- */
    const others = (summary.category_counts || []).find((item) => item.category === "LAINNYA");
    const columns = [...(summary.regions || []), "total"];
    const recapTable = (rows, labels) => {
      if (!rows.length) return h("p", { className: "pl-table-empty" }, "Belum ada data.");
      const labelOf = (row, label) => label === "KATEGORI" ? row.category : label === "SUB KATEGORI" ? row.subcategory : row.status;
      return h("div", { className: "pl-table-wrap kpi-scrollbar" }, h("table", { className: "pl-table" },
        h("thead", null, h("tr", null, ...labels.map((label) => h("th", { key: label, className: "is-label" }, label)), ...columns.map((column) => h("th", { key: column, className: column === "total" ? "is-total" : "" }, column === "total" ? "TOTAL" : regionLabel(column))))),
        h("tbody", null, ...rows.map((row, index) => {
          const groupStart = labels.length > 1 && (index === 0 || rows[index - 1].category !== row.category);
          const isFindingRow = labels[0] === "KATEGORI", selectRow = isFindingRow ? () => this.selectFinding(row.category, labels.length > 1 ? row.subcategory : "") : null;
          return h("tr", { key: `${row.category || row.status || row.subcategory}-${index}`, className: `${groupStart ? "is-group-start" : ""}${isFindingRow ? " is-selectable" : ""}`, onClick: selectRow },
            ...labels.map((label, position) => h("td", { key: label, className: `is-label ${position > 0 ? "is-sub" : ""} ${labels.length > 1 && position === 0 && !groupStart ? "is-repeat" : ""}` }, labelOf(row, label))),
            ...columns.map((column) => h("td", { key: column, className: `${column === "total" ? "is-total" : ""} ${Number(row[column] || 0) === 0 ? "is-zero" : ""}` }, Number(row[column] || 0) === 0 ? "–" : number(row[column]))));
        }))));
    };
    const regions = summary.regions || [];
    const regionColors = ["#173e68", "#3979a5", "#e27b2b", "#0b8a5b"];
    const summaryTab = s.summaryTab || "status", summaryMode = s.summaryMode || "chart", openCategory = s.openCategory || "";
    const statusRow = (name) => (summary.status_by_regional || []).find((row) => row.status === name) || {};
    const share = (value, total) => `${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }).format(total > 0 ? Number(value || 0) / total * 100 : 0)}%`;
    const downloadVisualImage = async (id, filename) => { try { const blob = await window.captureElementToBlob(document.getElementById(id)); window.downloadBlob(blob, `${filename}-${activeLevel}-${s.month || "periode-aktif"}.png`); } catch (error) { window.alert(`Download gambar gagal: ${error.message}`); } };
    const visualHead = (title, id, filename) => h("div", { className: "pl-viz-head" }, h("h3", null, title), h("button", { type: "button", className: "pm-export-button pm-export-image pl-viz-download", onClick: () => downloadVisualImage(id, filename) }, h(Download, { size: 12 }), "Download Image"));

    /* Visual 1: donut coverage */
    const donutParts = [["finding", counts.finding, "#b97a33", "Ada temuan"], ["clear", counts.clear, "#0b8a5b", "Tidak ada temuan"], ["empty", counts.empty, "#75859a", "Belum dicatat"]];
    let offset = 0;
    const arcs = donutParts.map(([key, value, color]) => {
      const length = total ? value / total * 100 : 0, node = h("circle", { key, cx: 21, cy: 21, r: 15.9155, fill: "none", stroke: color, strokeWidth: 5, strokeDasharray: `${length} ${100 - length}`, strokeDashoffset: 25 - offset });
      offset += length; return node;
    });
    const donutCard = h("section", { id: "pm-punchlist-viz-coverage", className: "pl-viz-card" }, visualHead("COVERAGE CATATAN", "pm-punchlist-viz-coverage", "Coverage-Catatan"),
      h("div", { className: "pl-donut-wrap" },
        h("div", { className: "pl-donut" }, h("svg", { viewBox: "0 0 42 42", role: "img", "aria-label": `${percent}% site sudah dicatat` }, h("circle", { cx: 21, cy: 21, r: 15.9155, fill: "none", stroke: "#e8eef4", strokeWidth: 5 }), ...arcs), h("div", { className: "pl-donut-center" }, h("strong", null, `${percent}%`), h("span", null, "sudah dicatat"))),
        h("ul", { className: "pl-legend" }, ...donutParts.map(([key, value, color, label]) => h("li", { key }, h("i", { style: { background: color } }), h("span", null, label), h("b", null, `${number(value)} site (${share(value, total)})`))))));

    /* Visual 2: top kategori */
    const topCategories = [...(summary.category_counts || [])].filter((row) => Number(row.total) > 0).sort((a, b) => Number(b.total) - Number(a.total)).slice(0, 5);
    const topMax = Math.max(1, ...topCategories.map((row) => Number(row.total)));
    const topCard = h("section", { id: "pm-punchlist-viz-category", className: "pl-viz-card" }, visualHead("KATEGORI TEMUAN TERBANYAK", "pm-punchlist-viz-category", "Kategori-Temuan"),
      topCategories.length ? h("ol", { className: "pl-rank" }, ...topCategories.map((row, index) => h("li", { key: row.category }, h("span", { className: "pl-rank-no" }, index + 1), h("button", { type: "button", className: "pl-rank-select", onClick: () => this.selectFinding(row.category) }, h("p", null, row.category, h("b", null, `${number(row.total)} temuan (${share(row.total, summary.total_findings)})`)), h("div", { className: "pl-rank-track" }, h("i", { style: { width: `${Number(row.total) / topMax * 100}%` } })))))) : h("p", { className: "pl-table-empty" }, "Belum ada temuan terklasifikasi."));

    /* Visual 3: komposisi per regional */
    const regionalCard = h("section", { id: "pm-punchlist-viz-regional", className: "pl-viz-card" }, visualHead("KOMPOSISI PER REGIONAL", "pm-punchlist-viz-regional", "Komposisi-Regional"),
      regions.length ? h("div", { className: "pl-stack-list" }, ...regions.map((region) => {
        const a = Number(statusRow("Ada Temuan")[region] || 0), c = Number(statusRow("Tidak Ada Temuan")[region] || 0), e = Number(statusRow("Notes Kosong")[region] || 0), t = a + c + e || 1;
        return h("div", { key: region, className: "pl-stack-row" }, h("p", null, regionLabel(region), h("b", null, `${number(a + c + e)} site`)), h("div", { className: "pl-stack-track", title: `Ada temuan ${a} · Tidak ada ${c} · Belum dicatat ${e}` }, h("i", { style: { width: `${a / t * 100}%`, background: "#b97a33" } }), h("i", { style: { width: `${c / t * 100}%`, background: "#0b8a5b" } }), h("i", { style: { width: `${e / t * 100}%`, background: "#75859a" } })), h("div", { className: "pl-stack-breakdown" }, ...[["Ada temuan", a, "#b97a33"], ["Tidak ada", c, "#0b8a5b"], ["Belum dicatat", e, "#75859a"]].map(([label, value, color]) => h("span", { key: label }, h("i", { style: { background: color } }), `${label}: ${number(value)} (${share(value, a + c + e)})`))));
      })) : h("p", { className: "pl-table-empty" }, "Belum ada data regional."));

    /* Infografik Punchlist L0 memakai struktur yang sama dengan Review L1. */
    const summaryL0 = s.summaryL0 || { regions: [], status_by_regional: [], category_counts: [], total_findings: 0 };
    const l0Regions = summaryL0.regions || [];
    const l0Status = (name) => (summaryL0.status_by_regional || []).find((row) => row.status === name) || {};
    const l0Finding = Number(l0Status("Ada Temuan").total || 0), l0Clear = Number(l0Status("Tidak Ada Temuan").total || 0), l0Empty = Number(l0Status("Notes Kosong").total || 0);
    const l0Total = l0Finding + l0Clear + l0Empty, l0VizNoted = l0Finding + l0Clear, l0Percent = l0Total ? Math.round(l0VizNoted / l0Total * 100) : 0;
    const l0Parts = [["finding", l0Finding, "#b97a33", "Ada temuan"], ["clear", l0Clear, "#0b8a5b", "Tidak ada temuan"], ["empty", l0Empty, "#75859a", "Belum dicatat"]];
    let l0Offset = 0;
    const l0Arcs = l0Parts.map(([key, value, color]) => { const length = l0Total ? value / l0Total * 100 : 0, node = h("circle", { key, cx: 21, cy: 21, r: 15.9155, fill: "none", stroke: color, strokeWidth: 5, strokeDasharray: `${length} ${100 - length}`, strokeDashoffset: 25 - l0Offset }); l0Offset += length; return node; });
    const l0Donut = h("section", { className: "pl-viz-card" }, h("h3", null, "COVERAGE CATATAN"), h("div", { className: "pl-donut-wrap" }, h("div", { className: "pl-donut" }, h("svg", { viewBox: "0 0 42 42", role: "img", "aria-label": `${l0Percent}% Punchlist L0 sudah dicatat` }, h("circle", { cx: 21, cy: 21, r: 15.9155, fill: "none", stroke: "#e8eef4", strokeWidth: 5 }), ...l0Arcs), h("div", { className: "pl-donut-center" }, h("strong", null, `${l0Percent}%`), h("span", null, "sudah dicatat"))), h("ul", { className: "pl-legend" }, ...l0Parts.map(([key, value, color, label]) => h("li", { key }, h("i", { style: { background: color } }), h("span", null, label), h("b", null, number(value)))))));
    const l0Categories = [...(summaryL0.category_counts || [])].filter((row) => Number(row.total) > 0).sort((a, b) => Number(b.total) - Number(a.total)).slice(0, 5), l0Max = Math.max(1, ...l0Categories.map((row) => Number(row.total)));
    const l0Top = h("section", { className: "pl-viz-card" }, h("h3", null, "KATEGORI TEMUAN TERBANYAK"), l0Categories.length ? h("ol", { className: "pl-rank" }, ...l0Categories.map((row, index) => h("li", { key: row.category }, h("span", { className: "pl-rank-no" }, index + 1), h("button", { type: "button", className: "pl-rank-select", onClick: () => this.selectFinding(row.category) }, h("p", null, row.category, h("b", null, number(row.total))), h("div", { className: "pl-rank-track" }, h("i", { style: { width: `${Number(row.total) / l0Max * 100}%` } })))))) : h("p", { className: "pl-table-empty" }, "Belum ada temuan terklasifikasi."));
    const l0Regional = h("section", { className: "pl-viz-card" }, h("h3", null, "KOMPOSISI PER REGIONAL"), l0Regions.length ? h("div", { className: "pl-stack-list" }, ...l0Regions.map((region) => { const a = Number(l0Status("Ada Temuan")[region] || 0), c = Number(l0Status("Tidak Ada Temuan")[region] || 0), e = Number(l0Status("Notes Kosong")[region] || 0), t = a + c + e || 1; return h("div", { key: region, className: "pl-stack-row" }, h("p", null, regionLabel(region), h("b", null, `${number(a + c + e)} site`)), h("div", { className: "pl-stack-track", title: `Ada temuan ${a} · Tidak ada ${c} · Belum dicatat ${e}` }, h("i", { style: { width: `${a / t * 100}%`, background: "#b97a33" } }), h("i", { style: { width: `${c / t * 100}%`, background: "#0b8a5b" } }), h("i", { style: { width: `${e / t * 100}%`, background: "#75859a" } }))); })) : h("p", { className: "pl-table-empty" }, "Belum ada data regional."));

    /* Panel bertab */
    const barMax = (rows) => Math.max(1, ...rows.map((row) => Number(row.total || 0)));
    const barRow = (row, max, label, extra, onSelect) => h(onSelect ? "button" : "div", { type: onSelect ? "button" : void 0, className: `pl-bar-row ${extra || ""}${onSelect ? " is-selectable" : ""}`, onClick: onSelect }, h("div", { className: "pl-bar-label" }, ...[].concat(label)), h("div", { className: "pl-bar-track" }, ...regions.map((region, index) => Number(row[region] || 0) > 0 && h("span", { key: region, className: "pl-bar-seg", style: { width: `${Number(row[region]) / max * 100}%`, background: regionColors[index % regionColors.length] }, title: `${regionLabel(region)}: ${number(row[region])}` }))), h("b", { className: "pl-bar-total" }, number(row.total)));
    const legend = h("div", { className: "pl-region-legend" }, ...regions.map((region, index) => h("span", { key: region }, h("i", { style: { background: regionColors[index % regionColors.length] } }), regionLabel(region))));
    const statusRows = summary.status_by_regional || [], categoryRows = [...(summary.category_counts || [])].sort((a, b) => Number(b.total) - Number(a.total)), subRows = summary.subcategory_counts || [];
    const tabs = [["status", "Status Notes", number(total)], ["category", "Per Kategori", number(categoryRows.length)], ["sub", "Per Sub Kategori", number(subRows.length)]];
    let body;
    if (summaryMode === "table") {
      body = summaryTab === "status" ? recapTable(statusRows, ["STATUS CATATAN"]) : summaryTab === "category" ? recapTable(categoryRows, ["KATEGORI"]) : recapTable(subRows, ["KATEGORI", "SUB KATEGORI"]);
    } else {
      const rows = summaryTab === "status" ? statusRows : summaryTab === "category" ? categoryRows : subRows;
      if (!rows.length) body = h("p", { className: "pl-table-empty" }, "Belum ada data.");
      else {
        const max = barMax(rows);
        body = h("div", { className: "pl-bars" }, legend, summaryTab === "status" ? rows.map((row) => h("div", { key: row.status }, barRow(row, max, row.status))) : summaryTab === "category" ? rows.map((row) => h("div", { key: row.category }, barRow(row, max, row.category, "", () => this.selectFinding(row.category)))) : rows.map((row, index) => h("div", { key: `${row.category}-${row.subcategory}-${index}` }, barRow(row, max, [h("span", { key: "t" }, row.subcategory), h("em", { key: "n" }, row.category)], "", () => this.selectFinding(row.category, row.subcategory)))));
      }
    }
    const downloadPunchlistImage = async () => { try { const blob = await window.captureElementToBlob(document.getElementById("pm-punchlist-summary-export")); window.downloadBlob(blob, `Temuan-${activeLevel}-${summaryTab}-${s.month || "periode-aktif"}.png`); } catch (error) { window.alert(`Download gambar gagal: ${error.message}`); } };
    const downloadPunchlistExcel = async () => {
      this.setState({ exportingPunchlist: true });
      try {
        const toDataUrl = blob => new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = () => reject(new Error("Gambar infografik tidak dapat dibaca.")); reader.readAsDataURL(blob); });
        const images = [];
        for (const id of ["pm-punchlist-viz-coverage", "pm-punchlist-viz-category", "pm-punchlist-viz-regional"]) {
          images.push(await toDataUrl(await window.captureElementToBlob(document.getElementById(id))));
        }
        const filters = { level: activeLevel };
        for (const key of ["month", "regional", "nop", "search", "category"]) if (s[key]) filters[key] = s[key];
        const response = await fetch("/api/punchlist/export.xlsx", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ filters, images }) });
        if (!response.ok) {
          const body = await response.json().catch(() => ({}));
          throw new Error(body.detail || body.error || "File Excel tidak dapat dibuat.");
        }
        window.downloadBlob(await response.blob(), `PM-Punchlist-${activeLevel}-${s.month || "periode-aktif"}.xlsx`);
      } catch (error) {
        window.alert(`Download Excel gagal: ${error.message}`);
      } finally {
        this.setState({ exportingPunchlist: false });
      }
    };
    const tabPanel = h("section", { className: "pl-tabpanel" },
      h("div", { className: "pl-tabbar" },
        h("div", { className: "pl-tabs", role: "tablist", "aria-label": "Rekap temuan" }, ...tabs.map(([key, label, count]) => h("button", { key, type: "button", role: "tab", "aria-selected": summaryTab === key, className: "pl-tab", onClick: () => this.setState({ summaryTab: key }) }, label, h("b", null, count)))),
        h("div", { className: "pl-export-controls" }, h("div", { className: "pl-mode", role: "group", "aria-label": "Tampilan" }, ...[["chart", "Grafik"], ["table", "Tabel"]].map(([key, label]) => h("button", { key, type: "button", "aria-pressed": summaryMode === key, onClick: () => this.setState({ summaryMode: key }) }, label))), h("button", { type: "button", className: `pm-export-button ${summaryMode === "chart" ? "pm-export-image" : "pm-export-excel"}`, disabled: s.exportingPunchlist, onClick: summaryMode === "chart" ? downloadPunchlistImage : downloadPunchlistExcel }, h(summaryMode === "chart" ? Download : FileSpreadsheet, { size: 13 }), summaryMode === "chart" ? "Download Image" : s.exportingPunchlist ? "Menyiapkan Excel..." : "Download Excel"))),
      h("div", { id: "pm-punchlist-summary-export", className: "pl-tabbody", role: "tabpanel" }, body));

    const levelTitle = activeLevel === "punchlist_l0" ? "PUNCHLIST L0" : "REVIEW L1", levelDescription = activeLevel === "punchlist_l0" ? "Klasifikasi otomatis dari Notes PM Site yang diisi petugas lapangan." : "Klasifikasi otomatis dari review L1 yang tersimpan di website.";
    const othersCallout = others && Number(others.total) > 0 && h("div", { className: "pl-callout-actions" },
      h("button", { type: "button", onClick: this.reviewOthers, className: "pl-callout" }, h("span", { className: "pl-callout-text" }, h("small", null, "KLASIFIKASI OTOMATIS"), h("strong", null, `${number(others.total)} TEMUAN LAINNYA`), h("em", null, "Diproses otomatis oleh Gemini; buka hanya untuk review manual yang masih Lainnya")), h(ChevronRight, { size: 19 })));
    const summaryView = h("section", { className: "corporate-panel pl-section" },
      h("div", { className: "pl-section-head" }, h("div", null, h("p", { className: "pl-eyebrow" }, `REKAP OTOMATIS — ${levelTitle}`), h("h2", { className: "section-title" }, `TEMUAN ${levelTitle}`), h("p", { className: "pl-section-desc" }, levelDescription)), h("button", { type: "button", className: "pm-export-button pm-export-excel", disabled: s.exportingPunchlist, onClick: downloadPunchlistExcel }, h(FileSpreadsheet, { size: 14 }), s.exportingPunchlist ? "Menyiapkan Excel..." : "Download Excel Lengkap")),
      othersCallout,
      h("div", { className: "pl-viz" }, donutCard, topCard, regionalCard),
      tabPanel);

    const summaryTabs = h("div", { className: "pl-level-tabs", role: "tablist", "aria-label": "Pilih rekap PM Punchlist" },
      h("button", { type: "button", role: "tab", "aria-selected": s.summaryLevel === "punchlist_l0", onClick: () => this.setState({ summaryLevel: "punchlist_l0", category: "", findingFilter: null }) }, "PUNCHLIST L0"),
      h("button", { type: "button", role: "tab", "aria-selected": s.summaryLevel === "review_l1", onClick: () => this.setState({ summaryLevel: "review_l1", category: "", findingFilter: null }) }, "REVIEW L1"));

    /* ---------- Halaman ---------- */
    const findingText = findingFilter ? `${findingFilter.category}${findingFilter.subcategory ? ` — ${findingFilter.subcategory}` : ""}` : "";
    const listTitle = findingFilter ? `SITE DENGAN TEMUAN: ${findingText}` : s.category === "LAINNYA" ? "TEMUAN LAINNYA - PERLU PEMETAAN" : `${levelTitle} - GENERAL INFORMATION`;
    const countText = s.loading ? "Memuat daftar site..." : h("span", null, "Menampilkan ", h("b", null, number(visibleRows.length)), ` dari ${number(total)} site PM Site`);
    return h("div", { className: "pl-page" },
      h("div", { className: "pl-kpis" },
        h(PreventiveSummaryCard, { label: "SITE PM", value: number(Math.max(l0KpiTotal, l1KpiTotal)), detail: "Site yang tersedia dari data PM Site", tone: "navy" }),
        h(PreventiveSummaryCard, { label: "PUNCHLIST L0", value: number(l0Noted), detail: `${l0KpiTotal ? Math.round(l0Noted / l0KpiTotal * 100) : 0}% site sudah dicatat lapangan`, tone: "green" }),
        h(PreventiveSummaryCard, { label: "REVIEW L1", value: number(l1Noted), detail: `${l1KpiTotal ? Math.round(l1Noted / l1KpiTotal * 100) : 0}% site sudah direview`, tone: "orange" }),
        h(PreventiveSummaryCard, { label: "TOTAL TEMUAN", value: number(Number((s.summaryL0 || {}).total_findings || 0) + Number((s.summary || {}).total_findings || 0)), detail: `L0: ${number((s.summaryL0 || {}).total_findings)} · L1: ${number((s.summary || {}).total_findings)}`, tone: "red" })),
      !s.dialogSite && s.error && h("p", { role: "alert", className: "pl-alert is-error" }, s.error),
      s.message && h("p", { role: "status", className: "pl-alert is-success" }, s.message),
      h("section", { className: "pl-summary-switch" }, filters, summaryTabs, summaryView),
      h("section", { id: "pm-punchlist-general", className: "corporate-panel pl-section" },
        h("div", { className: "pl-section-head" },
          h("div", null, h("p", { className: "pl-eyebrow" }, `GENERAL INFORMATION — ${levelTitle}`), h("h2", { className: "section-title" }, listTitle), h("p", { className: "pl-section-desc" }, activeLevel === "punchlist_l0" ? "Catatan lapangan berasal dari Notes PM Site dan bersifat referensi." : "Filter status review L1 dan buka card site untuk mengisi Action Temuan.")),
          h("div", { className: "pl-head-actions" }, findingFilter && h("button", { type: "button", onClick: this.clearFindingFilter, className: "btn-secondary h-8 px-3 text-[9px] font-semibold" }, "× ", findingText), h("span", { className: "pl-count", role: "status" }, countText), s.loading && h(RefreshCw, { size: 15, className: "animate-spin text-[#173E68]" }), s.category === "LAINNYA" && h("button", { type: "button", onClick: this.closeOthers, className: "btn-secondary h-8 px-3 text-[9px] font-semibold" }, "KEMBALI KE SEMUA"))),
        segments,
        h("div", { className: "pl-list kpi-scrollbar" }, ...cards),
        !s.loading && !visibleRows.length && h("p", { className: "pl-empty" }, "Tidak ada site yang cocok dengan filter.")),
!s.loading && h("nav", { className: "pm-work-pagination", "aria-label": "Navigasi daftar PM Punchlist" }, h("button", { className: "pm-page-button", disabled: page <= 1, onClick: () => this.setState((state) => ({ page: Math.max(1, (state.page || 1) - 1) })) }, "← Sebelumnya"), h("span", { className: "pm-page-position" }, "Halaman ", page, " / ", totalPages), h("button", { className: "pm-page-button", disabled: page >= totalPages, onClick: () => this.setState((state) => ({ page: Math.min(totalPages, (state.page || 1) + 1) })) }, "Berikutnya →")),
        null);
  }
}
class App extends React.Component {
  constructor(props) {
    super(props);
    __publicField(this, "openPage", async (page, preserveFilters = false) => {
      // RCA dan Improvement tidak membutuhkan run KPI. Saat aplikasi dibuka
      // langsung ke salah satu halaman itu, bootstrap eKPI memang sengaja
      // ditunda. Memasuki eKPI/Data Upload untuk pertama kali memulai ulang
      // shell pada halaman yang tepat agar hanya data yang relevan dimuat.
      if ((page === "ekpi" || page === "data-upload") && this.state.run?.id === "__deferred__") {
        window.location.assign(page === "data-upload" ? `${window.location.pathname}?page=data-upload` : window.location.pathname);
        return;
      }
      const isPreventive = page.startsWith("preventive");
      try {
        this.setState({ pageLoading: true, pageError: "" });
        await loadPageAssets(page);
      } catch (error) {
        this.setState({ pageLoading: false, pageError: error.message });
        return;
      }
      window.history.replaceState({}, "", page === "data-upload" ? `${window.location.pathname}?page=data-upload` : page === "rca" ? `${window.location.pathname}?page=rca` : page === "productivity" ? `${window.location.pathname}?page=productivity` : window.location.pathname);
      window.dispatchEvent(new Event("app:navigate"));
      clearTimeout(this.preventiveSearchTimer);
      const filters = preserveFilters ? this.state.preventiveFilters : defaultPreventiveFilters();
      this.setState({ preventiveFilters: filters, navigationRevision: (this.state.navigationRevision || 0) + 1, activePage: page, preventiveOpen: isPreventive || this.state.preventiveOpen, preventiveFile: null, preventiveDate: "", preventiveData: isPreventive ? null : this.state.preventiveData, pageLoading: false, pageError: "", notice: "" });
      if (page === "preventive-dashboard" || page === "preventive-genset" || page === "preventive-site") await this.refreshPreventive(filters, page === "preventive-genset" ? "genset" : page === "preventive-site" ? "site" : "");
    });
    __publicField(this, "togglePreventive", () => {
      const open = !this.state.preventiveOpen;
      this.setState({ preventiveOpen: open });
    });
    __publicField(this, "refreshPreventive", async (filters = this.state.preventiveFilters, scope = this.state.preventiveScope) => {
      var _a;
      const id = ++this.preventiveRequestId;
      this.setState({ preventiveLoading: true, pageError: "" });
      try {
        let activeFilters = filters;
        let preventiveData = await getPreventiveDashboard(activeFilters, scope);
        if ((!this.state.preventiveData || this.state.preventiveScope !== scope) && preventiveData.plan === 0 && ((_a = preventiveData.latest_upload) == null ? void 0 : _a.date_start)) {
          activeFilters = { ...activeFilters, ...preventiveMonthRange(preventiveData.latest_upload.date_start.slice(0, 7)) };
          preventiveData = await getPreventiveDashboard(activeFilters, scope);
        }
        if (id === this.preventiveRequestId) this.setState({ preventiveData, preventiveFilters: activeFilters, preventiveScope: scope });
      } catch (e) {
        if (id === this.preventiveRequestId) this.setState({ pageError: e.message });
      } finally {
        if (id === this.preventiveRequestId) this.setState({ preventiveLoading: false });
      }
    });
    __publicField(this, "handlePreventiveUpload", async () => {
      const { preventiveFile, preventiveDate, preventiveFilters } = this.state;
      if (!preventiveFile || !preventiveDate) return;
      this.setState({ preventiveBusy: true, pageError: "", notice: "" });
      try {
        const result = await uploadPreventive(preventiveFile, preventiveDate, this.state.activePage === "preventive-genset" ? "genset" : this.state.activePage === "preventive-site" ? "site" : "dashboard");
        const nextFilters = { ...defaultPreventiveFilters((result.date_start || preventiveFilters.dateFrom).slice(0, 7)), maintenanceType: preventiveFilters.maintenanceType || "" };
        this.setState({ preventiveFilters: nextFilters });
        await this.refreshPreventive(nextFilters, this.state.preventiveScope);
        this.setState({ preventiveFile: null, preventiveDate: "", notice: result.replaced_upload_count ? "Data preventive pada tanggal upload yang sama berhasil diganti dengan file terbaru." : `${result.row_count} baris preventive berhasil diunggah.` });
      } catch (e) {
        this.setState({ pageError: e.message });
      } finally {
        this.setState({ preventiveBusy: false });
      }
    });
    __publicField(this, "changePreventiveFilter", (field, value) => {
      const filters = field === "month" ? { ...this.state.preventiveFilters, ...preventiveMonthRange(value) } : { ...this.state.preventiveFilters, [field]: value };
      if (field === "nop") filters.siteId = "";
      if (field === "regional") { filters.nop = ""; filters.siteId = ""; }
      if (field === "dateFrom" && value > filters.dateTo) filters.dateTo = value;
      if (field === "dateTo" && value < filters.dateFrom) filters.dateFrom = value;
      this.setState({ preventiveFilters: filters });
      if (this.preventiveSearchTimer) window.clearTimeout(this.preventiveSearchTimer);
      this.preventiveSearchTimer = window.setTimeout(() => this.refreshPreventive(filters, this.state.preventiveScope), field === "search" ? 300 : 0);
    });
    __publicField(this, "loadHistory", async (filters = this.state.historyFilters) => {
      try {
        const history = await getHistory(filters);
        const items = history.items || [];
        this.setState({ historyItems: items, selectedHistory: [] });
        return items;
      } catch (e) {
        this.setState({ historyItems: [] });
        return [];
      }
    });
    __publicField(this, "requestReport", async (run = this.state.run, region = this.state.region, nop = this.state.nop, prompt = this.state.prompt, analysis = null) => {
      if (!run || !run.processed || !prompt) return;
      const id = ++this.requestId;
      this.setState({ reportLoading: true, reportError: "", reportText: "" });
      try {
        const result = await generateReport(run.id, prompt, region, nop, analysis);
        if (id === this.requestId) this.setState({ reportText: result.text });
      } catch (e) {
        if (id === this.requestId) this.setState({ reportText: "", reportError: e.message });
      } finally {
        if (id === this.requestId) this.setState({ reportLoading: false });
      }
    });
    __publicField(this, "resetRun", async () => {
      try {
        const run = await createRun();
        localStorage.setItem(RUN_KEY, run.id);
        this.setState({ run, dashboard: null, region: "", nop: "", rowGroup: "", reportText: "", reportError: "", draftFile: null, draftDate: "", pageError: "", notice: "" });
      } catch (e) {
        this.setState({ pageError: e.message });
      }
    });
    __publicField(this, "handleUpload", async () => {
      const { draftFile, draftDate, run, region, nop, prompt } = this.state;
      if (!draftFile || !draftDate) return;
      this.setState({ busyUpload: true, pageError: "", notice: "" });
      try {
        const activeRun = run.processed ? await createRun() : run;
        if (run.processed) localStorage.setItem(RUN_KEY, activeRun.id);
        const nextRun = await uploadKpi(activeRun.id, draftFile, draftDate);
        const dashboard = await getDashboard(nextRun.id, region, nop);
        const replacementNotice = nextRun.replaced_upload_count ? ` File upload sebelumnya pada tanggal yang sama telah digantikan otomatis.` : " Anda dapat upload file Excel lagi dengan tanggal lain.";
        this.setState({ run: nextRun, dashboard, rangeDashboard: null, draftFile: null, draftDate: "", notice: `KPI berhasil diproses.${replacementNotice}` }, () => this.requestReport(nextRun, region, nop, prompt));
        await this.loadHistory();
        await this.applyDateRange();
      } catch (e) {
        this.setState({ pageError: e.message });
      } finally {
        this.setState({ busyUpload: false });
      }
    });
    __publicField(this, "handleCentralKpiUpload", async (file, date, reportingType = "current") => {
      var _a, _b, _c;
      const { run, region, nop, prompt } = this.state;
      const activeRun = run.processed ? await createRun() : run;
      if (run.processed) localStorage.setItem(RUN_KEY, activeRun.id);
      const nextRun = await uploadKpi(activeRun.id, file, date, reportingType), dashboard = await getDashboard(nextRun.id, region, nop);
      this.setState({ run: nextRun, dashboard, rangeDashboard: null, notice: "eKPI berhasil diproses dari Data Upload." }, () => this.requestReport(nextRun, region, nop, prompt));
      await this.loadHistory();
      return { row_count: ((_a = nextRun.upload) == null ? void 0 : _a.nop_count) || ((_c = (_b = dashboard.dataset) == null ? void 0 : _b.nops) == null ? void 0 : _c.length) || 0 };
    });
    __publicField(this, "handleCentralPreventiveUpload", async (kind, file, date) => {
      const result = await uploadPreventive(file, date, kind);
      this.setState({ notice: `${result.row_count} baris ${kind === "dashboard" ? "PM Punchlist" : kind === "genset" ? "PM Genset" : "PM Site"} berhasil diunggah.` });
      return result;
    });
    __publicField(this, "refreshDashboard", async (region = this.state.region, nop = this.state.nop) => {
      try {
        const dashboard = await getDashboard(this.state.run.id, region, nop);
        this.setState({ dashboard }, () => this.requestReport(this.state.run, region, nop, this.state.prompt));
      } catch (e) {
        this.setState({ pageError: e.message });
      }
    });
    __publicField(this, "onRegion", async (value) => {
      const { config, nop } = this.state;
      let nextNop = nop;
      const allowed = value ? config.regions[value] : Object.values(config.regions).flat();
      if (nextNop && !allowed.includes(nextNop)) nextNop = "";
      this.setState({ region: value, nop: nextNop });
      if (this.state.run.processed) await this.refreshDashboard(value, nextNop);
    });
    __publicField(this, "onNop", async (value) => {
      this.setState({ nop: value });
      if (this.state.run.processed) await this.refreshDashboard(this.state.region, value);
    });
    __publicField(this, "onRowGroup", (value) => {
      this.setState({ rowGroup: value });
    });
    __publicField(this, "onRangeDate", (field, value) => this.setState({ [field]: value }, () => this.applyDateRange()));
    __publicField(this, "clearDateRange", () => this.setState({ rangeStart: "", rangeEnd: "", rangeDashboard: null, pageError: "", notice: "Filter tanggal KPI Table direset." }));
    __publicField(this, "applyDateRange", async () => {
      const { rangeStart, rangeEnd } = this.state;
      if (!rangeStart || !rangeEnd) {
        this.setState({ rangeDashboard: null, rangeLoading: false, notice: "" });
        return;
      }
      if (rangeStart > rangeEnd) {
        this.setState({ rangeDashboard: null, pageError: "Tanggal awal tidak boleh lebih besar dari tanggal akhir." });
        return;
      }
      // Penyaringan riwayat dilakukan oleh KpiWorkspace karena di sana pilihan
      // "Closing bulan sebelumnya" atau "Bulan berjalan" tersedia.
      this.setState({ rangeDashboard: null, rangeLoading: false, pageError: "", notice: "" });
    });
    __publicField(this, "savePrompt", async (value) => {
      localStorage.setItem(PROMPT_KEY, value);
      this.setState({ prompt: value, promptDraft: value, showPrompt: false }, () => this.requestReport(this.state.run, this.state.region, this.state.nop, value));
    });
    __publicField(this, "copyReport", async () => {
      try {
        // Jangan melakukan request sebelum copy: Browser menganggap user
        // activation selesai setelah await, lalu Clipboard API menolak dengan
        // "Document is not focused". Report aktif sudah disiapkan saat filter
        // selesai diterapkan; klik ini hanya menyalin teks yang siap.
        if (this.state.reportLoading) throw new Error("AI Report masih disiapkan. Tunggu sampai status Ready muncul.");
        if (!this.state.reportText) throw new Error("AI Report belum tersedia. Terapkan filter atau tunggu report selesai disiapkan.");
        await copyText(this.state.reportText);
        this.setState({ notice: "AI report berhasil disalin sesuai filter aktif." });
      } catch (e) {
        this.setState({ pageError: e.message });
      }
    });
    __publicField(this, "downloadTableImage", async () => {
      var _a, _b;
      this.setState({ tableImageLoading: true, pageError: "", notice: "" });
      try {
        const blob = await captureElementToBlob(this.tableElement);
        const dateLabel = this.state.rangeEnd || ((_b = (_a = this.state.dashboard) == null ? void 0 : _a.dataset) == null ? void 0 : _b.date) || todayIso();
        downloadBlob(blob, `KPI-Table-${dateLabel}.png`);
        this.setState({ notice: "Gambar KPI Table berhasil diunduh sesuai filter aktif." });
      } catch (e) {
        this.setState({ pageError: `Download gambar gagal: ${e.message}` });
      } finally {
        this.setState({ tableImageLoading: false });
      }
    });
    __publicField(this, "shareExcel", async () => {
      this.setState({ shareLoading: true, pageError: "", notice: "" });
      try {
        const exported = await getKpiExport(this.state.run.id, this.state.region, this.state.nop);
        downloadBlob(exported.blob, exported.filename);
        this.setState({ notice: "File Excel KPI sesuai filter aktif berhasil diunduh." });
      } catch (e) {
        this.setState({ pageError: `Export Excel gagal: ${e.message}` });
      } finally {
        this.setState({ shareLoading: false });
      }
    });
    this.state = { config: null, run: null, dashboard: null, activePage: ["data-upload", "rca", "improvement-sumbagsel", "productivity"].includes(new URLSearchParams(window.location.search).get("page")) ? new URLSearchParams(window.location.search).get("page") : "ekpi", pageLoading: false, preventiveOpen: false, preventiveData: null, preventiveScope: "", preventiveFile: null, preventiveDate: "", preventiveBusy: false, preventiveLoading: false, preventiveFilters: defaultPreventiveFilters(), region: "", nop: "", rowGroup: "", historyFilters: { day: "", month: "", year: "" }, historyItems: [], rangeStart: "", rangeEnd: "", rangeDashboard: null, kpiFilterContext: null, rangeLoading: false, draftFile: null, draftDate: "", busyUpload: false, pageError: "", prompt: "", promptDraft: "", reportText: "", reportError: "", reportLoading: false, tableImageLoading: false, shareLoading: false, showPrompt: false, notice: "" };
    this.requestId = 0;
    this.preventiveRequestId = 0;
    this.preventiveSearchTimer = null;
    this.tableElement = null;
    this.setTableRef = (element) => {
      this.tableElement = element;
    };
  }
  componentWillUnmount() {
    if (this.preventiveSearchTimer) window.clearTimeout(this.preventiveSearchTimer);
    window.removeEventListener("kpi:filtered-dashboard", this.onFilteredKpiDashboard);
  }
  async componentDidMount() {
    try { await loadPageAssets(this.state.activePage); }
    catch (error) { this.setState({ pageError: error.message }); }
    this.onFilteredKpiDashboard = (event) => {
      const detail = event.detail || {}, dashboard = detail.dashboard || null;
      this.setState({ rangeDashboard: dashboard, kpiFilterContext: dashboard ? detail : null }, () => {
        if (!dashboard?.analysis) return;
        const sourcePeriods = detail.sourcePeriods || [];
        const activeAnalysis = {
          ...dashboard.analysis,
          // Source period memberi konteks isi file (mis. Oktober); tanggal
          // laporan tetap Nov+01 → Nov+02 yang sudah dihitung dashboard.
          reporting_period: { ...(dashboard.analysis.reporting_period || {}), type: detail.periodType || "current", source_periods: sourcePeriods },
          filter: { ...(dashboard.analysis.filter || {}), region: this.state.region || null, nop: this.state.nop || null }
        };
        this.requestReport(this.state.run, this.state.region, this.state.nop, this.state.prompt, activeAnalysis);
      });
    };
    window.addEventListener("kpi:filtered-dashboard", this.onFilteredKpiDashboard);
    // Halaman mandiri tidak memerlukan konfigurasi, riwayat, atau dashboard
    // eKPI. Menunda seluruh bootstrap ini menghilangkan pembacaan snapshot
    // KPI lama saat pengguna hanya membuka RCA/Improvement.
    if (["rca", "improvement-sumbagsel", "productivity"].includes(this.state.activePage)) {
      this.setState({ config: { default_prompt: "", regions: {} }, run: { id: "__deferred__", processed: false } });
      return;
    }
    try {
      const config = await getConfig();
      window.__defaultReportPrompt = config.default_prompt;
      const prompt = localStorage.getItem(PROMPT_KEY) || config.default_prompt;
      this.setState({ config, prompt, promptDraft: prompt });
      const historyItems = (await this.loadHistory()).sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)));
      const saved = localStorage.getItem(RUN_KEY);
      if (saved && (!historyItems.length || saved === historyItems[0].run_id)) {
        try {
          const run2 = await getRun(saved);
          this.setState({ run: run2 });
          if (run2.processed) {
            const dashboard = await getDashboard(saved, this.state.region, this.state.nop);
            this.setState({ dashboard }, () => this.requestReport(run2, this.state.region, this.state.nop, prompt));
            return;
          }
        } catch (e) {
          localStorage.removeItem(RUN_KEY);
        }
      }
      const latest = historyItems[0];
      if (latest) {
        const run2 = {
          id: latest.run_id,
          upload: (latest.history == null ? void 0 : latest.history.upload) || { filename: latest.filename || "", date: latest.date_end },
          processed: true,
          report: null,
          prompt: "",
          history: true
        };
        let dashboard;
        try {
          dashboard = await getDashboard(run2.id, this.state.region, this.state.nop);
        } catch (error) {
          if (!isMissingRunError(error)) throw error;
          localStorage.removeItem(RUN_KEY);
          const freshRun = await createRun();
          localStorage.setItem(RUN_KEY, freshRun.id);
          this.setState({ run: freshRun });
          return;
        }
        localStorage.setItem(RUN_KEY, run2.id);
        this.setState({ run: run2, dashboard }, () => this.requestReport(run2, this.state.region, this.state.nop, prompt));
        return;
      }
      const run = await createRun();
      localStorage.setItem(RUN_KEY, run.id);
      this.setState({ run });
    } catch (e) {
      this.setState({ pageError: e.message });
    }
  }
  render() {
    var _a2;
    var _a, _b;
    const s = this.state;
    this.changePreventiveFilter.uploadProps = { file: s.preventiveFile, date: s.preventiveDate, busy: s.preventiveBusy, onFile: (file) => this.setState({ preventiveFile: file }), onDate: (value) => this.setState({ preventiveDate: value }), onUpload: this.handlePreventiveUpload };
    if (!s.config || !s.run) return /* @__PURE__ */ React.createElement("div", { className: "flex min-h-screen items-center justify-center bg-[#E9EFF5]" }, /* @__PURE__ */ React.createElement(RefreshCw, { className: "animate-spin text-[#173E68]" }));
    const activeKpiDashboard = s.rangeDashboard || s.dashboard;
    const ready = s.run.processed && activeKpiDashboard;
    const analysis = ready ? activeKpiDashboard.analysis : null;
    const best = (_a = analysis == null ? void 0 : analysis.top_nops) == null ? void 0 : _a[0];
    const declining = (_b = analysis == null ? void 0 : analysis.attention_nops) == null ? void 0 : _b[0];
    const bestNopName = best ? compactNop(best.nop) : "-";
    const decliningNopName = declining ? compactNop(declining.nop) : "-";
    const preventivePage = s.activePage.startsWith("preventive");
    const pageTitle = s.activePage === "productivity" ? "DAILY PRODUCTIVITY" : s.activePage === "data-upload" ? "DATA UPLOAD" : s.activePage === "rca" ? "RCA ALARM DOWN" : s.activePage === "improvement-sumbagsel" ? "IMPROVEMENT SUMBAGSEL" : preventivePage ? "PREVENTIVE MANAGEMENT" : "AUTOMATION MANAGEMENT";
    if (s.activePage === "rca" || s.activePage === "productivity") return /* @__PURE__ */ React.createElement("div", { className: "app-shell min-h-screen bg-[#E9EFF5] pl-[250px]" }, /* @__PURE__ */ React.createElement(Sidebar, { activePage: s.activePage, preventiveOpen: s.preventiveOpen, onPage: this.openPage, onTogglePreventive: this.togglePreventive }), /* @__PURE__ */ React.createElement("header", { className: "h-[66px] bg-white shadow-[0_1px_0_#D7DFE8]" }, /* @__PURE__ */ React.createElement("div", { className: "flex h-full items-center px-6" }, /* @__PURE__ */ React.createElement("h1", { className: "text-[20px] font-semibold text-[#29496C]" }, pageTitle))), /* @__PURE__ */ React.createElement("main", { className: "space-y-4 p-5" }, /* @__PURE__ */ React.createElement(runtimeComponent(s.activePage === "productivity" ? "ProductivityWorkspace" : "RCAWorkspace"), { key: s.navigationRevision, title: "RCA ALARM DOWN BELUM TERSEDIA" })));
    if (s.activePage === "improvement-sumbagsel") return /* @__PURE__ */ React.createElement("div", { className: "app-shell min-h-screen bg-[#E9EFF5] pl-[250px]" }, /* @__PURE__ */ React.createElement(Sidebar, { activePage: s.activePage, preventiveOpen: s.preventiveOpen, onPage: this.openPage, onTogglePreventive: this.togglePreventive }), /* @__PURE__ */ React.createElement("header", { className: "h-[66px] bg-white shadow-[0_1px_0_#D7DFE8]" }, /* @__PURE__ */ React.createElement("div", { className: "flex h-full items-center px-6" }, /* @__PURE__ */ React.createElement("h1", { className: "text-[20px] font-semibold text-[#29496C]" }, pageTitle))), /* @__PURE__ */ React.createElement("main", { className: "space-y-4 p-5" }, /* @__PURE__ */ React.createElement(runtimeComponent("SumbagselImprovement"), { key: s.navigationRevision, title: "DASHBOARD IMPROVEMENT SUMBAGSEL BELUM TERSEDIA" })));
    const refreshTicketSummary = async () => {
      const dashboard = await getDashboard(s.run.id, s.region, s.nop);
      this.setState({ dashboard, rangeDashboard: null, notice: "Ticket Summary MTTR tersimpan untuk NOP ini." });
    };
    window.UploadCenterBridge = { revision: (_a2 = s.run) == null ? void 0 : _a2.id, onImported: () => this.refreshDashboard(), onUploadKpi: this.handleCentralKpiUpload, onUploadPreventive: this.handleCentralPreventiveUpload };
    return /* @__PURE__ */ React.createElement("div", { className: "app-shell min-h-screen bg-[#E9EFF5] pl-[250px]" }, /* @__PURE__ */ React.createElement(Sidebar, { activePage: s.activePage, preventiveOpen: s.preventiveOpen, onPage: this.openPage, onTogglePreventive: this.togglePreventive }), /* @__PURE__ */ React.createElement("header", { className: "h-[66px] bg-white shadow-[0_1px_0_#D7DFE8]" }, /* @__PURE__ */ React.createElement("div", { className: "flex h-full items-center px-6" }, /* @__PURE__ */ React.createElement("h1", { className: "text-[20px] font-semibold text-[#29496C]" }, pageTitle))), /* @__PURE__ */ React.createElement("main", { className: "space-y-4 p-5" }, s.pageError && /* @__PURE__ */ React.createElement("div", { className: "border border-red-300 bg-red-50 px-4 py-3 text-[10px] text-red-800" }, s.pageError), s.notice && /* @__PURE__ */ React.createElement("div", { className: "border border-emerald-200 bg-emerald-50 px-4 py-3 text-[10px] font-medium text-emerald-800" }, s.notice), s.activePage === "ekpi" && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(UploadPanel, { run: s.run, draftFile: s.draftFile, draftDate: s.draftDate, busyUpload: s.busyUpload, setDraftFile: (file) => this.setState({ draftFile: file }), setDraftDate: (value) => this.setState({ draftDate: value }), onUpload: this.handleUpload })), s.activePage === "ekpi" && ready && /* @__PURE__ */ React.createElement("div", { className: "flex min-w-0 flex-col gap-4" }, /* @__PURE__ */ React.createElement(KpiWorkspace, { config: s.config, dashboard: s.rangeDashboard || s.dashboard, region: s.region, nop: s.nop, rowGroup: s.rowGroup, onRegion: this.onRegion, onNop: this.onNop, onRowGroup: this.onRowGroup, rangeStart: s.rangeStart, rangeEnd: s.rangeEnd, rangeLoading: s.rangeLoading, onRangeDate: this.onRangeDate, onClearRange: this.clearDateRange, tableRef: this.setTableRef, runId: s.run.id, onTicketUploaded: refreshTicketSummary }), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-[1fr_1fr_1fr_1.05fr] gap-4" }, /* @__PURE__ */ React.createElement(SummaryCard, { label: analysis.comparison_available ? "NOP IMPROVED" : "AVAILABLE NOP", value: analysis.comparison_available ? `${analysis.improved_count} NOPs` : `${analysis.nop_count} NOPs`, detail: analysis.comparison_available ? best ? `Peningkatan tertinggi: ${bestNopName} (${deltaText(best.delta)} poin)` : "Belum ada NOP dengan peningkatan" : `Mencakup ${analysis.nop_count} NOP pada filter aktif`, tone: "green" }), /* @__PURE__ */ React.createElement(SummaryCard, { label: analysis.comparison_available ? "NOP DECLINE" : "AVERAGE KPI SCORE", value: analysis.comparison_available ? `${analysis.declined_count} NOPs` : `${formatNumber(analysis.current_average)}%`, detail: analysis.comparison_available ? declining ? `Penurunan terbesar: ${decliningNopName} (${deltaText(declining.delta)} poin)` : "Tidak ada NOP yang menurun" : `Rata-rata KPI seluruh NOP pada filter`, tone: "red" }), /* @__PURE__ */ React.createElement(SummaryCard, { label: analysis.comparison_available ? "BEST IMPROVEMENT" : "BEST KPI SCORE", value: bestNopName, delta: analysis.comparison_available && best ? `${deltaText(best.delta)}%` : "", detail: best ? `${bestNopName} mencatat KPI Score ${formatNumber(best.end)}%` : "Belum ada data KPI", tone: "navy" }), /* @__PURE__ */ React.createElement(ExportCard, { hasTable: Boolean(ready), hasReport: Boolean(s.reportText), reportLoading: s.reportLoading, tableImageLoading: s.tableImageLoading, shareLoading: s.shareLoading, onDownloadTableImage: this.downloadTableImage, onCopyReport: this.copyReport, onShareExcel: this.shareExcel, onSettings: () => this.setState({ showPrompt: true, promptDraft: s.prompt }) })), /* @__PURE__ */ React.createElement(KpiCategoryTrend, { runId: s.run.id, region: s.region, nop: s.nop }), /* @__PURE__ */ React.createElement(TopImprovementChart, { items: analysis.top_nops, comparisonAvailable: analysis.comparison_available }), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 items-stretch gap-4" }, /* @__PURE__ */ React.createElement(NopComparisonPanel, { best: analysis.top_nops, attention: analysis.attention_nops, comparisonAvailable: analysis.comparison_available }), /* @__PURE__ */ React.createElement(PointKpiPanel, { best: analysis.top_components, worst: analysis.worst_components, comparisonAvailable: analysis.comparison_available })), s.reportError && /* @__PURE__ */ React.createElement("div", { className: "border border-amber-200 bg-amber-50 px-4 py-3 text-[10px] text-amber-800" }, "AI Report: ", s.reportError)), s.activePage === "preventive-dashboard" && /* @__PURE__ */ React.createElement(PreventiveDashboardCards, { data: s.preventiveData, file: s.preventiveFile, date: s.preventiveDate, busy: s.preventiveBusy, loading: s.preventiveLoading, filters: s.preventiveFilters, onFile: (file) => this.setState({ preventiveFile: file }), onDate: (value) => this.setState({ preventiveDate: value }), onUpload: this.handlePreventiveUpload, onFilter: this.changePreventiveFilter, onRefresh: () => this.refreshPreventive(), onReview: (row) => {
      const page = row.maintenance_kind === "genset" ? "preventive-genset" : "preventive-site";
      this.setState({ preventiveFilters: { ...this.state.preventiveFilters, siteId: row.site_id, search: "", nop: "" } }, () => this.openPage(page, true));
    } }), s.activePage === "preventive-punchlist" && /* @__PURE__ */ React.createElement(PunchlistWorkspace, { key: s.navigationRevision }), s.activePage === "preventive-genset" && /* @__PURE__ */ React.createElement(runtimeComponent("PMGensetWorkspace"), { key: s.navigationRevision, RoutinePage: PreventiveRoutinePage, SummaryCard: PreventiveSummaryCard, data: s.preventiveData, loading: s.preventiveLoading, filters: s.preventiveFilters, onFilter: this.changePreventiveFilter, kind: "genset" }), s.activePage === "preventive-site" && /* @__PURE__ */ React.createElement(PreventiveRoutinePage, { key: s.navigationRevision, data: s.preventiveData, loading: s.preventiveLoading, filters: s.preventiveFilters, onFilter: this.changePreventiveFilter, kind: "site" })), s.showPrompt && /* @__PURE__ */ React.createElement(PromptModal, { draft: s.promptDraft, setDraft: (value) => this.setState({ promptDraft: value }), onClose: () => this.setState({ showPrompt: false }), onSave: this.savePrompt }));
  }
}
ReactDOM.render(/* @__PURE__ */ React.createElement(App, null), document.getElementById("root"));
