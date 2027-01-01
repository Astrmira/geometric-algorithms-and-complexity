# Complete fresh independent root verification

All 1,858 unique residual branch IDs exactly match the reconstructed necessary screen's complete residual ID set. Rebuilt separately in two disjoint ranges [0,929) and [929,1858). Both batches complete with 929 certified results apiece. Of these, 1,857 monotone RUP refutations and the direct BCP contradiction at case 3207 all pass. This is a fresh full replay, not merely the first 25 branches. The entire worker proof archive, source and original inputs remain unchanged. Scope: actual central n=21, K≤6, a=b=3, d=1, C height 3, δ=3; other deficits remain separate.

`independent-root-replay.tar.gz.part-00` is the complete gzip tar archive (SHA256 b19efdcd2c1e0dc338fcb3dc1b69d56f15dd0f8d538dc613e29f9c80620ec675) containing both fresh exact output JSON files and full verification logs. Restore by copying the single part to `independent-root-replay.tar.gz`, verify hash, and extract. Original source replay commands in the parent proof packet; branch selection ranges documented in those scripts.

- `replay-d3-0-929.result.json`: SHA256 bb7e51c155e4fee0bd2bdff1d4e99a39c605cf2f4e6af32c5d70fd9850a322a3
- `replay-d3-929-1858.result.json`: SHA256 69bde9ff807f721002863ab6001c90d59cff9a2d8a02dd6b007ceb3e33aa9185
- `replay-root-0-929.log`: SHA256 0a84a9569354b2859f8f5bc5ed02b2ed2cf70f2b67d4403a7d2b801916444ee7
- `replay-root-929-1858.log`: SHA256 9f55c8d7af0b5dd5b11721e2e41f9c3b4562d8a7c8ad0d338ce4fc96eb33370f
