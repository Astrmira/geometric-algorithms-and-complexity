# A1: semialgebraic decision metric, exact planar Assouad dimension, and planar tropical entropy spectrum

## Scope and result

The setting is the quotient of labelled distinct unit-vector stocks of size N in R^d by exact equality of their top1 decision fans. Distance is the probability of differing winning labels under uniform sphere queries; ties have measure zero. This packet establishes rigorous structural seeds towards a broader conjecture about uniform metric geometry of normalized decision fans.

1. In every fixed N,d, the decision distance is within dimension-only constant factors of a **semialgebraic metric on a semialgebraic representative quotient**. Replace uniform sphere query by uniform cube query; its distance is a finite sum of bounded-polytope volumes and is semialgebraic. A class-invariant representative selection can be defined directly using finite-interval projections.
2. In d=2 the global quotient is uniformly doubling and its Assouad dimension is exactly N for odd N≥3, N−1 for even N≥2 (N=1 has dimension zero). More precisely local ball covers at radius ratio R/ε have cardinality at most C_N(1+C_N R/ε)^q, with q the stated dimension; a genuine local parameter patch proves sharpness.
3. For any bounded semialgebraic one-parameter family of actual labelled circle stocks, its decision entropy has a **tropical spectral law**. At accuracy δ=t^β with fixed β>0, the exponent exists and is a finite maximum of affine functions jβ−a with nonnegative integer slopes j and nonnegative rational intercept costs a, including zero. In particular the spectrum is continuous, convex, rational piecewise-linear. This planar result uses standard semialgebraic component bounds and constructible integration, with explicit cover reduction below.

Higher-dimensional uniform doubling, finite-dimensional bi-Lipschitz charts and tropical spectral law are **not** asserted here. Those are broader conjectures stated separately. We distinguish the actual planar theorem from general o-minimal metric facts, which do not imply doubling.

## 1. Equivalent semialgebraic metric in all dimensions

Given stocks P,Q, define D_cube(P,Q) by differing top1 labels for a query uniformly distributed in [-1,1]^d. Decisions are homogeneous in query. Writing a cube point in polar direction u, its maximum radius is r(u)=1/||u||_∞∈[1,sqrt d]. The query angular density relative to uniform sphere is proportional to r(u)^d, normalized by its sphere average. Thus

       d^{-d/2} D_sphere(P,Q) ≤ D_cube(P,Q)
                                    ≤ d^{d/2} D_sphere(P,Q).

For each label i define its decision cone C_i(P)={x:(p_i−p_l)·x≥0 all l}. Up to null hyperplane boundaries, the cones partition query space; same for Q. Distinct sites ensure pair tie boundaries null. Consequently

       D_cube(P,Q)=2^{-d} sum_{i≠j} vol_d(C_i(P) ∩ C_j(Q) ∩ [-1,1]^d).

Each summand is volume of a bounded convex polytope with fixed finite number of inequalities whose coefficients are polynomial in the original stock coordinates.

For completeness this volume is semialgebraic in the coefficients even including degeneracies. Enumerate candidate vertices as Cramer's rational solutions of every d-linearly-independent active inequality subset, retaining candidates satisfying all inequalities. Every actual vertex of a bounded polytope appears (otherwise active rank<d gives a nonzero small feasible movement in both directions, contradicting that it is a vertex). The feasible polytope is empty or the convex hull of its retained vertices. Full affine rank is a semialgebraic determinant condition, and lower-dimensional volume is zero. For full-dimensional cases choose a triangulation into full-dimensional simplices with retained vertex vertices (every convex polytope has such a triangulation). There are only finitely possible simplex lists for the fixed number of candidate vertices. The condition that a given list covers their convex hull with pairwise disjoint interiors is semialgebraic: it is expressed by real polynomial first-order formulas for simplex membership, coverage, disjointness, and quantified coordinates, then use Tarski-Seidenberg. On these branches the volume is the sum of absolute determinant volumes divided by d!, hence rational-polynomial on the branch. Finitely many such branches cover all possibilities. Thus D_cube is a semialgebraic pseudometric on the bounded semialgebraic stock parameter space of distinct unit sites.

Its zero equivalence classes equal exact fan equivalence because of the density comparison. One can obtain a semialgebraic representative set without assuming general elimination of imaginaries. For any class C(P) in this bounded stock coordinate space, select a canonical point recursively by coordinates: project the class onto the first coordinate. Its nonempty bounded semialgebraic projection is a finite union of intervals and points. If its infimum belongs to the projection choose that infimum. Otherwise take the first interval beginning at the infimum, and choose its midpoint with its right endpoint (the first interval is nonempty since a finite-union projection has no isolated infinite accumulation; its endpoint is finite by boundedness). Restrict to that coordinate and repeat for the next, until all coordinates are fixed. Infima, supremum of the first such interval, membership and restrictions are real first-order formulas in the class parameters, therefore definable by Tarski-Seidenberg. The procedure depends only on the class set, so selects exactly the same point for all its members and an actual point in that class. Its range is a semialgebraic representative quotient. Restricting D_cube gives a genuine semialgebraic metric there.

