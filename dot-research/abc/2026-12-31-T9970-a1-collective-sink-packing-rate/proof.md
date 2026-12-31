# A collective all-query ANN degree law up to a universal polylogarithmic factor of strict spherical packing

## Exact statement

Fix any dimension d≥1 and any λ>1. Write k=1/λ, δ=1−k², ρ=(1+k)/2, α=acos ρ, and let P=P(d,α) be the maximum strict spherical packing size on S^{d−1}, with pair angular distance >α. Translate one source in an arbitrary finite stock of distinct Euclidean sites to 0. A selected subset of other sites is admissible if for every query q with ||q||>λ min_{site p}||q−p||, at least one selected site strictly improves upon the source's distance. Let D_d(λ) be the maximum minimum admissible cardinality over stocks and sources.

There is an absolute constant C independent of d and λ such that

    P ≤ D_d(λ) ≤ C(d+1)P log(2P) ≤ C' P log²(2P).

Moreover the fractional all-query hitting-set optimum of every such source is ≤2P. Consequently, for fixed λ, log D_d(λ)−log P(d,α)=O(log d) as d→∞; equivalently both the upper and lower exponential rates in dimension agree, regardless of whether the spherical-code rate has a limit. Uniformly for variable λ,d the logarithmic error is O(log log(2P)). This is a collective theorem, not merely a mandatory-neighbor statement. It does not claim equality D=P in d≥3, polynomial degree in d, or any HNSW latency/recall result.

The construction/cover is an existence theorem with a finite LP and strong ε-net selection. Enumerating all actual halfspace traces may be expensive in large dimension.

## Actual bad queries and target–query midpoint labels

Invert each original nonzero site p_j to w_j=p_j/||p_j||². Let q be bad if ||q||>λ||q−p_i|| for at least one p_i. Such q≠0. The set of target indices whose neighbors strictly improve at q is C(q)={j:2q·w_j>1}, a nonempty open-halfspace trace on the inverted stock. In particular it contains every p_i for which q is bad. Admissibility means hitting every bad trace. There are finitely many distinct traces, even if the family of q is infinite. Choose for each such trace a representative actual bad q_i and any actual bad target w_i (the selected labels w_i need not be distinct). Retain the notation C_i=C(q_i) as a subset of the original neighbor indices.

Set r_i=w_i/||w_i||, u_i=q_i/||q_i||, c_i=u_i·r_i. The inequality δ||q_i||²−2q_i·p_i+||p_i||²<0 gives c_i>√δ and, after solving the quadratic, 1/(2||q_i||)<ρ_i c_i||w_i||, with ρ_i=(1+sqrt(1−δ/c_i²))/2. This is strict at all actual bad queries, including arbitrary degeneracies of the stock.

Let θ_i=½ acos c_i, Z_i=cos θ_i, H_i=sin θ_i. Their spherical midpoint m_i=(r_i+u_i)/||r_i+u_i|| has a unit tangent a_i with r_i=Z_i m_i+H_i a_i, u_i=Z_i m_i−H_i a_i. If H_i=0 the tangent term is zero.

## Dimension-free midpoint product inequality
Consider arbitrary two such pairs (r_i,u_i),(r_j,u_j), with c_i,c_j>0 and midpoint angle β∈[0,π/2]. Put C=cosβ, S=sinβ. Define
    A=Z_iZ_j, B=H_iH_j, P=H_iZ_j, Q=Z_iH_j,
so A≥B≥0, PQ=AB and A−B=cos(θ_i+θ_j), P+Q=sin(θ_i+θ_j).
Write p=u_i·r_j, q=u_j·r_i. We prove
    p q ≥ cos²(θ_i+θ_j)−sin²β .
For β=0, D=p=q=A−B(a_i·a_j)≥A−B, so immediate. For β>0 choose midpoint-plane tangent e_i with m_j=C m_i+S e_i and e_j=−S m_i+C e_i. Decompose a_i=x e_i+sqrt(1−x²)ξ and a_j=y e_j+sqrt(1−y²)η, where ξ,η perpendicular to the midpoint plane and unit if their coefficients are nonzero. In dimension two the perpendicular terms vanish. Let L=1−x², M=1−y² and h=ξ·η∈[−1,1] when relevant. Then
    a_i·a_j = xy C + sqrt(LM)h ,
    p=D−S(Px+Qy), q=D+S(Px+Qy),
    D=A C−B(a_i·a_j).
