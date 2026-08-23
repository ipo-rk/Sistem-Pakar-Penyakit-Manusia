/* =========================================================
   SI-PAKAR — shared UI helpers (Alpine stores, dark mode,
   toasts & confirms via SweetAlert2, tiny auth mock)
   ========================================================= */

/* ---- Dark mode: apply before paint to avoid flash ---- */
(function initTheme(){
  const saved = localStorage.getItem('sp_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const dark = saved ? saved === 'dark' : prefersDark;
  document.documentElement.classList.toggle('dark', dark);
})();

function toggleTheme(){
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('sp_theme', isDark ? 'dark' : 'light');
}

/* ---- Toast / confirm helpers (SweetAlert2) ---- */
const spToast = (title, icon='success') => {
  Swal.fire({
    toast:true, position:'top-end', icon, title,
    showConfirmButton:false, timer:2200, timerProgressBar:true,
    background: document.documentElement.classList.contains('dark') ? '#1e293b' : '#ffffff',
    color: document.documentElement.classList.contains('dark') ? '#e2e8f0' : '#0f172a',
  });
};

const spConfirm = async (opts) => {
  const dark = document.documentElement.classList.contains('dark');
  const res = await Swal.fire({
    title: opts.title || 'Anda yakin?',
    text: opts.text || '',
    icon: opts.icon || 'warning',
    showCancelButton:true,
    confirmButtonText: opts.confirmText || 'Ya, lanjutkan',
    cancelButtonText: opts.cancelText || 'Batal',
    confirmButtonColor: opts.danger ? '#dc2626' : '#2563eb',
    cancelButtonColor: '#94a3b8',
    background: dark ? '#1e293b' : '#ffffff',
    color: dark ? '#e2e8f0' : '#0f172a',
    reverseButtons:true,
    customClass:{ popup:'rounded-2xl' }
  });
  return res.isConfirmed;
};

/* ---- Tiny auth mock (front-end only, for demo flow) ---- */
function spLogin(name, role){
  localStorage.setItem('sp_session', JSON.stringify({name, role, at:Date.now()}));
}
function spSession(){ return JSON.parse(localStorage.getItem('sp_session') || 'null'); }
function spLogout(){ localStorage.removeItem('sp_session'); }

/* ---- Cetak / PDF: paksa tampilan terang & konsisten saat mencetak,
   apa pun mode tema yang sedang aktif, lalu kembalikan setelah selesai.
   Ini membuat hasil cetak akurat (kontras jelas di atas kertas putih)
   dan tetap realtime karena hanya menyentuh kelas tema, bukan data. ---- */
(function setupPrintHandling(){
  window.addEventListener('beforeprint', () => {
    document.documentElement.dataset.spWasDark = document.documentElement.classList.contains('dark') ? '1' : '0';
    document.documentElement.classList.remove('dark');
  });
  window.addEventListener('afterprint', () => {
    if(document.documentElement.dataset.spWasDark === '1'){
      document.documentElement.classList.add('dark');
    }
    delete document.documentElement.dataset.spWasDark;
  });
})();

/* ---- Alpine global store: sidebar + app shell ---- */
document.addEventListener('alpine:init', () => {
  Alpine.store('ui', {
    sidebarOpen: window.innerWidth >= 1024,
    dark: document.documentElement.classList.contains('dark'),
    toggleSidebar(){ this.sidebarOpen = !this.sidebarOpen; },
    toggleDark(){ toggleTheme(); this.dark = document.documentElement.classList.contains('dark'); },
  });
});

/* ---- helpers ---- */
function fmtPercent(cf){ return Math.round(cf*100) + '%'; }
function fmtDate(iso){
  const d = new Date(iso);
  return d.toLocaleDateString('id-ID', {day:'2-digit', month:'2-digit', year:'numeric'});
}
function badgeColor(cf){
  if(cf >= 0.75) return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400';
  if(cf >= 0.5) return 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400';
  return 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400';
}
