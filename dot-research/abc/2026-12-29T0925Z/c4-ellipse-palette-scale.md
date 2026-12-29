# Exact scale-span cost for a universally compatible ellipse shape palette

This ordinary-geometry result extends the all-translates criterion in `c4-ellipse-translate.md` (based on the pinned monograph's shape-law geometry). It gives a closed form for arbitrary rotations of a fixed-aspect ellipse and a characterization for arbitrary finite shape palettes. The cost here is the smallest scale/area spread needed for pairwise pseudodisk compatibility of all translates, **not** the optimal strong net size and not the seven-site critical ratio.

## 1. From the normalized Loewner order to a metric travel cost

Represent the filled ellipse with covariance-style SPD matrix A by x^T A^(-1)x≤1. Its area is π√det A. Define E=√det A=ab and S=A/E with det S=1; S describes aspect and orientation independently of uniform scale. Write ell=log E. The all-translates pseudodisk criterion proved earlier is comparability of K(A)=A/(det A)^(2/3) in Loewner order. Here

    K(A)=E^(-1/3) S.

For determinant-one SPD shapes S,T define the distance

    d(S,T)=log lambda_max(S^(-1/2) T S^(-1/2)).

It is nonnegative, symmetric, and zero only for equal shapes, since the two positive eigenvalues have product one. The triangle inequality follows directly from Loewner order: T≤exp(d(S,T))S and R≤exp(d(T,R))T imply R≤exp(d(S,T)+d(T,R))S. It is the usual hyperbolic-plane metric in this determinant-one matrix description; no external hyperbolic result is needed.

If ell_j≥ell_i, comparability of the two normalized matrices must be K(A_i)≥K(A_j), since their determinants are E_i^(-2/3) and E_j^(-2/3). This Loewner order holds exactly when

    ell_j−ell_i ≥ 3 d(S_i,S_j).

Thus prescribing just the aspect/orientation shapes S_1,...,S_n and allowing freely chosen scales has a clean optimal answer. Fix an ordering of ell (ties only for identical shapes); the adjacent pairs require a total spread at least 3 sum_{i=1}^{n−1} d(S_{pi_i},S_{pi_(i+1)}). Conversely assign the log-area values to start at zero and accumulate exactly those adjacent gaps. The metric triangle inequality guarantees every nonadjacent constraint too (or follow Loewner transitivity). Hence the minimum log-area spread is

    3 min_over_orderings sum_{i=1}^{n−1} d(S_{pi_i},S_{pi_(i+1)}).

This is both necessary and attainable for every finite palette, with no assumptions on rotations. For common axes, S(s)=diag(e^(2s),e^(−2s)) has d=2|s−t|; since ell=2g this recovers exactly the source's |g(s)−g(t)|≥3|s−t| compatibility threshold. The common overall scale is irrelevant.

## 2. A closed formula for any finite set of orientations at one aspect

Fix axis ratio r>1, and let S_theta be diag(r,1/r) rotated by theta modulo pi. Write the distinct orientation angles in cyclic order and their positive consecutive gaps Δ_1,...,Δ_n, summing to pi. For n≥2 put

    f(t)=2 asinh( (r−1/r)|sin t|/2 ).

A direct 2-by-2 trace multiplication gives

    tr(S_theta^(-1) S_phi)=2+(r−1/r)^2 sin²(theta−phi).
    Hence d(S_theta,S_phi)=f(theta−phi).

Indeed the two generalized eigenvalues are exp(±d), so their trace is 2 cosh d, giving the displayed formula. The distance is strictly increasing with the shorter circle arc length in [0,pi/2].

**Closed optimum:**

    minimum log-area spread = 3 [sum_i f(Δ_i) − max_i f(Δ_i)].

To prove this, any ordering path is a spanning tree in the complete distance-weighted graph. A minimum spanning tree cannot use a nonconsecutive pair in the cyclic orientation order: along the shorter of its two circle arcs there is at least one intermediate orientation (because the pair is nonconsecutive), and every individual consecutive step on that shorter arc has strictly smaller angular separation, hence strictly smaller distance. Removing the nonconsecutive edge from the purported minimum tree divides it into two components. One of the consecutive steps on this alternative path crosses the cut, and replacing the edge by that step strictly improves total weight. Contradiction.

Thus the minimum spanning tree is made entirely of cyclic-neighbor edges, namely the cycle with one edge deleted; deleting a largest-weight edge minimizes its weight. The resulting tree is itself an ordering path through all palette shapes, so it attains the lower bound even among arbitrary orderings. For n=2 the two cyclic gap weights are equal and the formula simply gives the one edge. For n=1 the spread is zero. A maximum-weight gap can be taken as a largest angular gap: if one gap exceeds pi/2, its shorter complementary arc is the sum of all other positive gaps and is longer than each other gap unless n=2, in which case the weights tie. Hence no subtle change is needed at the orientation seam.

The exact minimum **area ratio** is the exponential of this log-area spread. If ell is replaced by the log of the geometric mean of semiaxes, divide the formula by two. These are actual necessary scale costs for all translates of every pair to remain compatible; permitting an edge to violate Loewner comparability cannot be justified by a different center arrangement because the criterion quantifies over all translations.

For n equally spaced orientation angles the explicit span is

    6(n−1) asinh[(r−1/r) sin(pi/n)/2].

The expression behaves continuously at r=1, where all orientations describe the same shape and the span is zero.

## 3. All orientations at once, and a continuous-law obstruction

For an entire projective circle of orientations at fixed r>1, allowing arbitrary scale assignments, the infimal finite log-area span is exactly

    3 pi (r−1/r).

Every equally spaced finite subpalette forces its span at least the formula above, and as n→infinity that value tends to 3 pi(r−1/r). For a matching full circle assignment cut the circle at one orientation, use representatives 0≤theta<pi, and set ell(theta)=3(r−1/r)theta. For theta'>theta,

    d(S_theta,S_theta') = f(theta'−theta)
       ≤ (r−1/r)|sin(theta'−theta)|
       ≤ (r−1/r)(theta'−theta),

by asinh x≤x. Thus all compatibilities hold, and the supremum-minus-infimum of ell is exactly the required value. Equivalently a closed unwrapped interval 0≤theta≤pi gives a continuous compatible path if two distinct scales of the identical endpoint shape are allowed.

If there must instead be **one scale per orientation with a continuous scale function on the circle**, it is impossible for r>1. Every two distinct orientations require ell values differing by at least 3d>0, so the scale function would be a continuous injective map of a circle into R. Such a map cannot exist: its image is a compact interval, and the circle minus a point remains connected whereas removing an interior point of that interval disconnects it. Thus the seam discontinuity (or admitting distinct endpoint scales for one repeated shape in an unwrapped path) is unavoidable. This is an obstruction for universal all-translates pseudodisk compatibility only; it is not an obstruction to linear nets by other mechanisms.

## Exact finite controls

Run `python3 c4-ellipse-palette-scale-replay.py` (standard library). Angles are represented by rational unit vectors via the rational half-angle parameterization. The squared sine distance is a rational cross-product square; because f is strictly monotone in shorter arc length, the full distance ordering is exactly its squared sine ordering. The checker exhausts 336 nonsymmetric finite palettes of sizes 3–30, 53,928 complete-graph edges and 48,384 nonconsecutive alternative paths, verifying that at least one shorter-neighbor path has every edge strictly smaller. Independent Kruskal selection gives exactly the sorted neighbor-weight sequence minus its largest member for every palette (not just equal total of one arbitrary weight transform), and nine rational rotated SPD trace tests verify the displayed formula. The analytic metric and spanning-tree proof is general; the rational controls do not require numerical inverse hyperbolic functions.
