# Exact endpoint asymptotics for the unrestricted all-arity iid physical capacity

## Main theorem

For the singleton interval guard model, in any fixed integer arity d≥2, let Γ_d^±(C) be the inferior/superior asymptotic normalized optimal packing envelopes over *all* common iid k-site motif laws with individual aspect ≤C k^(d−1). No minimum-gap scale spread restriction is imposed. As C↓0,
  Γ_d^−(C)=C−(1+o(1)) C^(1+1/d),
  Γ_d^+(C)=C−(1+o(1)) C^(1+1/d).                   (1)

At the opposite endpoint C=C_*(1−e), C_*=2^(1−d), e↓0, we also prove for all fixed d≥2 the exact unrestricted first derivative
  Γ_d^±(C_*(1−e))=2^-d[1−e D_d+o(e)],              (1a)
where D_d is the pure iid sum/max derivative pressure previously identified for the exact moderate-spread curve. The proof is in §6 and does not assume unrestricted equality to moderate in the interior.

This sharp fractional second term goes beyond the already proved universal leading slope Γ_d(C)/C→1. For d2 it follows directly from the separate unrestricted exact root curve. For d≥3 the new proof combines a *physical extreme-scale exclusion* (two tiny axes cannot support a positive normalized packing), iid independence, and an intrinsic volume-deficit statistic. It does not assume every law is moderately spread, nor use the unproved unrestricted=moderate equality in higher arity.

There is also a necessary homogeneity statement at this endpoint. For d≥3, along any essentially second-order-optimal iid laws in the iterated large-k/small-C regime specified in §5, the intrinsic volume deficit b of an independently drawn motif satisfies
  b/C^(1/d) → 1 in probability,
and the probability of even one highly tiny scale relative to another in a tuple tends to zero. This contrasts with the proved nonconstant density budgets near saturation in d≥4 for moderate scale laws. We do not assert finite-C homogeneity or unrestricted scale-collapse throughout the interior.

All statements concern the singleton true open interval model, not arbitrary locality kernels (for which the leading slope was proved separately).

## 1. Physical volume deficit and width bound

For fixed C>0 and k large put A=C k^(d−1). In motif j let δ_j be the actual minimum site gap, and a_(j,i) its positive gaps, i=1,...,k−1. Define the intrinsic statistic
  b_j=1−[Σ_i a_(j,i)]/(Aδ_j k) ∈[0,1].            (2)
Each b depends only on its own motif and is iid under the common law. The exact diameter is Aδ_j k(1−b_j), and the total fractional deficit of its k−1 actual gaps is Σ_i(1−a_(j,i)/(Aδ_j))=k b_j−1.

A full disjoint pack of P actual open sum windows has sum of interval lengths ≤the sum of actual axis diameters. Every full interval has width at least Σ_j δ_j. Therefore, putting p=P/k^d,
  p≤C [Σ_j δ_j(1−b_j)]/[Σ_j δ_j]
    ≤C(1−min_j b_j).                             (3)
In particular p≤C pointwise, regardless of scale ratios, labels, or motif irregularity.

The homogeneous physical arithmetic construction already gives for C<C_* a true common iid lower x^d, x^d=C(1−x), with no restrictions needed for its applicability to the unrestricted envelope. As C↓0, x=C^(1/d)(1+o(1)), hence
  x^d=C−C^(1+1/d)(1+o(1)).
Thus the inferior envelope has the claimed lower and it suffices to prove an upper on any near-optimal common iid laws.

## 2. Two or more very small minimum-gap scales force negligible packing

Let R=√k (any R→∞, R=o(k) would suffice for the fixed-C large-k analysis), and δ_max=max_j δ_j. Designate a motif tiny in this tuple if
  Aδ_j/δ_max < R.                                 (4)
For fixed C and d≥3, eventually A≥R, so at least one maximum-scale motif is not tiny. Its minimum gap equals δ_max.

If a tuple has h≥2 tiny axes, fix particular guards of all its d−h nontiny axes. Their sum is a fixed open interval of positive width W≥δ_max, since a maximum-scale axis is among the fixed ones. The full windows in this slice are obtained by adding this fixed interval to sums of the tiny-axis guards; their total individual width is ≥W each. All their starts and endpoints lie in a common interval of length at most
  W + Σ_(tiny j) diameter_j ≤ W+h R k δ_max,
