# Single fixed actual N40320 post-lattice giant rank-two coordinate-deletion diagnostic and legal physical backfill
2026-12-27 | B4 independent run on NAV verified actual stock | Honest fixed-gap failure/partial primal evidence

## 1. Frozen input and rule

Used the exact existing raw N=40320 stock, not a new or retuned stock. Raw portable manifest `nav-fixed-N40320-portable-raw-and-raw-derived-chart-manifest-20261227.json`, raw decoded SHA-256 `245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e`, and actual verified post-lattice giant readout/physical row mapping manifest `nav-fixed-N40320-post-lattice-CNF-provenance-mapping-small-tables-manifest-20261227.json`, mapping decoded SHA-256 `6df0298459654b98593094cddc8931561bdf34696095eedf288952b0f665b408`. Both compressed and uncompressed full hashes verified before computation. The raw physical incidence was independently recomputed: 40320 distinct proper three-material rows, every actual material degree exactly three, 120960 distinct unordered actual material pairs. No hidden planted word or source-role labels were inputs. The upstream post-lattice chart is the existing separately verified semantic/odd chart, not reacquired by this diagnostic.

The giant mapping has 11520 actual physical material readouts, 243 distinct nonzero root normals, and 12672 actual owner row IDs. Root normal IDs are 1-indexed. Some 3456 owner rows contain two mapped complementary physical readouts and a third unmapped material. They are handled using the verified chart odd row law: the other two complementary actual offsets and identical normals force the third to zero. Independently verified all 3456 such rows had exactly this form; their 3456 third material IDs were distinct. No other missing material in a giant row occurred. All 12672 giant rows' homogeneous normal xors were zero and actual offset xors one.

The single deterministic rule: evaluate each actual local integer count-one table, discard only rows identically true on this chart from the structural normal-basis optimization (still physically evaluated). All remaining rows unit physical weight. Enumerate all nonzero normals in each local rank-two span, give each normal the sum of actual live row incidences containing it, and run maximum-weight linear matroid basis greedy, ties increasing actual BigInt normal value; extend using supplied actual chart root normals (no phantom axes). Retain a live row only if its whole homogeneous span is coordinate in that exact basis. Every retained rank-two physical row is solved through its real affine count-one table as an ordinary binary clause, with exact SCC 2SAT. No choice of basis ties, weight, root chart, trim or stock was retuned.

## 2. Actually measured giant results

| Quantity | Result |
|---|---:|
| Physical giant row IDs | 12672 |
| True rank1 taut rows | 3456 |
| Live rank2 physical rows | 9216 |
| Actual chart normal rank | 115 |
| Actual vector ground | 243 |
| Weighted basis reward | 13824 |
| Minimum incidence-deficit objective | 4608 |
| Live rows containing exactly 2 chosen basis lines | 4680 |
| Live rows containing exactly 1 chosen line | 4464 |
| Live rows containing no chosen line | 72 |
| Actual paid (noncoordinate) live row IDs | 4536 |
| Exact retained binary clauses, one each | 4680 |
| Retained 2SAT conflicting SCCs | 0 |
| Actual giant physical exact-count-one rows | 10152 |
| Actual giant count-three rows | 2520 |
| Actual violated retained rows | 0 |
| Actual selected giant materials | 5904 |

The rank-two weighted-basis proof gives D_coord(B) <= C(B) <= 2 D_coord(B); the minimum C here is 4608, so the unrestricted optimal coordinate deletion structural parameter on this exact live family is at least 2304, and at most the obtained 4536. This is an actual STRUCTURAL deletion bound, NOT a lower bound on satisfying assignment existence or original physical defect. The obtained physical paid fraction is 4536/12672=35.8% of all giant-owned rows (49.22% of its true rank2 live rows). The actual unchecked giant violation count at the decoded 2SAT word is only 2520 (19.89% of giant rows), all count3 so the odd chart parity defect itself is zero. Thus this real hard-stock diagnostic did NOT acquire a tiny paid/near certificate, despite retained global exact 2SAT feasibility. It is an honest test of the structural approximation, not evidence that arbitrary charts have small coordinate deletion.

