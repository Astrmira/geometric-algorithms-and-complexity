# C4: square-root threshold for simultaneous integer coordinate and axis budgets

## 1. Result and remaining gap

We improve the previous full-coordinate sufficient regime of the finite defect precision theorem T16745 and its arbitrary-real-center addendum. All data/query witness coordinates, ellipse center coordinates, and semiaxes now lie on the **same integer grid** and satisfy

    |x|,|y|,|h|,|k|≤M,  1≤a,b≤M

for an integer M. In the dual lower bound the row witness points already meet this restriction even if all real points are allowed as queries. Take R≥2, a fixed reference ratio r_0>0 and a narrow open bucket (r_0,r_0+w) with 0<w≤r_0/4; near one one may instead allow w≤1. Put D=Mw.

There is a constant C depending only on the reference ratio such that, whenever D≥C√R, writing

    U=max(2, min{R, D/(C√R)}),

the actual full-coordinate primal and dual costs have the lower bounds

    P_{full} ≥ c R[1+α(U)],
    D_{full} ≥ c R log(2+α(U)).                        (1)

For the closed bucket [1,1+w] with 0<w≤1, these bounds also hold for all 2≤R≤M² with the same definition of U (if D<C√R, U=O(1), so only the baseline is asserted). For R>M² the closed-bucket integer point-set primal cost is already Θ(M²), by finite capacity and singleton examples. No analogous finite-capacity statement for the dual over unrestricted real query locations is needed.

The preceding finite-defect upper remains valid under the additional coordinate bounds:

    P_{full} ≤ O_{r_0}(R[1+α(min{1+D,R})]),
    D_{full} ≤ O_{r_0}(R log(2+α(min{1+D,R}))).

In particular for **every fixed ε>0**, whenever

    Mw ≥ C_{r_0,ε} R^(1/2+ε),                         (2)

the full bounded-ratio primal and dual orders R[1+α(R)] and R log(2+α(R)) are attained by actual all-integer stocks within M. In bit notation B=log₂ M, this is the sufficient threshold

    B ≥ log₂(1/w)+(1/2+ε)log₂ R+O_{r_0,ε}(1).

More precisely (1) gives the entire explicit lower profile in terms of Mw/√R, without fixing ε. This strictly improves the earlier sufficient condition Mw≥C R^C for the unrestricted-center full-coordinate model. The improvement does **not** preserve a common quadrant across all copies. The common-quadrant full-coordinate sufficient result of T16745 is separate. We do not assert that the √R scale is necessary in general, nor close the intermediate range where Mw/√R is bounded or grows much more slowly than D. All axes use one common integer grid; arbitrary separate rational denominators remain outside this model.

## 2. Base controlled integer patch with its whole physical box

Recall T16745 §4 (and the arbitrary-real-center addendum §4): a finite strict cubic hard table at depth r (primal) or s (dual) has a controlled magnitude/reciprocal margin/separation bound M_0, and whenever a **base** integer scale L satisfies

    Lw ≥ C_0(r_0) M_0^H,                             (3)

with a fixed absolute sufficiently large H, the circular patch and independent integer rounding realize its entire unretained table by ordinary axis-parallel ellipses. For reference r_0=1 use t=M_0^(−12), u=w M_0^(−12), physical scale L/4. The normalized power margin is ≥c w M_0^(−49), and the aspect margin is ≥c w M_0^(−12). The perturbation of a physical parameter divided by the scale is O(1/L). Thus (3) preserves all strict signs and the strict open bucket 1<a/b<1+w. For fixed arbitrary real r_0 use the preceding real diagonal stretch by r_0 horizontally and relative width w/r_0, then scale L/(4 max(1,r_0)) before independent integer rounding. This preserves the same margin orders with constants depending on r_0 and gives strict r_0<a/b<r_0+w; irrationality is irrelevant because no individual ratio is held exact.

A fact of the same construction useful here is that the **entire physical ellipse**, not only its center, lies in the square (−L,L)², along with every row point. Indeed before rounding the normalized axes are arbitrarily close to √2, centers arbitrarily close to zero, and rows arbitrarily close to (1,1); choose the absolute floor on M_0 as in the preceding proof. After the common scaling and the fixed ratio stretch, each axis is <L/2, each center coordinate has magnitude <L/4 and each row coordinate has magnitude <L/2. Integer rounding by at most 1/2 retains all these bounds with strict total center-plus-axis <L for sufficiently large L, which follows from (3). Therefore a translate by a vector p places every actual ellipse and point in the corresponding square p+(−L,L)². This is stronger than the disjoint-traces condition needed for copying.

For the combinatorial part use the monograph's established hard tables and half-retention lemma in precisely its original orientation. Let V denote the number of raw selectable vertices before retention, ℓ the hard edge depth (r for the primal, s for the dual). The retained stock has the following property: every selection of size at most V/100000 misses an edge with at least ℓ/4 retained vertices. The whole finite table is used before retention to certify the actual distinct points and, in the dual, distinct ellipse labels with distinct original traces. It has V≥ℓ. By reserving a fixed number of Ackermann levels, for any large U one can choose r=α(U)−O(1) or s=log₂(2+α(U))−O(1) with r=2^s in the transposed construction, and arrange

    V≤U/8,    M_0^H≤U.

Constants C_0 can be absorbed by increasing this reserve or incorporated in (3). This is exactly the quantitative port lemma and Ackermann-level calculation used in T16745; no dependence on w or L occurs in the abstract table.

