# Sharp linear coefficient 7/11 on four concurrent rays and exact H_ray4(22,3)=14

Use H_ray4(N,3) for the largest minimum strong hitting size over N distinct true Euclidean 3D sites on at most four rays sharing a common origin (which may itself be a site). Together with the previously proved exact-integer 180-profile interval-selection certificate, the following new physical extremal stock closes the entire linear-leading-constant question in this restricted subfamily:
\[
\boxed{H_{\rm ray4}(22,3)=14,\qquad
H_{\rm ray4}(N,3)=\tfrac7{11}N+O(1).}
\]
More precisely, \(14\lfloor N/22\rfloor\le H_{\rm ray4}(N,3)\le N-\lceil4N/11\rceil\); for every positive multiple of 22 the two bounds coincide exactly. This is not the unrestricted C5 asymptotic or the unrestricted H(16,3) question.

## 1. Upper bound

The independent preceding result abc-c5-ray-maxplus-sharp-order proves that every N-point stock on <=4 concurrent rays has a safe omission of size >=ceil(4N/11). It follows by a geometric interval condition and a literal finite-state potential certificate, with every transition verified in exact integer arithmetic. In particular a 22-point stock has omitted size at least 8 and hence hitting size <=14. The present work supplies matching actual Euclidean lower stock, not merely a worst abstract breakpoint order.

## 2. The actual integer stock

Take tetrahedron direction vectors
\[
v_0=(1,1,1),\quad v_1=(1,-1,-1),\quad
v_2=(-1,1,-1),\quad v_3=(-1,-1,1).
\]
Their squared norms are 3, sum zero, and pairwise dot products -1. On them take sites t v_i for the following positive integers, labeled by ray then ascending radius (zero-based):
- v_0: 1134574851, 1451438306, 1910723565, 3334837658, 3565256497, 5069204997;
- v_1: 1107392331, 1126250529, 1474563480, 2260581317, 2827730651, 5520525196;
- v_2: 1024208378, 1062157270, 1413194861, 2137645522, 6534749407;
- v_3: 1185307222, 2104643302, 2901039149, 5398218545, 5740291540.

The 22 sites are all distinct; the common origin is not a selectable site. They are physical integer coordinates, not weighted or symbolic points. The many collinearities are intentional and the proof does not use general position.

## 3. Exact ball-trace criterion, including b<=0

For a center c and radius R, put a_i=(c dot v_i)/3 and beta=(||c||²−R²)/3. Monic power at t v_i divided by 3 is
\[
t^2-2a_i t+\beta.
\]
Assume strict traces without loss of finite closed traces by slight enlargement. For beta>0 a selected nonempty block of ray sites j..l, indexed in increasing t, is compatible with strict exclusion of all other sites on that ray exactly when
\[
t_{j-1}t_l<\beta<t_j t_{l+1},
\]
where t_0=0, t_{m+1}=infty. Indeed selected thresholds t/2+beta/(2t) must all be less than every unselected threshold. Comparing the extreme selected endpoints against the nearest excluded points on each side gives the displayed two constraints; all further comparisons follow from ordered t and threshold difference (t'−t)(1−beta/(t t'))/2. A nonconsecutive block is impossible by ball convexity along a ray.

A triple uses at most three of the four rays. Whenever all its occupied block intervals have common beta>0, a rational beta strictly inside the intersection can be chosen. Choose each occupied a_i rational strictly above all selected thresholds and below all unselected thresholds (or above the maximum if all ray sites are selected). They are positive. Set a common negative a_i for the unoccupied rays so sum_i a_i=0. These values automatically exclude all unoccupied sites, whose thresholds are positive. The actual rational Euclidean center
\[
c=\tfrac34\sum_i a_i v_i
\]
satisfies c dot v_i=3a_i by the tetrahedron dot products and zero sum. Set R²=||c||²−3 beta, positive because at least one physical point has negative monic power. This produces a genuine strict ball for the selected triple.

If any actual ball realizes a triple with beta<=0, its occupied ray blocks must all be prefixes (the ball includes the origin in space). The same prefixes have a common beta>0 small enough, because their lower endpoints are all zero and their upper endpoints are positive or infinity. Since the origin is not a selectable site, the above construction realizes the exact same triple. Hence the product-interval rule is a complete exact catalogue for every triple, even in this degenerate physical stock.

## 4. Independent exact verification and zero safe nine-sets

The included standalone replay uses BigInt integer comparisons on all C(22,3)=1,540 triples. Exactly 570 are impossible for their nonconsecutive ray blocks, and 790 because their common positive-beta interval is empty. All remaining 180 are explicitly realized by rational Euclidean centers and squared radii, with all 3,960 physical squared-distance-minus-radius signs verified strictly. The literal witnesses are split into three files of 60 entries each.

An independent algorithm enumerates the 51 open cells between distinct within-ray pair-product breakpoints and, in each, sorts all ray threshold values by rational arithmetic. For each of the 1,020 allocations of three selected labels among rays it forms the prefixes of the strict threshold orders. This yields exactly the same 180 trace masks. At a tied endpoint any strict possibility survives a slight beta perturbation, so open cells suffice. This second catalogue does not use the contiguous block interval test.

Exhaustively test every C(22,8)=319,770 eight-set and C(22,9)=497,420 nine-set against the exact 180 triples. Exactly 559 eight-sets are safe and zero nine-sets are safe; the smallest nine-set coverage is one true triple. Literal safe eight-mask list, full coverage histograms, and exact trace masks are in results.json. Thus the maximum safe omission is exactly eight, giving hitting size 14. Hitting exact triples is equivalent to hitting all ball traces with size >=3: any larger finite trace can be made strict, then its center perturbed slightly without changing separation until all finite site distances are distinct; shrinking its radius then isolates exactly three of its members. The eight/nine certification is therefore for the original strong-net threshold, not a different exact-order-only objective.

The selected stock was discovered by finite logarithmic radius-order perturbation, but no approximate logarithm or numerical fitting enters these integer declarations or the exact proof.

## 5. Exact leading coefficient by genuine separated copies

Every one of the 180 rational witness balls was constructed with beta>0, hence has strictly positive distance from the origin. Let delta>0 be the least such positive ball distance and M<infty their greatest maximum radial norm. Let rho_min,rho_max be the extreme norms of sites in the displayed stock. Take an integer L strictly exceeding max(M/rho_min,rho_max/delta,1), and place arbitrarily many scaled copies, each on the same four rays, multiplying all coordinates of copy j by L^j. Its scaled witness spheres are genuine Euclidean balls lying in the annulus [delta L^j,M L^j]. All earlier copy sites lie strictly inward of this annulus and all later sites strictly outward. Hence every local triple trace remains an exact global triple.

A safe omission thus keeps at most eight labels from every 22-point copy. With q copies saving at most 8q, the hitting size is at least 14q; the upper from Section 1 gives exactly 14q. For arbitrary N add N−22 floor(N/22) extra sites at distinct much larger radii on a ray, preserving every local triple. This proves the displayed lower 14 floor(N/22) and exact leading term 7/11, with the additive rounding gap bounded independently of N. The result holds in ordinary unweighted physical Euclidean geometry; no abstract interval-order realizability or arbitrary weighted-model assumption is used for its lower bound.
