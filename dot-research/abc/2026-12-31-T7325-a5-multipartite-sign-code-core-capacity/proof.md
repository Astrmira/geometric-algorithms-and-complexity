# A5 — Exponential number of full smaller parts in the unchanged dominant-core dimension

## Scope

Fix integers M>K≥2, c≥2 dominant parts each of size M, and q≥1 smaller parts each of size K. Use true distinct unit vectors and the full complete multipartite pair association with within-part dot≤a, across-part dot≥b. Work at the sharp global equal-radius angular margin established by the previous A5 multipartite core-span packet:
 a=(M−1)/(2M−1), b=M/(2M−1).
Because at least two dominant parts have size M, their rigid core at this margin spans d0=1+c(M−1). The question here is how many ENTIRE additional K-parts can be fitted at that same margin, not merely preserving optimizer labels. This packet is an asymptotic and explicit construction result, distinct from the earlier exact one-small-pair threshold.

Set
 A=a+b/K, t=sqrt A, w²=1−A=b(K−1)/K,
 μ=(A−b)/w² = (M−K)/(M(K−1))∈(0,1).
Write δ=(1−μ)/2∈(0,1/2) and H_2(δ)=−δ log₂δ−(1−δ)log₂(1−δ).

**Theorem.**
1. If c is large enough that
 sqrt(b A)−w²/sqrt(c) ≥ b,
then the exact minimum dimension is d0 for at least
 q ≥ floor(2^{c(1−H_2(δ))−1})
possible smaller parts (and any smaller positive number of those parts). In particular the maximum q accommodated without increasing the core dimension grows as exp(Θ_{M,K}(c)). The displayed count is a lower bound, not a claim of exact maximum.
2. For arbitrary c≥2 and q≥1, at the same sharp margin,
 d_min=Θ_{M,K}(c+log(q+1)).
A concrete upper bound is d0+(K−1)L, where L≥ceil(log₂(2q)/(1−H_2(δ))) is any such integer. A concrete universal lower bound is
 d_min ≥ max(d0, log(q)/log(1+sqrt(2M))).
The growth and constants are for fixed M,K. They do not determine the sharp general multipartite dimension.

## 1. Actual sign-code construction without extra dimensions

Use the rigid core from the prior packet:
 x_{g,j}=sqrt b e + sqrt b (e_{g,j}−1_g/M), g=1,…,c, j=1,…,M.
The c contrast spaces E_g are orthogonal, each a zero-sum M-coordinate block. In the first K coordinates of E_g, embed a K-simplex
 z_{g,i}=sqrt b (e_{g,i}−1_{g,K}/K), i=1,…,K.
Each z has norm² w²=b(K−1)/K and within-simplex cross dot −b/K. They are genuine vectors in E_g, and their dot with the core contrast v_{g,j}=sqrt b(e_{g,j}−1_g/M) is b(1_{j=i}−1/K) for j≤K, otherwise zero. Its absolute value is at most w².

Take a set C of binary sign words σ∈{−1,1}^c with
 |σ·τ|/c≤μ for every distinct codeword σ,τ.
Assign one entire smaller group to each σ, using actual vectors
 y_{σ,i}=t e+(1/sqrt c) sum_{g=1}^c σ_g z_{g,i},
 for i=1,…,K.
All lie in the existing d0-dimensional core span. Unit norm holds because t²+w²=1. Within a smaller part, off-diagonal dot equals A−b/K=a. Across codeword parts σ≠τ the exact dot is
 A+(σ·τ)/c · (z_i·z_j),
where the corresponding block dot has the same value in every block. By the code coherence bound and |z_i·z_j|≤w², this is at least A−μ w²=b. Cross to core x_{g,j} is at least sqrt(bA)−w²/sqrt c≥b by the stated sufficient c threshold. Existing core-core comparisons retain their exact margins.

All physical sites are distinct. Within each part a<1. Smaller vectors have common-axis component t>sqrt b (since K<M), so cannot coincide with a core vector. Between distinct codewords the dot is at most A+μw²< A+w²=1, since μ<1. Thus no repeated labels or illicit site identifications enter the construction. The core already needs rank d0, hence the dimension is exactly d0 for every such stock, including if some codewords are dropped.

## 2. Binary code supply and exponential lower

Let d_H be Hamming distance; the code condition is exactly
 δ c≤d_H(σ,τ)≤(1−δ)c.
