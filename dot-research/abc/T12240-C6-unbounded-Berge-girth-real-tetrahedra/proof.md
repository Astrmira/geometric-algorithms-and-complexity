# C6: Genuine tetrahedral facet families with unbounded Berge girth and degree-optimal independence

## Theorem

There are sequences of actual general-position integer site stocks in R³, and corresponding actual inscribed simplicial 4-polytopes, with N vertices whose Delaunay tetrahedra (respectively actual facets) contain selected 4-uniform hypergraphs H with:
- linearity;
- Berge girth tending to infinity;
- average degree Δ tending to infinity and maximum degree O(Δ);
- α(H)=O(N (ln Δ/Δ)^(1/3)), hence arbitrarily large weak chromatic number and transversal ratio tending to one.

For any prescribed fixed integer g≥3 one can obtain the same degree rate with no Berge cycles of length ≤g. The degree dependence matches the abstract linear-uniform independence lower bound of Duke–Lefmann–Rödl (1995), DOI https://doi.org/10.1002/rsa.3240060208. This is a **selected family** of strict empty tetrahedra or actual facets. The unselected cells/facets are not asserted to have large girth, nor is the selected family Hales–Jewett. The point is that even arbitrarily strong bounded-cycle sparsity is compatible with the high-transversal geometry.

The proof continues the linear slot-matching construction in c6-linear-regular-facet-matchings. Its new elements are a sparse high-girth local pair-code graph and a coordinate-return exposure estimate for the leaf matching graph. The latter allows the original geometric branching parameter itself; no stronger assumption about the physical construction at larger m is needed.

## 1. Local high-girth pair-code graph with quantitative large-set edge density

Take even k→∞. Either keep an integer g≥3 fixed, or take g=max(3,floor sqrt(ln k)) for the growing-girth statement. Put d=k^(1/(2g)), p=d/k. In both cases d→∞, d/ln k→∞, g d^g=g sqrt(k)=k^(1/2+o(1)), and d=k^(≤1/6).

Choose a binomial random graph G₀ on the k original labels with edge probability p. With positive probability for all sufficiently large k it has simultaneously:
(a) maximum degree at most 2d;
(b) at most k^(3/4) simple cycles of lengths 3,…,g;
(c) every label subset T of size at least t₀=ceil(20 k/sqrt(d)) contains at least p|T|²/8 edges.

For (a) each degree has mean at most d; the elementary Chernoff upper-tail bound gives probability exp(−d/3) of exceeding 2d (or use stochastic domination by Bin(k,p)), so the union over k vertices tends to zero. For (b), the expected number of j-cycles is at most k^j p^j/(2j)≤d^j, giving total expected at most g d^g. Markov yields failure probability at most g k^(−1/4)=o(1). For (c), for |T|=t≥t₀ the internal edge count has mean μ=p t(t−1)/2≥p t²/4. The elementary binomial Chernoff lower-tail bound Pr(X<μ/2)≤exp(−μ/8)≤exp(−p t²/32) applies; at t₀ the last exponent is at most −12.5k. Union over at most 2^k subsets gives failure o(1). This proves existence by the union bound. All quoted Chernoff inequalities are standard binomial moment-generating-function estimates.

Fix such a graph. From each simple cycle of length ≤g remove one of its vertices (choose from all cycles of the original graph, so no surviving short cycle is possible). The induced remaining graph G has no cycles of length ≤g, on k'=k−O(k^(3/4)) remaining labels. No edge property on subsets of remaining labels changes: their induced edges in G and G₀ are the same. Consequently (a) and (c) still hold for all such subsets. In particular the number e=|E(G)| satisfies, for large k with k'≥k/2,

