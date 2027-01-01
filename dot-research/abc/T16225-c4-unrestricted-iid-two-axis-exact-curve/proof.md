# Exact unrestricted common-law iid two-axis critical-aspect capacity

## 1. Main theorem, no minimum-gap spread restriction

For the singleton interval-guard model in d=2, let Γ_2^−(C), Γ_2^+(C) denote inferior/superior asymptotic normalized expected packing envelopes among **all** common iid motif laws with k-site individual site-gap aspect ≤C k. The law may depend arbitrarily on k; no restriction on the ratio of the two realized minimum gaps is imposed.

**Theorem.** For 0<C<1/2, let x∈(0,1/2) be the unique root
  x²=C(1−x).
Then
  Γ_2^−(C)=Γ_2^+(C)=x².
For C≥1/2, their common value is 1/4 (previous exact saturation). Thus the entire unrestricted physical iid two-axis critical curve is closed.

The lower is the earlier two-level arithmetic code (or the later exact moderate-pressure realization); it already uses a common iid law with fixed finite scale hierarchy per approximation stage. The new upper explicitly handles arbitrarily extreme minimum-gap ratios, including an entire factor of the aspect budget or more. It does not require the moderate-spread assumption of the previous upper and uses a different intrinsic statistic: the lost average gap volume, rather than merely a vanishing-scale narrow-gap count.

For d≥3 the unrestricted extreme-scale issue is not settled by this proof. Likewise this is not a nonsingleton kernel or general ellipse statement.

## 2. The intrinsic volume deficit and elementary width facts

Put A=Ck and m=k−1. A motif X has minimum positive site gap δ_X and actual gaps a_i∈[δ_X,Aδ_X]. Define its intrinsic statistic
  b_X=1−(Σ_i a_i)/(Aδ_X k) ∈[0,1].                 (1)
In fact it lies between 1/k and 1−m/(Ak), but the full unit interval is harmless. This statistic is determined by that motif alone, invariant under a common positive spatial scaling, and is iid under a common iid law. Its total diameter is exactly Aδ_X k(1−b_X).

For a pair of motifs X,Y and a disjoint pack of P actual full open guard sums, the total width of the P intervals cannot exceed the sum of the two diameters. Each full width is at least δ_X+δ_Y. Thus if b=b_X,c=b_Y,
  P/k² ≤ C [ (δ_X(1−b)+δ_Y(1−c))/(δ_X+δ_Y)]
         ≤ C(1−min(b,c)).                          (2)
The previous unrestricted singleton product bound also gives P≤k²/4. For any particular fixed guard interval in one motif, the selected guards in the other motif for its slice cannot include adjacent guards: adding the fixed positive length makes adjacent guard sums have overlapping open interiors. Hence any one-fixed slice has at most ceil((k−1)/2)≤k/2 rows.

We prove a uniform asymptotic bound for each pair; all errors below depend only on fixed C and k, not on the particular positive real gaps or the iid law. This uniformity is needed before taking a supremum over k-varying laws.

## 3. Moderate-scale pairs

Designate the motif with the larger minimum gap by D (ties arbitrary), the other by Y. Choose B_k=k^(1/4), so B_k→∞ and B_k/A→0. If δ_D/δ_Y≤B_k, take ε=sqrt(B_k/A)→0 and call a guard in a motif relatively narrow if a_i<ε Aδ of that motif. A full interval using a nonnarrow guard in either motif has width at least ε Aδ_Y. The sum of all chosen full widths is at most 2Akδ_D, so at most 2k B_k/ε=o(k²) windows use nonnarrow guards. In each motif the number N of relatively narrow guards satisfies
  (1−ε)N ≤ Σ_i (1−a_i/(Aδ)) = k b−1 ≤ k b,
by (1). After discarding the o(k²) exceptional windows, fixing the narrow guard choices bounds the remaining pack by N_D N_Y. Therefore uniformly on this moderate-scale event,
  P/k²≤bc+o(1),
where b,c are the intrinsic volume deficits of the two motifs, regardless of which has the larger δ. Combining (2) gives
  P/k²≤min(bc,C(1−min(b,c)))+o(1).                 (3)
