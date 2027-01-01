# 284. Rank-k candidate radius certificates through symbolic deletion-basis trees

The common-site dictionary and exact maximal safe radius of 281–283 extend to a rank-k analogue without enumerating all N^{k-1} deletion subsets. The construction uses a bounded-depth LP-type basis-deletion tree for each angular sample, and queries need not scan this exponential-in-k tree. This is a rank/radius certificate, not an unconditional exact top-k membership theorem, high-dimensional performance claim, or measured speedup.

Let P be N distinct sites in fixed dimension d>=2, let 1<=k<=N-d, and suppose deleting any at most k-1 sites leaves an affinely full-dimensional stock. For example this holds in ordinary affine general position when enough sites remain. Fix 0<eta<1, delta=1-eta and A=O_d(delta^(-(d-1)/2)), the number of angular samples of 282. Write

    H_k = sum_{j=0}^{k-1} d^j.

There is a static deletion-tolerant dictionary of size O_d(N A H_k) true finite/infinite regions (each empty of a specified actual substock), plus basis/child metadata of the same order and optional mask storage. It is built in expected O_d(N² A H_k) geometric real-arithmetic operations, with ordinary index/bookkeeping costs separate. For any p and any specified set S⊂P without p of |S|<=k-1, one can retrieve an ordinary 282-style dictionary for P without S in O_d(A(|S|+1) log(2+|S|)) deterministic index operations with a sorted S (or expected O_d(A(|S|+1)) after building a hash set). The retrieved list length is only O_d(A), independent of H_k. Its maximal safe radius is computed by 283 in expected O_d(A+1) exact geometric operations. All of these statements keep d fixed; the exponential-in-k construction factor is explicit.

## 1. Deletion tree for one optimization objective

Fix a site p and translate it to zero. The original optional constraint set H is the N-1 closed Voronoi inequalities labelled by other sites,

    2(q-p)·a <= ||q-p||².

For a subset D of deleted labels not containing p use exactly H without D. As in 282, keep the hard constraints (symbolic box and possible constant-facet radial cone) permanent and separate from H, and fix ONE of the sampled Lorentz directions w. The algorithm of 282 solves every such subproblem, obtaining its unique eventual positive Lorentz optimizer

    a_D(T)=a_{D,0}+T a_{D,1}

and an optional LP-type basis B_D⊂H without D of cardinality <=d, whose value polynomial equals that of the whole subproblem. Uniqueness gives equality of the affine optimizer, not just eventual scalar value. Every optional subset retains zero strictly in its halfspaces; the fixed future-direction ray gives positive objective in the permanent hard set for large T. Therefore the symbolic LP-type reasoning remains valid under deletions, including ties and unbounded objectives prior to boxing.

Construct a rooted labelled tree. At its root D=empty. At a node D of depth j<k-1, solve the above program, store its basis B_D, and create one child D union {h} for each h∈B_D. At depth k-1 still solve/store, but create no children. Identical deletion sets reached down different paths may be shared but need not be. Each step deletes a previously undeleted original constraint since B_D⊂H without D. The number of nodes is at most H_k. Hard constraints are never deleted, and do not appear in the branch labels.

This is a value-certificate tree, not a claim that each set of k-1 deletions is itself present as a node. It works precisely because a fixed small basis can certify the optimum under additional removals.

## 2. Exact optimizer recovery under EVERY further deletion set

Given any S⊂H of |S|<=k-1, traverse the tree starting at D=empty. Inductively the node labels satisfy D⊂S. If B_D does not intersect S, then

    B_D ⊂ H without S ⊂ H without D.

By monotonicity of the symbolic objective value and the equality between the outer subproblem and its basis, all three have identical objective polynomials. Their positive unique eventual optimizer is thus exactly a_D(T). In particular it is the true optimizer when deleting ALL of S, not an approximation to it.

Otherwise pick any h in B_D∩S and descend its child. Because h is not in D, the new deletion set remains a strict subset extension inside S. At depth |S| all labels of S have been exhausted, so B_D is disjoint from S and the algorithm stops. All necessary children were created since |S|<=k-1. No realizability guess about support normals or deletion-set structure is used. This argument transfers to the eventual polynomial order because that is already the exact LP-type order of 282.

