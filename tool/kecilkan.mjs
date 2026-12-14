// Meringkas halaman hasil build.py: komentar dibuang, spasi dipadatkan, CSS diringkas,
// dan JavaScript diringkas dengan nama fungsi/variabel diganti nama pendek acak.
// Pemakaian: node tool/kecilkan.mjs <masuk.html> <keluar.html>
import { minify } from 'html-minifier-terser';
import { readFileSync, writeFileSync } from 'node:fs';

const [masuk, keluar] = process.argv.slice(2);
const asli = readFileSync(masuk, 'utf8');
const hasil = await minify(asli, {
  collapseWhitespace: true,
  conservativeCollapse: true, // sisakan satu spasi supaya jarak antar kata di teks tidak hilang
  removeComments: true,
  minifyCSS: true,
  minifyJS: {
    toplevel: true,
    compress: { passes: 2 },
    mangle: { toplevel: true },
    format: { comments: false },
  },
});
writeFileSync(keluar, hasil);
console.log(`diringkas ${asli.length} -> ${hasil.length} karakter`);