## 3. Full actual legal word, verified all original rows

Use the root independently verified exact small and constant original material-ID selections from `nav-fixed-N40320-root-independent-small-and-fixed-selected-manifest-20261227.json`: five SHA-verified parts, small selection count 5760 and fixed selection 3456. Combined with the exactly decoded giant word they are disjoint, giving all original actual IDs. NAV independently supplied the equivalent nongiant selection bitset `nav-fixed-N40320-post-lattice-small-and-constant-selected-bitset-little-endian-base64-20261227.txt`; its 9216 selected IDs exactly match the combined small/fixed list used here. No small component or weighted basis solver was rerun to optimize trimming.

The full raw word before trim was physically evaluated: W=15120, count histogram (q0,q1,q2,q3)=(0,37800,0,2520). Thus all nongiant rows are actually exact and giant violations exactly as measured. It is an odd word, NOT a legal native output at this weight (N/3=13440).

The deterministic trim rule was fixed before computing its output: remove only currently selected GIANT physical materials, choose the one incident to the largest number of currently overfull actual count-three rows, break ties by smallest original material ID, stop exactly at W=N/3. The rule preserves the exact nongiant material selections and never consults hidden roles. Removed exactly 1680 actual material IDs. The count3-incidence score histogram of the chosen removals was score0 635, score1 177, score2 261, score3 607. Update actual physical row counts, then independently recompute ALL 40320 original rows at the final word.

Final true LEGAL physical word:
* W=13440=N/3.
* (q0,q1,q2,q3)=(1867,36586,1867,0).
* Native parity defect D=q0+q2=3734.
* True count-not-one integer defect Q=q0+q2+q3=3734.
* D/N=3734/40320 ≈ 9.261%.
* Compact JSON SHA-256 of sorted selected actual material IDs: `7fe04835fc557f9fbd9f7b45b23e2c2cf04e1b8405694c1ffb7790d195019b8c`.
* Compact JSON SHA-256 of trim removal sequence: `8e3f410d762d2a020e79100e82474a5de62eb3a1cf5f242daf9dfe0c96302f43`.

The physically evaluated returned word is legal and approximate, but we do not claim that its 9.261% defect meets the original reduction's much smaller target gap. A legal approximate candidate on this particular stock does not settle its true fixed-gap NO threshold or general promise decision. No experiments repeated after the diagnostic output.

## 4. Portable replay and exact artifacts

Artifact stem `b4-fixed-N40320-post-lattice-weighted-basis-coordinate-paid-rank2`:
- `-legal-trim-20261227-replay.js` standalone Node JS replay against original portable NAV/root manifests in the same directory, verifies chunk and full SHA, raw properness, actual local tables, weighted basis, true 2SAT and legal trim. It is a reproducibility version of the exact executed JS logic; the run in B4 used a pure JS base64/inflate/SHA implementation on the archived notes rather than the Node filesystem version.
- `-legal-trim-20261227-result.json` exact metrics and 115 actual basis normal values, exact basis assignment.
- `-20261227-paid-physical-row-IDs.json` actual 4536 charged giant original row IDs.
- `-20261227-giant-selected-material-IDs.json` exact 5904 actual selected giant original material IDs before trim.
- `-20261227-trim-removed-material-IDs.json` exact removal sequence.
- `-20261227-final-legal-selected-manifest.json` plus parts1–3, actual 13440 final original material IDs with verified digest. Concatenate parsed lists in order and compact JSON encode the whole list.

The independent root can reproduce from these input manifests and scan every original physical row. The outcome is intentionally not presented as a broad scaling or promise-gap theorem. It is a single measured actual semantic chart diagnostic of the unrestricted weighted-basis coordinate deletion method, with exact full legal word and honest failure to show an arbitrarily tiny near gap.
