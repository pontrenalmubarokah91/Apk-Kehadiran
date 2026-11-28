/* ===== DATA & PENYIMPANAN (localStorage) ===== */
const $ = s => document.querySelector(s);
const KEY = 'absensiSantri_v1', ST = ['Hadir', 'Izin', 'Sakit', 'Alpa'];
const PONDOK_NAME = 'Pondok Pesantren Al-Mubarokah';
const PONDOK_ARABIC_NAME = 'معهد الإسلامية المباركة';
const PONDOK_LOGO = 'galeri/logo%20pondok.png';
const COL = { Hadir: '#0b6e4f', Izin: '#2f7fd1', Sakit: '#ef8a2b', Alpa: '#d64545' };
const today = () => new Date().toISOString().slice(0, 10);
const ym = d => d.toISOString().slice(0, 7);
let db = JSON.parse(localStorage.getItem(KEY) || 'null') || seed();
const save = () => localStorage.setItem(KEY, JSON.stringify(db));
let dbUpdated = false;
if (db.settings.nama === 'Pondok Pesantren Al-Hidayah') {
  db.settings.nama = PONDOK_NAME;
  db.settings.logo = PONDOK_LOGO;
  dbUpdated = true;
}
if (!db.settings.logo) { db.settings.logo = PONDOK_LOGO; dbUpdated = true; }
const waliAccount = db.users.find(u => u.role === 'wali' && u.u === 'wali');
if (waliAccount) {
  waliAccount.u = 'wali santri';
  if (sessionStorage.getItem('me') === 'wali') sessionStorage.setItem('me', 'wali santri');
  dbUpdated = true;
}
if (!db.users.some(u => u.role === 'admin')) {
  db.users.unshift({ u: 'admin', p: 'admin123', role: 'admin', nama: 'Administrator Pondok' });
  dbUpdated = true;
}
if (dbUpdated) save();
let me = null, page = 'dashboard', chart = null, scanner = null, tab = 's', lastScan = '';

