// Tombol EN/ID: ingat pilihan bahasa, lalu buka halaman bahasa lain tepat di bagian
// yang sedang dilihat (bukan di #hash lama dari menu, yang membuat halaman bergulir sendiri).
const KUNCI_POSISI = 'agrosync-posisi';

const bagianTerlihat = () => {
  if (scrollY < 40) return null;
  const batas = 80;
  let pilih = null;
  document.querySelectorAll('header[id], section[id], footer[id]').forEach((el) => {
    if (el.getBoundingClientRect().top <= batas) pilih = el;
  });
  return pilih ? { id: pilih.id, dy: Math.round(-pilih.getBoundingClientRect().top) } : { id: null, dy: Math.round(scrollY) };
};

document.querySelectorAll('[data-bahasa]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  try { localStorage.setItem('agrosync-bahasa', a.dataset.bahasa); } catch (_) { /* tidak apa-apa */ }
  try {
    const pos = bagianTerlihat();
    if (pos) sessionStorage.setItem(KUNCI_POSISI, JSON.stringify(pos));
    else sessionStorage.removeItem(KUNCI_POSISI);
  } catch (_) { /* tidak apa-apa */ }
  location.href = a.getAttribute('href');
}));

(() => {
  let pos = null;
  try {
    pos = JSON.parse(sessionStorage.getItem(KUNCI_POSISI) || 'null');
    sessionStorage.removeItem(KUNCI_POSISI);
  } catch (_) { /* tidak apa-apa */ }
  if (!pos) return;
  const pulihkan = () => {
    const el = pos.id && document.getElementById(pos.id);
    const y = el ? el.getBoundingClientRect().top + scrollY + pos.dy : pos.dy;
    const html = document.documentElement;
    const lama = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    scrollTo(0, y);
    html.style.scrollBehavior = lama;
  };
  pulihkan();
  addEventListener('load', pulihkan, { once: true });
})();
