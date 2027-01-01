# C1: a fixed-law and weak-stock-limit mass obstruction at actual positive focal images

This extends signed local tangent-contact bound 191 to an inverse statement for general fixed compact tame center surfaces, even containing dangerous PSD-singular focal contacts. It gives a necessary location of limiting data mass for genuine logarithmic strong-net hardness with one fixed ball radius. No assertion of sufficiency of focal mass, necessity of a positive-dimensional focal fiber in the unproved conjecture, or general free C1/C2 closure.

## 1. Definitions and statement

Let Σ be a fixed compact C² embedded center surface locus with a finite tame (one o-minimal structure) graph-chart cover as in 186. Radius r>0 remains fixed. On its full compact unit normal double cover consider the actual focal image
\[
 Z= \{c+r n:\ c\in\Sigma,\ n \text{ a unit local normal at }c,
               \ I-rS_n(c)\ \text{positive-semidefinite and singular}\}.
                                                                    \tag{1}
\]
This is orientation-independent, and records actual data sites of unit-sphere tangency where the tangent power Hessian is PSD-singular. It includes both choices of normal, and is compact: the normal cover over the compact center locus is compact; shape operator is continuous in the chart and normal choice; PSD-singularity is a closed condition, and the focal map is continuous. Empty Z is allowed. We assume a genuine embedded C² surface with chart extensions across box edges, not a union of intersecting sheets with no globally defined tangent plane. Separate compact patches can be handled by a finite union of their Z's.

For an N-label physical stock P (distinct sites, or repeated labels as explained below), write \(\tau_r(P,k;\Sigma)\) for the minimum strong net size hitting every open radius-r ball centered in Σ that contains at least k labels. Let \(\mu_P=N^{-1}\sum_{p\in P}\delta_p\) be its empirical measure. Suppose a sequence P_N has \(\mu_{P_N}\Rightarrow\mu\) weakly, where μ is a Borel probability measure on R³, N→∞. Then for **every** sequence k_N∈[1,N] with R_N=N/k_N→∞,
\[
 \limsup_{N\to\infty}
       \frac{\tau_r(P_N,k_N;\Sigma)}{R_N\ln R_N}
       \ \le\ \mu(Z).                                             \tag{2}
\]
In particular if μ(Z)=0, all such sequences have sublog size \(o(R\ln R)\). If a sequence attains the unrestricted full sharp coefficient 1 in this normalization (e.g. k≫ln R and the sharp free lower), its empirical weak limit, if it has one, must have mass one on Z.

For a fixed iid law μ, almost surely the same conclusion (2) holds simultaneously along *all* sequences of N and k with R→∞, using the first N labels of one iid sequence. Thus a fixed iid law charging no positive focal image cannot retain a full logarithmic leading coefficient in this center-restricted problem. In particular zero mass on Z follows for any absolutely continuous 3D density: each local focal map is C¹ on a two-dimensional compact chart (C² Σ gives C¹ normal), hence locally Lipschitz and its image has three-dimensional Lebesgue measure zero. No conclusion is claimed about a uniform linear upper, a special thin measure charging Z, or a converse.

The more quantitative finite predecessor is: for each δ>0, all actual data labels with dist(p,Z)≥δ have sublog strong nets with constants depending only on Σ,r,δ, uniformly regardless of their count and position. This is geometry-specific localization, not an assumption of a density approximation.

## 2. Removing a focal-image neighborhood removes exactly the problematic data class

Fix δ>0. Center at local o∈Σ and rotate to its C² graph, radius scaled to one for notation. The two possible tangent data sites p_± correspond to (0,0,±1). Exact tangent power Hessians at the chart center are 2(I∓S). Each sign falls in one of three cases:

- positive definite: use the positive definite local pseudo-disk class of 186;
- has a strictly negative direction: use the one-sided-concave graph class of 186/191 (even if the other eigenvalue vanishes);
- PSD-singular: its actual tangent data site belongs to Z by definition.

In the third case choose the tangent site's neighborhood η<δ (in original Euclidean units). This class contains **no** actual allowed data labels from dist(p,Z)≥δ. For the other cases choose their tangent-class neighborhoods as in the original proof, shrinking them as needed for a common η. The local larger/smaller chart choices in 186 §3 are still valid: positivity and negative-direction signs need persist only for the genuine nonempty good tangent classes of the first two kinds. Empty tangent classes of the third kind require no uniform derivative estimate. All remaining relevant labels are separated from both tangent-site neighborhoods; precisely the same annular and dominant transverse-coordinate estimates give the monotone one-sided graph classes. All-global/none labels on that small chart are handled as before.

At any chart point whose bad tangent class has been removed, this gives a fixed local net bound, using only actual allowed centers in the smaller chart and actual data labels, with constant independent of the good stock. Compactness yields a finite such cover at the fixed δ. The good data thus have an upper
\[
        C_\delta\,R_g[1+\ln B_{s_\delta}(c_\delta R_g)]
                      =o_\delta(R_g\ln R_g),\qquad R_g=N_g/k_g\to\infty .
                                                                    \tag{3}
\]
If N_g<k_g the empty net suffices. For bounded R_g≥1 the same estimate gives O_\delta(R_g) after fixing its upper range. The finite chart split proof does not need any differentiability of Z itself or volume estimate on its neighborhood.

