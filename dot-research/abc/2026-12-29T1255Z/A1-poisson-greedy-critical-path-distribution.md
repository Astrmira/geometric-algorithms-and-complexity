# A1 | Critical-window greedy path distributions, with actual mean bounds from growing query ranks

Follow-up to A1-poisson-greedy-navigation-transition. Same homogeneous PPP, fixed external query, exact directed kNN and scalar strict greedy (choose smallest query distance among neighbors or stop). Previously at the critical degree ln k=(d/2)ln2+β sqrt(d)+o(sqrt(d)) the finite query-nearest graph converged to independent ER pair edges with probability p=Φ(2β), with explicit count of local minima and all-entry exact success. Here obtain full actual greedy path length/terminal rank distribution from a chosen entry rank, including growing initial ranks in the near-query critical scale, and prove expectation convergence rather than relying on finite-block visits.

Let ℓ=(λv_d)^(-1/d), R=k^(1/d)ℓ. β∈R fixed and d→∞ at the critical degree above, p=Φ(2β)∈(0,1), q=1−p. For an entry site write j for its rank by distance to external query (rank 1 is true nearest). Path length L is number of strict moves before stopping; T is terminal query rank. Intermediate ranks are strictly decreasing.

**Fixed j.** Actual greedy path on ranks 1..j converges to that on finite ER G(j,p), with the nearest-lower-rank rule. In particular this gives exact recurrences and means below.

**Growing ranks.** Let j_d→∞ with ln j_d/sqrt(d)→b∈[0,∞) fixed. Put p_b=Φ(2β−b)>0. The actual path consists in the limit of one move to I~Geom(p_b) on {1,2,...}, independent of an ER(p) graph among finite lower ranks, followed by its decreasing-rank greedy path from I. Thus
(L,T) ⇒ (1+L_I^(p), T_I^(p)),
and expectations of both L and T converge, by the uniform integrability proof in Section 3. The total distribution includes success/failure, not only successful moves. In particular for b=0 the limiting ER large-entry formulas below apply to the actual PPP path.

The initial-rank regime ln j=O(sqrt(d)) describes sites at query radius ℓ exp(O(1/sqrt(d))), not every constant multiple of R. The previous theorem gives the O(1) path bound above the phase transition and the near-critical all-start eventual success probabilities. This is an additional sharper result in its own rank window, not a uniform claim about critical path length from a far point.

## 1. ER decreasing-rank exact recurrences and closed products

In the finite undirected ER G(j,p) model, when currently at rank j≥2 the greedily chosen lower rank is i<j with probability p q^(i−1), since all earlier edges to ranks 1,...,i−1 must be absent and edge to i present. Stop at j with probability q^(j−1). Edges among ranks below j are independent of these tested edges; along a decreasing path, future lower-edge sets have not been queried, so these recurrences apply without incorrectly conditioning on previous search history.

Let S_j=Pr(success at rank1|start j), E_j=E L_j, and G_j(t)=E t^(L_j), t≥0. S_1=1,E_1=0,G_1=1. For j≥2,
S_j=Σ_{i=1}^{j−1} p q^(i−1) S_i,
E_j=Σ_{i=1}^{j−1} p q^(i−1)(1+E_i),
G_j(t)=q^(j−1)+t Σ_{i=1}^{j−1} p q^(i−1) G_i(t).
Subtract consecutive equations. This gives (S_2=p)
S_j=p∏_{l=1}^{j−2}(1+p q^l), j≥2,
1+E_j=∏_{l=0}^{j−2}(1+p q^l), j≥1 (empty product for j=1),
G_j(t)=[1+(t−1)∏_{l=0}^{j−2}(1+t p q^l)]/t, t>0, 
with continuous limit at t=0. For the last identity put H_j=t G_j−1 and note H_{j+1}=(1+t p q^(j−1))H_j. It follows E_j≤e−1 for all p,j because Σ_{l≥0}p q^l=1. This counts moves before any stop, not conditional success. 

