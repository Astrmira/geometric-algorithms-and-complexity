# Fixed polyhedral mixed-branch scaffold exact formula archive

Seven files frozen with readback SHA256. Stem: `b5-fixed-polyhedral-mixed-branch-face-sharing-exact-price-`. Run both replay .js files using Node v24.24.0 (plain Node built-ins only). Their stdout JSON line plus newline must match corresponding native.json. Native.log adds actual CPU timing, not expected to reproduce byte-identically. Independent small controls' records are compact base36 (documented in proof), preserving numerical fields; all files below <40000 chars.

Dependency: prior mixed-branch multi-theta proof `b5-mixed-branch-theta-rotation-face-sharing-exact-price-proof.md` for the actual disk alternating matching/capacity and two mixed arcs cross-only lemma. This new theorem includes direct proof of noncrossing clique necessity, ≥3 clique internal-color feedback, additivity and full scaffold embedding. The all-color theta theorem is separate and not an assumption.

| suffix | bytes | SHA256 |
|---|---:|---|
| proof.md | 26357 | 407c44ec3d55b2c0e61a1f6d72129245b2836c493d845f8bea39d53c52cfd7c2 |
| replay.js | 9283 | cb5a46fecacece180e432ff285cc1b40e69ec97cdb78d932f8f8eb4e56a248e3 |
| native.json | 1043 | 22f90cff20ed5aab11f0800c101433d7c64df3de2cc03259348655ea0087ffd6 |
| native.log | 1085 | 4953b482b8a1ccab66e9ccd0078e3e829770eee3ab42b91aaa53a69da27d3d3a |
| small-complete-replay.js | 6629 | 810c086390da4d58bd86927d59d499f5697375af0613dfb21ed91ab7b38cee18 |
| small-complete-native.json | 32080 | f57b6389ea6762d1d9e28684913b615767a8d80bb2702fbb56fdfc22e8e45ac9 |
| small-complete-native.log | 32122 | b017c1e134ff08b53c05e036ffe611d9f2546c1681349690bdb43e8dcae4fa3e |
