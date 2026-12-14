# Independent admission and release on an arbitrary tree: the integrated obstruction

There are N indexed labels, each assigned to an arbitrary node of one finite rooted tree and given **two arbitrary real priorities** x,y. A test selects the labels on the path from the root to any vertex satisfying x≤s and y≤t. Let τ(k) be the least number of original labels hitting every test of size at least k. Then

    Σ_{k=1,2,4,…≤N} k τ(k) = O(N log²(2N)/loglog(4N)).                 (1)

In particular the full logarithm cannot hold throughout any fixed polynomial band [N^α,N^β], 0<α<β<1, using these tests. The tree and both priorities can vary with N, with arbitrary missing addresses, repeated labels, arbitrary depth, and no coordinate-size bound. The result applies to the **whole prescribed two-priority table**, not any extra balls admitting different traces. In particular the genuine one-threshold lower bound from the dynamic-tree construction still stands.

The containment orientation is fully covered: intervals [x,−y] containing a test window [s,−t] give precisely the stated inequalities. Conversely all independent priorities and nontrivial cutoffs can be encoded by intervals and windows spanning a common point, by translating the two priority scales separately. The previous interval-intersection argument alone could not do this. Even a single node with priorities (i,−i), i=1,…,N, admits every contiguous interval, hence costs Θ(N log N) integrated, not O(N). We do not use a one-time charge for static dominance.

## 1. Three linear fixed-threshold primitives

At threshold h>0 each of these problems on m labels has a strong net of size O(m/h), with an absolute constant.

* **Static 2D lower orthants.** Assign every label to a Pareto minimum that dominates it (minimum ≤ label in both coordinates), choosing one label per minimal priority pair and assigning each minimum to itself. The minima in an orthant are contiguous in increasing x order. Their assigned mass is at least the true hit count. Buying minima at weight crossings of multiples of h suffices, at cost ≤m/h.
* **A horizontal window on a path.** Labels have a single ordered coordinate and belong to nodes of a rooted tree. In DFS preorder of query vertices each label is active over one consecutive lifetime, its subtree. A query is a window of active labels at one snapshot.
* **2D lower orthants on chain prefixes.** Labels are inserted in chain order, with both priorities. A query is an orthant on one snapshot of this insertion-only process.

Here are details for the two sweep primitives. Use distinct ranks in each coordinate, retaining all original cuts at tie boundaries. Break time events into one-label events, retaining all original snapshots. For h≤1 take everything; for h>m take nothing. Otherwise sample each label independently with probability p=1/h.

In the window process track adjacency gaps of the sorted active sample between permanent sentinels, recording maximal lifetimes. There are ≤1+3 times the sample size records: insertion opens two gaps, deletion one. For a possible record with left and right endpoints and lifetime [u,v] of snapshots, conflicts are labels in the open gap active at any time in [u,v]. Support consists of finite endpoints and the labels causing birth and death (if not initial or final): endpoint insertion or blocker deletion at birth, endpoint deletion or blocker insertion at death. These ≤4 support labels are disjoint from conflicts. Presence of support and absence of conflicts are necessary and sufficient for this exact record: they force adjacency throughout and certify maximality. Every missed nonempty window lies in a gap, hence all its hits belong to that record's conflicts.

In the insertion process track gaps of the current Pareto minima of the sample in increasing x order, with sentinels (−∞,+∞),(+∞,−∞). Each new minimal sample label removes a consecutive run, possibly empty, and creates two gaps; a nonminimal insertion changes nothing. For adjacent minima l,r the open conflict corner is x<x_r, y<y_l. Every sample-empty orthant at a snapshot is inside such a corner: take the last minimum with x≤s, then its successor. The left minimum has y>t. For a possible gap record [u,v] the conflicts are all labels in the corner inserted by v. Support consists of the finite endpoints and, unless final, the label inserted at v+1 killing the gap. Indeed adjacency of two present endpoints is equivalent to no sampled point in that open corner: an intervening minimum or a point dominating an endpoint lies there, and conversely an interior point has a minimum there. Birth is the later endpoint insertion (initial for both sentinels), since an earlier corner blocker never disappears from the inserted set; death is first corner insertion. This proves the same support rule and at most 1+2 times sample size records.

For either process a specified possible record of c conflicts and j≤4 supporting labels thus has probability p^j(1−p)^c, at most 16 exp(−pc/2) times its probability at p/2. In each record with c≥h buy a local net on its conflicts for the original query type, costing O((c/h) log(2c/h)) by the finite VC ε-net theorem: the tests use at most four coordinate inequalities, including lifetime endpoints or insertion time. Summing expectations costs O(1+pm), by boundedness of z log(2z) exp(−z/2) on z≥1 and the expected p/2 record count. Adding the original sample gives the two linear bounds.

## 2. Fixed-color lemma: isolate one common rank box

