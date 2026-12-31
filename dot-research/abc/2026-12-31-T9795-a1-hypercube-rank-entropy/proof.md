# A1: exact high-dimensional rank-contraction space exponent on the hypercube

## Model and result

Let P_d={−1,+1}^d (or normalize every vector by 1/√d), n=2^d. A directed graph has vertices P_d and only actual-site edges. For every external Euclidean query q and every source p with positive strict distance rank r_p(q)=#{x: ||q−x||<||q−p||}, it must have an outneighbor y with r_y(q)≤floor(θ_d r_p(q)), for a given 0<θ_d≤1/2. This is exactly the model in A1-rank-contraction-space-hop; the common norm makes distance order equivalent to linear score q·p. Let M_d be the smallest possible cardinality of the outgoing neighborhood of one fixed vertex with this all-query rank requirement. Hypercube symmetry and independent directed choices imply the smallest possible total edge number is exactly 2^d M_d.

Write H(t)=−t log₂t−(1−t)log₂(1−t), continuously at 0 and 1. Suppose log₂(1/θ_d)/d→ρ∈[0,∞]. Then

**lim_{d→∞} (log₂ M_d)/d = E(ρ).**

For 0≤ρ<1/2 define E(ρ) by maximizing the following across 0≤a≤1:

- for a≤ρ, H(a);
- for a>ρ, H(a t)−a+ρ, where t∈[1/2,1) is uniquely defined by a[1−H(t)]=ρ.

Use t=1 at a=ρ, t=1/2 at ρ=0 and a>0. For ρ≥1/2, E(ρ)=1. The two formulas agree at a=ρ. A particularly simple sharp phase diagram is:

- **ρ=0:** E(0)=log₂(5/4)=0.321928094... . Thus for every fixed θ∈(0,1/2], or even θ_d=2^{-o(d)}, the minimum outdegree is n^{log₂(5/4)+o(1)}, and total directed edge number is n^{1+log₂(5/4)+o(1)}.
- **0<ρ<1/3:** the unique maximum is interior in a>ρ and a t<1/2. Equivalently parameterize it by 1/2<t<1:
  g(t)=log₂(2(1−t))/log₂((1−t)/t),
  f(t)=1/(1+2^{1/g(t)}),
  a=f(t)/t,
  ρ=a[1−H(t)],
  E=H(f(t))−aH(t).
- **1/3≤ρ≤1/2:** E(ρ)=H(ρ).
- **ρ≥1/2:** E(ρ)=1, including ρ=∞.

This is a sharp exponential-order tradeoff for the specified per-hop strict-rank contraction semantics. It is not a lower bound for all graphs taking logarithmically many greedy hops, approximate nearest-neighbor algorithms, or all query-time data structures. In particular the genuine strict Delaunay graph of P_d is simply the hypercube's one-coordinate edge graph, with n d/2 undirected edges. It alone admits correct greedy exact nearest-neighbor search in at most d hops (each improving step flips a currently nonoptimal coordinate), so the theorem sharply separates the much stronger uniform rank-contraction requirement from mere logarithmic hop count. The exponent obstruction occurs at d=log₂ n and does not contradict the planar/S² fixed-dimensional theorem.

## Lower bound: exact equal-weight subcube queries

At any source p, represent a candidate y by its unique flip mask F⊂[d], meaning y_i=−p_i iff i∈F. Given any subset M⊂[d] of size k≥1, choose query q_i=−p_i for i∈M and q_i=L p_i for i∉M, where L>k. The score gain compared with p, divided by two, is |F∩M|−L|F∖M|. Any flip outside M loses to p. Every nonempty F⊂M improves, so r_p=2^k−1, including all ties within score levels correctly.

For F⊂M of size j its strict rank is exactly sum_{i=j+1}^k C(k,i). All outside-mask scores are below p, not merely below y, and no other query sites contribute. Thus the accepted flip masks are exactly F⊂M with |F|≥b_θ(k), where b_θ(k) is the smallest integer b≥0 satisfying

sum_{i=b+1}^k C(k,i) ≤ floor(θ_d(2^k−1)).

Here b≥ceil(k/2) for θ_d≤1/2; at θ_d=1/2 equality holds for both odd and even k (for odd k, the tail at b=(k−1)/2 equals 2^{k−1}, one too many; for even k b=k/2 is just sufficient). These rank constraints are actual external queries, one for every k-subset M of the coordinates at this source. A purchased flip mask of size j≥b can serve at most C(d−j,k−j) of these M, largest when j=b; masks of size <b or >k cannot serve any. Therefore

M_d ≥ C(d,k)/C(d−b,k−b)=C(d,b)/C(k,b).

In the halving case, the explicit d=5m,k=2m,b=m bound is C(5m,m)/C(2m,m)=(c+o(1))(5/4)^d by Stirling, with c>0. This applies to every source, not only to an exceptional hub. The lower remains for smaller θ.

