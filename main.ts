// Alasan terlambat paling absurd: ayam tetangga bernama Kevin menggugat
// alarm pagi ke pengadilan, dan saksi mata dipaksa hadir sebelum matahari terbit.
// Program sederhana ini menulis satu baris alasan tersebut ke berkas keluaran.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, 47 minutes late: my neighbor's rooster Kevin sued my 6 a.m. alarm for noise, and the judge made me testify before sunrise. Kevin won.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1-200`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
for (const required of ["Kevin", "47 minutes"]) {
  if (!entry.includes(required)) {
    throw new Error(`entry missing required detail: ${required}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
