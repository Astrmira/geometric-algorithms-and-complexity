# Exact weighted candidate certificates for guaranteed top-K recall under score intervals

This is a static information-theoretic candidate-selection theorem, separate from earlier adaptive transcript recheck certificates. Given one query's coarse score information, it determines the smallest/cheapest candidate set guaranteed to contain a prescribed number of true top-K labels, without knowing the exact scores.

## 1. Model

There are n labels i. The true score g_i can be any value independently in the closed interval [l_i,u_i], with smaller score better, and fixed total ID tie order. Write endpoint keys

    L_i=(l_i,ID_i),   U_i=(u_i,ID_i)

in lexicographic order. Keys from different labels are distinct when compared at equal numeric values. Every interval is nonempty. Let 1≤L≤K≤n, and let c_i>0 be the additive cost of reading/retaining candidate label i.

We require a set H of candidate labels such that for EVERY independent interval completion,

    | H ∩ true Top_K | ≥ L.

The candidate set is chosen from this fixed vector of interval information, before exact scores are known. If H's exact scores are then evaluated and its best min(K,|H|) labels returned, they include every true top-K label that belongs to H, hence at least L of them. One may fill the output with more candidates if desired. The guarantee is worst-case Recall@K≥L/K in this independent completion model. No assumption about probability, score distributions, or actual geometric query covariance is made.

## 2. Exact robust feasibility test

The worst interval completion for a fixed H is simply:

    selected label i∈H: score u_i;
    unselected label j∉H: score l_j.

Indeed increasing the score of a selected label cannot increase the number of selected labels in the first K positions, and decreasing an unselected score cannot increase that count either. This follows by pairwise insertion into the total lex order, including equality ID semantics. Thus performing these changes one at a time never improves the coverage.

Suppose |H|≥L. Let h be the label of the L-th smallest upper key among H. Define sets

    A_h = {i : U_i < U_h},
    B_h = {i : L_i ≤ U_h},
    C_h = {i : L_i ≤ U_h < U_i}.

All A_h labels and h belong to B_h, because L_i≤U_i. In fact B_h is the disjoint union A_h ∪ {h} ∪ C_h. At the worst completion, h has exactly L−1 selected labels preceding it. Its global true rank is therefore

    L + |B_h \ H|.

The comparison ≤ in B_h is equivalent to < for any unselected label j (equality of endpoint keys from distinct IDs is impossible). The robust coverage condition is exactly that this rank is at most K, i.e.

    |B_h ∩ H| ≥ |B_h|−K+L.

This is necessary and sufficient, because the worst completion realizes the bound and all other completions contain at least as many selected top-K labels.

## 3. Minimum-cardinality exact formula

Let h₀ be the label with the L-th smallest upper key among the entire stock. Then

    min |H| = L + max(0, |B_{h₀}|−K).

Proof: every feasible H has its L-th selected upper U_h≥U_{h₀}, so nestedness of lower-key threshold sets gives |B_h|≥|B_{h₀}|. The feasibility inequality and |H|≥L imply the lower bound. Conversely choose H to contain the L labels with globally smallest upper keys (including h₀), and add arbitrary max(0,|B_{h₀}|−K) labels from C_{h₀}. There are enough: |C_{h₀}|=|B_{h₀}|−L and K≥L. Its L-th selected upper remains h₀, and it meets the feasibility inequality exactly or with slack. This proves optimality.

For L=1 the formula is max(1,B−K+1), where B is the number of labels whose lower key is at most the globally smallest upper key. If B=1, the best upper endpoint is certified rank1. Larger B quantifies the exact candidate overhead beyond requested top-K coverage in this model.

## 4. Minimum weighted cost exact formula and algorithm

For each possible threshold label h, define d_h=max(0,|B_h|−K). To make h the L-th selected upper key, H must contain h and exactly L−1 labels from A_h. These L labels are in B_h. The feasibility inequality then requires at least d_h additional labels from C_h. Labels outside B_h provide no benefit to feasibility, and since all costs are strictly positive there is no reason to add them. Likewise, choosing more than d_h from C_h only increases cost.

Therefore the cheapest candidate set with threshold h is exactly:

- h itself;
- the L−1 cheapest-cost labels in A_h;
- the d_h cheapest-cost labels in C_h.

If either set is too small, h is infeasible. Take the minimum total cost among feasible h. This enumerates every possible L-th selected upper and gives a global exact optimum, not a greedy approximation. It also gives the actual optimal candidate labels. A direct algorithm checks every h, builds A_h,B_h,C_h by endpoint comparisons and sorts costs in both lists, in O(n² log(2+n)) key/comparison operations and O(n) auxiliary space if processed sequentially. Costs can be arbitrary positive reals under a comparison/arithmetic model; zero or negative acquisition costs were not needed here.

The unweighted closed formula and weighted enumeration are valid for all n,K,L including n=1, K=n, L=K and fixed-ID endpoint ties. For L=K, exactly containing all possible true top-K labels may require reading every label; the formula quantifies this precisely.

## 5. Scope and ANN relevance

The model is one fixed score-interval information state. It gives exact static candidate coverage guarantees and additive acquisition cost; it does not claim optimal adaptive querying, cache/I/O scheduling, or a global query-independent landmark table. Real Euclidean or quantized score errors can be correlated, in which case independent intervals form a conservative relaxation and the minimum actual robust set may be smaller. The proof requires reliable interval endpoints. In a genuine ANN system, one can use this as an exact uncertainty-aware candidate budget or guaranteed-recall fallback, but no production recall/latency improvement or cost savings have been measured here.

## 6. Faster exact O(n log n) sweep

The direct O(n² log n) enumeration is not required. Sort all upper endpoint keys and all lower endpoint keys separately, and sweep h in increasing U_h. Maintain:

- A: labels whose upper key has already been processed, exactly A_h before h;
- C: active labels whose lower key is at most current threshold and whose upper key has not yet been processed;
- b: the cumulative number of lower keys inserted.

Before evaluating h, insert into C every newly passed lower key L_i≤U_h. All such labels have U_i≥L_i; none can have been removed at a previously processed upper endpoint without its lower endpoint already having been inserted. Label h itself is active because its lower≤upper. Remove h from C temporarily; then active C is exactly C_h, A is A_h, and b=|B_h|. Evaluate c_h plus the sum of the L−1 cheapest costs in A and the max(0,b−K) cheapest costs in C, if enough labels exist. Record the best h, then insert h into A and proceed. Each label is inserted once into active C, removed once, and inserted once into A.

Use two order-statistic structures keyed by (cost,ID), supporting insert/delete and sum of the k cheapest elements in O(log n). For example sort all costs once to fixed ranks, and maintain count and cost-sum Fenwick trees for A and C. A prefix-count search identifies the kth present cost rank, whose prefix sum is the required sum, with zero-element query cost zero. Every event needs O(log n) operations. Sorting endpoints and costs also costs O(n log n), and auxiliary space O(n). After recording the best threshold h, reconstruct the exact selected labels by a single pass over its two sets in cost order. This proves a true O(n log n) exact weighted algorithm in the comparison/arithmetic model, improving the straightforward enumerator. No adaptive exact-score or I/O cost claim is made.
