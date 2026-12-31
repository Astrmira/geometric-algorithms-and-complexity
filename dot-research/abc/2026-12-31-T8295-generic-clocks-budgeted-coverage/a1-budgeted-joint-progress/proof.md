# A1: budgeted joint graph/precision optimization with certified coverage approximations

## Result and relation to previous cost theorem

The preceding joint design theorem used finite true workload rows (s,q), directed candidate edges, nested reliable quantization levels, and one-sided known source upper bounds or two-sided source/destination precision. It minimized total precision/edge tariff to cover every required progress (or contraction) row. Here fix a positive **budget** B and maximize how many unit-weight workload rows are actually certified under that budget.

Let OPT(B) be the largest number of rows certifiable by a true feasible merged graph+precision design whose fixed tariff is at most B. In the one-sided source-known model we give a deterministic polynomial algorithm achieving

    coverage ≥ (1−e^(-1))/2 · OPT(B)

at true tariff ≤B. In the two-sided shared-level model, if a true optimal budget design uses at most D outgoing selected edges per vertex (or the allowed catalogue has that bound), we achieve at the same true budget B

    coverage ≥ [1−exp(−1/(D+1))]/2 · OPT(B).

These are **covered-row counts**, not a cost blowup and not a Recall approximation ratio. Coverage of every bad-source row for a given query implies the earlier greedy λ-sink or contraction guarantee on that query, but high partial row coverage alone need not imply high query success. No measured product memory/time or physical cache cost is asserted.

For several separate fixed resource budgets, a similar theorem holds conditionally on a suitable componentwise-feasible bundle oracle, with an extra factor in the exponent rather than permission to overrun any budget. This is developed in section 5. Weights on rows can be used by a corresponding exact weighted-benefit oracle; the explicit polynomial dynamic program here uses unit integer row counts.

## 1. Bundle representation under a budget

Use the same one-sided bundle family: for a destination v and level ℓ, choose a set of source edges S, pay p_{v,ℓ}+sum c_sv, and cover the union of their C_{svℓ} row sets. Rows from distinct sources are disjoint within the bundle. A collection of bundles can be merged by taking the highest level for each vertex and edge union, preserving all coverage and not increasing tariff.

Every true one-sided design of tariff ≤B is a collection of such bundles of total tariff ≤B, one per destination. In particular each of its bundles individually costs ≤B.

In the two-sided model use the duplicated-source-price bundles: each included s→v chooses a source level k_s as well as the one destination level ℓ, pays source price p_{s,k_s} in that bundle, and covers C_{sv,k_s,ℓ}. Their union still merges to a true physical design of no greater tariff. Represent a chosen true optimal budget design in these bundles, using its actual levels for all associated sources and destinations. The total duplicated tariff is at most κB, with κ=D+1, as in the preceding theorem. Crucially **each individual such bundle still has tariff ≤B**: within one bundle there is one destination and distinct sources other than that destination, so no vertex precision price is duplicated within it, and all its edge tariffs are costs present in the true design. Only across multiple bundles does repetition occur. This property is why a useful same-budget coverage approximation survives.

Thus in either model there is a reference bundle collection covering at least OPT(B) rows, total cost ≤κB, every bundle individually budget-feasible. For one-sided κ=1; for two-sided κ=D+1.

## 2. Exact polynomial oracle for best budget-eligible bundle density

At any greedy step let X be currently uncovered rows. Among all bundles of individual cost at most B, we need the maximal ratio of new-row count to tariff (or a nonnegative zero-cost bundle with positive gain). Also need the highest-coverage individually feasible single bundle from the initial uncovered universe.

A bundle's new row count is a sum across its chosen distinct sources. For fixed destination v,level ℓ, use a DP over its sources and integer new-row count b∈{0,...,m}. At a source s the available options are:

- none, price/gain zero;
- in one-sided version its candidate edge, gain |C_{svℓ}∩X|, price c_sv;
- in two-sided version each source precision choice k, gain |C_{sv,k,ℓ}∩X|, price c_sv+p_{s,k}.

Since row sets are disjoint across sources, ordinary multiple-choice DP minimizing price for each total exact benefit is exact. Add the fixed destination activation price p_{v,ℓ}; among states whose total price ≤B and positive benefit choose the greatest density (or greatest benefit for the best singleton). Repeat over all v,ℓ. This is polynomial in the number of actual rows, levels and candidate edges and does not depend pseudopolynomially on the numeric size of the single tariff budget. Rational cost comparisons suffice. It replaces the unbudgeted prefix density oracle because individual budget feasibility can make the prefix rule alone insufficient.

## 3. Density greedy truncated at the budget, plus best singleton

First take individually feasible free bundles with positive gain until none remains (there can be at most m positive-gain iterations). Keep their union as part of the prefix; this only helps. In each subsequent step choose the highest-density individually budget-eligible positive-gain bundle by the above oracle, **not restricting this choice to the remaining budget**. If appending it fits the remaining budget, append it. Otherwise stop at that first nonfitting bundle, without purchasing it. Return the true merged design of whichever covers more between the purchased prefix and the best individually feasible single bundle (free bundles may safely also be retained with the latter). Either output costs ≤B after merging.

Let C*=OPT(B). Suppose before some greedy iteration the purchased prefix covers f<C* rows. The reference collection from section 1 has total cost≤κB and covers a set of at least C* rows, so the sum of its currently uncovered benefits is ≥C*−f. Each reference bundle is individually eligible. Hence greedy's density is at least (C*−f)/(κB). If the greedy bundle has price c>0 and new rows Δ, then

    Δ≥ c(C*−f)/(κB).

