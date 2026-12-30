# A4: exact equivalence of the original K=3 hyperbolic and Euclidean gaps

## Main result and scope

For the shared candidate/target one-source strict navigation problem in Euclidean R³ or real hyperbolic H³, let K be the minimum integer hitting size, W the optimum fractional unit-cost cover. Write G3^E and G3^H for their respective suprema K/W over instances with K EXACTLY 3. Let δ_down be the weighted unrestricted downward pair-depth infimum in R³ with a fixed upward axis, as in the already independently proved main/dot packet A4-downward-depth-exact-K3-equivalence.md (2026-12-30-T2215).

**Theorem:**
                  G3^H = G3^E = 3(1−δ_down).

This resolves precisely the relationship of the original fixed-three-choice hyperbolic gap to the corresponding Euclidean extremal quantity. It neither supplies the open numerical value of δ_down nor implies equality of the all-K global gaps. The proof also yields the following independent/general transfers:

* Every finite Euclidean shared-site strict navigation incidence table in dimension d, including arbitrary ties in the original metric comparisons, has an exact real hyperbolic shared-site realization in the same dimension. Thus every unit/weighted row-cover solution, price, and optimizer is preserved in this direction, with no additional candidates or targets.
* In hyperbolic H^d, d≥2, if W<d/(d−1) then K≤d, with the same origin-separation mechanism as the main Euclidean small-value theorem. We recall a proof to avoid assuming the latter was originally stated for hyperbolic stocks.
* The known Euclidean sharp uniform convex-boundary-support K=3 maxima for N=28m and 1≤m≤12 transfer exactly to hyperbolic H³ as well, under the same hypothesis on the inverted positive-weight support. The upper proof for that subcase only uses the missed halfspace traces, so does not change.

These are not general reverse incidence-table realizability statements.

## 1. Exact Euclidean and hyperbolic inverted tests

Move the source by an isometry to the origin in either geometry. In Euclidean space, map each non-source point p to v=p/||p||². The original candidate p serves target t iff ||p−t||<||t||, equivalent to 2 p·t>||p||². When both actual sites are inverted into v (candidate) and u (target), this becomes the strict test
                         2 v·u > ||u||².                        (E)

For hyperbolic H^d use the hyperboloid model, source o=(1,0), and Lorentz inner product time product minus spatial dot. An actual non-source site has coordinates x=(x_0, x_sp) with x_0²−||x_sp||²=1, x_0>1. Its inverted vector
                         v=x_sp/(x_0−1)
has squared norm (x_0+1)/(x_0−1)>1. Conversely each real v with ||v||²>1 gives the unique actual hyperbolic point
             x_0=(||v||²+1)/(||v||²−1),
             x_sp=2v/(||v||²−1).                               (I)
Both coordinates are rational when v is rational; the positive hyperboloid identity is checked immediately by squaring.

Let actual candidate x and target t have inverted vectors v,u, respectively. Strict navigation requires cosh d_H(x,t)<cosh d_H(o,t)=t_0, since cosh is strictly increasing at nonnegative distance. Rewriting the Lorentz dot condition,
 (x_0−1)t_0 < x_sp·t_sp,
or t_0 < v·t_sp. Substitute the inverse formula (I) for the target t. The exact hyperbolic test is
                         2 v·u > ||u||²+1.                      (H)
The candidates/targets remain the SAME finite set, now of inverted vectors outside the closed unit ball. In particular (H) is stricter than (E) at a fixed set of inverted vectors. It is incorrect to simply identify the two tests on the unscaled set.

## 2. Every Euclidean finite table transfers to hyperbolic

Start from the actual Euclidean stock and its finite distinct nonzero inverted vectors V. For every positive Euclidean ordered margin a_ij=2v_i·v_j−||v_j||²>0, choose a common scaling M>0 sufficiently large that M²a_ij>1. There are finitely many tests, each positive margin has a strict gap, and there is at least one positive (each self test). Also choose M so all ||M v_i||>1.

