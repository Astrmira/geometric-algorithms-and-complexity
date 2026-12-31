# Curved query workloads: dimension-free bounded-radial-aspect ANN degree by convex support approximation

At a physical source 0 in R^d, let the allowed query directions be the image of a supplied C² curve u:[0,L]→S^{d−1}, with real parameter length L, speed bound ||u'(t)||≤M and second derivative bound ||u''(t)||≤K. Unit speed is the special case M=1. Allowed actual query radii are arbitrary nonnegative, or any subfamily thereof. Let κ=1/λ∈(0,1), δ=1−κ². A selected outgoing set has the external λ-sink property when it strictly improves every actual query q for which some original physical site p satisfies ||q−p||<κ||q||.

Invert all nonzero physical sites to w=p/||p||². Group them into the B occupied dyadic inverse-radius ranges R≤||w||<2R; if nonempty, one can take the smallest inverse radius R₀ and powers of 2 times R₀. In particular B≤1+floor(log₂(R_max/R_min)), which is the same aspect ratio as that of the original nonzero physical distances from the source. A source with no other site has degree 0.

## Theorem

There exists a set of actual original outgoing neighbors with valid external λ-sink coverage over the entire curved workload, of degree

    ≤ B * [3 max(1, ceil sqrt[(16 L M+8 K L²)/δ]) + 1].

The bound is independent of ambient dimension, even when the curve's linear span is the entire ambient space. It is constructive with O(n * N * [1+log(2+N)]) exact real-arithmetic support/derivative evaluations for n original nonzero sites and N=max(1,ceil sqrt[(16LM+8KL²)/δ]), assuming the supplied real curve and derivative are available at queried parameters. There is a slightly smaller 2N anchor bound if analytic quantile locations are directly available. The theorem does not provide a dimension-independent bound without the source-local occupied radial shell count, nor does it measure latency, recall, or graph traversal length.

### 1. True strict geometric badness gives a uniform additive support slack on each radius ring

For q=ℓu(t), ℓ>0, an actual inverted w of norm r and score s=u(t)·w makes the source truly bad iff the threshold h=1/(2ℓ) satisfies

    δ r² − 4 h s + 4 h² < 0.

Consequently s>0, c=s/r>sqrtδ, and

    h < g_w(t) := [s+sqrt(s²−δr²)]/2
               = s − δ r/[2(c+sqrt(c²−δ))]
               ≤ s − δ r/4.

The last inequality uses c≤1 and the square root ≤c≤1. For an occupied ring R≤r<2R, its upper bad threshold is therefore at most s−η with η=δR/4. The ring's exact support envelope is f(t)=max_{w in ring} u(t)·w. It suffices to select actual ring sites with envelope f_S(t)≥f(t)−η for every t: for an actual bad query represented by w in this ring, f_S≥s−η≥g_w>h. Such a selected actual w strictly accepts the query by 2q·w>1, equivalent to strict improvement in original Euclidean distance. In particular equality in the additive approximation error is safe because the actual badness inequality is open. Query 0 is never bad.

### 2. A univariate convex envelope from arbitrary-dimensional supports

For each ring add the same quadratic b(t)=KR t² to each score f_w(t)=u(t)·w. Each new function F_w(t)=f_w(t)+b(t) is convex, since f_w''=u''·w ≥−2RK. The maximum H(t)=max_w F_w(t) is convex on the closed parameter interval. It is finite and continuous, with finite one-sided slopes on that interval. Its endpoint derivative variation V satisfies

    A=H'_+(0),  B₁=H'_−(L),  V=B₁−A≥0,
    V≤4RM+2RKL.

In fact F_w'(t)=u'(t)·w+2KRt with ||w||<2R, and all active slopes at 0 lie in [−2RM,2RM] while those at L lie in [−2RM+2RKL,2RM+2RKL].

At an interior or left endpoint anchor a, choose an actual active ring site w(a) with the greatest derivative F_w'(a) among all active sites. The right derivative of the finite maximum is exactly this maximum active derivative: inactive sites have strictly smaller value at a and by continuity cannot dominate arbitrarily close to a unless they become active there; for each active site Taylor's differentiability gives its one-sided derivative, and maximum of finitely many such first-order expansions gives the stated right derivative. At right endpoint L choose any active site. The analogous minimum active derivative is H'_−(a) when applicable.

For a cut interval [a,b], selected w(a) obeys the convex tangent lower bound

    F_{w(a)}(t) ≥ H(a)+H'_+(a)(t−a).

By monotonicity of one-sided derivatives of convex H, H(t)−H(a)≤H'_−(b)(t−a) for every t∈[a,b]. Therefore

    H(t)−F_{w(a)}(t)
       ≤ (b−a) [H'_−(b)−H'_+(a)].                      (1)

This exact formula is crucial at derivative jumps: one uses the derivative on the interval's interior side at each endpoint, not a slope from outside that interval. Common b cancels from H−F_w, so (1) is the desired original support-error estimate.

### 3. Quantile and length cuts with exact endpoint handling

If L=0, one actual maximal site in each ring suffices. If V=0, H is affine, and the left anchor gives exact support everywhere. Otherwise choose integer N≥1 with N²≥LV/η. Include the N+1 uniform parameter cuts iL/N, i=0,...,N. For each of the N−1 levels ell_j=A+jV/N, take the first parameter tau_j where the monotone right derivative D(t)=H'_+(t) reaches or exceeds ell_j, defining D(L)=B₁ for this purpose.

The derivative is right-continuous before L, as a finite convex function's right derivative (including the left endpoint with finite one-sided slope). Its left-limit at any positive t is H'_−(t). This also follows here from the finite active-function derivative description. Each tau_j is well defined as the infimum of a nonempty monotone superlevel set. A derivative jump can cross multiple levels at the same parameter; duplicate cuts are counted only once.