For the exponent formula, fix a∈(0,1], k/d→a, and log₂(1/θ_d)/d→ρ. If a<ρ, eventually floor(θ_d(2^k−1))=0, so b=k. If a=ρ>0, then this integer is at most 2^{o(d)}; for every fixed t<1 a binomial upper tail at tk has exponential many terms for k~ad, so b/k→1. If a>ρ, the threshold has exponent a−ρ, and the elementary binomial entropy estimate for a tail at t≥1/2 is log₂(sum_{j>tk} C(k,j))=kH(t)+o(k) for fixed t<1. Strict threshold boundaries are harmless: test t slightly below or above the unique t solving H(t)=1−ρ/a, then take the limit. For ρ=0, b≥ceil(k/2) and the same upper-tail comparison gives b/k→1/2 even when θ_d→0 subexponentially. Thus b/k converges to the t in the theorem, or 1 when a≤ρ. Stirling in the binomial-ratio lower yields exponent H(a t)−aH(t)=H(a t)−a+ρ for a>ρ or H(a) for a≤ρ. Maximize over fixed a. For ρ≥1/2 choose a=1/2 to obtain exponent 1; the complete graph is the upper bound. If ρ=∞ the same argument applies (indeed when θ_d(2^d−1)<1 all destinations can be forced unique rank-zero next hops).

## Upper bound for every real query, arbitrary signed unequal weights

The lower special family is not imposed on the graph upper. At a fixed source p and arbitrary real q, the gain relative to p of flip mask F, divided by two, is

G(F)=sum_{i∈F} a_i,    a_i=−p_i q_i.

The a_i are arbitrary real numbers. Put M={i:a_i>0}, k=|M|, W=sum_{i∈M}a_i. If k=0 the source is already rank zero. Otherwise let r=#{F:G(F)>0}>0. The set of masks accepted by the rank condition is the initial block of complete high-score plateaus, hence of the form A={F:G(F)≥τ} for some actual τ>0. Such τ exists because floor(θ_d r)<r, so p and every mask of gain≤0 are excluded. The accepted set satisfies |A|≥floor(θ_d r)+1>θ_d r by the general rank-plateau argument.

**Positive-coordinate subcube lemma.** At least max(1, θ_d·2^{k−1}) purely positive masks F⊂M are in A. More precisely there are at least 2^{k−1} if τ≤W/2, and strictly more than θ_d·2^{k−1} otherwise.

Proof. If τ≤W/2, pair every U⊂M with M∖U; at least one of their nonnegative positive-weight sums is ≥W/2. Both may tie, which does not reduce the count. If τ>W/2, split an arbitrary F uniquely as U∪V, U⊂M, V⊂M^c; its gain is G(U)−B(V), where B(V)=−sum_{i∈V}a_i≥0 includes zero-coefficient coordinates with no penalty. Call V active if some mask U∪V is accepted. Then B(V)≤W−τ<W/2. Complement symmetry of positive-coordinate sums yields at least 2^{k−1} subsets U with G(U)>B(V), each giving a strictly positive full mask. (Use strict B<W/2, so all sums≥W/2 qualify.) Also every accepted U∪V has its pure U accepted, since B(V)≥0. If L is the number of purely positive accepted masks, sum over active V: |A|≤L·#active V, while r≥2^{k−1}·#active V. Since |A|>θ_d r, L>θ_d·2^{k−1}. At least one pure positive mask is accepted, in particular the maximum mask M. This proves the lemma in all tie and zero-weight cases.

Now select candidate masks independently by a common distribution: choose a cardinality j uniformly in {0,...,d}, then choose a uniformly random j-subset of [d]. A zero mask, if sampled, can simply be discarded (never accepted at positive rank). For each k define an integer L_d(k)=max(1,ceil(θ_d2^{k−1})), a lower bound on L. Let c_d(k) be the smallest integer c∈[0,k] for which the number of subsets of a k-element set with size>c is less than L_d(k)/2. This always exists at c=k. At least L_d(k)/2 purely positive accepted masks then have size ≤c_d(k). Since a particular j-mask receives probability 1/[(d+1) C(d,j)], the probability of accepting a single sampled mask is at least

p_d(k) = L_d(k) / [2(d+1) max_{0≤j≤c_d(k)} C(d,j)].

This bound depends only on k, d and θ_d, not on the arbitrary values or signs of the weights. In particular it never assumes a uniform distribution of the actual external query.

There are only 2^{O(d²)} distinct possible accepted-mask traces on {0,1}^d, because each is an affine halfspace trace on 2^d finite points: in the d+1 parameter dimensions (weights, threshold), a hyperplane arrangement gives at most polynomial in 2^d to the power O(d+1) cells. Any closed-threshold trace with ties is represented by a nearby strict affine threshold preserving its finite incidences, so this bound includes those traces. Draw O(d²/min_k p_d(k)) independent masks. The bound (1−p)^s≤exp(−ps), followed by a union bound over all traces, shows that with positive probability a single sampled family hits every actual trace simultaneously. Deduplicate, discard empty mask, and use this one common family of masks at every source: the formula a_i=−p_i q_i covers arbitrary weight vectors for each p, and translating the mask by source p does not change the family property. (This construction happens to produce both arc directions for every sampled nonempty mask, though the optimization allows independent directed edges.) This proves the existential degree upper, capped by the trivial 2^d−1. It is not an efficient high-dimensional exact verification or construction-time claim.

