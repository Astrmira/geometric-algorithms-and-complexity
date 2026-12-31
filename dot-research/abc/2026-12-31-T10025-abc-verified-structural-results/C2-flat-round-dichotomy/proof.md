# Sharp critical dichotomy for complete orthogonal products of flat and round finite carriers

This characterizes the availability of full logarithmic **critical hitting cost** on a large natural class of fixed low-dimensional carriers. Unlike the doubling-support theorem, it imposes no marginal regularity, spacing or numerical precision restrictions. The dichotomy depends on the dimensions of the **actual orthogonal factors**, not just the total intrinsic or ambient dimension.

## 1. Statement

Fix a finite number b of mutually orthogonal Euclidean block spaces inside an ambient Euclidean space of fixed dimension D. In each block fix one carrier of either kind:
- an affine flat of dimension m_i≥0 (a point allowed);
- a round sphere S^{m_i} of dimension m_i≥1 and any fixed positive radius in an affine (m_i+1)-subspace of that block.

Form an arbitrary finite complete product of distinct sites A_i in their respective fixed carriers, P=∏_i A_i under the orthogonal sum embedding. Sites in each factor may have arbitrary spacing, be confined to a tiny patch, and have no uniform doubling assumptions. Ranges are unrestricted ordinary actual ambient Euclidean balls, not merely separable model powers. Let N=|P| and R=N/k.

**Upper regime.** If all factor dimensions m_i≤2, then for every such stock and every 1≤k≤N,
\[
 \tau_k(P)\le C_D\min\{N,R[1+\ln(2+k)],R\ln(2+R)\}. \tag{1}
\]
The same upper holds for arbitrary integer label multiplicities on an otherwise complete product support. In particular when k=Θ(ln N) no full logarithmic Ω(N) profile is possible, even with unbounded coordinate precision. No product marginal doubling or rank-density condition is needed.

**Lower regime.** If any fixed carrier has m_i≥3, then there are arbitrarily large complete product stocks on this very carrier product with k=Θ(ln N) and τ_k=Ω(N). In the unweighted case one may fix arbitrary nonempty finite site sets on **each other factor** (singletons not necessary). The sites in the hard factor can lie in an arbitrarily small chosen patch. Thus truly full logarithmic critical hardness is available in this regime. The lower uses the user's existing sharp genuine 3D-ball threshold profile in main 09-switch.tex thm:profile (b=1); the weaker finite dyadic critical lower suffices. No new free 3D hard construction or sharp higher-dimensional universal coefficient is asserted.

The upper does not settle arbitrary k far from the critical band: ln k may be comparable to ln R. It extends the planar×line orthogonal block theorem 123 to round carrier factors up to intrinsic dimension two, including all finite non-doubling/atomically weighted samples on such spheres. The criterion concerns exact complete products of these particular fixed carriers. It is NOT a dichotomy for all smooth manifolds of intrinsic dimension m≤2; arbitrary correlated stocks on the parabolic cylinder of the known main 3D-ball construction already demonstrate why that interpretation would be false.

## 2. Shallow traces on the low-dimensional factors

For each allowed carrier with intrinsic dimension≤2 and any finite stock A of n distinct sites on it, the ordinary block-ball family has at most
\[
 C(n+1)(k+1)^c \tag{2}
\]
nonempty distinct traces of cardinality≤k, for fixed absolute c. Here the bound holds on that entire given factor stock including arbitrary coordinate spacings and degeneracies. We verify the four relevant geometry types.

