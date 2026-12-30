# All-color multi-theta exact price archive

Seven files frozen and SHA256 verified after shared-note readback. Filenames below follow archive stem `b5-all-color-branch-theta-variable-rotation-exact-price-`. Copy each as a plain file. Node v24.24.0, no dependencies other than Node built-in strict assertions; run each .js and compare its first stdout JSON line including newline with corresponding native.json. native.log adds observed time, user CPU and sys CPU lines, not expected to match byte-for-byte.

Analytical dependencies: the disk alternating-neighbor matching, adjacent-edge capacity, anchored matching, and mixed/mixed cross-only checker lemmas with full proofs in `b5-mixed-branch-theta-rotation-face-sharing-exact-price-proof.md` (prior separate archive, SHA256 30541a8f…); this addendum recaps those statements and their main proof and derives the new mixed/mono bundle charges and physical disjoint witness sum independently. The primary result is a proof for arbitrary sizes; the separate small-bank exhaustive check is independent control, not an assumption in proof.

| filename suffix | byte size | SHA256 |
|---|---:|---|
| proof.md | 28575 | 7046ffe220349b46711a6bcd1277767850a065fd701d0caceb4a7f9d7dcbea38 |
| replay.js | 10259 | 4634149db85f570a17197423c90cb0261d402a82882f02e4ed9a749c2db8d1fd |
| native.json | 3449 | 683fc89fc1f4f2ce048577b330b51c73b10bc18afe40b83b574ccd00d7436950 |
| native.log | 3491 | 06bb621d1ba4d1558f96d3159acaec6cdfc7cac741780066d4bc646a583b2e6c |
| small-complete-replay.js | 8972 | 359b23a49449892de99af662f1300ee4a3ed5d7bb412ea85d7219a53e0832312 |
| small-complete-native.json | 4618 | b4afe8eeaa32d6423bb3c977084b687e64e3e779538b2a95f72d48b9124c4743 |
| small-complete-native.log | 4660 | a2024d66d7f495ff6290d18aa714c663ea71fae5ef6863f5a7dda42fbfee8b80 |