Take the hyperbolic sites inverse to M v_i by (I). Their hyperbolic margin is exactly M²a_ij−1. Every originally positive margin remains positive; every original zero or negative margin stays strictly negative. Thus every original Euclidean ordered covering relation, including exact Euclidean ties which do not cover, is preserved. Distinct sites remain distinct (both inversion maps and scaling are injective). This proves exact same-stock table transfer, hence all K,W and every optimal set of weights agree. In particular G3^H≥G3^E. The model requires no forbidden target-candidate copies or additional dimensions.

For integer/rational exact transfer, take rational inverted V and write each as a homogeneous integer vector A_i/d_i, d_i>0. Let D=max(2,max_i d_i) and choose integer M=D². Then each nonzero squared norm is ≥1/D² and a positive margin has rational denominator ≤D³, since
a_ij=(2(A_i·A_j)d_j−||A_j||² d_i)/(d_i d_j²).
Hence M satisfies all strict positivity conditions. Formula (I) for M v_i has homogeneous Lorentz coordinates
 (M²||A_i||²+d_i², 2 M d_i A_i ; M²||A_i||²−d_i²).
These are the exact coordinates used in the replay. No floating-point hyperbolic distance computation is needed.

## 3. Hyperbolic small value and hemisphere separation

Consider a finite hyperbolic inverted stock V ⊂ {||v||>1}. Normalize an optimal fractional cover of total W by W to a probability measure μ on its positive-weight support. If W<d/(d−1), every target test (H) has μ mass > (d−1)/d. Therefore any at most d hyperbolic target tests have a common positive-weight candidate (union bound on their missed masses). In particular the corresponding weaker Euclidean tests (E) also have this property.

The SECOND-MOMENT ORIGIN-SEPARATION part of the main Euclidean small-value theorem (paper/geometric-transversals/chapters/17-depth.tex, G21) uses exactly those weaker Euclidean strict comparisons to prove 0∉conv V. To apply it literally, view V as inverted coordinates of the corresponding fictitious actual Euclidean stock {v/||v||²}. The same hyperbolic fractional weights are feasible for its weaker Euclidean tests, hence W_E≤W<d/(d−1). G21 applies to this Euclidean stock and proves the separated origin for its inverted V. No claim is made that its LP optimum or table coincides with the hyperbolic one. Alternatively its zero-barycenter maximal moment simplex argument applies immediately because every d hyperbolic common cover is also a strict Euclidean common cover.

Thus there is e with e·v>0 for every v∈V. Scale this e sufficiently far upward to find a virtual common point of all hyperbolic open halfspaces H_u={v:2v·u>||u||²+1}, as all right sides are positive finite. Apply finite Helly to these halfspaces and conv V. Any subfamily of d+1 sets without the hull intersects at the common virtual point. If it includes the hull, it contains at most d halfspaces, which have a common actual candidate as just proved. Hence the entire family intersects at some point q∈conv V. Scale q outward along the ray from zero to the last point in conv V; all its strict cover inequalities persist, because the scaling factor is ≥1 and their right sides are strictly positive. This endpoint lies on the boundary, represented by a convex combination of at most d sites via a supporting plane and Carathéodory. For a lower-dimensional hull Carathéodory already uses at most d sites. Every target has at least one of those selected sites satisfying its strict open inequality, because their convex combination does. Thus K≤d. This establishes the claimed hyperbolic small-value theorem (strict threshold, no conclusion at equality).

## 4. Upper bound for fixed K=3 in H³

If W≥3/2, 3/W≤2, strictly below 3(1−δ_down) because the previously established downward construction gives δ_down≤3/14.

If W<3/2, by section 3 the inverted hyperbolic stock has 0 outside its convex hull. Choose a unit upward axis e with e·u>0 for every target vector u. Any strict hyperbolic target halfspace has closed complement
                      {v:2 v·u≤||u||²+1}.
It is a genuine downward cap in coordinates having vertical axis e, since u has positive vertical component. Its normalized missed μ-mass is ≤1−1/W by feasibility of the fractional cover.

