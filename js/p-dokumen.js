/* Persuratan lembaga (Doc Engine): daftar dokumen, buat dari template (form otomatis), persetujuan pejabat (Google + PIN), terbit PDF ber-QR. */
const STATUS_DOK = { DRAF: 'Draf', MENUNGGU_TTD: 'Menunggu TTD', TERBIT: 'Terbit', DITARIK: 'Ditarik' };
function dokBtn(d) {
  const b = [];
  if (d.status === 'DRAF') b.push(`<button class="btn btn-soft btn-sm" data-a="ajukan" data-id="${d.id}">Ajukan TTD</button>`);
  if (d.status === 'MENUNGGU_TTD') { d.ttd.filter(s => s.status === 'MENUNGGU').forEach(s => b.push(`<button class="btn btn-pri btn-sm" data-a="setuju" data-id="${d.id}" data-s="${s.slot}">Setujui slot ${s.slot}</button>`)); if (d.ttd.every(s => s.status !== 'MENUNGGU')) b.push(`<button class="btn btn-cta btn-sm" data-a="terbit" data-id="${d.id}">Terbitkan</button>`); }
  if (d.status === 'TERBIT') { b.push(`<button class="btn btn-out btn-sm" data-a="pdf" data-id="${d.id}">${ic('dl', 16)} PDF</button><button class="btn btn-out btn-sm" data-a="docx" data-id="${d.id}">Word</button>`); }
  if (d.status === 'TERBIT' || d.status === 'DRAF' || d.status === 'MENUNGGU_TTD') b.push(`<button class="btn btn-bahaya btn-sm" data-a="tarik" data-id="${d.id}">${d.status === 'TERBIT' ? 'Tarik' : 'Batalkan'}</button>`);
  return b.join(' ');
}
function aksiDokumen(root, daftar, muat) {
  root.onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const d = daftar().find(x => x.id === b.dataset.id), a = b.dataset.a; if (!d) return;
    if (a === 'ajukan') {
      const pj = await API.panggil('de.pejabat', {}, { baca: true }), aktif = (pj.data || []).filter(p => p.aktif); if (!aktif.length) return UI.toast('Belum ada pejabat. Tambahkan di Dokumen ▸ Template & Pejabat.', 'bad');
      const m = UI.modal({ judul: 'Pilih penandatangan', ukuran: 'sm', isi: '<div class="col">' + d.ttd.map(s => UI.fld('Slot ' + s.slot + ' — ' + s.jabatan, 's' + s.slot, { tipe: 'select', opsi: aktif.map(p => [p.id, p.nama + ' — ' + p.jabatan]) })).join('') + '</div>', tombol: [{ teks: 'Batal' }, { teks: 'Ajukan', kelas: 'btn-pri', aksi: async () => { const f = UI.baca(m.body), map = {}; d.ttd.forEach(s => map[s.slot] = f['s' + s.slot]); if (!UI.hasil(await API.panggil('de.ajukan', { id: d.id, pejabat: map }))) return false; muat(); } }] });
    }
    if (a === 'setuju') {
      const slot = +b.dataset.s, sa = S.me.roles.includes('superadmin');
      const m = UI.modal({ judul: 'Persetujuan dokumen', ukuran: 'sm', isi: `<p class="muted small" style="margin-bottom:10px">Dokumen: <b>${esc(d.perihal)}</b> (slot ${slot}). Masuk dengan akun Google pejabat, lalu masukkan PIN 6 digit.</p><div class="col">${UI.fld('PIN 6 digit', 'pin', { tipe: 'password', inputmode: 'numeric', maks: 6 })}${sa ? `<label class="row small" style="gap:8px"><input type="checkbox" id="bp"> Bypass sebagai Super Admin (wajib alasan, tercatat)</label><div id="al" hidden>${UI.fld('Alasan bypass', 'alasan', {})}</div>` : ''}</div>`, tombol: [{ teks: 'Batal' }, { teks: 'Setujui', kelas: 'btn-pri', tetap: true, aksi: async () => { const f = UI.baca(m.body), bp = $('#bp', m.body) && $('#bp', m.body).checked; const r = await API.panggil('de.setujui', { id: d.id, slot, pin: f.pin, bypass: bp, alasan: f.alasan }); if (!UI.hasil(r)) return false; m.tutup(); muat(); } }] });
      const bp = $('#bp', m.body); if (bp) bp.onchange = () => { $('#al', m.body).hidden = !bp.checked; };
    }
    if (a === 'terbit') { b.disabled = true; const r = await API.panggil('de.terbitkan', { id: d.id }); b.disabled = false; if (UI.hasil(r)) muat(); }
    if (a === 'pdf' || a === 'docx') { b.disabled = true; const r = await API.panggil('de.unduh', { id: d.id, format: a }); b.disabled = false; if (r.ok) UI.unduhB64(r.data.nama, r.data.mime, r.data.b64); else UI.hasil(r); }
    if (a === 'tarik') { const m = UI.modal({ judul: d.status === 'TERBIT' ? 'Tarik dokumen' : 'Batalkan pengajuan', ukuran: 'sm', isi: UI.fld('Alasan', 'alasan', { tipe: 'textarea', rows: 2 }) + (d.status === 'TERBIT' ? '<p class="small muted" style="margin-top:8px">Verifikasi publik akan menampilkan “Dokumen Ditarik”.</p>' : ''), tombol: [{ teks: 'Batal' }, { teks: 'Lanjutkan', kelas: 'btn-cta', aksi: async () => { if (!UI.hasil(await API.panggil('de.tarik', { id: d.id, alasan: UI.baca(m.body).alasan }))) return false; muat(); } }] }); }
  };
}
PAGES.dokumen = {
  judul: 'Daftar Dokumen', mod: 'dokumen',
  render(main, ctx, masihAktif) {
    let daftar = [], filter = '';
    const gambar = () => { if (!masihAktif()) return; const a = daftar.filter(d => !filter || d.status === filter);
      main.innerHTML = kepala('Persuratan Lembaga', 'Daftar Dokumen', 'Surat resmi ber-nomor, ber-QR, dan dapat diverifikasi publik.', App.boleh('dokumen', 'K') ? `<button class="btn btn-pri" id="bd">${ic('plus')} Buat Dokumen Baru</button>` : '') +
        `<div class="tabs">${[['', 'Semua'], ['DRAF', 'Draf'], ['MENUNGGU_TTD', 'Menunggu TTD'], ['TERBIT', 'Terbit'], ['DITARIK', 'Ditarik']].map(([k, t]) => `<button class="${filter === k ? 'on' : ''}" data-f="${k}">${t}</button>`).join('')}</div>` +
        UI.tabel([{ h: 'Nomor', f: d => d.nomor ? `<b>${esc(d.nomor)}</b>` : '<span class="muted">— (dibuat saat terbit)</span>' }, { h: 'Jenis & Perihal', f: d => `<b>${esc(d.template)}</b><div class="cap muted">${esc(d.perihal)}</div>` }, { h: 'Jenjang', f: d => badge(d.jenjang, 'nt') }, { h: 'Status', f: d => badge(STATUS_DOK[d.status] || d.status, d.status === 'TERBIT' ? 'ok' : d.status === 'DITARIK' ? 'er' : d.status === 'MENUNGGU_TTD' ? 'wr' : 'nt') }, { h: 'Tanggal', f: d => fmtTgl(d.terbit || d.dibuat) }, { h: 'Kode verifikasi', f: d => d.kode ? `<code>${esc(d.kode)}</code>` : '-' }, { h: 'Tindakan', f: d => `<div class="row" style="gap:6px">${dokBtn(d)}</div>` }], a, { kosong: 'Belum ada dokumen.' });
      $$('[data-f]', main).forEach(b => b.onclick = () => { filter = b.dataset.f; gambar(); }); const bd = $('#bd', main); if (bd) bd.onclick = buat; aksiDokumen(main, () => daftar, muat); };
    async function buat() {
      const tr = await API.panggil('de.templates', {}, { baca: true }); if (!tr.ok) return UI.hasil(tr); const tpl = tr.data.filter(t => t.aktif);
      const m = UI.modal({ judul: 'Buat Dokumen Baru', ukuran: 'lg', isi: `<div class="fg">${UI.fld('Template', 'tpl', { tipe: 'select', opsi: tpl.map(t => [t.id, t.nama]) })}${UI.fld('Jenjang (kop surat & penomoran)', 'jenjang', { tipe: 'select', opsi: ['MI', 'RA', 'PAUD'], val: S.jenjang || 'MI' })}</div><div id="bf" style="margin-top:14px"></div>`, tombol: [{ teks: 'Batal' }, { teks: 'Simpan Draf', kelas: 'btn-pri', tetap: true, aksi: async () => { const f = UI.baca(m.body), data = {}; Object.keys(f).filter(k => k.startsWith('d_')).forEach(k => data[k.slice(2)] = f[k]); const r = await API.panggil('de.buat', { templateId: f.tpl, jenjang: f.jenjang, data }); if (!UI.hasil(r)) return false; m.tutup(); muat(); } }] });
      const isiForm = async () => { const id = $('[name=tpl]', m.body).value, t = tpl.find(x => x.id === id); if (!t) return; const bf = $('#bf', m.body), punyaMurid = t.bidang.some(b => b.kunci === 'NAMA_MURID');
        bf.innerHTML = (punyaMurid ? `<div class="card tint" style="padding:12px;margin-bottom:12px"><label class="f">Isi otomatis dari data murid</label><select class="in" id="pm"><option value="">Pilih murid…</option></select></div>` : '') + `<div class="fg">${t.bidang.map(b => UI.fld(b.label, 'd_' + b.kunci, { tipe: b.tipe === 'teks' ? 'textarea' : b.tipe === 'tanggal' ? 'date' : b.tipe === 'angka' ? 'number' : 'text', full: b.tipe === 'teks', rows: 4 })).join('')}</div>`;
        if (punyaMurid) { API.baca('murid.list', { limit: 200, jenjang: S.jenjang }, r => { const s = $('#pm', bf); if (!s || !r.ok) return; s.innerHTML = '<option value="">Pilih murid…</option>' + r.data.baris.map(x => `<option value="${x.id}">${esc(x.nama)} — ${esc(kodeKls(x.kelas))}</option>`).join(''); s.onchange = () => { const x = r.data.baris.find(y => y.id === s.value); if (!x) return; const set = (k, v) => { const e = $(`[name=d_${k}]`, bf); if (e) e.value = v || ''; }; set('NAMA_MURID', x.nama); set('NIS', x.nis); set('KELAS', kodeKls(x.kelas)); set('TTL', (x.tempatLahir ? x.tempatLahir + ', ' : '') + fmtTglPanjang(x.tanggalLahir)); set('TAHUN_AJARAN', x.tahunAjaran); $('[name=jenjang]', m.body).value = x.jenjang; }; }); } };
      $('[name=tpl]', m.body).onchange = isiForm; isiForm();
    }
    const muat = () => API.baca('de.list', {}, r => { if (r.ok) { daftar = r.data; gambar(); } }, { ttl: 15000 });
    main.innerHTML = UI.skel(5, 50); return muat();
  }
};
PAGES.persetujuan = {
  judul: 'Persetujuan', mod: 'dokumen',
  render(main, ctx, masihAktif) {
    let daftar = [];
    const gambar = () => { if (!masihAktif()) return; const a = daftar.filter(d => d.status === 'MENUNGGU_TTD'); main.innerHTML = kepala('Persuratan Lembaga', 'Persetujuan Dokumen', 'Dokumen yang menunggu tanda tangan pejabat.') + (a.length ? a.map(d => `<div class="card" style="margin-bottom:12px"><div class="row sb"><div><h3 style="font-size:18px">${esc(d.template)}</h3><div class="muted small">${esc(d.perihal)} • ${esc(d.jenjang)} • diajukan ${fmtTgl(d.dibuat)}</div><div class="chips" style="margin-top:8px">${d.ttd.map(s => `<span class="badge ${s.status === 'MENUNGGU' ? 'b-wr' : 'b-ok'}">${esc(s.jabatan)}: ${s.status === 'MENUNGGU' ? 'menunggu' : 'disetujui'}</span>`).join('')}</div></div><div class="row">${dokBtn(d)}</div></div></div>`).join('') : `<div class="card">${UI.kosongTeks('Tidak ada dokumen yang menunggu persetujuan.', 'check')}</div>`); aksiDokumen(main, () => daftar, muat); };
    const muat = () => API.baca('de.list', { status: 'MENUNGGU_TTD' }, r => { if (r.ok) { daftar = r.data; gambar(); } }, { ttl: 10000 });
    main.innerHTML = UI.skel(3, 90); return muat();
  }
};
PAGES.template = {
  judul: 'Template & Pejabat', mod: 'dokumen', aksi: 'K',
  render(main, ctx, masihAktif) {
    let T = [], P = [];
    const gambar = () => { if (!masihAktif()) return; main.innerHTML = kepala('Persuratan Lembaga', 'Template & Pejabat', 'Template adalah Google Docs ber-placeholder <code>{{NAMA_MURID}}</code>. Sunting di Google Docs lalu pindai ulang untuk memperbarui form.', `<button class="btn btn-pri" id="tp">${ic('plus')} Tambah Pejabat</button>`) +
      `<h3 style="margin-bottom:10px">Template</h3>` + UI.tabel([{ h: 'Template', f: t => `<b>${esc(t.nama)}</b><div class="cap muted"><code>${esc(t.kode)}</code> • versi ${t.versi}</div>` }, { h: 'Bidang terdeteksi', f: t => t.bidang.length + ' bidang • ' + t.slot.length + ' slot TTD' }, { h: 'Tindakan', f: t => `<a class="btn btn-out btn-sm" target="_blank" rel="noopener" href="${esc(t.url)}">${ic('edit', 16)} Sunting di Docs</a> <button class="btn btn-soft btn-sm" data-p="${t.id}">${ic('sync', 16)} Pindai ulang</button>` }], T, { kosong: 'Template belum dibuat (jalankan setup).' }) +
      `<h3 style="margin:24px 0 10px">Pejabat Penandatangan</h3>` + UI.tabel([{ h: 'Nama', f: p => `<b>${esc(p.nama)}${p.gelar ? ', ' + esc(p.gelar) : ''}</b><div class="cap muted">NIP ${esc(p.nip || '-')}</div>` }, { h: 'Jabatan', f: p => esc(p.jabatan) }, { h: 'Email Google', f: p => esc(p.email || '-') }, { h: 'PIN', f: p => p.adaPin ? badge('Terpasang', 'ok') : badge('Belum', 'er') }, { h: 'Status', f: p => badge(p.aktif ? 'Aktif' : 'Nonaktif') }, { h: '', f: p => `<button class="btn btn-out btn-sm" data-e="${p.id}">${ic('edit', 16)}</button>` }], P, { kosong: 'Belum ada pejabat.' });
      $$('[data-p]', main).forEach(b => b.onclick = async () => { b.disabled = true; const r = await API.panggil('de.pindai', { id: b.dataset.p }); b.disabled = false; if (UI.hasil(r)) muat(); });
      const form = id => { const p = P.find(x => x.id === id) || {}; const m = UI.modal({ judul: 'Pejabat penandatangan', isi: `<div class="fg">${UI.fld('Nama', 'nama', { val: p.nama, wajib: 1 })}${UI.fld('Gelar', 'gelar', { val: p.gelar })}${UI.fld('NIP', 'nip', { val: p.nip })}${UI.fld('Jabatan', 'jabatan', { val: p.jabatan, wajib: 1 })}${UI.fld('Email Google', 'email', { val: p.email, tipe: 'email', hint: 'Akun yang dipakai pejabat untuk menyetujui' })}${UI.fld(p.id ? 'PIN baru (kosongkan bila tetap)' : 'PIN 6 digit', 'pin', { tipe: 'password', inputmode: 'numeric', maks: 6 })}${UI.fld('Aktif', 'aktif', { tipe: 'check', val: p.aktif !== false })}</div>`, tombol: [{ teks: 'Batal' }, { teks: 'Simpan', kelas: 'btn-pri', tetap: true, aksi: async () => { if (!UI.hasil(await API.panggil('de.simpanPejabat', Object.assign({ id: p.id }, UI.baca(m.body))))) return false; m.tutup(); muat(); } }] }); };
      $$('[data-e]', main).forEach(b => b.onclick = () => form(b.dataset.e)); $('#tp', main).onclick = () => form(); };
    const muat = async () => { const [t, p] = await API.batch([{ action: 'de.templates' }, { action: 'de.pejabat' }]); T = t.ok ? t.data : []; P = p.ok ? p.data : []; gambar(); };
    main.innerHTML = UI.skel(4, 60); return muat();
  }
};
