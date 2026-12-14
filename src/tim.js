/* ------------------------------------------------------------ Tim: kartu anggota + karakter chibi 3D (tim/*.glb) */
function pasangTim() {
  const bagian = document.getElementById('tim');
  if (!bagian) return;
  const kartu = [...bagian.querySelectorAll('.kartu-tim')];
  const tanpa3D = (k) => k.classList.add('tanpa-3d');
  const adaWebGL = (() => {
    try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); } catch (_) { return false; }
  })();
  if (typeof THREE === 'undefined' || !adaWebGL || !('IntersectionObserver' in window)) { kartu.forEach(tanpa3D); return; }

  // Model tertinggi ±1,36 (dengan rambut). Sisakan ruang di atas untuk lompatan animasi Happy.
  const SETENGAH = 1.3, TENGAH = .95, FOV = 24;        // setengah tinggi bidang pandang dan titik bidik kamera
  const JARAK = SETENGAH / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const aktor = [];
  let terlihat = false, jalan = false, sudahMenyapa = false;
  const jam = new THREE.Clock();

  const muatLoader = () => new Promise((ok, gagal) => {
    if (THREE.GLTFLoader) { ok(); return; }
    const s = document.createElement('script');
    s.src = 'tim/gltf.js'; s.onload = ok; s.onerror = gagal;
    document.head.appendChild(s);
  });

  const ukur = (a) => {
    const w = a.kanvas.clientWidth, h = a.kanvas.clientHeight;
    if (!w || !h) return;
    a.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    a.renderer.setSize(w, h, false);
    a.kamera.aspect = w / h; a.kamera.updateProjectionMatrix();
    if (!jalan) a.renderer.render(a.adegan, a.kamera);
  };

  const main = (a, nama) => {
    const baru = a.aksi[nama];
    if (GERAK_KURANG || !baru || a.sedang === nama) return;
    // Ganti klip tanpa crossfade: wajah diganti lewat skala (STEP), jadi campuran bobot bikin wajah ganda
    a.aksi[a.sedang].stop();
    baru.reset(); baru.setLoop(THREE.LoopOnce, 1); baru.clampWhenFinished = false; baru.play();
    a.sedang = nama;
  };

  const bingkai = () => {
    if (!jalan) return;
    const dt = Math.min(jam.getDelta(), .05);
    for (const a of aktor) {
      a.mixer.update(dt);
      a.akar.rotation.y += (a.arahTarget - a.akar.rotation.y) * Math.min(1, dt * 6);
      a.renderer.render(a.adegan, a.kamera);
    }
    requestAnimationFrame(bingkai);
  };
  const atur = () => {
    const harus = terlihat && document.visibilityState === 'visible' && !GERAK_KURANG && aktor.length > 0;
    if (harus && !jalan) { jalan = true; jam.getDelta(); requestAnimationFrame(bingkai); }
    else if (!harus) jalan = false;
  };

  const siapkan = (k, gltf) => {
    const kanvas = k.querySelector('.tim-chibi'), panggung = k.querySelector('.tim-panggung');
    const renderer = new THREE.WebGLRenderer({ canvas: kanvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setClearColor(0x000000, 0);
    const adegan = new THREE.Scene();
    adegan.add(new THREE.HemisphereLight(0xffffff, 0xb9c9b5, .95));
    const sinar = new THREE.DirectionalLight(0xffffff, .75); sinar.position.set(1.5, 3, 4); adegan.add(sinar);
    const kamera = new THREE.PerspectiveCamera(FOV, 1, .1, 50);
    kamera.position.set(0, TENGAH + .08, JARAK); kamera.lookAt(0, TENGAH, 0);
    const akar = gltf.scene; adegan.add(akar);
    const mixer = new THREE.AnimationMixer(akar);
    const aksi = {};
    for (const klip of gltf.animations) aksi[klip.name] = mixer.clipAction(klip);
    if (!aksi.Idle) throw new Error('klip Idle tidak ada');
    aksi.Idle.play(); mixer.update(0);
    const a = { kartu: k, kanvas, renderer, adegan, kamera, akar, mixer, aksi, sedang: 'Idle', arahTarget: 0 };
    mixer.addEventListener('finished', () => { if (a.sedang !== 'Idle') { a.aksi[a.sedang].stop(); a.aksi.Idle.reset().play(); a.sedang = 'Idle'; } });
    aktor.push(a);
    ukur(a);
    if ('ResizeObserver' in window) new ResizeObserver(() => ukur(a)).observe(kanvas);
    kanvas.classList.add('siap');

    // Interaksi: ketuk/Enter untuk menyapa, kursor membuat karakter menoleh
    const nama = k.querySelector('h3').textContent.trim();
    panggung.tabIndex = 0;
    panggung.setAttribute('role', 'button');
    panggung.setAttribute('aria-label', `Sapa karakter 3D ${nama}`);
    let giliran = 0;
    const sapa = () => main(a, giliran++ % 2 ? 'Happy' : 'Giggle');
    panggung.addEventListener('click', sapa);
    panggung.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sapa(); } });
    k.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') main(a, 'Happy'); });
    k.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = kanvas.getBoundingClientRect();
      a.arahTarget = Math.max(-.6, Math.min(.6, ((e.clientX - (r.left + r.width / 2)) / r.width) * .9));
    });
    k.addEventListener('pointerleave', () => { a.arahTarget = 0; });
  };

  const muat = async () => {
    try { await muatLoader(); } catch (_) { kartu.forEach(tanpa3D); return; }
    const loader = new THREE.GLTFLoader();
    await Promise.all(kartu.map((k) => new Promise((ok) => {
      const url = k.querySelector('.tim-chibi')?.dataset.glb;
      if (!url) { tanpa3D(k); ok(); return; }
      loader.load(url, (g) => { try { siapkan(k, g); } catch (_) { tanpa3D(k); } ok(); }, undefined, () => { tanpa3D(k); ok(); });
    })));
    atur();
    if (terlihat) sapaPertama();
  };
  // Saat bagian Tim pertama kali terlihat, ketiganya menyapa bergantian
  const sapaPertama = () => {
    if (sudahMenyapa || !aktor.length) return;
    sudahMenyapa = true;
    aktor.forEach((a, i) => setTimeout(() => main(a, 'Happy'), 300 + i * 380));
  };

  let dimuat = false;
  new IntersectionObserver((en) => {
    if (en.some((e) => e.isIntersecting) && !dimuat) { dimuat = true; muat(); }
  }, { rootMargin: '600px 0px' }).observe(bagian);
  new IntersectionObserver((en) => {
    terlihat = en[0].isIntersecting;
    if (terlihat) sapaPertama();
    atur();
  }, { threshold: .15 }).observe(bagian.querySelector('.tim-grid'));
  document.addEventListener('visibilitychange', atur);
}
pasangTim();
