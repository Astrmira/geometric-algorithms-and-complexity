# The terminal intrinsic p-Čech phase counts every nonconstant harmonic mode

## Abstract finite-rank homogeneous kernel theorem

Let X be a nonempty compact metric space with full-support probability ω. Suppose a continuous real symmetric distance-power kernel has a finite expansion

  d(x,z)^p = A + ∑_{j=1}^N λ_j f_j(x) f_j(z),

where A>0 is constant, λ_j ≠0, and the f_j are continuous real functions orthonormal in L²(ω), with each having zero mean. Assume N≥1. Write Φ(x)=(f_j(x)) and moment y(μ)=∫Φ dμ∈R^N. Define the intrinsic p-Čech radius power g(μ)=min_{z∈X}∫d(x,z)^p dμ(x).

There is c>0 such that, for the full Radon probability space and its finite-support subspace alike:

- strict sublevel {g<h} has a strong deformation retraction onto S^{N−1} whenever A−c<h≤A;
- closed sublevel {g≤h} has the same strong deformation retraction whenever A−c≤h<A;
- at strict h>A and closed h≥A, all probabilities are admitted, hence each space is contractible.

The common sphere is a continuous family of probabilities on a single fixed finite support, and the strong deformation retraction is the same on all these sublevels. In particular the natural inclusions between thresholds in the open phase induce homotopy equivalences. This statement does not classify earlier scales.

### Proof

Put K=conv Φ(X), compact by finite dimension. The mean zero and full support imply 0∈int K: a supporting linear functional nonnegative on Φ(X) would have mean zero, so would vanish on X, forcing all its coefficients zero by orthonormality. Define

  ρ(y)=max_{z∈X}(−∑ λ_j y_j f_j(z)).

It is continuous, positively homogeneous, convex, and strictly positive for y≠0. Indeed the displayed nonzero mean-zero function takes positive and negative values. Thus b=min_{||u||=1}ρ(u)>0; ρ(y)≥b||y||. Directly from the kernel, g(μ)=A−ρ(y(μ)).

Choose η>0 so that the closed cube [−η,η]^N lies in K. For each corner select a finitely supported probability with that moment, possible by Carathéodory. Multilinear cube-coordinate barycentric interpolation of these fixed corner probabilities defines a continuous finite-support section σ:[−η,η]^N→P_fin(X), with y(σ(v))=v. Choose 0<c<min(A,bη). Then the gauge sphere E={v:ρ(v)=c} lies in this cube and is homeomorphic to S^{N−1} by the mutually inverse maps u↦cu/ρ(u), v↦v/||v||. Its section σ(E) is an embedded sphere because the moment map is a continuous inverse.

For any admitted probability at h in the stated phase, its moment y is nonzero. Put v=c y/ρ(y), and define H(μ,t)=(1−t)μ+tσ(v). Its moment is [(1−t)+tc/ρ(y)]y and therefore has gauge value (1−t)ρ(y)+tc. For strict h, A−h<c and the initial gauge is strictly >A−h; for closed h, A−h≤c and the initial gauge≥A−h. The inequality persists throughout. The construction fixes σ(E) pointwise because its moment already has gauge c, and terminates there. All maps are continuous under weak or finite-p Wasserstein topology, and preserve finite support when present. This proves the claims. The maximum g is A, attained e.g. by ω (moment zero). Thus h>A strict and h≥A closed admit everything.

## Chordal round spheres

Let X=S^{k−1}⊂R^k with k≥2 and chord distance. For p=2s with integer s≥1, write the finite spherical harmonic expansion of (2−2x·z)^s. In the standard real orthonormal harmonic functions, precisely degrees 1,...,s have nonzero eigenvalues, with alternating signs; the uniform coefficient A is its constant row average. This is the finite case of the exact eigenvalue calculation in the already frozen packet T16120 (and its general noninteger follow-up). Therefore

  N = ∑_{l=1}^s dim H_l(S^{k−1})
    = binom(k+s−1,s)+binom(k+s−2,s−1)−1.

This follows via dim H_l=binom(k+l−1,l)−binom(k+l−3,l−2), taking binomial coefficients zero at negative lower index and telescoping. The final intrinsic Čech sphere is S^{N−1}. Examples:
- p=2: N=k, S^{k−1}.
- p=4: N=k+k(k+1)/2−1, so sphere dimension k(k+3)/2−2.
- chordal circle k=2: N=2s, sphere S^{2s−1}.
Unlike the terminal VR theorem, negative and positive nonconstant harmonics both contribute, not only the negative spectrum. For p=4 and k≥2, this proves an actual distinct terminal topological phase of intrinsic Čech vs VR, both on the same chordal round sphere.

## Chordal projective CROSS

Use the normalized projective chord metric d²=1−tr(P_x P_z) for RP,CP,HP and OP², with the rank-one Euclidean Jordan projector pairing as appropriate; ω is invariant probability. The harmonic eigenvalue ratio in the frozen primary calculation T16180 is

  λ_l/A = ((−s)_l (a)_l)/((b)_l (s+a+b)_l)

with a,b positive Jacobi parameters, finite expansion at α=s. Consequently all projective harmonic spaces through degree s, and no higher, contribute. The terminal intrinsic Čech sphere is S^{∑_{l=1}^s dim H_l−1}, with the same common finite section and exact phase interval. This uses the chordal rather than geodesic projective distance. It resolves a terminal-phase subcase, not the full all-scale projective question.

## Infinite characteristic kernels: exact terminal endpoint

Suppose instead the kernel has an absolutely uniformly convergent real harmonic expansion of the same form with infinitely many centered orthonormal continuous functions, each λ_j nonzero, and their finite linear span together with constants dense in C(X). Then its constant row average is A and g(μ)≤A. If equality holds, the centered continuous center-cost function is nonnegative everywhere and has ω-mean zero. By full support it vanishes identically. Integrating against each f_j using uniform convergence gives λ_j y_j=0; density forces μ=ω. Conversely ω gives equality.

Thus at h=A the strict intrinsic Čech space is exactly P(X)\{ω}. If ω is nonatomic, this is contractible by the straight-line homotopy to any fixed δ_x, since every positive-time mixture has positive atom mass and cannot be ω, and time zero was already not ω. The finite-support strict subspace is all P_fin(X) and is convex. At closed h=A or strict h>A both spaces are all probabilities.

For non-even p (α=p/2 not an integer), the sphere eigen ratio (−α)_l/(α+k−1)_l and the projective Jacobi ratio of the earlier frozen packets are nonzero at every degree; those packets establish absolute uniform convergence and completeness. Hence both chordal sphere and chordal CROSS satisfy the exact characteristic-kernel intrinsic Čech endpoint statement. No non-even below-endpoint phase interval is asserted.

## External question correspondence

Adams, Mémoli, Moy, Wang, *The persistent topology of optimal transport based metric thickenings*, 2024, §9 questions 5 and 6 (PDF p.48), https://arxiv.org/pdf/2109.15061, seek all-scale p-VR/Čech types for spheres and other manifolds including projective spaces. This theorem provides all-even positive-width terminal intrinsic Čech phases and all finite non-even exact Čech endpoint types in the specified chord metrics; earlier scales, general geodesic metrics, and the full printed questions remain open. The proof is analytic and no priority or literature-exhaustion claim is made.
