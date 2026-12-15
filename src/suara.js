/* Efek suara dan efek klik.
   Suara dibuat langsung dengan Web Audio (tanpa berkas audio), baru menyala setelah pengunjung
   pertama kali mengetuk/menekan tombol, dan bisa dimatikan lewat tombol speaker (diingat di browser).
   Efek klik: daun kecil bertebaran dari titik ketuk. Dimatikan kalau pengguna memilih gerakan dikurangi. */
const SUARA = (() => {
  const KUNCI = 'agrosync-suara';
  const gerakKurang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let nyala = true;
  try { nyala = localStorage.getItem(KUNCI) !== 'mati'; } catch (_) { /* tidak apa-apa */ }
  let ctx = null, utama = null, derau = null;
  const terakhir = {};

  // AudioContext hanya dibuat setelah ada interaksi pengguna (aturan autoplay browser)
  function siapkan() {
    if (ctx || !nyala) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      const kompres = ctx.createDynamicsCompressor();
      kompres.threshold.value = -14; kompres.ratio.value = 6;
      utama = ctx.createGain(); utama.gain.value = .55;
      utama.connect(kompres); kompres.connect(ctx.destination);
      derau = ctx.createBuffer(1, ctx.sampleRate * .4, ctx.sampleRate);
      const d = derau.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (_) { ctx = null; }
    return ctx;
  }

  // Satu nada pendek dengan selubung volume (attack cepat, lalu meluruh)
  function nada(f0, f1, mulai, lama, { tipe = 'sine', vol = .3, ke = utama } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipe;
    o.frequency.setValueAtTime(f0, mulai);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, mulai + lama * .8);
    g.gain.setValueAtTime(.0001, mulai);
    g.gain.exponentialRampToValueAtTime(vol, mulai + .008);
    g.gain.exponentialRampToValueAtTime(.0001, mulai + lama);
    o.connect(g); g.connect(ke);
    o.start(mulai); o.stop(mulai + lama + .02);
  }
  function desir(mulai, lama, fA, fB, vol = .25) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = derau;
    f.type = 'bandpass'; f.Q.value = 1.4;
    f.frequency.setValueAtTime(fA, mulai); f.frequency.exponentialRampToValueAtTime(fB, mulai + lama);
    g.gain.setValueAtTime(.0001, mulai);
    g.gain.exponentialRampToValueAtTime(vol, mulai + lama * .3);
    g.gain.exponentialRampToValueAtTime(.0001, mulai + lama);
    s.connect(f); f.connect(g); g.connect(utama);
    s.start(mulai); s.stop(mulai + lama + .02);
  }

  const BUNYI = {
    // tetes air: "plup" lembut, nadanya sedikit acak supaya tidak monoton
    klik(t) { const v = 1 + (Math.random() - .5) * .12; nada(820 * v, 380 * v, t, .09, { vol: .28 }); nada(1640 * v, 900 * v, t, .04, { vol: .06, tipe: 'triangle' }); },
    tutup(t) { nada(520, 260, t, .1, { vol: .24 }); },
    buka(t) { nada(300, 620, t, .1, { vol: .22 }); },
    balik(t) { desir(t, .18, 900, 3200, .22); nada(440, 880, t + .06, .12, { vol: .14, tipe: 'triangle' }); },
    saklar(t) { nada(1200, 1200, t, .035, { vol: .16, tipe: 'square' }); nada(1800, 1800, t + .05, .04, { vol: .12, tipe: 'square' }); },
    kilau(t) { [1568, 2093, 2637].forEach((f, i) => nada(f, f, t + i * .05, .22, { vol: .07, tipe: 'triangle' })); },
    sukses(t) { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => { nada(f, f, t + i * .09, .32, { vol: .16, tipe: 'triangle' }); nada(f * 2, f * 2, t + i * .09, .18, { vol: .04 }); }); },
    nyala(t) { nada(660, 660, t, .08, { vol: .2, tipe: 'triangle' }); nada(990, 990, t + .08, .14, { vol: .2, tipe: 'triangle' }); },
  };

  function main(nama) {
    if (!nyala || !BUNYI[nama] || document.hidden) return;
    if (!ctx) return; // belum ada interaksi pengguna: diam
    const now = performance.now();
    if (now - (terakhir[nama] || 0) < 70) return; // hindari bunyi menumpuk
    terakhir[nama] = now;
    if (ctx.state === 'suspended') ctx.resume();
    try { BUNYI[nama](ctx.currentTime + .005); } catch (_) { /* tidak apa-apa */ }
  }

  /* ------------------------------------------------ Efek klik: daun bertebaran */
  const WARNA_DAUN = ['#6CC04A', '#8EEDC7', '#A5DC74', '#4FBF7A'];
  // Daun kecil terlempar dari titik ketuk, berputar, lalu melayang turun sambil bergoyang
  function tebarDaun(x, y, banyak) {
    if (gerakKurang) return;
    const n = banyak ? 7 : 3, skala = banyak ? 1 : .75;
    for (let i = 0; i < n; i++) {
      const d = document.createElement('span');
      d.className = 'daun-klik';
      const w = WARNA_DAUN[(i + Math.floor(Math.random() * 4)) % 4];
      d.innerHTML = `<svg viewBox="0 0 26 14" aria-hidden="true"><path d="M1 7C9-2 21-2 25 7 21 16 9 16 1 7Z" fill="${w}"/><path d="M3 7h19" stroke="rgba(0,0,0,.18)" stroke-width="1.2" stroke-linecap="round"/></svg>`;
      d.style.left = `${x}px`; d.style.top = `${y}px`;
      document.body.appendChild(d);
      // sudut condong ke atas supaya daun "meloncat" lalu jatuh
      // dekat tepi atas layar (mis. navbar): sebar ke bawah supaya tidak keluar layar
      const arah = y < 110 ? Math.PI / 2 : -Math.PI / 2;
      const a = arah + (i / (n - 1 || 1) - .5) * Math.PI * 1.3 + (Math.random() - .5) * .4;
      const j = (34 + Math.random() * 26) * skala, dx = Math.cos(a) * j, dy = Math.sin(a) * j;
      const goyang = (Math.random() < .5 ? -1 : 1) * (10 + Math.random() * 12) * skala;
      const putar = (Math.random() < .5 ? -1 : 1) * (200 + Math.random() * 260);
      const s0 = (.7 + Math.random() * .35) * skala;
      d.animate([
        { transform: `translate(-50%, -50%) rotate(${Math.random() * 360}deg) scale(${s0 * .4})`, opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${putar * .45}deg) scale(${s0})`, opacity: 1, offset: .35 },
        { transform: `translate(calc(-50% + ${dx + goyang}px), calc(-50% + ${dy + 26 * skala}px)) rotate(${putar * .75}deg) scale(${s0})`, opacity: .9, offset: .7 },
        { transform: `translate(calc(-50% + ${dx - goyang * .4}px), calc(-50% + ${dy + 52 * skala}px)) rotate(${putar}deg) scale(${s0 * .9})`, opacity: 0 },
      ], { duration: 950 + Math.random() * 350, easing: 'cubic-bezier(.22,.7,.35,1)' }).onfinish = () => d.remove();
    }
  }

  /* ------------------------------------------------ Bunyi apa untuk elemen apa */
  const INTERAKTIF = 'a[href], button, [role="button"], [role="tab"], [role="switch"], [role="menuitem"], summary, label, input[type="checkbox"], input[type="radio"], .kartu-bos';
  function jenisBunyi(el) {
    if (el.closest('[data-saklar-suara]')) return null; // tombol suara mengatur bunyinya sendiri
    if (el.closest('#tombol-tema, [data-tema-saklar]')) return 'saklar';
    if (el.closest('.kartu-bos')) return 'balik';
    if (el.closest('.tombol-goyang')) return 'kilau';
    if (el.closest('#pot-nav')) return 'buka';
    const label = (el.closest('button, a, [role="button"]')?.getAttribute('aria-label') || '').toLowerCase();
    if (el.closest('.hamburger')) return el.closest('.hamburger').getAttribute('aria-expanded') === 'true' ? 'tutup' : 'buka';
    if (/^(tutup|sembunyikan|close|hide)/.test(label) || el.closest('.pemandu-tutup')) return 'tutup';
    return 'klik';
  }

  /* ------------------------------------------------ Tombol speaker */
  function segarTombol() {
    document.querySelectorAll('[data-saklar-suara]').forEach((b) => {
      b.setAttribute('aria-pressed', String(nyala));
      const hp = b.classList.contains('saklar-suara-hp');
      if (!hp) {
        b.setAttribute('aria-label', nyala ? 'Matikan suara' : 'Nyalakan suara');
        b.title = nyala ? 'Suara nyala' : 'Suara mati';
      }
      b.classList.toggle('mati', !nyala);
    });
  }
  function setNyala(v) {
    nyala = v;
    try { localStorage.setItem(KUNCI, v ? 'nyala' : 'mati'); } catch (_) { /* tidak apa-apa */ }
    segarTombol();
    if (v) { siapkan(); main('nyala'); }
    else if (ctx && ctx.state === 'running') ctx.suspend();
  }

  function pasang() {
    segarTombol();
    document.querySelectorAll('[data-saklar-suara]').forEach((b) => b.addEventListener('click', () => setNyala(!nyala)));
    // Interaksi pertama membuka izin audio
    const izinkan = () => { siapkan(); if (ctx && ctx.state === 'suspended' && nyala) ctx.resume(); };
    addEventListener('pointerdown', izinkan, { capture: true, passive: true });
    addEventListener('keydown', izinkan, { capture: true, passive: true });

    // Daun bertebaran di titik ketuk (lebih banyak di elemen yang bisa diklik)
    addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      const el = e.target instanceof Element ? e.target : null;
      if (!el || el.closest('input[type="range"], input[type="text"], textarea, select, canvas')) return;
      tebarDaun(e.clientX, e.clientY, !!el.closest(INTERAKTIF));
    }, { capture: true, passive: true });

    // Bunyi saat klik (termasuk lewat keyboard)
    addEventListener('click', (e) => {
      const el = e.target instanceof Element ? e.target.closest(INTERAKTIF) : null;
      if (!el || el.matches('[disabled], [aria-disabled="true"]')) return;
      const b = jenisBunyi(el);
      if (b) main(b);
    }, { capture: true });
  }

  return { main, pasang, get nyala() { return nyala; } };
})();
