/* =========================================================
   SI-PAKAR — Seed data & Certainty Factor inference engine
   Data disimpan di localStorage agar CRUD di panel Admin
   terasa nyata di seluruh halaman (persist antar reload).
   ========================================================= */

const SEED_PENYAKIT = [
  {kode:'P001', nama:'ISPA', kategori:'Pernapasan', deskripsi:'Infeksi Saluran Pernapasan Akut, peradangan pada saluran napas bagian atas.', penyebab:'Virus atau bakteri yang menyerang saluran pernapasan.', solusi:'Istirahat cukup, minum air hangat, obat pereda gejala, dan konsultasi ke dokter bila memburuk.'},
  {kode:'P002', nama:'Influenza', kategori:'Pernapasan', deskripsi:'Infeksi virus yang menyerang sistem pernapasan dengan gejala sistemik.', penyebab:'Virus influenza tipe A, B, atau C.', solusi:'Istirahat total, cukup cairan, obat penurun demam, vaksinasi tahunan sebagai pencegahan.'},
  {kode:'P003', nama:'Faringitis', kategori:'Pernapasan', deskripsi:'Peradangan pada faring (tenggorokan) yang menyebabkan nyeri saat menelan.', penyebab:'Infeksi virus atau bakteri Streptococcus.', solusi:'Kumur air garam hangat, hindari makanan iritatif, antibiotik jika bakterial (resep dokter).'},
  {kode:'P004', nama:'Gastritis', kategori:'Pencernaan', deskripsi:'Peradangan pada dinding lambung yang menimbulkan nyeri ulu hati.', penyebab:'Pola makan tidak teratur, infeksi H. pylori, konsumsi asam/pedas berlebih.', solusi:'Makan teratur porsi kecil, hindari makanan pedas & asam, obat penurun asam lambung.'},
  {kode:'P005', nama:'Diare', kategori:'Pencernaan', deskripsi:'Buang air besar dengan konsistensi cair lebih dari 3 kali sehari.', penyebab:'Infeksi bakteri, virus, atau parasit pada saluran cerna.', solusi:'Perbanyak cairan & oralit, hindari makanan pemicu, konsultasi jika disertai darah/demam tinggi.'},
  {kode:'P006', nama:'Tifus', kategori:'Pencernaan', deskripsi:'Infeksi sistemik akibat bakteri Salmonella typhi pada saluran cerna.', penyebab:'Bakteri Salmonella typhi melalui makanan/minuman tercemar.', solusi:'Istirahat total, antibiotik sesuai resep, asupan makanan lunak bergizi.'},
  {kode:'P007', nama:'Demam Berdarah Dengue', kategori:'Infeksi', deskripsi:'Infeksi virus dengue yang ditularkan nyamuk Aedes aegypti.', penyebab:'Virus dengue melalui gigitan nyamuk Aedes aegypti.', solusi:'Perbanyak cairan, pantau trombosit, segera ke fasilitas kesehatan bila muncul tanda bahaya.'},
  {kode:'P008', nama:'Migrain', kategori:'Neurologi', deskripsi:'Nyeri kepala berdenyut yang umumnya terjadi pada satu sisi kepala.', penyebab:'Faktor genetik, hormonal, stres, atau pemicu makanan tertentu.', solusi:'Istirahat di ruang gelap & tenang, hindari pemicu, obat pereda nyeri sesuai anjuran.'},
  {kode:'P009', nama:'Hipertensi', kategori:'Kardiovaskular', deskripsi:'Tekanan darah tinggi yang persisten di atas batas normal.', penyebab:'Pola makan tinggi garam, obesitas, stres, faktor keturunan.', solusi:'Diet rendah garam, olahraga teratur, pemantauan tekanan darah rutin, obat sesuai resep.'},
  {kode:'P010', nama:'Diabetes Melitus', kategori:'Metabolik', deskripsi:'Gangguan metabolik dengan kadar gula darah tinggi kronis.', penyebab:'Resistensi insulin atau produksi insulin tidak mencukupi.', solusi:'Kontrol pola makan & gula darah rutin, olahraga, terapi/obat sesuai anjuran dokter.'},
  {kode:'P011', nama:'Asma', kategori:'Pernapasan', deskripsi:'Peradangan kronis saluran napas yang menyebabkan sesak berulang.', penyebab:'Alergen, udara dingin, aktivitas fisik, faktor genetik.', solusi:'Hindari pemicu, gunakan inhaler sesuai anjuran, kontrol rutin ke dokter paru.'},
  {kode:'P012', nama:'Bronkitis', kategori:'Pernapasan', deskripsi:'Peradangan pada saluran bronkus yang menyebabkan batuk berdahak.', penyebab:'Infeksi virus, paparan asap rokok/polusi.', solusi:'Perbanyak istirahat & cairan, hindari asap rokok, obat batuk sesuai anjuran.'},
  {kode:'P013', nama:'Dermatitis', kategori:'Kulit', deskripsi:'Peradangan kulit yang menyebabkan kemerahan, gatal, dan iritasi.', penyebab:'Alergen, iritan kimia, atau faktor genetik (atopik).', solusi:'Hindari pemicu alergen, gunakan pelembap, salep sesuai anjuran dokter kulit.'},
  {kode:'P014', nama:'Tinea (Kurap)', kategori:'Kulit', deskripsi:'Infeksi jamur pada kulit yang membentuk bercak melingkar gatal.', penyebab:'Infeksi jamur dermatofita, kontak dengan penderita/hewan.', solusi:'Jaga kulit tetap kering & bersih, obat antijamur topikal, hindari berbagi handuk/pakaian.'},
  {kode:'P015', nama:'Konjungtivitis', kategori:'Mata', deskripsi:'Peradangan pada selaput bening mata (konjungtiva) yang membuat mata merah.', penyebab:'Infeksi virus, bakteri, atau reaksi alergi.', solusi:'Kompres dingin, jaga kebersihan tangan & mata, obat tetes sesuai anjuran dokter.'},
  {kode:'P016', nama:'HIV & AIDS', kategori:'Infeksi', deskripsi:'Infeksi virus HIV (Human Immunodeficiency Virus) yang melemahkan sistem kekebalan tubuh dan dapat berkembang menjadi AIDS bila tidak ditangani.', penyebab:'Penularan virus HIV melalui hubungan seksual berisiko, jarum suntik tidak steril, transfusi darah tercemar, atau dari ibu ke anak saat kehamilan/persalinan/menyusui.', solusi:'Segera lakukan tes HIV di fasilitas kesehatan, mulai terapi antiretroviral (ARV) seumur hidup sesuai anjuran dokter, terapkan pola hidup sehat, dan hindari perilaku berisiko penularan.'},
  {kode:'P017', nama:'Tuberkulosis (TBC)', kategori:'Pernapasan', deskripsi:'Infeksi bakteri Mycobacterium tuberculosis yang umumnya menyerang paru-paru dan mudah menular lewat udara.', penyebab:'Bakteri Mycobacterium tuberculosis yang menular melalui percikan dahak (droplet) penderita saat batuk atau bersin.', solusi:'Periksa dahak dan/atau rontgen dada, jalani pengobatan OAT (Obat Anti Tuberkulosis) secara rutin dan tuntas minimal 6 bulan sesuai anjuran dokter, jaga ventilasi rumah, dan gunakan masker untuk mencegah penularan.'},
  {kode:'P018', nama:'Malaria', kategori:'Infeksi', deskripsi:'Infeksi parasit Plasmodium yang ditularkan melalui gigitan nyamuk Anopheles betina, ditandai demam berkala/menggigil.', penyebab:'Parasit Plasmodium yang masuk ke aliran darah melalui gigitan nyamuk Anopheles betina yang terinfeksi.', solusi:'Periksa darah (apusan darah tepi/RDT) untuk memastikan jenis parasit, minum obat antimalaria sesuai resep dokter hingga tuntas, serta gunakan kelambu dan losion anti nyamuk sebagai pencegahan.'},
];

