# Menggabungkan sumber landing page menjadi satu file HTML, dalam dua bahasa.
# Pemakaian: python3 build.py src dist/index.html [--potongan] [--asli]
#   Hasil: dist/index.html (bahasa Inggris, bawaan) dan dist/id/index.html (bahasa Indonesia).
#   Sumber di src/ ditulis dalam bahasa Indonesia; versi Inggris dibuat dari kamus bahasa/en_teks.py
#   lewat tool/bahasa.mjs (butuh `npm install` sekali).
#   tanpa --potongan : dokumen HTML lengkap (siap dibuka langsung / GitHub Pages)
#   --potongan       : isi halaman saja (untuk Artifact claude.ai yang menambahkan kerangkanya sendiri)
#   --asli           : jangan diringkas (untuk tes di cek/ yang memanggil fungsi halaman secara langsung)
# Tanpa --asli, hasilnya diringkas lewat tool/kecilkan.mjs.
import re, sys, json, pathlib, subprocess, tempfile
akar = pathlib.Path(__file__).resolve().parent
src_id = pathlib.Path(sys.argv[1]); out_en = pathlib.Path(sys.argv[2])
out_id = out_en.parent / 'id' / out_en.name
BERKAS_JS = ['suara.js', 'art.js', 'hp.js', 'kebun3d.js', 'hadiah.js', 'demo.js', 'tim.js', 'bahasa.js']

IKON_BOLA = ('<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8">'
             '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9s1.3-6.3 3.9-9Z"/></g></svg>')
BAHASA = {
    'en': {
        'lang': 'en',
        'deskripsi': 'AgroSync: monitor your hydroponic garden from your phone. Try the app demo and a 3D garden that move together, '
                     'or open the real app in your browser. Meet the team behind it, too.',
        'ganti': f'<a class="ganti-bahasa" href="id/" hreflang="id" lang="id" data-bahasa="id" aria-label="Baca dalam Bahasa Indonesia" title="Bahasa Indonesia">{IKON_BOLA}ID</a>',
        'ganti_hp': f'<a class="ganti-bahasa-hp" href="id/" hreflang="id" lang="id" data-bahasa="id">{IKON_BOLA}Baca dalam Bahasa Indonesia</a>',
        # Kunjungan berikutnya: kalau sebelumnya memilih Indonesia, langsung ke /id/
        'kepala': '<script>try{if(localStorage.getItem("agrosync-bahasa")==="id")location.replace("id/"+location.search+location.hash)}catch(e){}</script>\n'
                  '<link rel="alternate" hreflang="id" href="id/">',
        'awalan': '',
    },
    'id': {
        'lang': 'id',
        'deskripsi': 'AgroSync: pantau kebun hidroponik dari handphone. Coba demo aplikasi dan kebun 3D yang bergerak bersamaan, '
                     'atau buka aplikasi aslinya di browser. Kenalan juga dengan tim di baliknya.',
        'ganti': f'<a class="ganti-bahasa" href="../" hreflang="en" lang="en" data-bahasa="en" aria-label="Read in English" title="English">{IKON_BOLA}EN</a>',
        'ganti_hp': f'<a class="ganti-bahasa-hp" href="../" hreflang="en" lang="en" data-bahasa="en">{IKON_BOLA}Read in English</a>',
        'kepala': '<link rel="alternate" hreflang="en" href="../">',
        'awalan': '../',  # halaman ini ada di /id/, jadi aset bersama ada satu folder di atas
    },
}
# Aset bersama yang dirujuk relatif; untuk halaman /id/ diberi awalan ../
RUJUKAN_ASET = ['href="demo/"', 'src="demo/pratinjau-', 'src="tim/', 'data-glb="tim/', "'tim/gltf.js'",
                'href="favicon.ico"', 'href="favicon.svg"', 'href="apple-touch-icon.png"']

def ke_style(t):
    # fill="var(--x)" -> style="fill:var(--x)" supaya didukung semua mesin browser
    return re.sub(r'(?<![\w-])(fill|stroke|stop-color)="(var\([^"]+\))"', r'style="\1:\2"', t)

def terjemahkan_en(tmp):
    sys.path.insert(0, str(akar / 'bahasa'))
    import en_teks
    kamus = pathlib.Path(tmp) / 'en.json'
    kamus.write_text(json.dumps({'teks': en_teks.TEKS, 'mentah': en_teks.MENTAH}, ensure_ascii=False))
    keluar = pathlib.Path(tmp) / 'src-en'
    hasil = subprocess.run(['node', str(akar / 'tool' / 'bahasa.mjs'), 'bangun', str(kamus), str(src_id), str(keluar)])
    if hasil.returncode not in (0, 3): sys.exit('gagal menerjemahkan')
    return keluar

def bangun(src, out, kode):
    b = BAHASA[kode]
    def baca(n): return (src / n).read_text()
    js = '\n'.join(ke_style(baca(n)) for n in BERKAS_JS)
    body = ke_style(baca('body.html')).replace('{{GANTI_BAHASA}}', b['ganti']).replace('{{GANTI_BAHASA_HP}}', b['ganti_hp'])
    dobel = re.findall(r'<[a-zA-Z][^<>]*\bstyle="[^"]*"[^<>]*\bstyle="', js + body)
    if dobel:
        print('ATRIBUT STYLE GANDA:', *dobel[:5], sep='\n'); sys.exit(1)
    (src_id.parent / ('gabung.js' if kode == 'id' else 'gabung-en.js')).write_text(js)  # cek sintaks: node --check gabung.js
    html = f'''<title>AgroSync</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="{b['deskripsi']}">
{b['kepala']}
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap">
<style>
{baca('styles.css')}
</style>
{body}
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
{js}
</script>
'''
    if b['awalan']:
        for r in RUJUKAN_ASET:
            if r not in html: sys.exit(f'rujukan aset tidak ditemukan: {r}')
            q = r[r.index('=') + 1] if '=' in r else "'"
            html = html.replace(r, r.replace(q, q + b['awalan'], 1))
    if '--potongan' not in sys.argv:
        kepala, isi = html.split('<style>', 1)
        gaya, sisa = isi.split('</style>', 1)
        html = (f'<!doctype html>\n<html lang="{b["lang"]}">\n<head>\n<meta charset="utf-8">\n'
                '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
                + kepala.strip() + '\n<style>\n:root{box-sizing:border-box}*,*::before,*::after{box-sizing:inherit}'
                'body{margin:0}[hidden]:not([hidden=until-found i]){display:none!important}\n'
                + gaya.strip() + '\n</style>\n</head>\n<body>\n' + sisa.strip() + '\n</body>\n</html>\n')
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)
    if '--asli' not in sys.argv:
        subprocess.run(['node', str(akar / 'tool' / 'kecilkan.mjs'), str(out), str(out)], check=True)
    print(kode, out, len(out.read_bytes()), 'byte')

with tempfile.TemporaryDirectory() as tmp:
    bangun(terjemahkan_en(tmp), out_en, 'en')
bangun(src_id, out_id, 'id')