We keep b,c in [0,1], not necessarily ≤1/2; the upper is only weaker than using the cap and is valid on the whole range.

## 4. Extreme-scale pairs: exact slice-width tradeoff

Now suppose δ_D/δ_Y>B_k. Denote by b the statistic (1) of the larger-minimum-gap motif D and c that of Y. The total-width bound, even before any discarding, implies
  P/k²≤C(1−b)+O(1/B_k).                           (4)
Indeed use the weaker lower Pδ_D on total selected width and note that δ_Y/δ_D<1/B_k. The distinction between b and c is real in this regime; it would be incorrect to replace (4) by a within-law moderate-scale identity.

Use a new deterministic threshold e=k^(−1/4)→0. Discard from an optimal pack every window whose D guard is not relatively narrow, i.e. its D gap is at least e Aδ_D. Those full widths are ≥e Aδ_D, so at most 2k/e=o(k²) are discarded. Let P' be the retained count. If P'=0 there is nothing to bound; assume it is positive. Let U be the number of actually occupied D guards among these windows, set z=U/k and
  θ=P'/(U k),   p=P'/k²=z θ.
Every occupied D guard is relatively narrow, so (1) gives z≤b/(1−e). The one-fixed slice bound gives θ≤1/2.

For Y gaps a_j define their normalized widths g_j=a_j/(Aδ_Y)∈[0,1], and let r_j count how many retained windows use Y guard j. Since a full tuple uses one D and one Y guard, r_j≤U (there is at most one identical pair in a disjoint pack), and Σ r_j=P'. Define
  T=(Σ_j r_j g_j)/(U k) ≥0.
Since Σ_j r_j(1−g_j) ≤ U Σ_j(1−g_j)=U(k c−1), we have
  T≥θ−c, and also T≤θ.                            (5)
Thus using more than a fraction c of Y guards per occupied slice incurs a positive normalized selected-width cost; this is the crucial correction to a purely narrow-count model at extremely different scales.

Let a=Aδ_Y/δ_D>0 (it may tend to zero, infinity, or anything between). Each retained fixed-D slice has all its physical full intervals in an interval of length equal to the fixed D guard width plus diameter of Y. Sum over its U occupied D guards. The retained full-width sum is at least P'δ_D+Aδ_Y U k T. The total slice spans are U Aδ_Y k(1−c)+Σ_(occupied D) a_i^D. Every occupied a_i^D<e Aδ_D by construction. Dividing by U kδ_D gives
  θ+aT ≤ a(1−c)+ e A/k = a(1−c)+C e.              (6)
Independently their total width is at most the sum of the full motif diameters globally, yielding
  p+a z T ≤ C(1−b)+C(δ_Y/δ_D)(1−c)
            ≤ C(1−b)+C/B_k.                       (7)
Equations (5)–(7) hold simultaneously for the actual retained pack, not an assumed optimal row selection or independent guard choices.

Put μ=1−c>0 (it is strictly positive for each actual finite motif). If θ≤Ce, then p≤Ce as z≤1 and no positive limiting count arises. Otherwise (6) forces μ−T>0 and a≥(θ−Ce)/(μ−T). Substitute into (7), multiply by μ−T, and use p=zθ to obtain
  [C(1−b)+C/B_k](μ−T) ≥ p μ−z C e T.
As 0≤T/μ<1 and z≤1, division yields the **uniform** estimate
  p≤C(1−b)(1−T/μ)+O(B_k^(−1)+e)
    ≤ C(1−b)[1−(θ−c)_+/(1−c)] +o(1).             (8)
The potentially tiny μ causes no unbounded division error because T/μ≤1; if c≥1/2 then θ≤c and the last factor is simply one. The discarded windows add only o(1) to P/k².

For a low-statistic dominant motif b≤x<1/2, z≤b+O(e) and p≤bθ+O(e). Thus in this case:
- If θ≤c, then p≤min(bc,C(1−b))+o(1).
- If θ>c, then c<1/2, so the denominator 1−c of (8) is bounded below. Optimizing over the common θ in the two inequalities
    p≤bθ+o(1),  p≤C(1−b)(1−θ)/(1−c)+o(1)
  gives
    p≤ F(b,c)+o(1),                              (9)
  where
    F(b,c)=b C(1−b)/[b(1−c)+C(1−b)].
