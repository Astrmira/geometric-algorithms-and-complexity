# Exact fixed-parameter acquisition of a common vanishing cube for supplied symmetric trilinear tensors

**Date:** 2026-12-29. Finite fields GF2/GF3, supplied FULL coefficient tensors. No raw data, no unknown diagonal/repeated-group completion acquisition or universal small codimension.

The previous symmetric slice phase reduction requires a common kernel W such that all supplied symmetric trilinear forms vanish on W^3. The present exact search acquires such a W, with a rank cap k, once the full tensors themselves are provided and verified against the distinct-group actual coefficient bank. It is distinct from acquisition of an arbitrary low-rank completion.

## 1. The exact branch

At any node let V be the remaining common affine-linear direction space (here homogeneous constraints suffice), and let a bank of symmetric trilinear forms be explicitly restricted to V in all three arguments. Let the remaining codimension cap be k. If all tensors are zero, return the current V; if nonzero and k=0 reject this node. Otherwise pick any nonzero T. Define D:V→Bil(V×V), v↦B_v=T(v,−,−), a linear map.

Let W_* be a hypothetical successful subspace within the current V, H_*=ann(W_*), dim H_*<=k.

**Small derivative support.** If rank D<=k, put S=(ker D)^perp ⊂V*. This nonzero space has dimension <=k. By symmetry T factors in all three slots through the quotient V/ker D. If S∩H_*=0 then W_* maps surjectively to V/ker D, as its projection's annihilator is exactly that intersection. The nonzero quotient form T would remain nonzero on W_*^3, contradiction. Thus some projective line in S belongs to H_*; enumerate all such lines.

**Large derivative support.** If rank D>k, construct a (k+1)-dimensional subspace U on which D is injective by Gaussian column selection. Since W_* has codimension at most k, U∩W_* contains a nonzero vector. Enumerate all projective lines v of U. For each compute nonzero symmetric bilinear B_v. When v belongs to W_*, B_v vanishes on W_*×W_*. This implies rank(B_v)<=2k: in an adapted basis its W_* block is zero, and the remaining block rows/columns total at most twice the codimension. Skip larger rank candidates. Its image in V* is nonzero. If that image were disjoint from H_*, W_* would surject onto V/rad(B_v); B_v's quotient bilinear form would then vanish identically, impossible. So enumerate all nonzero projective lines h of im B_v.

In either case branch on h: replace V by ker h, restrict every tensor explicitly to that common subspace, and decrement k by one. If h is on the hypothetical successful path it belongs to H_*, so W_* survives, with codimension one less in the new space. At least one such branch exists in either case. Nothing in this proof assumes odd characteristic, full rank of a bilinear form, or an alternating form. Output a common kernel only by checking all remaining tensors vanish exactly. If no branch succeeds, no such W exists for this **supplied full tensor bank** and cap.

## 2. Complexity and application

At each node the small support branch has at most p^k projective candidates. The large branch has at most p^{k+1} lines v, each supplying at most p^{2k} lines h. Thus at depth k the total node count is p^{O(k²)}. All needed operations are finite-field Gaussian elimination and explicit tensor restriction, polynomial in tensor input size. Lift each selected linear functional back to the original space by any linear extension; retain prior constraints; final exact verification of ranks and W^3 zero for all bank tensors ensures correctness.

For verified supplied symmetric completions of actual cubic phase banks, run this search in each field (or on the same field's entire bank) to acquire the common kernel promised by the preceding linear-k lifted sum profile reduction. Then its conditional weighted quadratic phase backend applies. A cap k=O(log N) yields target quasipolynomial acquisition. This does not find a completion of repeated-group tensor coefficients, prove that every bank admits low k, find a favorable basin, or imply an NP containment.

## 3. Independent complete small controls

Generated 360 two-form banks over GF2/GF3, n=2,3,4 and codimension caps 0,1,2 (within dimension), including 144 with known constructed low-codimension kernels. Independently enumerated canonical subspaces of each dimension up to cap and evaluated the restrictions. The branching algorithm visited 4,215 states: 88 small-support nodes and 912 large-support nodes, enumerating 4,897 distinct node-level candidate lines. Across 4,255 brute subspace checks, all 205 YES and 155 NO classifications agreed. Every returned common kernel was lifted to the original coordinate space and rechecked against every original tensor. These are explicit synthetic algebraic controls, not raw instances or a generic completion theorem.
