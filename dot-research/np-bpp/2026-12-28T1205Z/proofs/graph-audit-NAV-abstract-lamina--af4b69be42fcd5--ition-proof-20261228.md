# Laminar partition frontier: exact intrinsic core-cap optimization, refinement regret and balanced terminal-cut acquisition

2026-12-28, Graph/NAV. Pure finite-dimensional rational linear algebra and standard submodular minimization. Follows the intrinsic orthogonal-core partition theorem and cut-intersection addendum. Distinct from other weighted hierarchy objectives: exact coordinate-support subspace dimensions, not arbitrary edge-cut costs. No universal favorable partition or near-optimality without the stated comparator.

## 1. Frontier DP on a verified coordinate partition hierarchy

Let K subset R^n be a rational subspace of dimension d. For a coordinate subset B put L(B)=K intersection E_B and a(B)=dim L(B), mechanically computed by rational Gaussian elimination. For disjoint B_i, direct sum L(B_i) subset L(union B_i), so a(union B_i)>=sum a(B_i).

Supply a rooted laminar tree whose root is [n], each internal node B has children forming a proper disjoint partition of B, and leaves form a partition of [n]. Delete any trivial one-child repetition. Node B is allowed to serve as a terminal block according to explicitly verified restrictions (e.g. coordinate cardinality cap/low projected local rank, mandatory labels, allowed menu bank). A frontier consists of chosen terminal nodes whose sets partition [n], with no ancestor-descendant pair. Every frontier is formed by recursively choosing the whole node or taking frontiers in all its children. A valid frontier need not cut at a common depth.

For a common integer residual rank cap rho>=0, the mother theorem gives exact optimal core cost, for each frontier F,

  c(F)=d - sum_{B in F} min(a(B),rho).

This remains correct when a terminal block has a(B)>rho, since extra local dimensions can be included in the core. To choose the optimal frontier in the supplied tree define f(B) as the maximum sum of benefits in its subtree:

  f(B)=max{ min(a(B),rho) if B allowed;
            sum_{C child of B} f(C) if B has children }.

Infeasible alternatives have value minus infinity; a leaf uses only its permitted terminal alternative. Induction gives exact maximization over all frontiers. Backtrack the winning choices and construct a rational minimum core and capped residual spaces via the mother theorem. Complexity polynomial in n and input bit length, since the proper hierarchy has at most 2n−1 nodes and each a(B) computed exactly. This optimizes no additional nonlinear cost.

For an exact number q of terminal blocks, keep f(B,q): terminal contributes q=1; split convolves the children over positive integer counts summing to q. At most n blocks, ordinary sequential convolution O(n^2) per child. Counts at-most/interval constraints use final max. An allowed coordinate size condition is checked at each node. If an additive integer budget has bounded total magnitude H, an extra index h<=H gives exact pseudo-polynomial convolution (polynomial when H polynomial in n/input size); do not claim polynomial in arbitrary binary-weight bound. Thus mechanically optimizing several measured resource thresholds is possible on a given hierarchy.

## 2. Intrinsic split loss and measured comparison with an arbitrary partition

For each internal split B into children C define local loss

  ell_B=a(B)-sum_C a(C)>=0.

Telescoping on any frontier F gives the uncapped core rank exactly

  k_0(F)=d-sum_{B in F}a(B)=sum_{internal split nodes above F}ell_B.

Capped cost adds sum_{B in F}max(0,a(B)-rho). Thus local geometric losses, not merely global cut connectivities, account exactly for the core needed by a hierarchy.

Now compare to ANY partition Pi of coordinates, not necessarily laminar. Suppose there exists an allowed frontier F refining Pi, i.e. every B in F lies in some cell P of Pi. Define local refinement loss
  L(P)=a(P)-sum_{B in F, B subset P}a(B)>=0.
For nonnegative integers u>=sum v_i and common cap rho,
  min(u,rho)-sum_i min(v_i,rho) <= u-sum_i v_i.
Proof: if any v_i>=rho the left is nonpositive; otherwise it equals min(u,rho)-sum v_i<=u-sum v_i. This includes rho=0.

Therefore c(F)<=c(Pi)+sum_{P in Pi}L(P). The exact DP returns cost at most this, if F obeys the budget/count/terminal conditions being optimized. If Pi is an optimal unrestricted comparator, and some feasible frontier refining it has total loss <=eta, DP is additive eta-optimal against that comparator. No claim that an optimal partition admits such a refinement, or that eta is small. The criterion is verifiable when the comparator and refinement are provided, and the actual hierarchy optimum does not need them as input. This inequality can be strict in the favorable direction because splitting may permit more local retained dimensions under cap.

## 3. Mechanical hierarchical acquisition by local anchor-balanced terminal SFM

The hierarchy need not always be supplied. Here is a deterministic polynomial procedure guaranteed to build some hierarchy with rank-capped leaves, and good quantitative cost under a measured local loss condition.

