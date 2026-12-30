# C1/C3 addendum: an equally hard law can be supported on a zero-box-dimensional flat smooth image

## Scope and relation to the monograph

This is a **conditional refinement** of the separate fixed-power-window/full-scale/fixed-law equivalence in \`c1_allscale_staggered_atomless_equivalence\`. If a finite unrestricted free-3D-ball stock attains the full logarithm throughout a fixed nontrivial power window for every sufficiently large size, then the full-mass-scale compact atomless law in that equivalence may be required to have both:

* a compact support \(E\subset\mathbb R^3\) of **upper box dimension zero**, and hence Hausdorff dimension zero;
* \(E=F(T)\), where \(T\subset[0,1]\) is a compact perfect Cantor set and \(F:\mathbb R\to\mathbb R^3\) is a \(C^\infty\) map whose restriction to \(T\) is injective and whose derivatives of every positive order vanish on \(T\).

The whole parametric image need not be embedded, and **the map is not regular on its mass-supporting parameter set**. No assertion for regular smooth curves, analytic curves, or fixed cylinder support is made. The full-log existence hypothesis remains open; we only improve the possible target class for the fixed law.

Relevant current main sources: \`paper/geometric-transversals/chapters/10-clocks.tex\` already uses free choices of arbitrarily small nested site neighborhoods for a different, unconditional common-unit-ball construction with a double-logarithmic mass bound. Sections \`02-motions.tex\` and \`02-motion-bumps.tex\` concern a regular smooth **query center/radius path**, with finite site stocks still varying with the size and threshold. They are not fixed support-law statements and do not imply a regularity claim for the present construction. The following consequence uses the same neighborhood-choice freedom and the new conditional clock equivalence; it makes the resulting law's support dimensions and completely flat parametrization explicit. The smooth extension argument is elementary, not claimed as a new general extension theorem.

## 1. Arbitrarily small containers and upper box dimension zero

Fix the finite staggered-clock forest of the main equivalence proof. All branching cardinalities are determined in advance by the finitely many clocks and their prescribed generation sizes. Use simultaneous integer generations across the finite trees, and let \(M_j\) be the **total** number of level-\(j\) containers in the entire forest, with the finitely many roots at level \(0\). Every \(M_j\) is a finite known integer; for an atomless construction the branching numbers at each stage are at least two and the counts grow without bound.

Choose in advance a strictly decreasing positive sequence \(\Delta_j\to0\) such that, for every sufficiently large \(j\),
\[
     \ln(1/\Delta_j)\ge j^2\ln M_{j+1}.                         \tag{1}
\]
We will impose a second shrinking condition below; both are compatible by making \(\Delta_j\) smaller if necessary.

The proof of geometric substitution in the main equivalence permits level-\(j\) containers to have diameter \(\le\Delta_j\), no matter how small \(\Delta_j>0\) is. Indeed first place the complete finite stock and its finitely many strict witness balls strictly inside its given parent by a similarity; then use **arbitrarily small** child balls around the transformed sites, retaining every strict incidence. Disjointness of containers and isolation of all chosen witnesses are unaffected. Neither the branch cardinalities, nor the allocated probability masses, nor any of the full-scale clock estimates depend on these spatial diameters.

Let \(E\) be the support of the resulting law. It is the intersection over levels of the union of the level containers, as in the main proof, because each cylinder has positive mass and diameters tend to zero. It can be covered by \(M_j\) sets of diameter at most \(\Delta_j\).

If \(\Delta_{j+1}\le\rho<\Delta_j\), the level-\((j+1)\) cover is admissible at diameter \(\rho\). For the corresponding covering number
\[
            \frac{\ln N(E,\rho)}{\ln(1/\rho)}
            \le \frac{\ln M_{j+1}}{\ln(1/\Delta_j)}
            \le \frac1{j^2}.
\]
This covers **all sufficiently small positive spatial scales**, not just the direct level sequence, which would be inadequate for an upper box bound. Changing the definition between ball covers and bounded-diameter set covers changes only a fixed scale factor. Therefore the upper box dimension is zero. The support's compactness and the atomlessness of its law remain exactly as in the main clock proof.

## 2. Address intervals, flatness and smooth extension

### 2.1 A separate parameter Cantor forest

Before choosing the geometric diameter sequence, make a parameter forest with precisely the same finite branching numbers and address order. Put the finitely many root intervals disjoint with positive gaps in \([0,1]\), including the endpoints \(0,1\) of the whole parameter range in the first and last roots. Inside a parent parameter interval of length \(L\) with \(m\ge2\) children, choose \(m\) disjoint closed child intervals, each of length \(L/(3m)\), separated by positive gaps, with the first and last containing the respective parent endpoints. For example equally space their left endpoints. Their diameters shrink uniformly. The intersection \(T\) of the nested unions of parameter intervals is compact, perfect, and contains both \(0\) and \(1\). It has empty interior: every cylinder eventually contains two children separated by a gap, and intervals' diameters tend to zero.

All address sequences select unique points of \(T\), and conversely every point of \(T\) has a unique nested interval address, because the intervals at each level are disjoint. Likewise the spatial containers give unique points of \(E\) and unique addresses. Define \(f:T\to E\) by the common address. It is onto and one-to-one.

For each level \(j\ge1\), let \(s_j>0\) be the minimum distance between distinct parameter intervals of that level, taking the minimum over the entire finite forest. If \(t,t'\in T\) first split at level \(j\ge1\), then
\[
                |t-t'|\ge s_j,\qquad
                \|f(t)-f(t')\|\le\Delta_{j-1}.                 \tag{2}
\]
Points splitting at different roots are separated in parameter by a fixed positive distance and are irrelevant to any small-distance limit.

Make the spatial diameter sequence additionally satisfy
\[
                         \Delta_{j-1}\le 2^{-j}s_j^j
                  \qquad (j\ge1).                            \tag{3}
\]
This is possible because all \(s_j>0\) are known from the parameter forest in advance. Arbitrarily small child containers are allowed, jointly with (1), and the finite witness placements use no common scale lower limit.

If \(|t-t'|\to0\) for distinct points of \(T\), their first split levels tend to infinity: at any fixed finite level all different intervals have a positive minimum gap. Combining (2)–(3) gives for every fixed integer \(m\ge1\), whenever \(j\ge m\),
\[
                     \frac{\|f(t)-f(t')\|}{|t-t'|^m}
                     \le 2^{-j}s_j^{j-m}\le 2^{-j}.
\]
Thus the quotient tends to zero **uniformly** over distinct pairs of sufficiently close points of \(T\). This proves continuity of the address map and the flat jet estimates of every order. Alternatively continuity follows immediately from the nested interval separation and the spatial diameter bounds. Compactness of \(T\), injectivity and continuity also make \(f\) a homeomorphism onto the compact \(E\).

### 2.2 Explicit extension, with every positive-order derivative zero on \(T\)

Take a fixed smooth real step \(\theta\) on \([0,1]\), equal to zero near \(0\) and one near \(1\), and between zero and one everywhere. On each component \((a,b)\) of the parameter complement \([0,1]\setminus T\) define
\[
 F(t)=f(a)+\theta((t-a)/(b-a))\,[f(b)-f(a)] .
\]
Its endpoints belong to \(T\). Set \(F=f\) on \(T\) and extend constantly outside \([0,1]\). The formula is componentwise in \(\mathbb R^3\).

For each \(m\ge1\), the \(m\)-th derivative on a gap is bounded by
\[
       \|\theta^{(m)}\|_\infty
       \frac{\|f(b)-f(a)\|}{(b-a)^m},
\]
which tends uniformly to zero on gaps of length tending to zero by the flat estimates. Extend each of these derivative expressions by zero on \(T\) and on the two exterior constant intervals. These candidate derivative functions are continuous: around an endpoint of a fixed gap the step is constant locally; among varying gaps whose lengths tend to zero their supremum tends to zero. There are only finitely many disjoint gaps of length at least a given positive number. The zeroth-order function \(F\) is also continuous on \(T\), because the gap interpolation is a convex combination of the endpoint images, and those images approach the given image on shrinking gaps.

For completeness the continuous candidate derivatives are genuine derivatives also on \(T\). For order one, if \(t\in T\) and \(t'\in T\) tend to one another, the difference quotient tends to zero by flatness. If instead \(t'\) lies inside a complementary gap, choose the endpoint \(e\) between \(t\) and \(t'\). The difference \(F(t')-F(t)\) splits as \(F(t')-F(e)\) plus \(f(e)-f(t)\). The first is bounded in norm by \(|t'-e|\) times the supremum of the continuous candidate first derivative on that short segment, which tends to zero as the segment approaches \(t\); the second is \(o(|e-t|)\) by flatness. Divide by \(|t'-t|\). For higher orders proceed inductively: the already validated \(m\)-th derivative is zero on \(T\); on a gap segment from the endpoint between \(t\) and \(t'\), apply the same mean-value bound using its continuous candidate \((m+1)\)-st derivative. This proves the next derivative is zero at \(t\). All derivatives are therefore continuous and genuine, with every positive-order derivative zero on \(T\). The endpoint constant extensions are smooth for the same reason.

Now \(F(T)=E\). The full-log law, if it exists via the finite power-window hypothesis, is supported on this set without any modification of witness incidences. Although the parametrized curve is smooth as a map, its relevant portion is totally flat in parameter derivative; it cannot be used to assert a full-log example on a regular curve.

## 3. Independent finite controls

The replay tests the combined **physical and parameter** construction for a small forest of actual tetrahedral stocks. Two disjoint rooted parameter intervals branch into four equal-length child intervals with positive rational gaps, through four levels. In the spatial forest the geometric diameters shrink by explicit dyadic exponents \(20,90,280,650,1260\); these were chosen to obey the next-level box covering inequalities and flatness inequalities. Each tetrahedral child stock has actual spherical witnesses for all its nonempty subsets, and the strict containment of complete child containers, strict exclusion of every missed child, and confinement of each witness to its parent are checked exactly as integer-scaled inequalities, then checked against every leaf of the entire forest.

The control contains 512 actual geometric leaves; 677 positive parameter gap checks; four next-level cover inequalities; four flat shrinking inequalities; 3,230 whole-parent containment and 10,200 child container strict sphere signs; 1,305,600 whole-forest physical sphere signs; and 86,016 flat difference inequalities \(\|x-x'\|^2\le 2^{-2j}|t-t'|^{2m}\) for all \(1\le m\le j\) at their first same-root split level \(j\). It is a finite exact compatibility control, not an assertion of a new all-scale hard stock or a numerical verification of infinite smoothness.

The theoretical extension displays why there is no support-dimension lower requirement on a hypothetical C1 all-scale law. In contrast, the separate measure-thickness packet gives genuinely singular, full-support laws of arbitrarily small measure dimension whose empirical strong-ball nets are sublogarithmic. The metric arrangement of mass and actual support availability, rather than the dimension of the measure alone, is crucial.
