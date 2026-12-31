# C1/C2: analytic separated-ball laws, one-coordinate anticoncentration, and a marginal-dimension inverse

This theorem gives a sharp structural contrast to the new singular maximal hard law on a C∞ curve. It extends the main branch's polynomial one-projection spread upper to fixed finite-dimensional **real-analytic** separated comparison families, and uses it for fixed-law upper/inverse statements. It handles many singular laws on analytic extruded/rotational surfaces, without area-density assumptions. It is not a theorem on arbitrary smooth surfaces, arbitrary coupled analytic powers, or a solution of free C2.

## 1. Finite real analytic comparison families and one-axis precision

Let I,J be fixed compact real intervals and V,W fixed finite-dimensional real vector spaces of analytic functions on respective neighborhoods, containing constants. Consider all open or closed ranges on I×J given by

    q(x)<p(y),       q∈V, p∈W,                      (1)

including arbitrary interval clips. For a finite stock of N labeled parameter points, define S to be the spread of either one coordinate (diameter divided by least positive gap among distinct values, spread one if constant), H=1+ceil(log₂ S), and R=N/k. Then

    τ_k ≤ C_{V,W} min(N, R[1+ln min(R,H)]).         (2)

For R near 1 the harmless constant in the logarithm is understood. Repeated positions are counted as original labels and no perturbation of a real trace changes the desired strong net. Constants may depend on the fixed spaces and chart intervals but not coefficients, k,N or the coordinate precision.

The proof is an extension of the user's main paper/geometric-transversals/chapters/11-precision.tex Theorem Precision at one threshold (polynomial comparisons) and 11-projection.tex's complete ordered-packing argument. We give exactly the analytic replacements and identify every use of polynomial-specific properties, rather than assuming arbitrary smooth functions work.

### Analytic norm, relative Markov and extrapolation

For one fixed finite analytic space Z, choose basis coefficient norm ||·||_Z. There exist m≥1,c>0 with max_{0≤a≤m}|f^{(a)}(t)| ≥ c||f||_Z on the compact coordinate interval for every f∈Z. Otherwise compactness of the unit coefficient sphere times the interval would give a nonzero analytic germ with every derivative zero. Fixed-order upper derivative bounds follow from finite dimension. For a short interval K of length ℓ centered at t, the degree-m Taylor polynomial scaled to a unit interval has some coefficient of size ≥c'ℓ^m||f||_Z (ℓ≤1); its sup norm is ≥c''ℓ^m||f||_Z by ordinary polynomial norm equivalence. The Taylor remainder has norm O(ℓ^{m+1}||f||_Z), smaller for small ℓ; thus

    ||f||_K ≥ c_1 ℓ^m ||f||_Z,
    ||Taylor_m||_K ≤ C_1 ||f||_K.

Polynomial Markov and the differentiated remainder give ||f'||_K≤C_2 ||f||_K/ℓ. Long intervals follow by compactness and analytic uniqueness as in the analytic-revolution proof.

In addition, for any nested nondegenerate intervals K'⊂K of lengths ℓ'≤ℓ,

    ||f||_K ≤ C_3 (ℓ/ℓ')^m ||f||_{K'}.             (3)

