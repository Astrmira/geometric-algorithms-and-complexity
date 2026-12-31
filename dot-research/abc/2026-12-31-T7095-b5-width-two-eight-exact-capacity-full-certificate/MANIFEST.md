# B5 free width-two exact capacity eight: complete replay bundle

All listed files are included in this public packet directory. This proof is a finite computer-assisted upper and actual analytic lower, not a general all-budget assertion. Model: free old vertices, no direct old-old wires, at most two actual contacts per old, arbitrary actual hidden comparison wires, paid physical matching pairs. Distinct from fixed-common-rim.

## Replay (Node.js, no external package)

In directory containing all files:

```sh
node assemble-logical.js > expected-full.json
node assemble-logical.js survivors > survivors.json
node --max-old-space-size=1024 -e "$(cat logical-scan.js)" 8 > replay-full.json 2> logical-progress.log
cmp expected-full.json replay-full.json
node -e "$(cat independent-local-rebase.js)" logic-part-*.json > independent-local-replay.json
node physical-minors.js > physical-replay.json 2> physical-progress.log
node verify-certificates.js survivors.json cert-part-*.json > verify-replay.json
```

The three latter summary comparisons are exact JSON equality, ignoring a final newline. Source primary logical prints all 23,385 logical-positive bank IDs and 1,093 local-survivor records, not just counts. Independent local rebase checks all 23,385 positive banks with a different exact recursion. Independent physical certificate verifier does not use finder: reconstructs mandatory actual edges differently, scans all full actual word packs increasing word index, verifies 1,436 original-vertex branch-set minors and exact cert coverage. To reproduce the finder’s raw certificates, append `console.log(JSON.stringify(certs));` after its final summary line in a *copy* of its source.

Main logical full payload SHA (before sha field): 85c89efb91e6d7ccaa051c53a3d621f0428a19a56e80689a11b195f137714db9.
Independent local aggregate payload SHA: b391aae3ab3ee332330673bf6991958b9987c34880c2e1985f7fcac1b4be8e7c.
Ordered raw 1,436 cert array SHA: 758a896cc86db21e5196564b4795f30961fd879a4bb8bdc898d21a801f43dc6d.

Primary logical: all 2,800,472 forward posets, 16,999 unlabeled types, 4,300,187 F-orbits; 2,304,148 exact ordinary packing calls; 23,385 logic-positive; 19,820 actual legal-row rebase exclusions; 3,565 local exact calls; 1,093 remain. Physical: 649 base hidden graph certs and 787 locally surviving full pack certs, zero unknown (1,414 K3,3, 22 K5). Independent actual full pack check: 1,577 complete (790 local rejected), 787 certified; exactly 8,594 disjoint connected branch sets and 12,946 required branch adjacencies checked, all 1,093 logical survivor witnesses also checked. All deterministic counts in source summaries. Full primary replay is finite and the slow stage; independent local verification is separately replayable in shards. Primary native and all second independent checks exited 0; no failed budget treated as exclusion.

Dependencies: proof §8, earlier already frozen exact seven-pair upper and logical independent logical row-hitting scan, seven-rebase-and-eight-equivalent-coordinate-exception (public packet 2026-12-31-T6895-b5-seven-rebase-eight-equal-exception), rooted all-size rich-core and coherent-merge theorem, two-minimal-root arbitrary merging, F-empty and product-chain bounds, the actual old-degree-two matching-adjacent corner theorem (dot-research/abc/2026-12-30T1625Z/proof-all-t.md §§2–3). Single-hole/adjacent-two-hole theorems not used; holeCut=0.

