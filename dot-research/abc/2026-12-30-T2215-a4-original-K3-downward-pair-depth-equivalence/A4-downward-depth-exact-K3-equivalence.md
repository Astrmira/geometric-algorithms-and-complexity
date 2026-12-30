# A4 — exact reduction of the original three-choice Euclidean gap to weighted downward pair depth

## 1. Original quantities and result

For a finite nonempty set S of distinct nonzero Euclidean sites in R^3 with source zero, every site is simultaneously a candidate neighbor and a target. Candidate u serves target t iff ||u−t||<||t||, equivalently 2 u dot t>||u||². Let K be minimum number of selected candidates serving ALL targets, and W the optimum of the unit-cost fractional cover LP (one nonnegative weight per candidate, total weight on covering candidates >=1 for each target). Define

G_3 = sup {3/W : S as above with K=3}.

This is the original fixed-K=3 Euclidean A4 gap question, not the general all-K gap or a disconnected candidate/target halfspace model.

Fix an upward vertical direction in R^3. For any finite probability support P with positive weights summing to one, at least two distinct support points, define d_down(p,q) as the minimum probability mass of a CLOSED downward halfspace containing both p and q. A downward halfspace has the form z<=a x+b y+d in some fixed orthogonal coordinate frame with that vertical axis (positive vertical normal). Allowing vertical limiting halfspaces makes no difference for finite P: strictify the included trace by a tiny threshold shift and then tilt the normal by a sufficiently small positive vertical component, preserving every membership. Let

D_down(P,mu)=max over distinct p,q of d_down(p,q),
delta_down=inf over all finite weighted P in R^3 of D_down(P,mu).

These are exactly the original downward-depth quantifiers of the A4 open equivalence in docs/frontiers.md / notes/132_research_frontiers.md. Repeated label locations can be merged by adding probabilities; including repeated pairs p,p does not change the maximum on support size>=2. On singleton support its natural value is one, immaterial to this infimum. The minimization is over weighted finite configurations in unrestricted R^3, not merely planar paraboloid lifts or convex-position support, and the vertical direction is fixed for all caps of a given instance.

**Theorem. The original open equality holds:**

G_3 = 3 (1−delta_down).

No numerical value of delta_down is asserted. This is an exact equivalence between the two remaining extremal quantities. In particular the difficult shallow-pair-depth geometry can now be studied independently without an additional mixed-candidate or shared-stock realization gap.

There is a stronger local statement proving the needed hard direction: for EVERY such finite weighted P, and EVERY real b<1/4 for which each distinct pair lies in a closed downward cap of mass <=b, one can construct a genuine shared-site Euclidean stock S with K EXACTLY 3 and W<=1/(1−b). The proof needs no special algebraic paraboloid shape, tangency orientation, prescribed triple, or preexisting bipolar probes. All these obstructions are handled generically below.

## 2. Upper direction: physical low-W optimum forces downward caps

Invert each actual site to v=u/||u||². Then an inverted candidate p covers an inverted target v exactly when

2 p dot v > ||v||².

Let V be all inverted sites, with optimal fractional weights normalized by W to a probability mu on their positive-weight support.

We need the origin-separation part of the small-value theorem from the main monograph (paper/geometric-transversals/chapters/17-depth.tex, G21, small-value theorem). Specifically, W<3/2 implies 0 is outside conv(V). For completeness the proof is recalled here because the strict boundary matters.

Each target halfspace has normalized mass >=1/W>2/3. Thus any at most three target halfspaces intersect in a positive-weight candidate site. It follows that the convex hull of any at most three inverted sites excludes zero: their common candidate y has strictly positive inner product with each normal, impossible for a convex combination equal to zero.

Suppose 0 in conv(V). Maximize R=sum_i lambda_i||u_i||² over probability distributions on V with barycenter zero. The optimum exists; choose one with support at most four by finite linear-programming extremality (or eliminate an affine dependence on a maximal support without decreasing the objective). The previous triple exclusion forces exactly four affinely independent u_i with lambda_i>0 and sum lambda_i u_i=0. They span R^3. For each i choose y_i in V covering every u_j for j!=i; by the strict tests choose common r>1 with 2 y_i dot u_j>r||u_j||² when j!=i. Define the affine coordinate map

