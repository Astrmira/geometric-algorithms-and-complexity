# Exact balanced two-simplex cutoff for complete mandatory graphs in sufficiently large dimension

## Theorem

Let N=d+2, m=floor(N/2), n=ceil(N/2), as in the preceding asymptotic Radon theorem. Define

    b_p = sqrt(2p/(p−1)),
    f_p(k) = [(b_p−k)²−1]/(1−k²),   p≥2.

For every sufficiently large N there is a unique k_N∈(0,2/N) with

    f_m(k_N) f_n(k_N) = 1.

Then the exact complete-mandatory cutoff is

    Λ_d = 1/k_N.

In particular an ordinary Euclidean stock of d+2 sites with every directed arc individually mandatory exists iff λ<Λ_d (λ>1) for all sufficiently large d. At λ=Λ_d it does not exist; for λ≥Λ_d the maximum complete-mandatory stock size is exactly d+1. The lower construction is two balanced orthogonal regular simplices, but their radii are optimally **allowed to differ**. For even N, equality of radii suffices and the cutoff agrees with the explicit formula of the previous proof. For odd N the root of the displayed product is the exact formulation. The result does not assert that all optimizing geometric stocks are unique or classify finite small dimensions. The sufficiently-large threshold is absolute; a numerical smallest dimension is not claimed.

This strengthens the previous asymptotic Λ_d=N/√2+O(1) by an exact finite expression in the asymptotically large-dimensional regime. The argument is a Radon-weight Jensen rigidity, rather than a perturbation estimate of the cutoff alone.

## Per-source Radon halfspace average

Retain a Radon partition of N distinct sites if the stock is completely mandatory. As in the prior proof, translate the common weighted centroid to 0. Let group sizes be M,K with M+K≤N, weights α_i and β_j, weighted squared norms A₂ and B₂. Write k=λ⁻¹, δ=1−k². Passing to a substock preserves each actual private query. Restrict attention to k≤2/N; if k>2/N, the claimed obstruction upper λ≤1/k_N already follows once k_N<2/N.

The earlier triangle necessity and variance identity give τ≤4k≤8/N, A₂,B₂∈[1/2−τ,1/2], and S_A+S_B=Σα_i²+Σβ_j²≤2τ after normalizing max pair distance to 1. Thus for sufficiently large N both groups have at least two sites, both weighted squared norms are positive, and η=B₂/A₂ and its reciprocal lie in [1/2,2].

For a particular source s in group A write a=α_s∈(0,1), u=||s||²/A₂≥0. The necessary halfspace inequality for every true private arc s→i in A is

    (1+k²)||s||²−δ B₂−2s·i < 2k||i−s||||s||,

with the zero-normal case also trivial as in the preceding Radon proof. Multiply by α_i over i≠s and sum, using Σ α_i x_i=0, then divide by A₂(1−a). By Cauchy–Schwarz on these conditional weights and the identity Σ_i α_i||i−s||²=A₂+||s||², we obtain

    [2/(1−a)−δ] u−δ η < 2k sqrt[u(1+u)/(1−a)].

This is a separate inequality at every source in A, not an average across arbitrary sources. The analogous statements for B exchange η with 1/η.

## A strict Jensen inequality for Radon weights

Set v=1−a and C=2/v−δ. For a∈(0,1), η>0 and 0<k<1, the function

    F(u)=C u−δ η−2k sqrt[u(1+u)/v],   u≥0

is convex (sqrt[u(1+u)] is concave on u≥0), negative at 0, and tends to +∞. The latter follows from C>2k/√v: multiply by v and observe 2−δv>0 and

    (2−δ v)²−4k² v = 4a+δ² v²>0.

Thus F has a unique positive zero u_+(a), and F(u)<0 iff u<u_+(a). Squaring its defining equality gives a quadratic of leading coefficient 4a+δ² v². The larger root is the positive zero of F (it is above δη/C, where F<0). Its exact formula is

    u_+(a) =
      v [δ η (2−δ v) + 2k²
         +2k sqrt(δ η [2+δ v(η−1)]+k²)]
      /(4a+δ² v²).

Define g(a;k,η)=a u_+(a) by this expression, continuously extended to a=0,1. The radical is positive and denominator bounded away from zero uniformly for a∈[0,1], η∈[1/2,2], and k in a sufficiently small fixed neighborhood of 0. Consequently g and its first two a derivatives are continuous jointly on this compact parameter set. At k=0,

    g(a;0,η)=η a(1−a)/(1+a),
    ∂²g/∂a² = −4η/(1+a)³ ≤ −1/4,

uniformly in the displayed ranges. By uniform continuity there exists an absolute k₀>0 for which g is strictly concave on all a∈[0,1] whenever 0≤k≤k₀ and η∈[1/2,2]. This is an existence of a uniform parameter neighborhood, not an asymptotic replacement of the actual function by its k=0 value.

For all sufficiently large N, the regime k≤2/N lies wholly inside this neighborhood. The true per-source constraints therefore give

    1 = Σ_s α_s u_s < Σ_s g(α_s;k,η) ≤ M g(1/M;k,η) = u_+(1/M).

The strict inequality follows from every arc's open bad-ball requirement and positive weights; Jensen itself need not be strict. Since F(u)<0 precisely below the positive root, this implies F(1)<0 at a=1/M. Substituting and rearranging gives

    ((b_M−k)²−1)/(1−k²) = f_M(k) < η.

