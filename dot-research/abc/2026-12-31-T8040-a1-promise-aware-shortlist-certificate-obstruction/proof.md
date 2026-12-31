# A1: a promised approximate shortlist changes certificate semantics and can destroy any fixed weighted competitive ratio

This sharpens the scope of the preceding m+1 theorem. There the algorithm had no promise that the shortlist contained an acceptable approximate answer, and certificates had to hold for every independent-interval completion. Here suppose a promise guarantees some shortlist member is within additive τ of the global maximum, and both online and offline certificates may use that promise. This apparently stronger information permits substantially cheaper offline certificates; a constant weighted competitive ratio can then fail even for a fixed shortlist of two labels.

## Exact promise-aware output test (continuous independent intervals)

Let live labels be those not impossible: i is live iff u_i+τ≥max_{j≠i} l_j. The promise means at least one live member is truly τ-good. A particular shortlist label i is certified under the promise iff at least one of the following holds:

1. It is unconditionally certified: l_i+τ≥max_{k≠i}u_k.
2. Its lower score dominates the upper score of every *other* live shortlist label.

The second is sufficient because whichever other label is truly acceptable, i's true score is no smaller. For necessity if both fail, choose another live j with u_j>l_i and a competitor k≠i with u_k>l_i+τ. If k=j, set j to its upper, i to its lower, all other scores to their lower endpoints. Then j is τ-good while i is not. If k≠j, set j upper and i lower; choose k's score in its continuous interval strictly greater than l_i+τ and at most u_j+τ, possible since j is live and u_j>l_i. Set others to their lower endpoints. Then j again satisfies the promise, but i fails. This uses real continuous intervals; a discrete score alphabet may require checking an allowed value in that last intersection.

In particular if all but one candidate are proved impossible, the remaining one is certified by the promise even if its score has never been read. This is not the earlier unconditional interval comparator.

## Weighted unbounded lower bound with a shortlist of size exactly two

Use additive tolerance τ=1/10. The proposed output labels are A with interval [0,4/5] and unknown-read cost n, and B whose exact score 2/5 is already known. There are n outsider labels, each on a separate unit-cost page with interval [0,3/5]. The promise is that A or B is τ-good.

Before reading A or a high outsider, answer zero to any outsider read except the last. At every such stage two completions consistent with the promise and all observations exist:

- A=0, every outsider zero: B is uniquely acceptable.
- A=4/5, an unread outsider has score 11/20 and the rest zero: A is uniquely acceptable.

Thus neither output is certified. If a deterministic policy reads A before discovering the high outsider, choose A=4/5, put the high value on one unread outsider, and finish consistently; it has incurred cost at least n. Otherwise make the last outsider high: it must have read all n outsider pages. In either actual positive instance, the offline certificate buys just the high outsider's page (cost one). Its score 11/20>2/5+1/10 proves B impossible, so by the promise A is acceptable without knowing A's expensive score.

The weighted ratio is at least n and unbounded although m=2 fixed. This is compatible with the earlier tight m+1 theorem because promise-aware offline certificates can eliminate all alternatives instead of directly bounding the actual output's global regret. The earlier hitting-witness proof must not be silently extended to this larger benchmark. Conversely with unit costs and a known m-element promised pool one can always read all m scores and output their true maximum, which the promise guarantees acceptable.

For actual ANN workflows, shortlist membership guarantees often rely on additional geometric assumptions, not independent score boxes. A recall estimate is not this exact existential promise. If an implementation exploits a valid proof of existence, its certificate class changes; cost claims need a new benchmark, especially for heterogeneous page costs. No production code is affected.