At most |S|+1 nodes are visited, and each tests at most d basis labels. Store dictionary entries by sampled direction and access each child by its stored basis index. With S sorted, each membership test takes O(log(2+|S|)) index comparisons; hashing is optional. The geometric optimizer recovery uses only this traversed path, NOT a scan of all H_k nodes and not another optimization on the input stock.

## 3. Replacement by actual shallow finite/infinite regions

At every node D perform the 282 final true-region replacement in the ORIGINAL relative cell of the remaining stock P without D, not in its artificial box or in some larger unknown-deletion cell. The robust affine-rank assumption ensures the remaining stock affinely spans, and hence has a pointed relative Voronoi cell. The fixed d decomposition of 274/278 takes O_d(N) scan work.

If the optimizer has zero slope, its finite tangent ball B(a_{D,0},||a_{D,0}||) is covered by a dimension-only constant number of actual Voronoi-vertex spheres and actual outward hull-facet halfspaces of P without D. If its slope is nonzero, it is a genuine recession direction of this ORIGINAL cell; decompose it into a constant number of its actual outward hull-facet halfspaces. All regions touch p, and their open interiors contain no old site of P without D. They can contain some labels in D, but no others. Store each region with its node, and optionally its deletion mask or the exact list of old labels it contains (a subset of D, found by at most |D| direct geometric tests). In degeneracies, the stored true geometrical regions correspond to actual non-simplicial Delaunay cells/facets of P without D as in 278, not necessarily simplices of an arbitrary chosen triangulation of P.

For a specified query deletion set S, choose for each sampled direction the matching node D⊂S found in section 2. Its stored affine optimizer agrees identically with that direction's program solved on H without S. Therefore if we apply the entire 282 full-space coverage proof to the remaining stock P without S, these chosen nodes supply exactly the required finite centers / nonzero slopes of every angular sample. Their stored replacements are genuine covers of those elementary tangent balls or recession halfspaces. Since D⊂S, they are also empty of the entire remaining stock P without S. We do not need a replacement based on the actual cell of P without S: the node's smaller-deletion, stronger-emptiness replacement covers the same elementary region already. In particular there is no invalid multiplication of radial-normal support inequalities from DIFFERENT cells; the elementary optimizer values genuinely match before using the cell-specific 281 midpoint argument.

Consequently the retrieved O_d(A)-length list covers every open query ball B(x,eta||x-p||) whenever p is any exact nearest site to x in P without S. The whole-space and boundary/tie conclusions are the ordinary ones of 282 applied to the remaining stock. The selected region union may also cover other queries not having p as an exact nearest; only soundness of a certificate is used for those. Because every selected region touches the common p, the inversion/Helly argument and the exact maximal-safe-radius primitive of 283 apply unchanged. In particular any covered target has a witness of at most d of the retrieved true regions, with the same emptiness relative to P without S.

## 4. Sound arbitrary candidate top-k radius certificate and completeness

For a query x and k distinct candidate sites T⊂P, choose a farthest p∈T (ties allowed), put

    S=T without {p},
    D_k=||x-p||=max_{q∈T}||x-q||.

Let D_k^* be the kth order statistic of all N actual distances, counting distinct labels including ties. In particular D_k^*<=D_k. Retrieve the O_d(A)-length list for p,S using section 2 and calculate its exact maximal safe radius L_{p,S}(x) by 283. Every site of P without S is uncovered by every region in this list. Hence

    L_{p,S}(x) <= dist(x,P without S) <= D_k^* <= D_k.              (1)

The middle inequality holds because any set of k nearest labels has at least one label outside S, which has size k-1. Equivalently any covered open ball can contain only labels of S, so it contains at most k-1 old labels. Thus a positive test

    L_{p,S}(x) >= eta_target D_k

