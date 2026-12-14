# Heavy in both banks: a robust common support for the braided tables

One should not infer from membership in both full exchange tables that each site occurs in a *heavy* row of each. Here is an optional stronger variant of [the crossing construction](../c1-braided-fans/README.md). Every surviving site lies in many heavy rows of both banks, and all sites of the final N-point sample are survivors or copies thereof. The conclusion still concerns **two prescribed thresholds**, not a simultaneous interval.

Use the same parameters with the two −2 offsets defining d and g replaced by −6. Start with mn atomic groups (one per fine label including its table address), each representing q=floor(N/(mn)) copies. As before qmn≥N/2 for all sufficiently large N. Keep the full indexed test banks, including repeated traces; each group belongs to 2^d of 4^d coarse rows and 2^g of m4^g fine rows because each block has exactly that area. Counts of heavy rows below are indexed counts. Perform the following deletions, in any order, until none applies.

* If an atomic group has fewer than half its incidences going to currently heavy rows in either bank, remove it. Charge one such failing bank, counting all that group's currently nonheavy incidences there. A row is heavy at its bank's prescribed threshold k_large or k_small, counting surviving groups with weight q.
* If a nonempty coarse fibre or a nonempty fine table has at most n/8 groups left, remove its remainder.

A charged row is already below threshold on its first charge and can never regain mass. Thus its total charge is at most k/q, where k is its threshold. The number of removals by the first rule is at most

    (2/q)(k_large·2^d + k_small·m2^g) ≤ N/(16q) ≤ mn/8.

For the second rule each of the two partitions has m parts, each erased at most once, costing at most mn/4 altogether. Thus at least 5mn/8 groups survive. Reclone each survivor to floor(N/#survivors) or one more, balancing the total to exactly N. This only increases surviving weights and no group has more than 2(q+1) sites. Use the same tiny rational perturbation argument as in the construction for distinct physical points. Every final site participates in at least 2^{d−1} indexed heavy coarse rows and 2^{g−1} indexed heavy fine rows.

To check the strong-net lower bound, use the path partition on the **original** table after projecting selected sites to the corresponding labels. If fewer than m/4 sites were selected, the total surviving groups not in selected coarse fibres exceeds (5/8−1/4)mn. They are partitioned by 2^{d−1} avoiding rows. Since qmn≥N/2 and 2^d k_large≤N/64, some avoiding row is heavy. Likewise if fewer than mn/4 sites were selected, use the m separate partitions of fine labels. More than 3mn/8 surviving groups remain outside the selection and m2^{g−1} avoiding rows cover them, with m2^g k_small≤N/64. Thus both full-log lower bounds persist, even if a further 1/8 of the original group budget is removed before taking the nets (this last robustness does not require preservation of the per-site heavy-incidence guarantee).

Every heavy fine row visits at least k_small/(2(q+1))=Ω(log N) distinct coarse fibres. Every nonempty coarse fibre still intersects exponentially many fine tables: the h<a₀/16 levels originally account for at most n/16 groups there, leaving at least n/16 at h≥a₀/16. In a fixed mask, L determines h and a uniquely from the coarse y. Consequently at most 2^{g−a₀/16−1} groups from these levels can belong to one mask in that fibre. Its supporting masks number at least (a₀/32)·2^{a₀/16}. These are genuine overlaps on heavy tests, not just nominal addresses or a universal all-cover row.

Run python3 -B check.py for integer budget checks and explicit peeling on a reduced balanced toy table. The toy uses its own small thresholds, not asymptotic calibration.
