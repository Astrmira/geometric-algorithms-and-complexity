# Moderate-spread iid pressure, the exact two-axis curve, and an arity-driven symmetry-breaking limit

## 1. Scope and main results

For the singleton open guard-sum model, write A=C k^(d−1), C_* = 2^(1−d). Here d≥2 is fixed, and each motif has k genuine ordered sites, positive gap lengths, and individual aspect at most A. We consider a common iid law (allowed to depend on k) whose *minimum-gap scales* are moderately spread: there is a sequence B_k≥1 with B_k=o(k^(d−1)) such that for d independent motifs,
  Pr(max_j δ_j/min_j δ_j > B_k)→0,                  (1)
where δ_j is the actual minimum gap of motif j. This is a hypothesis, not a conclusion about all iid laws. It allows arbitrarily large fixed finite hierarchy and slowly growing hierarchy, including the preceding two-level physical code. It excludes distributions with substantial probability of scales separated by the full individual aspect or more.

For 0<C<C_* define the following purely probability-theoretic variational capacity:
  M_d(C)=sup_(ν∈P([0,1/2])) E_{Q_i iid ν}
           min{∏_(i=1)^d Q_i, C(1−min_i Q_i)}.       (2)
The supremum is a maximum because the kernel is continuous and the probability space is weakly compact. We prove the following:

- For any moderate-spread common iid laws, limsup of normalized expected physical optimal packing is ≤M_d(C).
- For d=2 this variational maximum is exactly x² where x²=C(1−x), and the unique maximizing law is ν=δ_x. Together with the separately proved physical lower x^d, the moderate-spread two-axis **physical iid interior curve is completely determined**. The unrestricted iid curve (without (1)) is not asserted closed.
- The variational model (2), unlike its two-axis case, exhibits genuine symmetry breaking at every d≥4 near the saturation threshold; explicit rational examples also show it at fixed noninfinitesimal C. This is a theorem about (2), an upper variational model of the moderate-spread physical problem. It is not yet a physical lower beyond the homogeneous x^d.
- Its near-threshold derivative is itself a natural iid sum/max pressure, and its large-arity limit is a compound-Poisson variational principle. This limit is proved; an exact one-mark optimization conjecture is separate.

At C≥C_* the actual singleton iid optimum already equals 2^-d. None of the results below is a new solution for nonsingleton kernels or continuous ellipse traces.

## 2. Reduction of actual moderately-spread geometry to the iid scalar pressure

Fix k and a tuple obeying δ_max/δ_min≤B_k. Let ε_k=sqrt(B_k/A), tending to zero by (1) and the fixed C. Call a guard of motif j relatively narrow when its actual gap length a_(j,i) is strictly less than ε_k Aδ_j. This depends only on the motif and deterministic k,B_k. Let N_j be the number of such gaps and put q_j=min(N_j/k,1/2).

For any optimal packing of P full open sum guards, the sum of their lengths is at most the total sum of all axis diameters, bounded by d(k−1)Aδ_max, since disjoint open intervals add lengths even if their endpoints meet. Every chosen full window using at least one relatively nonnarrow gap has length at least ε_k Aδ_min. Therefore at most
  d(k−1) B_k/ε_k = O_d(k sqrt(B_k A))=o(k^d)
of its windows can use any nonnarrow gap. The bound is uniform over tuples obeying (1). The remaining pack uses only relatively narrow guards in all axes.

We claim this remaining count is ≤k^d∏q_j, including cases N_j>k/2. Fix a particular narrow guard in each of the axes with N_j≤k/2. Project away those fixed intervals from every full sum: the remaining projected interval sums are still pairwise disjoint (adding a fixed positive length cannot make overlapping projected intervals disjoint). In every remaining axis we may relax to all k−1 guards. For two or more such axes, the previous unrestricted singleton product bound gives ≤(k/2)^h where h is the number of remaining axes. For exactly one remaining axis there is at least one fixed positive interval, since d≥2; no two adjacent actual guards can both be chosen in this slice because the positive added length makes their interiors overlap. Thus ≤ceil((k−1)/2)≤k/2. For zero remaining axes the slice has at most one choice. Summing over fixed narrow guard tuple choices proves the claimed product cap. Consequently
  P/k^d ≤ ∏q_j+o(1).                              (3)

