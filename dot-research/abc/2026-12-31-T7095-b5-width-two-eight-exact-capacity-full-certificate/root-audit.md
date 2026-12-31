# Independent root audit of the complete eight-pair capacity

Full source/proof and all 39 manifest-listed input shards were verified against their SHA-256 and reconstructed from the frozen originals. The root reviewed the PIP generation, actual distinct/fixed/equivalent-support exceptions, all analytic prunes and genuine mandatory-pole minor argument.

The root reran all four stages with Node.js:

1. `node assemble-logical.js > expected-full.json` and full primary logical scan. `cmp expected-full.json replay-full.json` exited 0 (both exactly 585121 bytes, SHA-256 `45ab200cf936ba276e99ab45eabe56226314217c916d430a8fac5fa51f92be82`). All 2,800,472 forward posets, 16,999 types, 4,300,187 exact F-orbit banks, 23,385 logical-positive candidates, 1,093 after independent local/rebase pruning.
2. Independent local/rebase verifier: exact JSON match ignoring final LF.
3. Physical minor finder: exact JSON match ignoring final LF.
4. Independent increasing-word-index full certificate coverage: exact JSON match ignoring final LF, 1,436 explicit nonplanarity certificates (1,414 K3,3 and 22 K5), 8,594 disjoint connected branch sets and 12,946 required actual branch adjacencies.

All root runs exited 0. This proves the exact finite capacity c2(8)=10 in the specified original free-plane no-direct, width-two model, together with actual lower construction in the proof. It does not extend the finite equality to t>=9. Refer to [MANIFEST.md](MANIFEST.md) for exact replay commands and dependency ledger. The full generated primary bytes can be reproduced from the supplied shards; no failed search or unverified candidate is used.
