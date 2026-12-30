# Exact reduction of all 120 two-site deletions of the literal 13-hole C5 seed

Let S be the literal sixteen-point integer stock stored in the seed file (source T0510Z/results.json:R.Pr). The independent full actual strict-ball enumeration checks 29,120 powers, finds 207 exact three-ball traces, and verifies the exact list of 13 safe five-masks [5665,7201,37633,39169,33306,8732,8404,8788,24660,24772,11360,27712,58112] (order immaterial). This is the actual original stock, not the later unphysical twelve-hole abstract target.

For every one of the C(16,2)=120 unordered deletion pairs D, retain P=S\D in original label order. Every safe five of P stays safe under enlargement to any P∪{x,y}, for an exact three-ball trace of the enlarged stock contained in that five would also be an exact three-ball trace of P. Thus if P has even one safe five, arbitrary replacements of the two deleted old locations cannot produce a sixteen-site stock with no safe five.

The exact replay independently enumerates every retained core's ordinary strict three-ball catalogue in two ways: (a) the full actual lifted-ball catalogue, enumerating strict site powers; and (b) the exact old selector-based single-insertion inventory, extracting its actual old trace masks of cardinality three. All 120 sorted triple catalogues agree exactly. It scans every one of the C(14,5)=2002 five-subsets of each retained core against those exact triples. It records the exact three-trace count, complete safe-five count, first safe five in retained labels, that five transferred to original sixteen-stock labels, and actual catalogue power checks for every core. Across all cores there are 1,681,680 exact physical power evaluations, 18,342 matching selector triple-mask entries, and 240,240 five-subset classifications (601,281 attempted subset-triple presence checks with early stopping). Original stock powers are additional.

Exactly 106 of the 120 retained cores contain a safe five and are therefore excluded from attaining no-safe-five sixteen-stock by arbitrary simultaneous relocation immediately, using their displayed actual retained safe five. Exactly the following fourteen deletion masks have no safe five in the retained stock:
| original deleted labels | mask |
|---|---:|
|0,13|8193|
|0,15|32769|
|1,15|32770|
|2,15|32772|
|4,13|8208|
|4,15|32784|
|5,15|32800|
|6,15|32832|
|10,13|9216|
|10,15|33792|
|12,13|12288|
|12,15|36864|
|13,15|40960|
|14,15|49152|

The latter fourteen are the only potentially relevant fixed retained cores of this literal seed for arbitrary two-point relocation. Their no-safe-five retained status is a necessary nontriviality condition, not a claim that any two-site extension exists. A separate full global fixed-core exclusion proof for each of these fourteen is required before declaring that **this specific seed** cannot attain threshold hitting number 12 by changing any two original sites. Even such a complete 120-case conclusion is only a statement about simultaneous relocation from one fixed stock, and cannot decide the unrestricted H(16,3) problem.

Reproduction: in one directory use alias joint-replay.js (the archived exact source file abc-c5-joint-two-insertion-elimination-replay.js), seed.json (abc-c5-global-coordinate-replacement-seed.json), all-120-results.json (abc-c5-all-120-cores-exact-reduction-results.json), and replay.js (abc-c5-all-120-cores-exact-reduction-replay.js). Run node replay.js. It recalculates both catalogues, every five-subset classification and every retained-label/original-label witness and compares the entire 120-row data record. This is an exact finite geometric obstruction independent of any heuristic seed search.
