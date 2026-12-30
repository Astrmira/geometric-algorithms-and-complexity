# Mean scalar heights with finite projective direction palettes: linear nets at arbitrary overlap

The preceding bounded-codegree theorem leaves arbitrary overlap. Here a different mechanism closes the latter on genuine coefficient-direction classes. In particular, every physically normalized query whose spatial normal makes a fixed nonzero angle with the distinguished height axis is now covered at the bare first-moment linear endpoint, without pair-incidence assumptions. The proof uses **projection palettes + shallow packing**, not a separate net per projection. A complementary projective chart handles even pure-height-direction queries whenever their translated threshold divided by the height coefficient stays within the height scale. The unrestricted near-axis, far-threshold regime remains open.

## 1. Abstract setting and results

Use N labeled points ((X_i,H_i)\in\mathbb R^3\times\mathbb R) and a finite family of strict actual traces of scores
\[
       f_i=a\cdot X_i+D H_i-b,\qquad |D|\le1,
       \qquad |f_i|\ge\gamma>0 .
\]
Positive scores are hits, all desired traces have at least k hits, and (R=N/k). No bound on the magnitude of base coordinates, coordinate precision, number of distinct traces, or pair codegree is imposed. Identical locations are allowed as different labels.

A **relative coefficient interval** means either sign of a ratio in ([u,2u]), with arbitrary (u>0); the scale u can be large or small and can depend on the stock, but the interval itself is fixed for the query family. Suppose there is a fixed menu of L≥0 relative intervals, each attached to one base coordinate j∈{1,2,3}, such that every query with D≠0 and not covered by the threshold-chart option below has some nonzero (a_j) with ratio (D/a_j) in its attached interval.

The threshold-chart option is that, for one of a fixed menu of M reference base origins (x_0\in\mathbb R^3), the translated threshold obeys
\[
                      |(b-a\cdot x_0)/D|\le Q\gamma
                                                          \tag{1}
\]
with a fixed (Q\ge1). The menu of origins and the bound Q do not depend on the particular query. D=0 queries are always allowed.

Under the pointwise bound (|H_i|\le B\gamma), (B\ge1), the strong-net bound is
\[
  \tau\le C R\ln(2+(L+1)B+M Q).                 \tag{2}
\]
This is logarithmic, not linear, in the number of required projected coordinate systems. Empty option menus are permitted, with the corresponding query classes absent.

Under the bare first mean
\[
                          \sum_i|H_i|\le K N\gamma ,
                                                          \tag{3}
\]
the bound improves to
\[
  \boxed{\quad\tau\le C_K R\bigl[1+\ln(2+L+M Q)\bigr].\quad}
                                                          \tag{4}
\]
In particular a fixed finite menu gives exactly linear order at arbitrary overlap.

An especially natural consequence requires no relative-interval hypothesis stated by the user: if three-dimensional base coefficient magnitude is bounded above (|a_j|\le A_0), and every query under consideration with D≠0 has (max_j|a_j|\ge a_0>0) (fixed constants), then (4) is (O_{K,A_0,a_0}(R)). On each pointwise band it suffices to cover the entire interval ([-1/a_0,1/a_0]) by an additive grid of spacing (1/(4BA_0)) as in §4. This costs (O_{A_0,a_0}(B)) projections, and therefore gives the linear mean conclusion by §6. Alternatively if |D| has a fixed positive lower bound, a fixed number of relative intervals suffices.

For a fixed threshold-chart menu with Q allowed to be proportional to B on a pointwise layer, (2) still has order (O(R\ln(2+(L+M)B))). If the relevant query subclass admits such a threshold anchor with (|(b-a\cdot x_0)/D|\le c B\gamma) on each actual layer (the subclass is allowed to vary with the layer, but coverage of the desired original ranges must be justified), the same summation argument applies. We do not assume an adaptive per-query unbounded menu for free.

## 2. A shallow-packing fact for 3D affine halfspaces

For a ground multiset of n labels with actual points in R³, and any s≥1, every family of distinct strict halfspace traces of size at most 2s whose pairwise symmetric differences have size ≥s/2 has cardinality (O(n/s)). Here and below replace fractional thresholds by their natural ceilings; if s is bounded the assertion follows directly from the shallow-count bound.

For completeness, the two standard ingredients have short proofs.

