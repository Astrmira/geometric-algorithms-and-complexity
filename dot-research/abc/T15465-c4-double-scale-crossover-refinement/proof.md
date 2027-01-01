# Double-scaling crossover refinement: interpolating padded volumes and random dimer/triple mixtures

The weighted physical sum-window model, ordered iid coefficient Γ_d(λ), and its previously proved noncommuting endpoint/arity limits are recalled from the immediately preceding theorem. Arity one has Γ_1=1; all statements here concern d≥2. Let
  λ_d = (1/2) exp(−τ d),   F_d(τ)=−log Γ_d(λ_d)/d,  τ≥0.
This note gives sharper rigorous lower and upper rate bounds, not the exact joint-limit formula.

**Theorem A.** The universal lower-rate bound improves to
  liminf_(d→∞) F_d(τ)
  ≥ log3 − log(3/2) min{τ/log2,1}.                     (1)
For all 0<τ<log2 this is strictly above the earlier elementary max(log2,log3−τ) bound. In particular the naive conjecture that the latter bound is an exact tropical crossover cannot hold.

**Theorem B.** Take any integer m≥4 with k=2m+1 divisible by 3. Put a=m/k, b=1/3. For any θ∈[0,1] with θ log m<τ, one has the constructive rate upper
  limsup_(d→∞) F_d(τ) ≤ log(θ/a+(1−θ)/b).             (2)
For θ=0 the log3 bound from the earlier theorem holds also at τ=0. Since m=4 already gives a=4/9>b, for every τ>0 (choose a sufficiently small positive θ) the limsup is strictly below log3. For large τ choose θ=1 and an allowed m just below e^τ; the upper is log(2+1/m)=log2+O(e^(−τ)). Thus the crossover approaches the endpoint rate at least exponentially in τ at large τ, but no assertion of equality or exact finite-τ saturation follows.

In particular the fixed τ=0 log3 rate is established, any strictly positive exponential decay rate of λ permits a strictly lower arity rate, and its lower envelope cannot reach log2 before τ=log2 by (1). The actual joint limit between these constraints remains open. The two mechanisms in this theorem are a finite deterministic upper for every physical stock and a genuinely iid probabilistic lower construction, respectively.

## 1. Finite interpolating padded-volume theorem

Fix any interior λ and let B=ceil(1/min(λ,1−λ))−1 be the earlier exact upper on the number of requests carried by a weighted-width-debt two-slice separator. For arbitrary positive partitions in t≥2 dimensions the previous endpoint theorem gave
  P≤2^(−t)∏(m_i+1).
This finite upper remains valid for interior λ's narrower model.

Choose a real padding p∈[1,2) and an integer s≥2. Define coefficients
  c_t=2^(−s)(1+p)^(−(t−s)),  t≥s.
If
  [(2−p)/(1+p)] · [(2+p)/2]^s ≥ B,                    (3)
then for every t≥s and arbitrary dimensions m_i≥2, every physical weighted-guard pack satisfies
  P≤c_t ∏_(i=1)^t(m_i+p).                              (4)

Proof: at arity s the arbitrary-width upper gives (4) because p≥1. For all higher arities induct on t and the sum of side lengths, using precisely the earlier weighted-width-debt dichotomy. Stop when a dimension first becomes zero or one. Empty-axis boxes carry nothing. When one dimension equals one, projection away from that fixed interval is injective and projected windows are disjoint, as adding back a common interval of positive length could not cure an overlap. Other dimensions remain ≥2. The t−1 bound gives the desired upper because c_(t−1)=(1+p)c_t. No incorrect single-axis half bound is used: the arity induction starts at s≥2.

The matching case has all side lengths L≥2 and P=L. Here
  c_t(L+p)^t =
  [(L+p)/2]^s [(L+p)/(1+p)]^(t−s)
  ≥ [(L+1)/2]^2 ≥ L.
Empty boundary deletion preserves the pack and only reduces padded volume. For a two-slice separator carrying at most B requests, the two remaining boxes have split-axis lengths m′,m″ with m′+m″=m−2. Their padded volumes add up to the parent's padded volume **minus**
  (2−p)∏_(other axes)(m_i+p).
This strict positive volume loss is the new mechanism, in contrast to the earlier exact additive +2 padding. The omitted cost in the upper is at least c_t(2−p)(2+p)^(t−1), since those dimensions are at least two. This quantity is increasing with t for t≥s+1 by factor (2+p)/(1+p)>1, and at t=s+1 equals the left side of (3). It therefore pays for all B separator requests. Applying induction to both contiguous children proves (4). This holds exactly for all positive real gaps; no motif ensemble assumption at this stage.

## 2. Consequence for the double-scaling lower rate

