# C7: fresh and introduction-rank suffix projection bounds

These are exact necessary cut inequalities for any order-three Davenport–Schinzel word. They complement active-label Hall pruning and explicitly use the required future multiplicities of newly introduced labels. They are not a completed 31/163 exclusion.

## General introduction-interval projection lemma

Canonically rank all labels by their first appearance in a DS3 word W. Let B be a consecutive interval of these ranks, and delete the other labels, before compressing equal neighbors. Every merge between successive occurrences of the same retained label x bridges a nonempty contiguous gap of omitted labels. Pick any omitted y in this gap.

- If y's introduction rank is earlier than all ranks in B, then y has appeared before x's first occurrence. If y appeared again after the right endpoint x of the merge gap, the resulting subsequence y x y x y would be forbidden. Thus y's last occurrence lies strictly in this gap.
- If y's introduction rank is later than all ranks in B, then y cannot have appeared before the left endpoint x of the gap. Otherwise the first x, the earlier y, the left x, y in the gap, and the right x give x y x y x. Thus y's first occurrence lies strictly in this gap.

The relative ordering of an outside y to the entire consecutive rank interval is fixed. Distinct merge gaps are disjoint, so no y can serve two gaps: it would put its single appropriate endpoint in both. If B has b labels and the full word n, then

    (# occurrences of B before compression) <= lambda_3(b) + n−b.

This is an exact projection-merge certificate; the inequality uses only the universally valid abstract DS3 bound after deletion.

## Fresh projection complement to the active cut

Cut a genuine word into prefix P and suffix S. Let A be its active labels (seen and required to appear later), r=|A|, and U as-yet-unintroduced labels, u=|U|. Project S onto U and compress. Every merge of consecutive projected equal fresh labels x bridges a nonempty block of active-only labels; any chosen y in such a block has occurred in P. By the previous alternating-five argument y's last occurrence must lie inside this block. Distinct blocks use distinct y last-occurrence tokens. Hence

    future occurrences of U <= lambda_3(u)+r.

For the quota search with base b and unallocated surplus e, this immediately yields the necessary inequality b*u+e <= lambda_3(u)+r (ignoring any not-yet-reserved endpoint extra is safe). This is the fresh counterpart of the known active-to-fresh gap injection used in the scalar cut bound.

## All introduction-rank suffix thresholds

Choose any ordered split A=E union F with all E introduction ranks strictly earlier than all F ranks. Put B=F union U. In the projection of future S onto B, every merge gap between successive equal x in B contains only E labels. Every such y in E was introduced before x, so its last occurrence lies inside the gap, and distinct gaps choose distinct y. Thus uncompressed future occurrence count of B exceeds its compressed future projection length by at most |E|.

The prefix P restricted and compressed to F is DS2 (each F label occurs again later). Each of its active labels is live: were it already made permanently dead by a pair with a still-required F label in the projected prefix, no genuine suffix could use it. Let p_F be the permutation of these labels sorted by their latest prefix appearance, standardizing their first-introduction rank. The exact standard DS3 survivor recurrence f(p,u) gives the maximum additional compressed runs with those live labels and u unused labels, as in the monograph 04-counts and public T4000. It applies to the concatenated projection P_F S_B. The prefix/suffix seam may merge at most one equal label (if F is nonempty). Therefore

    Σ_{x∈F} s_x + total future fresh occurrences
         <= f(p_F,u) + |E| + 1_{F nonempty}.         (1)

The full original word's deletion of labels outside B preserves DS3. The exact bound f(p_F,u) can be replaced by lambda_3(|F|+u) minus any lower bound on the number of already compressed prefix F runs.

A useful O(n) lower bound on that prefix count is |F|+q_F, where q_F counts the labels in F with a strict descendant in their prefix DS2 interval forest (each such parent must appear at least twice). A label x is a nonleaf precisely when some later-ranked active label y has an earlier last-prefix position than x. All such y are automatically in a rank suffix F containing x. Thus the number q_F for all rank suffixes is accumulated by scanning active ranks in reverse while keeping the smallest previously seen latest position. Combining with (1) gives the O(n) necessary inequalities

    Σ_{x∈F} s_x + total future fresh occurrences
        <= lambda_3(|F|+u) + |E| − |F| − q_F + 1_{F nonempty}.

Using tracked future quotas instead of actual future quotas only weakens the left sides. Every true final label remains active under the prior delayed endpoint-reservation scheme; before reservation its future extra may be missing but its activity is not lost on the genuine branch.

As noted in the earlier exact f(p,0) theorem, f(p,0)=2r−1−k(p) for r>0, where k(p) is the number of right-to-left maxima of p. Taking F=A with F nonempty yields the corresponding bound on active projection lengths allowing the seam, while the fresh projection bound above uses f(empty,u)=lambda_3(u) with no seam slack. Together they imply a simple full future-length upper 3r−k(p)+u+lambda_3(u) when r,u>0. The threshold family (1) can sharpen either scalar bound since smaller survivor states can be used exactly.

## Independent exact controls

The standalone checker reconstructs the earlier exact survivor recurrence independently, with the proven no-new-label closed form. For every canonical DS3 word on up to four labels and the explicit 31/162 abstract witness, it checks all consecutive introduction intervals and all actual prefix cuts/tail thresholds. Every charged earlier last or later first occurrence is directly located inside its merge gap; the uniqueness of charges, the prefix forest nonleaf count, the projected length bound, and (when total remaining projected labels≤10) the exact survivor extension bound are all checked. Result: 557 words, 5,918 global rank intervals, 5,429 cuts, 15,473 thresholds, 9,595 exact merge bridges, 13,969 exact survivor state comparisons, 171,579 assertions.

## Optional native projection-prune patch

quota31-proj-fixed.cpp is a separate augmented version of the earlier native sharded quota31.cpp. Preserve existing mask bits 1/2/4. New mask bit 8 enables the cheap fresh and all-rank-suffix inequalities using the known lambda_3 table through 30 (the safe 31 upper is 163). The table through 25 appears in the public monograph chapter `paper/geometric-transversals/chapters/04-counts.tex`; 26 through 30 follow the independently checked dot packets T4075, T4125 and T5075. Bit 16 enables the exact generic survivor bound for rank suffixes with |F|+u≤12 via a memoized small integer permutation recursion (it also includes the cheap test).

Thus native target flags are mask 15 (cheap projection) or mask 31 (also exact small survivor). Compile and run with the same shard syntax as the previous source. New counters 'projection' and 'survivor' report triggers. This augmented C++ source is not natively compiled in this subagent's read-only environment, so first compare small controls. In independent JS the n=8 surrogate old mask7 44,444 visits/388 terminals becomes 43,556 visits/388 terminals with cheap projection; added exact small survivor remains at 43,556 and 388. The known n=25 excluded-boundary control remains 195,532 visits/0 terminals. In a 500,000-prefix cap on 31/163 the cheap fresh guard triggered 31 times; the additional rank-suffix and exact generic small-state guards did not trigger early on that particular shallow traversal. They are proved additional structural bounds, not a claim of orders-of-magnitude speedup. Do NOT launch a full huge search based on this pilot alone. They may help in deeper states, or with subsequent quota-constrained survivor refinement.

Run `node check.mjs data.json` for the exact mathematical controls. Native source is optional for independent bounded pilots. No complete 31 shard inventory or 163 exclusion is claimed in this packet.
