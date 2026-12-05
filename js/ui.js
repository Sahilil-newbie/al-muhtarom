/* ui.js — helper tampilan: ikon Lucide-style (1.75px/20px), toast, modal, drawer, form, tabel, grafik SVG, cetak/unduh. Tanpa emoji. */
const ICON = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  chart: '<path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  qr: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3z"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  clip: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="M20 6L9 17l-5-5"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>',
  down: '<path d="M6 9l6 6 6-6"/>', right: '<path d="M9 18l6-6-6-6"/>', left: '<path d="M15 18l-6-6 6-6"/>', up: '<path d="M18 15l-6-6-6 6"/>',
  warn: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
  ul: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/>',
  trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  menu: '<path d="M3 12h18M3 6h18M3 18h18"/>', clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>', msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  grad: '<path d="M22 10L12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>', zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
  sync: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', key: '<circle cx="8" cy="15" r="4"/><path d="M10.85 12.15L19 4M18 5l3 3M15 8l3 3"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>', list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
  print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M14 10h4M14 14h4M5 16c.5-1.5 1.7-2 3-2s2.5.5 3 2"/>',
  video: '<path d="M23 7l-7 5 7 5z"/><rect x="1" y="5" width="15" height="14" rx="2"/>', link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  trend: '<path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>', info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  vol: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  cam: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
};
const ic = (n, s) => `<svg class="ic" ${s ? `style="width:${s}px;height:${s}px"` : ''} viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ''}</svg>`;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const BADGE = { Diterima: 'ok', Aktif: 'ok', Hadir: 'ok', Selesai: 'ok', Terkirim: 'ok', SAH: 'ok', TERBIT: 'ok', Menunggu: 'wr', Antri: 'wr', 'Verifikasi': 'wr', MENUNGGU_TTD: 'wr', Terlambat: 'wr', Izin: 'in', Sakit: 'wr', Masuk: 'in', Ditolak: 'er', Alpa: 'er', Gagal: 'er', DITARIK: 'er', 'Perlu Perbaikan': 'er', 'Daftar Tunggu': 'nt', DRAF: 'nt', Batal: 'nt', Nonaktif: 'nt', Berjalan: 'wr', Belum: 'nt', 'Menunggu Koreksi': 'wr' };
const badge = (t, k) => `<span class="badge b-${k || BADGE[t] || 'nt'}">${esc(t)}</span>`;
const fmtTgl = s => { const m = String(s || '').match(/(\d{4})-(\d{2})-(\d{2})/); if (!m) return s || ''; const b = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']; return +m[3] + ' ' + b[+m[2] - 1] + ' ' + m[1]; };
const fmtTglPanjang = s => { const m = String(s || '').match(/(\d{4})-(\d{2})-(\d{2})/); if (!m) return s || ''; const b = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']; return +m[3] + ' ' + b[+m[2] - 1] + ' ' + m[1]; };
const hariIni = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
const debounce = (f, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };
const inisial = n => String(n || '?').split(/\s+/).slice(0, 2).map(x => x[0]).join('').toUpperCase();

const UI = {
  toast(msg, tipe) {
    let w = $('#toasts'); if (!w) { w = document.createElement('div'); w.id = 'toasts'; w.setAttribute('role', 'status'); w.setAttribute('aria-live', 'polite'); document.body.appendChild(w); }
    const t = document.createElement('div'); t.className = 'toast ' + (tipe || ''); t.innerHTML = `${ic(tipe === 'bad' ? 'warn' : 'check')}<span>${esc(msg)}</span>`; w.appendChild(t);
    setTimeout(() => t.remove(), tipe === 'bad' ? 6500 : 3500);
  },
  hasil(r, ok) { UI.toast(r && r.ok ? (r.message || ok || 'Tersimpan.') : ((r && r.message) || 'Gagal.'), r && r.ok ? 'ok' : 'bad'); return !!(r && r.ok); },
  modal({ judul, isi, tombol, ukuran, tutupLuar }) {
    const ov = document.createElement('div'); ov.className = 'ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = `<div class="md ${ukuran || ''}"><div class="md-h"><h3>${esc(judul || '')}</h3><button class="btn btn-out btn-ic" data-x aria-label="Tutup">${ic('x')}</button></div><div class="md-b">${isi || ''}</div>${tombol && tombol.length ? '<div class="md-f"></div>' : ''}</div>`;
    document.body.appendChild(ov); const m = { el: ov, body: $('.md-b', ov), tutup() { ov.remove(); document.removeEventListener('keydown', esk); } };
    const esk = e => { if (e.key === 'Escape') m.tutup(); }; document.addEventListener('keydown', esk);
    $('[data-x]', ov).onclick = m.tutup; if (tutupLuar !== false) ov.addEventListener('mousedown', e => { if (e.target === ov) m.tutup(); });
    (tombol || []).forEach(b => { const x = document.createElement('button'); x.className = 'btn ' + (b.kelas || 'btn-out'); x.innerHTML = b.teks; x.onclick = async () => { x.disabled = true; try { const r = b.aksi ? await b.aksi(m) : undefined; if (r !== false && !b.tetap) m.tutup(); } finally { x.disabled = false; } }; $('.md-f', ov).appendChild(x); });
    const f = $('input,select,textarea', ov); if (f && !b_mobile()) f.focus(); return m;
  },
  konfirmasi(pesan, o) { o = o || {}; return new Promise(res => { let selesai = false; const m = UI.modal({ judul: o.judul || 'Konfirmasi', ukuran: 'sm', isi: `<p>${pesan}</p>`, tombol: [{ teks: 'Batal', aksi: () => { res(false); } }, { teks: o.ok || 'Ya, lanjutkan', kelas: o.bahaya ? 'btn-cta' : 'btn-pri', aksi: () => { selesai = true; res(true); } }] }); m.el.addEventListener('click', () => { }); }); },
  drawer(judul, isi) {
    const ov = document.createElement('div'); ov.className = 'ov'; ov.style.alignItems = 'stretch'; ov.style.justifyContent = 'flex-end'; ov.style.padding = '0';
    ov.innerHTML = `<div class="dr" style="position:relative"><div class="md-h"><h3>${esc(judul)}</h3><button class="btn btn-out btn-ic" data-x aria-label="Tutup">${ic('x')}</button></div><div class="md-b" style="flex:1"></div></div>`;
    document.body.appendChild(ov); const d = { el: ov, body: $('.md-b', ov), tutup() { ov.remove(); } }; $('[data-x]', ov).onclick = d.tutup; ov.addEventListener('mousedown', e => { if (e.target === ov) d.tutup(); }); if (isi) d.body.innerHTML = isi; return d;
  },
  fld(label, name, o) {
    o = o || {}; const v = o.val == null ? '' : o.val, id = 'f_' + name, req = o.wajib ? ' *' : '';
    let c;
    if (o.tipe === 'select') c = `<select class="in" id="${id}" name="${name}">${UI.opsi(o.opsi || [], v, o.kosong)}</select>`;
    else if (o.tipe === 'textarea') c = `<textarea class="in" id="${id}" name="${name}" placeholder="${esc(o.ph || '')}" ${o.rows ? `rows="${o.rows}"` : ''}>${esc(v)}</textarea>`;
    else if (o.tipe === 'check') return `<label class="row ${o.kelas || ''}" style="gap:8px;cursor:pointer"><input type="checkbox" name="${name}" ${v ? 'checked' : ''}> <span>${label}</span></label>`;
    else c = `<input class="in" id="${id}" name="${name}" type="${o.tipe || 'text'}" value="${esc(v)}" placeholder="${esc(o.ph || '')}" ${o.maks ? `maxlength="${o.maks}"` : ''} ${o.min != null ? `min="${o.min}"` : ''} ${o.max != null ? `max="${o.max}"` : ''} ${o.inputmode ? `inputmode="${o.inputmode}"` : ''} autocomplete="${o.ac || 'off'}">`;
    return `<div class="${o.full ? 'full ' : ''}${o.kelas || ''}"><label class="f" for="${id}">${esc(label)}${req}</label>${c}${o.hint ? `<div class="hint">${esc(o.hint)}</div>` : ''}</div>`;
  },
  opsi(list, val, kosong) { return (kosong !== undefined ? `<option value="">${esc(kosong)}</option>` : '') + list.map(x => { const [v, t] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(v)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(t)}</option>`; }).join(''); },
  baca(root) { const o = {}; $$('[name]', root).forEach(e => { o[e.name] = e.type === 'checkbox' ? e.checked : e.type === 'radio' ? (e.checked ? e.value : o[e.name]) : e.value; }); return o; },
  tabel(kol, baris, o) {
    o = o || {}; if (!baris.length) return `<div class="tw"><div class="kosong">${ic('inbox', 32)}<p style="margin-top:8px">${esc(o.kosong || 'Belum ada data.')}</p></div></div>`;
    return `<div class="tw"><table class="t"><thead><tr>${kol.map(k => `<th class="${k.cls || ''}">${k.h}</th>`).join('')}</tr></thead><tbody>${baris.map((r, i) => `<tr ${o.klik ? `class="klik" data-i="${i}"` : ''}>${kol.map(k => `<td class="${k.cls || ''}">${k.f(r, i)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  },
  skel(n, tinggi) { return Array.from({ length: n || 3 }, () => `<div class="sk" style="height:${tinggi || 18}px;margin:10px 0"></div>`).join(''); },
  kosongTeks(t, ikon) { return `<div class="kosong">${ic(ikon || 'inbox', 36)}<p style="margin-top:8px">${esc(t)}</p></div>`; },
  alert(tipe, isi, ikon) { return `<div class="alert al-${tipe}">${ic(ikon || (tipe === 'ok' ? 'check' : tipe === 'in' ? 'info' : 'warn'))}<div>${isi}</div></div>`; },
  unduh(nama, isi, mime) { const b = new Blob([isi], { type: mime || 'text/plain' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nama; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); },
  unduhB64(nama, mime, b64) { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([u], { type: mime })); a.download = nama; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); },
  csv(kolom, baris) { const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; return '\ufeff' + [kolom, ...baris].map(r => r.map(q).join(',')).join('\r\n'); },
  xls(judul, kolom, baris) { return `<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><h3>${esc(judul)}</h3><table border="1"><tr>${kolom.map(k => `<th style="background:#064E1B;color:#fff">${esc(k)}</th>`).join('')}</tr>${baris.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></body></html>`; },
  cetak(html, judul) {
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(f);
    const d = f.contentDocument; d.open(); d.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(judul || 'Cetak')}</title><link rel="stylesheet" href="${new URL('css/style.css', location.href).href}"><style>body{background:#fff;padding:12px}@page{size:A4;margin:12mm}</style></head><body>${html}</body></html>`); d.close();
    f.onload = () => { setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 1500); }, 350); };
  },
  /* grafik SVG ringan */
  bar(data, o) { o = o || {}; const mx = o.max || Math.max(1, ...data.map(d => d.v)); return `<div style="display:flex;align-items:flex-end;gap:10px;height:${o.h || 170}px;padding-top:18px">${data.map(d => `<div style="flex:1;text-align:center;min-width:0"><div class="cap" style="margin-bottom:4px">${d.t != null ? d.t : d.v}</div><div style="height:${Math.max(3, d.v / mx * ((o.h || 170) - 50))}px;background:${d.w || 'var(--pri)'};border-radius:6px 6px 0 0"></div><div class="cap muted" style="margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(d.l)}</div></div>`).join('')}</div>`; },
  line(pts, o) {
    o = o || {}; if (pts.length < 2) return UI.kosongTeks('Belum cukup data tren.', 'trend'); const W = 520, H = o.h || 150, mn = Math.min(...pts.map(p => p.v)) - 2, mx = Math.max(...pts.map(p => p.v)) + 2, X = i => 8 + i / (pts.length - 1) * (W - 16), Y = v => H - 8 - (v - mn) / (mx - mn || 1) * (H - 20);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p.v).toFixed(1)).join(' ');
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:${H}px" role="img" aria-label="Grafik tren"><defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0B7A2B" stop-opacity=".25"/><stop offset="1" stop-color="#0B7A2B" stop-opacity="0"/></linearGradient></defs><path d="${d} L${X(pts.length - 1)} ${H} L${X(0)} ${H}Z" fill="url(#lg)"/><path d="${d}" fill="none" stroke="#0B7A2B" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${X(pts.length - 1)}" cy="${Y(pts[pts.length - 1].v)}" r="4" fill="#0B7A2B"/></svg>`;
  },
  donut(seg, tengah, sub) {
    const tot = seg.reduce((a, s) => a + s.v, 0) || 1; let acc = 0; const R = 42, C = 2 * Math.PI * R;
    return `<svg viewBox="0 0 120 120" style="width:130px;height:130px;flex:none" role="img" aria-label="Diagram distribusi"><circle cx="60" cy="60" r="${R}" fill="none" stroke="#eef2f0" stroke-width="16"/>${seg.map(s => { const l = s.v / tot * C, o = `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${s.w}" stroke-width="16" stroke-dasharray="${l} ${C - l}" stroke-dashoffset="${-acc}" transform="rotate(-90 60 60)"/>`; acc += l; return o; }).join('')}<text x="60" y="58" text-anchor="middle" font-size="20" font-weight="700" fill="#111827">${tengah}</text><text x="60" y="74" text-anchor="middle" font-size="8" fill="#6B7280">${esc(sub || '')}</text></svg>`;
  },
  memuatSkrip(src) { return new Promise((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Gagal memuat pustaka.')); document.head.appendChild(s); }); },
  async qrSvg(teks, px) { await UI.memuatSkrip('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'); const q = qrcode(0, 'M'); q.addData(teks); q.make(); return q.createSvgTag(4, 1).replace(/ width="\d+"/, ' width="100%"').replace(/ height="\d+"/, ' height="100%"'); },
  ganti(el, html) { el.innerHTML = html; }
};
function b_mobile() { return window.matchMedia('(max-width:900px)').matches; }