because by (4) each tiny diameter≤Aδ_j k<R k δ_max, with one such contribution per tiny axis. Consequently the number of disjoint full windows in this one slice is at most
  1+h R k δ_max/W ≤1+h R k.
There are at most (k−1)^(d−h) fixed-guard tuples. Summing,
  P/k^d ≤ k^(−h)(1+h R k) ≤ k^(−2)+d R/k=:s_k→0.   (5)
This bound is uniform over all actual gap vectors and does not invoke mean distributions or independence. The key is that two tiny dimensions would need order k² distinguishable combinations in a physical interval of only O(Rk) fixed-minimum-width units.

## 3. Independence makes single-tiny events rare for near-leading-optimal laws

Consider any common iid law at fixed C,k, and let E_2 be the tuple event of at least two tiny axes. If k is large enough that A≥R and s_k≤C/2, then (3) and (5) give the exact deficit bound
  C−E p ≥(C−s_k) Pr(E_2) ≥(C/2)Pr(E_2).           (6)

For independent minimum-gap values δ_1,δ_2 of the common law define
  ρ=Pr(Aδ_1<R δ_2).
For d≥3 we can use three independent labeled draws. Conditional on δ_3, the events δ_1<(R/A)δ_3 and δ_2<(R/A)δ_3 are independent with the same probability h(δ_3) (strict inequalities, including any atoms, are retained). Their joint event implies that both first and second axes are tiny relative to the maximum in the full tuple. Its probability is E h(δ_3)^2 ≥ (E h(δ_3))²=ρ². Hence
  ρ²≤Pr(E_2).                                     (7)
There is no need to assume which of the remaining axes realizes the maximum. The event E_1 of at least one tiny axis implies at least one ordered pair (i,j) with Aδ_i<R δ_j, since a realizing maximum j is nontiny and distinct from i. Thus by the union bound
  Pr(E_1)≤d(d−1)ρ≤d(d−1) sqrt(Pr(E_2)).            (8)

Combining (6)–(8), any common law with expected relative deficit (C−Ep)/C = O(C^(1/d)) in the small-C regime obeys
  Pr(E_1)=O(C^(1/(2d)))
for all sufficiently large k with s_k≤C/2. In particular such almost-leading-optimal laws cannot put substantial probability on even a single tiny-axis relation in a d-tuple, though absolute minimum gap ratios may still grow without bound. This argument specifically exploits d≥3 independent draws; it is not applied to arity two, already exact by separate work.

## 4. Product bound on the no-tiny event

On the event E_1^c that no axis is tiny, set ε=R^(-1/2)→0. Call a guard of motif j relatively narrow when its actual gap a_(j,i)<ε Aδ_j. A full interval containing any nonnarrow guard has width ≥ε Aδ_j≥ε R δ_max=√R δ_max, by no-tiny. Since all selected widths add to at most d A k δ_max=d C k^d δ_max, at most d C k^d/√R windows use any such nonnarrow guard.

By (2), if motif j has N_j relatively narrow guards then
  (1−ε)N_j≤Σ_i(1−a_(j,i)/(Aδ_j))=k b_j−1≤k b_j.
After deleting the exceptional windows, at most the product ∏_j N_j combinations remain. This gives the exact uniform inequality
  p≤ [∏_j b_j]/(1−ε)^d + d C/√R                (9)
on E_1^c. We deliberately do not need the sharper half-count product cap from the moderate-pressure theorem; (9) works with b_j∈[0,1] and its error relative to C tends to zero independently of C once R→∞.

## 5. Deduce the exact second-order correction and asymptotic volume homogeneity

We use the iterated-envelope meaning of C↓0 after k→∞. To prove the superior bound in (1), take an arbitrary sequence C_n↓0 and, for each C_n, a sufficiently large k_n and common iid law with expected p_n within o(C_n^(1+1/d)) of the superior envelope at C_n. Such a choice can always be made along arbitrarily large k_n by the definition of superior limit and arbitrary law approximation to its supremum. Choose k_n so that A≥R, s_(k_n)≤C_n/2, and R_(k_n)→∞; e.g. increasing k arbitrarily fast is allowed here. The theorem makes no claim for an unrelated simultaneous limit violating these large-k conditions. The following argument applies also to any sequence of common iid laws meeting those conditions and the stipulated near-optimal deficits.

Put τ_n=C_n^(1/d). By the homogeneous physical lower, the chosen near-superior laws have
  (C_n−E p_n)/C_n ≤ (1+o(1)) τ_n,                 (10)
