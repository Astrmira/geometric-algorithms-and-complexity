# Dimension-free quantile barrier for the entire finite spherical transport model

This is a rigorous upper on the global finite-rare clean-primary coefficient at a0=1/2, allowing arbitrary number of rare types, arbitrary sphere embedding dimension, all low budgets and all directed chord transport. It improves the previous elementary bound 1/2 to

    sup G < 889/2000 = 0.4445

with a uniform strict gap proved by a second nearby rational certificate. The proof derives a necessary differential inequality on the cumulative FIRST-COORDINATE resource spectrum, then gives an exact rational piecewise-linear barrier. No floating numerical integration is used. The known lower L*≈0.39360016 is not yet matched.

This does not bound the fully unrestricted coefficient, because the spherical finite-rare equivalence still assumes clean primaries and finitely many actual mesoscopic rare types. It is a genuine global upper over the entire algebraic sphere model, not a restricted finite-r search.

## 1. Cut by first-coordinate resource quantiles

Use exact spherical max-flow formulation (reciprocal-half-spherical-maxflow-and-scale-separation.md). Low budget D, rare resource masses m_i>0, Σm_i=1−D. Unit sphere positions ω_i with positive first coordinate ξ_i; source/sink and directed edge caps

    A_i=m_i ξ_i/2,
    B_i=2D m_i(1+t_i)/ξ_i,
    C_ij=2m_i m_j(1−ω_i·ω_j)/ξ_i.

We may split a node into any number of coincident clones with positive masses summing to its original mass without changing the maximum flow: clone capacities sum to original capacities, and same-position internal edge capacities are zero. An original feasible flow can be spread between clones in product proportions on every different-node edge, and proportionally on source/sink edges, giving each clone exact conservation. Conversely aggregate clone flows to originals. Thus arbitrary resource quantile cuts, even splitting a boundary atom, give legitimate upper bounds.

Order the nodes by ξ_i (ties arbitrary). For a cut with low-side rare resource M_L and its first-coordinate moment X_L=Σ_low m_i ξ_i, put

    s=D+M_L,     M_S=1−s

for the total source-side high rare resource. Choose the source side to consist of all highest-coordinate nodes, the sink side all lower; write z for the boundary quantile with ξ_i≥z on the source side. Coincident or different-position tied ξ can be split arbitrarily under the cloning observation. Then z>0.

Since ω_i and ω_j are unit and share positive first coordinates,

    1−ω_i·ω_j
      ≤1−ξ_i ξ_j+sqrt(1−ξ_i²) sqrt(1−ξ_j²)
      ≤1−ξ_i ξ_j+sqrt(1−ξ_i²).

For i on source side define f(z)=(1+sqrt(1−z²))/z, decreasing on z∈(0,1]. Hence

    (1−ω_i·ω_j)/ξ_i ≤ f(ξ_i)−ξ_j ≤ f(z)−ξ_j.

This upper remains valid for arbitrary hidden coordinates and any signs of t. Also (1+t_i)/ξ_i≤f(z). The total sink capacities on source side are≤2D M_S f(z); directed cross capacity from source to sink side≤2 M_S [M_L f(z)−X_L]. Add the source caps of low-side nodes, equal X_L/2. Min-cut necessity therefore yields

    G ≤ 2s(1−s) f(z) −(3/2−2s) X_L.                    (CutQuantile)

This inequality depends only on a single scalar quantile, its lower cumulative first moment, and resource fraction s. Directed edges between all distinct scales are allowed; it is not an independent-node bound.

## 2. Turn the cut necessity into a scalar differential inequality

Let Y(s) for s∈[D,1] denote the cumulative first-coordinate moment of the lowest rare mass s−D. It is continuous piecewise-linear in a finite sphere stock, Y(D)=0, nondecreasing with 0<Y'≤1 at all non-breakpoint quantiles, and Y'=z there. At s=1 its value is the total rare first moment, hence the all-source cut gives G≤Y(1)/2.