Consider a tree with ≤K vertices (colors), K≥2, and m labels. Denote the number of color-j labels below a point p in both priorities by R_j(p). Use distinct ranks on each axis **pooled over all colors**, adjusting query cuts to retain all original tests. For positive h put

    A=16,  δ=1/(16K),  L=128 A K²,  U=A+2L+2.
    E_h={labels p: δh≤R_j(p)≤Uh for at least one color j}.

We claim a strong net of size

    O((m+K|E_h|)/h),                                          (2)

with absolute implied constant. The bad set is tested against **all** colors, not just ancestors. For each dyadic progression of h (including shifted ones),

    Σ_h |E_h| ≤ K(2+log₂(U/δ)) m.                              (3)

Indeed every positive rank falls in that multiplicative window only this often, and zero never does. This is why an expensive payment per color is affordable **only** on these labels or on a very small fraction of the original mass.

Use h≥1, the smaller case trivial. Buy a static net on each color at Ah and on its E_h subset at h/(8K). Partition each pooled axis into consecutive blocks of ceil(Lh) ranks (final block possibly short). On each axis in every **nonfinal** block, mark in each color the last ceil(Ah) labels there having own-color rank R_j(p)<δh, or all such labels if fewer. The union F of marks has size

    |F| ≤ 2Km ceil(Ah)/ceil(Lh) ≤ 2K(A+1)m/L ≤ m/K.

Buy static nets on the marked subset of each color at h/(8K). This fits (2).

Suppose a test with at least h hits has missed all purchases. Every color on its path has <Ah hits. Fewer than h/8 hits each are exceptional and marked. Also ignore, for each tested color and each axis, the hits whose **one-based** position among all hits of that color in increasing axis order is <δh. This loses at most 2Kδh=h/8 more. Over h/2 hits remain. Each remaining p has own-color rank <δh, since it was not exceptional and own rank is bounded by the color hit count.

Both cuts must lie in the respective rank blocks of p (a cut is the number of ranks admitted). For example, if s reaches into a later block, the x block of p is nonfinal. Since p is not marked, at least ceil(Ah) later low-own-rank labels of that color in that block have x≤s. Each must hit: failure means y>t, so its downset contains all same-color hits through p in x order, at least δh of them. This contradicts low own rank. Hence that color would have ≥Ah hits, impossible. The y argument is identical. Thus the remaining hits are all in **one** box, the Cartesian product of the two cut blocks.

For every nonexceptional label z in that box and each tested color j, R_j(z)≤Ah+2 ceil(Lh)≤Uh, since extending either cut within its block adds at most one block's worth of ranks. Hence R_j(z)<δh. Sort the nonexceptional path labels in the box with x≤s by increasing x. If any misses, the **last** miss has y>t and therefore has in its downset all preceding hits. Those preceding hits number <Kδh in total by the rank bound. Consequently a suffix consisting entirely of hits has size ≥h/4. It is an exact x-window on that path within the box's nonexceptional roster. If there is no miss, use the entire list. Buy in advance the window primitive at h/4 for each box after excluding E_h. The boxes partition the roster, so this last step costs O(m/h) and catches the supposed missed test. We need no guarantee on marks inside this final suffix. This proves (2).

## 3. Subtree mass classes, not tree depth

Take any integer B≥2. Ignore nodes with no labels in their subtrees; a query ending in a removed part simply stops at its last retained ancestor. Give each retained vertex v the class floor(log_B M_v) where M_v is the number of labels in its subtree. A path meets ≤D=1+floor(log_B N) connected same-class components, since the classes are nonincreasing. A component in class a has <B leaves: their full subtrees are disjoint with mass ≥B^a each, while the component root mass is <B^{a+1}. Split at branchings into chains, keeping a branching vertex at the end of the incoming chain. The contracted tree has ≤2B vertices, since each nonleaf has ≥2 children. This count uses only children **in the component**.

A query in a component uses a path of complete chains and a prefix of one last chain, possibly the complete last chain. All preceding complete chains form a root-to-vertex path of the contracted tree, or are absent. Put h=k/(2D). In each component use (2) on the contracted tree, K=2B, and buy the third primitive of §1 at h independently on every chain. A missed test contributes <h from each of these two parts per component, hence <k overall. There is no replication of labels among components or among chains of a component.

Summing k times the payments over dyadic k≤N and using (3) gives

    O(N D [log(2N) + B² log(2B)]).

Set B=max(2,floor((log₂(2N))^(1/3))), with the cube root taken on the logarithm. This proves (1). At fixed α,β the band contains Θ(log N) dyadic k, yielding at least one k with τ(k)=O_{α,β}((N/k) log N/loglog N). For any fixed c>0, (1) also allows at most O_c(log N/loglog N) dyadic scales with τ(k)≥c(N/k)log N. None of these arguments imposes a height, a balance condition, a stationary distribution, or a choice of a single shift per threshold.

Run python3 -B check.py for finite adversarial rank-box checks, exact sampling identities, decomposition and integrated exceptions. The asymptotic estimate is analytic.