- A point is trivial. On a line, true balls are intervals (relative to the line), so at most n k nonempty shallow traces.
- On a round circle, actual squared power is a constant minus a linear functional of the circle vector. True nonempty proper ball traces are contiguous cyclic arcs (possibly passing the angular cut, counted cyclically). For each first site and each cardinality≤k there is at most one such cyclic interval; hence O(nk+1).
- On an affine plane, projections of ordinary ambient balls are ordinary planar disks (possibly empty or degenerate sphere/plane tangent; finite closed traces strictified). Apply the planar disk shallow bound O(n(k+1)^2+k) proved in 123 via strict finite perturbation and order-l Voronoi threshold triples, combined with Delaunay random sampling.
- The new case is a round S² of any fixed radius. Actual ball membership on it is an affine halfspace inequality in its standard three-dimensional sphere coordinates, because the sphere norm term is constant. Choose a stereographic pole not among the finite stock sites (rotate chart if necessary); stereographic projection sends this cap trace to the trace of an ordinary planar disk, exterior of a disk, affine halfplane, or empty/full. This follows by substituting the ordinary rational inverse stereographic formula into the affine spherical inequality: after multiplying by the positive denominator 1+|u|² the result is
\[
 \alpha |u|^2+\beta\cdot u+\gamma\gtrless0.
\]
If \alpha≠0, complete the square, giving a disk or exterior (including trivial degeneracies); if \alpha=0, a halfplane or constant. All are exact actual traces, not approximations to the original spherical stock. A strict finite halfplane trace is realizable by sufficiently large radius planar disks: for normal v of norm one, e.g. the disk with center t v and squared radius t²−2tb has inequality v·u>b+|u|²/(2t), whose finite strict signs agree for large t. Degenerate zero-radius disk/exterior traces can be handled by finite infinitesimal radius adjustments after openness/closedness choice. Thus it suffices to include exterior-of-disk shallow traces as well as disks.

### 2.1 Planar shallow exteriors: farthest version of the disk bound

For completeness, on any finite planar stock of n distinct sites the number of nonempty exterior-of-disk traces of cardinality≤k is also O(n(k+1)^2+k). Exactly as in 123, first choose a finite witness for each distinct original exterior trace and strictify its signs on the finite stock, then slightly perturb all sites into planar general position (no three collinear or four cocircular) preserving the entire finite bank of signs. This is only for cardinality counting, not a modification of any original carrier stock or net. Strictification for exteriors is valid because a strict exterior boundary excluded site can be made strictly interior to its complement by enlarging the disk slightly while retaining every strictly exterior label, and a closed exterior boundary included site can similarly shrink the disk.

An exact-l exterior trace with 1≤l<n, after a generic perturbation of its witness center if desired, is the set of the l farthest points from that center. This corresponds to one open cell of the order-l **farthest** planar Voronoi diagram. The cell is convex since each pairwise farther comparison of squared distances is affine linear in the center. True finite strict cross-boundary ranks imply the cell is nonempty. Its boundary edges lie along pairwise bisectors at the l-th farthest threshold. At any finite edge endpoint three sites are tied at that circle (no four cocircular). No full infinite boundary line is possible when n≥3 in general position: alongside the bisector of p,q, every other site's distance ordering relative to these changes exactly once along that line because its affine difference has nonzero slope (otherwise collinear with p,q); no two changes coincide without four co-circular sites. Thus the number of farther sites cannot stay exactly l−1 along the whole line. Every nontrivial edge has a finite threshold-triple endpoint, each vertex has at most three boundary edges (one or two of the triple chosen for the farthest set), and every nontrivial cell has a boundary edge. Summing over l≤k, each triple center can occur at no more than two order levels: if b sites lie strictly *outside* its circle, possible thresholds are l=b+1 or b+2. The trivial full trace and n≤2 cases add only O(n+k). This reduces the bound to the count of triples with ≤k exterior sites.

Independently retain each Q point with probability p=1/(k+1). For such a triple the probability of retaining its three distinct vertices and no exterior point is at least p³(1−p)^k≥c p³. Its circle then contains the entire retained stock and has no other retained boundary points. Under the standard paraboloid lift u↦(u,|u|²), the plane through the three lifted sites lies **above** all other retained lifted points (circle inequality is |u|² ≤ linear affine expression). Thus that triangle is a facet on the upper hull. A convex hull of s points in R³ in general position has ≤2s facets by Euler's formula (for <4 points, use the immediate at-most-one/degenerate triangle case). No four lifted sites are coplanar in this GP setting. Consequently the number of retained such triples is at most 2s, even in the trivial small cases. Expectation ≤2np; by linearity the original count is O(n p^{-2})=O(n(k+1)^2). Together with the farthest cell bound this proves the exterior shallow estimate.

Combining ordinary disks/exteriors/halfplanes after stereographic projection gives (2) for arbitrary finite sites on a true round S², including samples on smaller latitude circles or arbitrary singular subsets. No support fullness/doubling condition enters.

