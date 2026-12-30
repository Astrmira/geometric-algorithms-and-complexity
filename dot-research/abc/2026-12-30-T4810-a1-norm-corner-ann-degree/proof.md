# A1: sharp arbitrary-norm and corner-norm external ANN degree exponent

## 1. The result

For a finite station stock in any real normed R^d, d≥2, directed outgoing neighbors are chosen from the same original labels. At a real external query q, a strict greedy sink means no selected neighbor is STRICTLY closer to q in that norm. The goal is that every such sink has distance at most λ>1 times the true nearest-station distance. Exact strict greedy descent then terminates at a λ-approximate nearest station from any start.

Put ε=1−λ^{-1}. In ANY norm there is a uniform worst-degree upper bound
    O_d(ε^{−(d−1)})
at each source, independent of the specific norm, number of sites, scale/aspect ratio and query distribution. Moreover for every norm whose unit ball has a point v with d linearly independent supporting functionals (a full-dimensional normal cone, or corner), the exponent d−1 is NECESSARY:
    worst required degree = Θ_{norm,d}(ε^{−(d−1)}).
In particular this is sharp for every fixed polyhedral norm, including actual ℓ1 and ℓ∞. The lower constants can depend on the norm's corner geometry. This proves the exponent d−1 is also sharp for the class of arbitrary d-dimensional norms. Compare the preceding Euclidean theorem's sharp (d−1)/2 exponent: its improvement is genuinely curvature-sensitive, not a generic metric doubling argument. This result does not classify all intermediate smooth non-Euclidean norms.

## 2. Uniform upper in every norm

Translate source x to 0 and let r_u=||u|| for each positive displacement u; its direction w_u=u/r_u lies on the actual norm-unit sphere. Put δ=ε/4. Choose a maximal δ/2-separated set of these actual directions under the norm metric. It is a δ/2-net of the actual directions; assign each direction to any containing patch. Each patch has norm-diameter≤δ. Retain one original candidate v in each nonempty patch of MINIMAL radius r_v.

This selection has O_d(δ^{−(d−1)}) labels uniformly in the norm. Indeed the open norm balls of radius δ/4 about the separated directions are disjoint, lie between radii 1−δ/4 and 1+δ/4 about 0, and each has volume (δ/4)^d times the norm-unit ball volume. Volume comparison gives
    # (δ/4)^d ≤ (1+δ/4)^d−(1−δ/4)^d = O_d(δ)
for δ≤1, proving the claimed number. This uses the actual full-dimensional norm ball and standard volume homogeneity; it does not compare the norm to Euclid or depend on its distortion.

If q=0 the source is exact. Otherwise put t=||q||>0. Suppose an actual u witnesses a bad source, i.e. ||q−u|| < t/λ=(1−ε)t. Then r_u≤t+||q−u||<2t. Its patch representative v has r_v≤r_u. Set α=r_v/r_u, with 0<α≤1. The true directional patch relation gives
    ||v−α u|| = r_v ||w_v−w_u|| ≤ α r_u δ.
By convexity of the norm and homogeneity,
    ||q−v||
      ≤ ||(1−α)q+α(q−u)|| + ||α u−v||
      ≤ (1−α)t+α||q−u||+α r_u δ
      < t−α ε t+2α t δ
      = t−α ε t/2 <t.
So an actual retained neighbor strictly improves at any bad query. This contradicts being a selected-list sink, and proves the guarantee for ALL actual queries. No sign choices, differentiability, Euclidean inversion or nondegeneracy of sites are required. Selection is independent at every source and uses only original labels.

As before, this guarantees a good eventual strict sink, not a uniform contraction per step or a wall-time/index benchmark.

## 3. Corner lower bound in an arbitrary norm with independent supporting functionals

Let v0 be a unit-ball point with d linearly independent support functionals ℓ_1,…,ℓ_d such that ℓ_j(v0)=1 and ℓ_j(z)≤||z|| for all z. These exist at any vertex of a full-dimensional polyhedral norm ball: the active supporting normals at a vertex span the ambient space (otherwise a small signed motion orthogonal to all active normals stays feasible, contradicting extremality). The proof requires only the existence of these independent support functionals, so also applies to nonpolyhedral norms with such a full-dimensional corner.

The coordinate map T:z↦(ℓ_1(z),…,ℓ_d(z)) is an invertible linear map, and T(v0)=(1,…,1). Choose a fixed small c>0 depending on this map and norm so every coordinate vector (1,…,1)+w with Σ w_j=0 and |w_j|≤(d−1)c pulls back to a point u with ||u−v0||≤1/4. This is possible by bounded linear inverse in finite dimensions.

For small ε>0 put η=2ε<1/2, h=4ε. Form the genuine finite label stock (besides source0)
    T(u)_j=1+h k_j,   j=2,…,d,
    T(u)_1=1−h Σ_{j=2}^d k_j,
where each k_j independently ranges over integers 0≤k_j≤floor(c/h). All u are actual distinct nonzero vectors near v0. Their T-coordinate sums equal d. For any two distinct labels u,w, the d coordinate differences ℓ_j(w−u) are integer multiples of h with sum zero and some nonzero; consequently at least one coordinate has
    ℓ_j(w−u)≥h.                                     (1)
The stock has (1+floor(c/h))^{d−1}=Ω_{norm,d}(ε^{−(d−1)}) actual labels.