b_j(z)=lambda_j(r||u_j||²−2u_j dot z).

Its coordinates sum to rR, and at y_i all b_j for j!=i are negative. The convex hull of b(y_i) contains every simplex vertex rR e_i: for any linear functional with coefficients c_j, choose k maximizing c_k. Then c dot b(y_k)=rR c_k+sum_{j!=k}(c_j−c_k)b_j(y_k)>=rR c_k, the maximum over the simplex. Separation proves containment. Choose z_i in conv{y_j} with b(z_i)=rR e_i. Put beta_i=lambda_i||u_i||²/R, which sum to one. Their weighted b(z_i) sum equals b(0), so since the u_i span we get sum beta_i z_i=0.

By Cauchy's inequality 2||u_i||||z_i|| <= (||u_i||²/R)||z_i||²+R,

beta_i||z_i||² >= −2lambda_i u_i dot z_i−lambda_i R
 = r(R−lambda_i||u_i||²)−lambda_i R.

Summing over the four i gives at least (3r−1)R>R. Replacing each z_i by its convex combination of actual y_j preserves zero barycenter and by convexity cannot decrease squared moment. This contradicts maximality of R. Thus 0 notin conv(V).

Strictly separate 0 from the finite convex hull: choose a unit upward direction e with e dot v>0 for every v in V. Rotate this direction to the vertical axis; the infimum delta_down allows arbitrary support in that frame. If K=3, every pair of distinct positive-weight support sites is missed jointly by some target's open cover halfspace. Its closed complement

{p : 2 p dot v <= ||v||²}

is a downward cap because v has positive vertical component. Its mu-mass is at most 1−1/W by fractional feasibility. (The positive-weight support cannot be a singleton, or that site alone would cover every target.) Hence delta_down<=D_down(mu)<=1−1/W, yielding 3/W<=3(1−delta_down).

For W>=3/2, including equality, directly 3/W<=2; no origin-separation assertion is made at the boundary. We have delta_down<=3/14<1/4 from the main monograph's already proved family of K=3, W=28m/(22m−1) (17-depth.tex G22–G23; notes/47_egsw28_all_m_certificate.md): each of those W is <3/2, so the preceding lower-depth inference gives delta_down<=lim_m (6m+1)/(28m)=3/14. Equivalently its planar disk cap stock, paraboloid-lifted, gives the same explicit bound. Therefore 2<3(1−delta_down), and the upper bound for G_3 holds on both W regimes.

## 3. Strictifying an arbitrary weighted shallow-cap family

Suppose each distinct pair of a finite support P with measure mu lies in some downward closed halfspace of mass <=b<1/4. Choose one such cap per unordered pair. There are finitely many. A trace containing a point on its boundary can be made strict by increasing its intercept slightly, less than the min positive gap to outside points. Every included site then satisfies z<a x+b_y y+d strictly, every excluded site satisfies > strictly, with identical trace and mass. If a vertical limiting support was allowed, make this strict shift first then add sufficiently small positive vertical component to its normal and divide to graph form; the finite strict incidence is unchanged. There is always an outside site because cap mass <1.

Fix any horizontal x direction. For EVERY chosen pair cap, make two strict variants differing by a sufficiently small positive and negative perturbation of its x-slope coefficient a (leave the other coefficients/intercept unchanged). Strict margins on the finite support guarantee that both variants have exactly the original trace and hence the same cap mass <=b. We retain these variants (duplicates can be removed). This requires no preexisting choice of a probing axis or tangent geometry.

