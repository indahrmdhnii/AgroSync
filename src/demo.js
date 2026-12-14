/* ============================================================ Data bersama halaman
   Demo aplikasi ada di halaman terpisah (demo/). Di sini hanya data kecil yang dipakai widget fitur. */
const GERAK_KURANG = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LEVEL = ['Semai', 'Tunas', 'Remaja', 'Dewasa', 'Siap panen'];
const SENSOR = {
  ph: { nama: 'pH air', pendek: 'pH', satuan: '', ideal: [5.5, 6.8], sumbu: [5, 7.6], ikon: 'ph', des: 1, istilah: 'keasaman air' },
  suhu: { nama: 'Suhu air', pendek: 'Suhu', satuan: ' °C', label: '°', ideal: [18, 28], sumbu: [16, 30], ikon: 'suhu', des: 1 },
  air: { nama: 'Level air', pendek: 'Air', satuan: '%', label: '%', ideal: [40, 100], sumbu: [0, 100], ikon: 'air', des: 0 },
  pupuk: { nama: 'Pupuk (TDS)', pendek: 'Pupuk', satuan: ' ppm', ideal: [600, 1200], sumbu: [400, 1400], ikon: 'pupuk', des: 0 },
};
const angka = (v, des = 0) => Number(v).toFixed(des).replace('.', ',');

/* ------------------------------------------------------------ Intro: maskot menyapa, menyatu jadi logo, lalu nongol lagi
   Main sendiri saat halaman dibuka dan setiap kali bagian atas terlihat lagi. Tanpa tombol. */
