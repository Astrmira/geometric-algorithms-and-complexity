# All-dimensional affine independence of critical pair cliques, sharp in every odd dimension

## Theorem
Let X⊂R^d be one connected compact C² smoothly embedded closed curve of positive reach τ, d≥2. For a finite sample P⊂X define the graph of exact two-label traces of closed ordinary balls of radius at most τ. EVERY clique of this graph is affinely independent. In particular its clique number is at most d+1.

This bound is sharp for every odd d≥3: there is a single connected C∞ embedded closed curve in R^d of reach exactly one carrying d+1 physically sampled labels whose trace graph is K_{d+1}. The upper bound is also sharp for d=2 (three equally spaced labels on a round unit circle). In even d≥4 the construction below gives at least d by isometric embedding from d−1, leaving at most a one-vertex gap; no claim of sharpness in those dimensions in this packet.

The proof of the upper bound is simpler and stronger than the earlier three-dimensional Radon/tangent argument T15210. It uses no general position hypothesis and in fact derives it for every clique. Neither result implies a global 4-coloring or independence ≥n/4 in R³.

## 1. Strict diagonal dominance forces affine independence

Scale τ=1. Let p_0,...,p_{m−1} be distinct labels forming a clique, in their cyclic order on X. Their exact edge witnesses remain exact on this substock. For m≤2 affine independence is immediate. For m=3 three distinct collinear points cannot form a clique, since any convex ball including their two extreme points includes the middle one.

Suppose m≥4. From the critical-radius curve-ball classification in T15080, an exact pair of nonconsecutive labels can only have disconnected curve intersection, so its distance is exactly two. Indeed a connected proper curve arc containing the two nonconsecutive labels would contain another of the m labels. The entire curve case is also excluded. The disconnected case is an antipodal contact of a closed critical ball. Therefore in the squared distance matrix D² of these labels, all nonconsecutive off-diagonal entries are four. Every consecutive squared distance is ≤4 by the clique hypothesis. Define
    e_i = 4−||p_i−p_{i+1}||² ≥0 (indices mod m).
For each i, p_{i−1},p_{i+1} are nonconsecutive, so their distance equals two and their unique witness ball of radius at most one is the unit midpoint ball. Its exact trace must strictly EXCLUDE p_i. For the midpoint c=(p_{i−1}+p_{i+1})/2, the squared-distance parallelogram identity gives
    ||p_i−p_{i−1}||²+||p_i−p_{i+1}||²
       =2||p_i−c||²+2 >4,
hence e_{i−1}+e_i<4.

Let J be the all-ones matrix and set A=4J−D². This real symmetric m×m matrix has diagonal four, off-diagonal entries e_i only on cyclic neighbor pairs, and all other entries zero. The established inequalities give strict diagonal dominance in every row. Explicitly for any real column a,
    aᵀAa ≥ Σ_i (4−e_{i−1}−e_i)a_i² >0  for a≠0
using 2e_i a_i a_{i+1}≥−e_i(a_i²+a_{i+1}²). Thus A is positive definite.

Any affine dependence λ of the m labels would satisfy Σ λ_i=0 and Σ λ_i p_i=0, λ≠0. The Euclidean squared-distance identity
    λᵀD²λ = −2||Σ λ_i p_i||²  when Σ λ_i=0
then gives λᵀAλ=0, contradicting positive definiteness. This proves every clique affinely independent, hence m≤d+1. Even more quantitatively on the zero-sum subspace the centered Gram form satisfies
    2||Σ_i a_i p_i||² ≥ Σ_i(4−e_{i−1}−e_i)a_i²,
a strict stability estimate for the simplex realization of clique labels. All statements concern actual critical-radius exact closed-ball traces, not merely distance≤2.

## 2. Sharp actual K_{2k} construction in R^{2k−1}, k≥2

Take orthogonal vector spaces W_0,W_1 of dimensions k−1,k, respectively, whose orthogonal direct sum is R^{2k−1}. Let u_1,...,u_k be an orthonormal basis of W_1. Put a=1/4 and s²=2−a²=31/16. Let c_1,...,c_k in W_0 be the centered regular simplex of squared radius
    R²=s²(1−1/k),     c_i·c_j=−s²/k  for i≠j.
It can be concretely realized by c_i=s(e_i−(1/k)1) in the sum-zero hyperplane of R^k. In particular ||c_i−c_j||²=2s²=4−2a², c_i·(c_i−c_j)=s² for i≠j. Let n_i=c_i/R. The 2k labels are
    p_i^±=c_i ± a u_i.
The two within-group labels have distance 2a, and every cross-group pair has distance exactly two.

We will build a single compact thick curve containing all labels, NOT just this finite point configuration. As before use the sufficient global guard
    |n_x·(y−x)|≤||y−x||²/2                                (1)
for every pair on the curve and any unit vector n_x orthogonal to its tangent. This implies reach≥1 by unique-nearest expansion; a distance-two normal chord with endpoints on the curve then forces reach exactly1. All details of the elementary closing and guard argument are in T15190, §§1,3b. The analytic estimates below work uniformly for all k.

### 2a. Signed radial cross-group separation identity

Consider smooth graph lines in mutually distinct coordinate directions of W_1, with center motion in W_0:
    L_i(x)= x u_i + f(x)c_i.
Here f is even, f(±a)=1. For distinct i,j and any x,y, expansion using the simplex relations and orthogonal axes gives exactly
    ||L_i(x)−L_j(y)||²
      =4+Q(x)+Q(y)+||(f(x)−1)c_i−(f(y)−1)c_j||²,        (2)