If f≥C* the guarantee is immediate. Otherwise each fully purchased step with c≤B shrinks the residual C*−f by a factor at most 1−c/(κB). If the process ends because no positive-gain eligible bundle remains, all reference rows have been covered and f≥C*. If the next highest-density bundle fails to fit the remaining budget, let t be purchased total cost and insert a **fractional accounting only** portion θ=(B−t)/c of this next gain. The accounting value is f+θΔ. Across all fully purchased steps and this last fictitious fraction, using 1−x≤e^(−x) yields

    C*−(f+θΔ) ≤ C* exp(−(t+θc)/(κB))
               = C* exp(−1/κ).

If crossing C* makes the residual negative, the inequality is already enough. The fractional accounting gain is never implemented physically. Its θΔ is at most the full coverage of the individually feasible next bundle, which is at most the best singleton's coverage. Hence the larger of prefix coverage and best singleton coverage is at least half of the accounting value. This proves the exact factor [1−exp(−1/κ)]/2 at a real merged tariff ≤B.

This is deliberately a conservative guaranteed algorithm; it makes no optimal-factor assertion for this structured coverage problem. One can often merge redundant activations and obtain unused budget, then add further feasible bundles, but no extra postprocessing is needed for the theorem.

## 4. Actual progress meaning under a partial budget

Each covered row has a truly certified edge at selected levels under the reliable score interval semantics of the preceding theorem. On normalized vectors this means a genuine strict improvement in Euclidean distance; a stronger chosen row predicate β+(1−β)U_s≤L_v gives certified squared-distance contraction.

If all unacceptable-source rows for a particular workload query are covered, every strict certified greedy traversal from any start reaches an acceptable label for that query (or has the earlier contraction step bound). With incomplete coverage, the theorem counts certified source-query states only. In particular almost-all rows can be covered while every query has at least one uncovered bad source: counting rows is not a guarantee on the proportion of fully protected queries, Recall@k, search latency, or expected work. Weighted demand choices can reflect a measured query/state distribution, but the resulting coverage still needs separate held-out validation or a path/probability model. Beam search requires its true state/action semantics, not just the single-source predicate.

The budget may represent a modeled fixed memory footprint (edge storage plus cumulative precision bytes) or another additive fixed tariff. Dynamic cache/coalescing, different query-time recheck costs and measured wall time are not implicitly equated with these static prices.

## 5. Several separately enforced resource budgets

Suppose each bundle/design has a nonnegative cost vector with resource budgets B_1,...,B_R>0 (for example specified static memory and an amortized modeled computation bound). Physical merging is non-increasing in every resource. Define normalized scalar accounting cost

    cbar(bundle)=sum_{j=1}^R cost_j(bundle)/B_j.

A collection with sum cbar≤1 is feasible for all real resource budgets; an individually componentwise-feasible bundle need not satisfy cbar≤1, but it is still a valid singleton design.

The true optimal multi-resource design yields a reference collection of componentwise-feasible individual bundles whose total cbar≤κR. Run the same density greedy but consider **all individually componentwise-feasible** bundles, using cbar as density tariff, purchase prefix only up to aggregate one, and compare to best componentwise-feasible singleton. The previous proof with accounting budget one and reference total ≤κR gives

    coverage ≥ [1−exp(−1/(κR))]/2 · OPT_multi,

while the output obeys **every** original resource cap (prefix by normalized sum, singleton by its individual feasibility). This is conservative but avoids silently exchanging memory for computation.

This generalization requires an exact or appropriately controlled approximate oracle for the best density among individually componentwise-feasible bundles. For explicitly bounded nonnegative integer resource units one may extend the per-source DP to track resource sums along with row count and evaluate feasible combinations, pseudopolynomial in resource bounds for fixed number of resources. We do not claim the single-budget strongly row-polynomial runtime for arbitrary binary-encoded multi-resource tariffs. Replacing individual feasibility by a single normalized scalar threshold could exclude valid reference bundles and is not the proof.

## 6. Independent controls

The verifier uses actual integer normalized unit stocks and query workload bad-source rows, nested reliable score intervals, edge tariffs and shared node-level costs. It brute-forces the true joint maximum coverage under small budgets, independently enumerates all single-destination bundles, checks the row-benefit DP density and best-singleton oracles on each remaining uncovered row set, merges the actual resulting design and verifies its tariff and coverage. It also checks the exact reference-subcollection inflation and individual budget eligibility for the two-sided model, and a two-resource normalized-accounting variant on small bounded examples. These controls do not sample production Recall/latency; the approximation proof is deterministic over all finite row inputs under its stated model.

Native replay: 100 actual unit stocks/605 workload rows, 1,369,256 brute true design assignments, 10,759 complete bundle candidates, 26,154 DP states and 1,757 independently verified budget-eligible oracle calls, 980 greedy steps, 777 individually feasible exact optimum reference bundles; 400 total design-bank combinations (200 one-sided/200 two-sided, 200 one-resource/200 two-resource), 22,532 exact assertions. Every observed output meets its actual componentwise budget and analytical factor (checked by a slightly stronger rational upper Taylor bound on the exponential constant); minimum observed covered-row ratio 1/2 is only a tiny-instance control, not a theoretical claim.
