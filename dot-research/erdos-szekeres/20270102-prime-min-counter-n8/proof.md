# Finite exclusion of the n≤8 minimum-J-counter branch with σ≥2

## Logical scope

Assume a smallest-stock counterexample to the double-witness unit inequality J≥n. Earlier verified reductions imply:
- J=n−1, by minimality and rank/witness monotonicity on deleting a singleton.
- Every singleton deletion preserves all three global ordinary chain heights g_r (otherwise a longest-chain J pair rectangle supplies a positive loss, contradicting J=n−1 and minimality).
- No role is all-loop (the previously proved all-loop theorem).
- The F-order height (ordinary width) of each role is at least four, by the earlier complete F-height≤3 integer J-cover theorem.
- All three F comparability/inversion graphs are connected, since a disconnected graph gives a monochromatic complete ordinary join into smaller stocks, and genuine J superadditivity holds there.
- The stock contains an ordinary rainbow triangle, by the rainbow-free J closure.
- There is no nontrivial common-interval two-color complete join, by the genuine J weighted join theorem in its absent ordinary-role rotation.
- The separate C67 result proves the σ≤1 minimum-counter branch impossible, where σ=J−Σg_r+2. Thus for the remaining σ≥2 branch, Σg_r≤n−1.

All these are necessary conditions on a minimal counterexample, not hypotheses assumed for unrestricted J. In particular each g_r≥2 (if height one, its sole arc is a loop, because a bank of height one covers every singleton root rectangle and is the extreme loop). For n≤6, the bound Σg_r≤n−1 is impossible.

## Complete finite compiler

We enumerate the necessary abstract three-coordinate rank supersets. By cyclic rotation choose g_0=min_r g_r. Normalize the a order to labels 0,…,n−1. Enumerate every c permutation. Its ordinary role-0 height must be at least two and at most floor((n−1)/3), its F width≥4, and inversion graph connected. Rejecting others is justified by the conditions above. For each surviving c permutation, require c_i<c_j and i<j to force d_i>d_j (otherwise all coordinates would strictly increase despite zero sum). Enumerate all d permutations meeting these constraints by placing roots in ascending d order as linear extensions of the resulting predecessor relation: each j in such pair is a predecessor of i. Every actual zero-sum order state with the normalization appears. Some extra abstract states need not be geometrically realizable; eliminating them strengthens exclusion.

For each state compute the three ordinary/F heights by exact increasing/decreasing subsequence DP, require g0 minimal and Σg≤n−1, all F heights≥4, inversion graphs connected, and all deletion-global-heights robust. An inversion graph is disconnected iff there is a nontrivial direct-sum split: after sorting by its input, an initial prefix whose output values are all below the remainder has no inversion edges across it; conversely connected components must be contiguous and cross ordinary increasing (proved separately for the mono-join reduction). This gives the exact connectivity filter. Compute true rank banks by mixed differences of all exact rectangular ranks (all must be 0 or 1). Discard all-loop roles and rainbow-free states.

An additional optional filter for the proven two-color-join obstruction: in each cyclic F-order, every feasible F-separated block cut must occur at a prefix with all earlier second coordinate values above all later (skew decomposition cut); take the finest such partition. If two block third-coordinate ranges overlap, they cannot be in separate common-coordinate blocks. Merge those two blocks and all intervening blocks, repeat until no overlaps. Every forced merge is necessary for any common-interval partition coarsening the finest F partition. If still at least two blocks remain, this is an explicit valid two-color join: all first coordinates increase, all second coordinates decrease and third intervals disjoint. Thus those states may be excluded. In the n≤8 final bank this filter eliminates no extra states, so the numerical exclusion does not rely on it.

Finally directly count the full J on the remaining finite orders. For each triple of true arc labels require coordinate interval overlap and separate actual label witnesses weakly above lower and weakly below upper. The computation is purely rank/order based and exact, including equality with endpoint labels.

## Results and reproducibility

n=7:
- 5,040 c permutations, 422 survive the c prefilter;
- 231,324 complete pair-consistent (c,d) orders;
- 1,228 satisfy the remaining height-sum/minimum and width constraints;
- 1,164 with all F graphs connected, all 1,164 deletion-height robust;
- zero satisfy all three nonloop roles.

n=8:
- 40,320 c permutations, 1,422 survive c prefilter;
- 4,096,876 complete pair-consistent orders;
- 231,490 satisfy remaining height/minimum constraints, 130,178 all F widths≥4;
- 118,588 all F connected, 54,900 deletion-height robust;
- 96 all nonloop, all 96 contain rainbow triangles and pass the optional no-two-color-cut filter;
- zero have J<8.

Thus, conditional only on the previously proved structural necessities, the σ≥2 minimum-counter branch with n≤8 is completely impossible. Together with the independent σ≤1 exclusion this gives n≥9 for any minimum J-count counterexample. This is not general J closure or a claim enumerating all n≤8 orders without prior restrictions; it is a complete necessary-supermodel elimination of the precisely specified remaining branch.

Run 'node native.js' to regenerate both exact n=7 and n=8 finite states with no external library, LP or SAT solver. Native.json records the exact pipeline counts. The previous σ=1 n≤7 packet is separate and not counted as a novel state in this enumeration.