## Entropy evaluation of the upper

For a sequence k/d→a and ρ finite, log₂ L_d(k)/d→max(0,a−ρ). If a≤ρ, use c_d(k)≤k and the exponent H(min(a,1/2)) for max_{j≤k} C(d,j). If a>ρ, let t∈[1/2,1) as above. For any fixed δ>0 with t+δ<1, the binomial tail beyond (t+δ)k has rate aH(t+δ)<a−ρ, so it is less than L_d(k)/2 for all large d. Thus limsup c_d(k)/d≤a t. The maximum denominator exponent is at most H(min(a t,1/2)), using the elementary entropy bound C(d,j)≤2^{dH(j/d)} and monotonicity up to 1/2. Consequently the exponent of 1/p_d(k), along every such subsequence, has limsup at most

- H(min(a,1/2)) if a≤ρ;
- H(min(a t,1/2))−a+ρ if a>ρ.

Compactness of a∈[0,1] permits taking the maximizing sequence k at each d, so the upper exponent is at most the maximum of this clipped formula (the polynomial d² overhead has vanishing log/d). For ρ≥1/2 the trivial upper already matches; for 0≤ρ<1/2, the clipped maximum equals exactly the unclipped lower maximum. Indeed on a≤ρ there is no clipping. On a>ρ set f(a)=a t(a). For ρ=0 f=a/2 is nondecreasing and no clipping is needed. For 0<ρ<1/2, f is strictly increasing continuously from f(ρ)=ρ to f(1)=t(1)>1/2; its derivative is g(t)>0 as computed below. There is a unique crossing a_* with f=1/2. For a≥a_* the clipped expression is 1−a+ρ, decreasing, with its maximum attained at the crossing where it equals the genuine unclipped expression; no larger value is gained by clipping. This proves equality of the exponent upper and lower for all ρ. The case ρ=∞ was handled by the lower/trivial upper.

## Exact phase boundaries and parameterization

For ρ=0 the nontrivial branch is maximize H(a/2)−a over a∈[0,1]; derivative H'(a/2)/2−1=0 gives a=2/5, t=1/2, f=1/5, and H(1/5)−2/5=log₂(5/4).

For 0<ρ<1/2, t(a) decreases from 1 as a rises from ρ. Differentiating a[1−H(t)]=ρ gives

f'(a)=t+(1−H(t))/H'(t) = [1+log₂(1−t)]/log₂((1−t)/t) = g(t).

For 1/2<t<1, g(t)>0, and it grows strictly from 1/2 to 1 as t increases. To verify this monotonicity explicitly with natural logs, N=ln(2(1−t)), D=ln((1−t)/t), and the sign of (N/D)' is the sign of N−tD=ln2−H(t)ln2>0 (positive denominator t(1−t)D²). Since t(a) decreases, f'(a) decreases strictly. Before f reaches 1/2, H'(f)>0 is strictly decreasing and f'>0 decreases strictly as well; hence the derivative of H(f(a))−a+ρ, namely H'(f)g(t)−1, strictly decreases, from H'(ρ)−1 at the initial endpoint to −1 at f=1/2. If ρ≥1/3, the initial derivative is nonpositive, so a=ρ maximizes and E=H(ρ). If 0<ρ<1/3, the derivative changes sign exactly once, before clipping, giving the claimed interior condition. Writing H'(f)=1/g yields f(t)=1/[1+2^{1/g(t)}]. The resulting ρ(t)=f(t)[1−H(t)]/t rises strictly from 0 to 1/3: f(t) increases strictly, while derivative of [1−H(t)]/t equals −[1+log₂(1−t)]/t²>0. Thus the displayed parameterization is unique and covers precisely this phase. The limiting values at t=1/2 and t=1 agree with the adjacent formulas. For a≤ρ in this regime H(a)≤H(ρ), already accounted for.

## Implications and non-implications

The hypercube stock lies on a sphere in R^d, but its affine dimension grows with log₂ n. Its genuine strict Delaunay graph is sparse because common norms reduce strict empty-ball adjacency to exposing a face of the convex hull, and only one-coordinate cube pairs are exposed edges. Yet every all-query rank-contracting graph has polynomially more edges, and the exponent above is sharp even for arbitrary real queries with arbitrary ties. This is a natural exact adversarial geometry, not a random-dimensional or asymptotic heuristic. The ordinary hypercube skeleton itself has greedy exact NN in ≤d steps because score differences separate coordinatewise, so no general logarithmic-hop lower is implied. The extra requirement forces every hop to compress the *number of closer sites*, a much stronger semantic choice. For ANN engineering the result warns that forcing uniform rank shrink can be too expensive even when exact navigation itself is extremely easy; choose a real workload/potential guarantee rather than uncritically imposing rank shrink. No production benchmark, high-dimensional approximate recall lower, or general spherical-code extremal theorem is claimed.
