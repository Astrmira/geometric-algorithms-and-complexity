# A4 — one-sided rigidity of actual near-max LP limits, and a classification for K=2,3

The earlier fixed-K critical-gap rigidity theorem used arbitrary weak r-cofacial compact supports. Actual same-site single-source cover caps have additional structure: they all contain a common point in inverted coordinates. We exploit this to obtain a strictly stronger necessary limit condition, an explicit excluded family despite its sharp one-dimensional carrier, and a converse in the original dimension for integer optimum K=2 or K=3 under a hyperplane-null condition. We distinguish normalized **asymptotically optimal feasible weights** from a prescribed optimizer's support.

## 1. The one-sided cofacial property

Let μ be a compactly supported probability measure on R^d whose support S affinely spans R^d, and K=conv S. Say it is one-sided r-cofacial if there is a single nonzero vector h such that, for any nonempty subset of at most r points of S, some proper supporting hyperplane of K contains those points and has a nonzero outer normal n with n·h≥0. Thus all selected support normals can lie in one closed hemisphere, though a tuple may have multiple witnesses and the chosen normal may be orthogonal to h. A strict version requires n·h>0 for each tuple.

Suppose a sequence of true finite Euclidean or hyperbolic same-site single-source stocks has integer optimum r+1 and feasible fractional cover costs W_i→1. Form each normalized inverse-support probability μ_i from those feasible weights (including the case of optimal weights). After arbitrary invertible affine normalizations, suppose μ_i converges weakly to compact μ with full ambient affine span. Then μ is one-sided r-cofacial. The same holds if each μ_i is first restricted to a subset of mass bounded below by a common positive constant and renormalized, even when the restriction is subsequently affinely transformed. Hyperplane-nullity is **not** needed for this necessity. If the images of the inverted sources' common origin under the chosen normalizations have a bounded subsequence, the limit has the strict one-sided property.

Conversely, for r=1 or r=2, every compact hyperplane-null full-affine-span one-sided r-cofacial probability μ in R^d is such a weak limit of transformed inverse-support probabilities of genuine same-site stocks with K=r+1 and feasible W_i→1 in that very dimension. This converse applies to Euclidean and, by common small scaling, hyperbolic geometry. The feasible weights are asymptotically optimal because the actual optimum lies between one and W_i. We do not claim that the constructed feasible measures can always be chosen as exact optimal LP measures. The converse for r≥3 in the same dimension is left as a natural conjecture in the separate note.

## 2. Necessity from the common cap reference point

Place each source at the origin (for hyperbolic by isometry). For nonzero actual candidate u invert to v=u/||u||². Actual missed-row sets are the closed affine halfspaces

    2v·t≤1                        (Euclidean),
    2v·t≤1+||t||²                  (Poincaré hyperbolic).

Every such halfspace contains the origin strictly, and, for any set of at most r candidate labels, some missed row contains the whole set because the integer optimum is r+1. If cost is W_i, that cap has normalized fractional mass at most β_i=1−1/W_i→0. Restricting to mass at least a>0 enlarges the bound at most to β_i/a. Under an invertible affine normalization the cap remains a closed halfspace and still contains the common reference point o_i, the image of the original inverse-space origin. No cap orientation needs to be chosen independently.

First choose one subsequence of the o_i, independent of all tuples. Either o_i→o∈R^d along a bounded subsequence, or ||o_i||→∞ and o_i/||o_i||→h with ||h||=1. The normalized support measures still converge to the given μ.

For any prescribed support points x₁,...,x_q of μ, q≤r, choose convergent approximating positive-support labels in μ_i as in the preceding weak-cap-limit lemma. Choose their missed halfspace, orient it in exterior form

    H_i={x:n_i·x≥b_i},        ||n_i||=1,

containing all the chosen labels, with μ_i-mass tending to zero and n_i·o_i≥b_i. The offsets remain bounded: they are bounded above because the halfspace contains the chosen bounded labels, and cannot tend arbitrarily far negative because weak convergence is tight (then the halfspace would contain most mass in a fixed ball). Pass to a further subsequence n_i→n and b_i→b. The open interior of the limit halfspace has μ-mass zero by the Portmanteau argument on open subsets compactly inside that halfspace. Consequently all support points lie in n·x≤b, each chosen x_j satisfies n·x_j=b, and b is the support function h_K(n). This is the same genuine supporting hyperplane argument, now retaining the common reference point constraint.

In the bounded-reference case n·o≥b. Choose a fixed p₀ in the interior of the full-dimensional K and put h=o−p₀. Then for every chosen witness normal

    n·h = n·o−n·p₀ ≥ h_K(n)−n·p₀ >0.

The vector h is nonzero (otherwise the inequality is impossible). It is shared by all tuples. In the unbounded-reference case divide n_i·o_i≥b_i by ||o_i|| and pass to the limit, obtaining n·h≥0. Again h is fixed from the first subsequence. The later witness subsequences may depend on the chosen tuple without changing h. This proves the one-sided necessity and the strict refinement in the bounded case.

