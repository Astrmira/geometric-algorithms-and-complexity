# A1 / ANN: local low-rank neighborhood pruning for off-flat queries, with additive and exact progress guarantees

## Result

The previous robust-width pruning theorem treats true queries on a known affine d-flat. Here a graph neighborhood may instead have low effective **data** rank while the query is arbitrary in the high-dimensional ambient space. The same width-kernel construction yields a rigorous additive local score bound, an exact top-h containment test under a robust margin, and a sufficient strict greedy-progress condition. The residual term explicitly quantifies departure from the local subspace, so no claim that real embeddings lie on a perfect low-dimensional flat is needed.

Fix a source anchor s=p_s and a finite closed candidate neighborhood A of actual Euclidean sites p_i. Let d_i=p_i−p_s. Choose any fixed d-dimensional linear subspace U at this neighborhood, with orthogonal projections Π and Π^⊥; this can be a local PCA model, but the theorem does not assume PCA is optimal. Define actual projected displacements a_i=Π d_i and residuals b_i=Π^⊥d_i. Keep the TRUE squared displacement length ||d_i||², rather than substituting ||a_i||². For an arbitrary real query q define t=Π(q−p_s), w=Π^⊥(q−p_s).

The true relative squared scores and projected affine surrogate are

    f_i = ||q−p_i||²−||q−p_s||² = ||d_i||²−2⟨q−p_s,d_i⟩,
    g_i = ||d_i||²−2⟨t,a_i⟩.

Both have lower-is-better order. The surrogate is affine in a d-dimensional real parameter, so the previous robust-width pruning kernel can be constructed from coefficient vectors (-2a_i,||d_i||²), using actual site labels as representatives. Let W_f,W_g be their local score widths. Let

    E_s(q) = 2 ||w|| · diam{b_i : i∈A}.

This residual-difference bound can be precomputed except for the query's local normal component. It is translation invariant relative to the source. A cheap larger conservative bound uses 2||w||_1 diam_∞ of the residual set in an orthonormal normal-coordinate chart.

With a δ-width kernel and h rounds of winner pruning as in the prior packet, choose S⊂A of size O_d(h δ^(-d/2)) (at most |A|). Then:

1. **Additive true score guarantee:** the h-th smallest true score among retained labels is at most the h-th smallest original true score plus

       δ W_f + (1+δ) E_s(q).

   For h=1, even choosing the surrogate-best retained label instead of exact-score reranking has true score loss bounded by this expression.

2. **Exact robust top-h containment:** for 0<ε≤1, build with δ=ε/2. If the true h-th/(h+1)-st score gap satisfies

       gap_f ≥ ε W_f + (1+ε) E_s(q)     and gap_f>0,

   then S contains all original top-h labels. Their exact order can be recovered on S if desired. The condition applies to arbitrary q, not merely queries in U.

3. **Strict progress:** when A includes the current anchor and the reference best true squared-distance improvement exceeds δW_f+(1+δ)E_s(q), the best retained exact score (or the best retained surrogate score) is strictly better than the anchor. Thus a local graph may preserve strict progress even when the exact next winner is not preserved. If at every visited state's reference robust-winner condition holds, retaining the full-score winner also preserves the exact greedy path as before.

These are deterministic statements for a fixed neighborhood and chosen subspace and apply even when d≪ ambient dimension. They are not a bound on overall search length absent a progress hypothesis; they do not guarantee accepted-beam state equivalence for statically pruned neighborhoods. The h-th bound is about squared distances; ordinary distance loss is at most the square root of the nonnegative additive bound, or at most that bound divided by twice the positive true h-th distance.

## 1. Proof of common difference error

Subtracting surrogate score differences from true score differences gives exactly

    (f_i−f_j)−(g_i−g_j)=−2 ⟨w,b_i−b_j⟩.

By Cauchy–Schwarz its magnitude is at most E_s(q) for EVERY pair. Taking the maximum directed difference over labels therefore also shows

    |W_f−W_g|≤ E_s(q).

Using residual differences rather than individual absolute errors is important: common normal displacement cancels. The true norm term is retained so there is no extra quadratic-distance bias from shortening a_i.

## 2. Additive h-th bound from width-kernel peeling

A δ-width subset approximates the minimum score g within δW_g in every direction. Form the union S of h successive such subsets, each selected from remaining labels. If fewer than h labels have yet been selected with g≤g_(h)+δW_g, where g_(h) is the original h-th smallest surrogate score, then some member of the original first h surrogate labels remains. Thus the remaining minimum is at most g_(h), and its width is ≤W_g. Its width subset includes at least one new label with g≤g_(h)+δW_g. After h rounds there are at least h distinct such labels (or the entire set has been retained). This argument also handles ties and zero remaining widths.

