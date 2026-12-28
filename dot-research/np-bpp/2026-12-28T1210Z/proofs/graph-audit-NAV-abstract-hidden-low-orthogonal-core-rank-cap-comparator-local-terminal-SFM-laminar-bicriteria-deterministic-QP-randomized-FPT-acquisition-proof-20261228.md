# Hidden core-and-rank-cap comparator: acquiring an explicit laminar bicriteria decomposition by local terminal cuts

2026-12-28, Graph/NAV. Pure rational finite-dimensional linear algebra with standard exact submodular minimization, following intrinsic minimum core and laminar acquisition. The favorable comparator is NOT supplied and can use any real orthogonal subspaces; existence alone gives the algorithmic conditional bound. No universal comparator or generic solver.

## 1. Hidden comparator and its hereditary local consequence

Let K subset R^n be a rational subspace of dimension d. Suppose there EXISTS an orthogonal direct sum

  K = U direct-sum V_1 direct-sum ... direct-sum V_b

with dim U<=k, each dim V_i<=r, and each V_i supported on one cell P_i of an unknown coordinate partition. Parameters k,r are nonnegative integers. We need not know U, the P_i, or the V_i; they may even be irrational. The goal is a rational orthogonal core and actual explicit coordinate partition with controlled (possibly larger) core rank and residual block rank.

For any coordinate subset B, compute K_B=K intersection E_B, of dimension a. Let P_U be the unknown orthogonal core projection. Its kernel restricted to K_B is exactly

  ker(P_U|K_B)=direct-sum_i (V_i intersection E_B).

Proof: U projection zero means vector lies in direct-sum V_i. Since V_i supports are disjoint, the original vector vanishes outside B iff each private component vanishes outside B. This argument requires the actual support hypothesis, not just abstract orthogonality. Thus the local direct sum of private pieces has codimension at most k inside K_B.

Partition B along any union of hidden P_i cells: S=B intersection union_{i in I}P_i. All those private pieces lie in one side or the other. Their sum lies inside (K intersection E_S) direct-sum (K intersection E_{B minus S}), so the local intrinsic two-way minimum core is at most k. Using local coordinate normals of the exact orthogonal projector onto K_B, define rank r_B(X) of those indexed by X subset B. As in the previous theorem,

  a(S)=dim(K intersection E_S)=a-r_B(B minus S),
  a(B minus S)=a-r_B(S),
  lambda_B(S)=r_B(S)+r_B(B minus S)-a
             =a-a(S)-a(B minus S)<=k

for each hidden-cell union cut. These identities also hold without the inequality for arbitrary cuts of B.

A second consequence: coordinates in any single P_i intersection B have a local normal span of rank <=k+r. Indeed the restriction of their coordinate evaluation on K_B depends only on the U and V_i components of a vector of K, which belong to spaces of respective dimensions <=k and <=r. Therefore any actual independent anchor basis of a normals of K_B contains at most k+r anchor IDs from the same hidden cell. This is a rank bound, not a multiplicity bound on all coordinates.

## 2. Deterministic local acquisition

Supply a positive integer ell (desired lower rank of leaves after splitting), and put q=k+ell>=1. Set stopping threshold

  R_det = 2q+(r+k) = r+3k+2ell.

At a nonempty coordinate block B, compute a=dim K_B. If a<=R_det, declare a leaf. Otherwise select actual independent coordinate normal anchor IDs of K_B forming a basis of a IDs.

The unknown hidden-cell anchor groups have sizes <=r+k. Because a>2q+(r+k), some union of these groups has between q and q+(r+k) anchors, and its complement has at least q. This follows by accumulating whole groups up to first reaching q; the final added group has size <=r+k. Thus there exist two disjoint q-element terminal subsets of the actual local basis separated by a hidden-cell union cut with lambda_B<=k.

Mechanically enumerate all ordered pairs of disjoint q-element subsets A,C of the local anchor basis (at most n^(2q) pairs). For each solve

  min {lambda_B(S): A subset S subset B minus C}

by exact submodular function minimization with rank oracle. The symmetric submodular function is the sum of matroid ranks on complementary sets minus a; fixing terminals preserves submodularity. The preceding existence proof guarantees one output with lambda_B<=k under the comparator. Select the first such verified cut (not necessarily a hidden-cell cut). If none exists, terminate with a proof that the declared comparator cannot exist, since its hereditary local consequences would force one. This is not a NO proof for any unrelated feasibility problem.

For any accepted cut,
  a(S)=r_B(S)-lambda_B(S)>=q-k=ell,
  a(B minus S)>=ell,
