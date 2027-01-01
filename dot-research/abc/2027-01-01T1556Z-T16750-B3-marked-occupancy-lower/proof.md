# B3: marked-occupancy comonotone conditioned second moment at 1.202

**Status: PROVED** indistinguishability in total variation and vanishing expected squared centered-label correlation for every m≤(601/500)n in original fixed-count planting. Improves prior 1.198 by adding two true-label-specific marked-absence constraints. Together with independently proved 1.3025 upper, bracket [1.202,1.3025]; no closure of exact threshold, efficient algorithm or complexity result.

## 1. Original model and jointly typical observables

Use original IID Bernoulli(p=13/25) labels conditioned nonempty, q=12/25, a=pq, B=(q/p)^3. Each slot an unordered distinct triple, independent with replacement across slots; null uniform, plant weighted f=(0,25/13,25/169,3925/2197), exact finite empirical mean Z_σ. Uniform types Q=Bin(3,p), planted P=(0,432,36,157)/625. This is the same ordinary model as previous lower theorem `b3-fixed-count-isolate-occupancy-conditioned-second-moment-1198-proof.md`. We prove at m=floor(cn) for c=601/500 and subsample for smaller m.

Truncate each likelihood to typical prior label fraction |mean(σ)−p|≤n^-2/5, all four empirical planted slot type frequencies within n^-1/10 of P, and observed graph isolate count I_0 within n^(9/10) of n exp(−3c). These are previous proof's valid events. Add two new true-label-specific local counts:
 * J_0(σ,G): number of low-label vertices at which **no** incident slot has exactly one high peer.
 * J_1(σ,G): number of high-label vertices at which **no** incident slot has zero high peers.
Require each within n^(9/10) of n q exp(−3c·24/25) and n p exp(−3c·144/325), respectively.
Isolates are included in these mark-absence counts, if their own label matches the class. No conditioning on endpoint degrees that differ between null and true marginal model. Counts are predicates for a single candidate labeling and graph; J_0,J_1 are not claimed observable without a label assignment.

These additional events hold w.h.p. under the true planted joint experiment. Conditional any typical truth, the per-slot incidence probability of a fixed vertex of class x and the specified peer high count is (3/n)r_{x,M_x}+O(n^-7/5+n^-2), uniformly, by bounded f, balanced root marginal and typical empirical proportions. Here M_0=1, M_1=0, r_0=(0,24/25,1/25), r_1=(144,24,157)/325. Distinct slot endpoints; same vertex cannot occur twice in a slot. For two distinct fixed vertices joint specified incidence O(n^-2) uniformly. Hence no-mark probability exp(−3c r_{x,M_x})+O(n^-2/5+n^-1), and pairwise absence covariance O(1/n), by exact independent slots and the ratio of (1−p_v−p_w+p_vw)^m to (1−p_v)^m (1−p_w)^m. Summing conditional means with class sizes nπ_x+O(n^3/5) and variance O(n), Chebyshev proves tolerances. All previous typical events stay valid. Denote restricted mixture L_*; E_0 L_*=1−o(1) by lost true joint mass, and L_*≤original full likelihood. Finite normalization Z_σ^m=1+o(1) uniformly on typical array as previous proof.

## 2. Marked occupancy for two replicas

Fix two typical arrays σ,τ with Pearson overlap r, in four pair-type groups s=(σ_v,τ_v)∈{00,01,10,11}. Actual group proportions u_n converge uniformly to
 u(r)=(q²+ar,a(1−r),a(1−r),p²+ar).
Prior overlap entropy rate I(r)=D(u(r)||u(0)), uniform finite type rate I_n=I(r)+o(1), and Pinsker small-overlap bound as previous proof. For positive r≥1/8 insert profile tilts t_j>0 (t_1=1), a common isolate weight w_I∈(0,1], plus weights w_L,w_H∈(0,1] for the new low/high mark absence counts in both replicas. On the joint truncated event, inverse tilts contribute exponential cost
 -2c∑_{j=1}^3 P_j log t_j
 -exp(−3c) log w_I
 -2q exp(−3c·24/25) log w_L
 -2p exp(−3c·144/325) log w_H,
per n, plus o(1) for the tolerances. Isolate factor is common and appears ONCE; each J label-mark count appears for each replica separately. All likelihood terms positive or zero f_0=0. 

Order endpoints in each slot and relax distinctness to IID uniform endpoint IDs within slot at multiplicative upper-cost [(n)_3/n³]^(-m)=exp(O(1)), since the nonnegative expectation on distinct slots is ≤unconditioned endpoint expectation divided by the probability of distinctness. Exactly match all counts on distinct event; after relaxation use endpoint occurrences with multiplicity. Conditional on sequence of endpoint pair-type triples, mark each endpoint occurrence by indicators α,β for its two replicas' specified peer-count test. This depends only on the pair-type triple and the endpoint's own type (for first replica slot high count j, test α=1 iff j−x=M_x, analog τ high count k and y). Thus for each group s and each of four mark pairs h=(α,β)∈{0,1}², the N_{s,h} occurrences have independent uniform ID allocations among the n_s vertices of that type, conditional on full pair-type sequence. The allocations across these at most16 categories are independent multinomials. Repeated roles in one slot are handled exactly after endpoint relaxation.

