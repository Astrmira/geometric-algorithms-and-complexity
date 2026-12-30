# Frozen full seven-letter positive witness bank

Companion to [T3030](../2026-12-30-T3030-c7-seven-label-weak-ds3/). Actual complete 51,128 uniform positive banks frozen as compressed JSONL (no LP solver required for replay). Root independently generated and pure-integer checked the complete stream, with 7,073,280 strict comparisons, minimum scaled gap 1, witness SHA256 ad74f1c8f243112c83ec93463e9ea8e7656591ecaa4cb071de52c2db9f71997d.

- uniform-positive.jsonl.gz: 2501368 bytes, compression SHA256 54898d9e589ff63192f81bfb3df77d874b045aa5b83c1ed0889d2e35f74db12b, Git blob 9b160718fe12b28e8ab4c030d881c8ac3045ab5980b6d9a68780e87a8612f857.
- maximal7.txt.gz: 152173 bytes, compression SHA256 01f30e6fdc7c944d92ead3c9b6b53d1936b1ae19c14721456bf7ac85db747e77; uncompressed SHA256 d028e5c8a353039147f301eb527e275e40134a984c2e32ea66fa18733d6472e6.

Pure exact check from this directory:

```sh
gzip -dc maximal7.txt.gz > maximal7.txt
gzip -dc uniform-positive.jsonl.gz | python ../2026-12-30-T3030-c7-seven-label-weak-ds3/verify-positive-jsonl.py maximal7.txt ../2026-12-30-T3030-c7-seven-label-weak-ds3/exceptions.json
python ../2026-12-30-T3030-c7-seven-label-weak-ds3/check-exceptions.py ../2026-12-30-T3030-c7-seven-label-weak-ds3/exceptions.json
```

For independent completeness, re-enumerate the maximal key stream using T3030 enumerate.js and compare the uncompressed SHA. Scope finite seven-letter strict sampled and maximal literal realizability, not arbitrary alphabet.
