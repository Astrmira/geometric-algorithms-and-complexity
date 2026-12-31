# A-line: four deliberately ambitious conjectures

These are **conjectures, not theorem packets**. They are proposed for explanatory reach rather than because small experiments make them safe. Each has a precise possible falsification mechanism. B2/NP and frozen handbook questions are not touched.

## 1. Hilbert-energy uncrossing and an exponent phase transition (A3)

**Primary conjecture.** For every finite strictly convex real planar stock, in the complete all-ordered-demand strict Euclidean navigation problem with all forced nearest edges (including ties), define U_p and C_p as unrestricted and noncrossing minimum total edge price with price |e|^p. Then for **every real p≥2**

    C_p = U_p.

This asks much more than a better linear-price approximation constant. It says Hilbert quadratic energy is a natural transition: crossing freedoms that are essential for length budgets become completely unnecessary for sufficiently convex edge prices.

**Stronger, separate constructive conjecture.** Any squared-energy optimal unrestricted graph can be uncrossed by a globally feasible sequence of geometry-driven exchanges that never increases squared residual energy, not merely by existence of an unrelated plane optimum. A further stronger majorization law might transfer this to all p≥2 uniformly. These strong assertions are not logical consequences of primary optimum equality and are open independently.

**Bolder phase-transition companion.** For every 1≤p<2 there are true strictly convex stocks where C_p>U_p. This is separately falsifiable, and p near 2 is entirely unknown. Together the two would identify a critical exponent, not just estimate one gap.

Why it is profound: a genuine admissibility failure has a witness in a diameter disk, so the replacement pair of spokes strictly decreases squared energy; quadratic unrestricted optima therefore cannot contain such failures. Yet admissible chords can cross arbitrarily, and local fixed-side maximum-length repair already has a sharp obstruction. The missing mechanism would have to govern coupled crossing components globally rather than merely repeat a local inequality. It would connect navigation, Euclidean uncrossing/energy transport, and quadratic Gram geometry. As background only, a known six-point linear-price loss stock has exact squared-price C_2=U_2=19804, and a small exploratory bank of 11,705 six-point and 1,907 seven-point stocks did not expose a counterexample; these observations are emphatically not sufficient reasons for the conjecture.

## 2. Multipartite rank-condensation staircase (A5)

Fix positive integer h and target dimension saving r≥1, put m=r+1. In the prescribed sharp equal-radius multipartite geometry, c dominant M=K+h parts and one K-part, forced old dimension d₀=1+c(M−1). Let c_min(K,h,r) be the minimum number c≥2 permitting total dimension d₀+K−1−r.

**Conjecture.**

    lim_{K→∞} c_min(K,h,r) h²/K
       = (sqrt(h+m)+sqrt(m))².

In stronger form the same relative phase law holds for jointly growing h,m=o(sqrt(K)), away from rounding singularities. At each critical threshold the affine-dependence defect of dimension r condenses into **one nucleus of exactly m=r+1 smaller labels**: the height mass splits equally on them, their free vectors coalesce, and normalized old contrast scores approach a balanced m-color complementary partition. Distributed affine defects or several smaller condensation nuclei cannot improve the price. Stability is a separate stronger part, not guaranteed by the threshold identity.

This would turn a high-dimensional rank-minimization question into an explicit quantized staircase: for a scaled budget α, the available nucleus size is m≈(α−h)²/(4α), with integer steps. The proven r=1 law is one edge of this much larger picture, not proof of the conjecture. A one-nucleus construction suggests the expression: m equal-height special labels sharing one free vector lead to equal limiting constraints Z=1/m and αθ²/(4m²)=1/m, while the remaining simplex needs (1+hθ/(2m))²/(h+m)=1/m. Those equations give the stated threshold. The unknown direction is whether a genuinely delocalized defect, overlapping nuclei, a higher-rank special free span, or nonuniform old score partitions can beat this. For macroscopic m/K, integer partition occupancy may cause additional phases; we deliberately make no extrapolation there.

Why profound: it would identify a universal concentration principle for rank defects in real sharp Gram geometry, going beyond an individual dimension-saving threshold and relating discrete rank transitions to the cluster/finite-core mechanisms appearing in other geometric families.

## 3. Geometric certificate-square law for adaptive measurements (A1, decision-tree theory)

Fix a complete orthogonal coordinate probe catalogue of unit tariffs for a true residual **unit sphere/ball** query, finite affine score envelope f_i(w)=c_i+b_i·w with arbitrary known offsets, exact any-max score semantics. Let C be the worst over true queries of the minimum number of coordinate probes which, if chosen with foreknowledge of that query, produce a fiber admitting one common exact maximizer. Let D be the best deterministic adaptive worst-case number of actual coordinate probes required to return an exact maximizer.

**Conjecture.** There is an absolute constant K₀ with

    D ≤ K₀ C²,

independent of residual dimension, number of labels and offsets. A sharper possible value is K₀=2, but the qualitative universal quadratic bound is the central conjecture.

This is not the fixed-nonadaptive rank theorem: an adaptive decision tree can exploit read-dependent active labels. On a total product domain the usual certificate-square arguments rest on incompatible certificates sharing a discrepant coordinate. For a spherical domain two apparently compatible coordinate assignments can fail to coexist solely through their summed norm budget, even with disjoint coordinate sets; the familiar proof fails. One would need a genuinely new geometric/certificate compatibility law, perhaps using the convex max-score cells and Euclidean energy of fibers. A counterexample would need a true full-sphere affine envelope for which every query has a tiny offline coordinate certificate but every adaptive strategy pays much more—not a hand-engineered finite promise domain. Restricting to coordinate catalogue is essential: with arbitrary hindsight-designed probe directions one could read along the true sphere query itself, producing a trivial false claim.

If true, this would relate the actual worst-case adaptive retrieval cost to local certificate geometry rather than ambient vector rank or number of labels, with an unexpected bridge between Boolean query complexity, convex score envelopes and ANN probing. There is no proof or supportive experiment asserted.

## 4. Universality of quadratic paraboloid lifts for deepest pairs (A4 ↔ ball geometry)

Let δ_down be the infimum over all finite weighted real three-dimensional stocks (positive weights sum one) of the maximum over distinct point pairs of the minimum weight of a closed downward halfspace containing the pair, where downward halfspaces have form z≤a x+b y+c. Let δ_disk be the analogous infimum over finite weighted real planar stocks using closed disks containing the pair.

**Conjecture.**

    δ_down = δ_disk.

The inequality δ_down≤δ_disk follows by the standard paraboloid lift z=x²+y². The unknown reverse is the assertion that arbitrary nonquadratic heights and general power-cell structures cannot beat some actual ordinary planar disk stock at the global deepest-pair extremal problem. This is specifically the 2→3 setting—not an arbitrary-dimensional extrapolation (lower-dimensional analogues can behave differently).

If true, the original A4 K=3 three-dimensional LP gap is governed exactly by one fundamental planar deepest-disk-pair extremum, revealing a dimensional compression between navigation and the ball/ellipsoid trace questions. If false, one must find a genuine nonparaboloid height geometry beating the entire planar disk class, not simply an inconsistent independent-pair tangent relaxation. The exact X28 common-normal obstruction shows that naïvely projected or independently optimized masks need not be physical, but does not settle this conjecture in either direction. No proof route is currently claimed.