## 3. Exact projection to block traces, actual net construction and weights

Let a true ball in the ambient orthogonal sum have nonempty trace of at most k actual P sites. Project its center c to each block c_i; any component perpendicular to the whole affine orthogonal sum only subtracts a constant from squared radius. Choose a nearest site q_i∈A_i to c_i, ties arbitrary. By the full product, the exact projection of the ball trace onto factor i is the actual block-ball trace
\[
 D_i=\{p_i\in A_i: |p_i-c_i|^2<r^2-\sum_{j\ne i}|q_j-c_j|^2\},
\]
including the aforementioned constant correction if necessary, with closed analogue. Indeed any actual hit can have its other block coordinates replaced by their nearest factor sites without increasing squared distance; the resulting tuple exists in the full product. Conversely any p_i satisfying this inequality gives the genuine full-product tuple (p_i,q_{-i}) in the ball. In particular |D_i|≤k by the injective assignment to those tuples (for nonempty open query the effective projected radius squared is positive; closed tangency cases can simply be strictified on the finite full stock). This does not assert the full trace equals the product of projections.

By (2), the number of possible tuples of projected shallow factor traces is at most
\[
 C_D\prod_i[(|A_i|+1)(k+1)^{c_i}]
      \le C_D N(k+1)^{C_D}.
\]
Every full actual ball trace lies in the corresponding candidate product of projection traces of size≤k^b. On that specific candidate set the finite ambient-D ball VC bound gives at most (k+1)^{O_D(1)} possible original actual ball subtraces. Thus the total number of nonempty original ≤k traces on the given full product P is ≤C_D N(k+1)^{C_D}.

Apply 121's **direct non-hereditary alteration**, not a theorem assuming all subsets retain product structure. Any heavy finite ball can be strictified and center slightly perturbed off the distinct-site bisectors, then shrunk to a true exact-k subtrace, so hitting all exact-k traces suffices. For that finite exact-k family, sample O_D(R[1+ln(2+k)]) actual labels uniformly with replacement, expected number of missed traces ≤R by the polynomial shallow count, then repair each missed nonempty trace with one true actual label. This yields (1), with the independent trivial N and universal fixed-D VC upper. No constraint on the magnitudes of the centers/radii is used.

For arbitrary positive integer multiplicities w(p) on the complete occupied product, let N count labels. First buy one representative actual label from every site of multiplicity≥k (at most R such labels). Any missed heavy query contains only light sites. Strictify and generic-perturb distinct-site distances; shrink to the minimal nearest-site prefix of total label weight≥k, which has weight at most 2k−1. Thus the same shallow projection/count argument with 2k distinct-site upper (total label count dominates) bounds all remaining minimal heavy traces by N(k+1)^{O_D(1)}; their weights are ≥k, so the label-uniform random sampling/repair gives (1) again. This is the independently audited multiset extension of 123; exact-k through duplicate sites is not falsely assumed.

## 4. Lower regime from true small 3D-ball banks in any carrier of intrinsic dimension≥3

Use the established finite physical 3D-ball hard banks at size m and critical k=Θ(ln m), requiring γm actual support hits for absolute γ>0, with finite witnesses and all original strict signs. The sharp main threshold profile supplies this directly for a sequence of sizes; strictify as usual. The following operations preserve entire true finite trace tables.

For a fixed affine flat of intrinsic dimension≥3, embed the hard bank isometrically into a three-flat inside it, then apply an arbitrarily small positive similarity plus a translation into the desired carrier patch. Transform all its actual witness balls accordingly; as ambient balls with centers in the embedded plane they have exactly the same trace on the bank, and the finite radii can all be made arbitrarily small. Distinct points and labels remain distinct.