As previous occupancy proof, conditional allocation counts of each category are IID Pois(N_{s,h}/n_s) per vertex conditioned on their total N_{s,h}. Conditioning probability for Poisson total to equal its mean is polynomially bounded below (Stirling, zero counts exact), so the cost over at most16 groups is poly(n), uniformly. Empty vertex groups n_s=0 have no endpoint occurrences and can be omitted. For a fixed vertex in an unconditioned group, let its total occurrence mean be λ_0, first-replica marked occurrence mean λ_1, second-replica marked occurrence mean λ_2; each is sum of appropriate Poisson means, and the relevant absence events have marginal probabilities exp(−λ_i). They may be correlated (one mark may co-occur with the other, isolate common). We do NOT multiply these probabilities as though independent. Let own pair-type s=(x,y); weights of these three absence events are (w_I,w_x,w_y) with w_0=w_L,w_1=w_H for x,y labels. Use the following general occupancy inequality.

## 3. Comonotone product weights and a global concave envelope

For arbitrary events A_i with known probabilities p_i and arbitrary constants w_i∈(0,1], write Y_i=w_i when A_i occurs, 1 otherwise. Then the expectation of their product is at most its value when all events are nested according to descending p_i. Elementary proof by layer cake: E ∏Y_i=∫_[0,1]^k Pr(Y_i>t_i for all i)dt. Every intersection probability is ≤minimum marginal probabilities, and comonotonic coupling (one common uniform random number, absence events nested) attains all those minima simultaneously. This argument needs no assumptions about actual joint events. For nested order p_{π(1)}≥…≥p_{π(k)}, the product expectation equals
 1−∑_{i=1}^k (1−w_{π(i)}) (∏_{j<i}w_{π(j)}) p_{π(i)}.
The subtracted positive sum is maximal over all permutations at the descending p order: swapping neighboring i,j changes it by previous product times (1−w_i)(1−w_j)(p_i−p_j). Thus comonotone upper bound is the minimum of the displayed expression over all permutation orders. In particular *any* fixed order, or convex average of the positive coefficient vectors from fixed orders, gives a valid (possibly looser) upper bound. 

For our events, choose isolate last. For s with equal labels, average the two orders of the first- and second-replica mark events; for mixed s put the high-label mark event first, low-label mark event second. This is a deliberate fixed choice of valid order/average, not assuming the actual λ are ordered. The resulting nonnegative coefficients c_{s,0},c_{s,1},c_{s,2} are:
 c0=w_x w_y(1−w_I) always;
 if x=y, c1=c2=(1−w_x)(1+w_x)/2;
 if (x,y)=(1,0), c1=1−w_H, c2=w_H(1−w_L);
 if (x,y)=(0,1), c2=1−w_H, c1=w_H(1−w_L).
Their sum =1−w_I w_x w_y<1. Hence the per-vertex unconditioned occupancy expectation of the inserted product weight is at most
 M_s(λ)=1−∑_{i=0}² c_{s,i} exp(−λ_i)>0.
This is a valid upper bound for *all* nonnegative λ, irrespective of their correlation, and strictly positive even at λ=0; weak when true events far from nested, but rigorous. In particular when all w=1 gives M=1 exactly.
The function g_s=log M_s is concave on λ_i≥0: M_s is positive concave because minus positive sums of exponentials of affine coordinates, and log increasing concave. Explicit gradient components c_i exp(−λ_i)/M≥0. Alternatively Hessian is negative diagonal minus a positive-semidefinite rank-one matrix. Choose arbitrary reference vector ℓ_s≥0 rational, let d_{s,i}=∂_i g_s(ℓ_s), C_s=g_s(ℓ_s)−Σ_i ℓ_{s,i}d_{s,i}. Then global tangent
 log M_s(λ) ≤ C_s+Σ_i λ_i d_{s,i}.
Pick rational z_{s,i}≥exp(d_{s,i}) by exact directed upper bounds. After Poisson conditioning factor poly(n), the occupancy weight conditional on the sequence of endpoint types/marks is bounded by
 poly(n) exp(nΣ_s u_{n,s} C_s) ∏_{endpoint occurrence of type s, marks α,β} z_{s,0} z_{s,1}^α z_{s,2}^β.
This is the multivariate extension of the original isolate tangent; no unproven concavity of the actual correlated absence product. The comonotone envelope supplies concavity regardless of incidence mark correlations.

## 4. Cross moment and exact uniform certificate

