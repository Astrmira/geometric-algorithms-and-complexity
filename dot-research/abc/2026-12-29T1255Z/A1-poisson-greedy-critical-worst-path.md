# A1 | Critical-window worst actual greedy path length O(log log d), from all starts in a scaled query neighborhood

Follows A1-poisson-greedy-navigation-transition and A1-poisson-greedy-critical-path-distribution. Previously: above α=ln2/2 all entries within fixed C R find true nearest in O(1) moves; at the critical window eventual all-entry exact success has a nontrivial limiting probability, and near-query entry ranks with ln j=O(sqrt(d)) have exact path-length distributions. Here establish a genuine **uniform high-probability worst path length** at the critical degree from *every* data start in the entire fixed C R query ball, including far entries that are not in the preceding rank window. This is an upper bound, not claimed sharp.

Model unchanged: homogeneous PPP intensity λ in R^d, fixed external query q=0, exact directed kNN lists, scalar strict greedy chooses its closest outgoing neighbor if strictly closer than current. Let
ln k = (d/2)ln2 + β sqrt(d)+o(sqrt(d)),
fixed β∈R, R=(k/(λv_d))^(1/d), ℓ=(λv_d)^(-1/d), m_d=ℓ/R=k^(-1/d)→1/sqrt(2).
For any fixed C>1/sqrt(2), with probability tending to one ALL greedy paths starting within C R terminate after O_{β,C}(1+ln ln d) moves. Some stops are wrong by the previously proven critical-window probability; this result is about actual runtime to termination. The proof gives a more informative intermediate statement: from every such entry, within O(ln ln d) moves the query distance falls below
R (m_d+B ln d/d)
for a fixed B depending on β,C, unless already inside. This near-query pool contains only polynomially many original data points with high probability. Two rank reductions then bound the remaining path length. No assumption that a vertex reached by an adaptive path is still a typical independent Palm source is made.

## 1. A uniform available radius graph

Let s=2^(-1/d) and R_-=s R. Every original source within C R has its kth-neighbor radius ≥R_- with probability tending to one simultaneously: for a Palm source failure means that the number of other points in radius R_- exceeds k (or Gamma T_k<k/2), probability exp(−Ω(k)); multiply by the expected # candidate sources k C^d via Campbell. At this degree k=exp(Θ(d)), failure remains negligible. Thus all site edges of length strictly below R_- among sources in this query ball are outgoing kNN edges, and equality at fixed radius has probability zero. Proofs below use only this subgraph, not independence of successive explored neighborhoods.

## 2. A lens witness giving quadratic approach