for any target factor eta_target in (0,1] certifies D_k <= D_k^*/eta_target. It also certifies that all points outside the candidate T have actual distance at least eta_target D_k, by the first inequality in (1). The proof is sound even if the candidate set was generated by an ordinary approximate search. Equality is handled correctly because the covered ball is open, and only a distance lower bound (not strict separation) is asserted. If D_k=0 then distinct labels imply k=1 and the candidate is exact trivially.

If T is any genuine exact top-k set (every selected distance is at most every unselected distance), then p is a nearest site in P without S. Thus 282 coverage applied to that remaining stock gives L_{p,S}(x)>=eta D_k=D_k^* eta. Every such true top-k set passes at the construction threshold eta and at any eta_target<=eta, including any allowed choice within equal-distance cutoff ties. This is an exact-complete verification rule, not an assertion that arbitrary already-good approximate sets pass. For k=1 the counterexample of 283 still warns against interpreting a failure as rejection.

For eta_target<1, successful certification is of kth radius/approximate selection quality only. It does not guarantee exact top-k membership, strict distance order, or the finer individual ith rank approximations. If a stronger eta_target=1 happens to pass, then (1) actually implies every unselected distance is at least D_k, proving true top-k membership up to cutoff ties. The construction with eta<1 does NOT promise this exact test will pass, and does not enforce an externally chosen total tie-break on equal distances. Conversely merely knowing D_k=D_k^* from some other source would not by itself ensure exact membership when ties allow a closer label to be omitted; here the bound on the remaining stock is what suffices.

This permits a conservative candidate search guard: produce T by any existing ANN mechanism, compute D_k exactly for those candidate labels, retrieve/solve the described certificate, and if it succeeds return the certified approximate set; otherwise continue searching or invoke an independent exact fallback. Once a true top-k set is obtained, the construction-threshold guard must pass. The fallback cost and the candidate-generation mechanism remain separate, and no actual index latency/recall improvement is implied by the theorem.

## 5. Complexity and scope

For one site and sampled direction the tree has at most H_k nodes. Each node carries a unique symbolic optimizer and basis found in expected O_d(N) field operations by 282, and its actual physical replacement costs O_d(N) scans. The depth is <=k-1 and each branch has <=d children. Hence over all N sites and O_d(A) sampled directions the total expected geometric build work is O_d(N² A H_k) and the number of stored true-region entries is O_d(N A H_k). Store basis labels, child pointers and at most a dimension-only number of actual region representations per node; representing explicit masks/conflict lists may add a factor O(k) in label storage, or use tree paths implicitly. Forming the active optional subsets by scanning and maintaining deletion labels can be done within the displayed fixed-k scan work; label handling is separate if k grows. The promised rational nets and symbolic constant-degree coefficient-size bounds of 282 remain applicable node by node. If desired actual stock constraints already available for a substock may replace full scans, but no expensive dynamic Voronoi construction is assumed free.

For query S of size at most k-1, each angular sample follows only one path of depth <=|S|. Therefore choosing the retrieved list costs O_d(A(|S|+1)log(2+|S|)) deterministic index comparisons plus sorting S if needed, or the expected hash variant. Its list length O_d(A) is independent of the exponential construction factor H_k. The exact algebraic maximal safe radius and at-most-d witness then cost expected O_d(A+1) geometry operations as in 283. This is a useful distinction from scanning/filtering all deletion-tree entries, which would be O_d(A H_k) even when only O_d(A) are needed.

For fixed k and d the angular exponent remains the 281 square-root-clearance one; we do not claim optimal dependence on k or N in build cost. When remaining stocks lose affine full dimension, the ordinary full-dimensional pointed-cell Delaunay replacement is not justified verbatim; we explicitly exclude that case. When k is large the exponential storage/build factor can be undesirable even though retrieval walks only k steps. High-dimensional constants, nearest graph construction, ranking/tie resolution, and engineering benchmarks are likewise separate.

Native controls use exact rational symbolic Lorentz optimizers and basis deletion trees on small physical stocks, exhaust all allowed S and compare to direct optimization with S removed, then verify true region replacement and eligible labels, including actual rank certificates with fixed query-aligned sampled directions. They do not substitute finite examples for the uniform 282 angular covering theorem.