so (6)–(8) imply Pr(E_1)=O(√τ_n)→0.

Fix any ε0∈(0,1). Let q_n denote the marginal probability that the intrinsic statistic of one motif is ≤(1−ε0)τ_n. By iid independence the probability all d statistics are in that low region is q_n^d. On its intersection with E_1^c, (9) and τ_n^d=C_n give
  p_n/C_n ≤ [(1−ε0)^d]/(1−ε)^d + d/√R
             = (1−ε0)^d+o(1).
The right side is bounded strictly below one for large n. On all tuples p_n≤C_n by (3). Hence (10) implies that the probability of this intersection tends to zero (indeed O(τ_n) for fixed ε0). Its complement within the all-low event has probability ≤Pr(E_1)→0. Consequently q_n^d→0, giving
  Pr(b≤(1−ε0)τ_n)→0.                              (11)
This deduction does not condition the iid statistic on having no tiny axes; their exceptional probability is handled separately.

With probability tending to one all d statistics satisfy b_j≥(1−ε0)τ_n by the union bound. Applying the exact global width cap (3) to *all* events, not just scale-moderate ones, now yields
  (C_n−E p_n)/(C_n τ_n) ≥ E[min_j b_j]/τ_n
                         ≥ (1−ε0)(1−o(1)).
Let ε0↓0. Since C_n was arbitrary and near-superior laws can approximate their envelope to o(C_n τ_n), this proves the missing superior bound of (1). Coupled with the existing inferior lower, both envelopes have exactly the claimed second-order asymptotic.

The necessary upper side of volume homogeneity follows from the same proof. For a sequence of essentially second-order-optimal laws satisfying (10), (3) gives
  E T_n≤1+o(1),   T_n=min_j b_j/τ_n.
For every ε>0 we have Pr(T_n<1−ε)→0 by (11). For any fixed η>0,
  E T_n ≥ (1−ε) Pr(T_n≥1−ε) + (η+ε) Pr(T_n≥1+η).
Taking limits using the mean upper, then ε↓0, yields Pr(T_n≥1+η)→0. By iid independence this last probability equals Pr(b/τ_n≥1+η)^d. Therefore
  b/τ_n→1 in probability
under the common motif law. This is an intrinsic volume statistic, not a claim that every individual gap length concentrates; the law can still use highly heterogeneous microscopic guard patterns.

For d=2, substitute the exact unrestricted root x²=C(1−x) already proved: x~√C so (1) follows immediately. The necessary volume-homogeneity argument above is stated only for d≥3, because (7) needs three independent labels.

## 6. The unrestricted near-saturation derivative equals the moderate derivative

Now fix d≥3 and let C=C_*(1−e) with C_*=2^(1−d), e↓0. The existing moderate-spread all-arity realization and derivative theorem give
  Γ_d^−(C) ≥ M_d(C) = 2^-d[1−e D_d+o(e)],
where D_d=inf over iid z∈[0,1] of E max(Σ z_i,1−max z_i). The unrestricted normalized packing has the universal bound p≤2^-d, independent of C.

Choose near-superior common iid laws along arbitrary e_n↓0 and sufficiently large k_n, within o(e_n) of their envelope. The displayed lower shows (2^{−d}−E p=O(e_n)). At such k choose R=√k as before with A≥R and s_k≤2^(-d−1). On event E_2 (at least two tiny axes), inequality (5) gives p≤s_k, hence
  Pr(E_2)≤[2^-d−E p]/[2^-d−s_k]=O(e_n).
By exactly the same iid conditional-square argument (7) and union bound (8),
  Pr(E_1)=O(√e_n)→0.                             (12)
This rare-scale conclusion does not settle individual highly tiny tuples; it lets us remove their nonnegative deficits after an appropriate bounded truncation.

On E_1^c, use the previous nonnarrow removal and N_j bounds of §4, but now cap the remaining guard count:
  q_j=min(b_j,1/2).
There is a uniform bound
  p≤∏_j q_j+O_d(ε)+d C/√R.