Terminal rank law for r≤j:
Pr(T_j=r) = q^(r−1) if r=j;
Pr(T_j=r) = p q^(2r−2) ∏_{l=r}^{j−2}(1+p q^l) if r<j.
For j=r start r must stop at r, giving the first. For j>r use the same success recurrence but targeting rank r and only arriving at intermediate ranks ≥r; initial j=r+1 has p q^(r−1) times q^(r−1). Consecutive increments then give the product. 

Taking j→∞ the initial lower neighbor converges to I~Geom(p). From there finite lower-rank edges independent, so the law is 1 move plus ER descent from I. The same products yield
S_∞=p∏_{l≥1}(1+p q^l),
E L_∞=∏_{l≥0}(1+p q^l)−1 ≤ e−1,
G_∞(t)=[1+(t−1)∏_{l≥0}(1+t p q^l)]/t,
Pr(T_∞=r)=p q^(2r−2)∏_{l≥r}(1+p q^l).
The terminal probabilities sum to one by the finite-rank convergence/geometric first hop, not just formal products. For general p_b in the growing-rank theorem, the success and expected move count are explicitly Σ_{i≥1}p_b (1−p_b)^(i−1) S_i and 1+Σ p_b(1−p_b)^(i−1)E_i ≤ e; the PGF is t times the corresponding G_i mixture. Terminal rank is at most I and thus has finite expectation ≤1/p_b. For b=0 these formulas reduce to the p-large-entry products above.

## 2. Actual PPP growing-rank path law via critical Gram window

From the previous critical-window theorem, finite query-nearest ranks converge to ER(p). Reiterate its ingredient: query-nearest positions p_i=r_i U_i, with independent sphere directions and radial volumes T_i=λv_d r_i^d successive unit exponential sums; for fixed i, r_i/ℓ=1+O_p(1/d). The kth-neighbor radii of all original stations within a fixed R-scale ball are jointly in [R 2^(−1/d), R 2^(1/d)] with high probability by Gamma Chernoff and Campbell. This avoids conditioning an iid Palm neighborhood law on being a nearest-rank source. For any fixed finite list of independent sphere directions, normalized pair dot products sqrt(d)U_iᵀU_j converge jointly to independent standard normals by the multivariate CLT for pair products of independent Gaussian coordinates. Radius normalization denominators converge to 1.

If j_d→∞ with ln j_d/sqrt(d)→b finite, then T_{j_d}/j_d→1 in probability, so log(T_{j_d})/sqrt(d)→b and
r_{j_d}²/ℓ² =1+2b/sqrt(d)+o_p(1/sqrt(d)).
For any fixed closer rank i, distance squared to this start satisfies
sqrt(d)(||p_{j_d}−p_i||²/(2ℓ²)−1) → b−Z_i,
with independent standard normal Z_i, joint with all ER limiting edge normals among a fixed first m ranks. Indeed the same finite Gram CLT applies to that set of m directions plus the growing-rank start, since ranks are independent of directions and j_d>m eventually. Meanwhile the squared kNN-radius threshold divided by 2ℓ², centered and scaled by sqrt(d), tends 2β under the global radius sandwich; r_{j_d}/R→1/sqrt(2), so the growing-rank start lies in this region. Hence the outgoing edge to each fixed closer rank independently has limiting probability Pr(b−Z_i<2β)=p_b, independent of graph among first m. 

If any edge to first m exists, greedy's first hop is the smallest connected rank there regardless of other higher ranks. Subsequent moves are strictly descending among those first m vertices. Probability of no such edge tends to (1−p_b)^m, which can be made arbitrarily small by m→∞. Thus the actual growing-rank path distribution converges to the geometric first hop and independent finite ER descent. Fixed finite start rank follows from finite-rank graph convergence alone. This is a full path/terminal rank limit, independent of all-entry success (the latter requires absence of all extra local minima, a different event).

## 3. Uniform integrability for actual path length and terminal rank

The finite-graph convergence alone would not justify expectation convergence for a growing entry rank. A rare trajectory could in principle take j_d steps or stop at a very poor rank. We give a uniform tail bound. 