There is also the total-width bound using the actual number of narrow guards, not the capped q_j:
  P Σδ_j ≤ Σ_(j,i) a_(j,i)
           ≤ A Σ_j δ_j[(k−1)−(1−ε_k)N_j].
Since A=C k^(d−1), if w_j=δ_j/Σδ_j divide by k^d Σδ_j to get
  P/k^d ≤ C[(k−1)/k−(1−ε_k)Σ_j w_j N_j/k]
          ≤ C[1−min_j q_j+ε_k].                   (4)
The last inequality uses Σw_j=1, N_j/k≥q_j, and 0≤N_j/k≤1. Combining (3),(4) and the elementary Lipschitz property of minimum gives
  P/k^d ≤ min(∏q_j,C(1−min q_j))+o(1)
uniformly on good scale tuples. Outside the event, use the fixed unrestricted normalized bound 2^-d. For the common iid law the q_j are actual iid copies of an intrinsic motif statistic, regardless of the behavior of the scale event. Taking unconditional expectation of the nonnegative right-side kernel and adding a vanishing error from bad scale tuples proves the first result. No conditioning of the q_j to be iid on the scale event is used.

The unrestricted heterogeneous benchmark from the preceding theorem is F(C)=C/(1+2^(d−1)C). The kernel in (2) is at most F pointwise, because ∏q_i≤2^(1−d) min q_i and the two corresponding scalar bounds meet at α=C/(C+C_*). Equality requires exactly one q_i=α<1/2 and all others 1/2. A common iid law cannot concentrate on such tuples almost surely: if its support contains any value other than α and 1/2, equality fails on a positive-measure set; if supported on {α,1/2}, the all-α and all-1/2 events have positive total probability. Compactness gives M_d(C)<F(C) strictly throughout the interior. This is compatible with the separate unrestricted iid gap theorem, obtained without (1).

## 3. Exact solution of M₂, and uniqueness of its maximizing law

Put d=2, and let 0<x<1/2 be the unique solution x²=C(1−x). The uniqueness and existence follow from strict monotonicity of x²/(1−x) on (0,1/2), whose endpoint range is (0,1/2). The point mass at x attains x² in (2).

