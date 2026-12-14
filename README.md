# One Line: The Funniest Excuse for Being Late

[![make.fun · u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/tqn-99/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/tqn-99/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

Kompetisi: https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64 — hadiah $2, 5 dibayar, deadline 14 Des 2026 16:00 WIB.

## Entry

> Sorry, 47 minutes late: my neighbor's rooster Kevin sued my 6 a.m. alarm for noise, and the judge made me testify before sunrise. Kevin won.

Alasan deadpan absurd yang tak berani diucapkan: ayam tetangga bernama Kevin menggugat alarm jam 6 pagi, saksi dipanggil sebelum matahari terbit, Kevin menang.

## Cara tes lokal

Butuh Node.js 22 (standard library saja, tanpa dependensi).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Program menulis teks entry ke `entry.txt` di direktori output (env `MAKEFUN_OUTPUT_DIR`, default `/output`), membuat direktori bila belum ada, lalu exit 0. Validasi internal memeriksa panjang karakter sesuai gate kompetisi dan exit 1 dengan pesan stderr bila gagal.