## 3. Two-dimensional tiling under one absolute integer budget

Take D/(C√R) sufficiently large, and, writing Q=ceil√R, choose

    L=floor(M/(4Q)).

Since w is bounded by a fixed constant and D/√R is large, M/(4Q)≥2 and L≥M/(8Q). Also Q≤2√R for R≥2. Thus

    Lw ≥ D/(16√R).

Choose the constant C in U large enough compared with C_0(r_0) and the fixed Ackermann reserve. For U as in (1) in its unbounded range, (3) then holds for the base table selected at U. In particular the huge precision cost of the base table is paid at L, independently of the number of copies.

Let

    K=floor(R ℓ/(8 V)).

Since V≤U/8≤R/8, K≥1 and KV≥Rℓ/16. Also ℓ≤V implies K≤R/8. Set q=ceil√K≤Q and choose K distinct integer grid translation vectors

    p_{ij}=3L(i,j),   0≤i,j<q.

The squares p_{ij}+(−L,L)² are pairwise disjoint, with a positive gap. In view of §2, all actual ellipse incidences between different copies are strictly false. All within-copy signs persist exactly. Every physical parameter is still an integer, and all absolute coordinate magnitudes are ≤3L(q−1)+L<3Lq≤M; the semiaxes are unchanged and ≤L≤M. This packing uses the two-dimensional coordinate box; no unbounded translation, abstract trace substitution, or extra multiplication by the number of copies in the precision patch is used.

The global retained input has at most KV rows/ellipse vertices, so its heavy threshold is at most ℓ/8. A copy in which the chosen net has at most V/100000 vertices has a missed edge with at least ℓ/4 retained members, heavy also in the global input. Neither a point nor an ellipse chosen in another copy can hit that edge since all cross incidences are strictly false. Consequently a net for the combined physical instance must pay >V/100000 in every copy, giving at least c KV≥c' Rℓ. The primal ℓ is Ω(1+α(U)) and the dual ℓ is Ω(log(2+α(U))) once U is large enough for the hard construction. The bounded α(U) cases are handled by the baseline in §4.

This proves (1). The factor √R in its budget is the packing cost of Θ(R) disjoint base boxes in the worst case, not a geometric necessity assertion for all ellipse configurations.

## 4. Baseline, sharp regime, and scope

For a strict open bucket (r_0,r_0+w), take the integer b=ceil(2/w)+1 and a=floor(r_0 b)+1. Then 0<a/b−r_0≤1/b<w, and both axes are O_{r_0}(1/w) for the allowed widths. Integer centers with mutually disjoint bounding squares of side O_{r_0}(1/w) can be packed on a grid in the M-box; their center points are singleton traces. When D≥C_{r_0}√R the grid has at least cR locations, with all parameters satisfying the budget. Choose at most R/2 locations (rounding to a positive integer); each singleton is strictly heavy. This gives both primal and dual Ω(R) baselines in the stated strict regime. If w is allowed to be up to one at r_0=1 the same estimate applies. For the closed near-one bucket radius-one circles give instead a grid of Θ(M²) locations (use spacing three), hence lower Ω(min(R,M²)) even if D is tiny. In the integer point-set primal model the upper cardinality is (2M+1)², so the stated saturation follows. A strict bucket can contain no legal integer axes at very small D; no baseline is asserted there.

If (2) holds then U≥c R^ε or U=R when the power exceeds R. The inverse-Ackermann convention satisfies α(R^ε)=α(R)+O_ε(1), by the same fixed-level growth argument used in the hard-table construction. Thus the lower (1) attains the full bounded-ratio orders. The finite-defect upper does not need any assumption on coordinate positions so applies unchanged. This establishes the matching regime (2) for every fixed positive reference ratio (including irrational ones) and any fixed ε>0.

The packing argument itself has a limited architecture. It packs completely disjoint translates of entire base patches. Their containing squares have half-size L, which is chosen large enough for the precision (3). The count of such disjoint squares in an M-box is O((M/L)²), so this architecture naturally charges a square-root factor in the number of copies. This is not a proof of a universal lower bound on coordinate budgets: overlapping physical ellipses can have disjoint traces, and a different lower construction may share geometric resources. Nor does the packing preserve a global common southwest quadrant, because distant copies can have centers on opposite sides of another copy's points. The earlier one common-quadrant M w≥C R^C result remains separate. A joint fixed exact shape law and rounding is also not asserted: independent axes rounding controls the narrow ratio bucket but need not preserve an imposed formula for shape versus ratio.

## 5. Exact native controls

check.py creates 60 actual integer-coordinate banks by the exact rational circular patch and exact nearest-integer square-root rounding, at widths 1,10^−4,10^−12. For each chosen strict finite cubic base table it independently fixes the base bound L=2J M_0^64 (J=1/w) **before** varying the number of copies, then uses 1,5,13,37 copies on integer translations of step 3L. It verifies the entire physical bounding-box condition, exact strict aspect membership, all coordinates/axes within M=4L ceil√K, every local incidence sign and every cross-copy integer polynomial power sign. It checks the rows and ellipses are distinct. The finite controls use near-one buckets; the arbitrary fixed real ratio transfer relies on the separately proved earlier addendum. The output is results.txt. No numerical optimization or unverified lower table is substituted for the original combinatorial theorem.
