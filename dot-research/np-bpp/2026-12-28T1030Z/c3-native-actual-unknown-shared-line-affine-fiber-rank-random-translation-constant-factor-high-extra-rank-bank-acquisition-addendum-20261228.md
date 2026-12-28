# Unknown shared-line overlap bank: affine matrix translation gives constant-factor high-rank acquisition without small extra-rank witness

2026-12-28, C3. Short companion to unknown-Z affine guard-image arrangement (13,911B). Removes its small extra-rank witness requirement for constant-factor randomized approximation of the BEST overlap-only bank. Still requires complete output-sensitive arrangement enumeration or appropriate measured cap; not a generic polynomial success claim. For simply finding a large ordinary derivative-direct-sum bank from existence of a favorable full-rank≤2 shared bank, the stronger deterministic anchor cancellation theorem now bypasses arrangement/Z entirely; this addendum concerns actually recovering a good SHARED LINE and retaining overlap directions.

## 1. Actual overlap rank on each affine intersection

Use the exact actual native rank-two guard-cell pair images S_l⊂Q^*×Q^* from earlier theorem
repo-ready/c3-native-actual-unknown-shared-dual-Z-affine-guard-image-intersection-arrangement-isolated-basis-acquisition-rank2-common-line-fiber-span-extra-minor-witness-proof-20261228.md.
Projection J_l of S_l to first dual coordinate z is affine. Its exact fiber of second coordinates is w_l(z)+L_l for fixed linear L_l and affine-linear section w_l on J_l, all points attained by actual primal directions in that cell. For z≠0 all w outside <z> represent actual rank-two derivative directions containing shared line <z> and private quotient rank one. Independent quotient lines select independent primal directions automatically by actual derivative-direct-sum lemma on P=ann<z>.

Enumerate distinct nonempty affine intersections I of the J_l, including ambient, by actual Gaussian intersection/dedup. For each intersection let A_I={l:I⊆J_l}. Compute the affine matrix B_I(z) with columns z itself, bases of all L_l for l∈A_I, and w_l(z) for these l. Then for each z∈I nonzero the bank rank from these active-on-all-I cells is exactly
       beta_I(z)=rank B_I(z)−1.
This follows by taking actual fiber generator lists w_l(z) and w_l(z)+each chosen basis element of L_l; their spans equal the affine fiber spans. Gaussian choose independent nonzero quotient lines modulo <z> and solve (z,w) back to actual cell parameters v. Extra cells active at a particular z only increase the true beta(z) among ALL rank2 overlap directions; we may recompute using entire active set. There is no need to guess directions or solve nonlinear rank equality.

Split each I by every homogeneous coordinate functional ell on a fixed basis of Q^*: take every NONEMPTY affine slice F=I∩{ell(z)=1}. At most dim Q slices per I and every nonzero z∈I belongs to some slice. Thus z never zero in a slice. We can keep B_I on F; entries remain affine in independent binary slice parameters. If the optimum nonzero shared line z_* has all-active-cell intersection I_*=intersection of all J_l containing z_*, it occurs in the measured arrangement. A_(I_*) equals the full active set at z_*, so beta_(I_*)(z_*)=beta(z_*), and some enumerated F contains it.

## 2. Affine rank approximation by a fixed origin and paired uniform points

Let B(z) be ANY affine matrix over GF2 on a nonempty affine binary space F, and fix any computable z_0∈F. Suppose a point z_*∈F has rank R=rank B(z_*). If rank B(z_0)≥R/3, the origin already succeeds. Otherwise put delta=z_*+z_0 in the homogeneous tangent of F. For every a∈F, a+delta∈F; by affine linearity in characteristic two,
       B(a)+B(a+delta)=B(z_*)+B(z_0).
Rank subadditivity also gives
       rank(B(z_*)+B(z_0)) ≥ R−rank B(z_0) > 2R/3.
Consequently in each pair a,a+delta at least one matrix has rank≥R/3 (indeed >R/3 in the strict situation). Since uniform a is invariant under translation by delta, at least half uniform choices attain rank≥R/3. If delta=0, the origin was already sufficient. No need to know z_*,delta,R or a symbolic rank over an extension field.

Test z_0 plus s independent uniform points of F using independent fair bits on any exact affine slice basis, compute actual ranks, retain best. With failure probability at most 2^(−s) it reaches rank≥R/3 for ANY fixed comparator z_*. This proves a 1/3 approximation of maximum affine matrix rank on that slice, even over GF2 without any low-rank-minor bound. If R=0 trivial; rank is integer, real inequality valid.

Apply across all measured slices from §1, recover actual bank from every useful candidate and keep largest. Let beta_* = max_(z≠0) beta(z), with zero if no overlap directions exist. If beta_*>0, corresponding z_* and I_*,F_* satisfy comparator R=beta_*+1. With probability at least 1−2^(−s) the algorithm produces a genuine shared line z and overlap-only bank size
       beta(z) ≥ (beta_*−2)/3.
The guarantee concerns ONE maximizer and its fixed slice, so no union factor needed. If instead simultaneous guarantees on all slices desired, choose s≥log_2(#slices/eta); ordinary union bound. Always verify actual derivative spaces, projected independence, and actual primal independent backfill. No false target YES from a random rank estimate. Failure means no certified favorable bank found, never exact target NO.

Cost: O(|J| C_int poly(N)) arrangement enumeration as previous proof, with measured number C_int of distinct nonempty intersections; at most C_int dim Q slices, Gaussian rank/fiber recovery polynomial each, s=O(log(1/eta)) draws per slice. No extra-rank t bound. C_int can be exponential; if capped prior to complete arrangement, guarantee applies only to comparators whose I_* (or another slice preserving all their active rank contributions) was visited. This is not arbitrary private-only rank≤1 with unbounded full derivative rank. The affine pair-image family is complete for full original rank2.

## 3. Relation to general small-shared-rank favorable bank

A hypothetical independent bank of h actual FULL rank≤2 directions with quotient-direct modulo unknown Z of rank≤r has e zero-private members, f nonzero members with U_i∩Z=0, o overlappers. As proved in new anchor-cancellation theorem, e≤dim W_0+2r. Unoverlapped f already form full direct sum and can append W_0, so ordinary exact rank2 bank optimum B_2≥dim W_0+f. Each overlapped U_i has exactly one shared nonzero z_i. Classify by at most 2^r−1 labels z_i. For any one class, private nonzero lines independent modulo whole Z are independent modulo <z_i>; hence o≤(2^r−1)beta_* under same overlap criterion. Thus
       h≤B_2+2r+(2^r−1)beta_*.
Run ordinary exact rank2 solver as one candidate and randomized actual shared-line method as another, retaining largest certified bank of either kind. On its good event beta_*≤3beta_found+2. The size of the better candidate is at least
       [h−2r−2(2^r−1)]/[1+3(2^r−1)].
When r=0 original bank already direct (use ordinary). Constant r and favorable h=Omega(d) give constant fraction bank, conditional measured arrangement. When r grows this bound can be weak, explicitly no generic shrink. Unlike ordinary output, the shared rank-one output retains actual overlapped directions and admits supplied-Z private/shared sparse correction (at most two free corrections for quadratic Q). No assumption those output maps are affine.

For merely obtaining a large ORDINARY direct-sum bank, new deterministic actual anchor-guard pair and short binary cancellation gives much stronger transfer (including r=O(log d)) without arrangement or random samples, previously frozen separately 15,986B. Thus no claim random arrangement method is now the best general acquisition strategy; it remains useful when the desired objective specifically involves shared overlap rank, or retaining low-rank overlap items. No generic favorable bank, no raw or NP inclusion.
