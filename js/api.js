/* api.js — klien REST (fetch text/plain, tanpa preflight). Cache baca "tampil dulu, segarkan kemudian" + antrean offline absensi. */
const API = (() => {
  const URL_ = () => (window.APP_CONFIG || {}).API_URL, TTL = () => (window.APP_CONFIG || {}).TTL_BACA || 45000;
  const mem = new Map(), terbang = new Map();
  const getSesi = () => { try { return JSON.parse(localStorage.getItem('alm_sesi') || 'null'); } catch (e) { return null; } };
  const setSesi = s => { if (s) localStorage.setItem('alm_sesi', JSON.stringify(s)); else localStorage.removeItem('alm_sesi'); };
  const token = () => (getSesi() || {}).token || '';
  const gagal = (m, kode) => ({ ok: false, success: false, message: m, data: { kode: kode || 'JARINGAN' } });
  function keluarPaksa() { setSesi(null); sessionStorage.clear(); mem.clear(); if (!/masuk\.html/.test(location.pathname)) location.href = 'masuk.html?sesi=habis'; }
  async function kirim(action, data, opsi) {
    if (!/^https?:/.test(URL_() || '')) return gagal('Alamat API belum diisi. Edit js/config.js lalu isi API_URL dengan URL Apps Script /exec.', 'KONFIG');
    try {
      const r = await fetch(URL_(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, data: data || {}, token: token() }), redirect: 'follow' });
      const j = await r.json();
      if (j && j.data && j.data.kode === 'SESI_HABIS' && !(opsi && opsi.tanpaPaksaKeluar)) keluarPaksa();
      return j;
    } catch (e) { return gagal(navigator.onLine ? 'Server tidak merespons. Coba lagi sebentar.' : 'Anda sedang offline.'); }
  }
  const kunci = (a, d) => a + '|' + JSON.stringify(d || {});
  function dariSS(k) { try { const v = sessionStorage.getItem('c:' + k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function keSS(k, v) { try { sessionStorage.setItem('c:' + k, JSON.stringify(v)); } catch (e) { try { sessionStorage.clear(); } catch (_) { } } }
  const hapusCache = () => { mem.clear(); Object.keys(sessionStorage).filter(k => k.startsWith('c:')).forEach(k => sessionStorage.removeItem(k)); };
  return {
    sesi: getSesi, setSesi, token, keluar() { try { kirim('auth.keluar', {}, { tanpaPaksaKeluar: true }); } catch (e) { } keluarPaksa(); },
    /** Panggilan biasa (tulis atau baca segar). Tulis otomatis membersihkan cache baca. */
    async panggil(action, data, o) { const r = await kirim(action, data, o); if (r && r.ok && !(o && o.baca)) hapusCache(); return r; },
    /** Baca dengan cache: onData dipanggil segera dari cache (jika ada) lalu dengan data segar. */
    baca(action, data, onData, o) {
      const k = kunci(action, data), t = (o && o.ttl) || TTL(), c = mem.get(k) || dariSS(k), now = Date.now();
      if (c && now - c.t < t) { onData(c.r, true); if (now - c.t < 6000) return Promise.resolve(c.r); }
      else if (c) onData(c.r, true);
      if (terbang.has(k)) return terbang.get(k).then(r => { onData(r, false); return r; });
      const p = kirim(action, data, { baca: true }).then(r => { terbang.delete(k); if (r && r.ok) { const rec = { t: Date.now(), r }; mem.set(k, rec); keSS(k, rec); } onData(r, false); return r; });
      terbang.set(k, p); return p;
    },
    async batch(calls) { const r = await kirim('batch', { calls }); return r.ok ? r.data : calls.map(() => r); },
    async get(action, params, onData) {
      const k = 'G' + kunci(action, params), c = mem.get(k) || dariSS(k);
      if (c && onData) onData(c.r, true);
      try {
        const qs = new URLSearchParams(Object.assign({ action }, params || {})).toString();
        const r = await (await fetch(URL_() + '?' + qs)).json();
        if (r && r.ok) { const rec = { t: Date.now(), r }; mem.set(k, rec); keSS(k, rec); } if (onData) onData(r, false); return r;
      } catch (e) { const r = gagal('Tidak dapat terhubung ke server.'); if (onData && !c) onData(r, false); return r; }
    },
    bust: hapusCache,
    /* antrean offline absensi */
    antreanAbsen: { ambil: () => { try { return JSON.parse(localStorage.getItem('alm_absen_q') || '[]'); } catch (e) { return []; } }, simpan: a => localStorage.setItem('alm_absen_q', JSON.stringify(a)) }
  };
})();
