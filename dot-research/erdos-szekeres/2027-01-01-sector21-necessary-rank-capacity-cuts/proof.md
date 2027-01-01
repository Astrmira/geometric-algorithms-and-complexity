# Directional rank-capacity cardinality strengthening for the sector21 CNF

This is additional necessary-condition discovery, not an UNSAT result or closure. It imports the deterministic generator from es-c5-sector21-cnf-discovery.

The two-direction known exact values in main cube.md, based on Baek's four-point cup-cap theorem (arXiv:2206.04260, Theorem1.6), give for K=6,d≤1 and 0≤r,s≤3 with min(r,s)≤2:
```
T(6;r,s,d) ≤
 1                    if min(r,s)=0,
 6                    if min(r,s)=1,
 10                   if r=s=2,
 13                   if {r,s}={2,3}.
```
For min0 this follows because any two points give a one-edge cup, independent of direction. For min1 the entire stock is a cap in that direction, hence convex size≤6. For min2 the exact sector bound is the cube.md Hamming-ball intersection V with dimension K−1=5, distance min(5,r+s−2) for d=1, which gives 10 or13. If actual d=0 the same upper still holds by inclusion. These are published internal reductions to the cited exact one-direction theorem, not newly solved values.

For each actual label, define four rank functions: longest first-direction cup starting at it (AS) or ending there (AE), and longest swapped-direction cup starting at it (BS) or ending there (BE). For a chosen AS or AE and a chosen BS or BE and thresholds r,s, let S be the labels with those ranks ≤r and ≤s. Every first-direction cup wholly contained in S has its corresponding start/end in S and hence length≤r; same for swapped direction. Convex size≤6 and d≤1 are inherited under deletion. Therefore |S| is bounded by the corresponding table value above. This holds for all four combinations of start/end choice, all stated thresholds, so exact Boolean flags for the chain ranks give valid necessary cardinality inequalities.

## Exact flag recursion

A first-direction edge is i<j in the original x order. Aend(i,j,t) is existence of a t-edge cup ending on that edge; Astart(i,j,t) analogously starting. At t=1 every edge qualifies. At t=2,3 ending use OR over h<i of Aend(h,i,t−1)∧O_hij; starting use OR over k>j of O_ijk∧Astart(j,k,t−1). Strict x order ensures no repeated labels.

A swapped-direction oriented edge p→q is valid iff y_p<y_q, encoded as Ylit(p,q) (negative literal if x labels reversed). Swapping axes changes orientation sign, so an increasing-y cup triple has negative original determinant sign in the same order. Bend(i,j,1)=Bstart(i,j,1)=Ylit(i,j). For t=2,3 ending uses OR over h distinct from i,j of Bend(h,i,t−1)∧Ylit(i,j)∧¬Olit(h,i,j); starting similarly Ylit(i,j)∧¬Olit(i,j,k)∧Bstart(j,k,t−1). Olit adjusts permutation parity relative to original sorted orientation variable. Transitive y order and the actual chain rank condition ensure earlier chain vertices cannot include j (or later vertices i). These formulas therefore exactly express rank-threshold witnesses for any real stock.

Every AND/OR auxiliary variable is encoded by both implication directions (a conjunction term implies its variable, and the variable implies each term; analogous disjunction). Aggregate by OR over incident first/last edges for AS,AE,BS,BE. A missing rank≥r+1 flag expresses actual rank≤r. For r=3 no restriction needed since the base formula already excludes four-edge cups. For any pair of thresholds with min≤2, form a membership variable as the conjunction of the two missing flags. The at-most-k constraint uses a one-way running-threshold (sequential) counter: the new membership implies count≥1; an old threshold propagates; old count≥j−1 plus new membership implies count≥j. Forbid final threshold k+1. Ordinary actual Boolean counts provide a feasible assignment whenever the inequality holds; these clauses cannot exclude a real counterexample. Constant rank-one endpoints and empty disjunctions are handled explicitly.

All these constraints are additional necessary conditions. Any satisfying model remains only an abstract relaxation. An UNSAT proof must be checked against deterministic regeneration of the full chosen formula.

## Reproducibility

Rank cuts on n21 base give 45489 variables and 489526 clauses. Added groups: 43172 rank_or clauses, 137208 rank_and, 10404 capacity. Complete DIMACS SHA256 816b906dd476e20b89987f37a6a3ca32b542ccacfc0fd62118c9cb3df9fc59f3. Native n20 known sharp integer stock fixed all 1330 Y/O signs; CaDiCaL satisfying extension found and evaluated every clause (39668 variables,382342 clauses), exact PASS. The formula generation and control code are bundled and require pysat 1.9.dev28, installed in the cloud scratch environment.

Both main simple formula and stronger y-order/derived-capacity variants remain under solver discovery; no solution status is assumed from a running process.