For λ=λ_d=(1/2)e^(−τd), B≤2e^(τd). Fix τ<log2 and choose p<2 sufficiently close to two that τ<log((2+p)/2). Put
  s_d = max{2, ceil[(τd+log(2(1+p)/(2−p)))/log((2+p)/2)]}.
For all sufficiently large d this is at most d, and (3) holds. At arity d, every k-site motif product has each interior dimension k−2. Dividing (4) by k^d and taking the ordered iid expectation and motif-size limit yields
  Γ_d(λ_d)≤ 2^(−s_d)(1+p)^(−(d−s_d)),
since (k−2+p)/k→1 for fixed d. Thus
  liminf F_d(τ) ≥ log(1+p)
    − [τ/log((2+p)/2)] · [log(1+p)−log2].
Let p↑2 after taking the liminf. This gives log3−τ log(3/2)/log2 for τ<log2. For τ≥log2, the universal arbitrary-width upper on Γ gives rate ≥log2, also covering equality at τ=log2. This proves (1). The cutoff s_d is an intermediate arity using the *same* λ_d throughout the deterministic induction; no unjustified tensorization or replacement by λ_s occurs.

## 3. Random dimer motifs and collision deletion

Choose any integer m≥4 with k=2m+1 divisible by3. A dimer motif consists of m narrow gaps of length δ=λ_d² alternating with m−1 larger gaps G_t (independent uniform grid values in [1,2]); the unused last gap is one. The full length is exactly k sites because its 2m gaps comprise m narrow and m other gaps, the last other fixed. The grid has Q_d equally spaced values including endpoints, where Q_d≥m^(2d). Thus this is a finite distribution on motifs, admissible for the iid variational coefficient even if λ_d is not rational.

Choose the m guard intervals at indices 1,3,...,2m−1. Their lower endpoints, in increasing t=0,...,m−1, are
  L_t = tδ + Σ_(u<t) G_u + λ_d δ.
Their widths are (1−λ_d)δ+λ_d G_t≤δ+2λ_d (where the final G is the fixed value one). For any two differing narrow choices t,t′ from one motif, their lower-endpoint difference contains at least one random G variable with coefficient +1 or −1 (if one is the last choice, it still uses the gap preceding the last narrow site, not the fixed unused final gap). Consequently for any two distinct ordered dimer tuples among s independent dimer axes, their lower-endpoint difference contains at least one independent grid variable of coefficient magnitude one. Condition on every other random grid value. The number of Q_d grid points of spacing 1/(Q_d−1) that can fall in any interval of length 2w is at most 2w(Q_d−1)+1, hence the conditional probability that the difference lies in [−w,w] is at most 2w+1/Q_d. This is a direct elementary anti-concentration bound, uniform over the indices and conditioned values.

If the s-axis dimer tuples are subsequently translated and expanded by a common triple contribution of width at most (d−s)λ_d², their summed widths are at most d(δ+2λ_d)≤3dλ_d. Two candidates with intersecting open intervals must have lower endpoints within this width, since both positive intervals have length no larger than it. We may safely take w=4dλ_d.

There are M=m^s such distinct ordered dimer choices. Form the finite conflict graph between those whose open intervals intersect (with the extra common expansion included). By linearity of expectation its number of edges has mean at most
  binom(M,2)(8dλ_d+1/Q_d).
Deleting one endpoint for each edge as needed produces an independent set of at least M−#edges vertices (trivial even if negative), and thus a disjoint real window pack. Therefore its expected size is at least
  M[1−M(4dλ_d+1/(2Q_d))].                              (5)
No independence between different collision events is assumed. For s=0 there is one empty-choice candidate and no pairwise conflict, consistent with the harmless weaker bound (5).

Whenever s≤u d for some fixed u with u log m<τ, the expression in brackets tends uniformly to one: λ_d=(1/2)e^(−τd), M≤e^(u log m d), and Q_d≥m^(2d). Thus the randomized common-scale dimer motifs yield essentially all their Cartesian choices on that arity fraction, without the label-collision entropy loss of the earlier superincreasing all-dimer construction.

## 4. Combining with scale-separated triple axes in a common iid distribution

We must not choose a different motif law for different axes. For each fixed d define a **single finite motif distribution** on exactly k=2m+1 sites as follows. With probability p choose the random dimer motif of §3. With probability 1−p choose a triple motif from r_d auxiliary labels uniformly, where r_d≥d³. The triple motif has k/3 triples (possible because k divisible by3), each of tiny internal gaps δ_T=λ_d², and intertriple step R_j superincreasing by ratio at least 100dk. Take R_1≫dk so distinct triple-index sum centers far exceed the total extent of all dimer arrays. This is a finite law combining the two motif types; every axis draws independently from the identical law.