Choose fixed B>2b+2. With probability at least 1−j_d exp(−B sqrt(d)), the start radial volume T_{j_d}≤exp(B sqrt(d)), by Markov and E T_j=j. On this event all ranks i<j_d have radii at most r_max=ℓ exp(B/sqrt(d)). The start lies within radius R for all large d. Let R_-=(k/(2λv_d))^(1/d), a deterministic lower bound on kth-neighbor radius that holds for every source within R except on probability ≤k exp(−c k), by Palm Gamma lower tail and Campbell. If both good events hold, any point at distance <R_- from start is an outgoing kNN neighbor. Let ε_d be their failure-probability sum. Then j_d ε_d→0 because j_d² exp(−B sqrt(d))→0 and k grows exponentially in d.

Choose fixed c>max(0,2(B−β))+1. For all large d, if the cosine between the start's and any closer-rank direction is ≥c/sqrt(d), their mutual distance satisfies 
||x−y||²≤2 r_max²(1−c/sqrt(d))<R_-².
For the first inequality maximize r_x²+r_y²−2 r_x r_y c/sqrt(d) over the box [0,r_max]²: convex in both variables, max at a corner, value max(r_max²,2r_max²(1−c/sqrt(d))) which equals the latter eventually. For strict inequality use log ratio =2(B−β)/sqrt(d)+ln(1−c/sqrt(d))+o(1/sqrt(d))<0. Given all radii and the start direction, any finite collection of other directions are independent uniform sphere points. Their probability of meeting this sufficient angular condition is bounded below by some fixed p₀>0 (limit 1−Φ(c)>0), uniformly. Do NOT condition these independent directions on the kth-radius event; use union bound for that event separately.

For any integer t<j_d, probability that start has no edge to the first t ranks is therefore ≤(1−p₀)^t+ε_d. If such an edge exists, first hop is at most rank t, and all subsequent ranks strictly decrease, so L≤t and T≤t. Thus
Pr(L>t)≤(1−p₀)^t+ε_d,   Pr(T>t)≤(1−p₀)^t+ε_d
for t<j_d; above that both tails zero. Summing tails beyond fixed M gives, for either random quantity X=L or T,
E[X 1{X>M}] ≤ M(1−p₀)^M + (1−p₀)^M/p₀ + (M+j_d) ε_d.
Taking limsup d→∞ and then M→∞ gives zero. Uniform integrability and distributional convergence now rigorously imply convergence of actual mean path length and mean terminal rank. The proof assumes β,b finite and j_d→∞ (fixed j simpler); no claim of such tail for initial rank with ln j/sqrt(d)→∞. 

This also distinguishes success from runtime at criticality. For example at β=0,b=0, p=1/2 the large-entry success product is around .795 and the expected moves about 1.384, whereas the all-start exact probability from the previous critical-region theorem is much smaller. A short search is not a certificate of successful nearest-neighbor retrieval.

## 4. Independent combinatorial controls

The companion JS enumerates every labelled undirected graph up to six ranks for four rational edge probabilities 1/2,1/3,2/3,3/5. For every graph it directly executes greedy from the last rank by smallest lower neighbor, recording full (length,terminal) joint distribution with exact edge-mask probability weights. Independent dynamic recursion on the rank transition law gives exactly the same histogram. 135,464 graph masks, 160 nonzero exact joint path weights. For ranks up to 16 the independent joint recurrence is furthermore checked against the product PGF at four rational t values, 256 exact PGF identities; 64 exact mean-move products; 544 exact terminal-rank product identities. Examples at rank16 given in data JSON, e.g. p=1/2 success≈.79472 and expected moves≈1.38416 (floating display of exact rationals). Full critical PPP-to-ER limit and actual uniform-integrability proof are analytic; no simulation of an exponentially large graph is claimed.

New result: explicit critical actual greedy path distribution and expected length/terminal rank for fixed and growing query-entry ranks, allowing ln j/sqrt(d)→b finite. The old degree transition, all-start exact-retrieval product and this path-distribution theorem answer different aspects of A1. Far-start critical path length beyond the near-query rank window, non-Poisson datasets, learned graph construction and actual quantized traversal remain distinct.