For any candidate law ν on [0,1/2], divide its mass into L={q≤x} and H={q>x}; write p=ν(L). On L set T=x−q≥0 and put ℓ=∫_L T dν. On H set S=q−x>0. Denote the symmetric kernel in (2) by K(q,q'). For L×L, K=qq', since qq'≤x² and the other bound is ≥x². For H×H, K=C(1−min(q,q')), since the product is ≥x² and this bound is ≤x². The deficits relative to x² integrated over the two same-side rectangles are thus exactly
  D_L=x²p²−(∫_L q dν)^2=2xpℓ−ℓ²,
  D_H=C ∫_(H×H) min(S,S') d(ν×ν).
Since ℓ≤xp, D_L≥xpℓ. Let G be the integrated mixed gain (over L×H only) above x². It may be negative, but pointwise
  K(x−T,x+S)−x² ≤ min{xS, C T};
the product excess xS−xT−TS is ≤xS, and the other cap excess equals C T. Define the subprobability tails
  f(z)=ν{q∈L: CT>z},    g(z)=ν{q∈H:xS>z},
for z≥0 (the strict threshold convention is harmless in Lebesgue integrals). The layer integral of a nonnegative minimum then gives
  G ≤ ∫_0^∞ f(z)g(z) dz
     ≤ sqrt[(∫f²)(∫g²)].
Here f≤p, ∫f=Cℓ, hence ∫f²≤p Cℓ; and
  ∫g²=x ∫_(H×H) min(S,S') dνdν = (x/C)D_H.
Thus
  G≤sqrt(xpℓ D_H)≤sqrt(D_L D_H).
The entire expectation in (2) is x²−D_L−D_H+2G≤x², using 2sqrt(D_LD_H)≤D_L+D_H. This proves the upper and hence M₂(C)=x².

For uniqueness, if H has no mass then the objective is (∫q)^2≤x² with equality only if q=x almost surely. Otherwise D_H>0, because S>0 on a set of positive measure. If ℓ=0 then D_L=0 and the gain is nonpositive, giving strict loss. If 0<ℓ<xp then D_L>xpℓ, so the Cauchy bound produces a strict loss. The last case ℓ=xp with p>0 means q=0 almost surely on L; the mixed gain is actually negative, never giving equality. If p=0 then D_H>0 directly. These exhaust all alternatives, so only the point mass x maximizes.

The independent two-level physical code in the preceding packet constructs common iid laws with coefficient arbitrarily close to x², all obeying (1) (fixed gap scales before each k-limit, or a diagonal sequence growing arbitrarily slowly). Thus among moderately-spread iid laws the superior and inferior envelopes are both x². The proof does not bound arbitrary exceptional δ-scale hierarchies; in particular (1) must be retained in the theorem statement.

## 4. Symmetry breaking of the abstract variational model

For a point-mass law ν=δ_q, the kernel is exactly min(q^d,C(1−q)). Its maximum over q∈[0,1/2] occurs at the unique x with x^d=C(1−x), and equals x^d.

For a nonconstant law this point-mass ansatz need not be optimal. Here is a strict rational example. Take d=4,C=1/80, law giving probability p=23/50 to a=27/100 and 1−p to b=23/50. Condition on J~Bin(4,p) denoting the number of a samples. Then the exact objective is
  Σ_(j=0)^4 binom(4,j)p^j(1−p)^(4−j) min(a^j b^(4−j), C(1−(a if j>0 else b)))
   =5460965827929/625000000000000 > (3053/10000)^4.
Meanwhile u=3053/10000 satisfies u^4>C(1−u), so x<u and x^4<u^4. Thus the nonconstant law beats every point mass. Another rational example d=6,C=1/320,a=.27,b=.49,p=.30 yields 1061515456008837/500000000000000000, strictly above (.3554)^6>x^6, a ratio >1.053 to that explicit homogeneous upper. These are exact comparisons, not numerical optimizer output.

More strongly, the symmetry breaking occurs for every fixed d≥4 sufficiently close to saturation. The next two sections prove this from a natural derivative law.

## 5. Exact near-saturation derivative: iid sum/max pressure

Let C=C_*(1−e), e∈(0,1) tending to zero. Transform each q into z=(1−2q)/e≥0, so z∈[0,1/e]. The normalized objective minimum divided by 2^-d is the minimum of
  ∏_(i=1)^d (1−e z_i), (1−e)(1+e max_i z_i).
Its loss from one, divided by e, is exactly
  f_e(z)=max{[1−∏(1−e z_i)]/e, 1−max z_i+e max z_i}.   (5)
For any fixed compact z-domain, this tends uniformly to
  f(z)=max{Σ_i z_i,1−max_i z_i}.
Define
  D_d = inf_(μ∈P([0,1])) E_(Z_i iid μ) f(Z_1,...,Z_d).   (6)
Then
  M_d(C_*(1−e)) = 2^-d [1−e D_d+o(e)].               (7)

Proof of the limit. We give an exact uniform support reduction. If z_i>1, replace it by 1, and do this for every offending coordinate. The product term in (5) is nonincreasing under these reductions. If any z_i>1 was reduced, the original first term is ≥max z_i>1 (because all other factors lie in [0,1]); the new second term is precisely e (the new max=1), while e<1. Thus f_e cannot increase under simultaneous truncation. If no offending coordinate exists, it is unchanged. Therefore the infimum over [0,1/e] iid laws is attained among [0,1] laws, by applying this deterministic truncation to each iid sample. On the fixed compact [0,1]^d, uniform convergence of f_e to f implies convergence of their iid expectation infima with a uniform error. This proves (7) directly, without any interchange of noncompact optimizers or moments. The f kernel also permits the same support reduction (first term decreases and new second term zero). The infimum in (6) is attained by weak compactness.

The best point mass z has loss max(dz,1−z), minimized at z=1/(d+1) with value d/(d+1). This is also the leading derivative of the homogeneous x^d curve. To see it directly under (5), apply the same compact argument restricted to point masses; uniform convergence permits minimizing over z∈[0,1]. In particular D₂=2/3 by the already exact M₂ formula.

For every d≥4 take the iid law Z=1/3 with probability 1/d and Z=0 otherwise. With J~Bin(d,1/d), its loss is 1 if J=0, 2/3 if J=1, and J/3 if J≥2. Thus using E J=1,
  D_d ≤ 1/3+Pr(J=0)+(1/3)Pr(J=1)
      =1/3+(4/3−1/d)(1−1/d)^(d−1).                (8)
At d=4 this is 607/768<4/5. For all d≥5, set y=1/d≤1/5. The function
  g(y)=(4/3−y)(1−y)^(1/y−1)
satisfies
  (ln g)'=−1/(4/3−y)−ln(1−y)/y²−1/y
          ≤−3/4+1/[2(1−y)]<0
on 0<y≤1/4. The inequality follows from the power series of −ln(1−y): its last two terms after canceling 1/y are Σ_(n≥0)y^n/(n+2)≤1/[2(1−y)]. Hence g(y)≤g(0+)=4/(3 exp(1))<1/2, since exp(1)>8/3 (e.g. its first five positive Taylor terms). Formula (8) is then <5/6≤d/(d+1). In every d≥4 the strict derivative gap, together with (7) and the homogeneous derivative, yields M_d(C)>x^d for all C sufficiently close to C_* from below. No claim is made for d=3 or all C in higher d. In particular the absence of a nonconstant maximizer in d=2 cannot be generalized merely by treating all axes identically.

## 6. Large-arity Poisson limit of the derivative pressure

The deterministic f in (6) measures a natural compromise between the total of all iid losses and the one largest activated loss. It also has an exact large-d probabilistic limit.

For a measure Λ on (0,1] with ∫ z Λ(dz)<∞, let Π_Λ be a Poisson random measure with intensity Λ. Let S=Σ_(z in Π) z and M=max_(z in Π) z (empty max zero). These are well-defined almost surely: finite first moment gives finite nonnegative sum a.s., and only finitely many jumps ≥η for any η>0. Define
  D_P = inf_Λ E max(S,1−M),                          (9)
over such nonnegative intensity measures, including the zero measure. Then
  lim_(d→∞) D_d = D_P.                              (10)

First obtain the superior bound. For a finite intensity measure Λ with mass L, for each d>L sample an iid law giving distribution Λ/d on (0,1] and mass 1−L/d at zero. Let S_d be the sum of the d copies, M_d their maximum. For any t≥0 and x>0 with no Λ atom at x,
  E[e^(−t S_d) 1_{M_d≤x}]
    =[1−(Λ((x,1])+∫_(0,x](1−e^(−tz))Λ(dz))/d]^d
    →exp[−Λ((x,1])−∫_(0,x](1−e^(−tz))Λ(dz)].
This is the joint Laplace/maximum formula of the corresponding Poisson measure, by independence on disjoint regions and its exponential formula. It identifies joint weak convergence of (S_d,M_d), e.g. those at all continuity thresholds x and the Laplace transform of the finite subprobability measures on S, together with tightness (E S_d=∫zΛ). Expectations of f also converge, since f≤1+S and the second moments of S_d are uniformly bounded:
  E S_d² ≤ (∫ zΛ)^2+∫ z²Λ.
For an infinite-activity Λ, truncate jumps below η. Coupling the retained jumps to the original process, the expected lost sum is ∫_(0,η) zΛ→0 and the maximum changes by at most η. The maximum functional is 1-Lipschitz in the sum and maximum coordinates with respect to their l1 distance; hence the expected loss converges under truncation. Infimizing over finite Λ suffices and gives limsup D_d≤D_P.

For the inferior bound choose (near-)optimal μ_d on [0,1] with expectation f≤D_d+1/d≤1+1/d. Since f≥S_d, d∫z μ_d(dz)≤1+1/d. Introduce the finite measure
  ρ_d(dz)=d z μ_d(dz)
on [0,1], with bounded total mass. Pass along an arbitrary subsequence realizing the inferior limit and extract a weakly convergent further subsequence ρ_d⇒ρ by compactness. Put a=ρ({0})≥0 and Λ(dz)=ρ(dz)/z for z>0. Its first moment is finite.

The joint sum/max law of this triangular array tends to (a+S,M) where S,M are from Π_Λ. Indeed for any x>0 that is a continuity point of ρ, and t≥0, define
  u_d = d μ_d((x,1]) + d∫_(0,x](1−e^(−tz)) μ_d(dz).
It is precisely the integral against ρ_d of the bounded function which equals 1/z for z>x, (1−e^(−tz))/z for 0<z≤x, and t at z=0. The function is continuous except possibly at x; x has no limiting mass. The value at 0 is a continuous extension and ρ_d({0})=0, so weak convergence gives
  u_d→ a t + Λ((x,1])+∫_(0,x](1−e^(−tz))Λ(dz).
Then the joint Laplace/maximum expectation is (1−u_d/d)^d, converging to the corresponding exponential formula with the drift factor e^(−ta). This characterizes weak convergence just as above. Its validity at all positive x continuity thresholds suffices also when M has an atom at zero; one-sided positive thresholds determine that atom by continuity from above. Tightness follows from bounded first moments and M∈[0,1].

Again uniform integrability follows from
  E S_d²=(d E Z)^2+d Var(Z)
          ≤ (d E Z)^2+d E Z² ≤ (1+1/d)^2+(1+1/d),
since 0≤Z≤1. Therefore the expected f tends along this subsequence to E max(a+S,1−M). Dropping the deterministic nonnegative drift a can only decrease this maximum. The limit is consequently ≥E max(S,1−M)≥D_P. Combined with the superior bound this proves (10).

One explicit benchmark is the single-jump intensity Λ=λ δ_(1/3), with J~Poisson(λ). Its exact loss is
  λ/3 + e^(−λ)(1+λ/3).
The derivative vanishes uniquely at the positive root exp(λ)=λ+2, giving λ≈1.14619 and value ≈.8213458845. This is a rigorous upper bound on D_P, not an exact solution of (9). A simple uniform lower is 1/2, because S≥M pointwise. The full intensity optimization, including arbitrary mixtures and infinite activity, is a separate natural stochastic extremal problem.

## 7. Research conjectures (not theorems)

**Physical realization of iid scalar pressure.** For each fixed d≥2,C>0, the optimal moderate-spread actual singleton iid coefficient equals (2) throughout the interior. Further, arbitrarily large scale separation beyond (1) does not improve it. These are two distinct assertions: the first asks for a genuinely physical modular code capable of realizing the stochastic distribution of role-specific density budgets; the second asks that no new macroscopic capacity appears from exceptional multi-scale roles. They are not implied by the homogeneous lower or by the already strict iid-vs-hetero theorem. If both were true, the arity-driven nonconstant optimizer of §§4–5 would reflect genuine geometric spontaneous symmetry breaking; a counterexample would discover a new scale or arithmetic mechanism. In d=2 the first assertion is already established; the unrestricted-scale assertion remains open.

**Historical Poisson one-third principle (conjectural at this packet; a subsequent explicit counterexample is under independent verification).** In the multi-arity derivative limit (9), the sharp optimal intensity is λ δ_(1/3), exp(λ)=λ+2, perhaps uniquely modulo degenerate jumps of size zero. This is a conjecture over arbitrary finite-first-moment intensity measures, not only a one-mark family. It predicts a universal singular amplitude and an exact nonalgebraic pressure constant. A different finite mixture or an infinite-activity construction would refute it. We do not infer it from finite numerical optimization. The full problem combines marked Poisson processes, extremal order statistics, and a nonconvex covering loss; its relevance is that (10) derives it as the large-arity derivative of the same geometric upper model.

No external novelty claim is made about (2), (6), or (9). Exact algebraic and probabilistic controls accompany the proved statements; the conjectures are explicitly separable.
