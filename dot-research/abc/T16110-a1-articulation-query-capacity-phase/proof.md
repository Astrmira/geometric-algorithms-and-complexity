# A1 / ANN: exact articulation branch capacity and √2 phase transition

## Model and theorem
Let G be any finite actual strictly site-navigating undirected graph on distinct sites in Euclidean R^d. Let p be any actual vertex (an articulation is the nontrivial case), q an arbitrary external query with L=||q−p||>0, and a search threshold 0<R≤L. Count those connected components of G−p which contain at least one actual site x with ||q−x||<R. This is the number of branches which MAY contain a candidate meeting a strict distance-improvement threshold, **not** a count of all sites in the ball or a guarantee of an algorithm's recall or wall-clock time.

Let λ=L/R≥1, c=√(1−λ^−2), and θ=arcsin(1/λ). The sharp supremum over actual navigating graphs, sites and queries is exactly the strict-angle spherical packing number of an OPEN cap

    A_d(λ) = max{|X|: X⊂S^(d−1),
                x·e>c for all x∈X,
                x·y<1/2 for distinct x,y∈X},

where e is a unit cap center. In particular:

    λ≥2: A_d(λ)=1.
    λ>√2: A_d(λ)=min{d, ceil(λ²/(λ²−2))−1}.
    λ=√2: A_d(λ)=d.
    1≤λ<√2 fixed: A_d(λ)=exp(Θ_λ(d)) as d→∞.

The λ=√2 transition is exact: for every fixed λ strictly above it, branch count is dimension-independent; at equality it grows linearly in d; fixed below it allows exponentially many branches even for true site-navigating trees.

In d=2 the exact capacity for all λ≥1 is

    3 for 1≤λ<2/√3,
    2 for 2/√3≤λ<2,
    1 for λ≥2.

For d=1 the value is always one. The non-strict test ||q−x||≤R gives the same maximal capacities for R>0 (see Section 5).

## 1. Geometric reduction with true physical realization
For sites x,y in distinct components of G−p, any original strict decreasing path x→y and y→x passes p. Thus

    ||x−y|| > max(||x−p||,||y−p||).

Translate p=0. Expanding norms gives 2 x·y<min(||x||²,||y||²)≤||x||||y||, so their normalized rays have pairwise dot <1/2. If a branch intersects B(q,R), select one actual witness x in it. Put t=||x|| and e=q/L. Its score inequality yields

    t²−2t L(e·x/t)+L²<R².
    
In particular e·x/t>0. Minimizing the quadratic in t (or completing its square) gives L²(1−(e·x/t)²)<R². Thus e·x/t>c (at λ=1 simply positive). The normalized chosen witnesses form a cap code as defined. This proves necessity for every arbitrary graph, arbitrary query and heterogeneous radii.

Conversely start with any finite such code with at least one direction. If λ>1, choose a COMMON actual radius t=L c>0 and put one leaf at t x for each code direction x. Let G be the true star centered at p=0. For each pair of distinct leaves the angular condition gives actual mutual distance>t. Thus the path from one leaf to another strictly improves via p, and the direct center/leaf rows also improve; G genuinely strictly navigates every ordered site pair. Each leaf's query distance satisfies

    ||t x−q||² =t²+L²−2tL(e·x)
                   < t²+L²−2tLc =L²(1−c²)=R².

Every leaf is its own branch. If λ=1 then c=0; choose t>0 sufficiently small, t<2L min_x(e·x), so the same strict ball test holds. The ray packing capacity is therefore EXACT in the actual finite graph model, not just a necessary bound for angular rays that might not admit a physical stock.

## 2. Exact cap law for λ≥√2
Let m code directions x_i with axial coordinates a_i=x_i·e>c. If m=1 the bound is immediate. For any m≥1 their vector sum satisfies

    ||Σ x_i||² ≤ Σ||x_i||²+2Σ_{i<j} x_i·x_j
                   < (m²+m)/2 for m>1,

and its axial projection exceeds mc. Even when m=1, ||x_1||²=1>c², so the following strict comparison is valid:
   
    m²c² < (m²+m)/2,
    m(2c²−1)<1.

When λ>√2 this gives the strict integer threshold m<λ²/(λ²−2), hence m≤ceil(λ²/(λ²−2))−1 (the strict ceiling-minus-one matters at exact equality). At λ≥2 this number is one.

Also write x_i=a_i e+w_i, with w_i∈R^(d−1) tangent to the cap center. If λ≥√2, c²≥1/2, and for every distinct pair

    w_i·w_j = x_i·x_j−a_i a_j < 1/2−c² ≤0.

Any pairwise strictly negative-dot family in R^n has at most n+1 vectors. Proof: if more, they have a nontrivial affine dependence. Split into its positive and negative coefficient parts; their weighted sums agree, but their dot product is strictly negative, contradicting the squared norm of that common sum. If a tangent vector is zero the family can have at most one vector by the same strict pair condition. Thus m≤d, even at λ=√2.