Set D₀=(A−B)C≥0 and J=a_i·a_j−C, so D=D₀−BJ.
If J≤0, D≥D₀ and |Px+Qy|≤P+Q, proving pq≥D₀²−S²(P+Q)² immediately.
If J>0, use 1−xy≥(L+M)/2≥sqrt(LM) to get
    J ≤ (1−C)sqrt(LM),
    (P+Q)²−(Px+Qy)²
      = P²L+Q²M+2PQ(1−xy)
      ≥ 4PQ sqrt(LM) = 4AB sqrt(LM).
Consequently
    pq−[D₀²−S²(P+Q)²]
      ≥ −2D₀ B J + 4AB S² sqrt(LM)
      ≥ AB sqrt(LM)[4S²−2 C(1−C)] ≥ 0 .
Here D₀≤AC, and 4(1−C²)≥2C(1−C) for 0≤C≤1. The square term B²J² was simply discarded, so the argument never assumes the sign of D in this branch. Finally D₀²−S²(P+Q)² = cos²(θ_i+θ_j)−sin²β, as required. This is a purely geometric product inequality in every dimension, with equality in the co-planar same-orientation tangent case.



## Close midpoint labels force one directed cross-acceptance

The preceding inequality was derived for arbitrary labels, not exclusively for mandatory targets. It yields a stronger useful statement: if angle(m_i,m_j)≤α, then at least one of the two cross incidences w_j∈C_i or w_i∈C_j must hold.

Indeed let β≤α and abbreviate p=u_i·r_j, q=u_j·r_i. The identities

    cos²(θ_i+θ_j)−c_i c_j=sin²(θ_i−θ_j)≥0,
    c_i²(1−ρ_i²)=δ/4+δ/[2(1+sqrt(1−δ/c_i²))]≥1−ρ²

and 1−ab≥sqrt((1−a²)(1−b²)) for a,b in [0,1] give pq≥c_i c_j−sin²α≥ρ_iρ_j c_i c_j>0. Also p+q=2D>0: in the midpoint proof, D≥A cosβ−B, and B/A=tanθ_i tanθ_j<(1−√δ)/(1+√δ)<1−δ/2≤ρ≤cosβ. Both cross dot products are therefore positive. If both cross incidences failed, the two closed sink inequalities would imply

    p||w_j|| ≤ 1/(2||q_i||) < ρ_i c_i||w_i||,
    q||w_i|| ≤ 1/(2||q_j||) < ρ_j c_j||w_j||.

Their product contradicts the preceding lower bound on pq. Thus a close pair cannot fail in both directed orientations. This covers repeated target labels and repeated midpoint positions, and exact angular equality β=α. In dimension one, u_i=r_i∈{−1,+1} and the same close-pair implication is immediate: along the same ray a larger projected norm strictly improves at the other's query. No assumption of general position, uniqueness of nearest site, pairwise private witnesses, or optimality of target choices enters.

## Dual set-cover bound through weighted graph extremality

Take the usual finite fractional hitting-set primal: minimize sum_j x_j over x_j≥0 with sum_{j∈C_i}x_j≥1 for all bad traces i. Its dual maximizes T=Σ_i y_i, with y_i≥0 and Σ_{i:j∈C_i}y_i≤1 for every original target j. In any dual-feasible y, the total weighted directed coverage

    W=Σ_{i,j} y_i y_j 1_{w_j∈C_i}

is at most T: for each fixed j, w_j denotes an actual original index and its dual constraint controls the corresponding sum, even if multiple labels select the same target. The diagonal always contributes. Every unordered close pair (midpoint angle ≤α) contributes at least one oriented y_i y_j. Hence W≥(Σ_{i,j close including diagonal}y_i y_j + Σ_i y_i²)/2.

Define the simple undirected far graph joining distinct midpoint labels if their angle >α; its clique number ≤P. The following weighted graph inequality is the Motzkin–Straus elementary argument. If T>0 normalize z_i=y_i/T. The maximum of Σ_{far edge {i,j}}z_i z_j over the probability simplex is at most (1−1/P)/2: move all mass of a nonadjacent positive pair onto whichever endpoint has larger weighted neighbor sum, which does not decrease the objective because there is no mutual edge term. Repeated such moves leave a clique support of size ≤P. On a clique the objective is (1−Σ z_i²)/2≤(1−1/P)/2 by Cauchy–Schwarz. Applying this to the actual vector gives

    Σ_{i,j close including diagonal} y_i y_j = T²−2Σ_{far edge}y_i y_j ≥ T²/P.

