/* app.js — cangkang aplikasi: boot (satu panggilan), menu berbasis hak akses, router hash, data master ber-cache, jam, ganti sandi awal. */
const PAGES = {};
const S = { boot: null, me: null, hak: {}, jenjang: '', ctx: {} };
const App = (() => {
  const MENU = [
    { id: 'beranda', t: 'Beranda', i: 'home' },
    { id: 'ppdb', t: 'PPDB', i: 'inbox', mod: 'ppdb', badge: 'ppdb' },
    { id: 'murid', t: 'Data Murid', i: 'users', mod: 'murid', sub: [{ id: 'murid', t: 'Murid' }, { id: 'kelas', t: 'Kelas, Guru & Mapel', mod: 'murid', aksi: 'K' }, { id: 'impor', t: 'Impor Data', mod: 'impor' }] },
    { id: 'kartu', t: 'Kartu Siswa', i: 'card', mod: 'kartu' },
    { id: 'dokumen', t: 'Dokumen', i: 'file', mod: 'dokumen', sub: [{ id: 'dokumen', t: 'Daftar Dokumen' }, { id: 'template', t: 'Template & Pejabat', aksi: 'K' }, { id: 'persetujuan', t: 'Persetujuan', badge: 'persetujuan' }] },
    { id: 'absensi', t: 'Absensi QR & Rekap', i: 'qr', mod: 'absensi' },
    { id: 'jadwal', t: 'Jadwal', i: 'cal', mod: 'jadwal' },
    { id: 'elearning', t: 'E-Learning', i: 'book', mod: 'materi', jen: 'elearning' },
    { id: 'ujian', t: 'Ujian & Kuis', i: 'clip', mod: 'ujian', jen: 'elearning' },
    { id: 'nilai', t: 'Penilaian & Rapor', i: 'star', mod: 'nilai' },
    { id: 'berita', t: 'Berita & Galeri', i: 'msg', mod: 'konten' },
    { id: 'notif', t: 'Notifikasi', i: 'bell', mod: 'notifikasi', sub: [{ id: 'notif', t: 'Antrean & Saklar' }, { id: 'crm', t: 'Kontak (CRM) & Blast', mod: 'crm' }] },
    { id: 'laporan', t: 'Laporan', i: 'chart', mod: 'laporan' },
    { id: 'pengaturan', t: 'Pengaturan', i: 'sliders', mod: 'pengguna', sub: [{ id: 'pengguna', t: 'Pengguna & Hak Akses' }, { id: 'jenjang', t: 'Pengaturan Jenjang', mod: 'jenjang' }, { id: 'kunci', t: 'Kunci Layanan', mod: 'rahasia' }, { id: 'dummy', t: 'Data Uji Coba', mod: 'dummy' }, { id: 'log', t: 'Log Audit', mod: 'audit' }] }
  ];
  const boleh = (mod, aksi) => { if (!mod) return true; const h = S.hak[mod]; return !!h && (h.includes('K') || h.includes(aksi || 'L')); };
  const jenjangAktif = j => (S.boot.jenjang || []).some(x => x[j] === true) ;
  function menuTampil() {
    const peran = S.me.roles, murid = peran.includes('murid') || peran.includes('wali'), elOn = (S.boot.jenjang || []).some(x => x.elearning);
    return MENU.map(m => {
      if (m.jen === 'elearning' && !elOn && !(S.hak.materi || '').includes('K')) return null;
      if (m.jen === 'elearning' && peran.includes('wali') && !peran.includes('guru') && !peran.includes('murid') && !peran.includes('admintu') && !peran.includes('superadmin')) return null;
      if (m.mod && !boleh(m.mod)) return null;
      if (m.id === 'absensi' && !boleh('absensi')) return null;
      const sub = m.sub ? m.sub.filter(s => (!s.mod || boleh(s.mod, s.aksi)) && (!s.aksi || boleh(s.mod || m.mod, s.aksi))) : null;
      if (m.sub && !sub.length) return null; return Object.assign({}, m, { sub });
    }).filter(Boolean);
  }
  function rute() { const h = (location.hash || '#/beranda').replace(/^#\/?/, '').split('?'), id = h[0] || 'beranda', q = Object.fromEntries(new URLSearchParams(h[1] || '')); return { id, q }; }
  function pasangMenu() {
    const m = menuTampil(), aktif = rute().id, L = S.boot.lencana || {};
    const wali = S.me.nama || '';
    $('#side').innerHTML = `<div class="brand"><div class="lg">${ic('grad', 22)}</div><div><b>Yayasan Al-Muhtarom</b><small>${S.me.roles.some(r => ['superadmin', 'admintu'].includes(r)) ? 'Panel Administrasi' : 'Portal Akademik'}</small></div></div>
    <nav class="nav" style="flex:1">${m.map(x => { const induk = x.sub && x.sub.some(s => s.id === aktif) || x.id === aktif, bd = x.badge && L[x.badge] ? `<span class="cnt">${L[x.badge]}</span>` : ''; return `<a href="#/${x.sub ? x.sub[0].id : x.id}" data-p="${x.id}" class="${induk && !x.sub ? 'on' : ''}">${ic(x.i)}<span>${esc(x.t)}</span>${bd}</a>${x.sub && induk ? `<div class="sub">${x.sub.map(s => `<a href="#/${s.id}" data-p="${s.id}" class="${s.id === aktif ? 'on' : ''}">${esc(s.t)}${s.badge && L[s.badge] ? `<span class="cnt">${L[s.badge]}</span>` : ''}</a>`).join('')}</div>` : ''}`; }).join('')}</nav>
    <div class="card tint small" style="padding:10px 12px;margin-top:12px"><div class="row sb"><span>Tahun Ajaran</span><span class="badge b-ok">Aktif</span></div><b>${esc(S.boot.pengaturan.TAHUN_AJARAN_AKTIF)} ${esc(S.boot.pengaturan.SEMESTER_AKTIF)}</b></div>`;
    const bn = ['beranda', 'absensi', 'jadwal', 'nilai', 'elearning'].filter(id => m.some(x => x.id === id)).slice(0, 5);
    $('#bn').innerHTML = bn.map(id => { const x = m.find(y => y.id === id); return `<a href="#/${x.sub ? x.sub[0].id : x.id}" class="${aktif === id ? 'on' : ''}">${ic(x.i)}<span>${esc(x.t.split(' ')[0])}</span></a>`; }).join('') + `<a href="#" id="bnmenu">${ic('menu')}<span>Menu</span></a>`;
    $('#bnmenu').onclick = e => { e.preventDefault(); $('#side').classList.toggle('buka'); };
  }
  function pasangTop() {
    const staf = S.me.roles.some(r => ['superadmin', 'admintu'].includes(r)), jj = S.boot.jenjang || [];
    $('#top').innerHTML = `<button class="btn btn-out btn-ic menu-btn" id="mb" aria-label="Menu">${ic('menu')}</button>
    ${staf ? `<div class="cari">${ic('search')}<input class="in" id="cari" placeholder="Cari murid, NIS, nama wali…" aria-label="Cari murid"></div>
    <select class="in" id="gj" style="width:auto;font-size:14px" aria-label="Filter jenjang"><option value="">Semua Jenjang (PAUD, RA, MI)</option>${jj.map(j => `<option value="${j.jenjang}">${esc(j.nama || j.jenjang)}</option>`).join('')}</select>` : '<div class="grow"></div>'}
    <div class="grow"></div><div class="row small muted no-print" style="gap:6px">${ic('clock')}<span id="jam"></span></div>
    <div style="position:relative"><button class="row" id="um" style="background:none;border:0;cursor:pointer;font:inherit;gap:10px"><span class="avatar">${esc(inisial(S.me.nama))}</span><span class="small" style="text-align:left"><b style="display:block;line-height:1.1">${esc(S.me.nama)}</b><span class="muted">${esc(namaPeran())}</span></span>${ic('down')}</button><div id="umm" class="card" hidden style="position:absolute;right:0;top:46px;width:230px;padding:8px;z-index:60"><a class="btn btn-out" style="width:100%;margin-bottom:6px;justify-content:flex-start" id="pgt">${ic('bell')} Pengingat jadwal</a>${['MURID', 'WALI'].includes(S.me.jenis) ? `<a class="btn btn-out" style="width:100%;margin-bottom:6px;justify-content:flex-start" id="gs">${ic('key')} Ganti kata sandi</a>` : ''}<a class="btn btn-out" style="width:100%;margin-bottom:6px;justify-content:flex-start" id="ks">${ic('lock')} Keluarkan semua perangkat</a><a class="btn btn-bahaya" style="width:100%;justify-content:flex-start" id="kl">${ic('out')} Keluar</a></div></div>`;
    $('#mb').onclick = () => $('#side').classList.toggle('buka');
    $('#um').onclick = () => { $('#umm').hidden = !$('#umm').hidden; };
    document.addEventListener('click', e => { if (!e.target.closest('#um') && !e.target.closest('#umm')) { const u = $('#umm'); if (u) u.hidden = true; } });
    $('#kl').onclick = () => API.keluar();
    $('#ks').onclick = async () => { if (await UI.konfirmasi('Semua perangkat (termasuk ini) akan dikeluarkan.')) { await API.panggil('auth.keluarSemua'); API.keluar(); } };
    $('#pgt').onclick = pengingat;
    if ($('#gs')) $('#gs').onclick = gantiSandi;
    if ($('#gj')) { $('#gj').value = S.jenjang; $('#gj').onchange = e => { S.jenjang = e.target.value; render(); }; }
    if ($('#cari')) $('#cari').onkeydown = e => { if (e.key === 'Enter') { location.hash = '#/murid?q=' + encodeURIComponent(e.target.value); } };
    const tick = () => { const d = new Date(), p = n => String(n).padStart(2, '0'), h = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], b = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']; const e = $('#jam'); if (e) e.textContent = `${p(d.getHours())}:${p(d.getMinutes())} WIB • ${h[d.getDay()]}, ${d.getDate()} ${b[d.getMonth()]} ${d.getFullYear()}`; }; tick(); clearInterval(App._j); App._j = setInterval(tick, 20000);
  }
  const namaPeran = () => { const r = S.me.roles; return r.includes('superadmin') ? 'Super Admin' : r.includes('admintu') ? 'Admin TU' : r.includes('walikelas') ? 'Wali Kelas' : r.includes('guru') ? 'Guru' : r.includes('murid') ? 'Murid' : r.includes('wali') ? 'Wali Murid' : ''; };
  let bersih = null, nomorRender = 0;
  async function render() {
    const { id, q } = rute(); S.ctx = { q, jenjang: S.jenjang };
    const p = PAGES[id] || PAGES.beranda, main = $('#main'), n = ++nomorRender;
    if (bersih) { try { bersih(); } catch (e) { } bersih = null; }
    pasangMenu(); $('#side').classList.remove('buka'); document.title = (p.judul || 'Panel') + ' — Al-Muhtarom';
    if (p.mod && !boleh(p.mod, p.aksi)) { main.innerHTML = `<div class="card">${UI.kosongTeks('Anda tidak berhak membuka halaman ini.', 'lock')}</div>`; return; }
    main.innerHTML = `<div class="hdr"><div><div class="sk" style="width:260px;height:32px"></div></div></div>${UI.skel(4, 90)}`;
    try { const r = await p.render(main, S.ctx, () => n === nomorRender); if (typeof r === 'function') bersih = r; } catch (e) { console.error(e); main.innerHTML = `<div class="card">${UI.alert('er', 'Halaman gagal dimuat: ' + esc(e.message))}</div>`; }
    window.scrollTo(0, 0);
  }
  function gantiSandi(paksa) {
    const awal = paksa === true;
    const m = UI.modal({ judul: awal ? 'Ganti Kata Sandi Awal' : 'Ganti Kata Sandi', ukuran: 'sm', tutupLuar: !awal, isi: `${awal ? UI.alert('er', 'Anda wajib mengganti kata sandi awal sebelum melanjutkan ke sistem.') + '<div style="height:12px"></div>' : ''}<div class="col">${UI.fld('Kata sandi lama', 'lama', { tipe: 'password', ac: 'current-password' })}${UI.fld('Kata sandi baru', 'baru', { tipe: 'password', ac: 'new-password', hint: 'Minimal 8 karakter, huruf besar & kecil, dan angka.' })}${UI.fld('Ulangi kata sandi baru', 'ulang', { tipe: 'password', ac: 'new-password' })}</div>`, tombol: [...(awal ? [] : [{ teks: 'Batal' }]), { teks: 'Ganti Kata Sandi', kelas: 'btn-pri', tetap: true, aksi: async () => { const f = UI.baca(m.body); if (f.baru !== f.ulang) { UI.toast('Konfirmasi kata sandi tidak sama.', 'bad'); return false; } const r = await API.panggil('auth.gantiSandi', { lama: f.lama, baru: f.baru }); if (!UI.hasil(r)) return false; m.tutup(); } }] });
    if (awal) $('[data-x]', m.el).style.display = 'none';
  }
  function pengingat() {
    API.panggil('pengingat.get').then(r => { if (!r.ok) return UI.toast(r.message, 'bad'); const m = UI.modal({ judul: 'Pengingat jadwal mengajar', ukuran: 'sm', isi: `<p class="muted small" style="margin-bottom:12px">Pesan WhatsApp berisi jadwal mengajar Anda dikirim tiap pagi sekitar pukul ${esc(r.data.jam)}.00 WIB bila saklar WhatsApp sekolah aktif.</p><label class="row" style="gap:10px;cursor:pointer"><span class="sw"><input type="checkbox" id="pgc" ${r.data.aktif ? 'checked' : ''}><span></span></span><b>Kirim pengingat kepada saya</b></label>`, tombol: [{ teks: 'Tutup' }, { teks: 'Simpan', kelas: 'btn-pri', aksi: async () => UI.hasil(await API.panggil('pengingat.simpan', { aktif: $('#pgc', m.el).checked })) }] }); });
  }
  const Master = {
    kelas: cb => API.baca('kelas.list', {}, r => r.ok && cb(r.data), { ttl: 120000 }),
    mapel: cb => API.baca('mapel.list', {}, r => r.ok && cb(r.data), { ttl: 120000 }),
    guru: cb => API.baca('guru.list', {}, r => r.ok && cb(r.data), { ttl: 120000 }),
    async semua() { const [k, m, g] = await API.batch([{ action: 'kelas.list' }, { action: 'mapel.list' }, { action: 'guru.list' }]); return { kelas: k.ok ? k.data : [], mapel: m.ok ? m.data : [], guru: g.ok ? g.data : [] }; }
  };
  return {
    MENU, boleh, Master, render, gantiSandi, namaPeran,
    cepat(fn) { return fn; },
    async mulai() {
      const ses = API.sesi(); if (!ses || !ses.token) { location.replace('masuk.html'); return; }
      const cache = (() => { try { return JSON.parse(sessionStorage.getItem('alm_boot') || 'null'); } catch (e) { return null; } })();
      const terap = b => { S.boot = b; S.me = b.me; S.hak = b.hak; pasangTop(); pasangMenu(); };
      if (cache) { terap(cache); render(); }
      const r = await API.panggil('boot', {}, { baca: true });
      if (!r.ok) { if (!cache) { $('#main').innerHTML = `<div class="card">${UI.alert('er', esc(r.message))}<p style="margin-top:12px"><a class="btn btn-pri" href="masuk.html" onclick="API.setSesi(null)">Kembali ke halaman masuk</a></p></div>`; } return; }
      sessionStorage.setItem('alm_boot', JSON.stringify(r.data)); const baru = !cache; terap(r.data); if (baru) render(); else pasangMenu();
      if (r.data.wajibGanti) gantiSandi(true);
      window.addEventListener('hashchange', render);
      if (!location.hash) location.hash = '#/beranda';
      // pra-muat halaman saat kursor di atas menu
      document.addEventListener('mouseover', e => { const a = e.target.closest('.nav a[data-p]'); if (a && PAGES[a.dataset.p] && PAGES[a.dataset.p].prefetch && !a._pf) { a._pf = 1; try { PAGES[a.dataset.p].prefetch(); } catch (x) { } } });
      window.addEventListener('online', () => { if (PAGES.absensi && PAGES.absensi.sinkron) PAGES.absensi.sinkron(); });
    }
  };
})();
/* util halaman */
function kepala(eyebrow, judul, sub, aksi) { return `<div class="hdr"><div>${eyebrow ? `<div class="eyebrow">${esc(eyebrow)}</div>` : ''}<h2>${esc(judul)}</h2>${sub ? `<p class="muted" style="margin-top:4px">${sub}</p>` : ''}</div><div class="row">${aksi || ''}</div></div>`; }
function pilihJenjang(j) { return S.jenjang ? j === S.jenjang : true; }