because each side contains an independent terminal subset of q local normals. Their sum is a-lambda_B(S)<=a. Both sides nonempty, dimension strictly drops (each <=a-ell), and the sum of private supported dimensions decreases exactly by lambda_B(S).

Recursively run the same procedure on the two accepted pieces, until they are leaves. The comparator's hereditary proof applied to EVERY arbitrary B, so even if an earlier chosen cut cuts through unknown comparator cells the argument remains valid. This is the key to mechanical acquisition without learning the hidden partition.

## 3. Exact output bound and runtime

If the root did not split, one block works with core zero and residual dimension d<=R_det. Otherwise every eventual leaf is a child of an accepted split and has local dimension at least ell. Their total supported dimensions sum directly inside K, so if m leaves then m<=floor(d/ell). All have local rank <=R_det. By telescoping, intrinsic core dimension is exactly the sum of local split losses. Binary tree has m-1 splits, giving

  k_out <= k (m-1) <= k max(0,floor(d/ell)-1).

The displayed upper bound also covers one-block root with core0, even if d<ell. The intrinsic core algorithm returns rational orthogonal projector and residual block spaces, with rank bound R_det, all mechanically verified. Runtime n^{O(k+ell)} times polynomial in rational input size, since >=two nonempty blocks replace each split, at most n−1 split nodes, and every rank/minimization operation is polynomial. In particular k+ell=O(log n) gives conditional deterministic quasipolynomial time. This is NOT an exact optimization of the original cap r or a uniform approximation ratio on arbitrary K.

Optionally the residual cap can be reduced to r by moving excess local directions into the core (exact formula in the mother theorem). This costs sum_leaf max(0,a(B)-r) <=m(R_det-r); it is a larger verified bound, not a claim that the initial comparator's original k is attained. Alternatively the previously frozen frontier DP can optimize the exact capped cost among all frontiers in the resulting hierarchy.

## 4. Randomized FPT acquisition at a larger cap

There is a simpler sampling improvement with a slightly larger stopping threshold

  R_rand = max(3(r+k),6q), q=k+ell.

At B of dimension a>R_rand, each hidden-cell anchor group size <=r+k<a/3. Accumulating whole groups until reaching a/3 gives a fixed union containing between a/3 and 2a/3 anchors; its complement also has >=a/3. The corresponding hidden cut has local lambda_B<=k.

Sample an ordered list of 2q DISTINCT actual local anchors uniformly without replacement, use first q as A, next q as C. Probability that the first q all lie in the fixed first side and the next q all in the fixed second side is at least (1/6)^(2q). Indeed a>6q, each relevant side initially has at least a/3 IDs, and at most q of its own IDs are removed in the relevant stage on the event, so conditional favorable fraction is at least (a/3-q)/a>1/6. This does not require knowing the union or counting hidden cells.

Run exact terminal SFM on the sampled pair. Accept only when the actual cut satisfies lambda_B<=k. The same child rank lower bound ell and exact split cost then hold. For each split node use independent trials T=ceil(6^(2q) log(n/epsilon)) for chosen 0<epsilon<1 (a harmless extra constant covers n=1 when no split). Conditional on any prior successful adaptive splits, the probability of missing a valid cut is at most exp(-T*6^(-2q))<=epsilon/n. Union bound over <=n−1 split nodes gives probability >=1-epsilon of completing the hierarchy under the hidden comparator.

A successful output always has actual core rank <=k max(0,floor(d/ell)-1) and local residual ranks <=R_rand, whether or not the comparator exists. Failure merely UNKNOWN (unless the deterministic complete enumeration was used). This is a verified one-sided construction, no claimed decision of comparator existence upon randomized failure. Runtime 2^{O(k+ell)} poly(n,input bits, log(1/epsilon)); exact arithmetic and random sampling finite. No unproved derandomization.

## 5. Strict pure linear algebra sanity controls

If k=0 and K already has independent support blocks of rank<=r, every comparator union cut has local lambda_B=0. The deterministic enumeration returns only zero-loss splits, so core stays zero, cap R_det=r+2ell. The random version similarly succeeds at cap max(3r,6ell) with stated probability. This includes high-dimensional rational coordinate subspaces and is not restricted to rank-one normal blocks.

For K={x in R^{2b}:sum x=0}, pair partition gives comparator local rank1, k=b-1. Then R_det and R_rand exceed d=2b-1, so result is the trivial one-block solution with core0 at a greatly enlarged rank cap. This matches the earlier strict obstruction at cap1; no paradox or near optimality on original cap. The construction is useful only when the bicriteria bounds are themselves favorable. In particular choosing larger ell lowers the core bound but increases stopping threshold and runtime, an explicit tradeoff. No generic way is claimed to make k,r or the resulting ranks polylogarithmic.
