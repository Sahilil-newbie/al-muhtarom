/* Absensi QR: umpan balik instan (optimistis dari cache lokal) + suara; antrean offline otomatis sinkron; input manual; rekap. */
const Absen = {
  peta() { try { return JSON.parse(localStorage.getItem('alm_tok') || '{}'); } catch (e) { return {}; } },
  simpanPeta(p) { try { localStorage.setItem('alm_tok', JSON.stringify(p)); } catch (e) { } },
  sudah() { try { const o = JSON.parse(localStorage.getItem('alm_sudah') || '{}'); return o.t === hariIni() ? o.k : {}; } catch (e) { return {}; } },
  tandai(tok, st) { const k = Absen.sudah(); k[tok] = st; localStorage.setItem('alm_sudah', JSON.stringify({ t: hariIni(), k })); },
  async muatPeta(kelasList) { const peta = Absen.peta(); for (let i = 0; i < kelasList.length; i += 8) { const rs = await API.batch(kelasList.slice(i, i + 8).map(k => ({ action: 'absensi.daftarKelas', data: { kelas: k } }))); rs.forEach(r => { if (r.ok) r.data.murid.forEach(m => { peta[m.token] = { id: m.id, nama: m.nama, p: m.panggilan, e: m.ejaan, k: r.data.kelas }; if (m.status) Absen.tandai(m.token, m.status); }); }); } Absen.simpanPeta(peta); return Object.keys(peta).length; },
  suara(teks) { try { if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(teks); u.lang = 'id-ID'; u.rate = 1; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { } },
  async sinkron() {
    const q = API.antreanAbsen.ambil(); if (!q.length || !navigator.onLine) return 0;
    const kirim = q.slice(0, 100), r = await API.panggil('absensi.sinkronAntrean', { items: kirim.map(x => ({ token: x.token, jam: x.jam })) }, { tanpaPaksaKeluar: true });
    if (r.ok) { API.antreanAbsen.simpan(API.antreanAbsen.ambil().slice(kirim.length)); return kirim.length; } return 0;
  }
};
PAGES.absensi = {
  judul: 'Absensi QR & Rekap', mod: 'absensi', sinkron: Absen.sinkron,
  render(main, ctx, masihAktif) {
    const bisaInput = App.boleh('absensi', 'U') && !S.me.roles.every(r => ['murid', 'wali'].includes(r));
    let tab = bisaInput ? 'pindai' : 'rekap', kelasList = [], stream = null, loopId = null, timer = null, ssuara = true;
    const bersih = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; cancelAnimationFrame(loopId); clearInterval(timer); };
    const gambar = () => {
      bersih(); if (!masihAktif()) return;
      main.innerHTML = kepala('Kehadiran', 'Absensi QR & Rekap', bisaInput ? 'Pindai kartu siswa. Respons instan, tetap berjalan saat sinyal lemah — data tersinkron otomatis.' : 'Rekap kehadiran.') + `<div class="tabs">${(bisaInput ? [['pindai', 'Pindai QR'], ['manual', 'Daftar Hadir Kelas']] : []).concat([['rekap', 'Rekap Bulanan']]).map(([k, t]) => `<button class="${tab === k ? 'on' : ''}" data-t="${k}">${t}</button>`).join('')}</div><div id="ab"></div>`;
      $$('[data-t]', main).forEach(b => b.onclick = () => { tab = b.dataset.t; gambar(); });
      ({ pindai, manual, rekap })[tab]($('#ab', main));
    };
    function pindai(el) {
      const q = API.antreanAbsen.ambil().length;
      el.innerHTML = `<div class="grid g12"><div class="card"><div class="row sb" style="margin-bottom:10px"><div class="row"><span class="badge ${navigator.onLine ? 'b-ok' : 'b-wr'}" id="on">${navigator.onLine ? 'Online' : 'Offline — antre lokal'}</span><span class="badge b-nt" id="aq">Antrean: ${q}</span></div><label class="row small" style="gap:6px"><input type="checkbox" id="sv" ${ssuara ? 'checked' : ''}> Suara</label></div>
        <div class="pindai" id="pv"><video id="vid" playsinline muted></video></div><div class="row" style="margin-top:10px"><button class="btn btn-pri" id="kam">${ic('cam')} Nyalakan Kamera</button><div class="grow"><input class="in" id="kb" placeholder="Atau arahkan alat pemindai USB/RFID ke sini lalu tekan Enter" autocomplete="off"></div></div><div class="hint" id="ps" style="margin-top:6px"></div></div>
        <div class="card"><h3>Hasil terakhir</h3><div id="hs" class="tc" style="padding:24px 0"><div class="muted">${ic('qr', 40)}<p>Menunggu pindaian…</p></div></div><div id="rw" class="small muted"></div></div></div>`;
      const tok = Absen.peta(); const n = Object.keys(tok).length;
      $('#ps', el).textContent = n ? `${n} kartu siswa tersimpan untuk pemindaian cepat.` : 'Memuat daftar kartu…';
      const kelasDiakses = kelasList.length ? kelasList.map(k => k.kode) : []; if (!n || navigator.onLine) Absen.muatPeta(kelasDiakses).then(c => { const p = $('#ps', el); if (p) p.textContent = `${c} kartu siswa siap dipindai.`; });
      let terakhir = '', tAkhir = 0;
      const proses = async raw => {
        raw = String(raw || '').trim(); if (!raw || (raw === terakhir && Date.now() - tAkhir < 2500)) return; terakhir = raw; tAkhir = Date.now();
        const peta = Absen.peta(), m = peta[raw], hs = $('#hs', el); if (!hs) return;
        if (m) {
          const sudah = Absen.sudah()[raw];
          if (sudah === 'Hadir' || sudah === 'Terlambat') { hs.innerHTML = `<div class="hasil-absen" style="color:var(--wr-tx)">${esc(m.p || m.nama)}</div><p class="muted">Sudah tercatat hari ini (${sudah}).</p>`; return; }
          const now = new Date(), jam = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
          Absen.tandai(raw, 'Hadir'); const qq = API.antreanAbsen.ambil(); qq.push({ token: raw, jam }); API.antreanAbsen.simpan(qq);
          hs.innerHTML = `<div class="avatar" style="width:72px;height:72px;margin:0 auto 10px;font-size:26px">${esc(inisial(m.nama))}</div><div class="hasil-absen" style="color:var(--ok-tx)">${esc(m.nama)}</div><p class="muted">Kelas ${esc(kodeKls(m.k))} • ${jam} • <b>Hadir</b></p>`;
          if ($('#sv', el) && $('#sv', el).checked) Absen.suara((S.boot.pengaturan.SUARA_NAMA_LENGKAP === 'YA' ? m.nama : (m.e || m.p || m.nama.split(' ')[0])) + ', hadir'); $('#aq', el).textContent = 'Antrean: ' + qq.length;
          const rw = $('#rw', el); rw.innerHTML = `<div>${esc(m.p || m.nama)} — ${jam}</div>` + rw.innerHTML.split('</div>').slice(0, 5).join('</div>') + (rw.innerHTML ? '' : '');
          const n2 = await Absen.sinkron(); const a = $('#aq', el); if (a) a.textContent = 'Antrean: ' + API.antreanAbsen.ambil().length; return;
        }
        const r = await API.panggil('absensi.pindai', { token: raw }); if (!r.ok) { hs.innerHTML = `<div style="color:var(--er-tx)">${esc(r.message)}</div>`; return; }
        const d = r.data; hs.innerHTML = d.kode === 'OK' ? `<div class="hasil-absen" style="color:var(--ok-tx)">${esc(d.nama)}</div><p class="muted">Kelas ${esc(kodeKls(d.kelas))} • <b>${esc(d.status)}</b></p>` : d.kode === 'GANDA' ? `<div class="hasil-absen" style="color:var(--wr-tx)">${esc(d.nama)}</div><p class="muted">Sudah tercatat (${esc(d.status)}).</p>` : `<div class="hasil-absen" style="color:var(--er-tx)">Kartu tidak dikenal</div><p class="muted">${d.kode === 'BUKAN_KELAS' ? 'Murid bukan dari kelas yang Anda ampu.' : 'Kode tidak terdaftar.'}</p>`;
        if (d.kode === 'OK' && $('#sv', el).checked) Absen.suara((d.ejaan || d.panggilan || d.nama) + ', ' + d.status.toLowerCase());
      };
      $('#kb', el).onkeydown = e => { if (e.key === 'Enter') { proses(e.target.value); e.target.value = ''; } };
      $('#sv', el).onchange = e => ssuara = e.target.checked;
      $('#kam', el).onclick = async () => {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); const v = $('#vid', el); v.srcObject = stream; await v.play(); $('#kam', el).disabled = true;
          let det = null; if ('BarcodeDetector' in window) { try { det = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { } }
          if (!det) await UI.memuatSkrip('https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js');
          const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
          const tick = async () => { if (!stream) return; if (v.readyState >= 2) { try { if (det) { const c = await det.detect(v); if (c.length) proses(c[0].rawValue); } else { cv.width = v.videoWidth; cv.height = v.videoHeight; cx.drawImage(v, 0, 0); const im = cx.getImageData(0, 0, cv.width, cv.height), c = jsQR(im.data, im.width, im.height); if (c) proses(c.data); } } catch (e) { } } loopId = requestAnimationFrame(() => setTimeout(tick, 120)); }; tick();
        } catch (e) { UI.toast('Kamera tidak dapat dibuka: ' + e.message + '. Gunakan alat pemindai USB atau input manual.', 'bad'); }
      };
      timer = setInterval(async () => { const a = $('#aq', el); if (!a) return; await Absen.sinkron(); a.textContent = 'Antrean: ' + API.antreanAbsen.ambil().length; const o = $('#on', el); if (o) { o.textContent = navigator.onLine ? 'Online' : 'Offline — antre lokal'; o.className = 'badge ' + (navigator.onLine ? 'b-ok' : 'b-wr'); } }, 4000);
    }
    function manual(el) {
      el.innerHTML = `<div class="card" style="margin-bottom:12px"><div class="row">${UI.fld('Kelas', 'k', { tipe: 'select', opsi: kelasList.map(k => [k.kode, k.nama]), kosong: 'Pilih kelas…', kelas: 'grow' })}${UI.fld('Tanggal', 't', { tipe: 'date', val: hariIni(), max: hariIni() })}</div></div><div id="dh"></div>`;
      const muat = async () => { const f = UI.baca(el); if (!f.k) { $('#dh', el).innerHTML = ''; return; } $('#dh', el).innerHTML = UI.skel(5, 36); const r = await API.panggil('absensi.daftarKelas', { kelas: f.k, tanggal: f.t }, { baca: true }); if (!r.ok) { $('#dh', el).innerHTML = UI.alert('er', esc(r.message)); return; } const rows = r.data.murid, ST = ['Hadir', 'Terlambat', 'Sakit', 'Izin', 'Alpa'];
        $('#dh', el).innerHTML = `<div class="row sb" style="margin-bottom:10px"><span class="muted small">${rows.length} murid</span><div class="row"><button class="btn btn-out btn-sm" id="sh">Semua Hadir</button><button class="btn btn-pri btn-sm" id="sv2">Simpan</button></div></div>` + UI.tabel([{ h: 'Nama', f: m => `<b>${esc(m.nama)}</b><div class="cap muted">${esc(m.nis)}</div>` }, ...ST.map(s => ({ h: s, cls: 'tc', f: m => `<input type="radio" name="s_${m.id}" value="${s}" ${m.status === s ? 'checked' : ''}>` }))], rows);
        $('#sh', el).onclick = () => $$('input[value=Hadir]', el).forEach(i => i.checked = true);
        $('#sv2', el).onclick = async () => { const items = rows.map(m => { const c = $(`input[name=s_${m.id}]:checked`, el); return c ? { muridId: m.id, status: c.value } : null; }).filter(Boolean); if (!items.length) return UI.toast('Belum ada status yang dipilih.', 'bad'); UI.hasil(await API.panggil('absensi.ubahManual', { tanggal: f.t, kelas: f.k, items })); }; };
      $$('select,input', el).forEach(i => i.onchange = muat);
    }
    function rekap(el) {
      const murid = !bisaInput; el.innerHTML = `<div class="card" style="margin-bottom:12px"><div class="row">${murid ? '' : UI.fld('Kelas', 'k', { tipe: 'select', opsi: kelasList.map(k => [k.kode, k.nama]), kosong: 'Semua kelas', kelas: 'grow' })}${UI.fld('Bulan', 'b', { tipe: 'month', val: hariIni().slice(0, 7) })}<button class="btn btn-out" id="xl" style="align-self:flex-end">${ic('dl')} Excel</button></div></div><div id="rk">${UI.skel(5, 36)}</div>`;
      let cur = null; const muat = () => { const f = UI.baca(el); API.baca('absensi.rekap', { kelas: f.k, bulan: f.b }, r => { const t = $('#rk', el); if (!t) return; if (!r.ok) { t.innerHTML = UI.alert('er', esc(r.message)); return; } cur = r.data; t.innerHTML = `<p class="muted small" style="margin-bottom:8px">Hari efektif tercatat: <b>${cur.hariEfektif}</b></p>` + UI.tabel([{ h: 'Nama', f: x => `<b>${esc(x.nama)}</b><div class="cap muted">${esc(x.nis)} • ${esc(kodeKls(x.kelas))}</div>` }, { h: 'Hadir', cls: 'tc', f: x => x.Hadir }, { h: 'Terlambat', cls: 'tc', f: x => x.Terlambat }, { h: 'Sakit', cls: 'tc', f: x => x.Sakit }, { h: 'Izin', cls: 'tc', f: x => x.Izin }, { h: 'Alpa', cls: 'tc', f: x => x.Alpa }, { h: '% Hadir', cls: 'tc', f: x => `<b style="color:${x.persen >= 90 ? 'var(--ok-tx)' : x.persen >= 75 ? 'var(--wr-tx)' : 'var(--er-tx)'}">${x.persen}%</b>` }], cur.baris, { kosong: 'Belum ada data absensi bulan ini.' }); }, { ttl: 20000 }); };
      $$('select,input[type=month]', el).forEach(i => i.onchange = muat); $('#xl', el).onclick = () => { if (!cur) return; UI.unduh('rekap-absensi-' + cur.bulan + '.xls', UI.xls('Rekap Absensi ' + cur.bulan, ['Nama', 'NIS', 'Kelas', 'Hadir', 'Terlambat', 'Sakit', 'Izin', 'Alpa', '% Hadir'], cur.baris.map(x => [x.nama, x.nis, x.kelas, x.Hadir, x.Terlambat, x.Sakit, x.Izin, x.Alpa, x.persen])), 'application/vnd.ms-excel'); }; muat();
    }
    App.Master.kelas(k => { const mine = (S.boot.info.kelasDiajar || []); kelasList = S.me.roles.some(r => ['superadmin', 'admintu'].includes(r)) ? k.filter(x => pilihJenjang(x.jenjang)) : k.filter(x => mine.includes(x.kode)); if (!stream) { const e = $('#ab', main); if (!e || (e.dataset.ok && tab !== 'manual')) return; e.dataset.ok = 1; gambar(); } });
    gambar(); return bersih;
  }
};