where
    Q(x)=x²−a²+2s²(f(x)−1).
Therefore Q≥0 suffices for ALL cross-group distances≥2, regardless of the relative signs of f−1. It also follows directly from (2) that any pair of labels belonging to different groups has distance two and is a global minimum of cross distance. Smoothness then implies the joining chord is normal at both endpoints.

To establish (1) on a single graph L_i, it suffices to have |R f''|≤1: its tangent vector in parameter x is u_i+f'(x)c_i, and the normal dot of the difference between two points annihilates its Taylor linear part, leaving an absolute remainder ≤(x−y)²/2≤||L_i(x)−L_i(y)||²/2.

### 2b. Explicit smooth graph functions with Q≥0 and curvature margin

Write g(x)=R f(x), m=R a/s². The unsmoothed inverted V graph
    g₀(x)=R−m(|x|−a)
has Q(x)=(|x|−a)². We round its central concave cusp using a tangent circular cap of radius R_s=6/5, with tangent positions ±b where
    b=R_s m/√(1+m²).
The rounded even C¹ concave function is equal to g₀ outside |x|≤b and, on that interval, equal to
    g₁(x)=R+ma−R_s√(1+m²)+√(R_s²−x²).
The two values and first derivatives agree at ±b. The decrease Δ(X)=g₀−g₁ at X=|x|≤b is nonnegative (the graph lies below its tangent at b), vanishes with derivative at b, and satisfies
    0≤Δ(X)≤K(b−X)²/2≤K(b/a)²(a−X)²/2,
where K=(1+m²)^(3/2)/R_s bounds |g₁''| everywhere in the weak derivative sense. The last inequality uses b<a.

The loss of Q from rounding is 2s²Δ/R, at most ξ(X−a)² with
    ξ=(s²/R) K(b/a)² = R_s R√(1+m²)/s².
The exact estimates independent of k are
    m²≤1/31,
    K²≤(32/31)^3*(25/36)<1,
    (b/a)²≤576/775 < (9/10)²,
    R²(1+m²)≤2,
    ξ² ≤ (6/5)²*2/(31/16)² < (9/10)².
Thus Q after rounding is ≥(1−ξ)(X−a)².

To obtain C∞ smoothness convolve g₁ with any nonnegative even smooth unit-mass kernel supported on [−η,η], η=1/10000. The resulting g is concave and even, has |g'|≤m, |g''|≤K<1, and equals g₀ outside |x|≤b+η<a. By Jensen and Lipschitz continuity the additional decrease g₁−g lies between zero and mη and is confined to |x|≤b+η. There the previous Q slack is greater than (1/10)*(1/41)² because a−b−η>1/41 and ξ<9/10. The possible additional loss of Q is at most 2s²mη/R=2aη=1/20000, strictly smaller than 1/16810. Hence Q remains nonnegative everywhere. At x=±a the function is unchanged and equals R, so all labels are retained exactly. On each group graph the normal guard follows from |g''|<1 as above, and between groups from the exact cross-distance bound (2).

### 2c. A single connected thick closure

All k constructed graph lines are properly embedded, pairwise separated by at least two, and satisfy the global guard (1) jointly. Each eventually has two straight outgoing rays with directions proportional to
    v_i^± = ±u_i − m n_i,
because g equals the inverted unsmoothed V outside the fixed smoothing interval. These 2k directions are pairwise distinct, owing to their unique nonzero coordinate in the orthonormal axes u_i.

The final outgoing-ray closing principle from the detailed K4 packet §3b applies unchanged to any FINITE number of distinct directions in any ambient dimension d≥3. Briefly, construct disjoint smooth connector arcs between the normalized unit-ray endpoints, going outside the unit ball and preserving straight radial starters; prescribed pairings are possible by generic polygonal intermediate paths in the exterior open region because d≥3, followed by small smooth rounding. The compact nonstarter portions stay a positive distance from the normalized truncated ray star. Correct the normalized actual perpendicular end offsets with a small supported C∞ diffeomorphism at each starter, then dilate the complete template by a sufficiently large axial cutoff. The normalized connector templates tend C² to a fixed disjoint compact smooth arc union, so they have uniformly finite quadratic normal bound; dilation makes it ≤1/2. Nonstarter connector portions are separated by ≥2 from the truncated original curve union; mixed starter pairs are original straight ray extensions and obey their already established normal guard. This proves (1) globally after closure, exactly as in the earlier complete proof. Pair the positive end of strand i to the negative end of strand i+1 cyclically across i=1,...,k. The result visits every strand in one loop, so is a single connected compact C∞ embedded closed curve containing all 2k labels. Its reach is exactly one by the cross-group length-two normal chords.

### 2d. Every pair trace is exact

For a within-group pair p_i^±, their midpoint ball of radius a contains exactly them: any other label is at distance two from either endpoint and so cannot belong to a ball of diameter 2a<2. For a cross-group pair, its unit midpoint ball excludes a third label strictly. If the third label comes from one endpoint's group, its squared distances to the two endpoints are 4a² and 4, with sum>4. Otherwise both squared distances are four, sum eight. By the parallelogram identity the third label lies strictly outside the midpoint unit ball in all cases. Thus all 2k choose 2 pairs are genuine exact traces. This achieves K_{2k}=K_{d+1} in dimension 2k−1.

The closure, smoothing and exact cross-distance identity check the actual continuum reach, not solely a metric clique candidate. The constructions are C∞ and need not be analytic. No claim of general-position requirements on input samples or proof of global fractional/chromatic bounds is made.