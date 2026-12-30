# A1: sharp external-ANN degree in every fixed Euclidean dimension via radial–Gauss midpoint nets

## 1. The result

Fix dimension d≥2, and \(\lambda>1\). For every finite Euclidean site stock, one can choose directed outgoing neighbor lists so that every actual external query at every strict greedy sink has distance to the sink at most \(\lambda\) times its true nearest-site distance. The worst necessary maximum outdegree is exactly

    Θ_d((1−λ^{-2})^{−(d−1)/2})  as λ↓1.

The upper bound holds uniformly in the number of sites, arbitrary coordinate and radius aspect ratios, degeneracy and dimension of the data affine span. The earlier planar theorem already gave this order for d=2; the earlier high-dimensional result lost a logarithm. The new argument removes the logarithm in ALL fixed dimensions. It uses two convex optimization problems per direction on a common sphere net, with original labels selected by Carathéodory. It is a degree/construction theorem, not a claim of a matching preprocessing bit-time, wall time or greedy hop bound.

The approach combines the Euclidean inversion criterion with Lorentz cones and a spherical midpoint of the radial direction and actual supporting normal. It requires no smoothness/strict convexity of an inverted finite convex hull.

## 2. Inverted stock and two selections on a sphere net

Fix a source, translate it to 0, and invert every other actual displacement u to w=u/||u||². Let W be the convex hull of these inverted labels together with artificial 0. Write α=1−λ^{-2} and set δ=√α/512. Take a Euclidean chord δ/4-net Z on the true unit sphere S^{d−1}; fixed dimension packing gives |Z|=O_d(δ^{−(d−1)}). A maximal δ/4-separated set is a net; disjoint spherical caps of radius δ/8 have area Ω_d(δ^{d−1}), proving the count. Include actual labels representing each selected convex-hull point by Carathéodory (at most d+1 labels per point). Artificial 0 is not a physical edge; discard it from the outgoing list. For every z∈Z make two selections:

**Radial selection.** Define the convex cone
    C_z={p:z·p≥(1−δ²/32)||p||}.
Maximize z·p over W∩C_z and select a representing set for one maximizer q_z. This is a linear objective over a compact second-order cone slice; zero is permitted.

**Radial–Gauss midpoint selection.** Define the forward Lorentz cone
    L_z={p:√2 z·p≥||p||}.
Maximize
    F_z(p)=sqrt(2(z·p)²−||p||²)
over W∩L_z. Equivalently maximize τ under p∈W, τ≥0 and
    sqrt(τ²+||p||²)≤√2 z·p.
This is also a convex feasible optimization problem with linear objective. If its maximum is positive, take any maximizer q and include representing labels. If zero, ignore it.

Each selection costs at most d+1 actual labels, so the degree is at most 2(d+1)|Z|. The optimization is stated over a finite convex hull: p can be represented by simplex coefficients on the original data and the artificial origin. Exact existence of optimal points and finite representations suffice for the theorem; no claim about exact efficient SOCP bit arithmetic is needed.

For a positive Lorentz maximizer q, the function F_z is differentiable there with gradient proportional to R_z q, where R_z=2zz^T−I is orthogonal reflection in the z-axis. Because q is in the INTERIOR of the forward cone, for any p∈W the segment from q toward p lies in the cone locally. Optimality along that segment implies
    (R_z q)·(p−q)≤0.
Thus m=R_z q/||q|| is an actual unit supporting normal of W at q. Writing v=q/||q||, then b=m·v=F_z(q)²/||q||²>0, and
    (v+m)/||v+m||=z
because v+m=2(z·v)z with z·v>0. This is the exact radial–normal midpoint identity, valid for non-smooth faces, vertices, and lower-dimensional hulls.

## 3. The coarse radial bound for every point of W

Suppose q=t e is any actual query, ||e||=1 and t>0, and the source is a sink for the selected neighbors. Put H=1/(2t)>0. Expansion of the Euclidean distance comparison says each selected inverted label has e·w≤H. The same inequality holds for their convex combinations and artificial 0.

For every p∈W, r=||p||>0, choose z∈Z within δ/4 of p/r. The true chord identity gives z·p≥(1−δ²/32)r, so p∈C_z. The selected radial maximizer q_z therefore has norm s≥(1−δ²/32)r and is nonzero. Both directions q_z/s and p/r lie within δ/4 of z, by the actual cone definition, so their mutual chord is≤δ/2.

Writing a_e=e·p/r, if a_e≤δ/2 then e·p≤δr and the desired inequality is immediate. Otherwise e·q_z≥s(a_e−δ/2)≥r(a_e−δ/2)(1−δ²/32)≥r(a_e−δ), since a_e≤1 and δ≤1. As e·q_z≤H, in EVERY case
    e·p≤H+δ r.                                      (1)
