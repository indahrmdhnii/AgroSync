// Terjemahan saat build: sumber ditulis dalam bahasa Indonesia, versi Inggris dibuat dari kamus.
//   node tool/bahasa.mjs ekstrak <berkas...>          daftar teks yang bisa diterjemahkan (JSON)
//   node tool/bahasa.mjs bangun <kamus.json> <folder-src> <folder-keluar>   terjemahkan semua .js/.html/.css
//   node tool/bahasa.mjs terjemah <kamus.json> <masuk> <keluar> <js|html>
// Unit terjemahan = potongan teks di antara tag HTML (di-trim) dan nilai atribut aria-label/alt/title/placeholder,
// diambil dari literal string/template JS atau dari HTML. Kamus juga boleh berisi "mentah": penggantian substring
// sumber apa adanya (untuk kasus yang terpotong ${...}).
import fs from 'node:fs';
import * as acorn from 'acorn';

const ATRIBUT = /\b(aria-label|alt|title|placeholder|aria-roledescription|aria-valuetext|content|data-judul|data-teks)="([^"]*)"/g;

// Pecah satu potongan menjadi unit {awal, akhir, teks} (posisi relatif terhadap potongan)
function unit(s, html = false) {
  const hasil = [];
  let i = 0, kode = false;
  const tag = /<[^>]*>/g;
  let m;
  const dorong = (a, b) => {
    const isi = s.slice(a, b);
    const t = isi.trim();
    if (!t || kode) return;
    const kiri = isi.indexOf(t);
    hasil.push({ awal: a + kiri, akhir: a + kiri + t.length, teks: t, jenis: 'teks' });
  };
  while ((m = tag.exec(s))) {
    dorong(i, m.index);
    const isiTag = m[0];
    if (html && /^<(script|style)\b/i.test(isiTag)) kode = true;
    if (html && /^<\/(script|style)\b/i.test(isiTag)) kode = false;
    let a;
    ATRIBUT.lastIndex = 0;
    while ((a = ATRIBUT.exec(isiTag))) {
      if (a[1] === 'content' && !/name="description"|property="og:/.test(isiTag)) continue;
      const nilai = a[2].trim();
      if (!nilai || nilai.includes('${')) continue;
      const pos = m.index + a.index + a[0].indexOf('"') + 1 + a[2].indexOf(nilai);
      hasil.push({ awal: pos, akhir: pos + nilai.length, teks: nilai, jenis: 'atribut' });
    }
    i = m.index + isiTag.length;
  }
  dorong(i, s.length);
  return hasil;
}

// Potongan teks dari sumber JS: isi literal string dan bagian statis template literal
function potonganJS(src) {
  const out = [];
  for (const tok of acorn.tokenizer(src, { ecmaVersion: 'latest', sourceType: 'script' })) {
    if (tok.type === acorn.tokTypes.string) out.push({ awal: tok.start + 1, akhir: tok.end - 1, kutip: src[tok.start] });
    else if (tok.type === acorn.tokTypes.template) out.push({ awal: tok.start, akhir: tok.end, kutip: '`' });
  }
  return out;
}

function semuaUnit(src, jenis) {
  if (jenis === 'html') return unit(src, true).map((u) => ({ ...u, kutip: null }));
  const res = [];
  for (const p of potonganJS(src)) {
    for (const u of unit(src.slice(p.awal, p.akhir))) res.push({ ...u, awal: p.awal + u.awal, akhir: p.awal + u.akhir, kutip: p.kutip });
  }
  return res;
}

const kelihatanTeks = (t) => /\p{L}{2}/u.test(t) && !/^[a-z0-9_.\/#:%-]+$/.test(t) && !/^[\w-]+(\s+[\w-]+)*$/.test(t) || /[A-Z][a-z]/.test(t) || /\s/.test(t) && /\p{L}/u.test(t);

function lolos(t, k) {
  if (k === '`') return t.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
  if (k === "'") return t.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  if (k === '"') return t.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  return t;
}

export function terjemah(src, jenis, kamus, terpakai = new Set()) {
  // 1) penggantian mentah dulu (berurutan, harus ketemu)
  for (const [dari, ke] of kamus.mentah || []) {
    if (!src.includes(dari)) continue;
    src = src.split(dari).join(ke); terpakai.add('mentah:' + dari);
  }
  if (jenis === 'css') return src;
  // 2) unit teks
  const units = semuaUnit(src, jenis);
  let out = '', i = 0;
  for (const u of units) {
    const ke = kamus.teks[u.teks];
    if (ke === undefined) continue;
    terpakai.add(u.teks);
    let isi = ke;
    if (u.jenis === 'atribut') isi = isi.replace(/"/g, '&quot;');
    out += src.slice(i, u.awal) + lolos(isi, u.kutip);
    i = u.akhir;
  }
  return out + src.slice(i);
}

const [, , perintah, ...arg] = process.argv;
if (perintah === 'ekstrak') {
  const peta = new Map();
  for (const f of arg) {
    const src = fs.readFileSync(f, 'utf8');
    const jenis = f.endsWith('.html') ? 'html' : 'js';
    for (const u of semuaUnit(src, jenis)) {
      if (!kelihatanTeks(u.teks)) continue;
      const baris = src.slice(0, u.awal).split('\n').length;
      if (!peta.has(u.teks)) peta.set(u.teks, []);
      peta.get(u.teks).push(`${f.split('/').pop()}:${baris}`);
    }
  }
  console.log(JSON.stringify([...peta].map(([t, l]) => ({ t, l: l.slice(0, 3).join(' ') })), null, 0));
} else if (perintah === 'bangun') {
  // node tool/bahasa.mjs bangun <kamus.json> <folder-src> <folder-keluar>
  const [fKamus, dari, ke] = arg;
  const kamus = JSON.parse(fs.readFileSync(fKamus, 'utf8'));
  const terpakai = new Set();
  fs.mkdirSync(ke, { recursive: true });
  for (const f of fs.readdirSync(dari)) {
    const jenis = f.endsWith('.js') ? 'js' : f.endsWith('.html') ? 'html' : f.endsWith('.css') ? 'css' : null;
    if (!jenis) continue;
    fs.writeFileSync(`${ke}/${f}`, terjemah(fs.readFileSync(`${dari}/${f}`, 'utf8'), jenis, kamus, terpakai));
  }
  const tak = [...Object.keys(kamus.teks).filter((k) => !terpakai.has(k)), ...(kamus.mentah || []).map(([d]) => 'mentah:' + d).filter((k) => !terpakai.has(k))];
  if (tak.length) { console.error('Entri kamus tidak terpakai (sumber berubah?):'); for (const k of tak) console.error('  ' + k); process.exitCode = 3; }
} else if (perintah === 'terjemah') {
  const [fKamus, masuk, keluar, jenis] = arg;
  const kamus = JSON.parse(fs.readFileSync(fKamus, 'utf8'));
  const hasil = terjemah(fs.readFileSync(masuk, 'utf8'), jenis, kamus);
  fs.writeFileSync(keluar, hasil);
}