A further consequence in that strict case is that projection of S along h onto h^⊥ is injective: if two support points lie on the same line parallel to h, the lower one cannot have a supporting outer normal with positive h-dot. Thus S is contained in the upper graph of its convex hull in direction h; this follows even though μ may charge hyperplanes. No analogous strict assertion is made in the unbounded-reference case.

## 3. A sharp excluded family: the closed trigonometric moment curve

For every r≥1, consider the compact curve

    p(t)=(cos t,sin t, cos2t,sin2t,...,cos rt,sin rt)
           (0≤t<2π)

with uniform time probability in R^(2r). Its support spans affine dimension 2r by Fourier independence, and each nonzero affine hyperplane functional restricts to a nonzero real trigonometric polynomial of degree at most r, with finitely many zeros. The measure is therefore hyperplane-null. It is strictly r-neighborly: for any distinct angles θ₁,...,θ_r, the nonnegative polynomial

    P_θ(t)=∏_{j=1}^r (1−cos(t−θ_j))

has degree r, vanishes exactly at those angles, and gives a supporting affine equation on the curve. The curve has the one-dimensional carrier that attains the abstract critical-dimensional rigidity bound. Yet this measure is **not** one-sided r-cofacial.

To prove the latter, for any r distinct angles the supporting outward normal is unique up to a positive scalar. Indeed if n is any such normal, q(t)=h_K(n)−n·p(t) is a nonnegative nonzero trigonometric polynomial of degree ≤r with each of the r specified zeros of multiplicity at least two. Express z^r q(t) as an algebraic polynomial in z=e^(it) of degree ≤2r. It has r distinct roots each of multiplicity at least two, hence is determined up to scalar by these roots and multiplicities. The explicit P_θ has the same properties, so q is its positive scalar multiple. It is not identically zero because the curve has full affine span; positivity of the scalar follows away from the finite roots.

Choose r distinct angles sufficiently near zero so every harmonic 1,...,r of P_θ is nonzero. This is possible by continuity: with all θ_j equal zero, (1−cos t)^r has all harmonic coefficients nonzero, since as a Laurent polynomial it is (−1)^r(z−1)^(2r)/(2^r z^r), with nonzero binomial coefficients. Rotate this fixed root set by an arbitrary common angle α. The witness nonconstant coefficients, hence its unnormalized outward normal n_α (negative of those coefficients), are obtained by independently rotating each harmonic's two-coordinate block at its frequency. We choose consistent positive scaling from the explicit P polynomials. The vector orbit is continuous, its integral over a full rotation is zero, and its span is all R^(2r): any fixed vector orthogonal to every orbit element has a real trigonometric polynomial in α identically zero, so Fourier independence and nonzero block coefficients force each of its components zero.

If a common h≠0 gave n_α·h≥0 for all α, the integral-zero continuous function n_α·h would vanish identically. The full orbit span would imply h=0, contradiction. Since these supporting normals are unique up to positive scaling, there are no alternative normals that could repair the one-sided condition.

Thus the familiar closed strictly neighborly moment curve, despite its hyperplane-null full span and critical sharp carrier dimension, cannot occur as a normalized compact weak limit of actual single-source fixed-K near-max LP fractional measures. This excludes the measure even after arbitrary invertible affine normalization or positive-mass restricted sequences as in §1. The comparison is with the ordinary open/interval moment curve limits that the previous physical product-stock construction did realize. It is a geometric obstruction from a common missed-cap reference point, not from any deficiency of the closed curve's abstract neighborliness. The closed trigonometric moment curve and its ordinary neighborliness are classical (e.g. Vassiliev's r-neighborly submanifold paper, https://arxiv.org/abs/1407.7240); their exclusion for this actual navigation LP limit is the new conclusion.

## 4. Discretizing any one-sided hyperplane-null probability

Suppose compact μ is hyperplane-null and one-sided r-cofacial, with shared vector h. We can reduce to rational finite cap traces with arbitrarily small mass for all small subsets, independently of the LP realization.

First its uniform slab modulus tends to zero:

    ω(ε)=sup_H μ({x:dist(x,H)≤ε}) →0  as ε→0,

where H ranges over affine hyperplanes. If false, pick ε_i→0 with slab mass bounded below and hyperplanes written with unit normals. Their offsets can be restricted to a compact interval because the support is compact and the slabs meet it. A converging subsequence of normals and offsets gives a limiting hyperplane H. The slabs eventually lie, on the bounded support, in any fixed small neighborhood of H. Positive lower mass then forces μ(H)>0 by continuity from above, contradiction.

Partition S into finitely many measurable cells of diameter at most ε, discard the zero-mass cells, and choose a support representative in each positive cell (it may be chosen from the cell itself); if boundary conventions are needed, refine the cells to a genuine disjoint partition. Let μ_ε put its exact cell mass on that representative. Then μ_ε converges weakly to μ. For every closed affine halfspace H, the difference between its μ_ε and μ masses is at most ω(ε): a label's membership can change from its original location to its representative only within distance ε of the bounding plane. This avoids any unverified sample complexity or continuity class assumptions.

