/* ===== DATA & PENYIMPANAN (localStorage) ===== */
const $ = s => document.querySelector(s);
const KEY = 'absensiSantri_v1', ST = ['Hadir', 'Alfa', 'Izin', 'Sakit', 'Pulang'];
const SUPABASE_URL = 'https://trevbmjliqaxfggigxea.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Ww8rJuf7xnGyqyyTKSu4ow_1jXqoyyp';
const SUPABASE_ADMIN_EMAIL = 'pontrenalmubarokah91@gmail.com';
const SUPABASE_USTADZ_EMAIL = 'pontrenalmubarokah91+ustadz@gmail.com';
const SUPABASE_WALI_EMAIL = 'pontrenalmubarokah91+walisantri@gmail.com';
const cloudClient = window.supabase && typeof window.supabase.createClient === 'function'
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;
let cloudAuthRole = '', cloudAuthUserId = '';
const PONDOK_NAME = 'Pondok Pesantren Al-Mubarokah';
const PONDOK_ARABIC_NAME = 'معهد الإسلامية المباركة';
const PONDOK_LOGO = 'galeri/logo%20pondok.png';
const COL = { Hadir: '#0b6e4f', Alfa: '#d64545', Izin: '#2f7fd1', Sakit: '#ef8a2b', Pulang: '#8a54c7' };
const CLASS_ROMAN = { '1 Wustho': 'I Wustho', '2 Wustho': 'II Wustho', '3 Wustho': 'III Wustho' };
const ACTIVITIES = [
  { kategori: 'Harian', nama: 'Sholat Shubuh' },
  { kategori: 'Harian', nama: 'Ngaji Shubuh' },
  { kategori: 'Harian', nama: 'Pembiasaan Pagi MTs/MA' },
  { kategori: 'Harian', nama: 'Sholat Dzuhur' },
  { kategori: 'Harian', nama: 'Sholat Ashar' },
  { kategori: 'Harian', nama: 'Ngaji Kitab Kuning' },
  { kategori: 'Harian', nama: 'Sholat Maghrib' },
  { kategori: 'Harian', nama: "Tahsin Al-Qur'an" },
  { kategori: 'Harian', nama: 'Sholat Isya' },
  { kategori: 'Harian', nama: 'Ngaji Bimbingan' },
  { kategori: 'Mingguan', nama: "Baca Sholawat Nariyah (Ba'da Maghrib)" },
  { kategori: 'Mingguan', nama: 'Manakiban' },
  { kategori: 'Mingguan', nama: 'Muhadhoroh (Kegiatan)' },
  { kategori: 'Mingguan', nama: 'Muhadhoroh (Kegiatan Mingguan)' },
  { kategori: 'Mingguan', nama: 'Marhabanan' },
  { kategori: 'Mingguan', nama: 'Olahraga' }
];
const ROSTER = [
  { kelompok: 'Banin', kelas: 'I Wustho', nama: 'Muhammad Fajri' },
  { kelompok: 'Banin', kelas: 'I Wustho', nama: 'Kyanu Putra Lananggi' },
  { kelompok: 'Banin', kelas: 'I Wustho', nama: 'Ahmad Afip Al-Ghifari' },
  { kelompok: 'Banin', kelas: 'I Wustho', nama: 'Riko Irfana' },
  { kelompok: 'Banin', kelas: 'I Wustho', nama: 'Muhammad Hamzah Nurramadhani' },
  { kelompok: 'Banin', kelas: 'II Wustho', nama: 'Naufal Hafidzt Abdilah' },
  { kelompok: 'Banin', kelas: 'II Wustho', nama: 'Yana Sudana' },
  { kelompok: 'Banin', kelas: 'II Wustho', nama: 'Ibrohim Irsyad Ahmad' },
  { kelompok: 'Banin', kelas: 'II Wustho', nama: 'Kenzie Haikal azizie' },
  { kelompok: 'Banin', kelas: 'III Wustho', nama: 'Khalief Affilah Azka' },
  { kelompok: 'Banin', kelas: 'III Wustho', nama: 'Jeniansyah Nur Baitillah' },
  { kelompok: 'Banin', kelas: 'III Wustho', nama: 'Muhammad Ferdinand Ramadhan' },
  { kelompok: 'Banin', kelas: 'III Wustho', nama: 'Muhammad Palah' },
  { kelompok: 'Banin', kelas: 'III Wustho', nama: 'Khoirul Fahmi' },
  { kelompok: 'Banin', kelas: 'III Wustho', nama: 'Raihan Daiyahulhaq' },
  { kelompok: 'Banin', kelas: 'Ulya', nama: 'Aditya' },
  { kelompok: 'Banin', kelas: 'Ulya', nama: 'Muhammad Haikal Al-Ghifari' },
  { kelompok: 'Banin', kelas: 'Ulya', nama: 'Putra Anggi Effendy' },
  { kelompok: 'Banin', kelas: 'Ulya', nama: 'Muhammad Ajril Maulana' },
  { kelompok: 'Banin', kelas: 'Ulya', nama: 'Farel Dian Hatera' },
  { kelompok: 'Banin', kelas: 'Ulya', nama: 'Muhammad Rizal Muntqoba' },
  { kelompok: 'Banat', kelas: 'II Wustho', nama: 'Meisya Dwi Maharani' },
  { kelompok: 'Banat', kelas: 'II Wustho', nama: 'Titi Aisah' },
  { kelompok: 'Banat', kelas: 'II Wustho', nama: 'Maudy Ayunda Mastoni' },
  { kelompok: 'Banat', kelas: 'II Wustho', nama: 'Amanda Mutiara Putri' },
  { kelompok: 'Banat', kelas: 'II Wustho', nama: 'Silma Wati' },
  { kelompok: 'Banat', kelas: 'II Wustho', nama: 'Nazwa Rohmatul Aulia' },
  { kelompok: 'Banat', kelas: 'III Wustho', nama: 'Siti Ika Ismatul Laila' },
  { kelompok: 'Banat', kelas: 'III Wustho', nama: 'Cinta Cantika Yusman' },
  { kelompok: 'Banat', kelas: 'III Wustho', nama: 'Nabiila Avieera Azzahra' },
  { kelompok: 'Banat', kelas: 'III Wustho', nama: 'Sintia Indah Dewi' },
  { kelompok: 'Banat', kelas: 'III Wustho', nama: 'Putri Intan' },
  { kelompok: 'Banat', kelas: 'III Wustho', nama: 'Zahroh Husnul Latifa Ats-tsalisah' },
  { kelompok: 'Banat', kelas: 'Ulya', nama: 'Syaerani Nur Zakroh' }
];
const STAFF_ROSTER = [
  { jenis: 'Ustadz', nama: 'Ustadz Zaenal Abidin', kode: 'UST-001' },
  { jenis: 'Ustadz', nama: 'Ustadz Rizal Rizki Zulfikar', kode: 'UST-002' },
  { jenis: 'Ustadz', nama: 'Ustadz Zaky Husnil Awwali', kode: 'UST-003' },
  { jenis: 'Ustadz', nama: 'Ustadz Zaenal Mutaqin', kode: 'UST-004' },
  { jenis: 'Ustadzah', nama: 'Ustadzah Muzayyanatul Jamilah', kode: 'USTAH-001' },
  { jenis: 'Ustadzah', nama: 'Ustadzah Miftahurrahmah', kode: 'USTAH-002' },
  { jenis: 'Ustadzah', nama: 'Ustadzah Luluk Zahiro', kode: 'USTAH-003' },
  { jenis: 'Ustadzah', nama: 'Ustadzah Nida Shofatun Nada', kode: 'USTAH-004' },
  { jenis: 'Ustadzah', nama: 'Ustadzah Linda Sari', kode: 'USTAH-005' },
  { jenis: 'Ustadzah', nama: 'Ustadzah Siti Inayatul Mufiidah', kode: 'USTAH-006' }
];
const localDate = date => new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const localTime = date => [date.getHours(), date.getMinutes(), date.getSeconds()].map(n => String(n).padStart(2, '0')).join(':');
const today = () => localDate(new Date());
const dateLabel = value => new Date(value + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const ym = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
let db = JSON.parse(localStorage.getItem(KEY) || 'null') || seed();
const save = () => localStorage.setItem(KEY, JSON.stringify(db));
const SANTRI_SYNC_CANCELLED = 'Inisialisasi sinkronisasi dibatalkan';
async function getCloudAccess(userId) {
  const { data, error } = await cloudClient.from('app_access')
    .select('app_role, display_name')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}
async function writeSantriProfiles(profiles) {
  if (!profiles.length) return;
  const { error } = await cloudClient.from('santri_profiles').upsert(
    profiles.map(profile => ({ id: profile.id, profile, updated_at: new Date().toISOString() })),
    { onConflict: 'id' }
  );
  if (error) throw error;
}
async function syncSantriProfiles() {
  if (!cloudClient) throw new Error('Koneksi Supabase tidak tersedia');
  let query;
  if (cloudAuthRole === 'wali') {
    query = cloudClient.from('wali_santri_view').select('id, nis, nama, kelas, kelompok').order('id');
  } else {
    query = cloudClient.from('santri_profiles').select('id, profile').order('id');
  }
  const { data, error } = await query;
  if (error) throw error;
  if (!data.length) {
    if (cloudAuthRole !== 'admin') throw new Error('Admin harus menginisialisasi data profil santri terlebih dahulu');
    if (!confirm('Database bersama masih kosong. Kirim data santri dari perangkat ini sebagai data awal? Lakukan ini dari perangkat yang memiliki data terbaru.')) {
      throw new Error(SANTRI_SYNC_CANCELLED);
    }
    await writeSantriProfiles(db.santri);
    return;
  }
  if (cloudAuthRole === 'wali') {
    db.santri = data.map(row => ({
      id: Number(row.id),
      nis: row.nis || '',
      nama: row.nama || '',
      kelas: row.kelas || '',
      kelompok: row.kelompok || 'Belum ditentukan'
    }));
  } else {
    db.santri = data.map(row => {
      if (!row.profile || typeof row.profile !== 'object') throw new Error('Data profil santri di Supabase tidak valid');
      return { ...row.profile, id: Number(row.id), asal: row.profile.asal || '', foto: row.profile.foto || '' };
    });
  }
  save();
}
function createAttendanceClientId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
function attendancePayload(record) {
  const payload = { ...record };
  delete payload.id;
  delete payload.clientId;
  return payload;
}
async function seedCloudAttendance(records) {
  for (let i = 0; i < records.length; i += 250) {
    const batch = records.slice(i, i + 250).map(record => {
      record.clientId = record.clientId || createAttendanceClientId();
      return { client_id: record.clientId, record: attendancePayload(record), created_by: cloudAuthUserId };
    });
    const { error } = await cloudClient.from('attendance_records').upsert(batch, {
      onConflict: 'client_id',
      ignoreDuplicates: true
    });
    if (error) throw error;
  }
}
async function syncAttendanceRecords() {
  if (!cloudClient || !cloudAuthUserId) throw new Error('Sesi Supabase tidak tersedia');
  const loadRecords = async () => {
    const records = [];
    for (let from = 0; ; from += 1000) {
      let query;
      if (cloudAuthRole === 'wali') {
        query = cloudClient.from('wali_attendance_view')
          .select('id, person_id, nama, kelas, kegiatan, kitab, tgl, jam, keterangan')
          .order('id')
          .range(from, from + 999);
      } else {
        query = cloudClient.from('attendance_records')
          .select('id, client_id, record')
          .order('id')
          .range(from, from + 999);
      }
      const { data, error } = await query;
      if (error) throw error;
      if (cloudAuthRole === 'wali') {
        records.push(...data.map(row => ({
          id: row.id,
          client_id: null,
          record: {
            t: 's',
            personId: Number(row.person_id),
            nama: row.nama,
            kelas: row.kelas,
            kegiatan: row.kegiatan,
            kitab: row.kitab,
            tgl: row.tgl,
            jam: row.jam,
            keterangan: row.keterangan
          }
        })));
      } else {
        records.push(...data);
      }
      if (data.length < 1000) return records;
    }
  };
  let rows = await loadRecords();
  if (!rows.length && cloudAuthRole === 'admin' && db.kehadiran.length) {
    if (!confirm('Data kehadiran Supabase masih kosong. Unggah riwayat lokal dari perangkat ini sebagai data awal?')) {
      throw new Error(SANTRI_SYNC_CANCELLED);
    }
    await seedCloudAttendance(db.kehadiran);
    rows = await loadRecords();
  } else if (!rows.length && cloudAuthRole === 'ustadz' && db.kehadiran.length) {
    throw new Error('Admin perlu masuk lebih dulu untuk memindahkan riwayat absensi lokal ke Supabase');
  }
  db.kehadiran = rows.map(row => {
    if (!row.record || typeof row.record !== 'object') throw new Error('Data kehadiran di Supabase tidak valid');
    return { ...row.record, id: Number(row.id), clientId: row.client_id };
  });
  save();
}
let cloudAttendanceChannel = null, cloudAttendanceRefreshTimer = null;
async function refreshSharedAttendance() {
  if (!cloudAuthUserId) return;
  try {
    await syncAttendanceRecords();
    if (page === 'absensi') drawAbs();
    else if (page === 'rekap') drawRekap();
    else if (page === 'dashboard') go('dashboard');
  } catch (error) {
    console.error('Pembaruan kehadiran lintas perangkat gagal:', error);
    toast('Gagal memuat pembaruan kehadiran dari Supabase.', 'err');
  }
}
function stopCloudAttendanceSync() {
  if (cloudAttendanceRefreshTimer) clearTimeout(cloudAttendanceRefreshTimer);
  cloudAttendanceRefreshTimer = null;
  if (!cloudAttendanceChannel || !cloudClient) return;
  const channel = cloudAttendanceChannel;
  cloudAttendanceChannel = null;
  cloudClient.removeChannel(channel).then(status => {
    if (status !== 'ok') console.warn('Channel sinkronisasi kehadiran tidak berhenti dengan normal:', status);
  }).catch(error => console.error('Channel sinkronisasi kehadiran gagal dihentikan:', error));
}
function watchCloudAttendance() {
  stopCloudAttendanceSync();
  if (!cloudClient || !cloudAuthUserId) return;
  let firstSubscription = true;
  cloudAttendanceChannel = cloudClient.channel(`attendance-${cloudAuthUserId}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'attendance_records' }, () => {
      if (cloudAttendanceRefreshTimer) clearTimeout(cloudAttendanceRefreshTimer);
      cloudAttendanceRefreshTimer = setTimeout(() => {
        cloudAttendanceRefreshTimer = null;
        refreshSharedAttendance();
      }, 200);
    })
    .subscribe(status => {
      if (status === 'SUBSCRIBED') {
        if (firstSubscription) firstSubscription = false;
        else refreshSharedAttendance();
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error('Channel sinkronisasi kehadiran Supabase gagal:', status);
        toast('Sinkronisasi langsung kehadiran terputus. Muat ulang halaman untuk mencoba kembali.', 'err');
      }
    });
}
async function insertCloudAttendance(record) {
  if (!cloudClient || !cloudAuthUserId || !cloudAuthRole) throw new Error('Sesi Supabase tidak tersedia');
  record.clientId = record.clientId || createAttendanceClientId();
  const { data, error } = await cloudClient.from('attendance_records').insert({
    client_id: record.clientId,
    record: attendancePayload(record),
    created_by: cloudAuthUserId
  }).select('id').single();
  if (error) {
    const { data: existing, error: lookupError } = await cloudClient.from('attendance_records')
      .select('id')
      .eq('client_id', record.clientId)
      .maybeSingle();
    if (!lookupError && existing) return Number(existing.id);
    throw error;
  }
  return Number(data.id);
}
async function updateCloudAttendance(record) {
  const { error } = await cloudClient.from('attendance_records')
    .update({ record: attendancePayload(record) })
    .eq('id', record.id);
  if (error) throw error;
}
async function deleteCloudAttendance(id) {
  const { error } = await cloudClient.from('attendance_records').delete().eq('id', id);
  if (error) throw error;
}
async function deleteSantriProfile(id) {
  const { error } = await cloudClient.from('santri_profiles').delete().eq('id', id);
  if (error) throw error;
}
let dbUpdated = false;
if (db.settings.nama === 'Pondok Pesantren Al-Hidayah') {
  db.settings.nama = PONDOK_NAME;
  db.settings.logo = PONDOK_LOGO;
  dbUpdated = true;
}
if (!db.settings.logo) { db.settings.logo = PONDOK_LOGO; dbUpdated = true; }
const legacyNames = ['Ahmad Fauzi', 'Muhammad Rizki', 'Abdullah Hakim', 'Yusuf Ramadhan', 'Ibrahim Malik', 'Zainal Abidin', 'Hasan Basri', 'Umar Faruq', 'Salman Alfarisi', 'Ali Mustofa', 'Bilal Hidayat', 'Khalid Anwar'];
const legacyStaffNames = ['Ust. Abdurrahman', 'Ust. Mahmud', 'Ust. Sulaiman', 'Ust. Idris'];
if (!db.settings.rosterSeededV1) {
  if (db.santri.length === 0) {
    db.santri = createRoster();
    dbUpdated = true;
  }
  db.settings.rosterSeededV1 = true;
  dbUpdated = true;
}
const isLegacyRoster = db.santri.length === legacyNames.length && db.santri.every((s, i) => s.nama === legacyNames[i]);

if (isLegacyRoster) {
  db.santri = createRoster();
  db.absen = [];
  db.notes = {};
  db.users.filter(u => u.role === 'wali' || u.role === 'santri').forEach(u => {
    u.ref = 1;
    u.nama = u.role === 'wali' ? 'Wali dari Muhammad Fajri' : 'Muhammad Fajri';
  });
  dbUpdated = true;
} else {
  db.santri.forEach(s => {
    if (!s.kelompok) { s.kelompok = 'Belum ditentukan'; dbUpdated = true; }
    if (CLASS_ROMAN[s.kelas]) { s.kelas = CLASS_ROMAN[s.kelas]; dbUpdated = true; }
  });
}
const isLegacyStaff = db.ustadz.length === legacyStaffNames.length && db.ustadz.every((s, i) => s.nama === legacyStaffNames[i]);
if (isLegacyStaff) {
  db.ustadz = createStaffRoster();
  db.absen = db.absen.filter(a => a.t !== 'u');
  dbUpdated = true;
} else {
  db.ustadz.forEach((staff, i) => {
    if (!staff.jenis) { staff.jenis = staff.nama.toLowerCase().startsWith('ustadzah') ? 'Ustadzah' : 'Ustadz'; dbUpdated = true; }
    if (!staff.kode) { staff.kode = `STAF-${String(i + 1).padStart(3, '0')}`; dbUpdated = true; }
  });
}
const waliAccount = db.users.find(u => u.role === 'wali' && u.u === 'wali');
if (waliAccount) {
  waliAccount.u = 'wali santri';
  if (sessionStorage.getItem('me') === 'wali') sessionStorage.setItem('me', 'wali santri');
  dbUpdated = true;
}
if (!db.users.some(u => u.role === 'admin')) {
  db.users.unshift({ u: 'admin', p: '', role: 'admin', nama: 'Administrator Pondok' });
  dbUpdated = true;
}
db.users.filter(user => user.role === 'admin' && user.p).forEach(user => {
  user.p = '';
  dbUpdated = true;
});
db.users.filter(user => user.role === 'ustadz' && user.p).forEach(user => {
  user.p = '';
  dbUpdated = true;
});
if (!Array.isArray(db.kehadiran)) {
  db.kehadiran = [];
  dbUpdated = true;
}
if (Array.isArray(db.absen) && db.absen.length) {
  let nextId = Math.max(0, ...db.kehadiran.map(x => Number(x.id) || 0)) + 1;
  db.absen.forEach(a => db.kehadiran.push({
    id: nextId++,
    t: a.t,
    personId: a.id,
    tgl: a.tgl,
    jam: a.jam || '00:00:00',
    kegiatan: 'Absensi sebelumnya',
    kitab: '',
    keterangan: a.st === 'Alpa' ? 'Alfa' : a.st
  }));
  db.absen = [];
  dbUpdated = true;
}
if (!Array.isArray(db.absen)) { db.absen = []; dbUpdated = true; }
if (dbUpdated) save();
let me = null, page = 'dashboard', chart = null, scanner = null, scannerGeneration = 0, scanAudioContext = null, tab = 's', lastScan = '', clockTimer = null;
let santriKelompok = 'Banin', rekapKelompok = 'Banin', attendanceGroup = 'Banin', staffKelompok = 'Ustadz';
let waliSearch = '', waliSelectedStudentId = null;
let kartuJenis = 's';
let scanMode = 's', pendingScan = null, entryPersonId = '', entryStudentName = '', entryStudentClass = '';
let pageRevealObserver = null, pageRevealMutationObserver = null;
let cardQrObserver = null;
const pageRevealTargets = new Set();

function createRoster() {
  return ROSTER.map((s, i) => ({
    id: i + 1,
    nis: String(new Date().getFullYear()) + String(i + 1).padStart(3, '0'),
    nama: s.nama,
    kelas: s.kelas,
    kelompok: s.kelompok,
    asal: '',
    foto: ''
  }));
}
function createStaffRoster() {
  return STAFF_ROSTER.map((staff, i) => ({ id: i + 1, ...staff }));
}
function seed() { // data contoh
  const santri = createRoster();
  const ustadz = createStaffRoster();
  return {
    settings: { nama: PONDOK_NAME, logo: PONDOK_LOGO },
    users: [{ u: 'admin', p: '', role: 'admin', nama: 'Administrator Pondok' }, { u: 'ustadz', p: '', role: 'ustadz', nama: 'Ustadz/Ustadzah' }, { u: 'wali santri', p: 'wali123', role: 'wali', ref: 1, nama: 'Wali dari Muhammad Fajri' }, { u: 'santri', p: 'santri123', role: 'santri', ref: 1, nama: 'Muhammad Fajri' }],
    santri, ustadz, absen: [], kehadiran: [], notes: {}
  };
}
const admin = () => me.role === 'admin';
const mySantri = () => me.role === 'wali' ? db.santri.filter(x => x.id === me.ref) : db.santri;
const getAttendancePerson = a => a.t === 's' ? db.santri.find(x => x.id === a.personId) : db.ustadz.find(x => x.id === a.personId);
function cnt(t, id, m1, m2) {
  const c = { Hadir: 0, Alfa: 0, Izin: 0, Sakit: 0, Pulang: 0 };
  db.kehadiran.forEach(a => { if (a.t === t && a.personId === id) { const m = a.tgl.slice(0, 7); if (m >= m1 && m <= m2) c[a.keterangan]++; } });
  c.total = ST.reduce((n, k) => n + c[k], 0); c.pct = c.total ? Math.round(c.Hadir / c.total * 100) : 0; return c;
}
const months = (a, b) => { const o = []; let [y, m] = a.split('-').map(Number); while (`${y}-${String(m).padStart(2, '0')}` <= b) { o.push(`${y}-${String(m).padStart(2, '0')}`); if (++m > 12) { m = 1; y++; } } return o; };
const av = s => s.foto ? `<img class="av" src="${s.foto}">` : `<span class="av">${s.nama[0]}</span>`;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ===== UI UMUM ===== */
function toast(msg, cls = '') { const d = document.createElement('div'); d.className = cls; d.textContent = msg; $('#toast').append(d); setTimeout(() => d.remove(), 3000); }
function prepareScanAudio() {
  try {
    if (typeof AudioContext === 'undefined') return;
    if (!scanAudioContext) scanAudioContext = new AudioContext();
    if (scanAudioContext.state === 'suspended') scanAudioContext.resume().catch(error => console.error('Audio pemindai tidak dapat diaktifkan:', error));
  } catch (error) {
    console.error('Audio pemindai tidak dapat disiapkan:', error);
  }
}
function beep() {
  if (!scanAudioContext) {
    if (typeof AudioContext === 'undefined') {
      console.error('Browser tidak mendukung AudioContext untuk bunyi pemindai.');
      return toast('Browser tidak mendukung bunyi konfirmasi QR', 'err');
    }
    try { scanAudioContext = new AudioContext(); }
    catch (error) {
      console.error('Audio konfirmasi QR tidak dapat dibuat:', error);
      return toast('Bunyi konfirmasi QR tidak dapat diputar', 'err');
    }
  }
  const play = () => {
    const oscillator = scanAudioContext.createOscillator();
    oscillator.frequency.value = 880;
    oscillator.connect(scanAudioContext.destination);
    oscillator.start();
    setTimeout(() => { oscillator.stop(); oscillator.disconnect(); }, 180);
  };
  if (scanAudioContext.state === 'running') play();
  else scanAudioContext.resume().then(play).catch(error => {
    console.error('Bunyi konfirmasi QR tidak dapat diputar:', error);
    toast('Bunyi konfirmasi QR tidak dapat diputar', 'err');
  });
}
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
  ['dashboard', 'galeri/Dashboard.png', 'Dashboard', ['admin']],
  ['absensi', 'galeri/data%20kehadiran.jpg', 'Data Kehadiran', ['admin']],
  ['rekap', 'galeri/rekap%20kehadiran.jpg', 'Rekap Kehadiran', ['admin', 'ustadz']],
  ['cari-santri', 'galeri/Data%20Santri.png', 'Cari Santri', ['wali']],
  ['analisis', 'galeri/analisis%20perkembangan.png', 'Analisis Perkembangan', ['admin']],
  ['santri', 'galeri/Data%20Santri.png', 'Data Santri', ['admin']],
  ['scan', 'galeri/Scanner%20QR.png', 'Scan Barcode', ['admin', 'ustadz']],
  ['kartu', 'galeri/Kartu%20id%20Santri.png', 'Kartu ID Santri & Ustadz/Ustadzah', ['admin']],
  ['profil', 'galeri/Pengaturan.png', 'Profil & Pengaturan', ['admin']]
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
async function login(e) {
  e.preventDefault();
  const username = $('#lu').value.trim(), password = $('#lp').value, role = $('#lr').value;
  if (role === 'admin' || role === 'ustadz' || role === 'wali') {
    if (!cloudClient) return toast('Koneksi Supabase tidak tersedia. Periksa koneksi internet.', 'err');
    const loginAlias = role === 'admin' ? 'admin' : role === 'ustadz' ? 'ustadz' : 'wali';
    const email = username.toLowerCase() === loginAlias
      ? (role === 'admin' ? SUPABASE_ADMIN_EMAIL : role === 'ustadz' ? SUPABASE_USTADZ_EMAIL : SUPABASE_WALI_EMAIL)
      : username.toLowerCase();
    if (role === 'admin' && email !== SUPABASE_ADMIN_EMAIL) return toast('Gunakan username admin atau email Admin Supabase', 'err');
    if (role === 'wali' && email !== SUPABASE_WALI_EMAIL) return toast('Gunakan username wali atau email Wali Santri Supabase', 'err');
    const roleLabel = role === 'admin' ? 'Admin' : role === 'ustadz' ? 'Ustadz' : 'Wali Santri';
    if (!email.includes('@')) return toast(`Masukkan email akun ${roleLabel} Supabase`, 'err');
    let result;
    try {
      result = await cloudClient.auth.signInWithPassword({ email, password });
    } catch (error) {
      console.error('Login Supabase gagal menghubungi server:', error);
      return toast('Tidak dapat menghubungi Supabase. Periksa koneksi internet.', 'err');
    }
    if (result.error) return toast(`Email atau password ${roleLabel} Supabase salah`, 'err');
    if (!result.data.user || !result.data.user.email || result.data.user.email.toLowerCase() !== email) {
      await cloudClient.auth.signOut({ scope: 'local' });
      return toast(`Akun Supabase ini tidak diizinkan sebagai ${roleLabel}`, 'err');
    }
    let access;
    try {
      access = await getCloudAccess(result.data.user.id);
    } catch (error) {
      console.error('Hak akses Supabase tidak dapat dimuat:', error);
      await cloudClient.auth.signOut({ scope: 'local' });
      return toast('Hak akses akun belum disiapkan. Jalankan SQL setup Supabase.', 'err');
    }
    if (!access || access.app_role !== role) {
      await cloudClient.auth.signOut({ scope: 'local' });
      return toast('Akun Supabase ini belum diberi peran yang dipilih', 'err');
    }
    cloudAuthRole = role;
    cloudAuthUserId = result.data.user.id;
    try {
      await syncSantriProfiles();
      await syncAttendanceRecords();
    } catch (error) {
      console.error('Sinkronisasi data Supabase gagal:', error);
      await cloudClient.auth.signOut({ scope: 'local' });
      cloudAuthRole = ''; cloudAuthUserId = '';
      const message = error.message === SANTRI_SYNC_CANCELLED
        ? 'Sinkronisasi dibatalkan. Masuk dari perangkat dengan data terbaru.'
        : error.message === 'Admin harus menginisialisasi data profil santri terlebih dahulu'
          ? error.message
          : error.message === 'Admin perlu masuk lebih dulu untuk memindahkan riwayat absensi lokal ke Supabase'
            ? error.message
            : 'Gagal memuat data bersama. Pastikan SQL Supabase sudah dijalankan.';
      return toast(message, 'err');
    }
    const user = role === 'admin'
      ? { u: 'admin', role, nama: 'Administrator Pondok' }
      : role === 'ustadz'
        ? { u: 'ustadz', role, nama: access.display_name || (result.data.user.user_metadata || {}).full_name || 'Ustadz/Ustadzah' }
        : { u: 'wali santri', role, nama: access.display_name || 'Wali Santri' };
    sessionStorage.setItem('me', user.u);
    start(user);
    watchCloudAttendance();
    return;
  }
  const u = db.users.find(x => x.u === username && x.p === password && x.role === role);
  if (!u) return toast('Username, password, atau peran salah', 'err');
  sessionStorage.setItem('me', u.u); start(u);
}
async function logout() {
  stopCloudAttendanceSync();
  if (cloudAuthRole && cloudClient) {
    const { error } = await cloudClient.auth.signOut();
    if (error) {
      console.error('Logout Supabase gagal:', error);
      await cloudClient.auth.signOut({ scope: 'local' });
    }
  }
  cloudAuthRole = ''; cloudAuthUserId = '';
  sessionStorage.removeItem('me'); stopScan(); location.reload();
}
function start(u) {
  me = u; $('#login').hidden = true; $('#app').hidden = false;
  startClock();
  const roleNames = { admin: 'Admin', ustadz: 'Ustadz', wali: 'Wali Santri' };
  const profileImages = {
    admin: 'galeri/Ikon%20Admin.jpg',
    ustadz: 'galeri/Ikon%20Ustadz.jpg',
    wali: 'galeri/Ikon%20Wali%20santri.jpg'
  };
  $('#whoAvatar').src = profileImages[u.role];
  $('#whoAvatar').alt = 'Profil ' + roleNames[u.role];
  $('#whoText').textContent = roleNames[u.role] + ' · ' + u.nama;
  $('#accountIcon').innerHTML = `<img src="${profileImages[u.role]}" alt="">`;
  $('#accountRole').textContent = roleNames[u.role];
  $('#accountName').textContent = u.role === 'wali' ? 'Wali Santri PP. Al-Mubarokah' : u.nama;
  const allowed = MENU.filter(m => m[3].includes(u.role));
  $('#nav').innerHTML = allowed.map(m => `<a data-p="${m[0]}" onclick="go('${m[0]}')"><span class="nav-icon" style="--nav-icon:url('${m[1]}')" aria-hidden="true"></span>${m[2]}</a>`).join('');
  go(allowed[0][0]);
}
function go(p) {
  const item = MENU.find(m => m[0] === p);
  if (!item || !item[3].includes(me.role)) return toast('Anda tidak memiliki akses ke menu ini', 'err');
  if (cardQrObserver) { cardQrObserver.disconnect(); cardQrObserver = null; }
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
  const c = Object.fromEntries(ST.map(status => [status, 0]));
  db.kehadiran.forEach(a => { if (a.t === 's' && a.tgl === t && ids.includes(a.personId)) c[a.keterangan]++; });
  const bg = { Hadir: '#0b6e4f,#17a077', Alfa: '#d64545,#ee7c7c', Izin: '#2f7fd1,#58a6f0', Sakit: '#ef8a2b,#f7b267', Pulang: '#8a54c7,#b283e6' };
  return `<div class="dashboard-clock"><span id="dashboardDate"></span><b id="dashboardTime"></b></div>
  <div class="grid"><div class="stat" style="background:linear-gradient(135deg,#8a54c7,#b283e6)"><b>${ids.length}</b>Total santri</div>
  ${ST.map(s => `<div class="stat" style="background:linear-gradient(135deg,${bg[s]})"><b>${c[s]}</b>${s} hari ini</div>`).join('')}</div>
  <div class="card"><h3>Kehadiran 7 hari terakhir (%)</h3><canvas id="ch" height="110"></canvas></div>`;
};
AFTER.dashboard = () => {
  refreshClock();
  const ids = mySantri().map(x => x.id), lab = [], val = [];
  for (let d = 6; d >= 0; d--) {
    const dt = new Date(); dt.setDate(dt.getDate() - d); const t = localDate(dt);
    const r = db.kehadiran.filter(a => a.t === 's' && a.tgl === t && ids.includes(a.personId));
    if (r.length) { lab.push(t.slice(5)); val.push(Math.round(r.filter(a => a.keterangan === 'Hadir').length / r.length * 100)); }
  }
  drawChart('ch', 'bar', lab, [{ label: '% hadir', data: val, backgroundColor: '#0b6e4f' }]);
};
function refreshClock() {
  const now = new Date(), date = $('#dashboardDate'), time = $('#dashboardTime');
  if (date) date.textContent = dateLabel(localDate(now));
  if (time) time.textContent = localTime(now);
  const entryDate = $('#entryDate'), entryTime = $('#entryTime');
  if (!pendingScan) {
    if (entryDate) entryDate.value = localDate(now);
    if (entryTime) entryTime.value = localTime(now);
  }
}
function startClock() {
  refreshClock();
  if (!clockTimer) clockTimer = setInterval(refreshClock, 1000);
}
function drawChart(id, type, labels, datasets) {
  if (chart) chart.destroy();
  chart = new Chart($('#' + id), { type, data: { labels, datasets }, options: { scales: { y: { min: 0, max: 100 } } } });
}

// -- Data Kehadiran
PAGES.absensi = () => `<div class="card"><div class="bar noprint">
  <span class="seg"><button class="${tab === 's' ? 'on' : ''}" style="${tab === 's' ? 'background:var(--g)' : ''}" onclick="tab='s';go('absensi')">Santri</button><button class="${tab === 'u' ? 'on' : ''}" style="${tab === 'u' ? 'background:var(--g)' : ''}" onclick="tab='u';go('absensi')">Ustadz &amp; Ustadzah</button></span>
  ${tab === 's' ? groupPicker('absensi', attendanceGroup) : ''}
  ${tab === 'u' ? `<span class="seg"><button class="${staffKelompok === 'Ustadz' ? 'on' : ''}" style="${staffKelompok === 'Ustadz' ? 'background:var(--g)' : ''}" onclick="staffKelompok='Ustadz';go('absensi')">Ustadz</button><button class="${staffKelompok === 'Ustadzah' ? 'on' : ''}" style="${staffKelompok === 'Ustadzah' ? 'background:var(--g)' : ''}" onclick="staffKelompok='Ustadzah';go('absensi')">Ustadzah</button></span>` : ''}
  <input type="date" id="ad" value="${today()}" onchange="drawAbs()"><input id="aq" placeholder="Cari nama..." oninput="drawAbs()">
  </div><div id="abs"></div></div>`;
AFTER.absensi = () => drawAbs();
function absRows() {
  const q = ($('#aq').value || '').toLowerCase(), tgl = $('#ad').value;
  return db.kehadiran.filter(a => a.t === tab && a.tgl === tgl).map(a => ({ a, person: getAttendancePerson(a) }))
    .filter(x => x.person && (tab !== 'u' || x.person.jenis === staffKelompok) && (tab !== 's' || (x.person.kelompok || 'Belum ditentukan') === attendanceGroup))
    .filter(x => ((x.a.nama || x.person.nama) + ' ' + (x.a.kegiatan || '') + ' ' + (x.a.kitab || '')).toLowerCase().includes(q));
}
function drawAbs() {
  const rows = absRows();
  const headers = tab === 's' ? '<th>Kelompok</th><th>Nama</th><th>Kelas</th><th>Kegiatan</th><th>Kitab kuning</th><th>Hari/Tanggal</th><th>Waktu</th><th>Keterangan</th>' : '<th>Jenis</th><th>Kode QR</th><th>Nama</th><th>Hari/Tanggal</th><th>Waktu</th><th>Keterangan</th>';
  const actionsHeader = '<th class="noprint">Aksi</th>';
  $('#abs').innerHTML = rows.length ? `<table><tr>${headers}${actionsHeader}</tr>${rows.map(({ a, person }) =>
    `<tr>${tab === 's' ? `<td>${esc(person.kelompok || '')}</td><td>${esc(a.nama || person.nama)}</td><td>${esc(a.kelas || person.kelas)}</td><td>${esc(a.kegiatan || '')}</td><td>${esc(a.kitab || '-')}</td><td>${dateLabel(a.tgl)}</td><td>${esc(a.jam || '')}</td><td>${esc(a.keterangan)}</td>` : `<td>${esc(person.jenis)}</td><td>${esc(person.kode)}</td><td>${esc(person.nama)}</td><td>${dateLabel(a.tgl)}</td><td>${esc(a.jam || '')}</td><td>${esc(a.keterangan)}</td>`}<td class="noprint attendance-row-actions"><button class="btn sm" onclick="editAttendance(${Number(a.id)})">Ubah</button> <button class="btn red sm" onclick="deleteAttendance(${Number(a.id)})">Hapus</button></td></tr>`).join('')}</table>` : '<p class="muted">Belum ada catatan kehadiran untuk tanggal ini.</p>';
}
function editAttendance(id) {
  if (!admin()) return toast('Anda tidak memiliki akses untuk mengubah data kehadiran', 'err');
  const record = db.kehadiran.find(item => Number(item.id) === Number(id));
  if (!record) return toast('Catatan kehadiran tidak ditemukan', 'err');
  const isStudent = record.t === 's', people = isStudent ? db.santri : db.ustadz;
  const personOptions = people.map(person => `<option value="${person.id}" ${Number(person.id) === Number(record.personId) ? 'selected' : ''}>${esc(person.nama)}</option>`).join('');
  const activityNames = [...new Set([...ACTIVITIES.map(activity => activity.nama), ...db.kehadiran.map(item => item.kegiatan).filter(Boolean)])];
  const activityOptionsHtml = activityNames.map(name => `<option value="${esc(name)}" ${name === record.kegiatan ? 'selected' : ''}>${esc(name)}</option>`).join('');
  const statusOptions = [...new Set([...ST, record.keterangan].filter(Boolean))];
  modal(`<h3>Ubah catatan kehadiran</h3>
    <label>${isStudent ? 'Nama santri' : 'Nama ustadz/ustadzah'}<select id="editAttendancePerson" required>${personOptions}</select></label>
    ${isStudent ? `<label>Kelas<input id="editAttendanceClass" value="${esc(record.kelas || (getAttendancePerson(record) || {}).kelas || '')}"></label>
    <label>Jenis kegiatan<select id="editAttendanceActivity" required><option value="">Pilih kegiatan</option>${activityOptionsHtml}</select></label>
    <label>Nama kitab kuning<input id="editAttendanceKitab" value="${esc(record.kitab || '')}"></label>` : ''}
    <label>Tanggal<input id="editAttendanceDate" type="date" value="${esc(record.tgl)}" required></label>
    <label>Waktu<input id="editAttendanceTime" type="time" step="1" value="${esc(record.jam || '00:00:00')}" required></label>
    <label>Keterangan<select id="editAttendanceStatus" required>${statusOptions.map(status => `<option ${status === record.keterangan ? 'selected' : ''}>${esc(status)}</option>`).join('')}</select></label>
    <div class="bar"><button class="btn" onclick="saveAttendanceEdit(${Number(record.id)})">Simpan</button><button class="btn red" onclick="closeM()">Batal</button></div>`);
}
async function saveAttendanceEdit(id) {
  if (!admin()) return toast('Anda tidak memiliki akses untuk mengubah data kehadiran', 'err');
  const record = db.kehadiran.find(item => Number(item.id) === Number(id));
  if (!record) return toast('Catatan kehadiran tidak ditemukan', 'err');
  const isStudent = record.t === 's';
  const personId = Number($('#editAttendancePerson').value);
  const person = (isStudent ? db.santri : db.ustadz).find(item => item.id === personId);
  if (!person) return toast('Pilih nama yang terdaftar', 'err');
  const date = $('#editAttendanceDate').value, time = $('#editAttendanceTime').value;
  if (!date || !time) return toast('Tanggal dan waktu wajib diisi', 'err');
  if (isStudent && !$('#editAttendanceActivity').value) return toast('Pilih jenis kegiatan terlebih dahulu', 'err');
  const updated = {
    ...record,
    personId,
    tgl: date,
    jam: time.length === 5 ? time + ':00' : time,
    keterangan: $('#editAttendanceStatus').value
  };
  if (isStudent) {
    updated.nama = person.nama;
    updated.kelas = $('#editAttendanceClass').value.trim() || person.kelas;
    updated.kegiatan = $('#editAttendanceActivity').value;
    updated.kitab = $('#editAttendanceKitab').value.trim();
  }
  try {
    await updateCloudAttendance(updated);
  } catch (error) {
    console.error('Catatan kehadiran gagal diperbarui di Supabase:', error);
    return toast('Catatan tidak diubah karena gagal memperbarui data cloud', 'err');
  }
  Object.assign(record, updated);
  save(); closeM(); drawAbs(); toast('Catatan kehadiran berhasil diubah');
}
async function deleteAttendance(id) {
  if (!admin()) return toast('Anda tidak memiliki akses untuk menghapus data kehadiran', 'err');
  const index = db.kehadiran.findIndex(item => Number(item.id) === Number(id));
  if (index < 0) return toast('Catatan kehadiran tidak ditemukan', 'err');
  const person = getAttendancePerson(db.kehadiran[index]);
  const name = person ? person.nama : 'peserta';
  if (!confirm(`Hapus catatan kehadiran ${name} pada ${dateLabel(db.kehadiran[index].tgl)}?`)) return;
  try {
    await deleteCloudAttendance(id);
  } catch (error) {
    console.error('Catatan kehadiran gagal dihapus dari Supabase:', error);
    return toast('Catatan tidak dihapus karena gagal memperbarui data cloud', 'err');
  }
  db.kehadiran = db.kehadiran.filter(item => Number(item.id) !== Number(id));
  save(); drawAbs(); toast('Catatan kehadiran berhasil dihapus');
}

// -- Cari Santri untuk Wali
PAGES['cari-santri'] = () => `<div class="card wali-search">
  <h3>Cari Santri</h3>
  <p class="muted">Ketik nama atau NIS untuk menampilkan hasil dan rekap kehadirannya.</p>
  <label>Nama atau NIS<input id="waliSearchInput" type="search" value="${esc(waliSearch)}" placeholder="Contoh: Muhammad Fajri atau 2026001" oninput="renderWaliSearch(this.value)" autocomplete="off"></label>
  <div id="waliSearchResults"></div>
</div>`;
AFTER['cari-santri'] = () => renderWaliSearch(waliSearch);
function selectWaliStudent(id) {
  waliSelectedStudentId = Number(id);
  renderWaliSearch(waliSearch);
}
function renderWaliSearch(query) {
  waliSearch = typeof query === 'string' ? query : waliSearch;
  const input = $('#waliSearchInput');
  if (input && input.value !== waliSearch) input.value = waliSearch;
  const normalized = waliSearch.trim().toLocaleLowerCase();
  const results = $('#waliSearchResults');
  if (!results) return;
  if (!normalized) {
    waliSelectedStudentId = null;
    results.innerHTML = '<p class="muted">Mulai mengetik untuk mencari santri.</p>';
    return;
  }
  const matches = db.santri.filter(s =>
    s.nama.toLocaleLowerCase().includes(normalized) ||
    String(s.nis).toLocaleLowerCase().includes(normalized)
  ).slice(0, 20);
  if (!matches.length) {
    waliSelectedStudentId = null;
    results.innerHTML = '<p class="muted">Santri tidak ditemukan.</p>';
    return;
  }
  if (waliSelectedStudentId && !matches.some(s => s.id === waliSelectedStudentId)) waliSelectedStudentId = null;
  if (!waliSelectedStudentId) waliSelectedStudentId = matches[0].id;
  const selected = db.santri.find(s => s.id === waliSelectedStudentId) || matches[0];
  const studentOptions = matches.map(s => `<button type="button" class="btn sm ${s.id === selected.id ? 'gold' : ''}" style="margin:4px" onclick="selectWaliStudent(${s.id})">${esc(s.nama)} · ${esc(s.nis)}</button>`).join('');
  const records = db.kehadiran
    .filter(a => a.t === 's' && Number(a.personId) === Number(selected.id))
    .sort((a, b) => `${b.tgl} ${b.jam}`.localeCompare(`${a.tgl} ${a.jam}`));
  results.innerHTML = `<div class="wali-student-options">${studentOptions}</div>
    <div class="res" style="margin-top:12px;align-items:flex-start">
      <div><b>${esc(selected.nama)}</b><br>NIS ${esc(selected.nis)} · ${esc(selected.kelas)} · ${esc(selected.kelompok || 'Belum ditentukan')}</div>
    </div>
    <h3 style="margin-top:16px">Rekap Kehadiran</h3>
    ${records.length ? `<div style="overflow-x:auto"><table><tr><th>Tanggal</th><th>Waktu</th><th>Kegiatan</th><th>Kitab</th><th>Keterangan</th></tr>${records.map(a =>
      `<tr><td>${dateLabel(a.tgl)}</td><td>${esc(a.jam)}</td><td>${esc(a.kegiatan || '-')}</td><td>${esc(a.kitab || '-')}</td><td>${esc(a.keterangan)}</td></tr>`
    ).join('')}</table></div>` : '<p class="muted">Belum ada rekap kehadiran.</p>'}`;
}

// -- Rekap
PAGES.rekap = () => `<div class="card"><div class="bar noprint">
  ${admin() ? `<select id="rt" onchange="drawRekap()"><option value="s">Santri</option><option value="u">Ustadz</option><option value="a">Ustadzah</option></select>` : ''}
  ${groupPicker('rekap', rekapKelompok)}
  <select id="rekapActivity" onchange="drawRekap()"><option value="">Semua kegiatan</option>${activityOptions(true)}</select>
  <input type="month" id="rm" value="${ym(new Date())}" onchange="drawRekap()">
  <button class="btn sm" onclick="print()">🖨 Cetak / PDF</button><button class="btn gold sm" onclick="csv()">⬇ Excel (CSV)</button></div><div id="rk"></div></div>`;
AFTER.rekap = () => drawRekap();
function activityOptions(includeHistory) {
  const options = ['Harian', 'Mingguan'].map(category =>
    `<optgroup label="${category}">${ACTIVITIES.filter(a => a.kategori === category).map(a => `<option>${esc(a.nama)}</option>`).join('')}</optgroup>`).join('');
  const history = includeHistory ? [...new Set(db.kehadiran.map(a => a.kegiatan).filter(name => name && !ACTIVITIES.some(activity => activity.nama === name)))] : [];
  return options + (history.length ? `<optgroup label="Riwayat">${history.map(name => `<option>${esc(name)}</option>`).join('')}</optgroup>` : '');
}
function kitabOptions() {
  return [...new Set(db.kehadiran.map(a => a.kitab).filter(Boolean))].map(name => `<option value="${esc(name)}"></option>`).join('');
}
function groupPicker(view, selected) {
  const id = view === 'rekap' ? ' id="rekapGroups"' : '';
  const groups = [
    { value: 'Banin', label: 'Banin (Santriwan)' },
    { value: 'Banat', label: 'Banat (Santriwati)' }
  ];
  if (db.santri.some(s => (s.kelompok || 'Belum ditentukan') === 'Belum ditentukan')) {
    groups.push({ value: 'Belum ditentukan', label: 'Belum ditentukan' });
  }
  return `<div${id} class="seg group-picker" role="group" aria-label="Pilih kelompok santri">${groups.map(group =>
    `<button type="button" class="${selected === group.value ? 'on' : ''}" aria-pressed="${selected === group.value}" onclick="selectSantriGroup('${view}','${group.value}')">${group.label}</button>`).join('')}</div>`;
}
function selectSantriGroup(view, group) {
  if (view === 'santri') santriKelompok = group;
  else if (view === 'absensi') attendanceGroup = group;
  else rekapKelompok = group;
  go(view);
}
function rekapData() {
  const type = admin() ? $('#rt').value : 's', month = $('#rm').value, activity = type === 's' ? $('#rekapActivity').value : '';
  return db.kehadiran.filter(a => {
    const person = getAttendancePerson(a);
    if (!person || !a.tgl.startsWith(month) || (activity && a.kegiatan !== activity)) return false;
    if (type === 's') return a.t === 's' && mySantri().some(x => x.id === person.id) && (person.kelompok || 'Belum ditentukan') === rekapKelompok;
    return a.t === 'u' && person.jenis === (type === 'a' ? 'Ustadzah' : 'Ustadz');
  }).map(a => ({ a, person: getAttendancePerson(a) })).sort((x, y) => y.a.tgl.localeCompare(x.a.tgl) || y.a.jam.localeCompare(x.a.jam));
}
function drawRekap() {
  const type = admin() ? $('#rt').value : 's';
  const isSantri = type === 's';
  const groupName = isSantri ? rekapKelompok : (type === 'a' ? 'Ustadzah' : 'Ustadz');
  $('#rekapGroups').hidden = !isSantri;
  $('#rekapActivity').hidden = !isSantri;
  const rows = rekapData();
  const headers = isSantri
    ? '<th>Kelompok</th><th>Nama</th><th>Kelas</th><th>Jenis kegiatan</th><th>Kitab kuning</th><th>Hari/Tanggal</th><th>Waktu</th><th>Keterangan</th>'
    : '<th>Jenis</th><th>Kode QR</th><th>Nama</th><th>Hari/Tanggal</th><th>Waktu</th><th>Keterangan</th>';
  $('#rk').innerHTML = `<h3 style="margin-top:12px">Rekap ${$('#rm').value} · ${groupName}</h3><p class="muted">${rows.length} catatan kehadiran</p>${rows.length ? `<table><tr>${headers}</tr>${rows.map(({ a, person }) =>
    `<tr>${isSantri ? `<td>${esc(person.kelompok || 'Belum ditentukan')}</td><td>${esc(a.nama || person.nama)}</td><td>${esc(a.kelas || person.kelas)}</td><td>${esc(a.kegiatan)}</td><td>${esc(a.kitab || '-')}</td><td>${dateLabel(a.tgl)}</td><td>${esc(a.jam)}</td><td>${esc(a.keterangan)}</td>` : `<td>${esc(person.jenis)}</td><td>${esc(person.kode)}</td><td>${esc(person.nama)}</td><td>${dateLabel(a.tgl)}</td><td>${esc(a.jam)}</td><td>${esc(a.keterangan)}</td>`}</tr>`).join('')}</table>` : '<p class="muted">Belum ada data pada periode ini.</p>'}`;
}
function csv() {
  const isSantri = (admin() ? $('#rt').value : 's') === 's';
  const rows = [
    isSantri ? ['Kelompok', 'Nama', 'Kelas', 'Jenis kegiatan', 'Kitab kuning', 'Hari/Tanggal', 'Waktu', 'Keterangan'] : ['Jenis', 'Kode QR', 'Nama', 'Hari/Tanggal', 'Waktu', 'Keterangan'],
    ...rekapData().map(({ a, person }) => isSantri
      ? [person.kelompok || 'Belum ditentukan', a.nama || person.nama, a.kelas || person.kelas, a.kegiatan, a.kitab || '', dateLabel(a.tgl), a.jam, a.keterangan]
      : [person.jenis, person.kode, person.nama, dateLabel(a.tgl), a.jam, a.keterangan])
  ];
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' }));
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
PAGES.santri = () => `<div class="card"><div class="bar"><button class="btn" onclick="formSantri()">+ Tambah Santri</button>${groupPicker('santri', santriKelompok)}</div><h3 style="margin-top:14px">${santriKelompok}</h3><table><tr><th>Foto</th><th>NIS</th><th>Nama</th><th>Kelas</th><th>Asal</th><th></th></tr>${db.santri.filter(x => (x.kelompok || 'Belum ditentukan') === santriKelompok).map(x =>
  `<tr><td>${av(x)}</td><td>${x.nis}</td><td>${esc(x.nama)}</td><td>${x.kelas}</td><td>${esc(x.asal)}</td><td><button class="btn sm" onclick="formSantri(${x.id})">Ubah</button> <button class="btn red sm" onclick="delSantri(${x.id})">Hapus</button></td></tr>`).join('')}</table></div>`;
function formSantri(id) {
  const x = db.santri.find(s => s.id === id) || { nis: String(new Date().getFullYear()) + String(db.santri.length + 1).padStart(3, '0'), nama: '', kelas: '', kelompok: santriKelompok, asal: '', foto: '' };
  const groups = ['Banin', 'Banat'];
  if (db.santri.some(s => (s.kelompok || 'Belum ditentukan') === 'Belum ditentukan') || x.kelompok === 'Belum ditentukan') groups.push('Belum ditentukan');
  modal(`<h3>${id ? 'Ubah' : 'Tambah'} Santri</h3><label>Kelompok<select id="fg">${groups.map(g => `<option ${((x.kelompok || 'Belum ditentukan') === g) ? 'selected' : ''}>${g}</option>`).join('')}</select></label><label>NIS<input id="fn" value="${x.nis}"></label><label>Nama<input id="fm" value="${esc(x.nama)}"></label><label>Kelas<input id="fk" value="${x.kelas}"></label><label>Asal daerah<input id="fa" value="${esc(x.asal)}"></label>
  <label>Foto<input type="file" accept="image/*" onchange="readImg(this,d=>window._foto=d,150)"></label>
  <div class="bar"><button class="btn" onclick="saveSantri(${id || 0})">Simpan</button><button class="btn red" onclick="closeM()">Batal</button></div>`);
  window._foto = x.foto;
}
async function saveSantri(id) {
  const kelas = $('#fk').value.trim();
  const o = { kelompok: $('#fg').value, nis: $('#fn').value.trim(), nama: $('#fm').value.trim(), kelas: CLASS_ROMAN[kelas] || kelas, asal: $('#fa').value.trim(), foto: window._foto || '' };
  if (!o.nis || !o.nama) return toast('NIS dan nama wajib diisi', 'err');
  if (db.santri.some(s => s.nis === o.nis && s.id !== id)) return toast('NIS sudah dipakai', 'err');
  let savedStudent;
  if (id) {
    savedStudent = db.santri.find(s => s.id === id);
    if (!savedStudent) return toast('Data santri tidak ditemukan', 'err');
    Object.assign(savedStudent, o);
  } else {
    savedStudent = { id: Math.max(0, ...db.santri.map(s => s.id)) + 1, ...o };
    db.santri.push(savedStudent);
  }
  santriKelompok = o.kelompok;
  save(); closeM(); go('santri');
  if (cloudAuthRole === 'admin') {
    try {
      await writeSantriProfiles([savedStudent]);
    } catch (error) {
      console.error('Profil santri gagal disinkronkan:', error);
      return toast('Data tersimpan di perangkat ini, tetapi gagal disinkronkan ke cloud', 'err');
    }
    return toast('Data santri tersimpan dan tersinkron');
  }
  toast('Data santri disimpan');
}
async function delSantri(id) {
  if (!confirm('Hapus santri ini beserta data kehadirannya?')) return;
  if (cloudAuthRole === 'admin') {
    try {
      await deleteSantriProfile(id);
    } catch (error) {
      console.error('Profil santri gagal dihapus dari cloud:', error);
      return toast('Santri tidak dihapus karena gagal memperbarui data cloud', 'err');
    }
  }
  db.santri = db.santri.filter(s => s.id !== id);
  db.kehadiran = db.kehadiran.filter(a => !(a.t === 's' && a.personId === id));
  save(); go('santri');
}
function readImg(inp, cb, max) { // perkecil gambar agar hemat penyimpanan
  const f = inp.files[0]; if (!f) return; const r = new FileReader();
  r.onload = () => { const i = new Image(); i.onload = () => { const k = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * k; c.height = i.height * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', .8)); }; i.src = r.result; };
  r.readAsDataURL(f);
}

// -- Scan QR and attendance entry
PAGES.scan = () => {
  const staffScanAllowed = admin();
  if (!staffScanAllowed) scanMode = 's';
  return `<div class="card">
  <div class="seg noprint"><button class="${scanMode === 's' ? 'on' : ''}" style="${scanMode === 's' ? 'background:var(--g)' : ''}" onclick="setScanMode('s')">Kehadiran Santri</button>${staffScanAllowed ? `<button class="${scanMode === 'u' ? 'on' : ''}" style="${scanMode === 'u' ? 'background:var(--g)' : ''}" onclick="setScanMode('u')">Kehadiran Ustadz/Ustadzah</button>` : ''}</div>
  <h3 style="margin-top:14px">Scan QR ${scanMode === 's' ? 'Santri' : 'Ustadz/Ustadzah'}</h3>
  <p class="muted noprint">Pemindai aktif otomatis. Arahkan kamera ke QR untuk membaca data.</p>
  <div id="reader" style="margin-top:12px"></div><div id="scanNotice" aria-live="polite"></div>
  <h3 style="margin-top:18px">${staffScanAllowed ? 'Input manual / konfirmasi hasil scan' : 'Konfirmasi hasil scan QR'}</h3><div id="entryForm"></div></div>`;
};
AFTER.scan = () => { drawEntryForm(); if (!pendingScan) startScan(); };
function setScanMode(mode) {
  if (mode === 'u' && !admin()) return toast('Akun Ustadz hanya dapat memindai QR santri', 'err');
  stopScan(); scanMode = mode; pendingScan = null; entryPersonId = ''; entryStudentName = ''; entryStudentClass = ''; go('scan');
}
function drawEntryForm() {
  if (cloudAuthRole === 'ustadz' && !pendingScan) {
    $('#entryForm').innerHTML = '<p class="muted">Untuk keamanan, absensi akun Ustadz hanya dapat dikirim setelah QR santri dipindai.</p>';
    $('#scanNotice').innerHTML = '';
    return;
  }
  const isSantri = scanMode === 's';
  const people = isSantri ? db.santri : db.ustadz;
  const selectedId = pendingScan ? pendingScan.personId : Number(entryPersonId);
  const at = pendingScan ? pendingScan.time : new Date();
  const peopleOptions = people.map(person => `<option value="${person.id}" ${selectedId === person.id ? 'selected' : ''}>${esc(person.nama)}</option>`).join('');
  const selectedStudent = isSantri ? db.santri.find(person => person.id === selectedId) : null;
  const studentName = pendingScan && selectedStudent ? selectedStudent.nama : (entryStudentName || (selectedStudent ? selectedStudent.nama : ''));
  const studentClass = pendingScan && selectedStudent ? selectedStudent.kelas : (entryStudentClass || (selectedStudent ? selectedStudent.kelas : ''));
  const activityField = isSantri ? `<label>Jenis kegiatan<select id="entryActivity" required><option value="">Pilih kegiatan</option>${activityOptions(false)}</select></label>
    <label>Nama kitab kuning<input id="entryKitab" list="kitabOptions" placeholder="Tulis nama kitab (opsional)"><datalist id="kitabOptions">${kitabOptions()}</datalist></label>` : '';
  const personField = isSantri
    ? `<label>Nama santri<input id="entryStudentName" list="studentOptions" value="${esc(studentName)}" placeholder="Ketik nama santri" oninput="updateEntryStudent()" ${pendingScan ? 'readonly' : ''}><datalist id="studentOptions">${db.santri.map(person => `<option value="${esc(person.nama)}"></option>`).join('')}</datalist></label>`
    : `<label>Nama ustadz/ustadzah<select id="entryPerson" ${pendingScan ? 'disabled' : ''} onchange="entryPersonId=this.value;updateEntryClass()"><option value="">Pilih nama</option>${peopleOptions}</select></label>`;
  $('#entryForm').innerHTML = `<div class="attendance-form">
    ${personField}
    ${isSantri ? `<label>Kelas<input id="entryClass" value="${esc(studentClass)}" placeholder="Ketik kelas santri" oninput="entryStudentClass=this.value"></label>` : `<label>Kode QR<input id="entryCode" value="${selectedId ? esc((db.ustadz.find(person => person.id === selectedId) || {}).kode || '') : ''}" readonly></label>`}
    ${activityField}
    <label>Tanggal<input id="entryDate" value="${localDate(at)}" readonly></label>
    <label>Waktu<input id="entryTime" value="${localTime(at)}" readonly></label>
    <label>Keterangan<select id="entryStatus">${ST.map(status => `<option>${status}</option>`).join('')}</select></label>
    <div class="bar attendance-actions"><button class="btn" onclick="submitAttendance()">Kirim</button><button class="btn red" onclick="${pendingScan ? 'cancelPendingScan()' : 'clearAttendanceForm()'}">Batal</button></div>
  </div>`;
  const notice = $('#scanNotice');
  if (pendingScan) {
    const person = isSantri ? db.santri.find(x => x.id === pendingScan.personId) : db.ustadz.find(x => x.id === pendingScan.personId);
    notice.innerHTML = `<div class="res">${av(person)}<div><b>QR terbaca: ${esc(person.nama)}</b><br>Periksa data, lalu tekan Kirim. Belum disimpan.</div></div>`;
  } else notice.innerHTML = '';
}
function updateEntryClass() {
  const selected = db.santri.find(person => person.id === Number(entryPersonId));
  const classInput = $('#entryClass'), codeInput = $('#entryCode');
  if (classInput) classInput.value = selected ? selected.kelas : '';
  if (codeInput) {
    const staff = db.ustadz.find(person => person.id === Number(entryPersonId));
    codeInput.value = staff ? staff.kode : '';
  }
}
function updateEntryStudent() {
  entryStudentName = $('#entryStudentName').value.trim();
  const normalize = value => value.trim().toLocaleLowerCase();
  const selected = db.santri.find(person => normalize(person.nama) === normalize(entryStudentName));
  entryPersonId = selected ? String(selected.id) : '';
  if (selected) {
    entryStudentClass = selected.kelas;
    $('#entryClass').value = selected.kelas;
  }
}
function clearAttendanceForm() {
  entryPersonId = ''; entryStudentName = ''; entryStudentClass = '';
  drawEntryForm();
}
function cancelPendingScan() {
  pendingScan = null;
  entryPersonId = ''; entryStudentName = ''; entryStudentClass = '';
  drawEntryForm();
  startScan();
}
function startScan() {
  if (pendingScan) return toast('Kirim atau batalkan hasil scan terlebih dahulu', 'err');
  if (scanner) return;
  prepareScanAudio();
  const activeScanner = new Html5Qrcode('reader');
  const generation = ++scannerGeneration;
  scanner = activeScanner;
  activeScanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: 220 }, t => doScan(t), () => { }).then(() => {
    if (scanner !== activeScanner || generation !== scannerGeneration) {
      return activeScanner.stop().catch(error => console.warn('Pemindai QR tidak dapat dihentikan:', error));
    }
  }).catch(error => {
    if (scanner !== activeScanner || generation !== scannerGeneration) return;
    scanner = null;
    console.error('Kamera pemindai QR tidak dapat diakses:', error);
    toast('Kamera tidak dapat diakses. Periksa izin kamera atau gunakan input manual.', 'err');
  });
}
function stopScan() {
  const activeScanner = scanner;
  scanner = null;
  scannerGeneration++;
  if (!activeScanner) return;
  activeScanner.stop().catch(error => console.warn('Pemindai QR tidak dapat dihentikan:', error));
}
function doScan(code) {
  code = String(code).trim();
  if (!code || pendingScan || code === lastScan) return;
  lastScan = code; setTimeout(() => lastScan = '', 3000);
  const normalizedCode = code.toUpperCase();
  const student = db.santri.find(person => String(person.nis).trim().toUpperCase() === normalizedCode);
  const staff = db.ustadz.find(person => person.kode && person.kode.trim().toUpperCase() === normalizedCode);
  const detectedMode = student ? 's' : (staff ? 'u' : '');
  const person = student || staff;
  if (!person) return toast('QR ' + code + ' tidak ditemukan pada data santri atau ustadz/ustadzah', 'err');
  if (detectedMode === 'u' && !admin()) return toast('Akun Ustadz hanya dapat memindai QR santri', 'err');
  beep();
  const modeChanged = detectedMode !== scanMode;
  scanMode = detectedMode;
  pendingScan = { t: detectedMode, personId: person.id, time: new Date(), qrCode: code };
  entryPersonId = String(person.id);
  if (detectedMode === 's') {
    entryStudentName = person.nama;
    entryStudentClass = person.kelas;
  }
  stopScan();
  if (modeChanged) go('scan');
  else drawEntryForm();
}
async function submitAttendance() {
  if (!cloudAuthRole || !cloudAuthUserId) return toast('Login Supabase diperlukan untuk menyimpan absensi', 'err');
  const isSantri = scanMode === 's';
  if (cloudAuthRole === 'ustadz' && (!isSantri || !pendingScan)) return toast('Akun Ustadz hanya dapat mengirim hasil scan QR santri', 'err');
  let personId, person, studentClass = '';
  if (isSantri) {
    const typedName = $('#entryStudentName').value.trim();
    person = db.santri.find(item => item.nama.trim().toLocaleLowerCase() === typedName.toLocaleLowerCase());
    if (!person) return toast('Nama santri tidak ditemukan. Pilih nama yang terdaftar.', 'err');
    if (pendingScan && pendingScan.personId !== person.id) return toast('Nama santri tidak sesuai dengan QR yang dipindai', 'err');
    personId = person.id;
    studentClass = $('#entryClass').value.trim() || person.kelas;
  } else {
    personId = pendingScan ? pendingScan.personId : Number($('#entryPerson').value);
    person = db.ustadz.find(x => x.id === personId);
  }
  if (!person) return toast('Pilih nama terlebih dahulu', 'err');
  if (pendingScan && pendingScan.t !== scanMode) return toast('Mode kehadiran tidak sesuai dengan QR', 'err');
  const kegiatan = isSantri ? $('#entryActivity').value : '';
  if (isSantri && !kegiatan) return toast('Pilih jenis kegiatan terlebih dahulu', 'err');
  const at = pendingScan ? pendingScan.time : new Date();
  const record = {
    id: Math.max(0, ...db.kehadiran.map(item => Number(item.id) || 0)) + 1,
    t: scanMode,
    personId,
    ...(isSantri ? { nama: person.nama, kelas: studentClass } : {}),
    kegiatan,
    kitab: isSantri ? $('#entryKitab').value.trim() : '',
    tgl: localDate(at),
    jam: localTime(at),
    keterangan: $('#entryStatus').value,
    qrCode: pendingScan ? pendingScan.qrCode : '',
    clientId: pendingScan ? (pendingScan.clientId || createAttendanceClientId()) : createAttendanceClientId()
  };
  if (pendingScan) pendingScan.clientId = record.clientId;
  try {
    record.id = await insertCloudAttendance(record);
  } catch (error) {
    console.error('Kehadiran gagal disimpan ke Supabase:', error);
    return toast('Absensi belum tersimpan. Periksa koneksi dan sesi Supabase, lalu coba lagi.', 'err');
  }
  db.kehadiran = db.kehadiran.filter(item => Number(item.id) !== Number(record.id) && item.clientId !== record.clientId);
  db.kehadiran.push(record);
  save();
  toast('Kehadiran ' + person.nama + ' berhasil disimpan dan disinkronkan');
  pendingScan = null;
  entryPersonId = ''; entryStudentName = ''; entryStudentClass = '';
  go('scan');
}

// -- Kartu ID
function kartu(x, type) {
  const isSantri = type === 's', code = isSantri ? x.nis : x.kode, key = `${type}-${x.id}`;
  const extra = isSantri ? `Kelas ${esc(x.kelas)} · ${esc(x.asal)}` : `${esc(x.jenis)} · Kode ${esc(code)}`;
  const footer = isSantri ? `NIS ${esc(code)} · KARTU SANTRI` : `KODE ${esc(code)} · KARTU ${esc(x.jenis.toUpperCase())}`;
  return `<div><div class="idc" id="c-${key}"><div class="hd"><span class="logo">${db.settings.logo ? `<img src="${db.settings.logo}">` : '🕌'}</span><span class="brand-card-title"><small lang="ar" dir="rtl">${PONDOK_ARABIC_NAME}</small>${esc(db.settings.nama)}</span></div>${av(x)}<h4>${esc(x.nama)}</h4><p>${extra}</p><div class="qr" id="q-${key}" data-qr-text="${esc(code)}"></div><div class="ft">${footer}</div></div>
  <button class="btn gold sm noprint" style="margin-top:6px" onclick="dlCard('c-${key}','kartu-${code}')">⬇ Unduh PNG</button></div>`;
}
PAGES.kartu = () => `<div class="card"><div class="bar noprint" style="margin-bottom:14px"><span class="seg">
  <button class="${kartuJenis === 's' ? 'on' : ''}" style="${kartuJenis === 's' ? 'background:var(--g)' : ''}" aria-pressed="${kartuJenis === 's'}" onclick="kartuJenis='s';go('kartu')">Kartu ID Santri</button>
  <button class="${kartuJenis === 'u' ? 'on' : ''}" style="${kartuJenis === 'u' ? 'background:var(--g)' : ''}" aria-pressed="${kartuJenis === 'u'}" onclick="kartuJenis='u';go('kartu')">Ustadz &amp; Ustadzah</button>
  </span><button class="btn" onclick="printCards()">🖨 Cetak Semua</button></div>
  <h3>${kartuJenis === 's' ? 'Kartu ID Santri' : 'Kartu ID Ustadz/Ustadzah'}</h3>
  <div class="cards">${(kartuJenis === 's' ? mySantri().map(x => kartu(x, 's')) : db.ustadz.map(x => kartu(x, 'u'))).join('')}</div></div>`;
AFTER.kartu = () => {
  if (cardQrObserver) cardQrObserver.disconnect();
  const targets = document.querySelectorAll('#view .idc .qr');
  if (window.matchMedia('(max-width: 800px)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        renderCardQr(entry.target);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '180px 0px' });
    cardQrObserver = observer;
    targets.forEach(target => cardQrObserver.observe(target));
  } else {
    targets.forEach(renderCardQr);
  }
};
function renderCardQr(target) {
  if (target.dataset.qrRendered === 'true') return;
  new QRCode(target, { text: target.dataset.qrText, width: 90, height: 90 });
  target.dataset.qrRendered = 'true';
}
function renderAllCardQrs() {
  if (cardQrObserver) cardQrObserver.disconnect();
  cardQrObserver = null;
  document.querySelectorAll('#view .idc .qr').forEach(renderCardQr);
}
function printCards() { renderAllCardQrs(); print(); }
function dlCard(id, filename) {
  const card = $('#' + id), qr = card.querySelector('.qr');
  if (qr) renderCardQr(qr);
  html2canvas(card, { scale: 3, useCORS: true }).then(rendered => {
    const output = document.createElement('canvas');
    output.width = Math.round(5.3 * 96 / 2.54);
    output.height = Math.round(9 * 96 / 2.54);
    const context = output.getContext('2d');
    if (!context) throw new Error('Canvas 2D context is unavailable');
    context.drawImage(rendered, 0, 0, output.width, output.height);
    const a = document.createElement('a');
    a.href = output.toDataURL('image/png');
    a.download = filename + '.png';
    a.click();
  }).catch(error => {
    console.error('Kartu gagal diunduh:', error);
    toast('Gambar kartu gagal diunduh', 'err');
  });
}

// -- Profil & pengaturan
PAGES.profil = () => `<div class="card"><h3>Ganti Password</h3><div class="bar"><input id="pl" type="password" placeholder="Password lama"><input id="pb" type="password" placeholder="Password baru (min. 6)"><button class="btn" onclick="chPw()">Simpan</button></div></div>
 ${admin() ? `<div class="card"><h3>Pengaturan Pondok</h3><div class="bar"><input id="sn" value="${esc(db.settings.nama)}"><button class="btn" onclick="db.settings.nama=$('#sn').value;save();brandUI();toast('Nama disimpan')">Simpan nama</button></div>
 <p style="margin:12px 0 4px"><b>Logo pondok</b></p><input type="file" accept="image/*" onchange="readImg(this,d=>{db.settings.logo=d;save();brandUI();toast('Logo diganti')},200)">
 <p class="muted" style="margin-top:14px">Data aplikasi tersimpan di browser ini; profil santri dan absensi tersinkron melalui Supabase. <a href="#" onclick="if(confirm('Reset semua data ke contoh?')){localStorage.removeItem(KEY);logout()}">Reset data contoh</a></p></div>` : ''}`;
async function chPw() {
  const oldPassword = $('#pl').value, newPassword = $('#pb').value;
  if (newPassword.length < 6) return toast('Password baru minimal 6 karakter', 'err');
  if (admin()) {
    if (cloudAuthRole !== 'admin') return toast('Sesi Admin Supabase tidak aktif', 'err');
    let result;
    try {
      result = await cloudClient.auth.signInWithPassword({ email: SUPABASE_ADMIN_EMAIL, password: oldPassword });
    } catch (error) {
      console.error('Verifikasi password Admin gagal:', error);
      return toast('Tidak dapat menghubungi Supabase', 'err');
    }
    if (result.error) return toast('Password lama salah', 'err');
    const { error } = await cloudClient.auth.updateUser({ password: newPassword });
    if (error) {
      console.error('Password Admin gagal diperbarui:', error);
      return toast('Password gagal diperbarui', 'err');
    }
    $('#pl').value = $('#pb').value = '';
    return toast('Password Admin Supabase berhasil diganti');
  }
  if (me.p !== oldPassword) return toast('Password lama salah', 'err');
  me.p = newPassword; save(); $('#pl').value = $('#pb').value = ''; toast('Password diganti');
}

/* ===== INIT ===== */
function setupLoginScrollReveal() {
  if (!window.matchMedia('(max-width: 900px)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll(
    '#login .brand-lockup, #login .brand-copy, #login .brand-foot, #login .welcome, #login .role-field, #login .login-content > label, #login .login-submit'
  );
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

  targets.forEach(target => {
    target.classList.add('scroll-reveal');
    observer.observe(target);
  });
}

function setupPageScrollReveal() {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  pageRevealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });

  pageRevealMutationObserver = new MutationObserver(observePageContent);
  pageRevealMutationObserver.observe($('#view'), { childList: true, subtree: true });
  observePageContent();
}

function observePageContent() {
  if (!pageRevealObserver) return;
  const targets = new Set(document.querySelectorAll(
    '#view > *, #view .stat, #view table tr, #view .attendance-form > *'
  ));

  pageRevealTargets.forEach(target => {
    if (!targets.has(target)) {
      pageRevealObserver.unobserve(target);
      pageRevealTargets.delete(target);
    }
  });
  targets.forEach((target, index) => {
    if (pageRevealTargets.has(target)) return;
    target.classList.add('scroll-reveal');
    target.style.setProperty('--reveal-delay', `${Math.min(index * 45, 270)}ms`);
    pageRevealTargets.add(target);
    pageRevealObserver.observe(target);
  });
}

brandUI();
setupLoginScrollReveal();
setupPageScrollReveal();
async function restoreSession() {
  const storedUser = sessionStorage.getItem('me');
  if (!storedUser) return;
  if (storedUser === 'admin' || storedUser === 'ustadz' || storedUser === 'wali santri') {
    if (!cloudClient) {
      sessionStorage.removeItem('me');
      return toast('Koneksi Supabase tidak tersedia. Login ulang diperlukan.', 'err');
    }
    const role = storedUser === 'wali santri' ? 'wali' : storedUser;
    try {
      const { data, error } = await cloudClient.auth.getSession();
      if (error) throw error;
      const authUser = data.session && data.session.user;
      if (!authUser || !authUser.email ||
        (role === 'admin' && authUser.email.toLowerCase() !== SUPABASE_ADMIN_EMAIL) ||
        (role === 'ustadz' && authUser.email.toLowerCase() !== SUPABASE_USTADZ_EMAIL) ||
        (role === 'wali' && authUser.email.toLowerCase() !== SUPABASE_WALI_EMAIL)) {
        sessionStorage.removeItem('me');
        return;
      }
      const access = await getCloudAccess(authUser.id);
      if (!access || access.app_role !== role) {
        sessionStorage.removeItem('me');
        await cloudClient.auth.signOut({ scope: 'local' });
        return;
      }
      cloudAuthRole = role;
      cloudAuthUserId = authUser.id;
      await syncSantriProfiles();
      await syncAttendanceRecords();
      const user = role === 'admin'
        ? { u: 'admin', role, nama: 'Administrator Pondok' }
        : role === 'ustadz'
          ? { u: 'ustadz', role, nama: access.display_name || (authUser.user_metadata || {}).full_name || 'Ustadz/Ustadzah' }
          : { u: 'wali santri', role, nama: access.display_name || 'Wali Santri' };
      start(user);
      watchCloudAttendance();
    } catch (error) {
      console.error('Sesi Supabase gagal dipulihkan:', error);
      sessionStorage.removeItem('me');
      await cloudClient.auth.signOut({ scope: 'local' });
      cloudAuthRole = ''; cloudAuthUserId = '';
      toast('Gagal memuat data bersama. Login kembali setelah memeriksa koneksi Supabase.', 'err');
    }
    return;
  }
  const user = db.users.find(item => item.u === storedUser);
  if (user && MENU.some(item => item[3].includes(user.role))) start(user);
  else sessionStorage.removeItem('me');
}
restoreSession();
