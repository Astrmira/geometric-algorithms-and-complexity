# One-sided focal depth: a stronger exact interior radius theorem, example, and conjecture

## Definition

For a nonempty positive radius set ℛ and 0<η<1 define its below-focal logarithmic depth D_η(ℛ) as the supremum of chain lengths m for which there exist T>0 and STRICTLY decreasing radii R_1>...>R_m in ℛ∩(0,T) such that
   (T-R_{i-1})/(T-R_i) ≤ η     for 2≤ i≤m.
We permit the supremum to be infinity. The endpoint T need NOT belong to ℛ and may vary with the chain. If D_η is infinite for one fixed η<1, it is infinite for every η'<1: in sufficiently long chains retain every h-th label with η^h<η'. Thus the property of infinite focal depth is independent of that fixed geometric factor.

## 1. Theorem: infinite below-focal depth suffices

If D_{1/2}(ℛ)=∞, then ordinary (bounded interior) balls of radii in ℛ in R³ have infinite heavy chromatic number, with strict exact-k witnesses using at most c prescribed radii for every c,k. This does NOT require that ℛ have an actual finite positive accumulation point approached from below.

Proof: use the previously proved finite aspect-ratio hierarchy theorem. For given c,k it gives fixed thresholds θ_i>0 such that a palette s_1²,...,s_c² with s_{i-1}<θ_i s_i suffices to realise the non-c-colourable exact-k forest hypergraph. Choose η'<min_i θ_i² and an m=c chain relative to focal T using infinite depth and subsequence skipping. Define
   ρ_i=(T-R_i)/(T+R_i),     s_i=√ρ_i.
Then exactly
   ρ_{i-1}/ρ_i
      = [(T-R_{i-1})/(T-R_i)] [(T+R_i)/(T+R_{i-1})]
      < η',
since R_i<R_{i-1}. Consequently s_{i-1}<θ_i s_i. Apply the finite hierarchy theorem, then the exact-radius saddle transfer with focal radius R_0=T. Every actual witness radius is T(1-ρ_i)/(1+ρ_i)=R_i, a genuine selected member of ℛ. Both the focal scale and the finite cluster may depend on c,k. This proves the claim.

If c=1 the conclusion is immediate from one radius, and no threshold is needed. For all c>=2 the foregoing applies. The original below-accumulation theorem is a special case: arbitrarily close radii to a fixed T from below give arbitrarily long chains by choosing the farthest chain label first and the other labels successively closer, then reversing their order.

## 2. Explicit sole-overhead-accumulation compact palette with infinite interior chromatic number

Consider the rational compact positive set
   ℛ_* = {1} ∪ ⋃_{j≥1} { T_j - 2^{-j-3} 2^{-ℓ} : 0≤ ℓ < j },
   T_j=1+2^{-j}.
Every j-block lies in [1+(7/8)2^{-j},1+2^{-j}), disjoint from all other blocks because the next block lies below 1+2^{-j-1}. Each block is finite. The unique accumulation point is 1, approached only from ABOVE; it belongs to ℛ_*. There is no infinite sequence of distinct members approaching any positive endpoint from below. Yet the j-block itself gives a below-focal chain of length j at T=T_j, with exact consecutive distance ratio 1/2 after reversing the ℓ order. Hence D_{1/2}(ℛ_*)=∞ and the strict ordinary bounded-ball chromatic number is unbounded in every heavy threshold.

This proves that the absence of an actual below-accumulation point is NOT a barrier, and that some previously unresolved compact upper-accumulating radius sets indeed have infinite interior heavy chromatic number. Their arbitrary finite local focal depth, not a single limit from below, is what matters.

## 3. A concrete finite-depth remaining family

For R_*>0 and 0<q<1, let
   ℛ_q={R_*}∪ {R_*+q^j:j=1,2,...}.