This is a bound on all convex-hull points, not just original labels. Using only radial bins of original vertices instead of the clipped hull optimization would not automatically prove this step for an interior convex combination.

## 4. Spherical midpoint stability of two true support pairs

Consider ANY two nonzero points p=r u, q=s v in a convex body W, with unit supporting normals n and m, respectively, such that a=n·u>0 and b=m·v>0. Let their radial–normal spherical midpoints be
    w=(u+n)/||u+n||, z=(v+m)/||v+m||.
Suppose ||w−z||≤δ and δ≤a/256. We prove
    n·(p−q) ≤ 4rδ²/a,                              (2)
    p·q ≥ (7/8)r².                                 (3)

Write
    u=A w+X, n=A w−X, v=B z+Y, m=B z−Y,
where X⊥w, Y⊥z, A=cos θ, B=cos φ, ||X||=sin θ, ||Y||=sin φ, θ,φ∈[0,π/4), and a=cos 2θ, b=cos 2φ. Put
    c=n·v, d=m·u, H0=AB−X·Y.
Then
    c d=(AB w·z−X·Y)²−(A w·Y−B X·z)².
The exact midpoint geometry gives H0∈[0,1] by Cauchy–Schwarz, H0≥cos(θ+φ), AB w·z−X·Y≥H0−δ²/2, and the absolute antisymmetric term is at most δ(A||Y||+B||X||)=δ sin(θ+φ)≤δ. Since
    cos(θ+φ)≥cos(θ+π/4)=sin(π/4−θ)≥a/2,
we have c,d≥a/2−δ−δ²/2>0. This positivity is essential to multiply the support inequalities. They give
    s c≤r a, r d≤s b, hence c d≤a b.
On the other hand (using ||w−z||²≤δ² and H0≤1),
    c d ≥ H0²−2δ²,
and
    H0²−ab ≥ cos²(θ+φ)−cos 2θ cos 2φ
            = sin²(θ−φ)≥0.
It follows that H0²−ab≤2δ², |θ−φ|≤2δ (use sin x≥(2√2/π)x on [0,π/4]), and |b−a|≤4δ. In particular b≥a−4δ≥a/2. Thus from d/b≤s/r and c>0,
    n·(p−q)=r a−s c≤r(a−cd/b)≤2rδ²/b≤4rδ²/a,
proving (2).

For the radial projection, H0≥sqrt(ab)≥a−4δ and hence d≥a−6δ. Thus
    s/r≥d/b≥(a−6δ)/(a+4δ)≥1−10δ/a.
Also direct expansion gives
    u·v=2AB−H0−AB||w−z||²/2+A w·Y+B X·z
        ≥2AB−H0−δ²/2−δ.
Since 2AB=√((1+a)(1+b))≥1+√(ab), and
    H0−√(ab)=(H0²−ab)/(H0+√(ab))≤2δ²/a
(the denominator is at least a, because b≥a/2 and H0≥√ab), we get
    u·v≥1−2δ²/a−2δ≥1−4δ.
Here δ≤a/256≤1/256. Both lower bounds are positive, and
    p·q/r²≥(1−10δ/a)(1−4δ)
            ≥(1−10/256)(1−4/256)>7/8.
This proves (3). Notably no regularity of a Gauss map is assumed. The second normal's cosine b need not be selected by maximizing b; support monotonicity itself forces it close to a. The estimate controls both Euclidean support loss and radial dot product.

## 5. All actual external queries: the normal-plus-radial contradiction

Assume the sink is bad. Expanding the actual Euclidean approximation failure for its true better station shows its inverted label w satisfies
    e·w > H+β||w||²,      β=α/(4H)=αt/2.
Maximize the strictly concave quadratic e·p−β||p||² over W. The optimum p is nonzero and has
    e·p > H+βr²,
where r=||p||. Combined with (1), this gives βr<δ. Also a_e=e·p/r>√α by AM–GM on H/r+βr. The actual supporting gradient
    g=e−2βp
is nonzero because ||g||≥1−2δ>0; its direction n=g/||g|| is a unit supporting normal of W (first-order optimality along every segment in W). Put u=p/r. Then
    a=n·u=(a_e−2βr)/||g|| > (√α−2δ)/(1+2δ)>√α/2.
Thus δ≤a/256. Further, a_e=||g||a+2βr≤(1+2δ)a+2δ≤2a, from δ/a<1/256. Since r a_e>H, we also have
    βr > α/(4 a_e) ≥ α/(8a).                         (4)