For repeated actual site labels, the graph-envelope parts of 186 already permit coincident graph functions with small independent shifts preserving finitely many witness traces. Its positive-cap pseudo-disk argument may choose finite representatives of every original trace and move each site very slightly farther in the signed tangent normal direction at that chart anchor, making all originally excluded equalities strict (included inequalities remain strict). Independently perturb the resulting sites to distinctness within this finite margin, and within the same positive tangent class with the original quantitative slack. As in 186 §4, their actual cap boundaries form pseudo-disks, and the resulting label net transfers back to the original representatives. The same argument works in (3), because only a neighborhood of a *good* tangent class is perturbed; the positive-class proof there is independent of the global dist(p,Z) constraint used for originally classifying data. Thus multiplicities do not alter (3); k counts labels, and selectable labels need not be replaced by spatially distinct representatives in the final net.

## 3. Leading coefficient concentration estimate

It suffices to prove (2) along any subsequence approaching a positive limsup. On a subsequence with k/ln R→0 the trivial τ≤N gives τ/(R ln R)≤k/lnR→0. Thus on any subsequence where the normalized size is bounded below by a positive number, k→∞. Fix 0<η<1.

For a fixed δ>0 split P_N into bad labels B_N with dist(p,Z)≤δ (the closed δ-neighborhood) and good labels G_N with dist(p,Z)>δ. Their counts are N_b,N_g. Put
\[
      k_g=\lceil\eta k\rceil,\qquad
      k_b=\lceil(1-\eta)k\rceil .
\]
A ball containing ≥k original labels must contain ≥k_g good labels or ≥k_b bad labels, since the sum of the two ceilings is at most k+1. Union the good class net (3) and any unrestricted ordinary Euclidean ball net for the bad stock at k_b. This gives a valid net of original labels for the requested center-restricted ball family. Use an empty net in a class whose count is less than its threshold.

Since k→∞, \(R_g=N_g/k_g\le R/\eta\). The good contribution divided by R ln R tends to zero for fixed δ,η. Indeed if R_g remains bounded the bound is O_{\delta,\eta}(1)/(R ln R); otherwise the factor [1+ln B_s(cR_g)]/ln R_g tends to zero while \(R_g\ln R_g/(R\ln R)\) remains bounded. This argument also handles an arbitrary oscillating R_g by splitting at a sufficiently large fixed threshold.

For the bad stock with \(R_b=N_b/k_b\ge1\), use the existing sharp unrestricted ordinary 3D leading upper, main paper/geometric-transversals/chapters/09-switch.tex, thm:profile b=1, blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f. In particular its uniform pointwise leading bound for R_b→∞ is
\[
        (1+o(1))N_b(1-e^{-\ln R_b/k_b})
             \le (1+o(1))R_b\ln R_b .
\]
A fixed bounded R_b gives O(R_b(1+\ln R_b)) by the ordinary VC bound. If labels repeat, take finitely many representatives of all ordinary open-ball traces on the original stock; each representative radius may be decreased a sufficiently small amount to make excluded equalities strict while preserving all included labels. Independently perturb the finitely many original point labels to distinct positions preserving these finitely many strict comparisons. Ordinary unrestricted radii and positions are allowed for this auxiliary upper (not for constructing actual queries). Its label net transfers to every original trace. Thus repeated labels obey the same bad net bound.

Now \(R_b\le R\,(N_b/N)/(1-\eta)\) and \(\ln R_b\le\ln R+\ln(1/(1-\eta))\). Dividing by R ln R and taking limsup, treating bounded R_b as above, yields
\[
 \limsup_{N\to\infty}\frac{\tau_r(P_N,k_N;\Sigma)}{R_N\ln R_N}
                  \le\frac{1}{1-\eta}\limsup_{N\to\infty}\frac{N_b}{N}.
\]
The bad neighborhood is closed, so weak convergence and Portmanteau bound the right side by \(\mu(\{p:\operatorname{dist}(p,Z)\le\delta\})/(1-\eta)\). Since Z is compact, these closed sets decrease to Z as δ↓0; their finite measure tends to μ(Z). First take δ↓0, then η↓0. This proves (2). For Z empty use the all-good theorem 191 directly.

The iid conclusion follows on the single probability-one event of weak convergence of empirical measures to the fixed law on the separable metric space R³ (classical empirical measure strong law). On that event the preceding argument is deterministic, independent of which k_N, subsequence or positive-limsup selection is made. This gives the all-N/k quantifiers without a union bound over sequences. The Lebesgue-null image assertion uses only local Lipschitzness on finitely many compact surface chart portions: cover each parameter box by O(h^-2) squares of side h; image under fixed Lipschitz focal map of each square lies in an ambient ball of radius O(h), hence total covering volume O(h). Let h→0. Restriction to Z can only shrink that image.

## 4. Scope and interpretation

The theorem is a genuine necessary data-concentration criterion for fixed tame center surfaces with one radius. It does not presume finite focal fibers. The positive and osculating cylinder cases of 185/187 have the focal point on their genuine Z, and their localized hard stocks do physically approach it, consistent with the bound. A sphere of centers has Z containing its inward focal center, but its independent fixed-radius linear bound shows that mass on Z is not sufficient for full logarithmic hardness. Non-tame curve/surface constructions 180/182/187/190 are not covered; their ability to realize hard banks without focal curvature illustrates that geometric tameness is indispensable here.

The limiting law restriction is real: arbitrary finite stocks can place almost all their data near even one point of Z, so (2) alone gives no free universal sublog theorem for tame surfaces with PSD-singular focal contacts. The conjecture about finite fibers remains open. It is also a relation between actual physical focal images and actual labels, not a statement about virtual tangency points in a lifted space.

Native control checks exact rational classifications and true focal images in canonical cylinders and spheres, plus all integer heavy split rounding. It does not purport to replace the analytic compactness, empirical weak convergence, or sharp-profile proof.