Indeed the maximum of the minimum of one increasing and one decreasing affine function occurs at their intersection; extending θ to [0,1] can only weaken the bound. Since b≤x and c<1/2, all denominators are positive bounded below in terms of C,x, and the same additive o(1) applies uniformly. The independent cap (4) also remains available.

If the dominant statistic is high b>x, (4) suffices for the pair inequalities needed below. We do not assert a stronger harmonic cap in that case. The exceptional θ≤Ce yields o(1) by itself and is covered by every nonnegative comparison upper used subsequently.

## 5. Pointwise pair inequalities in the intrinsic statistic

Fix C∈(0,1/2) and its root x²=C(1−x). Call a motif low if b_X≤x and high if b_X>x. We now establish three pair inequalities, uniform in all scales, including both possible orientations of the minimum-gap ordering. Throughout p denotes the true normalized P/k², with a uniform additive o(1) allowed from §§3–4.

For two low statistics b,c≤x:
  p ≤ x²−K_L(b,c)+o(1), 
  K_L(b,c)=x min{b(x−c), c(x−b)}.                 (10)
For two high statistics b,c>x:
  p ≤ x²−K_H(b,c),
  K_H(b,c)=C(min(b,c)−x).                         (11)
For a mixed pair with low b≤x and high c>x:
  p ≤ x²+G(b,c)+o(1),
  G(b,c)=min{C(x−b), x b(c−x)}.                   (12)

The high-high inequality follows directly from (2) and the root identity. We verify both others, including the harmonic branch.

### 5.1. Ordinary product cap

On a moderate pair (3), or on the extreme low-dominant branch θ≤c, the product cap p≤bc+o holds. The other cap p≤C(1−min(b,c))+o follows from (2), or (4) if the low member is dominant, which is all that is needed for mixed pairs. For low-low, suppose b≤c. Then x²−bc≥x(x−c)≥x b(x−c) because b≤x≤1; the latter is K_L since b(x−c)≤c(x−b). The reverse ordering is symmetric.

For mixed, set t=x−b≥0 and s=c−x≥0. The gain above x² is ≤Ct by the cap and ≤b s−x t by the product. If (1−x)b s≤x t then b s−x t≤x b s. Otherwise x b s> x² t/(1−x)=Ct. Thus the gain is always ≤both Ct and x b s. This proves (12) on these branches, including b=0. If the dominant statistic is high on an extreme-scale pair, (4) gives p≤x²+o and hence (12) immediately.

### 5.2. Harmonic cap for low-dominant extreme pairs

Only the branch F(b,c) of (9) remains. Here the dominant b≤x. Extended to all c for which its positive denominator is defined, the exact factorization
  (x²+x b s)[b(1−c)(1−x)+x²(1−b)] − b x²(1−b)
    = x(t+b s)[x t−b(1−x)s],                     (13)
uses t=x−b, s=c−x and C=x²/(1−x). The bracket in the left is the positive denominator of F after multiplying by 1−x, and its numerator is b x²(1−b). This is an elementary algebra identity; the checker verifies it exactly on rational controls.

If b≤x≤c, then t,s≥0. In the range s≤x t/[b(1−x)] the two factors on the right are nonnegative, proving F(b,c)≤x²+x b s. Outside that range x b s≥Ct, so the independently valid cap (4) suffices. For b=0 the harmonic bound is zero and no division by b is needed. Hence mixed (12) holds on this branch too.

If b≤c≤x (both low), s≤0 and |s|=x−c≤t. Then t+b s≥0 because b≤1 and |s|≤t, and x t−b(1−x)s≥0. Equation (13) proves
  F(b,c)≤x²−x b(x−c)=x²−K_L(b,c).
If c<b≤x, F(b,c) is nondecreasing in c (its numerator is fixed and denominator decreases). Thus F(b,c)≤F(b,b)=b C/(b+C). The diagonal deficit satisfies
  x²−b C/(b+C)
    = C²(x−b)/[(x+C)(b+C)]
    ≥ x b(x−b),