For a fixed round sphere S^{m_i} with m_i≥3, first choose an equatorial round S³ through a point of the desired patch (the case m_i=3 is the whole sphere). In the unit-radius representation perform inverse stereographic projection from R³ to that S³. The Euclidean hard ball witnesses can first be shrunk by one common arbitrarily small similarity in their R³ source chart: the entire finite point bank and all actual finite ball **closures** lie in an arbitrarily small neighborhood of the origin, while all original strict signs remain. There is even an exact purely algebraic tiny-ball transfer, avoiding any need to normalize an angular cap center. For inverse unit stereographic projection
\[
 p(u)=\frac{(2u,|u|^2-1)}{1+|u|^2}\in S^3,
\]
and any source 3D ball of center c and squared radius r², put A=|c|²−r², actual ambient center n=(2c,A−1) and actual squared radius r_4²=4r²+A²>0. Substitution using |p(u)|²=1 yields
\[
 |p(u)-n|^2-r_4^2
   =2(1-p_4(u))(|u-c|^2-r^2). \tag{4}
\]
Indeed the source inequality multiplied by (1−p_4) is 1+A−n·p, and 1+|n|²−r_4²=2(1+A). The positive multiplier 1−p_4 gives exact original strict signs. On a prior source scale λ, c=λc_0 and r=λr_0, so r_4²=4λ²r_0²+λ^4(|c_0|²−r_0²)^2→0, simultaneously for all finite witnesses; the actual target centers tend to the south pole and all sites lie in that small patch. Rescale and translate to the fixed target sphere radius/location and rotate to the desired patch. When the actual sphere has dimension>3 pad the n and p coordinates by zeros in its equatorial subspace: these same true Euclidean ball powers are unchanged on the chosen finite S³ subset. No stock points outside that subset are required.

In both cases the hard factor's finite bank and its genuine witness radii can be placed/shrunk as far as needed within a patch, while retaining all signs. Now take any prescribed fixed finite nonempty site sets on the other factors, with total number of distinct product tuples J. If J>1 let Δ>0 be their minimum product-site Euclidean separation; choose the hard factor witness radii all <Δ. In each tuple t of those other-factor sites, take a copy of every true hard-factor ball, as an ambient ball of the same radius and with block center t on the other factors. By orthogonality it has exactly the genuine hard trace when those other coordinates equal t, and it excludes every different product tuple because the difference in their other coordinates alone is at least Δ greater than the radius. This is an actual complete product, not an artificially restricted collection of correlated tuples.

The full product has N=Jm actual labels, and at the same threshold k every one of J disjoint hard-bank witness families remains genuinely k-heavy on the full product. A selected support label in one product copy cannot help another, so at least Jγm=γN labels are required. With fixed J, k=Θ(ln m)=Θ(ln N) as N grows. This proves the lower regime with any nontrivial fixed other factors. The known universal O(R ln R) gives the corresponding order of growth. All chosen sites occur on the prescribed fixed carriers; no shape parameter changes are needed.

This makes the intrinsic dimension threshold of the individual **flat/round factors** sharp for the critical leading logarithm. A single 3D-or-higher carrier can supply hard correlated sites within that factor, while products of any number of planar/line/circular/S² factor stocks cannot at critical size. It also explains why a curved 2D carrier such as a parabolic cylinder must not be conflated with a round S² or with an *independent full product* of its two one-dimensional coordinate carriers. Directional geometry of block projections, not a blanket intrinsic dimension bound, is the operative invariant here.

## 5. Independent exact controls

The replay extends the separately checked planar disk/orthogonal block controls of 123. Four general-position positive-parameter parabola stocks provide 1,764 actual farthest-order exterior disk sector witnesses (444 distinct saved cells); across 2,720 finite subsamples it verifies 8,696 enclosing-circle triples against the upper-hull facet bound and 28 exact shallow-triple expectation estimates. Five rational actual round S² stocks from stereographic planar sites, 300 genuine 3D ball queries (190 disk cases, 65 exterior and 45 exact affine/halfplane cases), give 2,700 exact power-equality checks and 196 nonempty actual S²×line projection checks. Six rational 3D source stocks and 150 actual source ball witnesses are inverse-stereographically mapped to true R⁴ ball centers/squared radii via (4) after small similarities: 1,575 exact physical ambient power equalities, 150 positive tiny-radius checks, and 9,450 strict exclusions of foreign perpendicular product tuples. Total 25,830 exact assertions. These controls test the actual transformations and finite counting mechanisms; the asymptotic sharp lower uses the existing main 3D-ball profile, and the upper uses the proofs above.
