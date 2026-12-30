# Two-sided bad-crossing graph strict obstruction archive

Nine files frozen/readback verified. Stem `b5-two-sided-bipartite-bad-crossing-graph-strict-obstruction-`. Primary witness analytical; small terminal count and edge count minimality use independent finite controls. Run the two main replays with Node v24.24.0. First stdout JSON line (including LF) equals small-complete-native.json; the edge-minimum replay prints two JSON lines equaling eight-root-edge-minimum-native.jsonl. Runtime lines only in logs. The optional first-search.js reproduces the historical 10-edge witness, not necessary for final proof.

Dependency: arbitrary-bipartite-disk-crossing-closure-and-multiface-feasibility proof, for exact union of two closed relations. Direct hand nonrealizability uses only crossing necessity and old face locality.

| suffix | bytes | SHA256 |
|---|---:|---|
| proof.md | 7282 | a3304e4a049259eb9f5b3c218d7f2aa224ef83f2cfc41e37a83959df6c9099cb |
| small-complete-replay.js | 2635 | 73a10afdbdf4aa476fd968adbe0c9af4a794e869bcd1ebeb84d6bc4005bf704e |
| small-complete-native.json | 3943 | 955597f3d61746f037b46990ef3db2e05483190fa5e04a70da6350c288a873d0 |
| small-complete-native.log | 3985 | 3629178087d51fd2cd05d221563b36ee4be028dc31bdcaf972850d49760aaee8 |
| eight-root-edge-minimum-replay.js | 2161 | 6ef5cb83d7b45348dfe220aa02dd21801fe5e2e7273ce819511c152587ba6e22 |
| eight-root-edge-minimum-native.jsonl | 922 | c7938b971b3ae08a92bdd1a14ba583ddb1550e2769c12237df15b4411812db2d |
| eight-root-edge-minimum-native.log | 966 | 6b417dac8f205f064296969100323490e9e6d42180c16705f02716fac695de21 |
| first-search.js | 2586 | c5d1ee1d75a0a1af99a783928d9b91d03c6f0e833624f5f0fa2b62c5e86adf28 |
| first-search-native.log | 886 | fcdf9c0d7c42c082d985e5271a071eb1192d09e932e1892f8825074c3af3c4ac |