Indeed after discarding the selected windows containing a nonnarrow guard, fix one chosen guard in every axis with N_j≤k/2. Project away their fixed intervals. If at least two axes remain, their projected sums are disjoint, so the previous unrestricted product theorem bounds them by (k/2)^(remaining arity). If exactly one remains, its fixed positive outside width excludes adjacent guards, giving ≤k/2; if none remains, at most one choice. Thus the retained pack is ≤k^d∏ min(N_j/k,1/2). Since N_j/k≤b_j/(1−ε) and all normalized factors lie in [0,1], this product differs from ∏q_j by at most O_d(ε). The width cap (3) also gives p≤C(1−min b_j)≤C(1−min q_j). Hence, on E_1^c,
  p≤K_C(q)+O_d(ε+C/√R),
  K_C(q)=min(∏q_j,C(1−min q_j)).                  (13)
Each q_j is again an intrinsic iid statistic, without conditioning on E_1^c. For the chosen large-k approximations we can make the error in (13) o(e_n) (choose k_n arbitrarily large at each fixed C_n), while maintaining the probability estimate (12).

Set z_j=(1−2q_j)/e_n∈[0,1/e_n]. The earlier exact derivative conversion gives
  [1−2^d K_C(q)]/e_n
   =f_(e_n)(z)
   =max([1−∏(1−e_n z_j)]/e_n, 1−max z_j+e_n max z_j).
Truncating each z_j downward to one cannot increase f_e for 0<e<1. The exact argument is useful here: if any z_j>1, the original first term is ≥max z_j>1 because all factors lie in [0,1], the new first term decreases, and the new second term becomes exactly e<1. If no z_j>1 nothing changes. Write `z̃_j=min(z_j,1)`. On this compact domain 0≤f_e(z̃)≤d, by the product union bound and the second branch being ≤1. Moreover f_e(z̃) tends uniformly to max(Σ z̃_j,1−max z̃_j).

On E_1^c, inequality (13) implies
  [1−2^d p]/e_n ≥ f_(e_n)(z̃)−o(1).
On E_1 the actual physical left side is still nonnegative by the universal bound. Because the truncated f_e is bounded by d, comparing the unconditional expectation loses at most d Pr(E_1)=o(1) on the excluded event. Hence
  E[1−2^d p]/e_n ≥ E f_(e_n)(z̃)−o(1)
                  ≥ inf_(iid on [0,1]) E f_(e_n)−o(1)
                  → D_d in the lower-limit sense.
The truncated z̃_j are iid functions of each own motif, and this is exactly why we discarded the bad event by its small unconditional probability rather than conditioning the statistic.

This proves the superior-bound part of (1a) along arbitrary e_n; the moderate-spread physical lower gives the matching inferior bound. In d2 (1a) follows from the exact unrestricted root curve, whose derivative D_2=2/3 agrees with the previous scalar derivative calculation.

Consequently the previously established strict inequality D_d<d/(d+1) for d≥4, and indeed its at-least-three-support-mark structure, now have a numerical first-order interpretation for the **unrestricted** physical capacity as well: its leading saturation loss is the same exact D_d, strictly smaller than that of the homogeneous x^d root curve. Because the true moderate-spread construction realizes M_d, the improvement exists physically without any exceptional scale events. What we do not conclude is that every unrestricted finite-C optimizer's intrinsic statistics must have a specific number of support points, or that unrestricted and moderate curves coincide beyond this derivative.

## 7. Consequences

The unrestricted heterogeneous capacity from earlier is C/(1+2^(d−1)C)=C−2^(d−1)C²+O(C³) at small C. By (1) the common iid penalty therefore has exact leading order
  Λ_d(C)−Γ_d^±(C) = (1+o(1)) C^(1+1/d),
since d≥2 and C²=o(C^(1+1/d)). This gives a natural asymptotic quantitative separation between the two models, now much sharper at the low-aspect endpoint than the previous generic strict-gap formula.

Moreover the exact moderate-spread pressure M_d(C), being between the homogeneous physical lower and the just established unrestricted superior upper, shares the same sharp second-order small-C expansion. Thus very low aspect restores the homogeneous budget asymptotically in the stated intrinsic sense, even for unrestricted laws, while near saturation moderate-spread d≥4 has the previously proved physical nonconstant-density symmetry breaking. No extrapolation to the finite-C unrestricted d≥3 curve is claimed.

## 8. Independent exact controls

The standard-library checker constructs real rational gap stocks with arbitrary relative scales, enumerates their actual full guard sums and greedy maximum disjoint interval pack, verifies the two-tiny count and no-tiny product bounds, and uses exact finite iid scale laws to check (7)–(8) including atoms and strict order. The double-limit and necessary homogeneity arguments are analytic; the controls do not use empirical estimates of an envelope.