let animIntro = [], introSelesaiTimer = 0;
const T_INTRO = 4600;
function introMain() {
  const svg = document.getElementById('intro-svg');
  if (!svg || GERAK_KURANG) return;
  animIntro.forEach((a) => a.cancel()); animIntro = [];
  clearTimeout(introSelesaiTimer);
  const q = (s) => svg.querySelector(s);
  const ez = 'cubic-bezier(.3,.7,.3,1)';
  const anim = (el, kf, o = {}) => { if (!el) return; animIntro.push(el.animate(kf, { duration: T_INTRO, fill: 'both', easing: 'linear', ...o })); };
  const t = (ms) => +(ms / T_INTRO).toFixed(4);
  const jalanMasuk = (dx, mx) => [
    { transform: `translate(${dx}px,0px) scale(1)`, opacity: 1, offset: 0, easing: ez },
    { transform: 'translate(0px,0px) scale(1)', opacity: 1, offset: t(1300) },
    { transform: 'translate(0px,0px) scale(1)', opacity: 1, offset: t(2650), easing: 'ease-in' },
    { transform: `translate(${mx * .45}px,-150px) scale(.8)`, opacity: 1, offset: t(2900), easing: 'ease-in' },
    { transform: `translate(${mx}px,-215px) scale(.3)`, opacity: 0, offset: t(3150) },
    { transform: `translate(${mx}px,-215px) scale(.3)`, opacity: 0, offset: t(3700), easing: 'cubic-bezier(.34,1.56,.64,1)' },
    { transform: 'translate(0px,0px) scale(1)', opacity: 1, offset: t(4300) },
    { transform: 'translate(0px,0px) scale(1)', opacity: 1, offset: 1 },
  ];
  anim(q('#h-siA'), jalanMasuk(-560, 240));
  anim(q('#h-semanggi'), jalanMasuk(560, -240));
  for (const sel of ['.langkah-a', '.langkah-s']) {
    const el = q(sel);
    if (el) animIntro.push(el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0)' }], { duration: 325, iterations: 4, easing: 'ease-in-out' }));
  }
  const sapa = (geser) => [
    { transform: 'scale(0)', opacity: 0, offset: 0 },
    { transform: 'scale(0)', opacity: 0, offset: t(1150 + geser) },
    { transform: 'scale(1.12)', opacity: 1, offset: t(1380 + geser) },
    { transform: 'scale(1)', opacity: 1, offset: t(1500 + geser) },
    { transform: 'scale(1)', opacity: 1, offset: t(2550) },
    { transform: 'scale(.5)', opacity: 0, offset: t(2700) },
    { transform: 'scale(0)', opacity: 0, offset: t(4300 + geser / 2) },
    { transform: 'scale(1.1)', opacity: 1, offset: t(4480 + geser / 2) },
    { transform: 'scale(1)', opacity: 1, offset: 1 },
  ];
  anim(q('#h-sapa-a'), sapa(0));
  anim(q('#h-sapa-s'), sapa(160));
  anim(q('#h-logo'), [
    { opacity: 0, transform: 'scale(.2)', offset: 0 },
    { opacity: 0, transform: 'scale(.2)', offset: t(3050), easing: 'cubic-bezier(.34,1.56,.64,1)' },
    { opacity: 1, transform: 'scale(1.14)', offset: t(3380) },
    { opacity: 1, transform: 'scale(.96)', offset: t(3600) },
    { opacity: 1, transform: 'scale(1)', offset: t(3800) },
    { opacity: 1, transform: 'scale(1)', offset: 1 },
  ]);
  anim(q('#h-kata'), [
    { opacity: 0, transform: 'translateY(18px)', offset: 0 },
    { opacity: 0, transform: 'translateY(18px)', offset: t(3400), easing: ez },
    { opacity: 1, transform: 'translateY(0)', offset: t(3900) },
    { opacity: 1, transform: 'translateY(0)', offset: 1 },
  ]);
  anim(q('#h-kilau'), [{ opacity: 0, offset: 0 }, { opacity: 0, offset: t(3700) }, { opacity: 1, offset: t(4100) }, { opacity: 1, offset: 1 }]);
  const ledak = q('#h-ledak');
  if (ledak) {
    animIntro.push(ledak.animate([{ opacity: 1 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 700, delay: 3080, fill: 'none' }));
    const cincin = ledak.querySelector('.cincin-ledak');
    animIntro.push(cincin.animate([{ transform: 'scale(.2)', opacity: .9 }, { transform: 'scale(1.7)', opacity: 0 }], { duration: 650, delay: 3080, easing: 'ease-out', fill: 'both' }));
    ledak.querySelectorAll('.serpih').forEach((s) => {
      const a = s.style.getPropertyValue('--a');
      animIntro.push(s.animate([
        { transform: `rotate(${a}) translateX(10px) scale(.4)`, opacity: 1 },
        { transform: `rotate(${a}) translateX(${120 + Math.random() * 40}px) scale(1.1) rotate(160deg)`, opacity: 0 },
      ], { duration: 700, delay: 3100, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'both' }));
    });
  }
  // Setelah selesai, lepaskan animasi: tampilan akhir sama dengan tampilan dasar, lalu gerak santai CSS yang jalan.
  introSelesaiTimer = setTimeout(() => { animIntro.forEach((a) => a.cancel()); animIntro = []; }, T_INTRO + 900);
}
function pasangIntro() {
  const intro = document.getElementById('intro');
  if (!intro) return;
  introMain();
  let pernahHilang = false;
  new IntersectionObserver((e) => {
    const r = e[0].intersectionRatio;
    if (r < .15) pernahHilang = true;
    else if (r > .6 && pernahHilang) { pernahHilang = false; introMain(); }
  }, { threshold: [0, .15, .6, 1] }).observe(intro);
  // Ketuk maskot atau logo untuk melihatnya menyapa lagi
  intro.addEventListener('click', (e) => { if (e.target.closest('#h-siA, #h-semanggi, #h-logo')) introMain(); });
}

/* ------------------------------------------------------------ Pemandu: karakter pilihanmu ikut keliling */
const PESAN_PEMANDU = {
  tata: {
    sapa: 'Hai! Aku Tata. Yuk, kenalan sama AgroSync!',
    atas: 'Gulir ke bawah, yuk!',
    masalah: 'Ketuk kartunya, ada solusinya.',
    coba: 'Mau pegang aplikasinya? Pencet tombolnya!',
    fitur: 'Coba pencet fiturnya satu-satu.',
    sehari: 'Begini rasanya sehari bareng AgroSync.',
    faq: 'Ada yang mau ditanyain?',
    mulai: 'Sampai ketemu di kebun!',
    hadiah: 'Yeay, hadiah baru!',
  },
  ago: {
    sapa: 'Halo, aku Ago. Aku bantu jaga kebunmu.',
    atas: 'Santai aja, gulir ke bawah.',
    masalah: 'Tiga masalah ini sering muncul. Ketuk buat lihat solusinya.',
    coba: 'Aplikasinya bisa dicoba langsung di sini.',
    fitur: 'Ini yang bikin kebunmu aman.',
    sehari: 'Aku kabarin kamu dari pagi sampai panen.',
    faq: 'Bingung? Tanya aja.',
    mulai: 'Kebunmu aman. Sampai ketemu!',
    hadiah: 'Ada hadiah baru buatmu.',
  },
};
const TIPS = [
  'Tahu nggak? Selada paling suka air yang agak asam, sekitar pH 6.',
  'Panen pagi hari bikin sayur lebih renyah.',
  'Air bak lebih cepat menyusut waktu cuaca panas.',
  'Daun bawah menguning sering jadi tanda pupuknya kurang.',
  'Nutrisi A dan B jangan dicampur langsung, ya. Masukin satu-satu.',
];
const NAMA_KARAKTER = { tata: 'Tata', ago: 'Ago' };
const PEMANDU = { karakter: 'tata', setKarakter: () => {}, tampil: () => {}, rayakan: () => {}, bicara: () => {}, segarkan: () => {} };
const gambarKarakter = (id, pose = 'lambai', aks = aksesoriAktif()) => id === 'ago' ? siASVG(pose, '', '', aks) : semanggiSVG(pose, '', '', aks);
function pasangPemandu() {
  const p = document.getElementById('pemandu'), balon = document.getElementById('pemandu-balon'), teks = document.getElementById('pemandu-teks');
  const maskot = document.getElementById('pemandu-maskot'), tutupBtn = document.getElementById('pemandu-tutup');
  if (!p) return;
  let ditutup = false, sembunyiT = 0, tip = 0, bagianAktif = 'atas';
  try { ditutup = localStorage.getItem('agrosync-pemandu') === 'tutup'; } catch (_) { /* tidak apa-apa */ }
  const pesan = (k) => PESAN_PEMANDU[PEMANDU.karakter][k];
  const bicara = (isi, viaKetuk = false) => {
    teks.setAttribute('aria-live', viaKetuk ? 'polite' : 'off');
    teks.textContent = isi;
    balon.classList.remove('sembunyi');
    clearTimeout(sembunyiT);
    sembunyiT = setTimeout(() => balon.classList.add('sembunyi'), viaKetuk ? 6500 : 5000);
  };
  const bolehBicara = (id) => id !== 'atas' || innerWidth >= 700;
  const lompat = () => { if (!GERAK_KURANG) maskot.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-16px) scale(1.05,.95)' }, { transform: 'translateY(0)' }], { duration: 450, easing: 'ease-out' }); };
  PEMANDU.setKarakter = (id) => {
    PEMANDU.karakter = id;
    perbaruiMaskotMasalah(false);
    maskot.innerHTML = gambarKarakter(id);
    maskot.setAttribute('aria-label', `${NAMA_KARAKTER[id]}, pemandumu. Ketuk untuk dapat tips berkebun`);
    tutupBtn.setAttribute('aria-label', `Sembunyikan ${NAMA_KARAKTER[id]}`);
  };
  PEMANDU.tampil = (sapa) => {
    if (sapa) { ditutup = false; try { localStorage.removeItem('agrosync-pemandu'); } catch (_) { /* tidak apa-apa */ } }
    if (ditutup) return;
    p.hidden = false; p.classList.remove('masuk'); void p.offsetWidth; p.classList.add('masuk');
    if (sapa) bicara(pesan('sapa'), true);
    else if (bolehBicara(bagianAktif)) bicara(pesan(bagianAktif));
    else balon.classList.add('sembunyi');
  };
  PEMANDU.rayakan = () => { if (p.hidden) return; lompat(); bicara(pesan('hadiah')); };
  PEMANDU.bicara = (isi) => { if (p.hidden) return; lompat(); bicara(isi, true); };
  PEMANDU.segarkan = (animasi) => {
    maskot.innerHTML = gambarKarakter(PEMANDU.karakter);
    perbaruiMaskotMasalah(false);
    if (animasi && !GERAK_KURANG && !p.hidden) maskot.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25) rotate(-6deg)' }, { transform: 'scale(1)' }], { duration: 520, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  };
  maskot.addEventListener('click', () => { lompat(); bicara(TIPS[tip++ % TIPS.length], true); });
  tutupBtn.addEventListener('click', () => {
    p.hidden = true; ditutup = true;
    try { localStorage.setItem('agrosync-pemandu', 'tutup'); } catch (_) { /* tidak apa-apa */ }
  });
  const ids = Object.keys(PESAN_PEMANDU.tata).filter((k) => k !== 'sapa' && k !== 'hadiah');
  const io = new IntersectionObserver((en) => {
    for (const e of en) if (e.isIntersecting) {
      const id = e.target.classList.contains('hero') ? 'atas' : e.target.id;
      if (id !== bagianAktif && ids.includes(id)) { bagianAktif = id; if (!p.hidden && bolehBicara(id)) { bicara(pesan(id)); lompat(); } }
    }
  }, { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('section.hero, main section[id]').forEach((s) => { if (s.classList.contains('hero') || ids.includes(s.id)) io.observe(s); });
  // Di layar sempit, menyingkir saat pilihan pertanyaan sedang dipakai
  const menghalangi = new Set();
  const ioHalang = new IntersectionObserver((en) => {
    for (const e of en) e.isIntersecting ? menghalangi.add(e.target) : menghalangi.delete(e.target);
    p.style.visibility = menghalangi.size > 0 && innerWidth < 900 ? 'hidden' : '';
  }, { threshold: .15 });
  ['obrolan-pilihan'].forEach((id) => ioHalang.observe(document.getElementById(id)));
  PEMANDU.setKarakter('tata');
}

/* ------------------------------------------------------------ Muncul saat digulir */
function pasangMuncul() {
  if (GERAK_KURANG || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((en) => en.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('muncul'); e.target.classList.remove('siap-muncul'); io.unobserve(e.target);
  }), { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('[data-muncul]').forEach((el) => {
    if (el.closest('.hero')) return;
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('siap-muncul'); io.observe(el); }
  });
}

/* ------------------------------------------------------------ Sehari bareng: hari berjalan sendiri */
function pasangSehari() {
  const hari = document.getElementById('hari');
  if (!hari) return;
  const tombol = [...hari.querySelectorAll('.momen')], matahari = document.getElementById('matahari-kecil');
  const posisi = [[12.5, 29], [37.5, 3], [62.5, 3], [87.5, 29]];
  let aktif = 0, jeda = 0, terlihat = false;
  const pilih = (i) => {
    aktif = i; hari.dataset.momenAktif = String(i);
    tombol.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    matahari.style.setProperty('--sx', posisi[i][0] + '%'); matahari.style.setProperty('--sy', posisi[i][1] + 'px');
  };
  // Checklist misi: tiap momen yang diketuk dapat centang
  const misi = document.getElementById('misi-sehari'), teksMisi = document.getElementById('misi-sehari-teks'), titik = [...misi.querySelectorAll('.misi-sehari-titik i')];
  document.getElementById('misi-sehari-ikon').innerHTML = emoji3D('bunga');
  const diketuk = new Set(HADIAH.misi.includes('harian') ? [0, 1, 2, 3] : []);
  const segarMisi = (animasi) => {
    tombol.forEach((b, i) => { const c = diketuk.has(i); b.classList.toggle('dicek', c); b.querySelector('.cek-momen').innerHTML = c ? ikon('centangPolos') : ''; });
    titik.forEach((x, i) => x.classList.toggle('isi', i < diketuk.size));
    const beres = diketuk.size === tombol.length;
    misi.classList.toggle('beres', beres);
    teksMisi.textContent = beres ? 'Misi beres! Pemandumu dapat bunga.' : diketuk.size ? `Misi: ketuk keempat momen · ${diketuk.size} dari 4` : 'Misi: ketuk keempat momen';
    if (animasi && beres && !GERAK_KURANG) misi.animate([{ scale: 1 }, { scale: 1.06 }, { scale: 1 }], { duration: 450, easing: 'ease-out' });
  };
  tombol.forEach((b, i) => b.addEventListener('click', () => {
    pilih(i); jeda = Date.now() + 9000;
    if (!diketuk.has(i)) {
      diketuk.add(i); segarMisi(true);
      if (!GERAK_KURANG) { const r = b.querySelector('.cek-momen').getBoundingClientRect(); percikDaun(r.left + r.width / 2, r.top + r.height / 2, 6); }
      if (diketuk.size === tombol.length) buka('harian');
    }
  }));
  segarMisi(false);
  new IntersectionObserver((e) => { terlihat = e[0].isIntersecting; }, { threshold: .3 }).observe(hari);
  setInterval(() => { if (terlihat && Date.now() > jeda && !GERAK_KURANG) pilih((aktif + 1) % tombol.length); }, 2800);
  pilih(0);
}

/* ------------------------------------------------------------ Maskot yang bisa diketuk, mata mengikuti kursor */
function pasangMaskot() {
  document.querySelectorAll('.kartu-maskot .potret').forEach((b) => {
    const ucap = b.querySelector('.ucap'), daftar = b.dataset.ucap.split('|');
    let i = 0, t = 0;
    b.addEventListener('click', () => {
      ucap.textContent = daftar[i++ % daftar.length];
      ucap.classList.add('tampil');
      b.classList.remove('lompat'); void b.offsetWidth; b.classList.add('lompat');
      clearTimeout(t); t = setTimeout(() => ucap.classList.remove('tampil'), 2800);
    });
  });
  if (GERAK_KURANG || !matchMedia('(pointer: fine)').matches) return;
  let raf = 0, px = 0, py = 0;
  const ikuti = (el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight || !r.width) return;
    const cx = r.left + r.width / 2, cy = r.top + r.height * .38, dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260) * 2.6;
    el.querySelectorAll('.mata-ikut').forEach((m) => { m.style.transform = `translate(${(dx / d * k).toFixed(2)}px, ${(dy / d * k).toFixed(2)}px)`; });
  };
  addEventListener('pointermove', (e) => {
    px = e.clientX; py = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; document.querySelectorAll('.pilih-gambar svg, .maskot-bicara svg, .pemandu-maskot svg, #intro-svg .h-idle, .maskot-cta svg').forEach(ikuti); });
  }, { passive: true });
}

