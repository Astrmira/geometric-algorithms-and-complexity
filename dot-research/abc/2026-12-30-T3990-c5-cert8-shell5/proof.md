# Exact GP inclusion-cover certificates around main-seven: radius-eight joint retention and radius-five exclusion

## Scope and conclusions
The fixed base is the true sixteen-site main seven-safe-five stock and its north-pole inverse stereographic lift. Distances count changed labeled, nonzero rank-five determinant signs on its 17 lifted labels, up to simultaneous overall sign reversal. The exact geometry-to-support-catalogue argument and rank-five GP sign test are the earlier radius-two proof (SHA d84730f8168747be521cc7a8449d9a51f47e24b2adc1abfebface8c9155f198f) and radius-four proof/packet (manifest b008d2a7dfa1fb3b8debb5dea5f620f4d6c9e6629f2b1782927823d14cdb6184). We use GP-compatible abstract sign tables as a necessary overclass of actual uniformly GP geometry, not a sufficient realization criterion.
1. Every actual uniform sign table within Hamming radius 8 retains at least five of the seven original safe five-sets; no such stock can have zero safe fives.
2. Every actual uniform sign table within radius 5 has at least seven safe fives in total.
3. Exact *abstract GP* minimum sign distances permitting destruction of each old safe five individually are 4,3,4,2,6,6,7 in mask order 17419,4291,3220,2480,3248,28992,47168. A GP-compatible minimum target is not an actual geometric witness.
None of these statements determines unrestricted H(16,3).

## Inclusion-cover principle
For any original safe five H, let its ten 3-subsets be target masks T. They all have zero original support multiplicity in the exact ordinary-ball trace catalogue. As in the radius-four proof, any target-present sign table Y must have a four-site support row F witnessing some T. Consider its pole sign flipped or not. The exact necessary flipped associated entries Z consist of the optional pole-containing minor, and F plus each noncontact whose required inside status (T minus F) differs from the base status after applying that pole choice. This determines precisely Y intersected with the 13 associated row entries. Generate all such forced Z within size cap K.

Repair a violated rank-five GP relation by branching on an additional unflipped constituent sign in that relation; otherwise no extension could make the relation valid. Keep a state X only if at least one target for H is still present in the support-row mask catalogue. As the final witness row's associated flipped entries were all in Z, any intermediate Z⊆X⊆Y keeps that witness target, proving this pruning cannot lose a complete final target.

Instead of exploring all further supersets after first attaining a GP-compatible target-present X, record X and stop that branch. If any previously recorded certificate is already contained in X, stop also. Every true or abstract GP-compatible final target-present set Y within K contains a recorded certificate: follow a branch inside Y from its final witness Z, until a valid target state or the contained-certificate prune. If a recorded certificate later has a smaller recorded subset, remove the larger; the eventual retained family still covers all final target sets by inclusion. Every retained certificate itself is a GP-compatible target-present sign set, so this construction recovers the full inclusion-minimal family within K. We deliberately do not assert that supersets preserve target presence, or that the abstract certificates are realizable.

Additional safe repair prunes use the set of possible remaining constituents of each violated GP relation. A collection of q pairwise disjoint such sets needs q additional flips; if this exceeds budget, reject. At remaining budget one intersect all possible constituent sets. At remaining budget two choose y from one violation and z from the intersection of all other violations missed by y; if no such missed violation, just add y. These are necessary ways to hit all present violations; all newly arising violations are still tested on the resulting state.

Independent locked-row method: each forced seed retains its original associated row with every unflipped entry of that row permanently locked. A final target in that row has exactly Z flipped associated entries, so this does not remove any final target. In repair, delete locked constituents from possible choices (empty choice rejects), retain row-specific orientations by construction and never use the generic target-presence prune. GP relation traversal is reversed. Deduplication is within each witness lock state, and global found certificates can still prune their supersets. This is a distinct complete witness-based search and should yield the same inclusion-minimal family if both algorithms are correct.

## Complete radius8 per-hole families
The two independent DFS replays give exactly the following sorted flip-index lists in the 6,188 increasing 5-set order:
17419: [872,927,1086,4228]; [824,827,872,927,1086,1147].
4291: [835,4191,4931]; [945,996,1007,1501,1512,1645,4726]; [945,994,996,1007,1056,1501,1512,1645].
3220: [1945,3516,3661,3664].
2480: [2768,2796]; [824,925,1145,1306,4226,4552]; [825,870,1145,1306,4226,4552].
3248: [824,925,1145,1306,4226,4552]; [825,870,1145,1306,4226,4552].
28992: [2614,2624,2626,3085,5296,5301]; [2615,2624,2626,2660,5296,5301].
47168: [4580,4586,4593,4637,4642,4657,4726]; [4582,4586,4593,4637,4642,4657,5761].
Their sizes give the exact individual GP-minimum distances, because every target state within radius8 contains a certificate and a minimum-length certificate is itself valid as an abstract table.

Any sign table in radius8 that destroys several old holes contains one certificate from each corresponding family. The union of selected certificates must have cardinality ≤8. All 127 nonempty hole subsets were tested for this conservative union condition. The only subsets feasible by union cardinality are 7 singleton and 8 two-hole subsets; none of size≥3. Thus until distance8 at least five of the old safe sets survive. Across all seven families, the 144 Cartesian combinations have minimum union size30; **this is only a number for these bounded-radius certificate families, not a global lower bound30**, because above radius8 new minimal certificates might exist. This finite union condition overapproximates joint GP legality and simultaneous target retention; failure of even the union condition proves the claimed necessary distance bound.

## Complete radius-five improvement exclusion by shifted subproblems
Every target-present final sign table at radius≤5 contains a certificate of size≤5 from the full radius8 inventory. Their distinct union consists of exactly four:
A=[872,927,1086,4228] (size4);
B=[835,4191,4931] (size3);
C=[1945,3516,3661,3664] (size4);
D=[2768,2796] (size2).
Toggle each certificate Y as a new abstract GP sign base. Their support-derived safe counts are 10,9,9,9 respectively. Any final original radius≤5 sign table containing Y differs from this shifted base by at most 5−|Y| more signs. We may conservatively explore all changes at this smaller radius, even those undoing some certificate flips. If the final true stock has fewer than seven safe fives, it must destroy at least one of these shifted base's current ≥9 safe sets. Apply the exact radius-four target-driven complete repair algorithm to each shifted base, using its own current support-derived safe masks as targets. Abstract shifted-base realizability is not needed: all GP and support combinatorics depend only on signs, and for the final true GP physical stock the catalogue is exact.

The four respective residual radii 1,2,1,3 give accepted GP-compatible target-present counts 0,2,0,193, and no table with fewer than seven safe fives. Both the direct target repair traversal and the independent reverse traversal (raw target-recheck, global mutation scan at final slot, independently reconstructed full safe mask table) reproduce these exact accepted lists. The cases without target destruction keep the shifted base's current ≥9 safe sets. Hence every original radius≤5 true stock still has at least seven safe fives.

## Reproduction
The packet includes exact base coordinates/signs from the real main sample, both certificate-generation algorithms and both complete shifted small-shell repair algorithms. Replay recomputes all seven families and their identity match, 127 union subset tests, and all shifted-case exact target lists. The result is a finite sign-shell theorem around one real seed, not a universal H(16,3) solution.