Indeed expand about the midpoint of K'. The coefficients after scaling by ℓ' are O(||f||_{K'}) by polynomial norm equivalence and the preceding Taylor bound. Evaluating this Taylor polynomial on K magnifies by at most C(ℓ/ℓ')^m. The Taylor remainder on K is at most Cℓ^{m+1}||f||_Z ≤ Cℓ(ℓ/ℓ')^m||f||_{K'} and ℓ is bounded. If ℓ' is bounded below use compactness. The zero function is harmless. This proves the relative extrapolation bound with an exponent determined by Z, uniformly even for functions approaching high-order cancellation.

For q increasing on [l,r], applying (3) to q−q(x) (constants belong to Z) on [x,x']⊂[l,r] yields

    q(x')−q(x) ≥ c_4 ((x'−x)/(r−l))^m [q(r)−q(l)], (4)

because the sup norm on the smaller interval equals its positive increment and that on the larger interval is at least half the full increment. Similarly p increasing on [u,v] satisfies

    sup_{[u,v]} |p'| ≤ C_4 [p(v)−p(u)]/(v−u),       (5)

by the relative derivative bound on p−p(u). (4) and (5) are the exact counterparts of the polynomial Lagrange estimates in 11-projection.

### Finite monotonicity and private alternation

All these fixed analytic functions on compact domains are restricted-analytic definable in the o-minimal structure R_an. Derivative function spaces are fixed finite-dimensional analytic spaces. Their nonzero members have a uniformly finite number of zeros on the fixed compact interval (jet bound plus Rolle, or o-minimal uniform finiteness); identically zero simply means a constant piece. Thus each q,p can be divided into O_{V,W}(1) monotone intervals, and after reflections into increasing charts; constant pieces are rectangles. The family of all comparisons and interval cuts has fixed VC dimension, alternatively by linearizing in the fixed basis functions and intersecting with coordinate intervals.

The same private-alternation property as in 11-projection holds: in a marked group whose horizontal sections are common-half-line initial intervals, a height cannot carry both directions of exclusive membership for two charts. Heights giving some private location for the first versus the second chart are two uniformly definable families obtained by existential elimination of the other coordinate. Uniform o-minimal finiteness gives an absolute number s_0 of permitted private alternations, independent of coefficients, clips and stock size. The vertical final-interval case is the same. This is the precise replacement for the bounded-degree real quantifier elimination in the polynomial proof; no definability of the *law* or angle stock is required.

### Applying the existing ordered-packing argument

For clarity, the remainder of that proof uses only the three analytic properties just verified. Split into monotone charts and localize by the sweep over chart size k…2k, with at most m_x≤1+S distinct x levels; the pools have total size O(N) and individual size L≤min(N,4m_x k). The fixed-VC approximate pool sample of O((2L/k)^4) labels has log size O(H) and does not increase spread. At each doubled sample-trace size t, first remove charts containing a heavy rectangle, using the usual planar rectangle net. In the remaining charts either many marks occupy a short group of horizontal dyadic slabs (O(H) available groups per position), or the left-mark case uses (4),(5) to find a vertical slab whose height is a constant fraction of the interval W and to show that every shorter slab of length c S^{−m}W contains fewer than twice the removed rectangle threshold. The latter follows exactly as in 11-projection: (5) bounds variation of p in the slab, smaller than every distinct sampled q-gap by (4), so all but at most one horizontal boundary line form a rectangle inside the chart. The heavy-child decomposition of the dyadic forest on the other axis charges a position O(log sample size)=O(H) paths, and its distance-to-anchor groups O(H) levels; these are purely combinatorial. All resulting groups therefore have O(sample size H²) available positions and uniformly bounded private alternation s_0 by the preceding paragraph.

Apply 11-precision's ordered packing lemma (which assumes only marked weights, pairwise small intersections and an alternation bound) on each group. It gives O((sample size/t) H^{C_{V,W}}) representatives of surviving traces. The sampling-and-repair step there uses O(1+ln H) rounds of constant-relative-VC nets on representatives, costing O((sample size/t)(1+ln H)), along with the rectangle net. Taking the cheaper ordinary VC estimate O((L/k)(1+ln(L/k))) in each pool, then summing the sweep pools and doubled trace sizes exactly as in 11-projection gives (2). This is the same ordered packing argument; all three required polynomial ingredients have been replaced rigorously by (3)–(5), bounded monotonicity and definable alternation. Rational or analytic coefficient heights are nowhere assumed.

## 2. Actual 3D ball families covered

A fixed embedded real analytic generalized cylinder X(x,y)=(γ_1(x),γ_2(x),y) on a compact chart gives for a true center (b_1,b_2,b_3) and radius r

    (y−b_3)² < r²−|γ(x)−(b_1,b_2)|².

This is exactly (1), in the fixed analytic spaces span{1,y,y²} and span{1,γ_1,γ_2,|γ|²}, with the axes interchangeable. No approximation, lifting outside the cylinder or proxy signs occur. This includes the ordinary circular cylinder.

A fixed analytic surface of revolution X(z,θ)=(ρ(z)cosθ,ρ(z)sinθ,z), ρ>0 on a compact chart, has exact true ball condition at center (s cosφ,s sinφ,b)

    [(z−b)²+ρ(z)²+s²−r²]/ρ(z) < 2s cos(θ−φ).

The two fixed analytic spaces are span{1,1/ρ,z/ρ,(z²+ρ²)/ρ} and span{1,cosθ,sinθ}, again with no approximation. Thus the same result applies to these actual unrestricted balls. Finite regular charts can be combined by absolute thresholds. Other exact separated comparisons can be treated in the same way; no assertion covers all analytic mixed two-variable embeddings merely because they are analytic.

## 3. Uniform marginal interval thickness gives fixed-law O(R loglog R), even for singular joint laws

Let μ be any fixed Borel probability on one such compact parameter chart, with no density, product or independence assumption within a parameter pair. Suppose either one of its two non-atomic coordinate marginals ν satisfies, for some C,α>0,

    ν([u−ℓ,u+ℓ]) ≤ C ℓ^α  for all u and 0<ℓ≤1.     (6)

This covers many singular laws, in contrast to the preceding area-AC results. For iid actual labels, choose B>4/α. At prefix length m, the probability of some two marginal coordinates within δ_0 m^{−B} is at most C' m^{2−α B}, summable, with fixed δ_0>0 small. Therefore almost surely eventually all prefixes have minimum coordinate gap at least δ_0 m^{−B}, spread H=O(ln(2+m)). Applying (2) to the realized actual stock yields

    τ_k(P_N) ≤ C R[1+ln min(R,C' ln(2+N))],

and in particular O(R[1+ln ln(4+R)]) whenever R≥N^{1/5}. This step includes all thresholds in that range, not only logarithmic k.

To remove the slowly growing R issue, for each dyadic q≥2 set m(q)=ceil(A q^4), A a sufficiently large fixed constant. At this sample size the uniform VC absolute error between μ and the empirical true range frequencies is at most 1/(8q) with probability tending to one exponentially in q²; this follows from the usual VC symmetrization/Hoeffding polynomial trace bound (as also used in 11-projection). Together with (6)'s spacing event, each q has a sample block of size m(q) satisfying both properties with probability at least 1/2, after choosing A large and δ_0 small once. On such a block, (2) gives an actual-label net of size O(q[1+ln ln(4+q)]) which hits **every** μ-range of mass ≥1/(2q), because its empirical count is ≥(3/8)m(q)/q. This proves the same measure-net upper by existence of a good block.

On the single infinite iid sequence, almost surely all sufficiently large dyadic q have these properties in their first m(q) labels: the approximation failure probabilities are summable over q, and the spacing conclusion already holds eventually over all prefixes. For any of the finitely many remaining q, sequential independent blocks of length m(q) eventually yield a good block almost surely (use the probability ≥1/2 and a countable intersection). Thus all such exceptional chosen blocks are contained in the sufficiently long prefixes eventually.

At any large N and R<N^{1/5}, a range of at least N/R actual sample labels has μ-mass at least 1/(2R), by the standard almost-sure uniform VC absolute error O(√(ln N/N)). Choose dyadic q with R≤q<2R (use q=2 if needed). Then μ-mass is at least 1/(2q), and m(q)≤N for all sufficiently large N. If q is one of the exceptional finite cases its chosen good block is already available. The preceding block net is a subset of actual P_N and hits all current heavy ranges. The direct estimate handles R≥N^{1/5}. Consequently for each fixed μ satisfying (6), almost surely simultaneously for ALL k≤N in every sufficiently long prefix,

    τ_k(P_N) ≤ C_μ R[1+ln ln(4+R)].                (7)

The corresponding actual-support measure-net bound holds for every R. The constant is deterministic, though the eventual starting prefix is random. This proves the previous uniform normalized-power anticoncentration conjecture for these fixed analytic separated-ball charts: that hypothesis includes a=0 and vertical plane powers, hence supplies (6) on the physical height coordinate without any area-density assumption.

## 4. A more precise inverse: leading logarithm requires simultaneous extreme marginal crowding

No regularity of either marginal is now assumed. Fix a>0 and put δ_R=exp(−R^a). At a parameter point (x,y), define its marginal local masses

    c_x(x,δ)=μ{|x'−x|≤δ},  c_y(y,δ)=μ{|y'−y|≤δ},
    B_R={(x,y): c_x(x,δ_R)>R^{−10}
                and c_y(y,δ_R)>R^{−10}}.

There is a constant independent of a and R such that for all sufficiently large R,

    H(μ,R) ≤ C R[1+a ln R+ μ(B_R) ln R].           (8)

This is a measure support-net bound (not a claim that both small-scale marginals of arbitrary finite physical 3D point clouds have the same property). It follows by conditioning on a single good finite approximation of the fixed law:

Take n=ceil(A R^4) iid actual labels. Split the sample into an x-good class c_x≤R^{−10}, a y-good class not x-good but c_y≤R^{−10}, and the residual B_R class. For any ordered pair whose first point is x-good, the conditional probability of the second x coordinate within δ_R is ≤R^{−10}. Union over all pairs gives probability O(n² R^{−10})=O(R^{−2}) that either good class has two points at separation ≤δ_R in its chosen coordinate. Ties in good classes are also excluded by this event. Thus simultaneously each has spread H≤C_0+log(1/δ_R)=O(1+R^a) with high probability. Independently of this estimate, with probability tending to one the empirical true range frequencies differ from μ by ≤1/(4R) and the empirical proportion in the fixed measurable B_R is ≤μ(B_R)+1/R. Choose a realization with all properties. Every true μ-range of mass ≥1/R now has at least 3n/(4R) labels, and at least n/(4R) labels in one of the three classes.

Use (2) on each good class at this **absolute** threshold and generic fixed-VC net on the residual class. A class with fewer labels than that threshold is ignored. Their effective inverse fractions are at most 4R n_i/n. The sum of the two good costs is O(R[1+ln(1+R^a)])=O(R[1+a ln R]); the residual cost is O((μ(B_R)+1/R)R[1+ln(2+R)]). Their union consists entirely of actual support labels and hits every μ-heavy true range. This proves (8).

Consequently if h(μ)>0, then for some a>0 and η>0, at arbitrarily large mass-hard R at least η probability mass lies at parameter points for which **both** marginal intervals of radius exp(−R^a) have mass greater than R^{−10}. Choose a small constant relative to h and the constant in (8), then use a sequence realizing a fixed positive fraction of h. This is the fixed-law probability version of a short-precision obstruction: leading logarithmic complexity in these actual separated physical comparisons cannot survive if one marginal is uniformly or typically polynomially dispersed. It does not assert that the corresponding horizontal/vertical neighboring points are the same labels, nor a joint local dimension conclusion. This is why the new smooth-curve counterexample coheres with rather than contradicts the precision mechanism.

## 5. Pointwise local-dimension obstruction, also almost surely for iid

Let the lower local dimension of a marginal ν at its sampled coordinate u be

    d_*(ν,u)=liminf_{ℓ↓0} ln ν([u−ℓ,u+ℓ])/ln ℓ.

Suppose that at μ-almost every parameter point, at least one of its coordinate marginal lower local dimensions is strictly positive. No uniform exponent, comparable density or rectifiable carrier for μ is required. Then

    h(μ)=0,     h_iid(μ)=0 almost surely.            (9)

Indeed d_*>0 gives some α(u)>0 such that ν([u−ℓ,u+ℓ])≤ℓ^{α(u)} for all sufficiently small ℓ. At δ_R=exp(−R^a) this is below R^{−10} eventually. Thus μ(B_R)→0 for every fixed a>0 by dominated convergence. Divide (8) by R ln R and send a↓0, obtaining the measure assertion.

For the iid assertion, partition the full-mass set into countably many measurable pieces on each of which one chosen marginal has a uniform bound ν([u−ℓ,u+ℓ])≤m ℓ^{1/d} for every ℓ≤1/m, with positive integers m,d. Measurability follows by rational interval lengths and monotonicity; enumerate the two coordinate choices and fixed constants, assigning each sample location to its first valid piece. For any normalized restriction to a positive-mass piece, the chosen marginal satisfies (6) uniformly over **every** interval: if the restriction gives the interval positive weight, choose a point u of the piece in it, and bound the entire interval by a centered interval about u of its own length; divide the original bound by the piece mass. For longer intervals enlarge the constant. Hence (7) applies to each conditional law. The iid subsequence of labels of each such piece is itself iid under that conditional law. Take their countable almost-sure intersection and strong laws for their proportions.

For any ζ>0 retain finitely many J pieces of mass ≥1−ζ and give the remaining tail threshold k/2. If a heavy query does not qualify in the tail it has ≥k/2 good labels and so qualifies at threshold k/(2J) in some retained piece. Conditional-prefix (7) gives an actual-label union net costing O_J(R[1+ln ln(4+R)]) for the finite pieces (empty/small pieces can be ignored). Generic VC on the tail costs O((ζ+o(1))R ln(2+R)) with a constant independent of J, because the tail threshold is k/2. This gives the all-prefix zero coefficient after sending the inverse-ratio cutoff to infinity and ζ→0. It uses the actual conditioned labels, not points from an independent idealized law.

These theorems permit one marginal to have atoms away from the good pieces and permit arbitrary correlations between the two coordinates. They do not claim any corresponding result for arbitrary irrational two-coordinate nonlinear maps or arbitrary smooth powers. In particular the newly constructed dimensional-zero hard law is supported on an analytic cylinder but lies outside the positive lower marginal-dimension condition; the example exploits simultaneous super-polynomial precision in both separated coordinates.

## Independent physical controls

The exact analytic comparison is checked on actual rationalized surface-of-revolution and extruded-curve points, with genuine centers and squared-radius signs, including off-axis centers and analytic profile variation. The analytic inequalities, ordered packing extension and probabilistic conclusions are proved above and not inferred from these finite controls.

Exact physical replay: {"checks":38304,"revolutionCharts":4,"extrudedCharts":3,"revolutionPhysicalComparisons":27648,"extrudedPhysicalComparisons":10368,"trueInside":14450,"trueOutside":23202,"trueBoundary":364,"offAxisComparisons":20736,"axialComparisons":6912,"distinctBoundaryRadii":132}. The four actual surfaces of revolution include constant radius, two distinct positive polynomial profiles and a positive rational analytic profile; the three extruded directrices include parabolic, variable-radius rational-circle and higher-degree polynomial examples. All direct squared Euclidean powers match their exact separated expressions, including real boundary equality and large/small off-axis centers. This is an independent check of the physical representation only; the finite and stochastic bounds follow from the proof above.