In an open interval (a,b) between all cuts, no quantile lies strictly inside. Thus its interior derivative variation H'_−(b)−H'_+(a)≤V/N: if larger, some level ell_j would lie strictly between these two endpoint derivatives. Right continuity at a and the left limit at b then give a crossing tau_j strictly between a and b, a contradiction. Since b−a≤L/N, (1) is at most LV/N²≤η. This proves the exact support-error bound with at most 2N anchors, always selecting actual sites.

### 4. Constructive version using only finite exact slope bisections

There is no need to compute potentially nonalgebraic quantile locations. For each level ell_j, use monotone bisection on [0,L] with evaluations of D. Maintain lo≤tau_j≤hi, beginning with lo=0, hi=L. If D(mid)≥ell_j replace hi by mid, else replace lo by mid. Stop once hi−lo≤η/V, and include BOTH bracket endpoints rather than a single approximate quantile. D(L)=B₁ and D(0)=A as before, and for an interior midpoint exact active-slope evaluation is available.

Add these bracket endpoints to the N+1 uniform cuts. Consider any interval [a,b] of the combined ordered cuts. If no quantile lies strictly inside its interior, its derivative variation is ≤V/N exactly as above and its length ≤L/N. If some tau_j lies strictly inside, then the entire cut interval is contained in that quantile's bracket: both bracket endpoints are among the global cuts and neither can lie strictly inside the interval. Hence its length ≤η/V, with interior derivative variation at most V. Both cases give (1)≤η, regardless of overlapping brackets, endpoint equality, repeated cuts, or jumps. All queried anchors are actual real parameters whose active physical stock site is returned.

There are at most (N+1)+2(N−1)=3N−1 distinct cuts and selected sites (duplicate sites can be retained just once). A bracket requires at most max(0,ceil(log₂(LV/η))) bisections, hence O(log(2+N)) when N²≥LV/η. Evaluating H and its exact one-sided derivative at a supplied t requires a scan of the ring, maximizing score first and derivative among exact ties second. Sorting and deduplicating parameter cuts costs O(N log(2+N)) real comparisons; the dominant support scans use O(n_R N[1+log(2+N)]) score/derivative evaluations for ring size n_R. No efficiency of evaluating an arbitrary black-box curve itself is implied. The uniform N displayed in the theorem indeed works because

    LV/η ≤ [16LM+8KL²]/δ.

Taking the union of the independently selected actual sites from the occupied rings gives the stated bound; for a bad query, it is enough that the ring containing one true bad target contributes one improving site. Exact other rings' scores need not be compared to choose it. The overhead in the theorem's anchor count is a loose bound including constant and zero-length cases.

### 5. Sharp δ-exponent when the curve includes a regular segment and B is bounded

If the C¹ curve has a nonzero derivative anywhere (one-sided at a domain endpoint suffices with a neighboring regular segment), there is a small interval and a fixed unit vector v whose projection derivative v·u'(t) is bounded below by some a>0 there, by continuity. Thus chord distance, and hence spherical angular distance, between two parameters in this interval is at least a times their parameter separation. In particular one can take angularly >α-separated directions within the supplied curve with count Ω(α^(−1)) as α↓0, where α=acos[(1+κ)/2] is the exact equal-radius mandatory separation from query-direction-arc-law.md. Place these unit directions themselves as original physical sites. All are in one inverse-radius ring. Private radial queries near their own bad threshold make each neighbor individually mandatory, because their cross scores are strictly smaller than (1+κ)/2. These queries are allowed whenever every radius on the supplied directions is permitted.

Since α=Θ(sqrtδ) as δ↓0, the lower is Ω(δ^(−1/2)) for each fixed regular curve. For a fixed bounded B, M,K,L, the upper is O(δ^(−1/2)), giving the sharp exponent (constants can depend on the supplied curve and B). A constant curve has exact nonempty worst degree 1 by the single-ray support rule, independently of B. No universal matching dependence on B is claimed.

### 6. Optional exact extension to parameter curves with bounded total derivative variation

The same construction works for a continuous absolutely continuous unit curve u whose first derivative has a bounded-variation representative and is essentially bounded in norm by M; take finite one-sided derivative limits at endpoints and jump points. Let μ=|D u'| be its finite total variation measure on (0,L), with total mass C. For a ring replace the common quadratic convexifying term by

    b(t)=2R ∫_{(0,L)} (t−s)_+ dμ(s).

The distributional second derivative of u(t)·w is the scalar signed measure w·D u', bounded below by −||w||μ≥−2Rμ. Since b''=2Rμ as measures, each continuous F_w=u·w+b has nonnegative second derivative as a measure and is convex (equivalently its derivative is nondecreasing). Its one-sided derivatives exist and their absolute bounds follow from the original one-sided speed and 0≤b'≤2RC. The finite-max right derivative is the largest active right derivative by the same finite one-sided expansion; the convex interval proof remains unchanged. Thus V≤4RM+2RC and the anchor bound uses

    N=max(1, ceil sqrt[(16LM+8LC)/δ]).

This includes finitely many piecewise-smooth corners, whose tangent jumps contribute to μ. Constructive slope scans in this extension assume access to the one-sided derivative and cumulative μ (or its scalar one-sided convexifying derivative); the theorem is otherwise existential. It does not assume that a learned or sampled curve has the required global BV certificate.

This is a deterministic source-local geometric coverage theorem for a provided curved query-direction support and provided actual stock. It does not prove that an unknown query workload has bounded curvature/aspect, that all graph vertices can share one selected neighborhood, that approximation preserves exact greedy/beam traversal, or that the resulting graph improves actual wall-clock performance.