Thus T≥W≥T²/(2P) (indeed the diagonal correction is nonnegative), so T≤2P. If T=0 this is automatic. Finite LP strong duality gives fractional optimum F≤2P. The proof exploits weighted graph extremality to control genuine collective coverage, not to turn a directed cycle into a clique. The previously established six-neighbor three-cycle stock shows why a mandatory-only argument fails; it does not invalidate this fractional argument.

## From fractional to integer all-query cover

If there are no bad traces, the empty set suffices. Otherwise F≥1 and an optimal primal solution x exists (the all-ones vector is feasible, minimize on the compact region Σ x≤n). Normalize ν_j=x_j/F to a probability distribution on the actual finite inverted stock. Every bad trace has ν mass ≥1/F ≥1/(2P). Open affine halfspaces in R^d on this ground set have VC dimension at most v=d+1. The weighted strong ε-net theorem (Haussler–Welzl, with the standard Sauer bound in the proof) then gives a subset of original sites of size O(v/ε log(2/ε)) hitting every such trace. The theorem is applicable to atomic arbitrary weights; no continuous-selection point is introduced. For completeness, the iid double sampling argument yields a universal dimension dependence:

Draw independently two lists A,B of N points from ν, with repetitions allowed. If A misses a heavy trace, fix such a trace as a function of A using the finite trace list. Provided Nε≥8, B contains at least Nε/2 elements of this trace with probability ≥1/2 (a Chernoff bound, or Chebyshev with slightly larger Nε). Therefore the bad-A probability is at most twice the probability of a trace missed by A and hit at least Nε/2 times by B. Condition on the combined 2N labeled draws and assign N labels uniformly to A. For each resulting trace of at least Nε/2 labels, the probability all its labels go into B is ≤2^(−Nε/2), since the allocation is without replacement. Sauer's bound gives at most (2eN/v)^v traces on those labels when 2N≥v. Thus the bad-A probability is at most 2(2eN/v)^v 2^(−Nε/2)<1 when N is a sufficiently large universal multiple of (v/ε)log(2/ε). Repeated identical positions cannot increase the number of traces. Delete duplicates from the successful A to obtain the asserted strong net. For ε=1/(2P), this is an admissible original-site subset of size O((d+1)P log(2P)).

Primary reference: D. Haussler and E. Welzl, “ε-Nets and Simplex Range Queries,” Discrete & Computational Geometry 2, 127–151 (1987), DOI https://doi.org/10.1007/BF02187876. The weighted graph inequality is the Motzkin–Straus theorem mechanism and the entire needed direction was proved above.

## Lower bound and uniform polylogarithmic refinement

Any largest strict α-packing of P unit directions is an actual Euclidean stock at unit radius. For each p_i, take q=t p_i with t just larger than the lower endpoint 1/(1+k) of its open bad radial interval (and still less than the upper endpoint 1/(1−k)). Then 1/(2t) is just smaller than ρ but larger than every other projection p_i·p_j<ρ; p_i strictly improves while all other neighbors fail. Thus every site is individually mandatory. This proves P≤D and fixes its strict packing boundary.

Uniformly α<π/3, so the normalized binary cube already supplies a lower packing exponential in d. Greedily choose binary words of length d, each time discarding all words at Hamming distance ≤floor(d/4). Pair distances in the remaining code are >d/4, hence the associated unit sign vectors have dot product <1/2 and angular separation >π/3. Each step discards ≤Σ_{j≤d/4} binom(d,j)≤2^{d H_2(1/4)} words, where H_2 is binary Shannon entropy. The last inequality follows by comparing with the binomial probability weighted by (1/4)^j(3/4)^{d−j}≥2^{−dH_2(1/4)} on this range. Consequently P≥2^{d(1−H_2(1/4))}, where 1−H_2(1/4)>0. This gives d+1=O(log(2P)) with absolute constants, and the second claimed uniform bound.

For fixed λ, P≤[(1+sin(α/2))/sin(α/2)]^d by the elementary disjoint Euclidean ball argument around unit code points; hence log(2P)=O_λ(d) as well. Taking logarithms of the first upper bound gives O_λ(log d) error. The result holds for every dimension (d=1 separately immediate) and every λ>1. Sharp finite-dimensional equality D=P and the optimum polylogarithmic loss remain open beyond previously proved planar/kissing plateau cases.
