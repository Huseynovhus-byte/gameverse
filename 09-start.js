/* =====================================================
   09-start.js
   Tətbiqin başlanğıcı: tema, verilənləri yüklə,
   əvvəlki sessiyanı bərpa et
   ===================================================== */

// Saxlanmış temanı tətbiq et (yoxdursa 'dark')
document.documentElement.dataset.theme = (() => {
  try { return localStorage.getItem('gv_t'); } catch (e) {}
})() || 'dark';

// Verilənləri yüklə və köhnə məlumatı yenilə
load();
migrate();

// Əvvəl daxil olmuş istifadəçi varsa avtomatik daxil et
try {
  const s = localStorage.getItem('gv_s');
  const u = s && U(s);

  if (u && !u.bot) enter(u);
  else R();
} catch (e) {
  R();
}
