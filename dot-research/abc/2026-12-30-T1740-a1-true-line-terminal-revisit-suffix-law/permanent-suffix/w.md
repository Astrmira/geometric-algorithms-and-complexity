# A1. Permanent common suffix along a true-query line without dynamic trees

## Theorem

Under the same strict deterministic best-neighbor policy, finite stock/graph and continuous Euclidean query line as A1-line-query-step-terminal-law and A1-line-query-first-revisit-overlap, fix a start and its full nominal reference path P0. In the same O((n+m) log^2(2+n+m)) work, one can compute, for every query cell, not only the actual terminal/step count, first divergence, first subsequent shared label and overlap count, but also the **first permanent coalescence** with the reference suffix, if any. Return its label, nominal and actual move indices, and common suffix length. This differs from merely revisiting a reference vertex, since the new path can revisit and later diverge again.

Here permanent common suffix means the longest common suffix of the two finite vertex sequences including their final stops; if the paths are identical it is the full path, and if their final labels differ it is empty. No requirement that the two paths take their shared suffix at the same absolute step index is imposed.

## 1. The new interval observation

For a fixed source s and one fixed candidate transition u (including self-stop), its active query parameters form a single interval, possibly empty or a singleton, with open/closed endpoints or unbounded. Indeed along the query line all candidate squared-distance scores have the same quadratic term, so compare their affine parts. The set where u wins against each competitor is a half-line, the whole line or empty, using **strict** inequality against a better-priority competitor and weak inequality against a worse-priority one. Their intersection is an interval. This automatically handles identical affine lines, priority at a singleton crossing, and self-first strict descent. Thus even though a source may have many changes along the line, each individual next label has a contiguous active set.

Write the nominal reference path as s_0,...,s_L, where f_0(s_L)=s_L. For each index i let I_i be the interval where the current transition of s_i equals its nominal transition (self-stop for i=L). All I_i contain the nominal parameter t_0. Set
```
S_i = intersection_{j=i}^L I_j .
```
These suffix-agreement sets are also single nonempty intervals, nested S_i subset S_{i+1}, containing t_0. They are obtained by a right-to-left intersection scan over the reference path, using the selected-winner activity intervals from the earlier envelope computation. A site's label s_i is therefore a stable-suffix entrance at exactly the parameter interval S_i: from it onward the current path follows the reference path all the way to the same terminal, with precisely the same label sequence.

This use of interval convexity is specific to query on one line and affine local scores. It is why we do not need a general dynamic tree ancestor query or a separate solution for all possible suffix thresholds.

## 2. One more stopped forest

Build a third offline transition forest alongside the original actual forest and the fixed-mark first-revisit forest of the earlier packages. For each reference vertex s_i, replace its outgoing transition by a self-stop **only on S_i**. Outside S_i retain its actual transition. Nonreference vertices are unchanged. The modified graph is still a rooted forest, as it only deletes some actual strict-descending arcs. Its interpretation for a given query cell is that the actual path stops as soon as it reaches any stable reference-suffix entrance.

There is only one additional marker interval S_i per reference source. Split every actual source activity interval by removal of S_i (at most two pieces) and add the single self-stop interval S_i. Hence the third forest still uses O(n+m) source activity intervals, all translated to the previous global line-cell indices including singleton event cells. The same time segment tree supports the third rollback potential/marker disjoint-set algorithm with constant-factor additional work. Ordinary terminal roots are also possible in this modified forest, so after querying it from the actual start, inspect whether its root is a reference site s_i with the current cell in S_i. If so, it is exactly the first visited stable suffix entrance. Otherwise no such entrance is reached.

For a marked root s_i, the modified forest's depth difference gives the actual number of moves before entering that suffix; report reference index i and common suffix length L-i+1. Correctness follows by construction: once the actual path hits a stable entrance, all its subsequent transitions (including the final stop) equal the reference suffix. Conversely if the actual and nominal paths have an identical suffix beginning at label s_i, each nominal transition from i through L agrees, so the cell belongs to S_i. The modified path stops at the earliest such vertex and therefore returns exactly the longest common suffix of the two finite label sequences. If a previous reference label was revisited but some later reference transition differs, that earlier label is not in the stable entrance set and is skipped, as required.

The earlier first-revisit and overlap outputs remain unchanged; the three forests can be maintained in parallel. Complexity is still O((n+m)log^2(2+n+m)) arithmetic/comparison and integer operations for the full line law, since suffix intersections are a linear additional scan and each new time action uses the same O(log n) rollback union/find. Space remains O((n+m)log(2+n+m)+n) beyond outputs. Additional queries on predetermined starts and cells are logarithmic for fixed reference suffix/mark sets. This does not claim the same cost for arbitrary changing reference paths or nonlinear query curves.

## 3. Exact independent replay

This replay extends the previously checked inclusive envelopes, first-divergence actions, actual/root potential forest and fixed-mark first-revisit forest by:
- asserting the nominal chosen transition of every reference vertex has exactly one activity range containing t_0;
- intersecting suffix-agreement intervals exactly in cell index order;
- placing the third modified-forest actions and computing its marked root and move count.
For independent verification it walks each actual path and compares the returned coalescence to a direct reverse comparison of the full nominal and actual label lists, which gives the longest common suffix without the forest or interval reasoning.

Across the same 67 finite stocks: 453 line events, 973 cells, 1,401 actual activity intervals, 8,297 total time-tree placements for the three forests and divergence keys, 5,474 merges and 2,322 root-marker operations. There are 11,230 brute terminal/steps/overlap confirmations, 973 first-divergence checks, 692 diverged-cell first-revisit checks (99 revisit, 593 none), and 973 longest-common-suffix checks, with 330 nonempty suffixes. In 86 cells the first revisit occurs before the returned permanent coalescence (or there is no permanent coalescence), explicitly verifying the distinction. The six layered reconvergence instances include extra detours with different actual/reference step indices and subsequent re-divergence. All 22,194 separate exact local affine-arrangement transition comparisons also agree. As earlier, full transition tables and path walks are stored only for the independent small-stock verifier, not needed by the theoretical algorithm.

Files: A1-line-query-permanent-suffix-coalescence-replay.js and `-data-1.json` through `-data-6.json` (consecutive bank arrays of 18,18,18,9,3,1; concatenate under "banks" for parsed Node comparison). Dependencies: A1-line-query-step-terminal-law.md and A1-line-query-first-revisit-overlap.md.