## Byte counts and SHA256
- `proof.md` — 21487 bytes — `1b2b2ab778bb65623a94aa2b0864bbd57135cb83bc85f4f5f64ebcf1b3304104`
- `logical-scan.js` — 6695 bytes — `267489e58b888b91d1ec5cbcbae058c24b992d44377f7c96f3d43caeffdeaf1a`
- `logical-summary.json` — 527 bytes — `f7373d47b655e01e77674a406796ec24323664f2b8c83220b40a91e6a22092a3`
- `logic-part-01.json` — 22884 bytes — `0c05fba466425570d636a1837b6f8796cfd9bbbd3bef9f12c25c53adbb7b8d75`
- `logic-part-02.json` — 23497 bytes — `a82a817f32fc3d10927110bd5e43a3673ddaa465adcfbcbf1aa40cde45f4a4a6`
- `logic-part-03.json` — 25934 bytes — `16aa46e563ac201eb5050a0ddc565e5459519f896202a60068c57091e7b4ea9a`
- `logic-part-04.json` — 25720 bytes — `4ceb2b3f44cdbc940174434a5571d83718fa9a76ad4ef9091ecef289ccba5052`
- `logic-part-05.json` — 25671 bytes — `1ad7467e4766bf9932e95d9ac076cb96ffe00910f9782a18b9e40d1f3b16ef60`
- `logic-part-06.json` — 25959 bytes — `796357b37d061d9189bf1aff4e6cb9131b6d96eb317d9c998a58910cad503527`
- `logic-part-07.json` — 25076 bytes — `612b36d6d3933ed2e2db5b80f80033986ae6c8ac7003f74bb905d32314f944b6`
- `logic-part-08.json` — 24175 bytes — `b9d10c181797bb30bc8775239c303bbb597a84aaa0b631cfe1a0a84940425640`
- `logic-part-09.json` — 24657 bytes — `e1e9d50374fad12132b9545c07d3feb302e440fe0a3f75b3568a5fbbfa2b7c6b`
- `logic-part-10.json` — 27244 bytes — `191bb6ed146db0b5112aa143ea94fc8c8be2d1b4cffc969aaf6ec1c90118c35b`
- `logic-part-11.json` — 26694 bytes — `121df806db2998f94cc0bd047cfb29d8721817849370598b86f809a2e6097a32`
- `logic-part-12.json` — 26158 bytes — `05638f28ce2abaa313b868f07a957b775a375146fdf424929be74ad7171b228a`
- `logic-part-13.json` — 26106 bytes — `d540e8c2b0fe31c50ea350852d609e6a9911eb6955e64cdd0441b6a7418ef3dc`
- `logic-part-14.json` — 25041 bytes — `03cb049df6313069a4d4ed50a8984a74573cdff6ba4552d228726ccfed4c007c`
- `logic-part-15.json` — 24953 bytes — `533ff650d65684fe6e290ad256410c53f54a8d294edcaa6d8d27d78ca5b9b333`
- `logic-part-16.json` — 14208 bytes — `a93a6f501c640fe4d75f4155384b1248e2e96541a69257b560ebb19c317a6a09`
- `survivor-part-01.json` — 24683 bytes — `f3b1ac8f08c5b9acc8f540d7cd4d184790eadeba89298eb875ab62237b776161`
- `survivor-part-02.json` — 25433 bytes — `1d8dd044ec4edfd4e72ad52da9f193a60e60423743983f4e8babb562fef35cd6`
- `survivor-part-03.json` — 26756 bytes — `c8fb7f2c4c05511e62559f36bfbab6657565e4675ceed5be6bf890ca74adeb39`
- `survivor-part-04.json` — 26954 bytes — `0c622048a5ae2935a62a850e89a6539eeda15c20697a11dc2cc9d4974b1c786d`
- `survivor-part-05.json` — 26316 bytes — `02d445488ca377cdee5771ead7a5ff0cb69196ed2bc3888dfde072181666d3a3`
- `survivor-part-06.json` — 26278 bytes — `eb01898ebfb00b8e3fd6d26de02fafc074d27fcaf0e381448b79aaf5044888df`
- `survivor-part-07.json` — 26699 bytes — `1c02b563f12d824c49f25895ede96c9053481cbe91ba77e078fd32cc1d15fc5c`
- `survivor-part-08.json` — 7502 bytes — `1fa09d9cec95fd1f9aecf3818cf45b487872a31aa4cb58820b267ce1d76d2b48`
- `cert-part-01.json` — 30205 bytes — `69f1af4e5ed16e03d2c3f363a9d23d1d971bdeb79e5a0a0e37e5d17174ee62a6`
- `cert-part-02.json` — 30156 bytes — `7b832183af936c325e82f6f284dccc7d4fc04e1a03090817fe493ec3259818eb`
- `cert-part-03.json` — 30405 bytes — `85a3ca94ffbd581d2dea2723bf1807b6b1c8ec4a3a7e0b310d8da1676dc75642`
- `cert-part-04.json` — 30238 bytes — `9128cd3ae19fbcaf6a6aad32f1293b024425f59b0718fccaa83ebfb7ea6e10c1`
- `cert-part-05.json` — 3128 bytes — `bd2eb43c461b1a6c834ae904906ba4620f8431b41b0008d7eff21709cf920723`
- `physical-minors.js` — 23919 bytes — `b3ca04c2b81599ed20683783666b3c010a5b06bd93af79b7bd0b8a7ee05d5f9d`
- `physical-native.json` — 370 bytes — `34541bf1a4e7ee4dd268f56205150a5a044f03d2b219034bf77c21aa188ede41`
- `independent-local-rebase.js` — 3411 bytes — `f8b1c539211c6d7b28dc1ab0506fd4a84581b353a8141868bf7991f26cfc145e`
- `independent-local-native.json` — 18448 bytes — `c45c69b848b2854b07bf23b82fd2039867dd84818e0cbbcfc4c85437488ec2c5`
- `verify-certificates.js` — 4436 bytes — `4b62fa5cbd9b8934d41969a38cb36ee96c104a908821dcd01cf69eced45c2e4d`
- `verify-native.json` — 322 bytes — `648d7edcb638e0d4171c729b375d7b4c8d867b1d30ea96a166a85fae47f25be4`
- `assemble-logical.js` — 657 bytes — `b1643dab9f5efee248e4c94e3425609a2d14281a7a1b7d08515b0d430542f149`