d k/32 ≤ (p k'^2)/8 ≤ e ≤ d k' ≤ d k.

The graph is no longer asserted regular; these bounds give average degree Θ(d) and maximum degree ≤2d.

## 2. Physical family, selected levels and independence

Use the exact main theorem thm:tetra, paper/geometric-transversals/chapters/13-facets.tex, as cited in the preceding linear slot-matching package. Keep its original complete tree parameters H₀=binom(k,2), m=k² ceil(ln(2k)) (even because k is even), M=m^H₀ leaves and k original labels per leaf. For distinct leaves first differing at pair level ab, the tetrahedron of their local ab pairs is physically present with strict empty circumsphere; its stereographic images are actual inscribed facets. Delete from every leaf precisely the local labels removed above. This preserves strict empty spheres and the desired supporting hyperplanes for all remaining prescribed pairs. The stock is still general position by taking a subset of the original general-position stock.

Only for the e pair levels belonging to E(G) apply the independent random slot matchings of the preceding construction; ignore all other levels, but retain their coordinates in the full tree. At any such level, every leaf is matched once to a distinct leaf differing exactly in that level's single digit; its pair ab labels form a selected actual tetrahedron. The same uniqueness-of-first-divergence argument proves linearity. Every remaining site in leaf i labeled a has degree deg_G(a) in this selected family, with average 2e/k' and maximum at most 2d. There are e M/2 selected hyperedges on N₀=k'M vertices.

For a fixed set S of site labels, let S_i be its subset in leaf i and R=Σ_i e_G(S_i) the number of active local pair codes. At selected-level nodes u write M_u for the descendant leaf count, r_u for active leaves under that node. Exactly as in the preceding proof, Σ_u M_u=e M and Σ_u r_u=R. The independent matching choices and the conditional uniform matching bound on a slot give

Pr(S independent) ≤ exp(−R²/(2 e M)+R/(2m)).

The derivation uses weighted Cauchy–Schwarz over the selected nodes, not over unselected levels.

Choose ε=(2^17 ln d/d)^(1/3), and s=ceil(ε N₀), so for sufficiently large k, ε<1/2, s≤2ε N₀ and ln(euler/ε)≤ln d. Here euler denotes the ordinary exponential constant, not the edge count e. Also t₀≤ε k'/2 eventually, because ε sqrt(d)→∞ and k'/k→1. If |S|=s, the leaves with |S_i|≥t₀ carry at least s−t₀M≥s/2 selected labels. The large-set density of G and Cauchy–Schwarz then give

R ≥ (p/8) Σ_(large leaves) |S_i|² ≥ p s²/(32M) ≥ d ε² k' M/64,

using p=d/k and k'≥k/2. Also R≤e M and e≤2d k'. Thus

Pr(S independent) ≤ exp(−d ε⁴ k' M/16384 + d k M/(2m))
                 ≤ exp(−8 ε N₀ ln d + M)

for large k, since d k/(2m)<1. The number of sets of size s is at most (euler N₀/s)^s≤exp(2εN₀ ln d). Union bounding shows that the probability of any independent s-set is at most exp(−6 εN₀ ln d+M)=o(1). Therefore small α holds with probability tending to one, before any leaf deletion.

## 3. Leaf matching graph: simultaneous return constraints kill short cycles

Let J be the simple graph on the M tree leaves, one edge for each selected tetrahedron's pair of leaves. By construction it has exactly one neighbor per selected coordinate level at every leaf; different dimensions give different neighbors. Thus it is e-regular. Every edge changes exactly one of the H₀ m-ary digits, and its matching is the independent uniform perfect matching for the fixed assignments of all other digits (the slot and node together specify this coordinate fiber).

We bound the expected number of simple cycles of lengths 3,…,g in J. Fix a starting word and a proposed sequence of ℓ selected dimensions traversed by a simple cycle, with 3≤ℓ≤g. A closed walk must change each dimension that it uses at least twice, since one change is to a distinct digit and cannot return alone. A simple cycle cannot use just one dimension, since in a single coordinate fiber its edges form a matching. Thus the number r of distinct dimensions used satisfies 2≤r≤floor(ℓ/2).

Expose the random matching partners only when following this proposed walk. Conditional on any viable simple prefix, the next queried matching edge at the current vertex has not previously been exposed: any earlier exposed edge had both endpoints visited then, and the current vertex has not been visited earlier except as the immediately arriving endpoint. If its next dimension is the same as the arriving edge, it would simply backtrack, which is incompatible with a simple cycle of length≥3. Otherwise the matching for that coordinate at that vertex is still unexposed. This remains true at the last step from the final intermediate vertex. The unexposed pairs of each coordinate matching remain uniformly random conditional on all previously exposed pairs, because the original coordinate-fiber matchings are independent and uniform.

For each of the r dimensions, at its last occurrence in the proposed walk the new digit must be its **starting** digit, since it will not change again. At each such step there is at most one desired partner within the current matching fiber. Conditional on a viable prefix and prior return requirements, if the target is already paired or equals the current digit the probability is zero; otherwise the new partner is uniform among at least m−2g−1 possible unmatched digits, since at most g earlier pair exposures can have removed two digits each. Hence the conditional probability of satisfying this last-return requirement is at most 1/(m−2g−1). This sequential bound is valid even when different returns use related matching fibers. Multiplying the r required last-return conditional bounds (and using probability ≤1 at other steps) shows

Pr(this dimension sequence gives a simple closed walk from the fixed start) ≤ (m−2g−1)^(-r).

The conditional chain can be restricted to viable simple prefixes at every step; a failure of simplicity or of a required coordinate return is a failure of the event being estimated. Counting all closed simple walks based at all words only overcounts the number of distinct unoriented cycles, which suffices. The number of dimension sequences of length ℓ using r distinct selected dimensions is at most binom(e,r) r^ℓ≤e^r g^g. Therefore the expected short-cycle count divided by M is at most

g·g^g Σ_(r=2..floor(g/2)) (e/(m−2g−1))^r,

interpreting an empty sum as zero. Let β=e/(m−2g−1). As e≤d k and m=k² ceil ln(2k), β≤k^(−1+1/(2g)+o(1))→0. For fixed g the displayed bound is O_g(β²)=o(1). For g=max(3,floor sqrt(ln k)), the prefactor g^(g+1)=k^o(1) while β=k^(−1+o(1)), so the same normalized expectation tends to zero. In particular the original m is ample: there is no need to enlarge its value in the geometric theorem.

By Markov, with probability tending to one the number of short simple cycles is o(M), for example at most M times the square root of the displayed vanishing upper bound (if it is zero there are none). Together with §2, choose one matching outcome with both small independence and o(M) short cycles.

## 4. Induced leaf deletion preserves small independence and average degree

Delete one leaf from each simple cycle of J of length ≤g, choosing from all short cycles of the already fixed graph. The number r of deleted leaves is o(M). Retain **all** selected hyperedges whose two leaves survive, and retain all k' sites per surviving leaf. This is an induced hypergraph restriction to whole leaves, so any independent set in it was also independent in the previous hypergraph: every original hyperedge fully inside the retained vertex set is still present. Consequently α of the new hypergraph is <s, and its independence fraction on N=k'(M−r) vertices is O(ε).

The remaining leaf graph is induced after deleting r vertices of an e-regular graph, so at most e r leaf edges disappeared. The selected hyperedge count is at least eM/2−e r. Hence its average degree is at least

4(eM/2−e r)/(k'(M−r)) = (2e/k') (M−2r)/(M−r)=Θ(d),

and its maximum degree is still ≤2d. Its independence bound O(N (ln d/d)^(1/3)) is therefore equivalent up to constants to the bound in terms of its actual average degree Δ=Θ(d). Regularity is **not** retained or claimed.

All surviving selected tetrahedra are still actual strict empty-sphere tetrahedra because removing other sites cannot destroy their already strict sphere certificates. Their inscribed images are likewise actual facets of the smaller convex hull: each supporting hyperplane still touches exactly its four affinely independent selected vertices and all other retained points strictly on the same side. The new stock has more than five vertices and remains in original general position, so its inscribed hull is full-dimensional and simplicial.

## 5. No short Berge cycle survives

A Berge cycle of length ℓ≥2 consists of distinct hyperedges E_1,…,E_ℓ and distinct site vertices x_1,…,x_ℓ with x_{i−1},x_i∈E_i (indices taken cyclically). Length two is already excluded by linearity. Suppose 3≤ℓ≤g. Map each x_i to its leaf.

If at least one consecutive pair of cycle vertices lies in different leaves, remove all equal-leaf pauses from the projected cyclic walk. Each remaining step traverses the leaf-graph edge uniquely corresponding to its selected hyperedge E_i. These traversed edges are all distinct, because the E_i are distinct and no two selected hyperedges share the same pair of leaves (unique first-divergence level and matching). Thus we obtain a nonempty closed trail in the surviving leaf graph of length at most ℓ. In a finite simple graph every nonempty closed trail decomposes into simple cycles, in particular contains one of length at most its own length (take a minimal closed segment between repeated vertices). This contradicts deletion of all leaf-graph cycles of length ≤g.

If there is no different-leaf step, all x_i belong to one leaf. Each selected hyperedge E_i touches that leaf in exactly its local G edge, so the consecutive distinct site labels of x_{i−1},x_i form that local edge of G. The ℓ distinct cycle vertices then trace a simple cycle of length ℓ in G, contradicting its high girth.

Both cases are impossible. This proves the asserted Berge girth for the genuine retained tetrahedral geometry.