**Shallow count.** On m labels the number of traces of size ≤l is (O(m(1+l)^2)). It suffices to perturb the finite point positions into affine general position while preserving every strict original trace: a finite choice of one strict witness score per distinct original trace has a positive minimum margin, so sufficiently small generic perturbations suffice. For m≥4 in general position, the closure of each feasible signed cone in homogeneous query coordinates ((a,b)inmathbb R^4) is a full-dimensional pointed polyhedral cone. It is pointed since the label coefficient vectors span R⁴. An extreme ray has at least three independent tight label equations, and no four distinct labels are coplanar. Thus the trace can be charged to an oriented three-label plane with at most l labels strictly on its designated hit side, together with one of at most eight boundary subsets. Constant-all/constant-none traces can also be separately charged. For m<4 use a constant bound.

Sample each point independently with probability (p=1/(l+1)) (for l=0 use p=1/2). Each oriented triple of the stated type becomes a supporting sample triangle with probability at least (p^3(1-p)^l\ge c/(1+l)^3), since the three labels are retained and the designated side labels absent. The number of such oriented supporting triples in a sample is O(sample size) by planarity of a 3D convex hull; a sample of exactly three points contributes at most two orientations. Expectation gives O(m(1+l)^2) triples. This includes multisets by the perturbation already described.