If D≥3/4 the all-source cap≤1/8 immediately. More strongly D≥1/4 gives cap≤3/8 below the desired upper. Otherwise consider D<1/4 and a fixed proposed coefficient G0>0. If a feasible G≥G0, then (CutQuantile) for almost every s∈(D,3/4) implies

    f(Y'(s)) ≥ [G0+(3/2−2s)Y(s)]/[2s(1−s)].

The decreasing f is inverse on w≥1 to 2w/(1+w²); on w≤1 it imposes no extra beyond Y'≤1. Define the continuous nonincreasing function

    φ(w)=1 if w≤1,  φ(w)=2w/(1+w²) if w≥1.

Then every such stock must satisfy

    Y'(s) ≤ Φ_G0(s,Y(s))
          = φ( [G0+(3/2−2s)Y(s)]/[2s(1−s)] ),         (ODE)

almost everywhere on s∈(D,3/4). Because 3/2−2s≥0 there, the right side is NONINCREASING in Y. The parameter D occurs only in the start point Y(D)=0; the RHS is independent of D. For s>3/4, use Y'≤1, so

    G≤Y(1)/2≤[Y(3/4)+1/4]/2.                           (SourceQuantile)

This converts the outer arbitrary finite sphere-stock optimization into a universal scalar necessary barrier problem. No passage to continuous physical stocks or infinite Gram matrices is needed; the piecewise-linear quantile already represents each finite stock exactly after permitted cloning.

## 3. Exact rational barrier construction

Set

    G0=889/2000,
    N=20000, Q=10^12,
    s_i=i/N, i=0,...,3N/4.

Define exact rational upward samples Z_i by Z_0=0, and for i<3N/4,

    a=s_i, b=s_(i+1),
    c_min=3/2−2b≥0,
    den_max=max_(s∈[a,b]) 2s(1−s)
           =1/2 if 1/2∈[a,b], else max{2a(1−a),2b(1−b)},
    w_i=(G0+c_min Z_i)/den_max,
    M_i=φ(w_i),
    Z_(i+1)=ceil[ Q (Z_i+ M_i/N)]/Q.

All quantities rational, including the exact ceiling; the denominator is positive even for the first interval. Let Z(s) be the linear interpolant. Its slopes≥M_i≥0, and Z(s)≥Z_i on each interval. For any s in the open interval with s>0,

    [G0+(3/2−2s) Z(s)]/[2s(1−s)]
        ≥[G0+c_min Z_i]/den_max=w_i.

Since φ nonincreasing, Φ_G0(s,Z(s))≤M_i≤Z'(s). Therefore Z is an exact global supersolution on (0,3/4) for this RHS.

Any feasible cumulative function Y with G≥G0 has Y(D)=0≤Z(D), and obeys the ODE inequality. Because Φ is nonincreasing in its second argument in the entire domain, comparison shows Y(s)≤Z(s) for all s∈[D,3/4]. For completeness, on the set where Y>Z its almost-everywhere derivative difference is

    (Y−Z)'≤Φ(s,Y)−Φ(s,Z)≤0.

The positive part, absolutely continuous, cannot increase from zero. This proves comparison without a numerical differential-equation approximation or an unestablished Lipschitz constant near s=0. Starting the barrier at 0 controls every D.

## 4. Exact resulting rational certificate

The supplied independent integer/Fraction verifier executes all 15,000 upward steps, with no floating point, and gives

    Z_(3N/4) = 638777570363 / 1000000000000.

Consequently if a sphere stock had G≥G0, SourceQuantile and comparison would imply

    G ≤ [Z_(3N/4)+1/4]/2
      =888777570363 / 2000000000000
      =0.4443887851815 < 889/2000 = G0,

contradiction. Thus every finite rare sphere-model stock has G<G0. This establishes a global strict pointwise bound but does not automatically give a strict bound on the SUPREMUM solely from that contradiction. To ensure a uniform strict supremal separation, repeat the same rational certificate at

    G1=44449/100000 = 0.44449.

The exact verifier also records its final Z and verifies [Z+1/4]/2<G1. Therefore every feasible G<G1, so the supremum is ≤G1<G0. In particular the exact finite-rare coefficient over arbitrary finite r is at most 0.44449. The value 0.4443887851815 above is the conditional contradiction bound at threshold G0; it is NOT asserted as an unconditional bound for every smaller actual feasible G.

This is a reproducible finite rational certificate for a universal continuous quantile inequality, not a finite-stock search. Infinite number of possible sphere/resource stocks is covered by the cloning, min-cut, and comparison arguments. One may further optimize or refine the analytic cut inequality; even the exact scalar ODE bound is a relaxation and not expected to be sharp at the known lower.

## 5. Scope and significance

We now have a rigorous global finite-model interval from approximately 0.39360016 to 0.44449, independent of rare type count, actual hidden covariance dimension, outer low budget and signed flow optimization. The new obstruction is genuinely distribution-free and exposes a cumulative resource inequality:

    flow ≤ explicit function of lower cumulative ξ-mass and the local rank quantile.

It is weaker than the conjectured sharp coefficient because it estimates transverse sphere alignment and donor inverse moment only by the boundary ξ. Sharper angular cut potentials or a stronger cumulative moment/transport law may close that gap. The estimate pertains to the exact clean-primary finite-rare sphere model, not yet the unrestricted A5 coefficient.