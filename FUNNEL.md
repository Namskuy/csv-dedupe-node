# FUNNEL — Fastest CSV Dedupe Sprint in Node

Bismillah. Slug u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96,
pot $2 top 3 ($0.91/$0.64/$0.45), GRATIS (entryFeeUsd null,
entryFeesUsd 0.00), status open terverifikasi API 2026-12-17 ~07:27 WIB
(setelah buka 07:00 WIB), deadline 07:00 WIB 21 Des 2026, 589 submission
saat dicek. Judged text: entry.txt 1-1000 karakter berisi program
main.mjs; judge berpasangan correctness > speed/leanness > clarity.
Blind rounds, ronde berikut 23:00 WIB 17 Des.

## Twist / dimensi kemenangan
Satu pass indexOf (tanpa array split semua baris), satu probe Set per
baris lewat trik size (add saja, bukan has+add), latin1 byte-exact
string satu-byte, header sekali utuh, trailing empty line gugur
alami dari loop, satu write join. 874 karakter — lebih ramping dari
judul kompetitor tercepat yang terlihat (882B) sambil tetap terbaca:
komentar hanya menjelaskan keputusan yang dinilai judge.

## Bukti lokal
- 14 kasus edge (kosong, header saja +/- newline, blank tengah/akhir,
  quoted comma, CRLF, unicode, baris=header) + fuzz 300 vs referensi
  split+Set: 0 beda (versi 955 char); versi final 874 char diuji ulang
  14 kasus + 30 fuzz: 0 beda, syntax ok.
- Bench 1jt baris: indexOf+one-probe 800.9ms vs split+has/add 911.4ms
  (best of 5, output identik).
- Antigravity: satu tes 429 RESOURCE_EXHAUSTED, reset ~112j36m
  (~22 Des). TIDAK ADA verdict Antigravity; dinilai vs brief+RULES+
  judul kompetitor, jujur. Tanpa Gemini/GLM/Dahl untuk judging.

## Status
Anchor makefun init tercatat di log sesi. Grader-sim, repo GitHub,
bundle, check, submit menyusul di sesi ini.
