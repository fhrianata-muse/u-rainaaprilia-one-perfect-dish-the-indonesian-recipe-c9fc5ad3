import * as fs from "fs";
import * as path from "path";

// One Perfect Dish — The Indonesian Recipe (run306).
// Chosen concept (agy Opus 5.5 HIGH, V6): Rawon Daging Surabaya, trimmed
// from 1028 to 993 chars — all measurements kept, no vague amounts.
const ENTRY = `Rawon Daging Surabaya

Bahan:
- sandung lamur sapi 500 g, air 2.000 ml
- kluwek 5 buah
- bawang merah 8 siung, bawang putih 5 siung, kemiri 4 butir
- kunyit 10 g, jahe 10 g, ketumbar 1 sdt, cabai merah 2 buah, terasi 5 g
- serai 2 batang, lengkuas 20 g, daun jeruk 5 lembar, daun salam 2 lembar
- garam 2 sdt, gula pasir 1 sdt, minyak 3 sdm
- tauge pendek 100 g, telur asin 4 butir, daun bawang 1 batang

Cara:
1. Rebus daging utuh di api kecil 1 jam, buang buihnya. Angkat, potong dadu 2 cm, kembalikan ke kaldu.
2. Pecahkan kluwek, pakai isi hitam legam berminyak, buang yang pahit atau apak. Rendam 50 ml kaldu panas 10 menit.
3. Haluskan kluwek, bawang, kemiri, kunyit, jahe, ketumbar, cabai, terasi. Tumis dengan serai, lengkuas, daun jeruk, salam 8 menit sampai gelap dan harum.
4. Masukkan tumisan ke kaldu, beri garam dan gula. Masak 30 menit sampai daging empuk dan kuah hitam pekat beraroma gurih seperti kacang sangrai.
5. Sajikan dengan tauge, telur asin belah, irisan daun bawang.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text !== ENTRY) {
  throw new Error("entry.txt read-back differs from ENTRY");
}
if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-1000`);
}
console.log(`entry.txt: ${text.length} chars`);