For each fixed overlap tile and rational parameters, independent relaxed endpoint pair types per slot yield positive moment
 A(r)=Σ_{s_1,s_2,s_3} (∏ u_{s_i}(r)) f_j f_k t_j t_k
          ∏_{i=1}^3 z_{s_i,0} z_{s_i,1}^{1[j−(s_i)_1=M_(s_i)_1]} z_{s_i,2}^{1[k−(s_i)_2=M_(s_i)_2]},
where j,k are the two replica total high counts in that ordered triple, M_0=1,M_1=0. Notation (s_i)_1 and (s_i)_2 mean first and second bits. This is a degree-three rational polynomial in r (all z,t,f rational), with positive sum. Let
 Φ(r)=c log A(r) + Σ_s u_s(r) C_s + inverse-tilt cost in §2.
Then uniform on tile and typical arrays
 E_0[L_σ clipped · L_τ clipped] ≤ exp(n(Φ(r)+o(1))),
after accounting for the finite Z factors, poly(n), distinctness correction, tolerance and u_n→u. As before, A(r)>0 bounded away from zero on [1/8,1] because t/z positive on contributing f_j f_k products and untilted pair moment ≥1, and finitely many chosen tile parameters. Affine term continuous even at absent pair groups. Thus sufficient criterion I(r)>Φ(r) uniformly there.

The frozen tiles.json contains 298 exact dyadic intervals covering [1/8,1]. 287 use w_I=9/10,w_L=4/5,w_H=19/20; 11 use all weights1 (fallback to slot profile method). t2,t3, all ℓ_s coordinates have denominator100000. Numeric optimizer merely proposed them; standalone verification uses exact outward fixed-point BigInt arithmetic at scale10^24. For every tile:
(i) compute M_s(ℓ_s), gradient d by positive sums with rational-exp enclosure; g=log M, C as defined. z coordinate chosen upward to denominator10^12 from certified upper exp(d). 
(ii) evaluate A at endpoints and trisections; exact cubic Bernstein coefficient reconstruction yields upper bound on entire tile. This is the same four-point polynomial upper proof as previous occupancy theorem. 
(iii) affine Σu C bounded above by endpoint max. I(r) increasing for r≥0 since derivative a log(u00 u11/u01²)≥0. Thus lower endpoint I gives the uniform inequality.
(iv) log enclosure by scaling to [1,2] then 36-term atanh series positive-tail bound; exp enclosure 46 Taylor terms plus geometric tail; outward exact integer rounding and signed interval products. Exact dyadic partition coverage verified. 
At c=601/500, result 298 verified intervals, global smallest lower margin:
 767371240734751835 / 10^24 ≈ 7.673712407×10^−7 >0.
This is a strict uniform proof, not a sampled point curve. The verifier consumes only frozen rational data, no random seed/optimizer and no dependence on numerical root search. It thereby improves the previous isolate-only lower 1.198 to1.202. The new mark constraints are valid under original true truth, so nothing about the statistical experiment was changed.

## 5. Remaining overlaps and conclusion

Exactly the analytic argument from previous lower §5 handles other overlaps because all additional cuts only reduce positive cross likelihood. For |r|≤1/8 and all negative r, omit them. Untruncated cross moment for typical arrays has (1+K)^m with leading K=B r³, uniform small overlap control by exact distinct triple expansion. For |r|≤n^-2/5, m|K|=o(1). For intermediate |r|≤1/8 outside that window, m log(1+K)≤c(B+o(1))n|r|³+O(1), prior overlap entropy ≥(8a²−o(1))r², with strict coefficient gap 8a²>cB/8 at c=601/500. Thus exponentially small contribution in n^1/5. Further negatives r≤−1/8 have negative K asymptotically and exponentially small prior probabilities. Positive r≥1/8 eliminated exponentially by uniform tiled certificate. Therefore E_0 L_*²≤1+o(1) and E_0 L_*→1 imply E_0 L_*²→1, with any fixed nonzero-overlap region contributing o(1). Original normalized likelihood L≥L_* and E_0 L=1, so E_0|L−1|≤ E_0|L_*−1|+E_0(L−L_*)→0. Total variation→0.
For centered unit truth v_σ, posterior matrix M=E[v_σ v_σ^T|G] in truncated experiment satisfies E ||M||_F²→0 using the nonzero-overlap bound with density L_*² and the w.h.p. event L_*≥1/2 (so L_*≤2L_*² there). Then any unit-vector estimator's conditional squared correlation≤||M||op≤||M||F, yielding vanishing expected square. Restore removed joint mass o(1). Finally any smaller m follows by dropping observations from floor(cn), since fixed slots independent given true labels. This is the ordinary information-theoretic impossibility result only. The revised gap [1.202,1.3025] is not a sharp conjecture or efficient bound.

## 6. Reproducibility

verify.js reads tiles.json and validates every interval with exact BigInt outward enclosures; command node verify.js tiles.json. Tile data contain 298 exact records. No external software/optimization required. The comonotone bound is an elementary general fact, explicitly proved in §3, so no unsupported reliance on marked occupancy independence. The expected joint marked-absence penalty can support more local signature features, but no further lower bound is asserted.
