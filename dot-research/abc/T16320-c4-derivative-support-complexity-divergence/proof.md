# Arity-induced divergence of optimal mark support

## Main results

For the iid sum/max derivative pressure
  D_d=inf_{ν on [0,1]} E max(Σ_(i=1)^d Z_i,1−max_i Z_i),
the previous results established homogeneous exact d2, complete equal-mass two-atom minimizer family at d3, and genuine nonhomogeneous improvement for d≥4. They also proved D_d→D_P, where every optimal Poisson intensity for D_P has a finite rate and full interval support (0,b], b≤1/3.

**Theorem.**
- For every d≥4, no law on one or two marks attains D_d. Thus the optimal mark structure genuinely requires at least three support points, not just breaking homogeneity into a pair.
- For each fixed integer K≥1, let D_{d,K} be the same infimum restricted to at most K positive support points (zero may be an additional atom). Let D_{P,K} be the Poisson derivative infimum restricted to intensities with at most K positive atoms. Then
    lim_{d→∞} D_{d,K}=D_{P,K}>D_P.
  In particular the number of positive marks required by an actual optimum diverges with arity. More strongly every fixed finite-positive-mark scheme has a strictly positive asymptotic loss gap relative to the true optimum.

This is a theorem about the pure derivative pressure, now known to be the actual first-order near-saturation pressure of the moderate-spread physical iid capacity in each fixed arity. No conjectural all-C formula or unrestricted high-arity scale reduction follows. The large-d limit concerns the derivative problem (first take the aspect-perturbation derivative at each fixed d, then d→∞), not a claimed interchange with arbitrary simultaneous aspect limits.

## 1. Reduction of two-mark laws to homogeneous or Bernoulli reciprocal forms

Clamping all marks above 1/2 down to 1/2 cannot increase f(S,M)=max(S,1−M): on any configuration containing such a mark the original loss equals S, and after clamping the new maximum is 1/2 so the new loss equals the smaller sum. The decrease is strict whenever a mark above 1/2 was present. Therefore no optimizer of the finite iid problem has such marks in its support.

Fix any p∈(0,1) and consider a two-point law with masses 1−p at a and p at b, 0≤a≤b≤1/2. Conditional on J~Bin(d,p), the loss is
  max(d a,1−a)                     if J=0,
  max((d−J)a+J b,1−b)               if J≥1.
For fixed p this expectation is continuous piecewise affine (indeed convex) on the compact triangle 0≤a≤b≤1/2. Its branch-equality lines are
  (d+1)a=1,                        J=0,
  (d−j)a+(j+1)b=1,                 j=1,...,d.
All these lines meet at the same homogeneous point a=b=1/(d+1). No two distinct nonparallel lines intersect elsewhere. The piecewise-affine minimum is attained at a vertex of the polygonal subdivision induced on the triangle. Those vertices can only be:
- the homogeneous point or a triangle corner;
- a=0 with b=1/(j+1) for some j≥1 (and endpoints);
- b=1/2 with a=1/(d+1) (the j=0 line), or a=0 (j=1), or a triangle corner. For j≥2 the branch equality would require negative a or is outside the edge.
The last nonzero-a upper-edge vertex has all marks ≥1/(d+1), so its loss ≥S≥d/(d+1), no better than the homogeneous point. The corners are also no better (loss one at all zero, or d/2 at all 1/2). Thus if any two-point law were globally optimal, some homogeneous or Bernoulli reciprocal law {0,1/(k+1)} would also be globally optimal. This reduction uses only finite piecewise-affine geometry, not a claim that *every* local minimum in the triangle lies on an edge.

The homogeneous minimum is d/(d+1). The previous exact Bernoulli test at mark 1/3 with probability 1/d shows D_d<d/(d+1) for every d≥4, so we need exclude the Bernoulli reciprocal laws.

## 2. Optimized probability of a Bernoulli reciprocal mark

Write a=1/(k+1) with integer k≥1, and probability p of this positive mark (mass 1−p at zero). With J positive marks, its loss is
  1 if J=0; 1−a if 1≤J≤k; and a J if J≥k.
The equality at J=k is harmless. If k≥d, all possible nonempty configurations lie on the constant branch, so the best probability is p=1 with loss 1−a≥d/(d+1), already inferior. Therefore consider 1≤k≤d−1.

At an interior probability p the derivative of the iid expectation with respect to p is d times the expectation of replacing one zero mark by a, the other n=d−1 draws being iid Bernoulli. This difference equals −a on the empty other configuration, +a if the other high count J≥k, and zero otherwise. The derivative is negative at p=0 and positive at p=1 for k≤n. Its zero is uniquely characterized by
  Pr(Bin(n,p)≥k)=Pr(Bin(n,p)=0).
Equivalently, with r=p/(1−p)>0,
  Σ_(j=k)^n binom(n,j) r^j=1.                      (1)