function seed() { // data contoh
  const nama = ['Ahmad Fauzi', 'Muhammad Rizki', 'Abdullah Hakim', 'Yusuf Ramadhan', 'Ibrahim Malik', 'Zainal Abidin', 'Hasan Basri', 'Umar Faruq', 'Salman Alfarisi', 'Ali Mustofa', 'Bilal Hidayat', 'Khalid Anwar'];
  const asal = ['Bandung', 'Garut', 'Cirebon', 'Tasikmalaya', 'Jakarta', 'Bogor', 'Semarang', 'Medan', 'Makassar', 'Palembang', 'Banjarmasin', 'Surabaya'];
  const santri = nama.map((n, i) => ({ id: i + 1, nis: '2024' + String(i + 1).padStart(3, '0'), nama: n, kelas: ['7A', '7B', '8A'][i % 3], asal: asal[i], foto: '' }));
  const ustadz = ['Ust. Abdurrahman', 'Ust. Mahmud', 'Ust. Sulaiman', 'Ust. Idris'].map((n, i) => ({ id: i + 1, nama: n }));
  let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, absen = [];
  const pick = () => ['Izin', 'Sakit', 'Alpa'][Math.floor(r() * 3)];
  for (let d = 0; d < 120; d++) {
    const dt = new Date(); dt.setDate(dt.getDate() - d); if (dt.getDay() === 5) continue; // Jumat libur
    const tgl = dt.toISOString().slice(0, 10), k = d / 120;
    santri.forEach(x => { // id%3: 0 menurun, 1 meningkat, 2 stabil
      const p = x.id % 3 === 0 ? .6 + .3 * k : x.id % 3 === 1 ? .9 - .3 * k : .9;
      absen.push({ t: 's', id: x.id, tgl, st: r() < p ? 'Hadir' : pick(), jam: '07:00' });
    });
    ustadz.forEach(x => absen.push({ t: 'u', id: x.id, tgl, st: r() < .95 ? 'Hadir' : pick(), jam: '07:00' }));
  }
  return {
    settings: { nama: PONDOK_NAME, logo: PONDOK_LOGO },
    users: [{ u: 'admin', p: 'admin123', role: 'admin', nama: 'Administrator Pondok' }, { u: 'ustadz', p: 'ustadz123', role: 'ustadz', nama: 'Ustadz Pengasuh' }, { u: 'wali santri', p: 'wali123', role: 'wali', ref: 1, nama: 'Wali dari Ahmad Fauzi' }, { u: 'santri', p: 'santri123', role: 'santri', ref: 1, nama: 'Ahmad Fauzi' }],
    santri, ustadz, absen, notes: {}
  };
}
const admin = () => me.role === 'admin';
const mySantri = () => me.role === 'wali' ? db.santri.filter(x => x.id === me.ref) : db.santri;
const getA = (t, id, tgl) => db.absen.find(a => a.t === t && a.id === id && a.tgl === tgl);
function setA(t, id, tgl, st) {
  const jam = new Date().toTimeString().slice(0, 5), a = getA(t, id, tgl);
  a ? (a.st = st, a.jam = jam) : db.absen.push({ t, id, tgl, st, jam }); save();
}
function cnt(t, id, m1, m2) { // hitung status dalam rentang bulan
  const c = { Hadir: 0, Izin: 0, Sakit: 0, Alpa: 0 };
  db.absen.forEach(a => { if (a.t === t && a.id === id) { const m = a.tgl.slice(0, 7); if (m >= m1 && m <= m2) c[a.st]++; } });
  c.total = ST.reduce((n, k) => n + c[k], 0); c.pct = c.total ? Math.round(c.Hadir / c.total * 100) : 0; return c;
}
const months = (a, b) => { const o = []; let [y, m] = a.split('-').map(Number); while (`${y}-${String(m).padStart(2, '0')}` <= b) { o.push(`${y}-${String(m).padStart(2, '0')}`); if (++m > 12) { m = 1; y++; } } return o; };
const av = s => s.foto ? `<img class="av" src="${s.foto}">` : `<span class="av">${s.nama[0]}</span>`;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ===== UI UMUM ===== */
function toast(msg, cls = '') { const d = document.createElement('div'); d.className = cls; d.textContent = msg; $('#toast').append(d); setTimeout(() => d.remove(), 3000); }
function beep() { try { const c = new AudioContext(), o = c.createOscillator(); o.frequency.value = 880; o.connect(c.destination); o.start(); setTimeout(() => { o.stop(); c.close(); }, 180); } catch (e) { } }
function modal(html) { $('#mbox').innerHTML = html; $('#modal').hidden = false; }
const closeM = () => $('#modal').hidden = true;
function brandUI() {
  const L = db.settings.logo ? `<img src="${db.settings.logo}">` : '🕌';
  $('#loginLogo').innerHTML = L;
  document.querySelectorAll('#sideLogo').forEach(el => { el.innerHTML = L; });
  const loginName = $('#loginName'), name = db.settings.nama.trim(), prefix = 'Pondok Pesantren';
  loginName.textContent = '';
  if (name.startsWith(prefix)) {
    const firstLine = document.createElement('span');
    firstLine.className = 'login-name-line';
    firstLine.textContent = prefix;
    loginName.appendChild(firstLine);
    const secondLine = name.slice(prefix.length).trim();
    if (secondLine) {
      const line = document.createElement('span');
      line.className = 'login-name-line';
      line.textContent = secondLine;
      loginName.appendChild(line);
    }
  } else loginName.textContent = name;
  $('#sideName').textContent = db.settings.nama.trim().replace(/^Pondok Pesantren\s+/, 'Pondok Pesantren\n'); document.title = 'Absensi ' + db.settings.nama;
}
const MENU = [
  ['dashboard', '🏠', 'Dashboard', ['admin']],
  ['absensi', '📝', 'Data Kehadiran', ['admin']],
  ['rekap', '📊', 'Rekap Kehadiran', ['admin', 'ustadz', 'wali']],
  ['analisis', '📈', 'Analisis Perkembangan', ['admin']],
  ['santri', '👥', 'Data Santri', ['admin']],
  ['scan', '📷', 'Scan Barcode', ['admin', 'ustadz']],
  ['kartu', '🪪', 'Kartu ID Santri', ['admin']],
  ['profil', '⚙️', 'Profil & Pengaturan', ['admin']]
];