Choose net representative z within δ/4 of w=(u+n)/||u+n||. We know w·u=√((1+a)/2) and
    2(z·u)²−1 ≥ a−4||z−w|| ≥ a−δ>0
because z·u≥w·u−δ/4>0. In particular p is in the strict interior of L_z and F_z(p)>0. The corresponding selected Lorentz maximizer q is nonzero, has a positive cosine b, and has actual midpoint z by §2. Apply (2),(3) to p,q. Using e=||g||n+2βp, ||g||<2 and (4),
    e·(p−q)
       =||g|| n·(p−q)+2β(r²−p·q)
       ≤8rδ²/a + βr²/4
       <(64δ²/α+1/4) βr²
       <βr².
Hence e·q>e·p−βr²>H. But q is represented by selected labels and possibly 0, all with support≤H. Contradiction.

The actual query q=0 is exact at the source. Otherwise every strict greedy sink meets the factor λ; strict descent terminates on a finite stock. The selection argument applies independently at all stations. It does not assume the genuinely bad inverted label maximizes ordinary support, and the chosen p can be a nonvertex or lie in a lower-dimensional hull.

## 6. Sharp lower exponent

The earlier lower proof is unchanged. Put source 0 and actual other stations on S^{d−1}. At a label u, if no selected v has u·v>1/2 then q=u is a sink with nearest distance zero. Otherwise let c=max_selected u·v, query q=u/(2c) is a sink and the actual nearest label is u. The ratio of distances is 1/(2c−1), forcing c≥(1+1/λ)/2. Thus the selected directions must cover actual labels by spherical caps of angular radius arccos((1+1/λ)/2)=Θ(√α). A sufficiently fine finite rational sphere net then forces Ω_d(α^{−(d−1)/2}) labels by total spherical area; equivalently, explicit separated rational stereographic grids in a fixed chart of this sphere have that many labels, each individually necessary. Combined with §2, this closes the exact worst exponent in every fixed d.

## 7. Independent finite controls

The native control does not rely on an approximate floating-point SOCP: for rational unit z and rational finite actual W, it enumerates affine-independent face subsets, solves the exact stationary Lorentz quadratic linear equations on each affine span, and tests actual global forward/support conditions. Any positive maximum lies on an actual (possibly zero-dimensional or non-simplicial) face and has such an affine-independent support subset. At a positive solution the Lorentz form is strictly negative definite on the tangent space orthogonal to R_z q (a timelike Lorentz vector), so this stationary solve is nonsingular on independent face directions. Controls also independently check its true support inequality against every original vertex, the exact midpoint identity, pair product and normal/radial transfer inequalities (squared identities with rational dot products).

For actual external queries the convex quadratic projection point p is computed independently by enumerating actual affine face subsets and solving ordinary Euclidean Gram systems. A rational net direction close to its actual midpoint is chosen via numerical stereographic rounding, then certified by exact outward rational square-root intervals before use. All strict bad-station inequalities, actual normal support, true Lorentz solution, and final e·q>H are checked exactly. These finite targeted controls exercise the part of the theorem needing both a normal and a radial term. Separately, small complete fixed physical stocks are verified for all queries by the independent exact Apollonius-ball versus actual sink-polyhedron nearest-point check from the preceding high-dimensional packet. The finite controls need not enumerate a huge universal fine sphere net to verify the proof's local transfer algebra.


Exact replay stats: {"asserts":29934,"lorentzCalls":246,"lorentzSubsets":7462,"lorentzPositive":246,"faceInteriors":132,"supportRows":3468,"pairControls":102,"pairDistinct":90,"badQueries":24,"projectionCalls":24,"projectionSubsets":1504,"midpointCerts":102,"radialControls":36,"allQueryBanks":12,"physicalCandidates":288,"selectedEdges":96,"activeSubsets":1392,"centerTests":288,"projectionTests":38592,"feasibleProjections":25920,"ballSeparations":25920}. There are 90 distinct positive support-pair endpoints among 102 midpoint transfer tests, including 18 two-dimensional stocks embedded in dimensions 3–5. The 24 actual bad-query tests use both positive Lorentz and independently computed least-square projection faces on rational inverted stocks. The 36 clipped radial controls use actual nonvertex convex combinations. A further 12 independent all-real-query physical banks prune 192 of 288 actual candidate labels (96 retained), including exposed rounded near-axis candidates rather than only radial interior points. These banks use small targeted direction sets with exact independently verified all-query coverage; they are not a claimed implementation of the entire universal δ/4-net.

Data parts `-data-pairs.json`, `-data-queries.json`, `-data-banks.json` retain common stats. The complete native replay output is {stats,pairs,queries,radial,banks}, with pairs in the first, queries in the second, and radial and banks arrays in the third.