const SEED_GEJALA = [
  {kode:'G001', nama:'Demam'},
  {kode:'G002', nama:'Batuk'},
  {kode:'G003', nama:'Pilek'},
  {kode:'G004', nama:'Sakit tenggorokan'},
  {kode:'G005', nama:'Sakit kepala'},
  {kode:'G006', nama:'Nyeri otot & sendi'},
  {kode:'G007', nama:'Lemas / mudah lelah'},
  {kode:'G008', nama:'Mual'},
  {kode:'G009', nama:'Muntah'},
  {kode:'G010', nama:'Nyeri ulu hati'},
  {kode:'G011', nama:'Diare'},
  {kode:'G012', nama:'Perut kembung'},
  {kode:'G013', nama:'Nafsu makan menurun'},
  {kode:'G014', nama:'Ruam kulit'},
  {kode:'G015', nama:'Gatal pada kulit'},
  {kode:'G016', nama:'Bercak merah melingkar'},
  {kode:'G017', nama:'Mata merah'},
  {kode:'G018', nama:'Mata berair & gatal'},
  {kode:'G019', nama:'Sesak napas'},
  {kode:'G020', nama:'Dada terasa berat'},
  {kode:'G021', nama:'Nyeri kepala berdenyut sebelah'},
  {kode:'G022', nama:'Sensitif terhadap cahaya'},
  {kode:'G023', nama:'Tekanan darah tinggi'},
  {kode:'G024', nama:'Sering haus & buang air kecil'},
  {kode:'G025', nama:'Bintik merah di kulit'},
  {kode:'G026', nama:'Nyeri di belakang mata'},
  {kode:'G027', nama:'Penurunan berat badan drastis tanpa sebab jelas'},
  {kode:'G028', nama:'Keringat malam berlebihan'},
  {kode:'G029', nama:'Pembengkakan kelenjar getah bening'},
  {kode:'G030', nama:'Sariawan / infeksi jamur berulang di mulut'},
  {kode:'G031', nama:'Diare kronis (lebih dari sebulan)'},
  {kode:'G032', nama:'Riwayat perilaku/paparan berisiko penularan HIV'},
  {kode:'G033', nama:'Batuk berkepanjangan (lebih dari 2 minggu)'},
  {kode:'G034', nama:'Batuk berdarah'},
  {kode:'G035', nama:'Demam tinggi berkala disertai menggigil'},
  {kode:'G036', nama:'Berkeringat dingin'},
];