For any chain of length m>=2 with largest selected radius R_1=R_*+q^j (R_1 cannot equal R_* in such a chain), write s=q^j, L=T-R_1>0. All subsequent radii satisfy R_*≤R_i≤R_*+q s. Hence every below-focal distance T-R_i with i>=2 lies in [L+(1-q)s,L+s]. In particular their minimum/maximum ratio is at least 1-q. A chain obeying the η condition among indices 2,...,m gives
   1-q ≤ (T-R_2)/(T-R_m) ≤ η^{m-2}.
Thus m≤2+ log(1-q)/log(η), with the evident integer rounding. In particular D_{1/2}(ℛ_q)<∞ (and D_η≤2 if η<1-q). This shows why the current exact focal-chain method genuinely does not cover an arbitrary descending sequence from above. It is an obstruction to this construction, NOT an upper bound on the ordinary-ball heavy chromatic number of ℛ_q.

## 4. Above-focal depth, exterior analogue

Define above-focal depth by chains T<R_1<...<R_m in ℛ with (R_{i-1}-T)/(R_i-T)≤η. Again infinitude is independent of the geometric factor by skipping.

Suppose ℛ is contained in a compact positive interval [a,b] and has infinite above-focal depth. Choose an m=c chain with separation as small as needed. If T≤a/2, then all R_i-T lie between a/2 and b; their possible chain length at any fixed factor is uniformly bounded. Thus arbitrarily long chains have T>a/2. Take a fixed inversion pole distance p>2/a, so 2pT>1 uniformly. The exterior inversion construction above defines source nominal
    t(R)=p²R/(2pR-1),   r_0=t(T).
For R>T, t(R)<r_0 and both >p/2. The aspect ratio is
    ρ(R)=(r_0-t(R))/(r_0+t(R))
         =(R-T)/(4pTR-T-R).
On T∈(a/2,b), R∈[a,b] with R>T, the positive denominator is bounded above and bounded away from zero uniformly, since 4pT-1>2pa-1 and R,T>0. More directly 4pTR-T-R=R(2pT-1)+T(2pR-1)>0, with each summand bounded on the compact ranges. Therefore the ratio ρ(R_{i-1})/ρ(R_i) is at most a fixed factor times (R_{i-1}-T)/(R_i-T). By skipping enough chain entries we obtain all required finite hierarchy thresholds. The exact interior-pole inversion theorem gives genuine physical EXTERIOR witnesses of the prescribed radii, proving infinite EXTERIOR chromatic number. As before it does not prove the same for ordinary interiors.

Thus in a compact positive interval the two one-sided infinite-depth parameters are natural sufficient mechanisms for the two signed range families. Any infinite compact positive set has at least one infinite depth by Bolzano-Weierstrass, but it may have both.

## 5. Bold structural conjecture (explicitly unproved)

**Focal-depth conjecture.** For a nonempty radius set ℛ lying in a compact positive interval [a,b], the heavy chromatic number of ordinary balls in R³ is finite if and only if D_{1/2}(ℛ) is finite. Quantitatively one may hope for an upper bound depending only on the interval aspect b/a and the finite focal depth, rather than on the number of radii or their smallest absolute spacing.

The infinite-depth direction is now established above. The reverse is speculative and is not a consequence of the proof. In particular singleton palettes have depth 1, so even the unit-ball special case of its reverse direction is still a major open issue. The countable positive-limit geometric palette ℛ_q is a clean falsification target (finite depth). A single fixed-radius unbounded-heavy construction would immediately refute this conjecture. An infinite-depth exterior/finite-depth interior separation would affirm its proposed curvature orientation mechanism; it is not proved. It is possible to make compact positive sets with both depths infinite, only one depth infinite, or one unique above-accumulation point but unbounded *below* depth through finite blocks; naive accumulation-topology alone therefore cannot explain the proved interior behaviour.

This conjecture organises a broad radius-family classification problem and suggests a common multiscale geometric invariant. It is stronger than merely restating the residual finite-positive above-accumulation case. No proof, computational evidence, or external priority for the reverse direction is claimed.