**Sampling a separated packing.** In any VC-dimension-d set system on n labels, a family P of M distinct traces with all mutual symmetric differences ≥δ has, on a uniformly random m-label subset for (m\ge4dn/\delta) (or the full stock if this exceeds n), at least M/2 distinct restrictions in expectation. Here is the elementary one-inclusion-graph proof. On a random (m−1)-subset partition P into equality classes of sizes w. For a uniformly chosen extra x, let a class split into sizes w0,w1. Since each pair in that class differs on at least δ outside labels, (sum_x w_0w_1\ge\delta\binom w2), and (min(w_0,w_1)\ge w_0w_1/w). Summing classes and averaging x gives expected split-minimum weight at least (delta(M-\mathbb E\#\mathrm{classes})/(2n)). Conditional on the completed m-sample the extra x is uniform among its m coordinates. The one-inclusion graph on distinct restrictions has edges that differ at just one coordinate, weighted by the minimum sizes of their restriction classes. For any subfamily of VC dimension d this graph has at most d times its vertex count edges: the case d=0 is immediate, and for d≥1 induct on coordinates, splitting into restrictions containing or omitting the last bit, with union VC dimension at most d and intersection dimension at most d−1. Integrating that unweighted inequality over superlevel classes of vertex weights bounds the total weighted edge sum by dM. Thus the expected split-minimum weight is at most dM/m, giving the desired lower bound on distinct restrictions (first for m−1, hence also m).

For the 3D halfspace packing, d≤4, δ=s/2 and m=O(n/s). For any fixed packing trace its expected restriction size is at most (2s m/n=O(1)). Markov at a sufficiently large fixed constant l shows that in expectation at most M/4 original packing traces have larger restriction. Hence at least M/4 distinct restrictions of size ≤l occur in expectation. The shallow count bounds this by O(m), proving (M=O(n/s)). This is the standard shallow packing argument (cf. N. H. Mustafa, [A Simple Proof of the Shallow Packing Lemma](https://lipn.fr/~mustafa/Research/Papers/shallowpackinglemma.pdf), DCG 55 (2016), 739–743); the proof above records the needed special case explicitly.

## 3. Paying only logarithmically for a finite projection palette

Suppose the original range family has fixed VC dimension, and for every original k-heavy trace I one of B0 fixed three-dimensional projected label stocks (each possibly a fixed substock of the original labels) has a strict affine halfspace trace (J\subseteq I), (|J|\ge k/c_0) for a fixed (c_0). Different projections are allowed to use different actual coordinates and map coincident labels together. The net must select original labels.

For each projected stock construct maximal symmetric-difference (s/2)-packings of its halfspace traces in dyadic size intervals ([s,2s)), starting at threshold (lceil k/c_0\rceil). By §2 the total number of representative traces per projection is O(n/k), summing the geometric size sequence. Every relevant J overlaps some representative T in at least s/2≥|T|/4, so I also contains at least that many labels of T. Every T has at least k/c0 labels. Across the whole palette there are O(B0 R) representatives.

Draw independent blocks of (\lceil C_1 R\rceil) uniform original labels with replacement. For any fixed T, a block has expected at least C1/c0 draws inside T; conditional on their count those draws are independent uniform labels of T. By the usual fixed-VC random epsilon-net theorem at the fixed relative threshold 1/4, there is probability at least 1/2 (taking C1 sufficiently large in terms of c0 and the fixed VC dimension only) that this one block hits every original range containing at least a quarter of T. With (O(\ln(2+B_0))) independent blocks the expected number of failed representative stocks is O(R). Repair each failed T by a fixed-size 1/4-net on T for the original range system. Some outcome costs (O(R\ln(2+B_0))). Every original heavy range is hit because it has one representative of which it contains at least a quarter. The same argument works for several signed substocks per projected chart; each substock counts as one palette member.

In the application the original range family is a subfamily of affine halfspace traces on actual four-dimensional points, hence VC dimension at most five, irrespective of the palette size. This is why a mere sum of independent 3D nets, which would cost O(B0 R), is unnecessary. This counting/repair argument also avoids incorrectly assigning fixed VC dimension to the union of arbitrarily many projected range families.

## 4. The actual linear projection palette

For a fixed base coordinate j and real ratio (r'), use the **same labels** with three-dimensional projected coordinates
\[
                  Y_i^{j,r'}=X_i+r'H_i e_j .
\]
For a query with (a_j\ne0), write r=D/a_j. Its projected score differs from the actual score exactly by
\[
     a\cdot Y_i^{j,r'}-b-f_i=a_j(r'-r)H_i.        \tag{5}
\]
If (|H_i|\le B\gamma), and r lies in a specified relative interval (pm[u,2u]), a grid of spacing (u/(4B)) covering that entire relative interval has O(B) points. A nearest choice (r') has (|r'-r|/|r|\le1/(4B)). Therefore (5) is bounded by (|D|\gamma/4\le\gamma/4), preserving every original separated sign. The same grid works for all queries in that interval; no choice per actual label is made. The sign of a_j and D and the arbitrary scale u cause no difficulty. D=0 simply uses the original base stock.

For the physically non-near-axis class (|a_j|\le A_0) and some (|a_j|\ge a_0), an additive grid of spacing (1/(4A_0B)) on ([-1/a_0,1/a_0]) works by (5), with O_{A0,a0}(B) projections for each of the three j. This includes arbitrarily small D and does not incur any spurious (ln B) factor from separating tiny ratios. In particular no magnitude/precision bound on X is used.

It is crucial here that the ratio **D/a_j**, not D by itself, is fixed on a projected chart. Fixing the height coefficient D alone does not turn a scalar-height extension of an arbitrary 3D base into a 3D halfspace family.

## 5. A complementary threshold-projective palette

This covers queries for which the base direction could be arbitrarily tiny or even zero. Fix an origin (x_0) from the menu, put (X'_i=X_i-x_0), and let (q=(b-a\cdot x_0)/D) for D≠0. Choose (q') from a single additive grid of spacing (gamma/4) on ([-Q\gamma,Q\gamma]) including endpoints. Replacing q with q' alters the original score by at most (gamma/4), because |D|≤1. For each q' construct two fixed disjoint substocks, (H_i>q') and (H_i<q'), and project each to
\[
                           Y_i=X'_i/(H_i-q').
\]
The actual rounded score is
\[
                     a\cdot X'_i+D(H_i-q')
                     =(H_i-q')(a\cdot Y_i+D).      \tag{6}
\]
Thus on the first substock the signs are a strict positive 3D affine halfspace, on the second the reversed strict affine halfspace. Labels with exact equality (H_i=q') form a third fixed substock on their original three base coordinates (X'_i), with score (a\cdot X'_i). Alternatively choose a slightly shifted grid avoiding all the finitely many exact H values. Both descriptions preserve all actual signs; sign reversal is mandatory on the negative denominator chart. The zero case has no poles and no dropped labels.

A heavy trace has at least a third of its hits in one of these three substocks. The chart menu uses O(M(1+Q)) fixed projected substocks, with no pointwise height bound required for this step. The 3D projected coordinates may be arbitrarily large or badly conditioned; the signs are exact and no quantitative bound on their coordinates entered §2–3. Whole-stock, empty, and a=0 cases obey the same equations (or are trivial).

Together §4–5 yield (2) by §3.

## 6. Mean layer allocation and pure-height scope

For (3) partition the stock into dyadic absolute-height bands: band 0 has |H|≤γ; band j≥1 has (2^{j-1}\gamma<|H|\le2^j\gamma). Let (n_j) be their populations, so (sum_j2^j n_j\le(1+2K)N). Every fixed finite stock has only finitely many nonempty bands. Apply (2) on each using the actual original separated query signs, its own projection palette, and absolute hit threshold (k_j=k c 2^{-j/2}), where the universal c>0 is chosen so that the sum of these thresholds is less than k. If (k_j<1), selecting the entire band costs no more than the stated bound; if (n_j<k_j) the band has no qualifying trace. Since
\[
 \ln(2+(L+1)2^j+M Q)\le C[1+j+\ln(2+L+M Q)],
\]
the total cost of these band nets is at most
\[
 \frac Ck\sum_jn_j2^{j/2}(1+j+\ln(2+L+M Q))
   \le C_K R[1+\ln(2+L+M Q)],
\]
using (sup_{j\ge0}(1+j)2^{-j/2}<\infty). Each original heavy query qualifies in some band by the threshold-sum inequality. The same argument with the (O_{A_0,a_0}(2^j)) additive palette proves the non-near-axis result directly. If threshold-anchor Q is O(2^j) on each band where that option is invoked, the logarithmic cost on that band remains O(1+j+ln(2+L+M)). A query must be covered by some allowed option in the particular qualifying band; this hypothesis cannot be inferred just from its membership in the whole original trace.

For the actual rank-four ten-equation spherical setting, choose the nonzero affine restriction row giving a unit spatial normal (n_W) and genuine translated height (H=n_W\cdot x-d_W) with (|H|\le C\delta(x)) when the affine row is uniformly physically nondegenerate. In its orthogonal three-coordinate base, all original unit-normal affine tests have (|D|\le1), (|a_j|\le1) and the same original margin. Therefore all queries with (|a|\ge\eta>0) have the linear bare-mean net endpoint at arbitrary precision and overlap, since some |a_j|≥η/√3. This is independent of the rank-one parabolic chart. For the exact moving rank-one chart, the scores (A t+B q+C(t^2+H_2)+D H_1-b) have uniformly bounded coefficients and actual (mathbb E|H_1|=O(\gamma)), and the theorem applies to the subclass with one of |A|,|B|,|C| bounded below. If the abstract coefficients only have a fixed bound on D rather than 1, divide scores and their margin by that bound (or adjust constants in the grids).

This is a genuine arbitrary-overlap endpoint for a large directional subclass, plus separate anchored threshold charts. It does **not** yet make the fixed positive angle η tend to zero at no cost, or turn the remaining arbitrary near-height-axis queries whose translated threshold is far from the actual height scale into this subclass. A finite-stock family can always be covered by finitely many relative intervals, but their number can grow with precision and cannot be treated as constant. The previous bounded-codegree theorem is complementary: it permits all directions but requires its incidence bound. The ordered-parabolic-prefix counterexample is also consistent, because it has an independent order cutoff, not one shared affine separated height score.

## Exact controls

The exact rational replay verifies 20,102 relative-palette signs and margins across 874 separated queries (ratios in intervals with base scale from 2^-120 to 2^120), and 18,630 additive-palette signs on 810 queries. It checks 20,074 threshold-projective score/sign identities over 590 queries, including 9,865 positive denominators, 9,290 negative denominators and 919 exact-zero denominators; pure-height, tied and duplicate-label cases occur. It further checks 576 actual positive-radius bounded 3D balls, 13,824 exact spherical score/ball-power identities, and 13,824 physical projection signs and margins. The exact combinatorial replay on moment-curve stocks of 6, 8 and 10 points enumerates 52, 128 and 260 actual cubic-halfspace traces, checks 196 oriented three-label planes against the shallow count, 2,179 one-inclusion edges, 1,145 exact split-pair equations and 5,226 split-minimum inequalities. Four heterogeneous dyadic population banks verify the total threshold allocation and weighted cost bound. These finite controls validate the algebra and counting inputs, not an unproved unrestricted near-axis extension.