/* ------------------------------------------------------------ Percikan daun */
function percikDaun(x, y, n = 16) {
  if (GERAK_KURANG) return;
  const warna = ['#8EEDC7', '#6CC04A', '#F5BFA0', '#A5DC74'];
  for (let i = 0; i < n; i++) {
    const el = document.createElement('span');
    el.className = 'serpih-dom';
    el.innerHTML = `<svg viewBox="0 0 26 14" aria-hidden="true"><path d="M1 7 C9 -2 21 -2 25 7 C21 16 9 16 1 7Z" fill="${warna[i % 4]}"/></svg>`;
    document.body.appendChild(el);
    const a = Math.random() * Math.PI * 2, j = 60 + Math.random() * 90;
    el.animate([
      { transform: `translate(${x}px, ${y}px) rotate(0deg) scale(.6)`, opacity: 1 },
      { transform: `translate(${x + Math.cos(a) * j}px, ${y + Math.sin(a) * j - 40}px) rotate(${Math.random() * 540}deg) scale(1)`, opacity: 1, offset: .55 },
      { transform: `translate(${x + Math.cos(a) * j * 1.25}px, ${y + Math.sin(a) * j + 70}px) rotate(${Math.random() * 720}deg) scale(.8)`, opacity: 0 },
    ], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => el.remove();
  }
}

/* ------------------------------------------------------------ Mulai */
/* ------------------------------------------------------------ Kartu bos: ketuk untuk menyerang */
const TAHAP_MASALAH = [
  { teks: 'Pernah ngalamin?', tata: { mata: 'sedih', mulut: 'sedih', tangan: 'diam', kaki: 'diam' }, ago: { mata: 'sedih', mulut: 'sedih', lengan: 'turun' } },
  { teks: 'Oh, ada solusinya!', tata: { mata: 'kaget', mulut: 'o', tangan: 'dagu', kaki: 'diam' }, ago: { mata: 'kaget', mulut: 'o', lengan: 'dagu' } },
  { teks: 'Satu lagi, yuk!', tata: { mata: 'titik', mulut: 'buka', tangan: 'lambai', kaki: 'jalan' }, ago: { mata: 'titik', mulut: 'buka', lengan: 'jempol' } },
  { teks: 'Semua beres!', tata: { mata: 'senang', mulut: 'tawa', tangan: 'naik', kaki: 'lompat' }, ago: { mata: 'senang', mulut: 'tawa', lengan: 'naik' } },
];
let tahapMasalah = 0;
function perbaruiMaskotMasalah(animasi) {
  const wadah = document.getElementById('maskot-masalah');
  if (!wadah) return;
  const k = PEMANDU.karakter === 'ago' ? 'ago' : 'tata', th = TAHAP_MASALAH[tahapMasalah];
  const o = { ...th[k], aks: aksesoriAktif() };
  document.getElementById('maskot-masalah-gambar').innerHTML = k === 'ago'
    ? `<svg viewBox="0 -24 132 146" aria-hidden="true">${agoIsi(o)}${tahapMasalah === 0 ? BENDA.keringat(102, 40, .6) : ''}</svg>`
    : `<svg viewBox="0 -24 120 150" aria-hidden="true">${tataIsi(o)}${tahapMasalah === 0 ? BENDA.keringat(100, 34, .6) : ''}</svg>`;
  const gel = document.getElementById('gelembung-masalah');
  gel.textContent = th.teks;
  wadah.dataset.tahap = String(tahapMasalah);
  if (animasi && !GERAK_KURANG) {
    gel.animate([{ scale: .6, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    document.getElementById('maskot-masalah-gambar').animate(tahapMasalah === 3
      ? [{ transform: 'translateY(0)' }, { transform: 'translateY(-26px) scale(1.05,.95)' }, { transform: 'translateY(0)' }, { transform: 'translateY(-12px)' }, { transform: 'translateY(0)' }]
      : [{ transform: 'scale(1)' }, { transform: 'scale(1.08,.92)' }, { transform: 'scale(1)' }], { duration: tahapMasalah === 3 ? 900 : 420, easing: 'ease-out' });
  }
}
function pasangBos() {
  const kartu = [...document.querySelectorAll('.kartu-bos')], kalah = new Set(), strip = document.getElementById('strip-beres');
  const segarTahap = (animasi) => {
    const baru = Math.min(3, kalah.size);
    if (baru !== tahapMasalah || !animasi) { tahapMasalah = baru; perbaruiMaskotMasalah(animasi); }
    const semua = kalah.size === kartu.length;
    if (semua && strip.hidden) { strip.hidden = false; if (!GERAK_KURANG) strip.animate([{ opacity: 0, transform: 'translateY(16px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }
    else if (!semua) strip.hidden = true;
  };
  kartu.forEach((k, i) => {
    const nama = k.querySelector('.depan > b').textContent, senjata = k.querySelector('.belakang > b').textContent, desk = k.querySelector('.desk-solusi').textContent;
    k.addEventListener('click', () => {
      if (k.getAttribute('aria-pressed') === 'true') {
        k.setAttribute('aria-pressed', 'false'); k.classList.remove('kena'); k.setAttribute('aria-label', `Masalah: ${nama}. Ketuk untuk lihat solusinya`);
        kalah.delete(i); segarTahap(true); return;
      }
      if (k.classList.contains('kena')) return;
      k.classList.add('kena');
      const r = k.getBoundingClientRect();
      percikDaun(r.left + r.width / 2, r.top + r.height * .4, 14);
      setTimeout(() => {
        k.setAttribute('aria-pressed', 'true');
        k.setAttribute('aria-label', `${nama}. Solusinya: ${senjata}. ${desk} Ketuk untuk balik`);
        kalah.add(i); segarTahap(true);
        if (kalah.size === kartu.length) buka('bos');
      }, GERAK_KURANG ? 0 : 650);
    });
  });
  segarTahap(false);
}

/* ------------------------------------------------------------ Power-up: widget mini yang bisa dimainkan */
function tanamanWg(lv) {
  const s = [0, .38, .56, .74, .9, 1.04][lv], n = 3 + lv;
  let daun = '';
  for (let i = 0; i < n; i++) { const a = -70 + i * (140 / (n - 1)); daun += `<ellipse cx="0" cy="-30" rx="12" ry="30" transform="rotate(${a.toFixed(1)})" fill="${i % 2 ? '#3E9A3A' : '#5DBB46'}"/>`; }
  const bunga = lv === 5 ? '<g transform="translate(40 -84)"><circle r="17" fill="#fff"/><g fill="#F5B82E"><circle cy="-6" r="5"/><circle cx="5.7" cy="-1.8" r="5"/><circle cx="3.5" cy="4.9" r="5"/><circle cx="-3.5" cy="4.9" r="5"/><circle cx="-5.7" cy="-1.8" r="5"/></g><circle r="3.5" fill="#FFF3C4"/></g>' : '';
  return `<svg viewBox="-75 -112 150 150" aria-hidden="true"><ellipse cx="0" cy="34" rx="46" ry="8" fill="rgba(0,0,0,.12)"/><g transform="translate(0 4) scale(${s})">${daun}<ellipse cx="0" cy="-8" rx="10" ry="14" fill="#A5DC74"/></g><path d="M-30 4 H30 L24 34 H-24 Z" fill="#E07A4F"/><rect x="-34" y="-3" width="68" height="10" rx="5" fill="#C9653C"/>${bunga}</svg>`;
}
function pasangPowerUp() {
  const dicoba = new Set();
  const coba = (id) => { dicoba.add(id); if (dicoba.size >= 6) buka('kolektor'); };
  const sekali = (el, fn) => new IntersectionObserver((e, io) => { if (e[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: .5 }).observe(el);

  // 1. Radar kondisi
  const radar = document.getElementById('wg-radar');
  const RADAR = [['air', 'Air'], ['pupuk', 'Pupuk'], ['ph', 'pH'], ['suhu', 'Suhu']];
  radar.innerHTML = RADAR.map(([k, n]) => `<div class="cincin-mini" data-k="${k}"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="jalur" cx="32" cy="32" r="26"/><circle class="isi" cx="32" cy="32" r="26"/></svg><span class="ik">${ikon(SENSOR[k].ikon)}</span><small>${n} <b>–</b></small></div>`).join('');
  const SET = [
    { air: 78, pupuk: 840, ph: 6.1, suhu: 24.6 }, { air: 80, pupuk: 860, ph: 7.2, suhu: 25.1 },
    { air: 82, pupuk: 830, ph: 6.3, suhu: 24.2 }, { air: 34, pupuk: 900, ph: 6.4, suhu: 26.0 },
  ];
  let putaran = 0;
  const pindai = () => {
    const nilai = SET[putaran++ % SET.length];
    radar.classList.remove('pindai'); void radar.offsetWidth; radar.classList.add('pindai');
    radar.querySelectorAll('.cincin-mini').forEach((c, i) => {
      const k = c.dataset.k, v = nilai[k], s = SENSOR[k], aman = v >= s.ideal[0] && v <= s.ideal[1];
      const isi = c.querySelector('.isi'), w = aman ? '#2E7D32' : '#B7791F';
      isi.style.transition = 'none'; isi.style.strokeDasharray = '0 999'; void isi.getBoundingClientRect();
      setTimeout(() => { isi.style.transition = ''; isi.style.stroke = w; isi.style.strokeDasharray = `${(2 * Math.PI * 26 * (aman ? 1 : .55)).toFixed(1)} 999`; }, 60 + i * 120);
      c.querySelector('.ik').style.color = w;
      c.querySelector('small b').textContent = `${angka(v, s.des)}${s.label || ''}`;
    });
  };
  sekali(radar, pindai);
  document.querySelector('[data-wg="radar"]').addEventListener('click', () => { pindai(); coba('radar'); });

  // 2. Kabar kilat
  const notif = document.getElementById('notif-kunci'), langkah = document.getElementById('langkah-kunci');
  document.querySelector('[data-wg="notif"]').addEventListener('click', () => {
    langkah.hidden = true; notif.hidden = true; void notif.offsetWidth; notif.hidden = false; coba('notif');
  });
  notif.addEventListener('click', () => { notif.hidden = true; langkah.hidden = false; });

  // 3. Siram jarak jauh
  const wgSiram = document.getElementById('wg-siram'), isiBak = document.getElementById('bak-mini-isi'), teksBak = document.getElementById('bak-mini-teks');
  const tSiram = document.querySelector('[data-wg="siram"]');
  let menyiram = false;
  tSiram.addEventListener('click', () => {
    if (menyiram) return;
    menyiram = true; coba('siram');
    wgSiram.classList.add('menyiram');
    isiBak.style.height = '82%';
    let n = 34; const naik = setInterval(() => { n = Math.min(82, n + 2); teksBak.textContent = `${n}%`; if (n >= 82) clearInterval(naik); }, 2400 / 24);
    if (!GERAK_KURANG) for (let i = 0; i < 8; i++) setTimeout(() => {
      const t = document.createElement('span'); t.className = 'tetes-jatuh';
      t.style.left = `${30 + Math.random() * 40}%`; t.style.top = '10px';
      wgSiram.appendChild(t); setTimeout(() => t.remove(), 1000);
    }, i * 260);
    setTimeout(() => {
      tSiram.querySelector('b').textContent = 'Beres!';
      buka('siram');
      setTimeout(() => {
        wgSiram.classList.remove('menyiram'); isiBak.style.height = '34%'; teksBak.textContent = '34%';
        tSiram.querySelector('b').textContent = 'Siram!'; menyiram = false;
      }, 2600);
    }, 2500);
  });

  // 4. Mata kebun
  const foto = document.getElementById('foto-kamera'), kilat = document.getElementById('kilat-kamera');
  foto.innerHTML = '<span>Siap jepret</span>';
  let jepret = 0;
  document.querySelector('[data-wg="kamera"]').addEventListener('click', () => {
    kilat.classList.remove('nyala'); void kilat.offsetWidth; kilat.classList.add('nyala');
    foto.classList.remove('baru'); void foto.offsetWidth;
    foto.innerHTML = fotoPakcoySVG(jepret++ % 2 === 0); foto.classList.add('baru');
    coba('kamera');
  });

  // 5. Grafik pintar
  const wgGrafik = document.getElementById('wg-grafik');
  const gambarGrafik = (rentang) => {
    const W = 300, H = 170, n = rentang === '24' ? 25 : 8;
    const data = rentang === '24'
      ? Array.from({ length: n }, (_, i) => 6.1 + Math.sin(i / 3) * .12 + Math.cos(i / 1.6) * .05)
      : [6.1, 6.2, 7.1, 6.5, 6.2, 6.1, 6.2, 6.1];
    const y = (v) => 20 + (1 - (v - 5.2) / 2.2) * (H - 40), x = (i) => 16 + i * ((W - 32) / (n - 1));
    const d = data.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
    const naik = rentang === '7';
    wgGrafik.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="${y(6.8)}" width="${W}" height="${y(5.5) - y(6.8)}" fill="#2E7D32" opacity=".14"/>
      <path class="garis-wg" d="${d}"/>${naik ? `<circle cx="${x(2)}" cy="${y(7.1)}" r="6" fill="#B7791F" stroke="#fff" stroke-width="2"/>` : ''}
      <circle cx="${x(n - 1)}" cy="${y(data[n - 1])}" r="6" fill="#2E7D32" stroke="#fff" stroke-width="2"/></svg>
      <span class="chip-grafik"><i style="background:${naik ? '#B7791F' : '#2E7D32'}"></i>${naik ? 'Sempat naik hari Rabu' : 'Aman seharian'}</span>`;
    const p = wgGrafik.querySelector('.garis-wg'), L = p.getTotalLength();
    if (!GERAK_KURANG) p.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: 1200, easing: 'cubic-bezier(.3,.7,.3,1)' });
  };
  sekali(wgGrafik, () => gambarGrafik('24'));
  document.querySelectorAll('[data-rentang]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-rentang]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    gambarGrafik(b.dataset.rentang); coba('grafik');
  }));

  // 6. Tumbuh & panen
  const tanaman = document.querySelector('[data-wg="tumbuh"]'), chip = document.getElementById('chip-level');
  let lv = 1;
  const tampilTanaman = () => { tanaman.innerHTML = tanamanWg(lv); chip.textContent = LEVEL[lv - 1]; tanaman.setAttribute('aria-label', `Tanaman tahap ${LEVEL[lv - 1]}. Ketuk supaya tumbuh`); };
  tampilTanaman();
  tanaman.addEventListener('click', () => {
    lv = lv >= 5 ? 1 : lv + 1;
    tampilTanaman();
    tanaman.classList.remove('tumbuh'); void tanaman.offsetWidth; tanaman.classList.add('tumbuh');
    if (lv === 5) { const r = tanaman.getBoundingClientRect(); percikDaun(r.left + r.width / 2, r.top + r.height / 3, 18); }
    coba('tumbuh');
  });
}

/* ------------------------------------------------------------ Pilih pemandu di awal */
let karakterTersimpan = null;
try { const k = localStorage.getItem('agrosync-karakter'); if (k === 'tata' || k === 'ago') karakterTersimpan = k; } catch (_) { /* tidak apa-apa */ }
let bukaPilih = () => {};
function terbangKePemandu(dari, id, lalu) {
  const m = document.getElementById('pemandu-maskot'), cs = getComputedStyle(m);
  const w = parseFloat(cs.width) || 86, h = parseFloat(cs.height) || 104;
  const r = dari.getBoundingClientRect();
  if (GERAK_KURANG || !r.width) { lalu(); return; }
  const el = document.createElement('div');
  el.className = 'maskot-terbang';
  el.style.width = r.width + 'px'; el.style.height = r.height + 'px';
  el.innerHTML = gambarKarakter(id);
  document.body.appendChild(el);
  const tx = innerWidth - 12 - w, ty = innerHeight - 12 - h, sk = w / r.width;
  const tengahX = (r.left + tx) / 2, tengahY = Math.min(r.top, ty) - 80;
  el.animate([
    { transform: `translate(${r.left}px, ${r.top}px) scale(1)` },
    { transform: `translate(${tengahX}px, ${tengahY}px) scale(${(1 + sk) / 2}) rotate(-12deg)`, offset: .45 },
    { transform: `translate(${tx}px, ${ty}px) scale(${sk})` },
  ], { duration: 760, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' }).onfinish = () => { lalu(); requestAnimationFrame(() => el.remove()); };
}
function pasangPilih() {
  const layar = document.getElementById('pilih-layar'), baris = document.getElementById('pilih-kartu-baris');
  const kartu = [...layar.querySelectorAll('[data-pilih]')];
  layar.querySelectorAll('[data-gambar-pilih]').forEach((e) => { e.innerHTML = gambarKarakter(e.dataset.gambarPilih); });
  let asal = null, sibuk = false;
  const kunci = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); lewati(); return; }
    if (e.key !== 'Tab') return;
    const f = [...layar.querySelectorAll('button')], i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  };
  const tutup = (lalu) => {
    const beres = () => {
      layar.hidden = true; layar.classList.remove('keluar'); sibuk = false;
      document.documentElement.classList.remove('kunci-gulir');
      document.removeEventListener('keydown', kunci, true);
      if (asal && asal.isConnected && asal !== document.body) asal.focus({ preventScroll: true });
      if (lalu) lalu();
    };
    if (GERAK_KURANG) return beres();
    layar.classList.add('keluar'); setTimeout(beres, 280);
  };
  const lewati = () => {
    if (sibuk) return;
    tutup(() => { PEMANDU.tampil(false); });
  };
  bukaPilih = (dari) => {
    asal = dari || document.activeElement; sibuk = false;
    baris.classList.remove('sudah'); kartu.forEach((k) => k.classList.remove('dipilih'));
    layar.hidden = false; document.documentElement.classList.add('kunci-gulir');
    document.addEventListener('keydown', kunci, true);
    const aktif = kartu.find((k) => k.dataset.pilih === PEMANDU.karakter) || kartu[0];
    setTimeout(() => aktif.focus({ preventScroll: true }), 80);
  };
  kartu.forEach((k) => k.addEventListener('click', () => {
    if (sibuk) return; sibuk = true;
    const id = k.dataset.pilih;
    k.classList.add('dipilih'); baris.classList.add('sudah');
    try { localStorage.setItem('agrosync-karakter', id); } catch (_) { /* tidak apa-apa */ }
    PEMANDU.setKarakter(id);
    document.getElementById('pemandu').hidden = true;
    setTimeout(() => {
      const gambar = k.querySelector('.pilih-gambar svg');
      terbangKePemandu(gambar, id, () => { PEMANDU.tampil(true); buka('teman'); });
      tutup();
    }, GERAK_KURANG ? 150 : 700);
  }));
  document.getElementById('pilih-lewati').addEventListener('click', lewati);
  layar.addEventListener('click', (e) => { if (e.target === layar) lewati(); });
  document.querySelectorAll('[data-buka-pilih]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); bukaPilih(b.closest('.menu-hp') ? document.getElementById('hamburger') : b); }));
}
/** Dipanggil saat animasi pembuka selesai. */
function awalPilih() {
  if (karakterTersimpan) { PEMANDU.setKarakter(karakterTersimpan); PEMANDU.tampil(false); return; }
  if (scrollY < innerHeight * .6) bukaPilih(null);
  else { PEMANDU.tampil(false); }
}

/* ------------------------------------------------------------ Tema terang / gelap */
function temaEfektif() {
  const t = document.documentElement.dataset.theme;
  return t === 'dark' || t === 'light' ? t : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}
function pasangTema() {
  const tombol = document.getElementById('tombol-tema'), saklar = document.querySelector('[data-tema-saklar]');
  const segar = () => {
    const gelap = temaEfektif() === 'dark';
    tombol.setAttribute('aria-label', gelap ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
    tombol.title = gelap ? 'Mode terang' : 'Mode gelap';
    if (saklar) saklar.setAttribute('aria-checked', String(gelap));
  };
  const ganti = () => {
    const baru = temaEfektif() === 'dark' ? 'light' : 'dark', html = document.documentElement;
    if (!GERAK_KURANG) { html.classList.add('ganti-tema'); setTimeout(() => html.classList.remove('ganti-tema'), 450); }
    html.dataset.theme = baru;
    try { localStorage.setItem('agrosync-tema', baru); } catch (_) { /* tidak apa-apa */ }
    segar();
  };
  tombol.addEventListener('click', ganti);
  if (saklar) saklar.addEventListener('click', ganti);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', segar);
  segar();
}

/* ------------------------------------------------------------ Tanya NPC: obrolan dengan maskot */
const TANYA = [
  { q: 'Aku pemula, bisa?', siapa: 'semanggi', a: 'Bisa banget! Bahasanya sehari-hari, langkahnya satu per satu, dan istilah kayak pH dijelasin singkat.' },
  { q: 'Lagi pergi seharian?', siapa: 'siA', a: 'Tenang, aku yang jaga. Kamu tetap dapat kabar dan bisa nyalain pompa dari mana aja.' },
  { q: 'Isi galon & dirigen apa?', siapa: 'semanggi', a: 'Galon isinya air bersih. Dirigen hijau itu Nutrisi A: kalsium, kalium, dan zat besi. Dirigen merah itu Nutrisi B: fosfat, magnesium, sulfur, dan unsur mikro.' },
  { q: 'Harus buka aplikasi terus?', siapa: 'siA', a: 'Nggak perlu. Aku yang ngabarin kalau ada yang harus diurus.' },
  { q: 'Internet mati gimana?', siapa: 'siA', a: 'Kondisi terakhir tetap kelihatan, lengkap dengan jamnya. Begitu nyambung, langsung update.' },
  { q: 'Bisa lebih dari 1 kebun?', siapa: 'semanggi', a: 'Bisa! Ketuk nama kebun di atas Beranda buat pindah.' },
  { q: 'Demo ini data asli?', siapa: 'semanggi', a: 'Bukan, semuanya contoh. Hitung mundur pompanya juga dipercepat.' },
];
function pasangObrolan() {
  const isi = document.getElementById('obrolan-isi'), pilihan = document.getElementById('obrolan-pilihan');
  const panggung = { semanggi: document.querySelector('.maskot-bicara[data-siapa="semanggi"]'), siA: document.querySelector('.maskot-bicara[data-siapa="siA"]') };
  panggung.semanggi.innerHTML = semanggiSVG('lambai', '', '');
  panggung.siA.innerHTML = siASVG('lambai', '', '');
  const avatar = (siapa) => siapa === 'siA' ? siASVG('lambai', '', '') : semanggiSVG('lambai', '', '');
  const nama = (siapa) => siapa === 'siA' ? 'Ago' : 'Tata';
  const gulir = () => { isi.scrollTop = isi.scrollHeight; };
  const npc = (siapa, teks) => {
    const p = document.createElement('div'); p.className = 'pesan npc';
    p.innerHTML = `<span class="av" aria-hidden="true">${avatar(siapa)}</span><span class="gelembung"><span class="nama">${nama(siapa)}</span><span class="sr-only">${teks}</span><span class="ketik" aria-hidden="true">${teks}</span></span>`;
    isi.appendChild(p); gulir(); return p;
  };
  npc('semanggi', 'Hai! Mau tanya apa?');
  npc('siA', 'Pilih di bawah, kami jawab.');
  const sudah = new Set();
  let sibuk = false;
  const sorot = (siapa) => { for (const [k, el] of Object.entries(panggung)) { el.classList.toggle('bicara', k === siapa); el.classList.toggle('diam', !!siapa && k !== siapa); } };
  pilihan.innerHTML = TANYA.map((t, i) => `<button type="button" data-tanya="${i}">${t.q}</button>`).join('');
  pilihan.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-tanya]');
    if (!b || sibuk) return;
    const t = TANYA[+b.dataset.tanya];
    sibuk = true; pilihan.querySelectorAll('button').forEach((x) => { x.disabled = true; });
    const k = document.createElement('div'); k.className = 'pesan kamu';
    k.innerHTML = `<span class="gelembung">${t.q}</span>`;
    isi.appendChild(k); gulir();
    sorot(t.siapa);
    const ketik = document.createElement('div'); ketik.className = 'pesan npc ngetik';
    ketik.innerHTML = `<span class="av" aria-hidden="true">${avatar(t.siapa)}</span><span class="gelembung" aria-hidden="true"><span class="mengetik"><i></i><i></i><i></i></span></span>`;
    setTimeout(() => { isi.appendChild(ketik); gulir(); }, GERAK_KURANG ? 0 : 250);
    setTimeout(() => {
      ketik.remove();
      const p = npc(t.siapa, t.a), sasaran = p.querySelector('.ketik');
      const selesai = () => {
        sorot(null); sibuk = false;
        pilihan.querySelectorAll('button').forEach((x) => { x.disabled = false; });
        b.classList.add('sudah'); sudah.add(b.dataset.tanya);
        if (sudah.size >= 3) buka('kepo');
      };
      if (GERAK_KURANG) return selesai();
      p.classList.add('ngetik');
      let i = 0; sasaran.textContent = '';
      const jalan = setInterval(() => {
        i += 2; sasaran.textContent = t.a.slice(0, i); gulir();
        if (i >= t.a.length) { clearInterval(jalan); p.classList.remove('ngetik'); selesai(); }
      }, 22);
    }, GERAK_KURANG ? 0 : 1050);
  });
}

/* ------------------------------------------------------------ Parallax panggung intro */
function pasangParalaks() {
  if (GERAK_KURANG) return;
  const intro = document.getElementById('intro'), lapis = [...intro.querySelectorAll('.lapis')];
  let mx = 0, my = 0, sy = 0, raf = 0;
  const terapkan = () => {
    raf = 0;
    for (const l of lapis) { const d = +l.dataset.d; l.style.transform = `translate(${(mx * d * 26).toFixed(1)}px, ${(my * d * 12 + sy * (1 - d) * .2).toFixed(1)}px)`; }
  };
  const jadwalkan = () => { if (!raf) raf = requestAnimationFrame(terapkan); };
  intro.closest('.hero').addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = intro.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; jadwalkan();
  });
  addEventListener('scroll', () => { const s = Math.min(scrollY, 700); if (s !== sy) { sy = s; jadwalkan(); } }, { passive: true });
}

function pasangGambar() {
  document.querySelectorAll('[data-logo]').forEach((e) => { e.outerHTML = logoSVG('', ''); });
  document.querySelectorAll('[data-logo-kecil]').forEach((e) => { e.innerHTML = logoSVG('', ''); });
  document.querySelectorAll('[data-ikon]').forEach((e) => { e.outerHTML = ikon(e.dataset.ikon); });
  document.querySelectorAll('[data-emoji3d]').forEach((e) => { e.outerHTML = emoji3D(e.dataset.emoji3d); });
  const il = { ph: ilusPH, air: ilusAir, bingung: ilusBingung };
  document.querySelectorAll('[data-ilus]').forEach((e) => { e.innerHTML = il[e.dataset.ilus](); });
  const mk = {
    semanggi: () => semanggiSVG('lambai', '', 'Tata melambai'), siA: () => siASVG('lambai', '', 'Ago melambai'),
    'siA-senang': () => siASVG('senang', '', ''), 'semanggi-angkat': () => semanggiSVG('angkat', '', ''),
  };
  document.querySelectorAll('[data-maskot]').forEach((e) => {
    if (e.tagName === 'BUTTON') e.insertAdjacentHTML('afterbegin', mk[e.dataset.maskot]());
    else e.innerHTML = mk[e.dataset.maskot]();
  });
  document.querySelectorAll('[data-maskot-kecil]').forEach((e) => { e.innerHTML = e.dataset.maskotKecil === 'siA' ? siASVG('lambai', '', '') : semanggiSVG('lambai', '', ''); });
  document.getElementById('intro').innerHTML = heroSVG();
  document.getElementById('pemandu-maskot').innerHTML = pemanduSVG();
}

function mulai() {
  pasangGambar();
  pasangIntro();
  pasangMuncul();
  pasangSehari();
  pasangMaskot();
  pasangPemandu();
  pasangBos();
  pasangPowerUp();
  pasangPilih();
  pasangTema();
  pasangHadiah();
  if (karakterTersimpan) PEMANDU.setKarakter(karakterTersimpan);
  pasangObrolan();
  pasangParalaks();
  setTimeout(awalPilih, GERAK_KURANG ? 500 : T_INTRO + 250);

  // Membuka demo aplikasi (halaman terpisah) menyelesaikan misinya
  document.querySelectorAll('[data-buka-demo]').forEach((a) => a.addEventListener('click', () => buka('tutorial')));
  document.querySelectorAll('.tombol-goyang').forEach((b) => b.addEventListener('click', () => { const r = b.getBoundingClientRect(); percikDaun(r.left + r.width / 2, r.top + r.height / 2); }));

  // Menu di layar sempit
  const hb = document.getElementById('hamburger'), menu = document.getElementById('menu-hp');
  hb.addEventListener('click', () => { const buka = menu.hidden; menu.hidden = !buka; hb.setAttribute('aria-expanded', String(buka)); hb.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu'); hb.innerHTML = ikon(buka ? 'silang' : 'menu'); });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) { menu.hidden = true; hb.setAttribute('aria-expanded', 'false'); hb.innerHTML = ikon('menu'); } });
}
mulai();
