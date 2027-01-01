# Shared one-stage top-K landmark set: sharp dimension transition

For n distinct labelled Euclidean sites, with queries in a fixed affine k-flat, call H⊆P a shared top-K landmark set if EVERY permitted query has at least one landmark in its actual first K labels, ranked by (squared distance, fixed label order). Scanning all landmarks and returning their best thus has true global rank ≤K. All source labels can reference this same H, but the scan costs up to |H| score evaluations. This is not an arbitrary navigation graph and does not guarantee metric approximation at any prescribed factor.

**Theorem.** For k=1,2, the worst-case smallest shared landmark set is Θ(n/K), uniformly 1≤K≤n. For any fixed k≥3, the universal upper is

    O_k(min(n,(n/K)log(2+n/K))).

For every sufficiently small fixed ε>0 and all sufficiently large n=n(ε), with K=floor(εn), this order is attained (up to constants) by actual rational Euclidean stocks in ambient k+1 with queries restricted to a k-flat (already ambient4/query3). This is a sharp large-stock/fixed-selectivity-fraction limit; it does not assert uniform lower for every pair (n,K).

## 1. Upper: coefficient-space strong nets

Restrict squared distances to the query affine flat, using orthonormal coordinates x∈R^k; after discarding the common ||x||² term, each score is affine, h_i(x)=a_i·x+b_i. Represent each label by its coefficient vector (a_i,b_i)∈R^{k+1}. At a strict order, the first K correspond to an ordinary halfspace trace on coefficient vectors with normal (x,1), threshold chosen between ranks K and K+1 (extend trivially for K=n). For lexicographic ID ties, there are finitely many weak score orders, one on each arrangement face. Choose a representative query on each, and a sufficiently small distinct intercept perturbation ordered by ID. All strict inequalities at these finitely many representatives survive, and all ties become strict in the chosen lex order. Thus each old top-K trace is realized strictly on the perturbed coefficient stock. The label map is one-to-one even if original coefficient vectors coincide; choose the perturbation generically within the finite positive margin to ensure distinct coefficients.

For k≤2, strong halfspace ε-nets in R³ have size O(1/ε), with ε=K/n. This is the classical Matoušek–Seidel–Welzl/Matoušek theorem, explicitly stated as Theorem A in Pach–Tardos, https://cs.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf; their source references identify Matoušek, *Reporting points in halfspaces* (1992), https://doi.org/10.1016/0925-7721(92)90006-E. Embed smaller dimensions. For general fixed k use Haussler–Welzl, https://doi.org/10.1007/BF02187876, strong ε-net size O_k((1/ε)log(2/ε)). If the bound exceeds n choose all labels. Transfer the chosen labels back to the original sites. This guarantees the exact lex ranks at every query; it does not approximate scores.

## 2. Low-dimensional lower

On a line take floor(n/K) separated clusters of K distinct rational points, and any remaining points far away. At each cluster center the actual top-K is exactly that cluster, by strong separation. Since these disjoint sets must all be hit, |H|≥floor(n/K)≥n/(2K). Embedding into a larger query flat preserves all these witnesses. This matches the upper for k≤2.

## 3. Higher-dimensional log lower

Use Pach–Tardos, *Tight lower bounds for the size of epsilon-nets*, Theorem 3 (see https://arxiv.org/abs/1012.1240 and author PDF above): for any ε>0 and all sufficiently large n there is a stock X⊂R⁴ and a finite heavy halfspace family with each trace size≥εn and minimum hitting set at least (1/(9ε))log₂(1/ε). We require only this heavy family, not all halfspaces.

For each distinct heavy trace choose a strict witness v_H·p<b_H. Since the stock and family are finite and strict, perturb v_H's fourth component if necessary to avoid zero, while preserving the trace. At least one sign class of fourth components has hitting number at least half that of the full family (union of hitting sets of the two classes hits all). Fix this class. If the sign is negative, reflect the fourth coordinate of the stock and every witness simultaneously. All retained fourth coefficients are now positive. Normalize the inequality by that coefficient to get

    u_H·(p_1,p_2,p_3)+p_4 < b'_H.

Thus with query x=u_H in R³ and affine scores h_p(x)=p_1 x_1+p_2 x_2+p_3 x_3+p_4, the first K=floor(εn) labels lie entirely in the heavy trace H. Any shared landmark set must therefore hit the retained heavy family, and has cardinality Ω(ε^-1 log(1/ε)). In fact Pach–Tardos Lemma 2.3 provides witnesses with positive coordinate normals for their construction, so the extra sign split is not needed for that stock.

The stock and witness data may be rationalized preserving finite strict trace comparisons. For physical Euclidean realization use sites z_p=(-a_p/2,sqrt(C+b_p−||a_p||²/4)) and queries (x,0), with C sufficiently large. Then the squared distance differs from h_p by the common term ||x||²+C. Approximate last coordinates by sufficiently close positive rationals while preserving strict separation between each H and its complement at its witness; distinct points remain distinct (the exact lift is injective and finite). This realizes the lower by actual rational Euclidean sites in ambient4/query3. Inside-trace ties need not be removed. For k>3 embed into a larger flat. When εn≥2, K≥εn/2, yielding Ω((n/K)log(n/K)) in the specified regime.

## 4. Interpretation

The phase change k=2→3 is inherited from the sharp strong halfspace-net dimension threshold. This theorem can guide explicit shared-entry landmark tables: a single table of optimal order can give an unconditional global-rank terminal guarantee for every query in a fixed low-dimensional workload flat, without storing n duplicated copies of the table. It does not establish that an arbitrary graph must have this many outgoing neighbors per vertex, or that all vertices require separate storage. Our separate cutoff-navigation theorem achieves sharper per-source incidence bounds than this naive globally shared construction in query dimensions 3 and 4, while the separate source-isolation reduction gives log hard incidences in dimension5+. Rank bounds are not Recall@K in a fixed-candidate budget, metric approximation, Euclidean distance error or wall-clock performance.
