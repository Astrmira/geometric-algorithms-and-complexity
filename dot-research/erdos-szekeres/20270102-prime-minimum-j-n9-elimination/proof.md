# Complete n=9 elimination of the minimal-J counterexample branch, with independent optimized replay

This extends the previous exact n≤8 minimal-counter elimination. Existing structural necessities are unchanged. In a minimum-stock counterexample to J>=n, one has J=n−1, every singleton deletion preserves all three ordinary heights, no role is all-loop, each F height at least four, all three F inversion graphs connected, presence of a rainbow, no common-interval two-color join, and sigma=J−sum(g_r)+2>=2 by the separately proved sigma<=1 exclusion. Thus sum(g_r)<=n−1. The first-coordinate order can be normalized and cyclically rotated so g0 is the smallest ordinary height. In n=9, each ordinary height at least two, so the c prefilter g0∈[2,floor((n−1)/3)] fixes g0=2. All these are previously established necessary conditions; no geometrical realization of every abstract order is assumed.

## 1. Enumeration and exact early growth prune

The enumerator visits every c permutation in normalized a-order. Apply the same necessary c prefilter as in the earlier n7/n8 package: g0 in the indicated range, F0 height at least4 and connected inversion graph. For each c word, enumerate d ranks in ascending order as linear extensions of the predecessor relation that j must precede i whenever i<j and c_i<c_j. That is exactly the no-unanimous-pair constraint; every true zero-sum stock appears in this abstract order supermodel.

At any partially filled d-order prefix, the ordinary1 and ordinary2 heights already present are respectively the LIS length of its c values and the LIS length of its a-label values (a is identity). Let these be g1partial,g2partial. Future d ranks append to this sequence, and the existing increasing subsequences cannot disappear. Therefore the branch is impossible if
  g0 + g1partial + g2partial > n−1.
This is the only growth prune. It uses a monotone lower bound, never an estimated final rank. On reaching a complete prefix, test g0 minimal, the height lower/sum constraints, all F widths>=4, connectedness, deletion-height robustness, all nonloop, actual rainbow, and the previously proved no-two-color-cut filter. Then compute J literally from all three exact critical banks and the weak double endpoint witnesses. These are exactly the n7/n8 structural filters; refer to that packet for each theorem and the two-color interval-merging test.

## 2. Independent efficient robust-height check

The replay reconstructs an efficient compiler independently of the long-running original n9 computation. It maintains the increasing and decreasing ending-DP ranks incrementally in the growing d-order. For each root in each increasing sequence, store besides its ending rank the intersection bitmask of the vertex sets of all maximal-length increasing chains ending there. At a unique better predecessor replace the mask by its mask union current root; on tied maximal predecessor lengths intersect those masks. This identity is exact because all longest chains ending at a vertex arise by appending that vertex to a longest chain at some predecessor attaining the optimal predecessor height. Intersecting the endpoint masks over every endpoint of maximum global length therefore gives the roots common to **all** maximum ordinary chains. Deleting a root reduces the original height iff that root lies in every maximum chain. Consequently height robustness under every singleton deletion is equivalent to the common mask being zero. The role0 mask is computed once per c permutation; the other two are incrementally maintained in the d-prefix recursion. This replaces a repeated deletion loop without weakening its condition. F1/F2 widths are the longest decreasing subsequences in c/a respectively along ascending d; the inversion connectedness test is a direct-sum prefix-max check on the same sequences.

The independent bank compiler uses Fenwick updates on a fixed input suffix while scanning output thresholds in ascending order, computing every exact longest-chain rank. Its positive mixed differences must be 0 or 1. All later comparisons, including J, are exact integers.

## 3. Lower-order cross-check and n9 exact result

Run the replay at n7 and n8 without growth pruning. The complete pipeline counts match every recorded count in the older unpruned compiler. In particular n7 states231324→gFilter1228→Fwidth1228→connected1164→heightRobust1164→allNonloop0. n8 states4096876→gFilter231490→Fwidth130178→connected118588→heightRobust54900→allNonloop96→rainbow96→bicoloredCutPass96→Jbelow0. When n8 growth pruning is enabled, only the initial complete-state count changes (to231880); all gFilter-and-later counts again match. This independently tests the mask recurrences and pruning against the earlier deletion-by-deletion exhaustive enumeration.

The n9 original long-running computation returned:
  cPerm=362880, cEligible=4853, branches=152060658, pruneGrowth=48319198,
  states=17537240, gFilter=17533716, Fwidth=14042340, connected=12900298,
  heightRobust=3412340, allNonloop=238098, rainbow=237592,
  bicoloredCutPass=236882, Jbelow=0.
Its branch instrumentation counted both visited and growth-pruned recursion candidates. The independently optimized compiler counts only recursive entries as branches (103741460), with pruneGrowth=48319198 separately; their sum is exactly the original branch count. **Every other n9 counter matches exactly.**

Thus no n9 abstract necessary order state, and in particular no actual score-plane stock, survives as a minimal J counterexample. In combination with the prior n<=8 elimination and independent sigma<=1 exclusion, any minimum counterexample to the full J>=n conjecture has n>=10. This is finite elimination of the complete necessary residual branch, not a solution of the unrestricted conjecture.

The archived executable regenerates n7, n8 unpruned, n8 pruned, and n9 pruned; no external library, SAT/LP solver or random sampling. The original n9 result is separately retained for the independent comparison. Runtime is environment-dependent.