Since K is exactly 3, every distinct pair of support candidates is jointly missed by some target; otherwise the pair would cover every target. The positive-weight support has at least two distinct sites (if only one, that one covers every row by LP feasibility). Consequently
                 δ_down ≤ D_down(support,μ) ≤ 1−1/W,
where D_down is the maximum over pairs of the minimum containing-down-cap mass. The definition allows arbitrary finite weighted configurations in a common coordinate frame, and rotating e to vertical preserves all relevant quantities. This gives 3/W≤3(1−δ_down). It holds for every hyperbolic K3 instance including the high-W regime separately. Taking the supremum gives G3^H≤3(1−δ_down).

The preceding T2215 Euclidean theorem proves that G3^E=3(1−δ_down). Combined with section 2, which transfers every finite Euclidean instance to H³ preserving K,W, both inequalities close to the claimed exact equivalence. No extremal attainment is assumed. The newer upper-envelope supporting triple argument (A4-upper-envelope-depth-lift.md) also strengthens the shared-site local transfer to every weighted pair-complete downward family with cap mass b<1/3, and the present exact conversion makes the very same local construction valid in H³ with K=3 and W≤1/(1−b).

## 5. Boundary-support fixed-N corollary

Main paper/geometric-transversals/chapters/17-boundary.tex proves the convex-boundary-support K3 upper estimate by strictifying the finite halfspace tests and considering their closed missed complements; the selected pair plane-depth lower bound is about arbitrary containing halfspaces. Consequently it applies without modification to the halfspaces (H) in inverted hyperbolic geometry. Under the same uniform boundary-support hypothesis at N=28m,1≤m≤12, the sharp Euclidean value 3(22m−1)/(28m) is an upper bound for hyperbolic as well. Every existing attaining Euclidean stock transfers by common scaling, preserving its exact optimal fractional weights and the boundary-of-own-convex-hull property of those scaled inverted sites. Thus the same sharp finite maxima hold in H³ under precisely those hypotheses. The arbitrary-weight boundary K3 upper bound (3+√3)/2 transfers similarly; no claim it is tight in the unrestricted family.

## 6. Independent exact actual-Lorentz replay

A4-hyperbolic-exact-K3-equivalence-replay.js reuses the earlier T2215 finite pair-cap generation and shared-site construction (explicit integer EGSW 28 planar points and the existing tangent-copy controls) at m=1. The new b<1/3 supporting-triple result permits this m=1 bank with b=1/4; a direct actual cover-bitset check certifies K=3, 28 weighted U-support sites, 618 actual shared sites, and a feasible fractional weight W≤4/3. The replay then inverts these original Euclidean coordinates, scales by the exact conservative integer M described in section 2, constructs actual rational hyperboloid time/spatial coordinates, verifies the Lorentz norm identity at every site, and compares ALL ordered cover inequalities using the Lorentz distance test on those actual sites. It separately compares both to the original physical Euclidean squared-distance tests and the scaled inverted margins. It checks exact equality of every complete incidence row, all 190,653 candidate pairs still fail to cover, the original triple still covers every site, and all 618 normalized fractional constraints hold with the original weights.

That bank gives 381,924 actual hyperbolic ordered comparisons (117,028 true, 264,896 false). The conservative M has 3,832 bits and the largest homogeneous Lorentz coordinate is 10,987 bits; no precision-efficiency claim is made from this conservative bound. Four independent 15-site rational banks in dimensions 2,3,4,5 include 23 exact zero Euclidean margins and check another 900 actual Lorentz comparisons, with all zero margins correctly remaining noncovers. The replay also includes an actual two-point non-transfer counterexample at unscaled v=(6/5,0,0), u=(2,0,0), whose Euclidean margin is 4/5>0 but hyperbolic test fails; hence the scaling step is necessary for the general direction. A4-hyperbolic-exact-K3-equivalence-data.json includes these verified counts and sample exact Lorentz coordinates. The main equality rests on the proved structural reductions, not on finite empirical comparisons.
