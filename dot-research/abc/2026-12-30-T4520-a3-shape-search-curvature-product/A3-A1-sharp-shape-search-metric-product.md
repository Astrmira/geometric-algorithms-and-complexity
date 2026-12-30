# A3/A1: shape-versus-search metric curvature product, sharp for actual norm navigation

## 1. The theorem

Retain the preceding off-level band setting in a reference Euclidean space: a finite stock P, minimum reference separation h, and C² shape function f with μ_f I≼∇²f≼L_f I and actual level spread δ=max_P f−min_P f, where 2δ<μ_f h². Define the shape factor
    K_f = L_f/(μ_f−2δ/h²).
The preceding level/band results prove all sites are exposed hull vertices, and at source x every target direction a=p−x has a positive actual incident-edge representation
    a=Σ_y α_y a_y, a_y=y−x, α_y≥0,
    S=Σ_y α_y||a_y||_2²≤K_f||a||_2².                   (1)
(In the common-level case δ=0, K_f=L_f/μ_f.)

Now the SEARCH metric need not be the reference Euclidean one. Let ||v||_g be an even norm and g(v)=||v||_g²/2 its squared potential, C² away from 0, with uniform reference Hessian bounds
    μ_g I ≼ ∇²g(v) ≼ L_g I  (v≠0),   0<μ_g≤L_g.
Define the product
    T = (L_g/μ_g) K_f.
Greedy comparisons below are exactly the original requested norm ||·||_g, on the original actual sites. No renormalization or metric substitution is done.

- If T<2, the actual hull 1-skeleton strictly navigates every ordered site pair in this norm. Some incident neighbor y of x has
      ||x−p||_g²−||y−p||_g² ≥ (2/T−1)||y−x||_g².
- Every strict greedy sink for any external query q in this norm has distance at most T/(2−T) times its actual nearest-site distance in the SAME norm.
- If h_g is the minimum intersite g-norm distance, all greedy runs reach the unique nearest site p whenever ||q−p||_g<h_g(2−T)/2.
- At T=2 the strict site-to-site result holds whenever L_g>μ_g OR L_f>μ_f. If both are isotropic, the off-level band endpoint can have a genuine tie dead end. External approximation is universally unbounded at T=2.
- These constants and transitions are all sharp over the indicated class: opposite-axis quadratic shape and quadratic search potentials already attain the limits; true four-point examples fail for T>2, and the doubly isotropic band endpoint fails by a tie. This does not require an intrinsically nonquadratic norm for sharpness, but the positive theorem genuinely covers smooth uniformly strongly convex nonquadratic norms.

The condition may be evaluated in any common chosen reference inner product (then h and the Hessian bounds are in that reference). It is a sufficient geometric condition and sharp over its specified parameter class, not a claim that their product is the exact condition for each particular f,g,stock. For fixed quadratic forms one may instead use the search metric as reference and apply the earlier shape theorem directly to the relative Hessian; this may be strictly tighter than a poorly chosen global product.

## 2. Norm smoothness facts and site progress

Because g is a degree-two homogeneous even differentiable function away from zero, Euler's identity gives ∇g(v)·v=2g(v), and ∇²g(v)v=∇g(v) for v≠0. Its gradient extends continuously to zero with ∇g(0)=0, by homogeneity and compactness on the unit sphere. The uniform Hessian bounds imply for all u,v
    g(u)+∇g(u)·v+(μ_g/2)||v||_2² ≤ g(u+v)
                                 ≤ g(u)+∇g(u)·v+(L_g/2)||v||_2².
Indeed integrate the Hessian along the chord; if it passes through 0, split at that single point and use continuity of the gradient. The same inequalities at u=0 yield
    μ_g ||v||_2² ≤ ||v||_g² ≤ L_g ||v||_2².
The norm is not assumed to be induced by an inner product.

For actual target p and source x≠p, write a=p−x. The upper Taylor bound for g at x−p=−a gives each incident squared norm progress
    Δ_g(y)=2[g(x−p)−g(y−p)]
          ≥ −2∇g(−a)·a_y−L_g||a_y||_2².