/* Rule / Basis Pengetahuan: kode_penyakit -> [{gejala, cf}] */
const SEED_RULES = {
  P001:[{g:'G001',cf:.8},{g:'G002',cf:.9},{g:'G003',cf:.7},{g:'G004',cf:.8},{g:'G007',cf:.5}],
  P002:[{g:'G001',cf:.9},{g:'G006',cf:.8},{g:'G007',cf:.8},{g:'G005',cf:.6},{g:'G002',cf:.6}],
  P003:[{g:'G004',cf:.9},{g:'G001',cf:.6},{g:'G002',cf:.5},{g:'G013',cf:.4}],
  P004:[{g:'G010',cf:.9},{g:'G008',cf:.7},{g:'G012',cf:.7},{g:'G013',cf:.6},{g:'G009',cf:.5}],
  P005:[{g:'G011',cf:.9},{g:'G008',cf:.6},{g:'G012',cf:.6},{g:'G007',cf:.5},{g:'G001',cf:.4}],
  P006:[{g:'G001',cf:.8},{g:'G013',cf:.7},{g:'G007',cf:.7},{g:'G010',cf:.5},{g:'G011',cf:.4}],
  P007:[{g:'G001',cf:.9},{g:'G025',cf:.8},{g:'G026',cf:.6},{g:'G006',cf:.6},{g:'G007',cf:.6}],
  P008:[{g:'G021',cf:.9},{g:'G022',cf:.7},{g:'G008',cf:.5},{g:'G005',cf:.6}],
  P009:[{g:'G023',cf:.9},{g:'G005',cf:.5},{g:'G007',cf:.4}],
  P010:[{g:'G024',cf:.9},{g:'G007',cf:.6},{g:'G013',cf:.4}],
  P011:[{g:'G019',cf:.9},{g:'G020',cf:.7},{g:'G002',cf:.5}],
  P012:[{g:'G002',cf:.8},{g:'G020',cf:.6},{g:'G019',cf:.5},{g:'G001',cf:.4}],
  P013:[{g:'G014',cf:.9},{g:'G015',cf:.8}],
  P014:[{g:'G016',cf:.9},{g:'G015',cf:.7},{g:'G014',cf:.5}],
  P015:[{g:'G017',cf:.9},{g:'G018',cf:.8},{g:'G015',cf:.4}],
  P016:[{g:'G032',cf:.9},{g:'G027',cf:.8},{g:'G028',cf:.7},{g:'G029',cf:.7},{g:'G030',cf:.7},{g:'G031',cf:.6},{g:'G007',cf:.6},{g:'G001',cf:.5}],
  P017:[{g:'G033',cf:.9},{g:'G034',cf:.8},{g:'G028',cf:.7},{g:'G027',cf:.7},{g:'G007',cf:.6},{g:'G001',cf:.5},{g:'G020',cf:.5}],
  P018:[{g:'G035',cf:.9},{g:'G036',cf:.7},{g:'G006',cf:.6},{g:'G005',cf:.6},{g:'G008',cf:.5},{g:'G009',cf:.5},{g:'G007',cf:.6}],
};