Likewise the B group gives f_K(k)<1/η. Hence f_M(k)f_K(k)<1 whenever these factors are positive. For sufficiently small k both are uniformly positive for all integers p≥2.

## Balancing the group sizes exactly

With x=1/(p−1)∈(0,1], write

    f_p(k)=C(x,k)/(1−k²),
    C(x,k)=1+2x+k²−2k sqrt(2(1+x)).

For k sufficiently small the expression is positive uniformly for x∈[0,1]. Let H(x,k)=log[C(x,k)/(1−k²)]. Then as a function of p≥2, its derivative is −x² H_x and its second derivative is

    x³(2 H_x+x H_xx).

At k=0, H_x=2/(1+2x)>0 and

    2 H_x+x H_xx = (4+4x)/(1+2x)²>0,

with uniform positive minima on x∈[0,1]. Continuity on this compact interval implies both remain strictly positive uniformly for all sufficiently small k≥0. Thus log f_p(k) is strictly decreasing and strictly convex in the real size variable p≥2. For fixed integer sum, a convex function's two-term sum is minimized by as balanced a split as possible (move one unit from larger to smaller until their difference is ≤1). Increasing the sum to N can only decrease that minimum. Therefore

    f_M(k)f_K(k) ≥ f_m(k)f_n(k),

where m=floor(N/2) and n=ceil(N/2). This bound also covers affine dependences whose support omits some of the N sites.

For each p≥2,

    d f_p/dk = −2 b_p (1−b_p k+k²)/(1−k²)² < 0,

because b_p≤2 and k<1. For sufficiently large N the two balanced factors are positive on k∈[0,2/N], with product >1 at k=0. At k=2/N, expand m,n=N/2+O(1):

    f_m(2/N)=1−4(√2−1)/N+O(N⁻²),
    f_n(2/N)=1−4(√2−1)/N+O(N⁻²).

Thus product <1 there. It is strictly decreasing on this interval, so exactly one root k_N exists. Complete mandatory status would imply f_m(k)f_n(k)<1, hence k>k_N. In particular λ≥1/k_N is impossible for N sites, and for any larger stock by restriction to N sites.

## Exact geometric lower construction with optimally different radii

Let two centered regular simplices A,B of sizes m,n occupy orthogonal subspaces, with arbitrary positive squared radii A₂,B₂ and ratio η=B₂/A₂. Their within squared side lengths are

    ell_A² = 2m A₂/(m−1)= b_m² A₂,
    ell_B² = 2n B₂/(n−1)= b_n² B₂.

All cross squared distances are A₂+B₂. To keep every cross arc individually mandatory using q at its target, it suffices to impose

    1/(1+2/(n−1)) ≤ η ≤ 1+2/(m−1).

These are exactly A₂+B₂≤ell_B² and ≤ell_A², respectively. At the cross target, all remaining sites of source's group have the same distance as source, and every other site of target's group has at least that distance.

For a within-A arc s→i, its open bad ball center is q_c=(1−L)s+L i, radius kL ell_A, with L=1/δ. Averaging the other-group sink inequalities gives q·s≥(A₂−B₂)/2. The projection of q_c onto this halfspace is q*=q_c+(Δ/A₂)s, where

    Δ = L A₂ m/(m−1) −(A₂+B₂)/2 >0.

Here Δ>0 follows from the upper cross bound η≤1+2/(m−1) and L>1. All B inequalities hold with equality after projection. For any other A vertex j≠s,i,

    q*·(s−j)
      = [m/(m−1)] [(A₂−B₂)/2 + L A₂/(m−1)] >0,

using the same cross bound. So q* lies in the complete retained sink polyhedron and its distance Δ/sqrt(A₂) is exactly the minimum distance from q_c to that polyhedron. The arc is mandatory iff Δ/sqrt(A₂)<k L ell_A, equivalently

    f_m(k)<η.

Analogously all within-B arcs mandatory iff f_n(k)<1/η. This proves the exact geometric characterization under the displayed cross bounds, including strict failure at tangency.

For k just above k_N (and still below 2/N), f_m,f_n>0 and f_m f_n<1, so (f_m,1/f_n) is a nonempty open interval. It intersects the interior of the cross-allowed interval: f_m(k)<f_m(0)=1+2/(m−1), and 1/f_n(k)>1/f_n(0)=1/(1+2/(n−1)), by the strict monotonicity of f. Choose η strictly in the intersection. The two real orthogonal simplices, of total dimension m+n−2=d, then have every directed arc individually mandatory. By monotonicity in λ, the same existence holds for every k>k_N: choose some k' between k_N and min(k,2/N), whose actual private bad query remains bad as λ decreases to 1/k. At k=k_N strict within-group inequalities cannot both hold, consistent with the arbitrary-stock Jensen upper.

For even N, m=n, the equation is f_m(k_N)=1, giving the same exact threshold as the equal-side orthogonal-simplex construction. For odd N the two factors differ and an unequal optimal radius ratio is generally needed at the cutoff. The expression f_m f_n=1 can be expanded into a cubic with algebraic coefficients, so the root is a finite exact characterization rather than an algorithmic search.

## Scope

This is a true exact finite expression for all sufficiently large dimensions; the required parameter neighborhoods exist by explicit smooth compactness with strict uniform inequalities and are independent of N. No unproved conjecture of global geometric symmetry was used. The argument does not determine the smallest dimension for which the conclusion holds, nor the maximum complete stock size below the transition, nor the general minimum total ANN edge count. The prior exact high-λ size plateau, collective per-source packing rate, and global exponential storage lower are separate scopes.