For every subset of ≤r of the distinct representatives, choose its supporting outer cap with normal n·h≥0. That cap has μ-mass zero (its only intersection with S is on its boundary), so its μ_ε trace carries mass at most ω(ε). For this finite trace, translate the intercept a little outward from the excluding boundary direction, strictly including every originally included label and preserving the strict exclusion of every excluded label. If n·h=0, then perturb the normal a little toward h, preserving all those strict finite signs. The resulting cap normal has n·h>0. After rotating h to the downward vertical direction, these are genuine closed downward graph halfspaces of the form z≤a·w+c with all labels strictly in or out. Each cap is proper when ω(ε)<1. The whole finite list may be strictified simultaneously in the sense that each trace is separately preserved; duplicate traces cause no issue.

If desired, perturb the finitely many representatives and their strict cap coefficients to rational ones while retaining the full incidence table, with coordinate error→0, and replace the finite positive cell weights by rational probabilities with total variation error→0. The weak limit is unaffected and the maximal cap mass still tends to zero. Exact rationality is not required for the theorem, but ensures the finite realization is compatible with the existing strict rational construction workflow.

This proves the **downward cap approximation** equivalence: one-sided hyperplane-null support measures admit these actual finite trace systems, and the earlier common-reference limit theorem explains why one-sidedness is necessary for physical inverse-support limits. The cap approximation by itself is not a general r≥3 same-point construction in the same dimension.

## 5. Converse for r=2 and r=1

For r=2, take one downward cap for every pair of the finite representatives just constructed. The previous exact-cap-LP-price-transfer theorem applies in the **same ambient dimension** to these proper pair-containing cap traces. Its physical construction places core inverse-support points by an invertible affine transform of the given representatives; their actual sites are the inverses of those transformed points. It adds two same-sign guard classes with strict negative interactions across classes, no target candidate serving a core row, and the exact original incidence from core candidates to target rows. The actual integer optimum is three, by the pair-containing property plus opposite probes at every core label. The candidate/target stock is genuinely shared.

If b_ε bounds the cap mass in μ_ε, put weight μ_ε(p)/(1−b_ε) on each actual core candidate and zero on every guard. Their union serves all core rows, and each actual target receives weight at least one because its cap complement has mass ≥1−b_ε. Thus W_ε≤1/(1−b_ε)→1 for this displayed feasible vector; after normalization its core weights are exactly μ_ε. Inverse-affine normalization of the core support recovers exactly the chosen representatives (including rational perturbations if used). Hence the constructed feasible normalized probabilities converge to μ in the original dimension. The actual optimal LP cost is between one and the displayed cost, so these are asymptotically optimal feasible solutions. This proof uses the earlier exact pair transfer, not a converse assertion about every optimizer.

For r=1 each finite singleton has a proper missed cap. The same finite physical construction needs only one target direction class: choose a horizontal shear so every cap's slope in that coordinate becomes strictly positive (subtract a number smaller than their finite minimum), then stretch that slope coordinate, pushing all target vectors into one common small angular cap. Core inverse points remain close to a common nonzero vector and all core-to-core rows succeed; no target serves a core; the core-to-target incidence is exactly the strict cap complement by the identical inner product calculation from the earlier pair transfer. Each target misses all cores, and each singleton core misses its provided cap, so no one choice covers all. One core and the shortest target cover the entire stock because the target cap has pairwise angle <60 degrees and a shortest target serves every other target. Thus integer optimum two, and the identical feasible weight and inverse normalization argument proves the converse. The construction uses a horizontal coordinate (d≥2); in d=1 there is no compact full-dimensional hyperplane-null one-cofacial measure anyway, by the earlier Radon obstruction.

For either r=1 or r=2, all finitely many relevant strict Euclidean comparisons survive a sufficiently small common scaling into hyperbolic Poincaré geometry. Inverted scaled coordinates merely have a common inverse-scale factor, removed by the same affine normalization. Thus both directions of the classification hold in either metric for the stated feasible-asymptotic measure notion.

## 6. Scope beyond r=2 and controls

For r≥3, a general one-sided hyperplane-null cofacial measure still gives the finite downward trace approximation in dimension d. The previous log-dimensional guard transfer can impose the actual shared-site integer optimum r+1 with an additional dimension overhead, but this does not automatically realize the same full-dimensional probability in the original ambient dimension. A construction avoiding that overhead for arbitrary one-sided systems, or an actual obstruction beyond one-sidedness, is open here. See the separate conjecture.

The independent verifier uses exact rational moment parameters, including cases with original supporting normal orthogonal to the chosen vertical direction and a tiny **actual** tilt as in §4, then checks complete same-site row tables, both K=2 and K=3 fixed optima, nonuniform feasible core weights, exact inversion/shear/stretch recovery, and all scaled hyperbolic comparisons. It also computes rational Laurent coefficient products for close distinct root sets on the circle, verifies every harmonic is nonzero and the orbit rank is full, with the formal finite root-of-unity Fourier averaging identity checked separately. The analytical uniqueness and averaging argument is the universal obstruction; finite controls are not its premise.
