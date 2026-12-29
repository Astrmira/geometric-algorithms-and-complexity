# C5: quantitative circuit gap, exact optimal sphere center, and joint radial correction control

Scope: finite Euclidean ball trace geometry. This is a quantitative refinement of the complete affine-circuit criterion, and a controlled simultaneous point-motion primitive. It does not provide a twelve-hit unrestricted sixteen-site stock. The finite sixteen-site control below explicitly shows a limitation of one natural exact radial-correction search.

## 1. The exact squared-distance gap

Let \(P=\{p_i\}_{i=1}^n\subset\mathbb R^d\) be a distinct finite stock and T a nonempty proper target subset of its labels. Write \(h_i=\|p_i\|^2\). For a center c define
\[
 g_T(c)=\max_{i\in T,j\notin T}
       (h_i-h_j-2c\cdot(p_i-p_j))
 =\max_{i\in T}\|p_i-c\|^2-\min_{j\notin T}\|p_j-c\|^2 .
\]
A strict ball trace T exists if and only if \(\inf_c g_T(c)<0\). Put \(\delta_T=\inf_c g_T(c)\), allowing value \(-\infty\).

For a same-sign affine circuit w, meaning \(\sum_i w_i(1,p_i)=0\), its positive support is contained in T and negative support avoids T. Normalize by \(W_+=\sum_{w_i>0}w_i>0\), and set the normalized residue \(\rho(w)=\sum_i w_i h_i/W_+\).

**Quantitative circuit theorem.** If the convex hulls of the two classes T and \(P\setminus T\) are disjoint, then \(\delta_T=-\infty\). Otherwise
\[
 \boxed{\displaystyle\delta_T=\max_{w\ \mathrm{compatible\ affine\ circuit}}\rho(w).}
\]
In particular the exact nontrace criterion is the statement that this maximum is nonnegative. This quantifies the obstruction rather than merely recording its sign.

Proof (convex geometric form). Form the compact lifted difference polytope
\[
 {\cal D}=\operatorname{conv}\{(p_i-p_j,h_i-h_j):i\in T,j\notin T\}
 \subset\mathbb R^{d+1}.
\]
Its support in direction \((-2c,1)\) is \(g_T(c)\). The projection of \({\cal D}\) contains the zero vector exactly when the two class convex hulls meet. If it does not, strict affine separation yields a direction of c along which \(g_T(c)\to-\infty\). If it does, let \(\delta\) be the largest height at projected zero in \({\cal D}\). Every \(g_T(c)\) is at least \(\delta\). Conversely for any \(e>0\), strictly separate the compact polytope from the point \((0,\delta+e)\). The separating functional can be chosen strictly larger on that point; its height coefficient must be positive since \((0,\delta)\in{\cal D}\). Normalize it to one to obtain \(g_T(c)<\delta+e\). Thus \(\inf g_T=\delta\).

A convex combination of the pair difference rows has zero spatial component precisely when its two probability marginals \(\lambda_i\) on T and \(\mu_j\) off T have equal spatial barycenter. Conversely any such marginals are realized using their product coupling. Its height is \(\sum_i\lambda_i h_i-\sum_j\mu_j h_j\). Let \(w\) equal \(\lambda\) on T and \(-\mu\) off T. This is the compatible affine dependence normalized to positive mass one. Every compatible nonnegative signed dependence is a nonnegative combination of extreme rays of the cone of such dependences. Its extreme rays correspond to same-sign affine circuits: if the supported relation space were higher-dimensional, small positive/negative perturbations within it would contradict extremality. Normalizing positive mass one cuts out a compact convex polytope, and a maximum of the linear height residue is attained at an extreme ray after normalization. Hence the largest height at zero is exactly the displayed maximum normalized circuit residue. This proves both directions without assuming any general position.

In a full-dimensional three-dimensional stock, circuits are obtained completely from signed four-row cofactors of rank-four five-sets, including smaller supports represented by zero entries. The gap oracle therefore involves only rational ratios of determinant expressions for rational coordinates.

## 2. Exact optimal center in generic three-space

Suppose every four physical sites are affinely independent. For every T with class convex hulls meeting, a maximizing circuit above must have full support size five. Its positive and negative supports will be denoted U,V. By finite linear programming attainment, the convex piecewise-affine function \(g_T(c)\), bounded below, attains its minimum on some c (equivalently minimize g in the closed polyhedron of its supporting inequalities).

At a minimizing center, every pair \(i\in U,j\in V\) has equality
\[
 2(p_i-p_j)\cdot c=h_i-h_j-\delta_T. \tag{1}
\]
Indeed take the normalized w marginals, with product coupling strictly positive on every U-by-V pair. The weighted average of the inequalities defining \(g_T(c)\) is exactly \(\delta_T\), and every summand is at most \(\delta_T\), so equality holds for all positive coupling entries. These cross differences span the same linear space as all differences of the five supported sites: a difference within U or within V is a difference of two cross differences, and conversely. The supported five affine-span all of \(\mathbb R^3\). Thus any three independent equations in (1) determine a **unique** optimal center. For rational P and normalized rational residue, solve these equations by Cramer's rule to obtain its exact rational value.

For each such target one may independently verify optimality by checking all \(i\in T,j\notin T\) gap inequalities at this c and equality of their maximum with the maximizing circuit ratio. There is no numerical optimization, unbounded-direction ambiguity or approximate center search in this generic case.

## 3. Exact displacement characterization and constructive correction

