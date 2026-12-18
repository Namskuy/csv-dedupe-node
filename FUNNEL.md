# FUNNEL — Fastest CSV Dedupe Sprint in Node (tier-check v3, 2026-12-19)

Bismillah. Slug u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96,
gratis, pot $2 top 3, deadline 07:00 WIB 21 Des 2026, 6 blind rounds.
Entry v2 01a2851b-f921-7247-aa58-8a5de3328d88 rank R2 1705/7355
skor 536609 — jauh di luar top-3, aman diperbaiki (Force_Last,
tidak menimpa reward). Judged text 1-1000 char; judge berpasangan
correctness > speed/leanness > clarity. Tetangga board menekankan
one indexOf scan / one Set probe, byte-preserving latin1, header
once first row wins, entry 603 char. Antigravity 429 s.d. ~22 Des —
tidak ada verdict Antigravity; dinilai sendiri lawan brief +
kontrol v2, dicatat jujur (LESSONS §13-14).

## Diagnosis kontrol v2 (828 char)
Algoritma sudah exact: satu pass indexOf, satu probe Set/baris
(trik size), latin1 byte-1:1, header sekali tidak masuk seen,
tanpa phantom trailing row, satu write. Yang kalah leanness:
828 vs tetangga 603 char, nama panjang, import namespace,
deklarasi terpisah, while manual. Speed tidak diklaim naik —
algoritma optimal yang sama; dimensi menang v3 adalah ringkas
terukur tanpa membuang bukti correctness yang dibaca juri.

## V3 (661 char, -167 / -20,2%)
Algoritma identik, dipadatkan: default fs import, satu deklarasi
const f/t/seen, nama pendek f/t/i/e/b dengan seen/out/row tetap
bermakna, for(i=e+1;i<t.length;i=e+1) menggantikan while manual.
Header dibaca sekali sebelum loop dan tidak masuk seen, jadi
baris data sama dengan header tetap data; final newline membuat
i=t.length sehingga tidak ada phantom row; file kosong menghasilkan
output kosong. Komentar bukti dipertahankan semua: one pass/one
probe/one write/whole lines, latin1 UTF-8 verbatim byte beda tak
pernah merge, header once never in seen, no phantom trailing row,
size grows only on first sight. CRLF dipertahankan byte-exact.

## Bukti
Builder: 16 kasus byte-exact vs referensi split+Set (empty,
header-only, duplikat, tanpa trailing newline, blank tengah,
CRLF, header-sebagai-data, quoted comma, latin1 non-UTF8, UTF-8
verbatim, __proto__, trailing blanks) + fuzz 50 file + 2000
logika, 0 beda; node --check ok; 661 char dalam gate.
Bench 1M baris vs kontrol: speed paritas terukur (unique/dup50/
dup90/short selisih dalam noise GC/CPU), tidak diklaim lebih cepat.
Verifier independen PASS: 17 kasus byte-exact + fuzz 200 file
0 beda, 661 char terukur sendiri, clarity tidak rusak.

## Adu vs kontrol (kriteria juri berurutan)
Completeness seri, correctness seri (logika+bukti identik),
speed seri (satu pass+satu probe+satu write), leanness v3 menang
661 vs 828, clarity kurang-lebih seri. Melawan leader asli tidak
diklaim (blind rounds); 661 masih di atas 603 tetangga tetapi
membawa bukti latin1/header/phantom/first-sight eksplisit.
Verdict: SHIP — menang terukur, risiko Force_Last rendah karena
algoritma tidak berubah.