The left side is strictly increasing from zero to infinity; hence there is exactly one interior minimizing probability p, with both masses positive. Any Bernoulli reciprocal global optimum must use this probability.

At this optimized law the first variation of replacing one draw by any u∈[0,a] is *constant* as a function of u, when averaged over the other n draws. Indeed for a fixed other high count, the loss after inserting u equals 1−u on empty, remains 1−a for 1≤J≤k−1, and equals S+u for J≥k. Its slope averaged over other draws is zero by (1). Thus varying any signed measure on [0,a] of total mass zero gives zero first derivative, as long as the perturbed law is feasible.

The iid objective is a polynomial of degree d in the probability masses on any finite support. Its second variation along a signed measure η of total mass zero is d(d−1) times the average quadratic form of the two inserted draws, conditional on the other d−2 draws. Terms depending on only one inserted mark or constants vanish due to total signed mass zero. We will use exact negative second variations to improve the candidate.

## 3. Negative Hessian for reciprocal k=1

Here a=1/2. At its optimized p, take signed
  η=δ_(1/3)−(1/3)δ_0−(2/3)δ_(1/2).
It has total mass zero and is a feasible perturbation in the positive direction, since both old atom masses are strictly positive. The linear variation is zero as just proved.

If any of the other d−2 draws is a positive mark a, its sum and max satisfy S+M≥1, and after inserting two marks ≤a the loss is affine in their sum. Thus the conditional quadratic form is zero. On the empty other configuration, compute the finitely many f(u,v)=max(u+v,1−max(u,v)) at marks 0,1/3,1/2 and the signed quadratic form is exactly −1/9, as the checker verifies directly. The empty event has positive probability. Hence the second derivative is strictly negative, and for sufficiently small positive perturbation size the iid loss strictly decreases. This excludes k=1 without any objective comparison by approximate numerical values.

## 4. Negative Hessian for every 2≤k≤d−2

Let a=1/(k+1)≤1/3 and use the symmetric signed
  η=δ_(a/2)−(1/2)δ_0−(1/2)δ_a.
Again feasible in the positive direction and first derivative zero.

Conditional on J positive marks in the other d−2 draws:
- if J=0, inserting two u,v≤a gives loss 1−max(u,v), because u+v+max(u,v)≤3a≤1. Its quadratic signed form is the same as that of min(u,v), namely a/4.
- if J=k−1, the existing fixed max is a, and the slack to sum branch is exactly a. The varying loss is const+(u+v−a)_+, whose quadratic signed form is −a/4.
- if 1≤J≤k−2, the slack is ≥2a, so the loss is constant on u,v≤a.
- if J≥k, the loss is affine in the insertions.
Thus the second derivative has sign equal to P0−P_(k−1), where the probabilities are for Bin(d−2,p). Explicitly its value is
  d(d−1)(a/4)(P0−P_(k−1)).
It is strictly negative if
  binom(d−2,k−1) r^(k−1)>1.                        (2)

We prove this from (1) for every 2≤k≤n−1, n=d−1. Put m=n−k≥1 and
  r0=binom(n−1,k−1)^(−1/(k−1)).
We show the tail sum in (1) is strictly below one at r0. The identity
  binom(n−1,k−1)=∏_(j=1)^(k−1)(1+m/j)
and Jensen's inequality applied to the convex function z→ln(1+m e^z) imply
  binom(n−1,k−1)^(1/(k−1))
    ≥1+m/((k−1)!)^(1/(k−1))
    ≥1+2m/k.
For the last inequality use AM–GM on 1,...,k−1, whose arithmetic mean is k/2. Thus
  r0 ≤ 1/(1+2m/k)
      < 1/[1+(2k+1)m/(k(k+1))].                  (3)
At r0 the first tail term is
  binom(n,k) r0^k = (n/k) r0,
and each subsequent term divided by its predecessor is at most
  r0(n−k)/(k+1)=r0 m/(k+1)<1.
Hence the full finite tail sum is bounded above by the geometric series
  (n/k)r0/[1−r0 m/(k+1)] <1,
where the strict inequality is exactly the last bound in (3) after combining
  n/k+m/(k+1)=1+(2k+1)m/[k(k+1)].
The optimized r solving (1) therefore satisfies r>r0, which is (2). This proves the strict negative second variation for every k in the stated range. No asymptotic approximation or numerical root isolation is needed.

## 5. The final reciprocal case k=d−1

When k=n=d−1, (1) gives r^n=1 so p=1/2. Its exact expected loss is
  B_d=(d−1)/d + 2/(d 2^d),
because every nonempty but not all-positive tuple has loss (d−1)/d, and the all-zero and all-positive tuples each have loss one.