Greedily take any remaining binary word, discard it and every word too close both to it and to its complement, and continue until all words are removed. Every chosen pair obeys the condition. A step removes at most 2 sum_{j≤floor(δ c)} binom(c,j) words (including the boundary in the count only weakens the resulting bound, and equality in the desired distance is permitted). Thus at least 2^{c−1}/sum_{j≤floor(δ c)} binom(c,j) words are chosen. The elementary binomial entropy estimate gives that denominator at most 2^{c H_2(δ)}: multiply terms by δ^j(1−δ)^{c−j}, each such factor at least δ^{δ c}(1−δ)^{(1−δ)c} for j≤δ c because δ<1/2, and use total binomial probability ≤1. Therefore q≥2^{c(1−H_2(δ))−1} up to integer rounding downward. This is the usual antipodally separated binary packing argument; we do not claim novelty of the coding bound. Its use here preserves the exact complete geometric association table and costs no increase in the dominant-core dimension.

Since √(bA)>b, the stated sufficient c threshold is finite for every fixed M,K, e.g.
 c≥ w^4/[b(√A−√b)^2].
The explicit construction is genuinely exponential in c at fixed M,K because δ<1/2 implies H_2(δ)<1.

## 3. Upper bound for arbitrary realizations, not just code stocks

In every smaller part g choose two actual vectors u_g,v_g and its unit difference direction
 p_g=(u_g−v_g)/||u_g−v_g||.
Their difference norm is at least sqrt(2−2a)=sqrt(2b). For distinct parts g,h, all four raw cross dots between the selected pairs lie in [b,1]. Hence
 |(u_g−v_g)·(u_h−v_h)|≤2(1−b)=2a,
and |p_g·p_h|≤a/b=(M−1)/M. Thus the q distinct selected unit difference directions have pairwise Euclidean distance at least sqrt(2/M). The open balls of radius 1/sqrt(2M) about these directions are disjoint and lie in the origin-centered ball of radius 1+1/sqrt(2M) in actual ambient dimension d. Volume comparison yields
 q≤(1+sqrt(2M))^d.
In the unchanged core dimension d0 this is exp(O_M(c)), matching the exponential order in Section 2. It remains a universal bound outside the particular sign-code construction.

The same argument gives d≥log(q)/log(1+sqrt(2M)) for all realizations, and the rigid core imposes d≥d0. To handle arbitrarily many q when c is too small or the particular no-extra construction's code is insufficient, create L new mutually orthogonal (K−1)-dimensional simplex blocks in the orthogonal complement of the core. Construct each smaller group by the same sign-code formula with L replacing c, encoding in those new contrast spaces. Cross-to-core dot is now exactly sqrt(bA)>b regardless of code length. The remaining full-table and distinctness arguments are unchanged. Choose L large enough by the entropy estimate to supply q words, giving d≤d0+(K−1)L. Together these yield the asserted Θ_{M,K}(c+log(q+1)) dimension order. The lower bound is not additive with an exact unit coefficient; use max of the two constraints, equivalent to their sum up to a factor two.

## 4. Exact physical controls

The native replay constructs the stated coordinate-factorized stocks with exact rational arithmetic and square-root sign tests. For sign codes, it explicitly verifies every codeword correlation by Hamming counts. Some short-word banks use a deterministic greedy enumeration of one orientation per binary antipodal class; larger banks use actual Walsh orthogonal sign words (a constructive subset, not an exponential-optimality claim). It checks core and small-simplex Gram coordinate products and every indexed pair's exact dot using its factorized geometric formula; the true radical sign classes for core-small comparisons are tested by exact signs and squares. The chosen sign words are included in data.json, so the stocks are fully reconstructible.

Examples verified with no increased dimension:
 - M=6, K=2, c=11: 256 smaller parts (578 points), dimension 56;
 - M=5, K=2, c=13: 128 smaller parts (321 points), dimension 53;
 - M=4, K=2, c=18: 256 smaller parts (584 points), dimension 55;
 - M=7, K=3, c=64: 64 smaller parts (640 points), dimension 385;
 - M=10, K=3, c=64: 64 smaller parts (832 points), dimension 577;
 - M=6, K=3, c=128: 32 smaller parts (864 points), dimension 641.
An additional outside-space code stock covers M=5,K=3,c=2 with 32 smaller parts in dimension 137 (not an optimized dimension claim). Totals: seven actual constructive banks, 832 codewords, 3,925 sites, 156,864 directed code pair checks, 608,031 core pair signs, 370,880 core-small pair signs, 341,920 small-part pair signs, 228 exact radical comparison classes.

This result uses full pairwise margins at the common sharp endpoint. It neither replaces the earlier complete exact threshold for one small size-two part nor asserts the minimum dimension of arbitrary unequal multipartite stocks. General optimum rate constants, simultaneous mixed small part cardinalities and sharper finite code bounds are open in this packet.
