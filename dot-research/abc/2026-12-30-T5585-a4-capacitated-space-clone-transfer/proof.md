# A4: capacity-two oriented circle-depth transfer via nonparaboloidal space micro-clones

## General theorem

Take any finite distinct planar macro stock P={p_1,...,p_N}, N≥2, with positive weights w_i summing to 1. Let d_ij be the minimum *other-label mass* of a closed circular disk with p_i,p_j on its boundary. Fix b≥max_i w_i. For each unordered i≠j:

- If d_ij+w_i+w_j≤b, call the pair ordinary.
- Otherwise it is required. Its permitted tangent endpoints are i when d_ij+w_j≤b, and j when d_ij+w_i≤b.

Suppose the required pairs admit an assignment to permitted tangent endpoints, with at most 2 required pairs assigned to each macro label. Equivalently (capacitated Hall), for every subset E' of required pairs, |E'|≤2|⋃_{e∈E'} A_e|, where A_e is its permitted endpoint set. In particular empty A_e is impossible. Equivalence follows by replacing each endpoint by two slots, making one vertex for each required pair on the opposite side of a bipartite matching graph, and applying ordinary Hall's theorem. 

Then the unrestricted weighted downward pair-depth constant satisfies δ_down≤b. More strongly, for every m≥1 a finite actual 3D support of N m distinct points, with weight w_i/m at each clone of macro i, has downward pair depth ≤b+max_i w_i/m. Repeated pairs are included. The support is rational if macro coordinates and weights are rational. This supplies a sufficient certificate, not a necessary characterization of arbitrary 3D supports. The extension is valuable because the capacity-two condition does not impose a common tangent direction of planar circles at a site, and is separate from the previous external 75-point construction's tangent geometry.

## Step 1: strict feasible circle centres

For a fixed pair i,j, the possible centres form the full perpendicular bisector line B_ij. For each other distinct macro k, its inside-vs-outside expression along this line is affine. If it is constant zero, then k is collinear with i,j and its diameter test (p_k−p_i)·(p_k−p_j)=0 would force k=i or j, a contradiction. Thus there are finitely many genuine breakpoints; permanent signs pose no difficulty. At a boundary event, all simultaneously entering and leaving labels are counted, so the closed weighted depth cannot be smaller than both adjacent open intervals. A minimum is consequently obtained on an open interval of B_ij, with no other macro on the circle boundary. Choose a point c_ij in such an interval, hence paid mask M_ij of mass d_ij. Rational coordinates permit rational centre choices.

For each site i, independently select a line L_i in centre space that cuts the minimum-centre intervals of its one or two assigned pairs transversely. With zero assigned pairs any line works. With one, choose an arbitrary transversal. With two, their perpendicular bisectors are distinct (the respective other endpoints are distinct); choose centres c_1,c_2 in their open intervals off the other bisector, ensuring distinct centres and that the connecting line is transverse to both bisectors. This line works, even in the case of parallel bisectors. Write L_i={c:τ_i·c=κ_i} where τ_i≠0. Then det(τ_i,p_j−p_i)≠0 for every pair assigned to i: transversality to B_ij means τ_i·R_90(p_j−p_i)≠0. At rational macro data one may choose all these lines rational. No relation L_i∋p_i is required.

## Step 2: actual 3D clone curve and tangent-plane exclusion

Keep macro height z_i=||p_i||². Instead of forcing the local clones onto that global paraboloid, take the convex lifted curve
Q_i(t)=(p_i+tτ_i, ||p_i||²+2κ_i t+t²).
For each m choose clones Q_i(kε), k=0,...,m−1, for a common sufficiently small rational ε>0. Distinctness follows from τ_i≠0 and disjoint macro neighbourhoods.

An assigned pair i,j chooses the minimum-depth macro disk with centre c_ij∈L_i. Its corresponding macro downward plane has gradient a_0=2c_ij and passes through both (p_i,z_i), (p_j,z_j). At actual clone Q_i(kε) and Q_j(ℓε), use a plane passing through both with gradient a' satisfying a'·τ_i=2κ_i+2kε. This is a nonsingular 2×2 linear system: the two row directions are τ_i and p_j+ℓετ_j−p_i−kετ_i, whose determinant is nonzero at ε=0. Its unique solution tends to a_0 as ε→0, because a_0·τ_i=2κ_i and the endpoint interpolation equation at zero holds.

The signed excess of any other clone Q_i(hε) in the same i group above this plane is exactly (h−k)² ε²>0. Hence the closed downward cap excludes every other i clone. Every macro originally outside the minimum circle lies strictly above its lifted plane; by continuity, all its clones remain strictly above the new plane for sufficiently small ε. Thus the actual cap contains weight at most w_i/m+w_j+d_ij ≤ b+w_i/m. It contains both selected endpoints with equality, and need not include other j or paid clones.

For an ordinary pair, take the plane from its chosen strict minimum-depth macro disk and translate it upward or downward slightly in z to contain both selected endpoints, e.g. set its intercept to the larger of their two intercept requirements. Outsider macro clones still have strictly positive excess for small ε; at most d_ij+w_i+w_j≤b mass remains. 

For two clones in a single site (or a repeated label), independently start from the ordinary paraboloid support plane of gradient 2p_i through (p_i,z_i). All other macro points have positive excess ||p_j−p_i||². Translate that plane slightly to contain the one or two selected clones. No other cluster can enter, so cap mass≤w_i≤b. There is no need for L_i to intersect the macro Voronoi cell in this case.

All chosen planes, nonzero determinants, finite strict outsiders, distinctness and cap weights occur on one finite stock for each m. Therefore one small ε works simultaneously. By tiny upward intercept shift if needed, endpoint and inside ties can be strictified without introducing any outside labels. Taking m→∞ yields δ_down≤b. This does not require any claim about ordinary circles on the final support, because they are genuine 3D points generally not on the global paraboloid.

## Step 3: strict separation from ordinary planar tangencies

We independently verify this relaxation on the external 75-point stock of aeflavio and AE Studio, *Unequal Cluster Sizes Lower the Circle-Depth Constant to 16/75*, Is it solved? journal, iis:2612.01585 (submitted December 18, 2026; retrieved December 31, 2026; [article](https://isitsolved.com/journal/2612.01585/unequal-cluster-sizes-lower-the-circle-depth-constant)). These macro coordinates come from its Appendix A, not from arXiv under the same unrelated identifier. The previous independent package `A4-iis75-independent-circle-depth-physical-transfer` established δ_down≤16/75 using the original fixed tangent directions. We now use only the 147 true depth-15 pairs as required pairs; the other 2,628 use ordinary minimum disks with ≤14 other points. Assign uniform w_i=1/75, b=16/75. The new orientation changes two earlier assignments: pair (27,65) from tangent site 27 to 65, and pair (65,68) from tangent site 65 to 68 (all labels 0-based). Every site has at most two assigned pairs.

In this new orientation site 65 has assigned pairs (15,65) and (27,65). Their unique depth-15 centre intervals have disjoint projective radial slopes viewed from p_65. For the first pair, both endpoints of the centre interval have x displacement >0 and |y|<x/2; every centre in the interval satisfies these same strict linear inequalities. For the second, both interval endpoints have x<0 and y>−2x, so every centre has slope y/x<−2. The exact endpoint displacements (x numerator, y numerator, common positive denominator) are:
```
15,65  20184727538905392  321783341937072  38756141376
15,65  702509702278808168  -271446921335204504  1037420040688
27,65  -1207638695372610  2677867467642670  5916632180
27,65  -1197006048528328  2671072354244936  5903100416
```
(The denominator is the common factor that converts the exact vector to its true coordinate value.) Hence no line through p_65 can meet both intervals. A planar microsegment tangent construction at this site would require one line of circle centres through p_65, and cannot meet both required pair choices. This is a strict obstruction to that **specified orientation** with planar tangent lines, not a global obstruction to any planar orientation or to the already known planar 16/75 construction.

Our arbitrary centre line L_65 meets both and has integer normal τ_65=(-2413415182291146940630818, -3343476225780134095633393) in the replay; its intercept κ_65=G_65/(2·10^20), where G_65=226426895424845263873376589569066026327333835556264. In particular κ_65≠τ_65·p_65. This produces an actual nonparaboloidal space-clone construction with the same bound. It demonstrates genuine increase in local feasible orientations, not merely a rephrasing of fixed tangent directions.

## Step 4: exact physical verification

The independent standalone BigInt replay sweeps all 2,775 macro pairs and checks all 202,575 breakpoint ratios; there are no ties, and every depth-14 or depth-15 pair has exactly one minimum open interval. It chooses each centre on a rational grid of denominator 2·10^20; strict interval membership is verified by integer cross multiplication. All 147 assigned centre-line transversality conditions and the four exact endpoint exclusions above are checked. To avoid irrational normal normalization, use the integral primitive perpendicular to the two rational centre differences, or an integral perpendicular to the assigned endpoint difference for a single assigned pair.

Let F=10^100 and Q=2·10^20. Represent a physical space clone by its scaled integer coordinates
X=F p_i+k τ_i, Z=F² Q ||p_i||²+2F k G_i+Q k², with G_i=Q κ_i.
This is exactly the curve Q_i(k/F) after positive coordinate scaling (horizontal F, vertical F²Q). For the tangent case the determinant formula solves the exact 2×2 physical plane constraints and checks every other point. Ordinary and same-site constraints use the stated translated plane. At m=1,2,3 the verifier checks 39,150 actual pair witnesses and 7,476,075 third-label comparisons, with 1,555,395 logical assertions. Maximum other labels in selected caps are respectively 15,31,47. There are no paid labels outside the allowed macro groups, and every nonselected clone of the tangent endpoint group is excluded exactly. Repeated-pair bound follows the same-site analytical cap; the numerical banks enumerate distinct pairs.

Standalone execution: `node replay.js` emits JSON with all exact data including 147 directed critical records, the 75 rational line certificates, interval endpoints and physical bank histograms.

## Scope and open question

This general transfer theorem is independent of an optimality claim for the fixed 75 macro layout. Random capacity-two reorientations with bounded positive weight LPs were explored numerically (including 1,000 critical-only random orientation trials and 80 all-tight trials), but no strict improvement was obtained; this is not a mathematical exclusion or any evidence of unrestricted optimality. The uniform bound 16/75 stands. The unrestricted constant, and whether optimized nonparaboloidal geometry or a different macro stock improves it, remain open. 