Fix a sufficiently large absolute A, e.g. A=10, and define
m'=m_d(1+A ln d/d),   u*=sqrt(s²−m'²).
For large d, m' and u* are both bounded away from zero and m'<s. At source distance cR from q (0≤c≤C), use normalized coordinates source 0, query c e₁. Choose transverse section center t₀=min(c,u*) and query radius
z(c)=sqrt(m'²+(c−u*)_+²).
The lens B(0,s)∩B(c e₁,z(c)) has a cross-section of radius at least m' at t=t₀, because s²−t₀²≥m'² and z(c)²−(t₀−c)²=m'². On the nearby interval |t−t₀|≤1/d, both section-square parabolas vary by at most K_C/d, a uniform bound on their derivatives on bounded parameter intervals (e.g. 2(C+2) plus a harmless constant). Thus the transverse radius is at least sqrt(m'²−K_C/d)>0 for large d, and the lens's normalized volume fraction is at least
(v_{d−1}/v_d)(2/d)(m'²−K_C/d)^((d−1)/2).
The ratio v_{d−1}/v_d≥c_abs>0, and since m' bounded below, the last parenthesis is ≥c_C m'^(d−1) (use log(1−u)≥−2u for u≤1/2). Multiplying by k for Poisson intensity gives expected other-label count ≥c_C/d· k m'^d ≥c_C/d· d^(A/2) ≥d³ for large d since k m_d^d=1, m'<1, and (1+A ln d/d)^d≥d^(A/2). This is an actual whole lens-volume lower bound, not just a zero-measure equatorial section.

For a Palm source at fixed location, its other points are homogeneous PPP, so probability no other point in this lens is at most exp(−d³), uniformly in c∈[0,C]. Campbell over expected k C^d sources gives simultaneous existence of such a witness at every site in the ball with high probability. Witness is within R_- of source and within z(c)R of query; equal boundary ties are null. On the event of Section 1 it is an outgoing neighbor. If z(c)<c, the actual greedy choice moves to distance at most z(c)R (and cannot stop at that source).

Let ε=c−m_d. Critical window implies m_d=1/sqrt(2)+O(1/sqrt(d)); s=1+O(1/d), m'−m_d=O(ln d/d). Since the square root is locally Lipschitz away from zero at s²−m'²≈1/2, |u*−m_d|≤K_β/sqrt(d) for large d. For ε≥0,
z(c)−m_d ≤ (m'−m_d) + (c−u*)_+²/(2m')
≤ K_1 ln d/d + K_2 ε²,
for fixed K_1,K_2 depending on β (and fixed auxiliary A). The first inequality uses sqrt(m'²+x²)−m'≤x²/(2m'), and the second (c−u*)_+≤ε+|u*−m_d| plus (x+y)²≤2x²+2y². If ε below zero the point already lies in the desired near ball. This gives the quadratic radial improvement at critical degree.

## 3. Uniform O(ln ln d) approach to a polynomial-size near-query pool

First enter a sufficiently small fixed radial margin ε≤ε₀>0, or start there. This takes O_{β,C,ε₀}(1) moves with high probability by the previous uniform one-step lens theorem for α_d→(ln2)/2: choose constant c₀=1/sqrt(2)+ε₀/2, above limiting c_crit, and compact source-radius interval [c₀,C]. Its section radius has a fixed exponential margin, so the simultaneous Campbell argument works unchanged. For large d c₀≤m_d+ε₀. If C≤c₀ no such initial moves needed.

Choose K≥max(1,K_1,K_2) and ε₀≤1/(8K). Put η_d=ln d/d. At any site with ε≥0 in this margin,
ε_next ≤ K ε²+K η_d
whenever witness is strictly improving. Stop the phase upon ε≤4K η_d. If ε≥sqrt(η_d) before that, the bound is ≤2K ε²≤ε/4, so a strict move exists; putting w=2K ε gives next w≤w². Starting w≤1/4, the iterates are ≤4^(−2^j), reaching sqrt(η_d) in O(ln ln d) moves. If instead 4Kη_d<ε<sqrt(η_d), the bound ≤2Kη_d is stricter than ε and the next move enters the target zone. Hence failure to have a strict improving step cannot occur while outside the prescribed near ball. Descent never exits C R. Combining initial coarse moves and quadratic recurrence gives simultaneous entry into
B(q,R(m_d+4Kη_d))
in O(ln ln d) moves from all original starts within C R.

This ball is B(q,ℓ(1+4Kη_d/m_d)). Its expected PPP count ≤d^(8K) for d large (m_d≥1/2, use (1+x)^d≤exp(dx)). By Markov, with probability tending to one it contains at most d^(8K+2) points (round exponent up to K₀). This is a polynomial, much smaller than k=e^(Θ(d)). It includes the global nearest with high probability but the actual terminal inside it need not be that nearest.

## 4. Two uniform rank reductions inside the near pool

Every point in the near pool has query radius ≤r_max=ℓ(1+O(ln d/d)). Choose an absolute-for-fixed-β constant b>max(0,−2β)+1. If two such directions have cosine ≥b/sqrt(d), their squared distance is at most 2 r_max²(1−b/sqrt(d))<R_-² for all large d:
ln[2 r_max²(1−b/sqrt(d))/R_-²]
= O(ln d/d)+ln(1−b/sqrt(d))−2β/sqrt(d)+o(1/sqrt(d))<0.
The first distance bound is valid for varying pair radii ≤r_max: for a fixed cosine lower bound b/sqrt(d)≤1/2, the quadratic r_i²+r_j²−2r_i r_j b/sqrt(d) is convex separately on the square and maximum occurs at a corner with value 2 r_max²(1−b/sqrt(d)) (or r_max², no larger). Thus the angular event suffices to connect each pair in the available R_- subgraph.

Given all original radii and near-pool count N, directions of distinct PPP sites are independent sphere draws. For a fixed source direction and independent candidate target direction, probability of this cosine bound is ≥p₀>0 uniformly large d by sqrt(d) times sphere coordinate→N(0,1); p₀ can be taken below 1−Φ(b). For any count m of lower query ranks, all candidate angle events independent conditional on the source direction, with probability no event ≤(1−p₀)^m. Do not condition on the available-radius-graph event; take its high-probability failure separately by union bound. The near pool consists of the first N query ranks, and greedy never moves out of it.

Let t₁=ceil(K₁' ln d) for a sufficiently large constant satisfying K₁'[−ln(1−p₀)]>K₀+2. Conditional on N≤d^K₀, union bound over all source ranks j>t₁ in near pool shows with probability tending to one each has some angle-qualified edge to the first t₁ ranks: failure ≤d^K₀(1−p₀)^t₁→0. If N≤t₁ there is nothing to prove. Hence their *greedy* next rank ≤t₁, since greediness chooses the lowest-ranked available neighbor. Now take t₂=ceil(K₂' ln ln d) with K₂'[−ln(1−p₀)]>3. Union bound only over ranks t₂<j≤t₁ gives failure at most t₁(1−p₀)^t₂→0; each such source has an outgoing edge to rank≤t₂. Consequently at most two moves from any point in near pool suffice to reach rank ≤t₂, and strict rank descent takes at most t₂−1 further moves until stopping (including possibly wrong stop). Combined with Section 3 this proves all-start O(ln ln d) path length with high probability, regardless of whether the particular realization contains critical local minima.

This argument proves an actual uniform runtime property from real geometric graph neighborhoods, not the expected length of an independent ER walk. It does not assert that the O(ln ln d) upper is tight; a lower bound for worst or typical far-start paths is a distinct question. β fixed finite is essential in the near-radius expansion; β tending to ±∞ jointly may give different layer scales.

## 5. Independent exact controls 

The companion JS performs purely rational geometric and deterministic rank/recurrence controls, not a fake simulation of an exponentially large dimension-critical kNN graph. 792 rational lens-section banks using Pythagorean transverse radii and varied query positions, with 2,376 exact nearby cross-section inequality checks, 792 algebraic recurrence upper checks. 36 exact quadratic recurrences with d=2^n up to 2^256 and rational upper surrogate n/2^n for ln d/d independently verify strict descent before target and O(log₂ n) move counts (maximum seven here). Directed lower-rank edge masks on n≤6 are exhaustively enumerated: 33,864 graphs; 17,094 satisfying nested rank-cutoff edge conditions; 101,886 actual starting-rank greedy path lengths all within two reductions plus final finite strict descent. These are separate deterministic mechanism checks; the high-probability graph coverage, quadratic approach and angular union estimates are provided analytically.

This completes a uniform critical-window actual path-length upper, complementing the all-entry exact-degree threshold, critical local-minimum distribution, and near-rank path law. Real embeddings, alternative search policies, perturbation of the graph and matching lower bounds at the critical path-length scale are still open.
