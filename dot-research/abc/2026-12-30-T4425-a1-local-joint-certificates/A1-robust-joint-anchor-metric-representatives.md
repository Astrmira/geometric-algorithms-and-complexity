# A1 practical ANN: metric representative compression of robust joint certificates

## 1. Statement

Consider the scalar difference-constraint ANN score oracle and online witness-rank policy of the preceding A1 semantic joint-residual package. Use an underlying fixed residual path pseudometric d (possibly disconnected) common to a batch of queries. For query q the scalar difference upper bounds are λ_q d, where λ_q≥0. In the actual Euclidean quantization model we use λ_q=2||q||_1 and d the shortest-path metric of stored coarse-vector residual infinity distances. Initial reliable intervals may vary by q. Exact vector reads are cached across requests. In this extension use BINARY exact reads, with nonnegative costs; stations already exactly known cost zero. Intermediate refinement costs need not satisfy the same substitution property and are not covered by this theorem.

An offline exact-read certificate F is **γ-robust** if for every true semantic argmin request in the exact trace, with actual winner w, after giving its read information the scalar polytope satisfies
    min_{r in polytope} [(b_j+r_j)−(b_w+r_w)] ≥ γ_q >0
for EVERY other request candidate j. This is a strict certificate margin throughout the remaining polytope, not merely the observed true nearest-score gap. For argmax reverse scores. The same offline set F can serve the whole batch. Let OPT_rob be the minimum read cost of such a robust certificate, if one exists.

Suppose there is a metadata-only assignment of every station h to a representative z(h) with d(h,z(h))≤ρ and cost(z(h))≤cost(h). If for every request γ_q>4 λ_q ρ, then the representative reads z(F) of any robust certificate F form a valid exact semantic certificate for the ENTIRE true trace, at no larger cost. In particular, the charged witness-rank policy of the previous package can restrict all unknown vector reads to the representatives; its competitive factor against OPT_rob is the maximum actual witness rank among these representatives, bounded by a metric packing quantity below. If the robustness hypothesis does not hold, an implementation can allow unrestricted fallback for exactness, but this conditional competitive bound need not apply.

This is a positive structural result complementary to the unit-read joint-certificate lower bound: the worst-case impossibility relies on anchors that are indistinguishably close at a scale comparable to the tiny decisive margin. Geometry can remove that obstruction when a whole certificate has enough strict slack.

## 2. Exact substitution argument

For each station v, let L_v(F),U_v(F) be closed marginal score bounds from its initial intervals and exact anchor reads F. The closure is exactly
    L_v(F) = max{L_v(∅), max_{h∈F}(r_h−λ_q d(h,v))},
    U_v(F) = min{U_v(∅), min_{h∈F}(r_h+λ_q d(h,v))}.
All quantities are for the current query; initial exact cache entries may simply be included among its initial intervals. Terms between disconnected components do not propagate.

Because actual residuals obey the difference bounds and d satisfies the triangle inequality, with z=z(h) we have simultaneously for every v in their component:
    r_z−λ_q d(z,v) ≥ r_h−λ_q d(h,v)−2 λ_q ρ,
    r_z+λ_q d(z,v) ≤ r_h+λ_q d(h,v)+2 λ_q ρ.
Hence after replacement of ALL anchor reads, independently of their number,
    L_v(z(F)) ≥ L_v(F)−2λ_qρ,
    U_v(z(F)) ≤ U_v(F)+2λ_qρ.                       (1)
Initial bounds are unchanged and taking max/min preserves the inequalities. Repeated representatives are read only once, so their cost sum is at most the original cost of F.

By the simultaneous possible-winner formula from the preceding package, minimum score difference between any two named candidates is exactly
    b_j−b_w + max(L_j(F)−U_w(F), −λ_q d(j,w)).
The first max argument degrades by at most 4λ_qρ by (1); the alternative fixed difference term stays the same. Thus every offline robust certified winner remains strictly better than all others after replacement, by at least γ_q−4λ_qρ>0. This holds at every true request and for every query simultaneously with the same representative map and same cached exact reads. Inductively, the replacement certifies precisely the same semantic trace (no alternate search path is admitted). It need not assume the target graph in fact always returns the global nearest neighbor.

This argument works for any original feasible certificate and comparison scalar polytope satisfying the stated Lipschitz model. It is not an assertion that arbitrary stronger nonlinear geometric inference can be approximated by the same bound.

## 3. Constructing weighted or uniform representatives from residual metadata

Fix η>0. In each component, greedily choose a maximal set of centers pairwise at distances strictly greater than η. Every label has a center within η. Assign each label to one of its nearest centers with fixed tie-breaking. With equal positive costs (or all read prices equal except already cached), using the centers themselves gives radius η when all unknown costs equal and no cost-sensitive substitution is needed. More generally, choose the cheapest label in each assigned cell (including exact cache entries of cost zero if applicable) as the cell representative. It costs no more than ANY member label and its d-distance to any cell member is ≤2η. Thus:
- uniform unknown costs with centers as representatives (fixed initial exact cache kept): radius ρ=η, robust margin γ_q>4λ_qη suffices; already known labels themselves remain free anchors and need not be replaced;
- weighted costs with cheapest-cell representatives: radius ρ=2η, robust margin γ_q>8λ_qη suffices.