For d≥6, B_d≥5/6, whereas the previous explicit Bernoulli mark 1/3 at probability 1/d gives
  V_d=1/3+(4/3−1/d)(1−1/d)^(d−1)<5/6,
as rigorously proved in the derivative symmetry-breaking packet. For d=5 the same law gives 7477/9375<13/16=B_5. For d=4 take mark 1/3 with probability 1/3 instead; its loss 188/243<25/32=B_4 by exact binomial enumeration. Thus the last reciprocal candidate is strictly worse than a feasible law in every d≥4. We do not use a false negative-Hessian claim here: the simple symmetric splitting Hessian has equality when k=d−1.

Together §§1–5 exclude every possible two-point global optimizer for d≥4. This includes single-point laws, positive two-point laws not involving zero, and every Bernoulli reciprocal boundary case. The existence of true optimizers for D_d is known by compactness; the conclusion is a structural requirement on all of them.

## 6. Quantitative finite-support penalty and divergence as d grows

Define D_{d,K} as in the theorem, with at most K positive marks (zero is an additional permitted atom). Define D_{P,K} with Poisson intensity Λ supported on at most K points of (0,1] and finite first moment. The feasible sets are nonempty; loss is bounded above by one using the zero law, and bounded below by 1/2.

First D_{P,K} is attained. Take a minimizing sequence and use the weighted compactness argument already proved for unrestricted D_P: the measures ρ_n=zΛ_n have bounded total mass, hence a weakly converging subsequence on [0,1]. Each has support on at most K points and the limit has support on at most K points as well. To justify this elementary closure, if the limit had K+1 distinct support points, disjoint relatively open neighborhoods of them would all have positive mass; Portmanteau then gives positive mass in all K+1 neighborhoods for sufficiently large n, a contradiction. At zero a limit atom may become deterministic drift in the joint sum/max convergence, while the positive part ρ(dz)/z gives at most K positive Poisson marks. Dropping the nonnegative drift only improves the loss. Bounded second moments of Poisson sums give the same expected-loss convergence as the previous support theorem. The resulting intensity in the ≤K class attains its infimum.

But every actual optimal unrestricted Poisson intensity has support exactly (0,b] with b>0, by the separate proved structure theorem. No finite atomic intensity qualifies. Since D_{P,K} is attained in its finite class, equality to D_P would yield a finite-support unrestricted optimizer, impossible. Thus
  D_{P,K}>D_P                                      (4)
for every fixed K, not merely nonattainment of equal infima.

Now show D_{d,K}→D_{P,K}. For the upper limit, take any finite Λ in the ≤K positive mark class, total rate λ. For d>λ choose the iid law on its K positive values with respective probabilities λ_i/d and remaining mass at zero. This is a K-positive-mark law. The earlier joint Laplace/maximum triangular-array limit and uniform integrability give convergence of its expected loss to that of Λ, and infimizing yields limsup D_{d,K}≤D_{P,K}.

For the inferior limit choose near-optimal ν_d in the K-positive-mark class. Since loss≥ΣZ_i and the zero law gives one, d∫zν_d≤1+o(1). The weighted measures ρ_d=d z ν_d thus have uniformly bounded mass and at most K support points (the zero atom has zero weight). Along a subsequence realizing liminf, extract a weak limit ρ with at most K support points by the same closure argument. The triangular array theorem proved earlier applies exactly: the joint sum/max distribution tends to that of a Poisson process with positive intensity ρ(dz)/z plus possibly deterministic nonnegative drift ρ({0}). The uniform second-moment bound E S_d²≤(d E Z)^2+d E Z² gives expected-loss convergence. Dropping drift yields a feasible Poisson intensity with at most K positive marks, hence the liminf is ≥D_{P,K}. This proves the limit.

Combined with the unrestricted derivative limit D_d→D_P and (4),
  lim_{d→∞} (D_{d,K}−D_d)=D_{P,K}−D_P>0
for every fixed K. Therefore no sequence of actual optimal iid derivative laws can have uniformly bounded positive support size as d increases. For all sufficiently large d, every optimizer requires more than K positive marks, for each fixed K. The result gives a genuine asymptotic efficiency penalty to any fixed finite-amplitude palette in the derivative pressure, not just an informal assertion of increasing complexity.

This does not prove that an optimal finite-arity law is necessarily finitely or infinitely supported, nor an explicit growth rate of the required support. It is compatible with continuous optima already at some finite d.

## 7. Independent exact controls

The standard-library checker validates the piecewise reciprocal branch values, signed first/second insertion differences for the two-point optimizers, the exact finite combinatorial tail comparison using rational geometric bounds and integer binomial coefficients (rather than approximate root evaluation), and the explicit final Bernoulli comparisons. The support-complexity limit relies on the previously proved analytic triangular-array and continuum-support theorems. It is not inferred by counting nonzero cells in finite numerical LP optimizers.