For a site p, let A_p be the finite set of x-slopes of retained caps that contain it. Define the open interval I_p=(min A_p,max A_p). It is nonempty, because p belongs to a pair cap and both slope variants. For any p!=q, their chosen cap gave two different x-slopes belonging to both A_p,A_q. Thus I_p and I_q intersect in an open nonempty interval. Finite open intervals satisfy the pairwise-intersection Helly property: max_p min A_p < min_p max A_p. (Choose the intervals attaining these two extrema; their open overlap makes the inequality strict.) Choose t in this common open interval, avoiding the finite list of all retained cap slopes.

Perform the affine SHEAR z'=z−t x on every support point, carrying each cap to

z' <= (a−t)x+b_y y+d.

This preserved every strict trace and all probability mass, and all caps are still downward. Every new horizontal slope a'=a−t is nonzero, and for EVERY support site p there is a retained cap containing p with a'>0 and another with a'<0. This is the needed bipolar probe property, obtained for an arbitrary finite pair-cap family. It is important that the slope intervals are the convex hull intervals of finite slope values, not an assumption that the sets of feasible cap slopes themselves are convex. The shear changes the coordinate frame for construction but does not require P to be a paraboloid or even convex-position stock.

We now call the sheared points again P and slopes a. All subsequent calculations use this sheared strict cap system.

## 4. The supporting triple is automatic from a centerpoint

We need three candidate labels not simultaneously contained in any shallow cap. This holds for the sheared weighted support with no additional assumption.

A weighted finite probability support in R³ has a point c0 in its convex hull such that every closed halfspace containing c0 has mass >=1/4. Elementary proof: consider the convex hulls of all subsets of mass >3/4. Any four such subsets intersect on a support point, since the union of their complements has mass <1. By Helly in R³ their convex hulls have a common point c0 (one of the subsets is the entire support). If a closed halfspace containing c0 had mass <1/4, its open complement would contain a subset of mass >3/4, whose convex hull lies strictly in that open complement (finite support), contradiction.

If conv(P) is full-dimensional, start at c0 and move upwards along the vertical ray until the last point y still in conv(P). It exists by compactness and is on the boundary: the ray may have zero travel if c0 is already on a top boundary, may initially run along a boundary face, and may have positive travel; in every case the endpoint is a boundary point with same horizontal coordinates and vertical no lower than c0. Take a supporting plane at y. As y lies in the convex hull of support, only support sites on that plane are needed in its convex representation (the supporting inequality is tight at y), and the plane is at most two-dimensional. By Carathéodory in the plane, y is a convex combination of at most three support sites.

If conv(P) has affine dimension <=2, simply take y=c0; Carathéodory within its affine hull already gives at most three sites and no upward motion is needed. Thus this also covers vertical, horizontal and lower-dimensional support, including a ray immediately leaving the affine hull.

Every downward halfspace containing y also contains c0: at unchanged horizontal coordinates, lowering z preserves membership. It therefore has mass >=1/4. Any downward cap containing all sites of the chosen convex combination contains y by convexity, so no retained cap (mass <=b<1/4) can contain them all. The chosen combination must actually use three distinct support sites here: if it used one or two, any pair-cap containing those one/two (augment a singleton by another site) would contradict the mass bound. At minimum it may be viewed as a triple of distinct support sites. Denote them by p_1,p_2,p_3. Their complements hit every retained cap.

This argument gives the triple AFTER the shear, preserving the relevant directed downward orientation. No special previously known triple is assumed.

## 5. Physical realization in exactly three dimensions, all sites shared

Write a sheared support point as p=(x,y,z) and each retained strict cap as C: z<=a_C x+b_C y+d_C, with all a_C!=0 and both sign probes for every p. We realize two kinds of actual non-source sites, all of which will be BOTH candidates and targets.

Choose L>=1 sufficiently large that L min_C |a_C| > 8(1+max_C |b_C|). Then choose delta>0 sufficiently small that, on all support and cap coefficients, |delta x/L|, |delta y|, |delta z| and |delta d_C| are <=1/32. Define

u_tilde(p)=(1+delta z, delta x/L, delta y),
u(p)=u_tilde(p)/||u_tilde(p)||²,
t(C)=(1,−L a_C,−b_C) / [2(1+delta d_C)].

