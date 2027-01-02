# Two geometric conjectures for direct triangular count (unproved)

These are independent discovery targets, not statements that follow from the proved threshold-DAG/common-origin duality.

## Conjecture A: actual plane-cut volume suffices

Let actual stage scores be strict for each stage and satisfy s_0(x)+s_1(x)+s_2(x)=0 for every root x. Let the local chain capacity L_r(t_r,t_(r+1)) use the INCLUSIVE inequalities s_r>=t_r, s_(r+1)<=t_(r+1). Allow arbitrary nonnegative real root-role widths w_0,w_1,w_2, including zero. Define

  D_plane = union_{t_0+t_1+t_2=0}
              product_{r=0}^2 [0,L_r(t_r,t_(r+1))].

The union includes boundary cuts exactly on stage scores (even all three at the same root), not just strict origins. Since each capacity array is constant on the finitely many exact-score/open-gap types, this is a finite union of closed origin-anchored boxes; its ordinary three-dimensional volume is well-defined. Zero-width boxes contribute zero measure. It is always a subbody of the true direct degree body D.

**Conjecture:** Vol D_plane >= sum_x w_0(x)w_1(x)w_2(x).

In the unit case volume equals the number of positive integer degree triples represented at some actual zero-sum cut. This is strictly stronger than direct count for actual additive geometry: D_plane can be strictly smaller than D because off-plane compatible cuts realize additional degrees. It says the actual geometric origin alone retains enough volume, even though it need not retain all combinatorial witnesses. If true, it opens a route using the topology of three families of monotone chain-contour curves on the genuine plane, rather than requiring a direct inequality for all weak nonadditive orders. The missing-degree dual gives a strict plane cut with all local widths below every absent tuple, but does NOT prove the volume inequality.

Possible genuine falsifier: a tight full D stock with a degree cell that can only be realized by thresholds whose sum is strictly away from zero. A more complex weighted example could make many large boxes visible only off-plane. An all-weight proof would need to account for overlap and correlated changes of three local rank capacities; simply multiplying local maxima, or counting plane arrangement cells, does not prove it.

Exact finite evidence:
- 30,000 random actual unit stocks with 3..16 roots. 17,548 had D_plane strictly smaller than D; 1,709 had full D tight at n. In every stock the plane count was >=n, minimum slack zero.
- 10,000 actual stocks of n=1..7 with independent positive integer role widths 1..4. All plane volumes >= product sum; 7,892 strictly above demand.
- 6,000 same-size stocks with independent nonnegative integer widths 0..3, including 1,145 zero-demand cases. All plane volumes >= demand; 4,131 strictly above.
The checker enumerates exact score singleton cuts and all open gaps, using the exact strict/non-strict sum interval test. No floating geometry or omitted boundary classes. These are finite controls, not proof.

## Conjecture B: common-origin sector pair packing

Fix any strict actual common origin p with sum zero and no individual stage equality. Partition roots into the three positive-to-negative sectors

  Z_r = {x:s_r(x)>p_r, s_(r+1)(x)<p_(r+1)}.

Each root lies in exactly one such sector, by the zero-sum sign condition. Here use unit root-role weights. Let A_(r+1)(Z_r) be the true compatible pair-body area (positive integer count) of the OTHER two roles r+1,r+2 on the induced sector stock. This is generally not the projection of the full sector triple body when nonunit zero weights are permitted; only unit weights are claimed here. For a unit stock a compatible pair extends to a singleton in the third role.

**Conjecture:** sum_r A_(r+1)(Z_r) <= |D(P)| for every actual stock and every strict common origin p.

It is stronger than the trivial union of face bodies, which can lose common axis cells. It requires actual cross-sector geometry to pay those collisions, potentially by new exterior-axis lengths or off-axis face/interior cells. If proved, the exact thin count follows immediately: when (2,2,2) is absent, the proved common-origin dual gives a p where every sector Z_r is a single opposing chain. The disjoint weighted rank rectangle argument gives |Z_r|<=A_(r+1)(Z_r); sum and apply this conjecture.

Exact evidence: 29,992 actual stocks/origin pairs (n=3..16, generic strict origins, discarding those meeting a root score line), all pass. Separately, 2,391 actual thin stocks using their topological-sweep origin pass. This does not imply the conjecture.

The actual origin hypothesis matters: arbitrary partitions into three assigned sectors need not work. For example take (a,b) points (24788,86665),(57523,51909),(37799,28485),(29094,97966). The partitions assigned as Z_0 empty, Z_1 labels {1,2,3}, Z_2 label {0} have opposite pair counts 0,4,1, while full D=4. These are not required to arise from a common origin and therefore do not refute the conjecture.

A proved useful component is the separate uniform alternative-role lemma: two chains of their shared role in adjacent origin sectors have all non-common-role cross comparisons of one uniform alternative role, with a Ferrers threshold matrix of common comparisons. This suggests paying overlapping common-axis degrees by an exact two-chain threshold/face compensation. But a naive arbitrary-rank-label assignment to the active sector's face can collide even in actual thin stocks, including some where no choice of common low origin fixes all those labels. Do not identify that failed assignment with the conjecture.

## Reproduction

The scripts are independent exact explorations. `check-plane-unit.js`, `check-plane-positive-weights.js`, and `check-plane-zero-weights.js` reproduce the three finite controls; the nonunit scripts compare against product demand, NOT against global full D. `check-sector-packing.js` checks strict actual-origin pair packing. All arithmetic on point coordinates and capacities is integral; plane boundaries are handled by exact endpoint sum conditions, with unbounded outer intervals represented as infinities and no ambiguous sums.
