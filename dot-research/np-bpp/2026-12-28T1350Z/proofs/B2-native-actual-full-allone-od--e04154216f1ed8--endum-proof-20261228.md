# Full all-one odd chart obstruction to small curvature correction

2026-12-28 C7. Honest scope boundary for the preceding equality-penalty curvature near solver. On full odd chart with all-one origin, net coefficients positive; unavoidable same-gauge pairs force explicit weight lower bound on curvature correction budget. In full support-two chart a low curvature condition is already related to paid pure-pair triangle rows, and on verified simple cographic marked triangle chart it is uniformly not small. METHOD lower bound only, not original solver lower or native infeasibility.

## 1. Positive full chart derivative maxima and support count

On actual full affine odd chart with all-one origin, material readouts over GF2 x_i=1+ell_i·b. With z=1−2b their ordinary bits x_i=(1+prod_{j∈S} z_j)/2, where S support ell_i. Thus every nonzero distinct normal support S has positive actual net weight w_S equal to number of material IDs with that normal (no opposite offsets in this origin). Zero normals constant1. True F=Q3=(3W−N)/2 has signed Walsh coefficient POSITIVE 3w_S/4 on each nonempty support. Change to another odd origin of same full chart is parameter sign gauge, not genuine sign cancellation.

For any pair ij, mixed second difference in Boolean b variables equals

    D_ij F(z) = 3 sum_{S⊃{i,j} or S={i,j}} w_S prod_{k∈S\{i,j}} z_k
              = 3 sum_{S⊇{i,j}} w_S χ_{S\{i,j}}(z).

All coefficients positive and all characters≤1. At all context spins +1, EVERY character=1 simultaneously. Therefore TRUE maximum

    lambda^+_ij,min = max(0,max_context D_ij F)
                    = 3 sum_{S⊇{i,j}} w_S.                    (1)

Any verified lambda^+ bound used by curvature correction ≥this. Negative derivative magnitude may be smaller, not asserted equal.

Gauge eps_i∈{±1}, same-sign pair keeps original mixed direction, requires correction bound lambda^+; opposite signs pay nonnegative lambda^−. For measured common pins U with uniform original derivative bounds on pairs surviving, total correction budget hence

    Lambda(eps,U) ≥ 3 sum_S w_S · number_same_sign_pairs(S\U).

For h=|S\U|, if m of them one sign, same pairs C(m,2)+C(h−m,2)=C(h,2)−m(h−m), minimized at balanced signs. Exact minimum

    a(h)=C(h,2)−floor(h²/4)
        = k(k−1) if h=2k,
          k² if h=2k+1,

with h=0,1 giving0 (h=2 gives0, h=3 gives1,h=4 gives2). Thus

    Lambda(eps,U) ≥ 3 sum_S w_S a(|S\U|).                       (2)

This is actual physical net weight lower on CURVATURE METHOD correction budget only. If using branch-specific derivative bounds instead of uniform, the branch fixing all U to original all-one-origin parameter values (all b_U=0) retains positive aggregated coefficients; its surviving pair maxima same (1), hence same lower (2) for any gauge on THAT branch. Do not infer it on arbitrary other pin branches with signed cancellations.

With U empty, all high |S|≥3 have a≥1, so Lambda≥3H_high where H_high=sum those actual residual weights. Large high supports have quadratic same-sign pairs. Therefore on full positive chart this correction's uniform legal upper-budget criterion cannot improve the plain high-support-mass contribution 3H_high merely via mixed-sign cancellations nonexistent there. In physically verified inhomogeneous target restrictions genuinely mixed signs can emerge and this lower does not apply; earlier strict near odd rings used necessary force pins and canonical phases. No actual legal OPT or arbitrary odd solver lower from (2).

## 2. Full support-two specialization

If all actual normals support≤2 on the full all-one chart, every pair term derivative constant +3w_{ij}. Exact range bounds lambda^+=3w_ij, lambda^−=0. Therefore curvature budget for gauge equals 3 times actual weighted SAME-sign pair support mass (uncut weight in support graph), and equality correction lambda^+/2 on same-sign incompatible edge subtracts exactly that pair's nonnegative *Q3* residual contribution (physical W residual w(1+z_i z_j)/2, scaled by 3/2 gives Q3 residual (3w/2)·1[bits equal]; same-gauge relative shift preserves equality). Thus full support2 curvature surrogate recovers prior net incompatible pair-drop lower for exact range bounds, not a new stronger method there.

Classify actual physical rows: their three homogeneous normals xor zero. With support≤2, either all zero; one zero and two identical nonzero; or three distinct nonzero. Distinct nonzero case: two singleton supports and their pair support (union2), or all three pair supports forming triangle on three coordinates (union3), since XOR of even-cardinality pair supports cannot give singleton, and a simple three-edge graph with every degree even is triangle. These are exhaustive (three distinct singleton xor not zero). Therefore precisely pure-pair triangle rows can have union3.

Let R3 number of those ACTUAL rows. In any sign gauge every triangle has a same-sign edge. Choose one corresponding original material ID per such row; each actual material degree3, weights w_ij count those IDs, so R3≤3 sum_{same-sign pair} w_ij = Lambda for exact bounds (or ≤conservative Lambda). Dropping only these actual R3 row constraints leaves all remaining actual row exact conditions on ≤2 chart parameters, exact verified 2CNF tables, prior graphic support-two paid-owner solver. On true YES retained 2SAT feasible; backfilled chart word true odd with Q3≤R3, legal D≤2R3. Thus low full-support2 curvature ratio already entails few actual pure-pair obstruction rows for that other measured backend (different constant; no generic small R3).

## 3. Verified simple cographic marked triangles: rooted-incidence curvature obstruction

In earlier actual full cut-space simple cographic representation, physical materials are edges of simple loopless connected underlying graph G, each original row a distinct marked triangle, each edge in exactly three marked triangles. N edges and N actual marked rows. Use natural rooted incidence coordinate basis (one graph vertex v deleted from vertex sign coordinates). Edge incident v gives singleton normal, every other edge gives pair normal. Marked triangle row not incident v is pure pair triangle.

Let d=deg(v). Counting incidences of marked triangles through root edges: exactly 3d, each such triangle uses TWO root edges, so #marked triangles through v =3d/2. For each such triangle, its opposite nonroot edge is distinct across these root triangles (simple graph, unique root+edge vertices, distinct marked triples). Thus graph has at least 3d/2 nonroot edges plus d root edges, so N≥5d/2. It follows

    R3 = N−3d/2 ≥ (2/5)N.

By §2, every sign gauge of this FULL all-one rooted-incidence chart with no pins has Lambda≥R3≥0.4N, even if a true exact target exists. Thus the small-curvature condition cannot solve small fixed-gap promise there in this representation; prior actual dense MaxCut and other graphical methods are genuinely complementary. This is independent of SDP/gauge optimization quality. No claim for arbitrary non-incidence bases, arbitrary pinned restrictions, graphs with duplicate/loop exceptions, or native B2 lower. This is a sharp direction check for which measured charts can benefit from curvature correction, not global algorithm hardness.

No raw or general solver claim. All bounds exact actual signed derivative/physical owner counts under stated scope.