All denominators are positive; no site is zero. These are actual Euclidean points in R³, not independent rows/columns. The four kinds of covering relationships are as follows.

1. EVERY u(p) covers EVERY u(q), including self. This is equivalent to 2 u_tilde(p) dot u_tilde(q)>||u_tilde(q)||². With the given smallness bounds the left side is at least 2[(31/32)²−2/32²], and the right side at most (33/32)²+2/32²; the former is strictly larger.

2. u(p) covers t(C) if and only if p lies OUTSIDE C:
   2 u_tilde(p) dot t(C)−1
      = delta (z−a_C x−b_C y−d_C)/(1+delta d_C).
   This sign is exact and nonzero since all cap traces are strict, and inversion of u(p) gives the stated coverage equivalence.

3. NO t(C) covers ANY u(p). Each ||u(p)||<=32/31, while ||t(C)|| >= L|a_C|/[2(1+delta d_C)] > 8/(2·33/32)> 2·32/31. Cauchy gives 2 t(C) dot u(p)<||t(C)||², so the strict cover test fails.

4. Opposite-sign targets t(C),t(C') do NOT cover one another in either direction. Their dot product has sign of
   1+L² a_C a_{C'}+b_C b_{C'}.
   For opposite signs the L inequality makes this strictly negative. Their same-sign target-target comparisons are unrestricted and need not be designed; self cover of course always holds.

Distinct p give distinct u(p) by injectivity of affine map and inversion. Equal cap parameters can be deduplicated; distinct retained cap parameters give distinct t(C), since its first coordinate determines d_C and the coordinate ratios determine a_C,b_C. U and T sites cannot coincide since their norms are separated. Deduplication does not remove any necessary cap trace or sign probe.

We now prove K EXACTLY 3 in the shared stock. Two u sites miss a cap containing their two support points (chosen pair variants). Two t sites miss all U targets by relationship 3. A mixed pair u(p),t(C) misses the target t(C') for a retained cap C' containing p whose horizontal sign is opposite that of C; relationship 2 excludes u(p), relationship 4 excludes t(C). Thus every distinct two-candidate selection fails. No singleton can cover all either (it could then be augmented by another distinct candidate). Conversely the chosen three u(p_i) from Section 4 cover all U by 1 and every T by 2, since no cap contains all three p_i. Thus K=3. We have accounted for the targets themselves appearing as candidate neighbors and for all candidates themselves appearing as targets; no extra artificial candidate suppression is assumed.

Assign fractional weights mu(p)/(1−b) to all U, zero to all T. The mass outside each cap is >=1−b, so every T has covered LP weight >=1. Every U receives the entire weight 1/(1−b)>=1. This is an admissible shared-stock fractional cover with W<=1/(1−b). It follows that 3/W>=3(1−b), as needed.

All steps are valid for arbitrary real finite points and positive weights. Moreover for rational realization, strictify all traces first; arbitrary small rational perturbations of support coordinates and plane coefficients preserve all strict finite incidences and all traces, hence the shallow-cap mass bound and all-pair property. Apply interval and centerpoint arguments to the perturbed support (weights may be unchanged). Choose rational shear in its nonempty common interval, rational L,delta satisfying the strict inequalities. The resulting sites are rational; homogeneous common scaling makes them integer if desired. All essential geometric comparisons have strict slack, so further generic small perturbations may avoid equal pair distances/coplanarity etc if that extra model is desired; arbitrary same-sign T relations are immaterial. One may also approximate weights rationally if the chosen shallow b has spare mass margin.

## 6. Completing the extremal equality

Section 2 proved G_3<=3(1−delta_down), including the W=3/2 boundary, and derived delta_down<=3/14<1/4 from established results.

For any eta>0 sufficiently small, the definition of the infimum gives a finite weighted support with maximum downward pair depth less than b=delta_down+eta<1/4. Choose each pair cap of mass <=b (finiteness of traces makes the minimum attained, or simply use the strict gap). Apply Sections 3–5 to obtain a genuine physical Euclidean same-stock instance with K=3 and W<=1/(1−b), hence G_3>=3(1−delta_down−eta). Let eta decrease to zero. This proves equality. It does not assume the infimum or supremum is attained, does not change the dimension, and does not establish a numerical optimum of delta_down. Thus the specific open equivalence in the A4 original frontier is resolved, while the actual general Euclidean gap value and other K remain open.

## 7. Independent exact physical control from deliberately non-bipolar data

The replay uses the explicitly available 28 integer planar coordinates and tangent directions from the existing repository's exp09b_3d_egsw28_shatter.py / verify_egsw28_all_m.py (credit EGSW plane configuration and repository's tangent certificate). It independently reconstructs strict small disks for noncritical pairs via rational bisector events and tangent disks for the 54 critical pairs; the rational clustered construction gives pair-covering downward disk traces on paraboloid lifts. It uses only pair disks, NOT the preexisting opposite-axis probe disks or preselected covering triple.

Then it makes a horizontal affine change of basis, shears so ALL supplied cap x-slopes are strictly positive, and in one bank uses nonuniform rational weights and adds an actual strict INTERIOR clone to a full-dimensional support. The clone is a point on the segment from a support p0 to the barycenter of a tetrahedron of four affinely independent supports, sufficiently close to p0 to have the identical strict cap trace on every input cap, with p0's weight split between the two. This tests nonconvex weighted support (not just a paraboloid lift). The replay independently strict-checks every cap trace, enumerates every pair coverage, synthesizes two slope variants, finds the common open interval and shear witness, certifies both opposite-sign cap probes for every support atom, and finds a covering triple directly from the resulting cap masks (rather than using the old triple). It then realizes ALL shared sites and computes **all** ordered candidate-target comparisons by exact homogeneous-integer cross multiplication, including true target-as-candidate relations. Every distinct pair of actual sites is directly verified not to cover everything by union of their actual cover bitsets, the triple is directly verified to cover ALL actual sites, and every fractional constraint is verified from the weighted cap mass upper bound.

Uniform bank m=2: 56 support atoms, 349 distinct strict input pair-cap traces, 698 variants, 754 actual shared sites, cap mass b=13/56 and ratio >=129/56. Nonuniform interior-clone bank m=3: 85 support atoms, 403 input traces, 806 variants, 891 actual shared sites, b=9517/41996 and ratio >=97437/41996. All initially supplied slopes are positive in both banks, so the old bipolar probe-axis hypothesis is not available initially. Across both banks: 65,016 base disk incidence checks, 5,110 pair-input checks, 10,361 exact U→U comparisons, 107,598 exact U→T and 107,598 T→U comparisons, 1,136,840 T→T comparisons including 567,260 opposite-sign checks, and 680,376 actual unordered two-site failure checks. Both actual triples and every LP row pass. Two separate simple exact barycentric controls include a full-dimensional tetrahedron centerpoint moving upward to a supporting triangular face, and an affine dimension-two triangle with zero upward travel. These finite banks validate the physical transfer and degenerate endpoint logic; the universal pair-cap family argument and Helly proof above are what establish equality for arbitrary weighted downward support.

Files: A4-downward-depth-exact-K3-equivalence-replay.js, -data-1.json, -data-2.json (the two exact bank metadata objects) and -data-boundary.json (two center/boundary controls). Recombine under {banks:[bank1,bank2],boundary:boundaryArray} to match deterministic Node JSON. The replay generates EVERY rational physical coordinate exactly from embedded base data; to avoid >2 MB of repetitive rational coordinates, metadata stores counts, complete cap masks, both probe index lists, weights, selected exact sample coordinates and deterministic FNV-1a-64 digest of the FULL regenerated coordinate list. The digest is only a convenient reproducibility check, not a cryptographic claim or substitute for the all-pair exact tests in the script. The proof is independent of those finite input constructions.