/* ===== LOGIN / LOGOUT ===== */
function chooseRole(role, button) {
  $('#lr').value = role;
  document.querySelectorAll('.role-option').forEach(option => {
    const selected = option === button;
    option.classList.toggle('selected', selected);
    option.setAttribute('aria-pressed', selected);
    option.classList.remove('role-pop');
  });
  void button.offsetWidth;
  button.classList.add('role-pop');
}
function togglePassword(button) {
  const input = $('#lp'), visible = input.type === 'password';
  input.type = visible ? 'text' : 'password';
  button.classList.toggle('is-visible', visible);
  button.setAttribute('aria-label', visible ? 'Sembunyikan password' : 'Tampilkan password');
  button.setAttribute('aria-pressed', visible);
}
function login(e) {
  e.preventDefault();
  const u = db.users.find(x => x.u === $('#lu').value.trim() && x.p === $('#lp').value && x.role === $('#lr').value);
  if (!u) return toast('Username, password, atau peran salah', 'err');
  sessionStorage.setItem('me', u.u); start(u);
}
function logout() { sessionStorage.removeItem('me'); stopScan(); location.reload(); }
function start(u) {
  me = u; $('#login').hidden = true; $('#app').hidden = false;
  const roleNames = { admin: 'Admin', ustadz: 'Ustadz', wali: 'Wali Santri' };
  const roleIcons = { admin: '🛡️', ustadz: '🎓', wali: '👪' };
  const accountIcons = {
    admin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 19 6v5c0 4.7-3 8-7 10-4-2-7-5.3-7-10V6l7-3Z"></path><path d="m9 12 2 2 4-4"></path></svg>',
    ustadz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 9 9-5 9 5-9 5-9-5Z"></path><path d="M7 11v5c3.2 2.3 6.8 2.3 10 0v-5"></path><path d="M21 9v6"></path></svg>',
    wali: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"></circle><path d="M3.5 20c.5-3.2 2.3-5 5.5-5s5 1.8 5.5 5"></path><path d="M16 5.5a3 3 0 0 1 0 5.8M17 15c2.1.5 3.3 2.1 3.5 5"></path></svg>'
  };
  $('#who').textContent = roleIcons[u.role] + ' ' + roleNames[u.role] + ' · ' + u.nama;
  $('#accountIcon').innerHTML = accountIcons[u.role];
  $('#accountRole').textContent = roleNames[u.role];
  $('#accountName').textContent = u.nama;
  const allowed = MENU.filter(m => m[3].includes(u.role));
  $('#nav').innerHTML = allowed.map(m => `<a data-p="${m[0]}" onclick="go('${m[0]}')">${m[1]} ${m[2]}</a>`).join('');
  go(allowed[0][0]);
}
function go(p) {
  const item = MENU.find(m => m[0] === p);
  if (!item || !item[3].includes(me.role)) return toast('Anda tidak memiliki akses ke menu ini', 'err');
  stopScan(); page = p; $('#side').classList.remove('open');
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.p === p));
  $('#title').textContent = item[2];
  $('#view').innerHTML = PAGES[p](); (AFTER[p] || (() => { }))();
}

/* ===== HALAMAN ===== */
const PAGES = {}, AFTER = {};