const CF_OPTIONS = [
  {label:'Tidak', value:0},
  {label:'Tidak yakin', value:.2},
  {label:'Sedikit yakin', value:.4},
  {label:'Cukup yakin', value:.6},
  {label:'Yakin', value:.8},
  {label:'Sangat yakin', value:1.0},
];

/* ---------- localStorage helpers ---------- */
function seedIfEmpty(){
  if(!localStorage.getItem('sp_penyakit')) localStorage.setItem('sp_penyakit', JSON.stringify(SEED_PENYAKIT));
  if(!localStorage.getItem('sp_gejala')) localStorage.setItem('sp_gejala', JSON.stringify(SEED_GEJALA));
  if(!localStorage.getItem('sp_rules')) localStorage.setItem('sp_rules', JSON.stringify(SEED_RULES));
  if(!localStorage.getItem('sp_users')) localStorage.setItem('sp_users', JSON.stringify([
    {nama:'Andi Saputra', email:'andi@mail.com', status:'Aktif'},
    {nama:'Bunga Lestari', email:'bunga@mail.com', status:'Aktif'},
    {nama:'Citra Dewi', email:'citra@mail.com', status:'Nonaktif'},
    {nama:'Dimas Prayoga', email:'dimas@mail.com', status:'Aktif'},
  ]));
  if(!localStorage.getItem('sp_riwayat')){
    const today = new Date();
    const d = (n)=>{const t=new Date(today); t.setDate(t.getDate()-n); return t.toISOString().slice(0,10);};
    localStorage.setItem('sp_riwayat', JSON.stringify([
      {id:1, user:'Andi Saputra', userEmail:'andi@mail.com', tanggal:d(0), penyakit:'ISPA', cf:0.87, gejala:[{nama:'Demam',cf:.8},{nama:'Batuk',cf:1},{nama:'Pilek',cf:.6}]},
      {id:2, user:'Andi Saputra', userEmail:'andi@mail.com', tanggal:d(4), penyakit:'Gastritis', cf:0.76, gejala:[{nama:'Nyeri ulu hati',cf:1},{nama:'Mual',cf:.6},{nama:'Perut kembung',cf:.6}]},
      {id:3, user:'Bunga Lestari', userEmail:'bunga@mail.com', tanggal:d(9), penyakit:'Influenza', cf:0.82, gejala:[{nama:'Demam',cf:1},{nama:'Nyeri otot & sendi',cf:.8},{nama:'Lemas / mudah lelah',cf:.8}]},
    ]));
  }
}
function getData(key){ return JSON.parse(localStorage.getItem(key) || '[]'); }
function getObj(key){ return JSON.parse(localStorage.getItem(key) || '{}'); }
function setData(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

/* ---------- Sesi login (dipakai bersama oleh app.js) ---------- */
function spSession(){ return JSON.parse(localStorage.getItem('sp_session') || 'null'); }

/* ---------- Sinkronisasi Admin <-> Pengguna ----------
   - sp_users   : daftar akun pengguna (dikelola admin, bertambah otomatis saat registrasi)
   - sp_riwayat : setiap entri konsultasi disertai userEmail agar bisa
                  difilter per akun, sekaligus tetap terlihat menyeluruh
                  oleh admin (laporan & dashboard admin).
   ------------------------------------------------------- */

/* Riwayat milik akun yang sedang login (dipakai di halaman pengguna) */
function getRiwayatUser(){
  const s = spSession();
  if(!s) return [];
  const all = getData('sp_riwayat');
  return all.filter(r => (r.userEmail || '').toLowerCase() === (s.email||'').toLowerCase());
}

/* Daftar pengguna + jumlah konsultasi dihitung otomatis dari sp_riwayat,
   sehingga selalu akurat walau riwayat bertambah dari halaman Konsultasi. */
function getUsersWithStats(){
  const users = getData('sp_users');
  const riwayat = getData('sp_riwayat');
  return users.map(u => ({
    ...u,
    konsultasi: riwayat.filter(r => (r.userEmail||'').toLowerCase() === (u.email||'').toLowerCase()).length
  }));
}

/* Cari / pastikan akun pengguna ada di sp_users (dipakai saat registrasi & login) */
function findUser(email){
  return getData('sp_users').find(u => u.email.toLowerCase() === (email||'').toLowerCase());
}
function upsertUser(nama, email){
  const users = getData('sp_users');
  const i = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
  if(i > -1){ users[i].nama = nama; }
  else { users.push({nama, email, status:'Aktif'}); }
  setData('sp_users', users);
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

/* ---------- Guard halaman ----------
   Dipanggil di setiap halaman terproteksi: requireAuth('user') / requireAuth('admin').
   Otomatis redirect ke index.html bila belum login atau salah role,
   dan mendeteksi apakah halaman berada di dalam folder admin/. */
function requireAuth(role){
  const s = spSession();
  const inAdmin = location.pathname.replace(/\\/g,'/').includes('/admin/');
  const loginPath = inAdmin ? '../index.html' : 'index.html';
  if(!s || s.role !== role){
    window.location.href = loginPath;
  }
}

/* ---------- Migrasi data (agar browser yang sudah punya data lama
   tetap otomatis mendapatkan penyakit/gejala/rule baru tanpa
   kehilangan data yang sudah pernah ditambah/diubah oleh admin) ---------- */
function migrateData(){
  let changed = false;

  const penyakit = getData('sp_penyakit');
  SEED_PENYAKIT.forEach(sp=>{
    if(!penyakit.find(p=>p.kode===sp.kode)){ penyakit.push({...sp}); changed = true; }
  });
  if(changed) setData('sp_penyakit', penyakit);

  changed = false;
  const gejala = getData('sp_gejala');
  SEED_GEJALA.forEach(sg=>{
    if(!gejala.find(g=>g.kode===sg.kode)){ gejala.push({...sg}); changed = true; }
  });
  if(changed) setData('sp_gejala', gejala);

  changed = false;
  const rules = getObj('sp_rules');
  Object.keys(SEED_RULES).forEach(kode=>{
    if(!rules[kode]){ rules[kode] = SEED_RULES[kode].map(r=>({...r})); changed = true; }
  });
  if(changed) setData('sp_rules', rules);
}

/* ---------- Certainty Factor engine ----------
   CF[H,E] = CF_pakar * CF_user
   Kombinasi berurutan (sequential combine):
   cfcombine(cf1,cf2) =
     cf1 + cf2*(1-cf1)                 jika cf1,cf2 > 0
     cf1 + cf2*(1+cf1)                 jika cf1,cf2 < 0
     (cf1+cf2) / (1 - min(|cf1|,|cf2|))  jika berlawanan tanda
------------------------------------------------ */
function combineCF(cf1, cf2){
  if(cf1 >= 0 && cf2 >= 0) return cf1 + cf2*(1-cf1);
  if(cf1 < 0 && cf2 < 0) return cf1 + cf2*(1+cf1);
  return (cf1+cf2) / (1 - Math.min(Math.abs(cf1), Math.abs(cf2)));
}

/* jawaban: {G001: 0.8, G002: 1.0, ...} (hanya gejala yang dijawab > 0 disertakan) */
function runInference(jawaban){
  const rules = getObj('sp_rules');
  const penyakitList = getData('sp_penyakit');
  const gejalaList = getData('sp_gejala');
  const gMap = {}; gejalaList.forEach(g=> gMap[g.kode]=g.nama);

  const hasil = [];
  Object.keys(rules).forEach(kodeP=>{
    let cfCombined = null;
    const detail = [];
    rules[kodeP].forEach(r=>{
      const cfUser = jawaban[r.g];
      if(cfUser === undefined || cfUser <= 0) return;
      const cfGejala = r.cf * cfUser; // CF[H,E] = cfPakar * cfUser
      detail.push({gejala:gMap[r.g], cfPakar:r.cf, cfUser, cfGejala});
      cfCombined = (cfCombined === null) ? cfGejala : combineCF(cfCombined, cfGejala);
    });
    if(cfCombined !== null && cfCombined > 0){
      const p = penyakitList.find(x=>x.kode===kodeP);
      hasil.push({...p, cf:cfCombined, persen:Math.round(cfCombined*100), detail});
    }
  });
  hasil.sort((a,b)=> b.cf - a.cf);
  return hasil;
}

seedIfEmpty();
migrateData();