For any designated u, consider q(t)=u−(1−η)t v0 and the continuous scalar function f(t)=||q(t)||−t. At t=0 it is ||u||>0, while at t=1
    ||q(1)|| ≤ ||u−v0||+η ≤1/4+η<1,
so f(1)<0. There is a solution 0<t<1 with ||q(t)||=t. In fact it is unique since the norm expression is Lipschitz in t with constant 1−η<1, but uniqueness is not needed. This gives an actual real external query q=q(t). It is a bad source query because
    ||q−u||=(1−η)t<(1−ε)t=t/λ.
Thus the true nearest label has distance strictly below t/λ.

If any other label w gave strict progress from 0 at this same q, then for every supporting functional
    ℓ_j(w−q)≤||w−q||<t.
Since w−q=w−u+(1−η)t v0 and ℓ_j(v0)=1, this implies ℓ_j(w−u)<η t<2ε<h for every j. This contradicts (1). Therefore the ONLY possible strictly improving actual neighbor at this query is u itself. Every outgoing list guaranteeing λ-approximate sinks MUST contain u. Repeating for each designated label forces the entire stock into the selected list at source0, proving the lower bound.

For rational polyhedral norms with rational independent supporting functionals and v0, the stock can be rational (take rational ε,h,c). The actual query root can also be taken rational: a polyhedral norm is the maximum of finitely many rational linear functionals, and at the unique root one active linear form yields a linear equation for t with positive nonzero denominator because its value on v0 is in [−1,1] and 1−η<1. Thus no nonphysical limiting incidence is needed.

## 4. Explicit ℓ∞ and ℓ1 integer-coordinate families

For ℓ∞ take corner v0=(1,…,1) and ℓ_j coordinate functionals. For ℓ1 take corner v0=e1 and independent supporting sign functionals ℓ_1(x)=Σ x_i and ℓ_j(x)=Σ x_i−2 x_j for j=2,…,d. The latter have an explicit inverse: if Y_j=ℓ_j(U), then U_j=(Y_1−Y_j)/2 (j≥2) and U_1=Y_1−Σ_{j≥2}U_j.

For a concrete rational ε=1/M, use integer-scaled labels Y_j=M+4 k_j, Y_1=M−4Σ k_j (j≥2); take v0 as the same unit direction. Choose M sufficiently large compared to d² max k_j, so the labels scaled back by M are uniformly close to v0 in the corresponding norm. For either explicit norm the actual integer-scaled query root is
    R=||U||, t=R M/(2M−2),
    q=U−(M−2)R/(2M−2) v0.
For ℓ∞ all coordinates of q are positive, and its maximal coordinate is t. For ℓ1 only the first coordinate is shifted and remains positive, so ||q||_1=t. These statements follow from sufficient closeness of U/M to the selected corner; the replay certifies them exactly on every physical bank rather than assuming numerical query roots. The designated label’s query distance is (1−2/M)t; all other grid labels fail strict progress by the preceding independent-functional argument. Query, source and label coordinates are all actual rational vectors.

## 5. Independent exact controls

The native replay exercises the upper construction on actual integer ℓ1, ℓ∞, and an additional mixed-facet polyhedral norm stock in dimensions 2–3. For each finite bank it independently verifies ALL external queries by a strict rational halfspace feasibility search. For each candidate bad witness and chosen active query norm facet, impose the actual norm cone and strict bad-distance inequalities. A query sink for the selected neighbors must violate at least one strict improvement facet for every retained neighbor. Branch on those true facets, and use exact rational strict Fourier–Motzkin feasibility to rule out every full branch. This is a finite all-query verifier, not sample-only evaluation and not the runtime of the constructive upper degree bound.

The lower controls are actual integer ℓ1 and ℓ∞ stocks from §4, in dimensions 2–5. They check the independent support-coordinate differences, each rational query's true norm, the designated strict λ-bad witness and every OTHER actual neighbor's failure to progress, so all labels are individually forced. The general analytic proof gives the full exponent; these physical finite controls verify its sharp mechanism in both standard corners.


Exact native replay: {"asserts":109948899,"upperBanks":10,"upperCandidates":160,"upperSelected":40,"patchChecks":160,"allQueryCases":672,"trivialWitnesses":40,"feasibleBranches":703,"prunedBranches":6159,"fullCounterexamples":0,"fmCalls":7174,"fmRows":968622,"lowerBanks":16,"lowerLabels":1800,"lowerQueries":1800,"lowerAlternativeChecks":826760,"lowerSupportChecks":8512}. The 10 true integer upper banks (ℓ1, ℓ∞, and one mixed-facet norm type) reduce 160 actual candidates to 40 retained labels. It independently checks 672 actual active-query-facet/bad-target cases, including 703 feasible partial sink branches, 6,159 infeasible branches, 7,174 complete rational feasibility calls and zero full counterexamples. For 1,800 actual sharp lower labels across 16 physical ℓ1/ℓ∞ banks, all 826,760 alternative genuine candidate comparisons fail to progress at the designated true bad queries. Assertion count includes exact rational arithmetic within Fourier–Motzkin elimination, not that many independent geometries. The analytic volume/convexity upper is independent of this verification algorithm's cost. Data-upper includes the full finite upper stocks/facets and selected labels; the three lower data files contain the full integer stocks in native bank order with common stats.