Let \(\eta_T\) be the infimum of the largest individual Euclidean movement required, moving the sites independently, to make T a strict ball trace on the resulting distinct stock. Put
\[
 r_T(c)=\max_{i\in T}\|p_i-c\|,\qquad
 r_C(c)=\min_{j\notin T}\|p_j-c\|.
\]
Then the exact characterization is
\[
 \eta_T=\tfrac12\max\left\{0,\inf_c(r_T(c)-r_C(c))\right\}.
\]
Necessity follows by comparing original distances with those at any successful moved-stock center/radius: a movement bound η can decrease target distances and increase complement distances by at most η each. The strict difference at the successful ball therefore gives \(r_T(c)-r_C(c)<2\eta\). Conversely if this inequality holds at a center c for any positive η, choose a positive radius strictly between \(\max(0,r_T(c)-\eta)\) and \(r_C(c)+\eta\), and move only violating points radially inward or outward. Such movements can keep their largest length at most η and achieve strict signs. If a point equals the center and must move outward, choose any radial direction. Distinctness can be preserved by arbitrarily small extra perturbations inside the strict sign margins, which do not change the infimum. Taking infima gives the formula, with no assertion that the infimum itself is attained at zero margin.

The squared-gap oracle supplies a constructive upper bound. In the generic finite case with \(\delta_T\ge0\), take its optimal center c and midpoint squared radius
\[
 \rho^2=\tfrac12\left(\max_{i\in T}\|p_i-c\|^2+
                             \min_{j\notin T}\|p_j-c\|^2\right).
\]
Every violating point has squared-distance error at most \(\delta_T/2\). Thus radial correction realizes the target with maximum movement at most \(\sqrt{\delta_T/2}+e\) for any positive e, by choosing a small strict inward/outward margin. This follows from \(|\sqrt x-\sqrt y|\le\sqrt{|x-y|}\). It is one explicit correction, not a claim that a squared-gap-optimal center minimizes radial displacement.

For rational c,\(\rho^2\) and sites, this correction can be made entirely rational. Write \(c=C/d\) with positive integer d and numerator vector C, and \(\rho^2=R/(2d^2)\). Set \(v_i=d\,p_i-C\) and fix a positive integer multiplier denominator Q. Replace \(p_i\) by
\[
 p_i' = c+\frac{k_i}{Q}(p_i-c)=\frac{Q C+k_i v_i}{Qd}.
\]
For already strictly correct sites take \(k_i=Q\). For a violating target choose the largest nonnegative integer k with \(2k^2\|v_i\|^2<Q^2R\) by integer square root; for a violating complement choose the smallest with the reverse strict inequality. For nonzero \(v_i\) these exact integer operations make all physical squared-power signs strict. At most one multiplier-unit of extra movement beyond the threshold is used. Clearing the common denominator and applying a Euclidean positive scaling gives an actual integer geometry for exact replay. The case \(v_i=0\) and a required outward motion can be treated separately; none occurs in the finite controls below.

## 4. Exact sixteen-site joint-correction control

The certificate lists a generic integer sixteen-site stock (scaled by \(10^6\) from one finite search), with all four affine determinants independent and no zero circuit norm residues. The complete reference catalogue has 202 strict exact triples out of 560 and 31 safe five-sets. This is not a twelve-hit stock.

The normalized gap classification of all 560 triple targets is:
- 39 have disjoint class convex hulls (\(\delta=-\infty\));
- 163 have a finite strictly negative gap;
- 358 have a finite strictly positive gap;
- none has gap zero.

For every one of the 521 finite-gap targets an exact unique optimal rational center is recovered via (1). All 39 target-complement inequalities for each such center are verified by rational arithmetic, for 20,319 reference comparisons. The two feasible types together give the 202 exact triples, independently matching the sign-only circuit criterion.

The 31 safe five-sets contain 195 distinct three-subset targets, all forbidden. Their minimum squared power gap is attained by mask 33026, with exact normalized residue
\[
 \frac{74022975500739172970008762627543246}
      {7828611894422476715354}
\]
in the integer coordinate units (divide by \(10^{12}\) for the original coordinate scale, giving approximately 9.45544). Its circuit and optimal center are archived as exact integers/rationals.

For each of these 195 target triples, construct the preceding rational simultaneous radial correction at its unique optimal squared-gap center, with the fixed multiplier denominator \(Q=10^6\). All 195 corrected integer stocks genuinely realize the designated previously forbidden target as an exact strict triple, as verified by all their physical squared-power signs. Recompute the complete actual triple catalogue and all safe five-sets for each corrected stock.

The smallest number of safe five-sets over this specified bank of 195 corrected stocks is **39**, strictly larger than the reference stock's 31. The full corrected-count histogram and each corrected target's actual triple and safe-five counts are included. For one minimum corrected stock (target mask 1044), the exact integer coordinates after clearing denominators and the radial multipliers are included as a finite witness.

Thus this particular exact gap-guided simultaneous correction primitive is not sufficient to improve the chosen reference stock. This is a scoped negative method control, not an unrestricted lower bound of 31, not a theorem that all joint movements worsen it, and not a statement about the existence of a different radial-optimal center or a more global jointly optimized perturbation. The quantitative gap theorem remains exact and can guide other constructions.

## Replay

Run \`node construct.js > regenerated.json\` and \`node audit.js certificate.json\`. The generator uses oriented four-volumes, exact normalized residue maxima and full cross-pair equations to solve the rational centers, then exact integer square roots for radial changes. The independent audit uses homogeneous fraction-free Bareiss determinants, independent five-row paraboloid residues, anchor-based cross-equation Cramer centers, verifies all optimum gap inequalities, and tests every corrected stock by the complete affine circuit catalogue. It independently reconstructs the full reference classification, the minimum positive gap among the 195 targets, every one of the 195 corrected stock counts and their complete histogram, and the explicit integer correction witness. It checks 27,963 exact gap inequalities including repeated center reconstructions for corrections, and 3120 strict physical correction signs. No approximate ball-score optimization or floating-point perturbation is used for these finite conclusions.