// -- Dashboard
PAGES.dashboard = () => {
  const ids = mySantri().map(x => x.id), t = today();
  const c = { Hadir: 0, Izin: 0, Sakit: 0, Alpa: 0 };
  db.absen.forEach(a => { if (a.t === 's' && a.tgl === t && ids.includes(a.id)) c[a.st]++; });
  const bg = ['#0b6e4f,#17a077', '#2f7fd1,#58a6f0', '#ef8a2b,#f7b267', '#d64545,#ee7c7c'];
  return `<div class="grid"><div class="stat" style="background:linear-gradient(135deg,#8a54c7,#b283e6)"><b>${ids.length}</b>Total santri</div>
  ${ST.map((s, i) => `<div class="stat" style="background:linear-gradient(135deg,${bg[i]})"><b>${c[s]}</b>${s} hari ini</div>`).join('')}</div>
  <div class="card"><h3>Kehadiran 7 hari terakhir (%)</h3><canvas id="ch" height="110"></canvas></div>`;
};
AFTER.dashboard = () => {
  const ids = mySantri().map(x => x.id), lab = [], val = [];
  for (let d = 6; d >= 0; d--) {
    const dt = new Date(); dt.setDate(dt.getDate() - d); const t = dt.toISOString().slice(0, 10);
    const r = db.absen.filter(a => a.t === 's' && a.tgl === t && ids.includes(a.id));
    if (r.length) { lab.push(t.slice(5)); val.push(Math.round(r.filter(a => a.st === 'Hadir').length / r.length * 100)); }
  }
  drawChart('ch', 'bar', lab, [{ label: '% hadir', data: val, backgroundColor: '#0b6e4f' }]);
};
function drawChart(id, type, labels, datasets) {
  if (chart) chart.destroy();
  chart = new Chart($('#' + id), { type, data: { labels, datasets }, options: { scales: { y: { min: 0, max: 100 } } } });
}

// -- Data Kehadiran (input manual)
PAGES.absensi = () => `<div class="card"><div class="bar noprint">
  <span class="seg"><button class="${tab === 's' ? 'on' : ''}" style="${tab === 's' ? 'background:var(--g)' : ''}" onclick="tab='s';go('absensi')">Santri</button><button class="${tab === 'u' ? 'on' : ''}" style="${tab === 'u' ? 'background:var(--g)' : ''}" onclick="tab='u';go('absensi')">Ustadz</button></span>
  <input type="date" id="ad" value="${today()}" onchange="drawAbs()"><input id="aq" placeholder="Cari nama..." oninput="drawAbs()">
  ${tab === 's' ? `<select id="ak" onchange="drawAbs()"><option value="">Semua kelas</option>${[...new Set(db.santri.map(x => x.kelas))].map(k => `<option>${k}</option>`).join('')}</select>` : ''}
  <button class="btn gold sm" onclick="allHadir()">Semua Hadir</button></div><div id="abs"></div></div>`;
