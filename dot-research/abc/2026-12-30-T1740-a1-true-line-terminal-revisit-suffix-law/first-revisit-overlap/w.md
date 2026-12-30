# A1. First revisit and overlap of true-query paths along a line, at the same complexity

## Scope

Use the deterministic strict best-neighbor policy and continuous true Euclidean query line of the companion A1-line-query-step-terminal-law theorem. For a fixed start, choose a nominal parameter and its actual reference path P0=s_0,...,s_L including its final stop. For each query-line cell, in addition to its exact terminal, move count and first divergence source, compute:
- the first vertex visited by the new path **after** its divergent step which also belongs to P0, if any (its reference index and actual move index);
- the number of vertices shared by the new path and P0.

Both are obtained for the entire query line in O((n+m) log^2(2+n+m)) exact arithmetic and integer operations, the same bound as the earlier step/terminal law. Here "revisit" means the first shared label after divergence, not necessarily permanent suffix coalescence or equal frame index in both walks. Later re-divergence is allowed. The method also provides first hit of an arbitrary fixed marked vertex set and exact sum of fixed per-vertex weights along all query-line paths.

## 1. First divergence and current next step

The earlier inclusive affine-envelope construction provides O(n+m) time cells and source transition activity intervals including singleton tie events. At any leaf a range-minimum key over nominal reference vertices whose current transitions differ from nominal gives the first differing source index k; if the minimum is absent the path is exactly nominal. Store with each key its current transition u, not just the index. For the active minimum key this is precisely the actual next site u chosen at s_k. If u=s_k the new path stops there, and has no subsequent revisit. Prefix vertices s_0,...,s_k are the same actual steps up to divergence, by induction on transitions.

## 2. Static-mark stopping forest

Mark all vertices in the nominal list. In parallel with the actual current transition forest, construct a *modified* forest at each time cell: replace the outgoing transition of every marked vertex by a self-stop, and leave every unmarked transition unchanged. This is still a strict-descent forest after deleting self-loops; any original path followed from an unmarked point will stop at the very first marked vertex it encounters (or at its original terminal if none). Thus one more instance of the earlier rollback weighted disjoint-set time-segment-tree algorithm suffices. For each marked site its modified self-stop is active across the entire time domain; for any other site simply duplicate its original activity intervals into the second forest. The total number of interval placements is still O((n+m)log(n+m)). Roots and depth potentials are maintained as before. This is just a computational stopping device: it does not change the actual navigation policy or claim that these paths physically stop there.

When the first divergence at s_k actually moves to u!=s_k, query the modified forest from u. If its root r is unmarked, there is no later common vertex of the paths. If r is marked, it is exactly the first revisited reference label; report its reference index j and actual move index k+1+depth_modified(u)-depth_modified(r). Strict descent of the actual path proves j>k: returning to any of its already visited prefix vertices s_0,...,s_k would repeat a vertex and contradict strict distance decrease. If the diverging step itself reaches a later reference vertex, that modified root is u immediately and the additional depth is zero. If the two paths never diverge, this post-divergence result is recorded as absent rather than claiming an artificial revisit.

Later the actual trajectory may depart from the reference again; this computation is deliberately the first shared label after divergence, which is the natural earliest-revisit quantity, and not a claim of permanent common suffix.

## 3. Overlap count by vector potentials

Fix an indicator chi(s) of membership in the nominal list. In the original actual transition forest keep a second potential coordinate alongside depth. Every nonself edge s->u imposes
```
phi(s)-phi(u)=1,
psi(s)-psi(u)=chi(s).
```
The rollback union-by-size algorithm applies componentwise to these additive potential differences, with the same root markers. A query from s returning terminal r has overlap count
```
psi(s)-psi(r)+chi(r).
```
This telescopes along the path and counts every visited marked vertex exactly once, since strict descent does not repeat labels; the extra root term includes the terminal. The same argument works for arbitrary fixed real/rational per-vertex weights in place of chi, giving total path vertex weight. The modified stopping forest works equally well for any fixed target marked set, independently of being a reference path. Only a constant extra potential dimension and one extra dynamic forest are needed here. All complexity estimates of the earlier algorithm survive by a constant factor; one can query terminal/steps/overlap from any batch of starts for the same fixed marked set, and first revisit after divergence for the given reference start.

This method avoids implementing a fully dynamic rooted-tree path-mark data structure, since all the marked vertices are fixed across time cells and the actual path's first hit can be realized by modifying the transition relation itself. It does not handle a different arbitrary marked set per query without additional work.

## Exact independent controls

The replay extends the earlier exact affine envelope and time-segment-tree implementation with the second stopping forest, vector potentials and activity keys carrying the actual divergent next edge. The new outputs are independently checked by fully walking every actual path, directly counting its shared reference labels, and scanning the suffix after its true divergent source for the first matching reference point. Nominal comparison and all transition cells are also independently verified against the full local affine-pair crossing arrangement, as in the first package.

There are 67 banks: all 59 prior stocks, an explicit three-route reconvergence instance, an explicit no-reunion instance, and six layered reconvergence banks (2 to 7 branch stages) with extra intermediate detours on one branch. In each layered bank the replay verifies actual reunion can occur at a strictly greater actual move index than its reference index; later re-divergence is permitted. Aggregate: 453 exact event values, 973 cells, 1,401 activity intervals, 5,272 segment-tree placements, 3,393 union and 1,378 marker operations across both forests, 11,230 independent true terminal/steps/overlap checks, 973 first-divergence checks, and 692 first-revisit/no-revisit checks on diverging cells (99 first revisits, 593 none). All 22,194 separate affine-arrangement transition comparisons agree. As before the replay stores small full transition tables only for the independent walking verifier; the intended algorithm uses interval actions and rollback state without the O(nK) table.

Files: A1-line-query-first-revisit-overlap-replay.js and `-data-1.json` through `-data-5.json` (five consecutive arrays of 24,24,14,4,1 banks, concatenate under "banks" for parsed Node comparison). Dependency: A1-line-query-step-terminal-law.md.