All selections depend only on the known metric and costs, not exact hidden residual projections. In a streaming model, use the originally fixed centers/cells; subsequent exact reads remain cached, and initial zero-cost anchors can be handled as already available.

If, for the current query, all coarse residual scalar bounds are inside [−λ_q R_q,λ_q R_q] and λ_q>0, every contributing anchor in the semantic witness-rank policy has d-distance <2R_q from at least one current request candidate. This was proved in the preceding witness-rank package from its positive attainable improvement potential. Exact representative labels outside these local metric balls are never needed for that charge. The union over at most c request candidates contains at most c times the largest such ball population. For uniform centers, this is the η-separated center count in a ball of radius 2R_q. For cheapest-cell representatives, associate each to its distinct center within η: the corresponding centers lie in the larger ball of radius 2R_q+η.

If the base path metric has doubling constant at most 2^κ, an η-separated set in a ball of radius L contains at most 2^{κ ceil(log_2(max(1,4L/η)))} elements: repeatedly cover by half-radius balls until their diameter is less than η. Hence an explicit query-local bound on the competitive factor is
    c · 2^{κ ceil(log_2(max(1, 4(2R_q+η)/η)))}
with the +η unnecessary for uniform centers. One may instead use the exact observed packing population, usually the more useful bound. Sparse graph shortest-path metrics need not inherit a low doubling constant merely because the original vectors live in low Euclidean dimension; this is a metric hypothesis, not an automatic ANN property.

In the actual Euclidean coarse-code model, R_q can be any known bound on the vector residual infinity norms (global or relevant components), since r_q=−2q·r_vec and λ_q=2||q||_1. A zero query norm has exactly zero residual score and all rankings are free; no positive-margin packing argument is necessary there.

## 4. Restricted witness policy and robust OPT

In the preceding general online witness-rank algorithm, intersect every witness with the fixed set of as-yet-unread representative next actions. Because the representative version z(F*) of a minimum robust certificate certifies the exact batch, every ambiguous request witness still contains an unread member of this certificate: otherwise giving its remaining reads could not remove a current possible winner. Hence the restricted witness is nonempty when the robustness assumption holds. Load charges remain exactly as previously proved, including a direct buy on zero-increment saturated revisits. The number of reads is finite and the outputs remain exact.

The standard covering-dual charge argument therefore proves
    C_online ≤ R_rep · OPT_rob
and the charge-weighted a posteriori factor using actual restricted witness sizes, where R_rep is their maximum on positive charges. Indeed Σ charges≤cost(z(F*))≤OPT_rob and paid cost≤Σ |W∩reps|·charge. This is a comparison to the stronger-margin **offline joint-scalar** certificate optimum, not to unrestricted exact joint OPT or any offline method using other geometry outside the polytope. If no robust certificate is known to exist, a fallback to arbitrary anchor/endpoint reads on empty restricted witnesses ensures finite exact progress but does not preserve this robust ratio without its hypothesis.

## 5. Why inverse margin dependence is essential

The preceding fixed-6D all-unit-read lower bank already gives a concrete physical obstruction to removing robustness. Its auxiliary residual vectors have pairwise distance |h_i−h_j|=2ε|i−j| even when one is special. Reading the special auxiliary certifies all exact greedy winners with minimum joint-polytope score gap at least λ_q ε (and in the matching interval constraints this is the decisive small scale). An ordinary adjacent auxiliary is distance 2ε from it, but its exact value leaves the two endpoint signs possible. Replacing the special anchor by that representative may therefore destroy the certificate. At this coarse scale λ_q ε≤4λ_qρ, the sufficient robustness condition is absent. To distinguish every possible special anchor by a net at the fine radius η<ε, one must keep all m such auxiliary points. In that construction R=8mε, so a universal factor not depending on the normalized margin is impossible even though the ambient vector dimension is fixed.

We do not claim the constant 4 in the degradation threshold is sharp for all actual ANN geometries, or that the packing exponent is a matching universal lower bound. The result explains how a low-rank or low-doubling residual index plus certified margin can justify a practical branch while the neighboring negative packet explains its failure cases.

## 6. Exact controls

The accompanying independent integer physical replay uses genuine coarse-grid vector residuals and true scores across multiple queries. For every small exact-read subset it checks the representative closure distortion and all pairwise score-gap degradation inequalities, then enumerates robust offline certificates independently and verifies their representative replacement is an exact semantic certificate costing no more. It also includes the fixed-dimensional lower construction as a concrete nonrobust failed replacement. These tests are finite controls; the theorem follows from the exact chain of inequalities above.

Default exact replay (including the actual restricted online policy): {"asserts":7445191,"banks":36,"weighted":18,"uniform":18,"physicalVectors":324,"queries":144,"subsetMaps":18432,"marginalChecks":663552,"gapChecks":5971968,"robustSubsets":14112,"strictReplacements":14112,"negControls":7,"totalRobustOPT":109,"totalRepCost":109,"maxLocalPacking":3,"repWitnesses":72,"repReads":72,"repZeroCharges":22,"repOnlineCost":109,"repDual":66,"repMaxWitness":2}. 36 true quantized physical stocks in two dimensions plus seven genuine six-dimensional failure controls; every small subset enumerated. Reported costs are synthetic oracle costs, not ANN wall-time benchmarks.