Let i be a member of the true first h labels with maximum g-score among those labels. Necessarily g_(h)≤g_i, and f_i≤f_(h). For each of the h selected labels j just guaranteed,

    f_j−f_i ≤ (g_j−g_i)+E_s(q)
              ≤ δ W_g+E_s(q)
              ≤ δ W_f+(1+δ)E_s(q).

Therefore at least h retained labels are within the claimed additive true score threshold, proving the h-th score bound. In particular for h=1 one can simply use the retained surrogate minimizer as the chosen j; exact reranking can only improve its true score.

## 3. Exact robust order and progress

For every i in the original true top-h set and j outside it, their true score difference satisfies f_j−f_i≥gap_f. Then

    g_j−g_i ≥ gap_f−E_s(q)
             ≥ ε(W_f+E_s(q))
             ≥ ε W_g.

The strict positive original gap and this threshold imply strict separation also in surrogate order: unless W_f=E_s=0 there is a positive bound, and that exceptional case contradicts the positive gap. Hence the true top-h set is exactly the surrogate top-h set with its ε-robust boundary. The previous h-peeling theorem includes every such label when δ<ε. Retain true scores for final ordering if internal ties matter.

For the progress assertion let f_* denote minimum true relative squared score, and f_s=0 if current anchor included. If f_s−f_* strictly exceeds the additive error, the retained chosen score ≤f_*+error <f_s. For exact reference greedy path identity use the exact h=1 containment in a deterministic tie-key order at every original visited state. No assumption is made about behavior after failing that margin.

A global affine query flat with a bounded normal deviation is a special case: take U containing the tangent directions and use suitable shifted score coefficients. More generally, each index node may choose a distinct fixed local subspace/residual diameter, so the theorem quantifies the combined benefit of small candidate-displacement residuals and queries with small normal component to that local neighborhood. At build time the selected S consists of actual neighbor labels and can be stored without computing the subspace projection online for ordinary exact-score search on S. For query-dependent guarantees or surrogate search, the normal component/error can be evaluated using the chosen local subspace. Any extra precision errors in retained comparisons must still be certified or rechecked by the previous exact fallback theorem.

## 4. Independent actual controls

The replay uses genuine integer-coordinate physical stocks in dimensions 3 and 4, local coordinate subspaces of dimensions 1 and 2 (not artificial score tables), exact lengths and actual residual diameters. It implements the previous rational width-kernel construction with exact global nearest-hull projection certificates, then peels actual label subsets. Queries have varied normal components, including on-subspace and substantially off-subspace cases. It checks all pair residual-difference inequalities and width error using exact integer squares, checks the asserted h-th true score loss for every query, checks exact top-h containment whenever its sufficient margin holds, and verifies retained strict progress whenever the progress premise holds. Irrational error E is compared by squaring only after checking nonnegative signs. The theorem supplies arbitrary subspaces/queries; the finite controls use coordinate subspaces to make the residual arithmetic exact. No production embedding benchmark is asserted.

### Replay results

Run `node A1-local-low-rank-off-flat-pruning-replay.js` and compare compact JSON. There are six actual neighborhood/retained-rank banks, using a 31-site 3D neighborhood with d=1 and a 15-site 4D neighborhood with d=2, and h=1,2,3. Across the two stock/query grids there are 223 actual off-flat queries, 59,055 exact pair-gap error checks, 223 width checks, 892 true-score loss checks (including surrogate minima), 223 progress-premise checks, 31 positive robust top-h conditions and 39 positive strict-progress conditions, all passed. The rational width-kernel subroutine certifies 11,264 actual exterior projections with 177,372 exact global variational checks; 72,832 exact assertions in total.

In the larger d=1 stock, the retained sizes are 8/23/31 for h=1/2/3, with five genuinely robust queries in each request type and 15 strict-progress positives for h=1. In d=2 the respective retained sizes are 14/15/15, with 4/4/8 robust positives and 24 strict-progress positives. These finite examples purposely include clusters and varied normal components; all candidate-pruning claims remain conditional on the stated margin/error or additive bounds. A deliberate off-flat failure uses actual sites (0,0),(0,1),(0,−1), d=1 horizontal U, query (0,−100). The two off-axis labels have identical surrogate coefficients, a width subset retains labels 0 and 1 whereas the actual winner is label 2. Its true squared scores are 10000,10201,9801 with E=400; the sufficient robust condition fails. This control ensures the local residual term is not silently discarded. No real ANN latency or embedding benchmark was performed.