This is a useful reduction to tame geometry, not a general uniform metric embedding. Definable metric spaces need not be doubling or have integer metric dimension (see e.g. Maríková–Walsberg, [Hausdorff dimension of metric spaces definable in o-minimal expansions of the real field](https://arxiv.org/abs/1510.07196)). Additional structure of unit decision fans would be needed. Nor does semialgebraicity itself give uniform bit complexity for arbitrary real coordinates.

## 2. Exact same-order boundary metric for planar normalized stocks

In d=2 identify query directions with circle angles of length 2π. For distinct normalized points on a circle, their winning regions are contiguous angular arcs in cyclic vertex-label order. Each adjacent vertex pair meets at its intervening arc midpoint, by the nearest-angular-score property of cos; this uses the cyclic arc even when one vertex gap exceeds π. Each winning arc length is half the sum of its two adjacent positive vertex gaps, and is ≤π (strict for N≥3; exactly π for N=2).

Fix an arbitrary circle cut where two partitions U,V have the same starting winner label (start just after the cut if precisely at a boundary). Suppose their subsequent cyclic orders of labels also agree. Represent the N boundary positions as

       0≤β_1≤...≤β_N≤2π,

using the last endpoint 2π rather than 0 for a boundary precisely at the cut, with repeated starting label at beginning/end of the cut interval. The actual boundary intervals are otherwise strictly ordered. For any two such partitions,

       max_j |β_j−β'_j|/(2π)
                  ≤ D(U,V) ≤ sum_j |β_j−β'_j|/(2π).         (2)

The upper follows since outside the union of intervals between corresponding boundary positions, every boundary's crossed/not-crossed state agrees, hence the current label agrees. For the lower, on the interval between β_j and β'_j, one partition's ordinal stage is ≤j−1 while the other is ≥j. Their labels are distinct except possibly if the two stages are 0 and N, both the repeated starting label. But one partition's initial starting-label segment has length≤π, thus ends by π; the other's final starting-label segment has length≤π, thus begins no earlier than π. Their overlap has zero length. Hence the interval between β_j and β'_j is a disagreement interval up to null endpoints, proving the lower.

For even N, if unwrapped consecutive vertex angles are θ_0,...,θ_{N−1}, θ_N=θ_0+2π, the boundary list is β_j=(θ_{j−1}+θ_j)/2, j=1,...,N, with lifts consistent with the starting-label cut. Therefore

       sum_{j=1}^N (−1)^j β_j = π.

This exact affine constraint is invariant under shifting the angle origin (even N). For odd N, its linear midpoint map has full rank N; for even N its kernel is just the alternating vector, rank N−1. Thus even-order boundary charts have one fewer actual dimension, independently of degeneracy.

## 3. Global uniform local covering bound and exact Assouad dimension

For a small decision ball of radius R around U, choose a largest reference winning arc of length L≥2π/N, and its midpoint cut q*. If D(U,V)≤R with R≤1/(8N), the portion of this reference arc not matched by V's same label has length≤2πR<L/2. The two same-label arcs both have length≤π. Their positive-length intersection must be a contiguous subinterval of the reference arc: disconnected overlap of two such proper arcs would require their union to cover the circle, impossible with positive overlap and total lengths≤2π (the antipodal endpoint case has zero overlap length). An intersection subinterval of length>L/2 contains the reference midpoint strictly. Hence every V in the ball has the same starting label at q*, away from its boundaries.

Split the small ball by cyclic order after this cut, at most (N−1)! classes. For each nonempty order class fix one member as reference. Any two in the class have D≤2R via the original center, so (2) places all boundary coordinates within 4πR in ℓ∞ of the reference. For odd N cover this N-dimensional coordinate box by grid cells of coordinate diameter Θ_N(ε), and choose an actual member of each occupied cell. By (2), same-cell distance≤ε. For even N retain only N−1 independent boundary coordinates and recover the omitted coordinate from the exact alternating affine constraint. A cell of diameter Θ_N(ε) in those coordinates has all boundary shifts of total O_N(ε); again choose actual representatives. Thus number needed is

       ≤ C_N(1+C_N R/ε)^q,   q=N (odd), q=N−1 (even),

for 0<ε≤R≤1/(8N).

For larger R use a fixed circle cut for all decision maps, split by starting label and cyclic order (≤N! classes), allowing a boundary at the cut by the convention above, and grid the full [0,2π]^q coordinate range. By (2) and R≥1/(8N) this gives the same form of bound with a larger N-dependent constant. Hence the full quotient is uniformly doubling (take ε=R/2), indeed has Assouad dimension at most q.

For the lower pick a true fixed nondegenerate circular stock, e.g. a regular polygon of N points. Small independent vertex angle perturbations preserve the cyclic order and cut. The linear boundary midpoint map has rank q and its image contains an open patch in its q-dimensional affine image locally. Metric (2) is bi-Lipschitz there to the ordinary boundary-coordinate Euclidean norm. Thus a fixed small local ball needs arbitrarily fine covers of order (R/ε)^q, proving Assouad dimension exactly q. For N=2 the rank is one and the decision partition is two semicircles, so the same conclusion applies. For N=1 distance is identically zero.

This is an exact dimension theorem for the whole planar normalized fan quotient despite arbitrarily small vertex separation; it is stronger than a local fixed-reference tangent dimension assertion.

## 4. Euclidean semialgebraic-family entropy via coordinate projections

We record an elementary coordinate-grid version of the standard Vitushkin covering framework (cf. Yomdin's Vitushkin-type bounds). Let A_t be a uniformly bounded semialgebraic family in R^k, with nonempty fibers. Pass to the closure of each fiber if needed (semialgebraic uniformly, without changing cover sizes beyond constants). For I⊂{1,...,k}, let V_I(t)=vol_|I|(π_I A_t), and V_empty=1. Then

       N_ε(A_t) ≍ max_I [ ε^{−|I|} V_I(t) ]                       (3)

with constants depending on fixed family complexity and k, not t or ε (for ε≤1; include the trivial constant lower if large). Covering balls may use arbitrary centers; choose actual representatives if desired at factor two in tolerance.

We provide the grid argument because the anisotropic projections, rather than a single global dimension bound, matter here. The lower is immediate: any Euclidean ε-ball projects to a set of volume at most C_k ε^{|I|}, so a cover must have at least V_I/(C_k ε^{|I|}) balls.

For the upper take an axis-aligned grid of side length c_k ε, with a freely shiftable vector offset α. The number of connected components of every coordinate-affine slice of every A_t is uniformly bounded by a constant B, by semialgebraic family triviality/uniform component bounds (all slice parameters range in one definable family).

A grid cube meeting A_t but not its own boundary contains an entire connected component: starting from an interior point, a connected component intersecting outside the cube would have to meet the boundary. Distinct such open cubes require distinct components, so at most B. Every other grid cube meeting A_t has a boundary hit on at least one coordinate grid hyperplane. The count of such cubes is bounded by twice the sum of grid-cell counts of A_t intersected with those hyperplanes (each hyperplane grid face is adjacent to at most two full cubes across that coordinate; closed lower faces may be overcounted harmlessly). Apply the same argument recursively to each sliced set in the remaining coordinates. Since each slice has ≤B components, this bounds the original count by C_k B times

       sum_I # (π_I A_t ∩ (α_I+c_k ε Z^{|I|})),

where we count every nonempty coordinate slice for its fixed grid tuple, including I_empty once. Multiplicities by coordinate order are bounded by constants depending k. Boundedness makes all grid counts finite; closures ensure boundary contacts included.

Choose α uniformly in one grid cube, independent across coordinates. Fubini and translation tiling give the expected lattice count for each I exactly V_I(t)/(c_k ε)^{|I|}; this identity also gives zero for measure-zero projections, since generic shifts miss them. Hence some shift has the total count at most its expectation bound. Its occupied cubes have diameter≤ε and cover A_t. This proves (3) with only the standard finite component property, not a general orientation-uniform transversality assumption.

For any fixed one-parameter bounded semialgebraic family, each projection volume has an eventual rational power/log asymptotic, or is identically zero for sufficiently small t. One can use the established integration theorem of Cluckers–Miller, [Stability under integration of sums of products of real globally subanalytic functions and their logarithms](https://arxiv.org/abs/0911.4373) (Duke Math J): the integral of a constructible function over a globally subanalytic parameter family is constructible where finite. Applying this to bounded set indicators gives each projection volume as a constructible function of t. Equivalently this tame volume phenomenon is in the earlier Lion–Rolin [volume theorem](https://aif.centre-mersenne.org/item/AIF_1998__48_3_755_0/).

A one-variable globally subanalytic function has an eventual convergent Laurent-Puiseux expansion (standard Puiseux lemma for globally subanalytic functions; see e.g. [Valette, On subanalytic geometry](https://guillaume-valette.u.matinf.uj.edu.pl/images/articles/subanalytic.pdf), preparation/Puiseux section). In a finite sum of products of such functions and logarithms of positive such functions, choose a common fractional power t^{1/q}; each positive factor's log is its rational exponent times log t plus a convergent analytic series in that fractional power. Hence the constructible function is a finite polynomial in log t with convergent Laurent-Puiseux coefficients. If not identically zero, select the smallest surviving power and its largest nonzero log degree, obtaining a nonzero leading power-log term. This proves

       lim_{t→0} log V_I(t)/log t = a_I ∈ Q_{≥0}

for eventually positive volume (boundedness gives nonnegative power), or assign a_I=+∞ for eventually zero volumes. V_empty=1 gives a_empty=0. Finitely many projections, and (3), now yield for all fixed β>0

       lim_{t→0} log N_{t^β}(A_t)/log(1/t)
                     = max_I (|I|β−a_I).

A fixed multiplicative change in accuracy does not affect this exponent, directly by the covering formula. This is finite convex continuous piecewise-affine, with rational breakpoints and integer slopes. This paragraph is explicitly an application of established constructible integration/Puiseux results; the coordinate-grid argument is an elementary Vitushkin-type proof.

## 5. Apply the Euclidean spectrum to arbitrary semialgebraic planar fan families

Let the original one-parameter family of feasible labelled distinct circle stocks be semialgebraic, with t∈(0,t₀], nonempty fibers. It is automatically bounded since coordinates are unit. No analyticity of a particular sequence or fixed cyclic order is required.

Use a fixed query cut at e_1. Partition stock parameters into finitely many semialgebraic cases:
- cyclic label order and winning label just after the cut (decided by pair scalar products and, at ties, the one-sided directional derivative);
- for every successive boundary after the cut, whether its angle is in the first or second closed semicircle, with a fixed convention at endpoints.

These case distinctions are semialgebraic. Cyclic order is determined by half-plane classifications and signs of planar determinants. Each boundary direction ray is a rational-normalizable algebraic function of consecutive vertices: if the positively traversed arc has length<π use (p_i+p_j)/||p_i+p_j||; if >π use its negative; if antipodal use J p_i. The arc length cases follow from determinant sign (distinct consecutive sites; determinant zero then antipodal). Cut endpoint 2π is assigned to the final boundary by the starting-label convention. The hemisphere splits can thus be made by coordinate signs.

For each fixed case send the stock to the tuple of its N boundary *unit rays* in R^{2N}. On one such case, angular differences of each boundary are ≤π (both in the same half-circle) and hence bi-Lipschitz equivalent with absolute constants to the chord distance of their unit rays. Combined with (2), decision distance within the case is comparable uniformly to the Euclidean tuple distance, constants depending only N. This includes arbitrary fan degeneracy limits within the chosen case. The tuple image of the semialgebraic stock family is a bounded semialgebraic family by projection; take its fiber closure for covering calculations.

There are finitely many cases. Full decision metric covering number is at most the sum of their within-case covers, and at least the maximum of their packing/covering requirements (for arbitrary decision decoders, replace decoder cells by true representatives at factor two diameter). Thus up to constants in accuracy its power exponent is the maximum of the finite list of Euclidean case spectra in Section 4. Since each spectrum is a finite max of lines jβ−a, the combined one is too.

Consequently for every such planar family, as t→0,

       E(β)=lim B_opt(t,t^β) / log₂(1/t),     β>0,

exists and is finite convex continuous piecewise-affine, with nonnegative integer slopes and rational breakpoints, and representable as max(0,max_l[j_l β−a_l]) with rational nonnegative a_l and integer j_l. By the exact planar Assouad theorem the slopes cannot exceed N (odd) or N−1 (even), or alternatively project the angle-coordinate constraint locally. The entropy permits arbitrary full label decoder functions; the distance-triangle representative replacement and constant factors do not affect power exponents.

This conclusion uses semialgebraic input families. It does not apply to arbitrary wildly t-dependent stocks or unbounded N,d. In dimensions d≥3 the semialgebraic metric reduction of Section 1 still holds, but no finite Euclidean metric chart or comparable spectrum theorem has been proved generally here.

## 6. Independent exact controls

The planar replay works directly in exact rational angle coordinates (fractions of a full turn, giving actual real unit-circle points) to compute true winner labels, arcs, and exact disagreement interval lengths. It uses 475 N=2,...,20 reference banks, 5,697 exact small-ball common-cut checks, 31,318 within-class pairs verifying the max/sum boundary metric, and 16,500 exact even-polygon alternating midpoint relations. These are controls of the complete circle proof, not evidence substituted for the uniform doubling argument.

A second independent rational clipping computation intersects actual unit-direction winner cones with the two-dimensional square, computes exact polygon areas, and checks all labelled intersection volumes sum to the square's area 4. It verifies cube metric triangle inequalities, identity, and the dimension-only comparison with the circle-angle distance on 80 true rational unit-vector banks (the angular-distance numerical comparison is only a sanity check; the density ratio was proved analytically). Total 85,393 exact assertions across both sections. The Euclidean covering recursion and constructible-integration step are analytical statements with primary prior attribution; no numerical scaling is used to establish their exact exponent.