Multiply by the nonnegative coefficients in (1) and sum:
    Σ α_y Δ_g(y) ≥ 4g(a)−L_g S
                  ≥ 2μ_g||a||_2²−L_g S
                  ≥ (2μ_g/K_f−L_g) S.
For T<2 this final coefficient is positive; some used incident edge has
    Δ_g(y) ≥ (2μ_g/K_f−L_g)||a_y||_2²
           ≥ (2/T−1)||a_y||_g².
Strict navigation follows by finite strict-distance descent.

At T=2, suppose all incident edges have nonpositive progress. Then every inequality in the preceding summed chain is equality. In particular ||a||_g²=μ_g||a||_2² and all positively used chords saturate their g upper Taylor inequality at −a. Because g is C² at −a≠0 and the Hessian bounds hold, equality in the integral for the latter implies ∇²g(−a)a_y=L_g a_y for every α_y>0. Euler's differentiated identity and the former equality imply a^T∇²g(a)a=μ_g||a||_2², so ∇²g(a)a=μ_g a by the PSD lower bound. Evenness gives ∇²g(−a)=∇²g(a). Summing the active edge identities gives ∇²g(−a)a=L_g a, a contradiction if L_g>μ_g. (If one chord hits the point 0, equality still forces its upper Hessian equality at the nonzero starting point, where it is continuous. If y=p is a neighbor, strict progress is immediate anyway.)

If L_g=μ_g, then g=μ_g||v||_2²/2 globally from its two radial quadratic bounds, so the metric is merely a uniform scale of Euclidean. The previous f-band equality argument proves strict progression at T=K_f=2 when L_f>μ_f; if both curvature ratios are one, the earlier true band-width endpoint tie example applies. This precisely separates the strict endpoint from the impossible one.

## 3. External norm queries and near-site radius

At any strict greedy sink x for q, each incident neighbor y has g(y−q)≥g(x−q). The upper Taylor bound therefore yields
    −∇g(x−q)·a_y ≤ (L_g/2)||a_y||_2².
Summing with (1), and applying the lower Taylor bound to p−q=(x−q)+a, where p is any actual nearest station to q in g-norm, gives
    ||x−q||_g²−||p−q||_g²
      ≤ −2∇g(x−q)·a−μ_g||a||_2²
      ≤ L_g S−μ_g||a||_2²
      ≤ (T−1)||a||_g².
Here T≥1 and we used ||a||_g²≥μ_g||a||_2². With X=||x−q||_g, Y=||p−q||_g, the norm triangle inequality gives
    (X−Y)(X+Y)≤(T−1)(X+Y)²,
so (2−T) X≤T Y; this proves the actual external factor when T<2, including exactness if T=1 or Y=0. Exact strict greedy descent always ends at some finite sink.

For the near-site claim, condition Y<h_g(2−T)/2 implies Y<h_g/2, making p uniquely nearest. Any x≠p sink would satisfy X≥h_g−Y by triangle inequality, and the factor yields h_g−Y≤TY/(2−T), contradictory. This proof needs no Euclidean line-crossing or projection property for the search norm.

## 4. Exact opposite-axis sharp construction

Rescale reference h to one. Fix μ_f,L_f,δ as in the theorem and set A_f=μ_f−2δ>0. Use the actual planar quadratic shape and search potentials
    f(u,z)=(μ_f u²+L_f z²)/2,
    g(u,z)=(L_g u²+μ_g z²)/2.
Their curvature axes are opposite. These are true positive definite quadratic potentials with the stipulated Hessian bounds; g is the associated ellipsoidal norm squared divided by two. The construction from the preceding band packet makes all claims sharp for this parameter product, with the *actual search metric* now g.

For small v>0 put u=√(1−v²) and
    b=[A_f+(L_f−μ_f)v²]/(2L_f v),
    x=(0,−b), p=(0,b), y±=(±u,−b+v).
