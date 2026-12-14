/* ------------------------------------------------------------ Ganti bahasa (Inggris di /, Indonesia di /id/)
   Pilihan disimpan supaya kunjungan berikutnya langsung ke bahasa itu; posisi bagian (#hash) ikut dibawa. */
document.querySelectorAll('[data-bahasa]').forEach((a) => a.addEventListener('click', (e) => {
  try { localStorage.setItem('agrosync-bahasa', a.dataset.bahasa); } catch (_) { /* tidak apa-apa */ }
  if (location.hash) { e.preventDefault(); location.href = a.getAttribute('href') + location.hash; }
}));
