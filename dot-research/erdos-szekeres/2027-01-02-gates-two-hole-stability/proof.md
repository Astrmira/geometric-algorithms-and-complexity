# Complete two-hole near-central stability of the actual K=6 opposite-gate label model

**Theorem.** In the two-three-edge-gate geometry on a real stock of convexity at most six with six true hull vertices, take any legal arbitrary-padding assignment to the 54 monotone gate-scan labels. Let G be the 26 long labels whose first and last steps have the same type. If the assignment occupies at least 24 elements of G, the entire inner stock has size at most 26.

This strictly strengthens the prior one-hole theorem (occupying at least25 central labels). It is not a universal 26 upper theorem: stocks that occupy at most23 central labels remain outside its hypothesis.

## 1. Exact finite coverage

Every real inner pair satisfies the original after-event gate inequalities

    a≤X_x<X_y<b≤Y_y<Y_x<6+a

for its forward direction x→y; forward directions admit a common strict projection order. The long paths run monotonically from (0,3) to (4,7) in band 1≤Y−X≤5. Their 54 labels are exactly the nondecreasing four-tuples of vertical-step counts before horizontal steps obeying the band restrictions; all are distinct in any legal stock. Deleting other points but retaining the event-coordinate witnesses on a subset preserves every arbitrary-label necessary constraint used here. This does not depend on rescanning some canonical padding.

If a stock violated the theorem, choose 27 occupied labels containing all its occupied central labels. The resulting subset has precisely h=0,1,2 missing members of G and h+1 occupied members of the complementary set B of size28. Thus there are exactly binom(26,h)binom(28,h+1) labeled cases for h=0,1,2, namely 28, 9828, 1064700 respectively. The total is 1074556. We cover every labeled case, not just selected representatives.

The independently proved actual gate-role exchange R(X,Y)=(Y−3,X+3) exchanges step colors, and the reflected hull reindexing plus reverse angular time induces S(X,Y)=(4−X,10−Y) with reversed path time, i.e. word reversal. Both preserve the band, gate inequalities and actual geometry. Their four images preserve G and B; exact symmetry closure can therefore be used for any excluded arbitrary-label subset. They are never assumed for some canonical max-update priority rule.

We independently exclude 207 base V2 cores and 196 Boolean gate/rank cores. Their full four-image union is explicitly reconstructed. A necessary forbidden-core e covers a given (Holes H, chosen bad set C) exactly when e∩B⊆C and (e∩G)∩H=∅. The coverage checker enumerates every chosen bad set, and a bit vector of all possible good holes; it marks the exact contained-core cases by that criterion and requires no uncovered bit for each h. This covers all labeled cases, even if many are symmetry-equivalent. It is independent of the heuristic by which the core set was found or compressed.

## 2. Exact geometric core checking

The geometric conditions and their proofs are the previously independently audited complete arbitrary-label V2 and near-central rank/gate core arguments. They are recalled for scope and replay.

The full pair option row includes the actual rank indices i=X_x+1,j=Y_y−2, gate entry/exit indices a,b, and possible endpoint-time intervals along the respective labels. Necessarily z_y,i<j≤z_x,i. Enumerate both directions and all rows satisfying the actual bounds. For every local triple, the row/sign table enforces the true transitive forward order, monotone gate parameters and possible endpoint times in increasing shared angle, the strict left-turn i increase and right-turn j decrease on consecutive forward edges, and transitivity of radial order from every hull vertex. It also uses the actual proper-arc insertion prohibition. Each requirement is necessary in the original physical geometry; neither the table nor its propagation is asserted sufficient.

V2 exact finite propagation deletes only unsupported pair options/sign values, and additionally applies unit reasoning on proper outer-arc left-turn walks and same-end opposite chains: a left-turn walk with all outer right-side masks in a proper arc of g vertices (2≤g≤5) cannot have ≥g edges, by the actual arc insertion lemma (a truly excluded outer vertex supplies distinctness/radial order); a three-edge forward cup and four-edge forward cap with common endpoints, or vice versa, form a true convex seven-gon. The checker reconstructs all 1431 pair domains and all 24804 triple relations, iterates sound support/unit deductions, and requires an actual contradiction independently for each of 207 V2 core masks. It separately accepts the genuine middle26 label mask as a positive control. The 207 base checks include the preceding one-hole-replay base cores and selected newer coverage cores; no claimed negative is inferred solely from failed search.

The remaining 157 rank-only and 39 full-gate proof cores are independently excluded by complete Boolean existential encodings of the same necessary conditions. For rank-only, ignore stronger gate/time/radial information; select exactly one cell/direction per pair, link the alternating sign, transitive forward order and consecutive rank inequalities, then propagate all potential paths of lengths 3 or4 to common-endpoint flags. A true m-edge chain has increasing rank in [t,4−m+t] at step t, hence every true forbidden opposite pair survives the builder's potential-path pruning. The two opposing endpoint flags are forbidden by convexity six.

For each full-gate core, rebuild the complete original row/sign support relation and exact proper-arc walk DP, plus same-end opposite chains. This includes every true geometric assignment. Each excluded core is a fixed subset, not a conditional canonical stock; therefore each verified empty-clause conclusion is hereditary in every larger arbitrary-label stock, and actual symmetry applies.

## 3. Independent exact proof replay and reference streams

Each of the 196 formula cores has its own separately generated proof stream. The included check.py first verifies the file manifest and exact full labeled coverage. It then regenerates the entire V2 corpus and independently verifies each base core. For every Boolean core, it rebuilds the exact deterministic CNF and requires its SHA-256 to match the recorded input hash. An included native checker independently verifies every proof clause addition, deletion, and the final empty clause. The originally checked streams all have zero RAT additions; their raw reference SHA-256, byte counts and exact record statistics are in cover.json. No solver result is relied upon without the complete independent proof replay.

Two archives of this same theorem are preserved: the packed full one (all original proof streams), runnable with Python standard library and C++17 only; and the lightweight self-contained replay archive (same proof, generators, coverage and reference hashes), requiring additionally python-sat with CaDiCaL 3.0 to regenerate complete proof streams before native independent checking. In the lightweight archive a different valid regenerated stream is accepted and honestly labeled non-reference-exact; the input CNF must always match exactly. The original packed streams remain preserved. The actual theorem depends only on exact exhaustive coverage and sound independently proved exclusions, not the choice of discovery solver.

This completes the two-hole stability result, while the full 27-label exclusion remains open. In particular, the separate exact physical four-forced-bad example shows that a universal ≤3-bad label compression is false; that nine-inner-point stock is compatible with the present stability theorem.
