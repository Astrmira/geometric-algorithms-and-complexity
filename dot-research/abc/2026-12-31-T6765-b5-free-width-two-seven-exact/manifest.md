# B5 free width-two exact seven-pair capacity (complete finite certificate)

Status: local native replay and independent certificate verification both exit 0; independent full root audit completed. Claim only c_2(7)=9 for freely placed actual-pole graph, no direct old-old, each old root has at most two actual contacts. General t≥8 remains open. The upper is computer-assisted, lower analytic and genuinely plane.


## Reproduction

Save suffixes as ordinary filenames in one directory. Standard Node.js, only assert/strict, crypto, fs; optional zlib used locally for transporting raw arrays, not required to replay. Sources use argv[1] convention under node -e. Commands:
- node logical-scan.js    (or node -e "$(cat logical-scan.js)") ; compares logical-native.json
- node -e "$(cat equiv-six-logical.js)" 6 ; compares equiv-six-logical-native.json. This exact enumeration permits singleton/width-two abstract words, not just irredundant doubles.
- node equiv-six-shape.js ; compares equiv-six-shape-native.json
- node physical-minors.js ; compares physical-native.json
- node -e "$(cat verify-certificates.js)" logical-native.json cert-part-01.json cert-part-02.json cert-part-03.json cert-part-04.json cert-part-05.json cert-part-06.json cert-part-07.json cert-part-08.json ; compares verify-native.json. The second source expects these ordered JSON array shards, not a single object. It verifies all 708 records and all 3063 certificates by independent cover derivation, increasing-index pack enumeration, and explicit original-pole branch-set BFS/adjacency. Use unmodified order for certificate digest.
- For source-side regeneration of raw full minor array, append a final line console.log(JSON.stringify(certs)); to a copy of physical-minors.js. Parse its last output line, and split every 400 entries (last part 263). No source unknown is counted as excluded. Exact concatenated compact-array SHA256 is eecd68efaf3c6b0647be11cf95fa708ced96fcb1f595959aa0981f6fa8303e77.
The saved native JSON files omit only the final newline of stdout; compare trimmed output or parse.

Local logical seven scan completed in approx 40 s (including native startup; exact times not measured); six abstract scan shorter. Physical finder completed seconds; native independent verifier completed in under several seconds: 3,770,273 combination nodes, 18,143 branch sets, 27,802 required physical adjacencies, no missing/reused cert. Source-independent literal shape check covers all seven six-coordinate logical exceptions. Exact primary logical candidate SHA 150073d8b5e8894c52166deecc6ea22d458764b7d7dac63f4b11bd5ddee67fdc. No external solver or libraries, no heuristic failure taken as proof.

## Exact dependency ledger
Earlier already frozen packets under same campaign prefix: b5-free-width-two-clique-exact-through-five-and-large-seven-eight-colors; b5-free-width-two-six-pip-classifier-actual-minor-certificates; b5-free-width-two-six-independent-poset-and-packing-enumeration; b5-antichain-width-two-complete-all-size-exact-capacity; b5-two-chain-pareto-exact-packing-and-independent-chain-physical-price; b5-no-inconsistency-pure-poset-width-two-sharp-tplus-two. See proof for their precise use. None of the common-rim capacity theorems is used.

## SHA256 and byte counts (exact note contents, no extra newline)

| File suffix | Bytes | SHA256 |
|---|---:|---|
| proof.md | 21209 | 5b42eb01ae991f45f653bef30d0d7b1ed4b7538c3f097fbeea42d75d9a507635 |
| logical-scan.js | 3930 | f5d368bdca726f57f7bd0cc85f08da54553f018e869e828c8653fe35af078e66 |
| logical-native.json | 10848 | ef968ece22818698ab33615fb7cdc1ba760e5ce965c4a4d346b9485d89ba4f1b |
| equiv-six-logical.js | 3436 | d226d01f8f0cc2184f57bb7eaddb6c434557c2654ab2315aaa66455a4ae9b455 |
| equiv-six-logical-native.json | 320 | bd32b051c7c8fd2f968d2eccaf8684bf255b4fc6502ed078e45b5d774d8015b3 |
| equiv-six-shape.js | 2264 | 4523ec0c27f77688c8932968ab324d0ac2a2e1bc9faac25e2815c327104d4df7 |
| equiv-six-shape-native.json | 721 | 8c91c592beb3917605498cbf05bd04fa97e2ffb7e5ba173949a05269f2dc5445 |
| physical-minors.js | 14524 | d43ded328fa87b83dec07666fd9207d95a995287790e8f677533574279cc25e5 |
| physical-native.json | 339 | 1c80871ab0f4e8b1d1ecd5670a7eb04c8fb40927ef05a7148f97d58544e5732a |
| verify-certificates.js | 3653 | dd2a4ffdcc29e849501b6393a73323aa300be458dc32242fdb091a2abffd2d13 |
| verify-native.json | 234 | 2d9f945b8bc3c7cc132e4db3d9c287363365339f1a006a911d316f21e327b29a |
| cert-part-01.json | 30040 | 9ae8ace15fe926814dcca64006d2cead53fb3301878cb9e584d5248d09971291 |
| cert-part-02.json | 30864 | 7ab94251eb9d418f39b1baeded94e23a99341064dd2543f67762c3bde5787e32 |
| cert-part-03.json | 30659 | 47c09b7f47b11e32bcb26a3260dcdd8ce36ccadcccd9f3e5082c5d77116a6363 |
| cert-part-04.json | 29786 | 6c73b7b082ed486b6b53d98e621ee2db2bb0b2fd1728ce5de555cc4f5fb9ba52 |
| cert-part-05.json | 29628 | 915c3198a536f78d4cc12c85d67569590cba19689169002940a8d29a477539db |
| cert-part-06.json | 30584 | 7cbaea027498ae4ef7fd2930746efb5664246bc19481430ca6c23edadeaaab95 |
| cert-part-07.json | 30466 | 7ee4bae5d87832781320e452fbb158bc320062fbe6cc35d5fdcd931a77ad1d13 |
| cert-part-08.json | 19686 | 147273c7b7214ddd6dfba3d39ca91d6e2eee6c2a17834f77130edf9638da9495 |