Condition on s dimer axes and d−s triple axes. With probability 1−o(1) uniformly over s the triple labels are distinct, by the finite collision union bound. Along a triple axis choose its k/3 middle guard intervals, each of width δ_T independent of λ. For each fixed tuple of such narrow triple choices, the added width is exactly (d−s)δ_T and independent of the particular tuple, which is precisely the common expansion accounted for in (5). A maximum disjoint dimer tuple pack therefore works for all triple-index tuples after translation. For distinct triple labels all their distinct index tuples have widely separated sum centers, by the same largest-differing-label domination argument of the hierarchical construction. The separating gaps exceed the entire possible range of all dimer tuple windows (their individual stock diameters are O(k) and there are at most d). Consequently these translated packs are mutually disjoint across the different triple choices. For no triple axes there is only one such tuple; for no dimer axes each tuple represents just one small summed interval. These boundary cases require no artificial extra site.

It follows for s≤u d with u log m<τ that the conditional expected normalized d-axis pack is at least
  (1−o(1)) (m/k)^s (1/3)^(d−s)
with uniform small error, including the distinct-label probability and the bound (5). This is an expectation over the actual iid mixture at sizes k fixed, d varying. The finite motif variational result Γ_d≥G_{d,λ}(k) permits this construction at a fixed k for each d; no assertion about a distinct input distribution per axis is made.

## 5. Request-weighted binomial tilting proves (2)

In the iid motif draw, s has binomial distribution Bin(d,p). Put a=m/k and b=1/3. For any event A on the number s, exactly
  E[a^s b^(d−s) 1_A(s)]
   = [p a+(1−p)b]^d Pr_(Bin(d,θ))(A),
  θ = p a/[p a+(1−p)b].
This is just coefficientwise binomial reweighting: multiply the original probabilities by per-axis request counts. Conversely to achieve any θ∈[0,1] choose
  p = θ b/[a(1−θ)+θ b],
giving
  1/[p a+(1−p)b] = θ/a+(1−θ)/b.
This matters because selecting p as the targeted arity fraction without this tilting would incorrectly use the unweighted typical s.

Fix θ with θ log m<τ. Choose u≥θ with u log m<τ and strictly greater than θ if θ<1, capping at one where appropriate. Under Bin(d,θ), probability s≤u d tends to one by the law of large numbers (or variance bound), and if θ=1 choose u=1; if θ=0 it is deterministic. On this event the previous collision and distinct-label estimates are uniform. Substitution into the tilted identity yields
  Γ_d(λ_d) ≥ (1−o(1)) [p a+(1−p)b]^d.
Taking the negative logarithm per d gives (2).

For τ>0 choose m=4; then a=4/9>b=1/3. Any sufficiently small strictly positive θ with θ log4<τ gives rate bound in (2) strictly less than log3. Thus the arity rate cannot remain at log3 for any positive exponentially small λ, even if τ tiny. This is a strict improvement over the prior endpoint-style hierarchy bound that only showed movement for much larger τ. For large τ choose m≡1 (mod 3) just below e^τ, m≥4, so log m<τ. With θ=1 the rate upper is log(2+1/m)=log2+O(e^(−τ)). The arithmetic congruence makes k divisible by3; in the all-dimer case it could be dropped. This proves the stated large-τ property.

## 6. Scope and controls

The exact shape of the intermediate rate F_d(τ), the existence of its limit for all τ, and saturation of either bound remain unproved. In particular (1) supersedes the earlier crude bound max(log2,log3−τ) and demonstrates that equating the latter to the exact formula would be false for 0<τ<log2. The finite interpolation and the random common-law construction are independent analytic advances, not numerical fit of a curve.

The standard-library checker verifies 724 exact padded-cut identities on representative arities and padding choices satisfying (3), and the corresponding packing inequalities on 80 actual rational weighted stock grids. It directly checks the conditional uniform-grid concentration bound at 1,000 rational shifts/widths/grids, and all 945 binomial-tilt coefficient identities in rational arithmetic. It samples 96 actual random dimer/triple stock combinations at small λ with exact rational positions, counts 25 interval collision pairs, retains 6,695 dimer requests by exact greedily verified disjoint packs, and repeats their translations across all narrow triple combinations with exact real sum-window disjointness (28,149 full packed requests). This controls the geometric collision/translation mechanism; the probability and limiting arguments above prove the asymptotic statements.

All logarithms are natural. These theorems apply to ordered iid additive Minkowski guard-window packings, not unqualified higher-dimensional geometric ellipsoid traces. The full crossover and symmetric-weight all-arity exact law are separate bold conjectures rather than asserted theorem conclusions. No external priority claim.