These four physical points form a strictly convex quadrilateral, have true minimum reference separation one, and have true f level spread δ exactly. The only hull neighbors of x are y±. Let their squared search-norm chord length be
    E = L_g−(L_g−μ_g)v².
Their actual squared g-progress for target p is
    Δ_g = 4 μ_g b v − E
         = 2 μ_g[A_f+(L_f−μ_f)v²]/L_f − E.
Consequently Δ_g/E→2/T−1 as v→0. If T>2 choose v small, giving strict failure at both neighbors of x. At T=2 with nontrivial curvature ratio, the finite Δ_g is positive but its ratio to E tends to zero, agreeing with strict navigation without a positive uniform margin. If μ_f=L_f and μ_g=L_g and T=2, Δ_g=0 exactly for both, giving genuine tie failure.

For external sharpness let q=(0,β b) with
    β+1 = E/(2 μ_g b v)
         = L_f E / [μ_g(A_f+(L_f−μ_f)v²)].
This makes x a strict-descent sink with its two neighbor distances tied. The coefficient β+1→T. For 1<T<2 and sufficiently small v, 0<β<1, p is uniquely nearest, and the actual norm distance ratio is (1+β)/(1−β), tending to T/(2−T); the common vertical scaling √μ_g cancels. A tiny decrease of β makes both neighbor inequalities strict (and keeps the same limit). At T=2 with a nontrivial curvature ratio, β<1 but tends to one, giving unbounded ratio. At the doubly isotropic T=2 band endpoint β=1, and using q slightly below p instead gives a strict sink on this fixed stock with arbitrarily large external ratio. This proves sharpness over the parameter class, including exact h and δ, without appealing to a different normalizing distance.

There is no claim that a shape f adversarially aligned with g must always occur; the examples certify the universal condition cannot be improved across all such shapes.

## 5. Genuine nonquadratic norm controls

For a concrete nonquadratic metric, write s=||v||_2² and a=v_1, and for v≠0 take
    g(v)= (s + ε a^4/s)/2,     g(0)=0.
It is even, degree-two homogeneous and C² away from zero. To check positive definite uniform curvature, put h=a^4/s. Direct differentiation gives
    ∇²h = 12a²/s e1 e1ᵀ
           −8a³/s²(e1 vᵀ+v e1ᵀ)
           −2a⁴/s² I
           +8a⁴/s³ v vᵀ.
Using |a|≤||v||, the four operator-norm bounds are 12,16,2,8, so ||∇²h||≤38. Thus μ_g=1−19ε, L_g=1+19ε are valid. Choose ε=1/100, so μ_g=81/100,L_g=119/100. The sublevel g≤1/2 is convex by uniform strong convexity, centrally symmetric and bounded with interior; its Minkowski gauge is exactly sqrt(2g) by homogeneity and hence is a genuine norm. It is not quadratic (the a^4/s term is not a quadratic form in dimension≥2). All squared distances for rational physical coordinates are exact rational numbers.

The replay independently computes actual convex-hull facets of rational physical samples on spheres and mildly eccentric ellipsoids, and evaluates all site margins and external sink bounds for this nonquadratic norm with the stated analytic curvature enclosure; it also evaluates the sharp opposite-axis quadratic examples with actual h, spread, and g-distances. These are true metric controls, not numerical verification of Hessian bounds or merely a transformed Euclidean graph.

The theorem is separate from general noncrossing length approximation and index implementation benchmarks.

Default exact replay: {"nonquadStocks":48,"metricSharp":51,"nonquadRows":2400,"nonquadSinks":576,"metricTies":3,"asserts":16605,"stocks":99,"facets":924,"edges":1170,"GPchecks":4885,"rows":2796,"quantProgress":2616,"externalQueries":606,"externalSinks":636,"sharpRatio":33,"siteFailures":15,"endpointUnbounded":18}. 48 true nonquadratic norm stocks, 51 actual sharp opposite-axis quadratic metric stocks. No numerical differentiation or assumed exact norm order is used in the replay.