Fix integer rho>=1. At any current coordinate block B, compute local subspace K_B=L(B) of dimension a. If a<=rho, stop. Otherwise a>=2. Use actual coordinate normals relative to the orthogonal projector onto K_B (restricted to B). Select a independent such normals at actual coordinate IDs by Gaussian elimination. Partition these selected IDs into disjoint terminal groups A,C of cardinalities floor(a/2),ceil(a/2). These are both nonempty. Among bipartitions S,B minus S separating these terminal groups, minimize

  lambda_B(S)=r_B(S)+r_B(B minus S)-a,

where r_B denotes rank of the local coordinate normals of K_B. This is symmetric submodular on B, and fixing terminal inclusion permits exact polynomial value-oracle SFM. Both nonempty pieces result. The exact constant-rank proof from the two-block addendum, applied in K_B, gives

  a(S)=a-r_B(B minus S) <= floor(a/2),
  a(B minus S)=a-r_B(S) <= ceil(a/2),
  ell_B=lambda_B(S)=a-a(S)-a(B minus S).

Here a(S) computed globally from K agrees with its value computed in K_B, since S subset B and K intersection E_S already lies in K_B. The child dimensions both at most ceil(a/2), strictly less than a for a>=2. Recurse on both. Thus the procedure terminates with at most n leaves and depth at most ceil(log_2 a_root) (or the sharper smallest h with ceil(a_root/2^h)<=rho). All leaves have local dimension <=rho. Each local split uses rank computation and polynomial SFM; all bit operations on rational matrices are polynomial. The uncapped cost k=sum ell_B equals capped cost for these leaves, yielding actual exact rational orthogonal-core certificate.

Suppose additionally the MEASURED losses of all performed splits satisfy ell_B<=L with 0<=L<=rho/4. This is an output-side verifiable condition, not an assumption about arbitrary instances, or a promise that the particular terminal basis halves are favorable. Since a>rho, both local child dimensions satisfy
  min(a(S),a(B minus S)) >= floor(a/2)-ell_B >= rho/2-L >=rho/4.
The first inequality follows using a(S)+a(B minus S)=a-ell_B and the upper bound ceil(a/2) on either child. The middle inequality uses integrality: floor((rho+1)/2)>=rho/2. If the root did split, every terminal leaf is a child of some split, so every leaf dimension is at least rho/4. Since these disjoint-supported ranges sum directly inside K, number of leaves m<=4d/rho. The binary tree has m-1 splits, hence

  k=sum ell_B <=(m-1)L <=4Ld/rho.

If root d<=rho, one block already suffices, k=0. This proof includes small integer rho (for rho<4 the condition L<=rho/4 and integer ell forces ell=0 except at rho=4 where L=1 permitted); for rho=0 simply use full K as the core, cap zero, no recursive splitting needed. For arbitrary measured losses, exact k=sum ell remains valid, and the leaf cap always holds, but no small k conclusion. The resulting hierarchy can also be passed to the frontier DP, which never worsens its valid leaf objective if the same terminal constraints permit leaves.

This constructs a partition without external labels beyond local actual coordinate normal bases and fixed halves. No global approximation ratio is implied: different terminal anchor choices can force expensive cuts. If coordinate cardinality restrictions besides local rank cap are required, the above rank-shrink recursion alone does not ensure them; use separately verified frontier eligibility or additional constraints.

## 4. Exact small rational controls and boundaries

(A) K=sum x=0 on n=8 coordinates. For any nonempty B of size m, a(B)=m−1. Full balanced tree: root8→4+4→2+2+2+2→singletons. For rho=1, terminal benefit always1 for size>=2, zero at singleton; optimum frontier uses four pairs, sum benefit4, d=7 gives core3. Each λ_B=1 at every nontrivial split, root and both size4 splits account exactly 3. If exactly two blocks desired, frontier two size4 blocks, cost5 (one uncapped split loss1 plus extra local cap cost4). For rho=3, optimum frontier two size4 blocks, core1; splitting further into pairs gives sum benefit4, core3. This demonstrates why cap DP, rather than always going to finest leaves, matters.

(B) General refinement comparison: same hyperplane on n=2b, comparator one block rho>=2b−1 has cost0, pair frontier costs b−1. Exact measured split/refinement loss equals b−1, although EVERY nontrivial cut lambda=1. Low local separator rank alone, without accounting for how many losses accumulate, cannot guarantee additive o(b) regret. On the other hand, K direct sum of coordinate-local spaces aligned with the tree can have all ell=0; exact full zero-core rank cap follows when terminal ranks fit. Neither case is a solver lower or a generic structural promise.

All results are ordinary exact linear algebra for supplied K. The measured all-split loss condition is a sufficient certificate, not automatic favorable submodular partitioning. No general Boolean solver, approximation for unconstrained multidimensional partitioning, or universal low core.
