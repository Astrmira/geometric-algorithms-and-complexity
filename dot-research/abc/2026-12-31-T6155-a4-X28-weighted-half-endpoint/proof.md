# A4: a weighted nonparaboloidal improvement on the actual EGSW X28 macro family

## 1. Result and baseline

The original 28-macro circle construction of Edelsbrunner, Garber, Saghafian and Welzl, The Deepest Pairs of Points Are Not as Deep as Conjectured, arXiv:2611.19600v1, Section 5.1 Table 3 ([primary paper](https://arxiv.org/html/2611.19600v1)), yields earlier bound 3/14 on its uniform-circle micro-cloning and δ_down. Its exact original integer coordinates are retained in repository main experiments/exp09b_3d_egsw28_shatter.py constant X28_RAW_INT (see also notes/47_egsw28_all_m_certificate.md). We use exactly these 28 macro positions, without changing coordinates, and their paraboloid macro heights.

**New weighted actual 3D clone witness on fixed X28 inventory.** Applying the hierarchical half-endpoint transfer to ONE actual macro pair, with rational weights and ordinary/single-tangent witnesses elsewhere, gives
    δ_down ≤ 136/635 = 0.21417322834645669... < 3/14.
The improvement over that earlier X28 limit is exactly 1/8890. By T2215 equality this separately gives G_3≥1497/635, slightly improving 33/14. This is a real improvement of the X28 construction, demonstrating the new half-endpoint mechanism on a substantive existing family. **It is NOT a new unrestricted record:** the independently verified external X75 macro transfer gives δ_down≤16/75 (and G_3≥59/25), which is better. We do not conflate them. Contribution: a strictly stronger construction on fixed real 28 macros and separation from the earlier one-tangent recipe at these weights.

Macro coordinates belong to EGSW; this weighted choice, line certificate, special hierarchical geometry, and independent physical BigInt verification are new. No claim of optimality (even for X28 with arbitrary microclouds/weights) is made.

## 2. Exact macro certificate

Index macros 0,...,27 as in the above source. Lift heights Z_i=||P_i||². Give their groups weight w_i=W_i/12700 with integer weights
    W=[480,480,480,420,480,500,400,420,420,500,773,127,440,753,
       500,127,620,380,380,733,127,480,380,480,480,253,627,460].
All are positive (minimum 127/12700=1/100), sum exactly 12700, maximum 773/12700. Set b=2720/12700=136/635.

The complete compact certificate is embedded in the independent replay and also recorded separately: all original macros; integer center-line certificate per group (gradient equation g·τ_i=κ_i); explicit pair list consisting of two macro labels, type, and paid mask (other strictly interior labels). For ordinary pairs the code reconstructs an exact rational circle center of the specified paid mask by sweeping the perpendicular bisector and taking an open interval representative. For tangent and special pairs it solves exact macro equations g·(P_j−P_i)=Z_j−Z_i and g·τ_s=κ_s for the designated tangent/special source s. It compares every other macro's exact power/plane excess to zero, rejects every outsider tie, and checks the actual mask equals the declared one. It checks actual rational fees from geometry-derived masks; no mode is trusted merely because of a combinatorial search.

There are 378 macro pair records: 290 ordinary, 87 single tangent, and ONE special with source i=23 and target j=18 (pair {18,23} in the saved list). Ordinary fees paid+w_i+w_j, tangent fees paid+non-isolated endpoint group, special fee paid+w_23/2. Every fee is at most b; exactly 67 attain b. All group weights ≤b, so same-cluster cap witnesses use strict ordinary paraboloid support plane through their macro.

Special paid mask is exactly {0,4,5,6,16} of total integer weight 2480. The source tangent direction and slope in the compact certificate are
    τ_23=(17390227777976, −91949589539399),
    κ_23=−13082483260248572068749138064.
The special target values are exactly
    τ_18=P_23−P_18=(−29426933226265,154805302631351),
    κ_18=Z_23−Z_18=22225608662657010217377359982.
The source line intersects the chosen strict pair slope interval transversely; target line is the pair equality line, as required by the hierarchical theorem. At the actual exact macro gradient both macro equalities hold, source line holds, every other macro has specified strict sign. Certificate has no ordinary tangent assignment isolating group 18, consistent with special target role; 23 may serve ordinary tangent assignments using the same source line. There is one special edge, roles disjoint. Cost:
    (2480+480/2)/12700=2720/12700=b.
For other 377 records the older ordinary/single-tangent plane construction remains valid, with exact lines and transversality.

## 3. Strict separation from the old recipe at these weights

Independently sweep the ENTIRE exact perpendicular bisector line for macro pair {18,23} under these weights. The minimum paid other-macro mass over all circles through those two sites is 2480/12700. Replay computes all open interval costs as integer masses:
    8260, 7820, 7693, 6920, 6167, 6040, 5540, 5940, 6440, 6920,
    6440, 5960, 5540, 5040, 4620, 4200, 3573, 3320, 2860, 2480,
    2960, 3340, 2720, 2847, 3580, 4060, 3580.
Minimum mask is exactly the special mask. A closed circle at an endpoint event cannot have lower weight than adjacent minimum because tied labels enter the closed trace. Hence the OLD one-end tangent fee for this pair, even with ANY feasible circle center and cheaper whole endpoint, is at least
    (2480+min(W_18,W_23))/12700=2860/12700>b.
Ordinary fee still larger. Separation is for FIXED macro coordinates and FIXED weights, against ordinary/single-isolation recipe; not general impossibility for other weights or arbitrary microcloud fraction costs.

Even if an old single-tangent witness uses a macro downward cap through one endpoint and containing the other strictly, paid mass cannot fall below the above minimum. Both macro sites on paraboloid are individually exposed below. For any containing cap choose a slope with one endpoint score at least the other's, slide boundary to that higher score, then interpolate slope toward strict exposing slope for higher endpoint. Initially all outsiders strictly above it, and remain so along interpolation (affine differences, both endpoint signs); at exposing end other endpoint strictly higher, so an intermediate slope ties selected pair without extra outsiders. Gives plane through both and no greater paid mass. Thus separation is not artifact of insisting through-pair macro circles. It does not rule out different macro weights producing another bound.

## 4. Actual 3D clones for all even m

Apply the previous A4-hierarchical-half-endpoint-microclone-transfer theorem with exact certificate. Microcurves
    Q_i(t)=(P_i+t τ_i, Z_i+t κ_i+t²).
For every fixed even m and sufficiently small positive η:
    t_23=(2k−m+1)η;   t_18=−(k+1)η²;
    t_i=kη for all other groups (0≤k<m).
Special source symmetric no zero; special target tangent points toward macro source 23 but all parameters negative (away), at smaller scale. Meets theorem's role/scale hypotheses. For chosen actual pair 23,18, physical gradient solves exact special equations; source residual factors as (s'−s)(s'−(t²−2t)/s), roots same sign, so at most m/2 source clones paid. Target square residual (t'−t)² isolates selected target clone. Every other witness uses ordinary or older single tangent plane, with strict macro clearance preserved. Same-group caps use original paraboloid macro support moved to contain pair. Gives all pairs on one genuine 28m-point actual stock for every m (finite strict margins, choose common sufficiently small η). Clone weights w_i/m. Consequently
    D_down(P_m,mu_m)≤ b+(773/12700)/m.
Taking m→∞ through evens proves δ_down≤136/635.

## 5. Independent exact physical replay

Native standalone BigInt replay embeds compact macro certificate (28 original coordinates, integer τ/κ, pair masks, integer weights). Regenerates every rational gradient exactly, checks strict geometry and fees, independently sweeps special paid minimum across all open intervals. Then constructs true space clones and all 21,784 actual pair witnesses for m=2,4,6. Explicit finite controls F=10^100,D=F². Parameters t=q/D with integer q=F(2k−m+1) at source, q=−(k+1) target, q=Fk elsewhere. Scaled physical coordinates
    X=D P_i+q τ_i,
    Z'=D² Z_i + D q κ_i+q².
Exact positive diagonal scaling of actual 3D stock. Plane Z'≤G·X+H corresponds to original downward cap. All cap computations use integer num and one positive denominator from 2×2 Cramer. Ordinary planes use exact rational macro gradient scaled by D and endpoint intercept shift; tangent/special gradients solved anew for real selected clone endpoints. No floating tolerance.

Checks:
- all 378 macro witnesses, 9,828 strict macro outsider comparisons, exact positive unit weights, 378 fees, 87 macro tangent transversality and special role conditions;
- physical distinctness of every requested pair;
- exact inclusion of selected pair, allowed paid-group restrictions, square tangent exclusions and entire special quadratic factor identity (rational source root relation multiplied to integer form);
- actual cap weighted mass ≤b+max w_i/m EVERY requested pair, integer weights;
- 21,784 physical pairs / 3,139,136 third-label comparisons / 56 special-pair solves / 288 source-factor and 288 target-square checks / 25,056 ordinary tangent squares / 616 same-group cases.
Total 517,590 exact logical assertions. At m=2,4,6 maximum actual cap numerator on denominator 12700m is respectively 6213,11653,17093, each equals 2720m+773. Special maxima 5820,11260,16700 (target integer weight380 plus2720m). General theorem, not extrapolation of these three controls or fixed η choice, establishes all-m limit.

## 6. Provenance and scope

Candidate line patterns were generated numerically from true paid-mask bisector intervals, sampling transversals, combined with mixed-integer weighted-margin search permitting special. A fixed mode assignment gave the rational weights above. These are only a method of finding the certificate, not part of its proof. Standalone replay uses original integer coordinates, exact rounded integer center-line normals, recomputes all geometry/weight inequalities including paid minimum. No external solver dependencies. Active special pair cannot use former one-end recipe at these weights by exact paid minimum; actual hierarchical mechanism is used, not just positive numerical margin.

Other exploratory searches did not produce a better global constant than external X75 16/75. Unrestricted δ_down and whether different macro geometry/weights or larger multiple-special construction can improve that upper remain open. This exact 28-stock result is deliberately distinguished from those global objectives.