For the matching lower, take m≤d obeying m(2c²−1)<1 (at λ=√2 any m≤d). For m=1 use e. Otherwise choose m regular-simplex tangent directions v_i∈R^(d−1), with unit norms and v_i·v_j=−1/(m−1). Pick c'>c sufficiently close so m(2c'^2−1)<1, and put x_i=c'e+√(1−c'^2)v_i. Then

    x_i·x_j = [m c'^2−1]/(m−1)<1/2.

They are valid open-cap code directions. Section 1 supplies the actual star stock. This proves all exact formulas including strict equality cutoffs and the d-dependent saturation.

## 3. Exponential regime λ<√2
Fix λ∈[1,√2). Choose c'∈(c,1/√2), and b=(1/2−c'^2)/(1−c'^2)>0. In tangent dimension n=d−1 take normalized binary ±1 vectors; a random independent sign vector's dot with a fixed sign vector is the mean of n independent ±1 variables. The probability of dot≥b is at most exp(−nb²/2), by the elementary exponential Markov bound using cosh(t)≤exp(t²/2). A greedy selection deleting this forbidden Hamming ball around each chosen sign vector therefore produces at least exp(nb²/2) tangent directions with pair dot<b. Lifting them by c'e+√(1−c'^2)v_i gives cap code pair dots <1/2. Section 1 again realizes them by a true navigating star.

Conversely any unit directions with pair dot<1/2 have Euclidean mutual distance>1. Their disjoint radius-1/2 open balls lie inside radius-3/2 ball, so volume comparison gives ≤3^d. Thus the asymptotic exponential order is proved from elementary finite packing, not a data-dependent heuristic.

## 4. Exact plane theorem and branch pruning
In the plane a cap is an open angular arc of width 2θ≤π. Consecutive code directions have gaps strictly greater than π/3. For m directions the total span is > (m−1)π/3 (when m>1) and <2θ, giving m≤ceil(6θ/π). Conversely place m equally spaced directions with gaps just larger than π/3 symmetrically around e; possible exactly when (m−1)π/3<2θ, then use Section 1. Evaluating thresholds θ=60 degrees and θ=30 degrees gives the stated three/two/one phase law.

For an actual ANN architecture this is a true *branch exclusion capacity*: if current exact candidate threshold R is no greater than distance of query q to articulation p, only branches whose actual direction sets intersect the cap can contain any better site. The cap test is a sound geometric pruning certificate. At most A_d(L/R) branches CAN intersect the ball. The number of branches touched by a particular algorithm can be larger if it uses looser summaries, and proving/querying intersection of a stored branch's direction summary costs additional work. If R is a top-k incumbent threshold, the same bound applies **only when** R≤L. If R>L, not claimed; if the graph has no true articulation, this statement gives no useful branching improvement. In approximate nearest search, when aiming for improvement by a factor λ over the distance at this gate, the formula quantifies over how many branch regions such a candidate can possibly exist. It is not a general theorem about HNSW, recall, latency or arbitrary external-query navigation. Actual graph articulation/navigability, query ray geometry and score threshold must be verified separately.

## 5. Boundary convention
For 0<R<L the closed-ball direction necessity is the CLOSED cap x·e≥c. Pairwise angular separation from true articulation remains strict. Given any finite code in the closed cap, continuously perturb all directions an arbitrarily small amount toward e to lie in the open cap, preserving all strict pair dot inequalities; e itself is already interior. Thus open and closed cap capacities coincide. Alternatively the projection sum and strict divided inequalities above apply with ≥c and still strict pair covariance. At R=L, any nonzero actual witness in the closed ball has 2q·x≥||x||²>0, i.e. direction in OPEN hemisphere. Thus closed actual threshold convention has the same maxima for R>0. For R=0 the strict ball is empty and the closed ball contains at most one distinct actual site; this degenerate radius was excluded from the main formula.

## 6. Independent exact controls
The verifier constructs rational star coordinates for the exact λ≥√2 formula, using q=(1,...,1,0,...), rational regular-simplex slice x_i=μ·1+δ(e_i−1/m·1), μ=(m+1)/(2m), and rational δ in a strictly feasible squared interval. The strict pair condition is δ²>m²μ²/(m+1), while the query-ball upper is δ² < m²/(m−1)[ρ−(1−μ)²] for ρ=(R/L)². These bounds are compatible exactly when m(1−2ρ)<1; m=1 uses q itself. This verifies true ordered star navigation and actual strict query distances with exact fractions, including threshold equalities. It includes dimension above and below each theoretical packing limit and the √2 linear boundary. A separate rational circle realization verifies one/two/three planar cases. These controls confirm physical attainability, not the argument for upper bounds or exponential orders. No production ANN code changes or performance extrapolation.