AFTER.absensi = () => drawAbs();
function absRows() {
  const q = ($('#aq').value || '').toLowerCase(), k = $('#ak') ? $('#ak').value : '';
  return (tab === 's' ? db.santri : db.ustadz).filter(x => x.nama.toLowerCase().includes(q) && (!k || x.kelas === k));
}
function drawAbs() {
  const tgl = $('#ad').value;
  $('#abs').innerHTML = `<table><tr><th>Nama</th>${tab === 's' ? '<th>Kelas</th>' : ''}<th>Status</th><th>Jam</th></tr>${absRows().map(x => {
    const a = getA(tab, x.id, tgl);
    return `<tr><td>${esc(x.nama)}</td>${tab === 's' ? `<td>${x.kelas}</td>` : ''}<td><select style="width:auto" onchange="setA('${tab}',${x.id},'${tgl}',this.value);drawAbs()"><option value="">— belum —</option>${ST.map(s => `<option ${a && a.st === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td><td>${a ? a.jam : '-'}</td></tr>`;
  }).join('')}</table>`;
}
function allHadir() { absRows().forEach(x => setA(tab, x.id, $('#ad').value, 'Hadir')); drawAbs(); toast('Semua ditandai Hadir'); }

// -- Rekap
PAGES.rekap = () => `<div class="card"><div class="bar noprint">
  ${admin() ? `<select id="rt" onchange="drawRekap()"><option value="s">Santri</option><option value="u">Ustadz</option></select>` : ''}
  <input type="month" id="rm" value="${ym(new Date())}" onchange="drawRekap()">
  <button class="btn sm" onclick="print()">🖨 Cetak / PDF</button><button class="btn gold sm" onclick="csv()">⬇ Excel (CSV)</button></div><div id="rk"></div></div>`;
AFTER.rekap = () => drawRekap();
function rekapData() {
  const t = admin() ? $('#rt').value : 's', m = $('#rm').value;
  const list = t === 's' ? mySantri() : db.ustadz;
  return list.map(x => ({ x, t, c: cnt(t, x.id, m, m) }));
}
function drawRekap() {
  $('#rk').innerHTML = `<h3 style="margin-top:12px">Rekap ${$('#rm').value}</h3><table><tr><th>Nama</th><th>Kelas</th>${ST.map(s => `<th>${s}</th>`).join('')}<th>%</th></tr>${rekapData().map(({ x, c }) =>
    `<tr><td>${esc(x.nama)}</td><td>${x.kelas || '-'}</td>${ST.map(s => `<td>${c[s]}</td>`).join('')}<td><b>${c.pct}%</b></td></tr>`).join('')}</table>`;
}
function csv() {
  const rows = [['Nama', 'Kelas', ...ST, 'Persen'], ...rekapData().map(({ x, c }) => [x.nama, x.kelas || '', ...ST.map(s => c[s]), c.pct])];
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' }));
  a.download = 'rekap-' + $('#rm').value + '.csv'; a.click();
}

// -- Analisis perkembangan
PAGES.analisis = () => {
  const d = new Date(), e = ym(d); d.setMonth(d.getMonth() - 3);
  return `<div class="card"><div class="bar"><label>Dari <input type="month" id="m1" value="${ym(d)}" onchange="drawAn()"></label><label>Sampai <input type="month" id="m2" value="${e}" onchange="drawAn()"></label>
  <select id="ac" onchange="drawAn()"><option value="">Semua kelas</option>${[...new Set(mySantri().map(x => x.kelas))].map(k => `<option>${k}</option>`).join('')}</select></div>
  <canvas id="ca" height="110" style="margin-top:12px"></canvas></div><div class="card" id="an"></div><div class="card" id="bm"></div>`;
};
AFTER.analisis = () => drawAn();
function drawAn() {
  const m1 = $('#m1').value, m2 = $('#m2').value, k = $('#ac').value, ms = months(m1, m2);
  const list = mySantri().filter(x => !k || x.kelas === k);
  const rows = list.map(x => { const p = ms.map(m => cnt('s', x.id, m, m).pct), diff = p[p.length - 1] - p[0]; return { x, p, diff, last: p[p.length - 1] }; });
  const avg = ms.map((m, i) => Math.round(rows.reduce((n, r) => n + r.p[i], 0) / (rows.length || 1)));
  drawChart('ca', 'line', ms, [{ label: 'Rata-rata kehadiran (%)', data: avg, borderColor: '#c9a227', backgroundColor: '#c9a22733', fill: true, tension: .3 }]);
  const tr = d => d > 5 ? ['up', '▲ Meningkat'] : d < -5 ? ['down', '▼ Menurun'] : ['mid', '● Stabil'];
  $('#an').innerHTML = `<h3>Perkembangan per santri</h3><table><tr><th>Nama</th>${ms.map(m => `<th>${m}</th>`).join('')}<th>Tren</th></tr>${rows.map(r => { const [c, t] = tr(r.diff); return `<tr><td>${esc(r.x.nama)}</td>${r.p.map(v => `<td>${v}%</td>`).join('')}<td><span class="badge ${c}">${t}</span></td></tr>`; }).join('')}</table>`;
  const bm = rows.filter(r => r.last < 75);
  $('#bm').innerHTML = `<h3>Santri Perlu Dibimbing (&lt; 75%)</h3>` + (bm.length ? bm.map(r => `<div class="res" style="border-color:var(--red);background:#fdeeee;flex-wrap:wrap">${av(r.x)}<div style="flex:1;min-width:180px"><b>${esc(r.x.nama)}</b> · ${r.x.kelas} · <span class="badge down">${r.last}%</span>
    <textarea rows="2" ${admin() ? '' : 'readonly'} placeholder="Catatan pembinaan ustadz..." onchange="db.notes[${r.x.id}]=this.value;save();toast('Catatan disimpan')">${esc(db.notes[r.x.id] || '')}</textarea></div></div>`).join('') : '<p class="muted">Tidak ada santri di bawah 75% 🎉</p>');
}

// -- Data Santri (CRUD)
PAGES.santri = () => `<div class="card"><button class="btn" onclick="formSantri()">+ Tambah Santri</button><table style="margin-top:12px"><tr><th>Foto</th><th>NIS</th><th>Nama</th><th>Kelas</th><th>Asal</th><th></th></tr>${db.santri.map(x =>
  `<tr><td>${av(x)}</td><td>${x.nis}</td><td>${esc(x.nama)}</td><td>${x.kelas}</td><td>${esc(x.asal)}</td><td><button class="btn sm" onclick="formSantri(${x.id})">Ubah</button> <button class="btn red sm" onclick="delSantri(${x.id})">Hapus</button></td></tr>`).join('')}</table></div>`;
function formSantri(id) {
  const x = db.santri.find(s => s.id === id) || { nis: String(new Date().getFullYear()) + String(db.santri.length + 1).padStart(3, '0'), nama: '', kelas: '', asal: '', foto: '' };
  modal(`<h3>${id ? 'Ubah' : 'Tambah'} Santri</h3><label>NIS<input id="fn" value="${x.nis}"></label><label>Nama<input id="fm" value="${esc(x.nama)}"></label><label>Kelas<input id="fk" value="${x.kelas}"></label><label>Asal daerah<input id="fa" value="${esc(x.asal)}"></label>
  <label>Foto<input type="file" accept="image/*" onchange="readImg(this,d=>window._foto=d,150)"></label>
  <div class="bar"><button class="btn" onclick="saveSantri(${id || 0})">Simpan</button><button class="btn red" onclick="closeM()">Batal</button></div>`);
  window._foto = x.foto;
}
function saveSantri(id) {
  const o = { nis: $('#fn').value.trim(), nama: $('#fm').value.trim(), kelas: $('#fk').value.trim(), asal: $('#fa').value.trim(), foto: window._foto || '' };
  if (!o.nis || !o.nama) return toast('NIS dan nama wajib diisi', 'err');
  if (db.santri.some(s => s.nis === o.nis && s.id !== id)) return toast('NIS sudah dipakai', 'err');
  id ? Object.assign(db.santri.find(s => s.id === id), o) : db.santri.push({ id: Math.max(0, ...db.santri.map(s => s.id)) + 1, ...o });
  save(); closeM(); go('santri'); toast('Data santri disimpan');
}
function delSantri(id) { if (confirm('Hapus santri ini beserta data kehadirannya?')) { db.santri = db.santri.filter(s => s.id !== id); db.absen = db.absen.filter(a => !(a.t === 's' && a.id === id)); save(); go('santri'); } }
function readImg(inp, cb, max) { // perkecil gambar agar hemat penyimpanan
  const f = inp.files[0]; if (!f) return; const r = new FileReader();
  r.onload = () => { const i = new Image(); i.onload = () => { const k = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * k; c.height = i.height * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', .8)); }; i.src = r.result; };
  r.readAsDataURL(f);
}

// -- Scan barcode
PAGES.scan = () => `<div class="card"><h3>Scanner Barcode</h3><div class="bar noprint"><button class="btn" onclick="startScan()">▶ Aktifkan Kamera</button><button class="btn red" onclick="stopScan()">■ Stop</button></div>
  <div id="reader" style="margin-top:12px"></div><div id="res"></div>
  <h3 style="margin-top:16px">Input manual (cadangan)</h3><div class="bar"><input id="man" placeholder="Masukkan NIS" onkeydown="if(event.key=='Enter')doScan($('#man').value)"><button class="btn gold" onclick="doScan($('#man').value)">Catat Hadir</button></div></div>`;
function startScan() {
  stopScan(); scanner = new Html5Qrcode('reader');
  scanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: 220 }, t => doScan(t), () => { }).catch(() => toast('Kamera tidak dapat diakses. Gunakan input manual.', 'err'));
}
function stopScan() { if (scanner) { scanner.stop().catch(() => { }); scanner = null; } }
function doScan(nis) {
  nis = String(nis).trim(); if (nis === lastScan) return; lastScan = nis; setTimeout(() => lastScan = '', 3000); // cegah scan ganda
  const s = db.santri.find(x => x.nis === nis);
  if (!s) return toast('NIS ' + nis + ' tidak ditemukan', 'err');
  setA('s', s.id, today(), 'Hadir'); beep(); toast('✔ ' + s.nama + ' hadir');
  $('#res').innerHTML = `<div class="res">${av(s)}<div><b>${esc(s.nama)}</b><br>${s.kelas} · ${esc(s.asal)}<br>Hadir pukul ${new Date().toTimeString().slice(0, 5)}</div></div>`;
}

// -- Kartu ID
PAGES.kartu = () => `<div class="bar noprint" style="margin-bottom:4px"><button class="btn" onclick="print()">🖨 Cetak Semua</button></div><div class="cards">${mySantri().map(x =>
  `<div><div class="idc" id="c${x.id}"><div class="hd"><span class="logo">${db.settings.logo ? `<img src="${db.settings.logo}">` : '🕌'}</span><span class="brand-card-title">${esc(db.settings.nama)}<small lang="ar" dir="rtl">${PONDOK_ARABIC_NAME}</small></span></div>${av(x)}<h4>${esc(x.nama)}</h4><p>Kelas ${x.kelas} · ${esc(x.asal)}</p><div class="qr" id="q${x.id}"></div><div class="ft">NIS ${x.nis} · KARTU SANTRI</div></div>
  <button class="btn gold sm noprint" style="margin-top:6px" onclick="dl(${x.id})">⬇ Unduh PNG</button></div>`).join('')}</div>`;
AFTER.kartu = () => mySantri().forEach(x => new QRCode($('#q' + x.id), { text: x.nis, width: 90, height: 90 }));
function dl(id) { html2canvas($('#c' + id), { scale: 3, useCORS: true }).then(c => { const a = document.createElement('a'); a.href = c.toDataURL(); a.download = 'kartu-' + db.santri.find(s => s.id === id).nis + '.png'; a.click(); }); }

// -- Profil & pengaturan
PAGES.profil = () => `<div class="card"><h3>Ganti Password</h3><div class="bar"><input id="pl" type="password" placeholder="Password lama"><input id="pb" type="password" placeholder="Password baru (min. 6)"><button class="btn" onclick="chPw()">Simpan</button></div></div>
 ${admin() ? `<div class="card"><h3>Pengaturan Pondok</h3><div class="bar"><input id="sn" value="${esc(db.settings.nama)}"><button class="btn" onclick="db.settings.nama=$('#sn').value;save();brandUI();toast('Nama disimpan')">Simpan nama</button></div>
 <p style="margin:12px 0 4px"><b>Logo pondok</b></p><input type="file" accept="image/*" onchange="readImg(this,d=>{db.settings.logo=d;save();brandUI();toast('Logo diganti')},200)">
 <p class="muted" style="margin-top:14px">Data tersimpan di browser ini. <a href="#" onclick="if(confirm('Reset semua data ke contoh?')){localStorage.removeItem(KEY);logout()}">Reset data contoh</a></p></div>` : ''}`;
function chPw() {
  if (me.p !== $('#pl').value) return toast('Password lama salah', 'err');
  if ($('#pb').value.length < 6) return toast('Password baru minimal 6 karakter', 'err');
  me.p = $('#pb').value; save(); $('#pl').value = $('#pb').value = ''; toast('Password diganti');
}

/* ===== INIT ===== */
function setupLoginScrollReveal() {
  if (!window.matchMedia('(max-width: 900px)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll(
    '#login .login-brand, #login .welcome, #login .role-field, #login .login-content > label, #login .login-submit'
  );
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

  targets.forEach(target => {
    target.classList.add('scroll-reveal');
    observer.observe(target);
  });
}

brandUI();
setupLoginScrollReveal();
const su = db.users.find(u => u.u === sessionStorage.getItem('me'));
if (su && MENU.some(m => m[3].includes(su.role))) start(su);
else if (su) sessionStorage.removeItem('me');