because C/(x+C)=x and C/(b+C)≥x≥b. This is ≥x c(x−b)=K_L(b,c). The low-low inequality is proved also in this orientation. All regimes §§3–4 have been covered, including tiny normalized pack p=o(1), where the comparison upper is nonnegative (K_L≤x³<x²).

## 6. Tail-Cauchy inequality for the common iid law

Let ν_k be the arbitrary probability law of the intrinsic statistic (1) under the common iid motif law. Its independent copies b,c are iid, regardless of the joint scale event. The inequalities above are unconditional pointwise up to uniform o(1); we never condition iid statistics on scale regimes.

Write L=[0,x], H=(x,1]. For low b define
  r_b=x b/C≥0,  U_b=C(x−b)/r_b if r_b>0.
For b=0 assign its weighted tail contribution to be zero (its mixed gain is identically zero); no division by zero is needed. For high c define V_c=C(c−x)>0. Then (12)'s gain upper is
  G(b,c)=r_b min(U_b,V_c)
for b>0, with the zero convention above.

Let
  f(z)=∫_L r_b 1_{U_b>z} ν_k(db),
  g(z)=ν_k{c∈H: V_c>z}, z≥0.
The standard tail formula for the minimum of two nonnegative numbers (including the above weighted zero convention) gives
  ∫_(L×H) G(b,c) dν_k dν_k = ∫_0^∞ f(z)g(z) dz.
The squared low-tail integral is exactly the low-low deficit kernel:
  ∫ f²
    =∫_(L×L) r_b r_c min(U_b,U_c) dν_k dν_k
    =∫_(L×L) x min[b(x−c),c(x−b)] dν_k dν_k
    =:D_L.
At b=0 or c=0 the same identity is zero on both sides. The nonnegative integrals are finite even if U_b diverges near zero, since their explicit pair kernel is bounded. Similarly
  ∫ g²=∫_(H×H) C(min(b,c)−x) dν_k dν_k=:D_H.
Thus Cauchy-Schwarz gives total mixed gain ≤sqrt(D_L D_H).

Now integrate the pointwise bounds (10)–(12) over the independent pair of motifs. The probabilities of the low-low, high-high and two mixed orientations sum to one. Their baseline x² is therefore one total x², their deficits are at least D_L,D_H, and their mixed gain at most twice the last integral. Consequently,
  E[P]/k² ≤ x²−D_L−D_H+2sqrt(D_L D_H)+o(1)
            ≤ x²+o(1).
The error is uniform over all possible motif laws, because the pair estimates in §§3–4 were uniform. Taking the supremum over every common law at each k and then the superior limit proves Γ_2^+(C)≤x². The earlier actual physical arithmetic lower gives Γ_2^−(C)≥x². This completes the unrestricted theorem.

The proof uses the same iid tail-Cauchy architecture as the prior moderate-scale d2 pressure proof, but with a genuinely different pair penalty and weighted tail; the extreme-scale harmonic tradeoff is necessary to derive these new kernels. No claim is made that arbitrary tuples with huge scale ratios satisfy the earlier plain narrow-density product cap.

## 7. Scope and controls

This settles the scale-collapse conjecture in arity two: the optimal common iid physical capacity cannot exceed its moderate-spread optimum even with arbitrary k-varying scale hierarchies. It does not settle that assertion for d≥3. The full unrestricted heterogeneous curve from earlier remains C/(1+2C) below C=1/2, strictly greater than x²: at the root C=x²/(1−x), the ratio F_het/x²=1/(1−x+2x²)>1 for x∈(0,1/2). Thus the same-law requirement has a precise nonzero capacity cost in d2.

The standard-library checker validates exact finite physical slice inequalities for arbitrary rational gap scales, finite width removal and retained multiplicities, rational factorization (13), both harmonic low-low and mixed bounds, and the weighted-tail pair kernel identities on finite rational probability laws. Those are independent algebraic/finite controls; the uniform all-k restriction and iid convergence are proved above, not inferred from sampling.
