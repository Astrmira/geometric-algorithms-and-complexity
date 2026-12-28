# Exact rank query on restrictive fundamental cuts of a robust block forest

A second extension of mechanically acquired robust residual blocks. It removes the induced ordinary connectivity requirement WITHOUT building artificial transport arcs when the coarse actual interblock arc-bundle graph is a forest. It retains only the normal rank of genuinely restrictive cut loss functions, not all scaled-flow input characters. No generic small rank or arbitrary native graph class.

## 1. All-cut reduction

Keep actual directed residual capacities at an integral feasible unconstrained F0, ordinary arc count m_O>=1, robust equivalence partition by mutual directed mincuts at least m_O. As established, the exact directional scaled-flow criterion for every ordinary parity profile p satisfying B_O p=d mod2 is

    L_X(p) = sum_ordinary out [p_e xor (U_e mod2)]
              + sum_ordinary in p_e <= c(X)=sum_out U_e−d(X).

All cuts splitting any robust block pass automatically, since c(X)>=m_O>=L_X(p). The case m_O=0 is direct even scaling.

Contract the robust blocks and form the actual underlying simple interblock graph by grouping each parallel arc bundle irrespective of direction. Require this graph to be a forest, verified mechanically. No requirement on internal ordinary connectivity. For each forest component, total prescribed d of its blocks is zero by F0. For each tree edge bundle, take BOTH oriented fundamental cuts, namely its two shores after deleting that bundle edge within its tree component. Each cuts only that bundle; all other components may be included or omitted without changing the cut capacity or loss.

Every cut which is a union of robust blocks has loss equal to the sum of the oriented fundamental losses for its crossing bundles: each actual ordinary crossing arc belongs to exactly one such bundle and direction. Its residual capacity c(X) equals the analogous sum of oriented fundamental residual capacities. This can be seen immediately from c(X) as actual outward residual capacity, whose crossing directed arc sets are the disjoint bundle sets, or from prescribed sum divergence and net fundamental tree requirements. The cuts internal to each robust block never cross such a union, and residual arcs never connect distinct underlying forest components. Thus all fundamental inequalities and the automatically safe split-block cuts together imply every original cut inequality.

## 2. Exact affine loss functions on full parity cube

Solve B_O p=d mod2 over GF2, obtaining the full affine solution cube p_e=a_e+ell_e·t (mod2), t in GF2^h, bijectively. If inconsistent exact NO. This retains all original vertex equations, including internal disconnected ordinary components, not merely block total parity.

For each oriented fundamental cut X, every counted loss is a constant or signed Boolean linear readout, of the form a'_e+ell_e·t mod2 with a'_e=a_e xor (U_e mod2) for outgoing e and a'_e=a_e for incoming e. Group identical nonzero ell's. Its integer loss function is

    L_X(t) = c_X^0 + sum_{l !=0} c_{X,l} chi_l(t),

where chi_l(t)=(-1)^{l·t}; c_X^0 is the sum of constant bits plus half the count of nonconstant terms, and c_{X,l}=−1/2 times the signed count Σ_{terms normal l} (-1)^a'_e. All half-integral coefficients and constants computed exactly. Zero coefficients dropped. The simple verified bound

    U_X^loss = c_X^0 + Σ_{l !=0}|c_{X,l}|

is valid on the entire Boolean parameter cube; equivalently sum over distinct normal groups the maximum of the two actual phase term counts, plus fixed constants. No assumption the maximizing phases of dependent normals can all occur. If this U_X^loss<=c(X), mark this fundamental cut SAFE for every parity profile. If the inequality fails to certify safety, mark restrictive (it might still be redundant). A constant restrictive loss exceeding its slack immediately proves exact NO.

Let W be the binary span of the nonzero normals appearing with nonzero coefficient in at least one restrictive cut loss, and r=dim W. All normals and cuts are actual data. This is the exact common global translation period quotient of the vector of retained loss functions, by the same vector-valued Walsh uniqueness argument as before. It need not equal the period subgroup of the full original scaled-flow RHS/capacity tuple: omitted safe cuts are never needed. Coincident cut functions may cancel within a grouped character even when original individual bounds or divergence readouts vary.

## 3. Exact 2^r query

Choose a basis of W and enumerate all its 2^r GF2 evaluation vectors, each attainable on the cube. For each, choose one actual full parity parameter representative t by Gaussian elimination. All parity profiles with that evaluation vector have identical restrictive losses; SAFE cuts hold universally by their certificate. Evaluate the actual restrictive inequalities exactly. If one fails then the entire class is impossible. If all pass, Section 1 proves all original cuts hold. The exact original scaled bounded integer network flow oracle then constructs y,q, recovers ordinary counts 2y+p and doubled 2q, verifies all true original bounds/divergence and parity, and decodes supplied-menu witness. In this branch scaled flow must succeed by the all-cut proof (failure indicates an implementation/provenance error, not a valid YES). If every evaluation class fails a restrictive cut, exact original NO.

Time 2^r poly(input bit lengths), including O(n²) directed mincut acquisition, GF2 parity chart and cut coefficient/rank arithmetic. Conditional polynomial for logarithmic measured r, quasipolynomial for r=O(log² input length). No capacity expansion and no need to enumerate all low-slack cuts. This exact query bypasses the original h-dimensional parity enumeration even when the induced ordinary graph inside acquired blocks is disconnected. It is not an arbitrary higher-cut relaxation: the forest additivity and split-block certificate are verified sufficient and necessary reduction to the fundamental bank.

## 4. Strict scope

The preceding growing K_r ordinary cap1 blocks with high residual doubled reservoirs and chain quotient already show h growing arbitrarily while this cut normal rank is zero. Its fundamental interblock ordinary connector residues are fixed by full parity (bridge); hence each fundamental loss constant. Internal ordinary cycle readouts have no coefficient on ANY fundamental cut. Unlike the full scaled-flow tuple Walsh rank, this loss rank is unaffected by those enormous internal cycle banks. Add an isolated ordinary component (for example one vertex with no ordinary incident edge) inside each reservoir block and connect it by the same high-capacity doubled directed reservoir cycle, maintaining total d from the same unconstrained word; new isolated component has d=0. Robust acquisition still yields the full reservoir blocks, and the preceding connected-ordinary quotient premise fails. The full GF2 cube remains feasible (same internal cycle rank), fundamental losses remain constant, and the new exact method works without artificial arcs. If a disconnected ordinary component receives odd prescribed divergence via a doubled edge with no ordinary connection, the full GF2 inconsistency is correctly detected, unlike a naive coarse block contraction.

These are strict acquired parameter/scope comparisons on supplied graph queries, not arbitrary runtime lower bounds, no native physical claim. Other algorithms may solve these carriers directly.

Mothers: graph-audit-source-actual-compressed-menu-parity-flow-mechanical-directed-robust-mincut-block-exact-quotient-ordinary-GF2-backfill-tree-bundle-binary-capacity-query-proof-20261227.md; graph-audit-source-actual-compressed-menu-parity-flow-Walsh-aggregate-divergence-even-capacity-profile-exact-period-quotient-rank-query-proof-20261227.md
