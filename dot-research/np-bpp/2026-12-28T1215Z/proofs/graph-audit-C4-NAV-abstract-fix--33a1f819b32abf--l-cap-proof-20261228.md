# Exact 2^k charged-subspace branching for arbitrary bridge footprints and residual cap

2026-12-28, Graph/C4/NAV. Pure rational finite-dimensional linear algebra. Strong distinct complement to the exact bipartite SFM owner optimization: arbitrary interaction graph and arbitrary nonzero footprints, parameterized by total core budget k instead of bipartiteness. Actual anchor grouping remains supplied/acquired by a separate verified premise. No generic small k or global anchor selection.

## 1. Intrinsic rank objective recap

Let T be an n by d full-column-rank rational chart, normalized on an actual row basis to identity. Fix disjoint nonempty anchor groups I_1,...,I_s partitioning the d anchor indices and d_i=|I_i|. A physical coordinate partition respecting the anchors assigns each nonanchor coordinate row j to one owning group, or additional anchorless blocks. Its local supported subspace in group i has dimension d_i-t_i where

  t_i=rank_Q { T_{j,I_i}: j not owned by i }.

The identity follows exactly by support constraints on all actual anchor rows and all rows outside group i. Anchorless blocks have zero local supported dimensions. The intrinsic minimum orthogonal core is sum_i t_i. With residual block rank cap rho>=0 it is sum_i max(t_i,d_i-rho). Both are exact from the earlier partition theorem.

Let J_j be the footprint (groups where the projection v_{j,i}=T_{j,I_i} is nonzero). A zero row can go anywhere. Any nonzero row assigned outside its footprint or to an anchorless block can be moved into a touched group without increasing ANY t_i (remove its nonzero projection from the new owner's constraint bank; old owner's projection zero; all others unchanged). Thus there exists an optimum where each nonzero row is owned in J_j. Singleton-footprint rows may be assigned to sole owner. This step assumes no coordinate block size constraint. The remaining rows are bridges with arbitrary |J_j|>=2. No restriction to pair footprints or any graph geometry.

## 2. Subspace feasibility certificate replacing ownership

For each group i let Z_i be a rational subspace of its d_i-dimensional anchor parameter dual space. Call an incidence (j,i) charged if v_{j,i} belongs to Z_i. Suppose for every bridge j at most ONE touched group i in J_j has its projection not charged. Then there is a physical realization assigning an owner to every row: if j has one uncharged projection, assign j to that group; if none, choose any touched group. In either case every nonowned projection is in its respective Z_i. Singleton/zero rows already assigned as above.

It follows that the actual ownership ranks obey t_i<=dim Z_i for every i. Hence any such certificate yields intrinsic core <=sum_i dim Z_i and capped core <=sum_i max(dim Z_i,d_i-rho). The actual ranks and output projectors can be computed and checked from the resulting physical partition by exact rational elimination. We do not claim equality for an arbitrary certificate (it may include unnecessary charged vectors).

Conversely for ANY valid owner assignment let Z_i be exactly the span of its nonowned projected rows. Its dimensions are t_i, and every j has all projections except possibly its owner charged. Thus feasibility under any of the stated monotone rank budget objectives is equivalent to existence of a charged-subspace certificate of that budget. In particular certificate-based branching does not relax the physical row ownership problem.

## 3. Binary search tree with one actual rank increment per branch

For budget k>=0 start Z_i=0 for each group (fixed-owner extensions below). Let s_Z=sum_i dim Z_i. For uncapped objective prune whenever s_Z>k. For prescribed cap rho also prune whenever sum_i max(dim Z_i,d_i-rho)>k. This latter bound includes s_Z, so every unpruned node still satisfies s_Z<=k.

At a node, scan actual bridge rows. If each row has at most one uncharged projection, construct the owner assignment from section 2 and return the actual checked partition/core (and cap certificate if requested). Otherwise find a row j with at least two uncharged touched groups, choose ANY two distinct such i,i'. Branch:

 (1) replace Z_i by Z_i+span{v_{j,i}};
 (2) replace Z_i' by Z_i'+span{v_{j,i'}}.

Every branch increases s_Z by exactly one, because the added projection was outside its current group subspace. All subspaces are spanned by actual projected vectors, so exact membership and rank computation are rational polynomial-time. If a further step exceeds budget prune; at s_Z=k a nonterminal node can be immediately rejected. Depth <=k after initial zero-rank setup, at most 2^(k+1) nodes including pruned children. Cap cost may stay fixed for some increments because of base excess d_i-rho, but TOTAL dimension still increases at each step, which is why the bound uses k and not just the budget above base excess.

Completeness: if some physical owner assignment has required core cost <=k, let Z_i^* be its actual charged span. At the root Z_i subset Z_i^*. Inductively suppose current node maintains these containments. For a chosen row j and two uncharged incidences, at least one of the two groups is not its actual comparator owner; that projection belongs to corresponding Z_i^*. The branch adding it preserves all containments. Both rank budget bounds are coordinatewise monotone in dimensions, so this compatible branch cannot be pruned. After at most k rank increments a feasible certificate is reached (a nonterminal compatible node with s_Z=k would require another rank increment inside comparator of total rank<=k, impossible). Thus the algorithm finds a valid owner assignment whenever one exists within budget.

Conversely every returned certificate yields the verified actual owner assignment and core cost <=k. Exhaustive failure proves no owner assignment satisfying the requested rank budget with these SUPPLIED anchor groups, not failure for other anchor partitions or a Boolean problem. Runtime 2^k poly(n,d,input bits), deterministic; no need for submodular minimization or any footprint cardinality bound. Capped or uncapped exact optimum can be found by iterative budgets k=0,1,... up to first success (cost at most d), with total geometric time O(2^k) times a polynomial at optimum k. If d small or k measured, this is polynomial at k=O(log n), QP at k=O(log^2 n), only for this ownership objective.

## 4. Fixed owners and other monotone rank bounds

Some rows may have verified mandatory owners. Assign them at once and initialize Z_i as span of ALL projections of fixed rows not owned by i, excluding fixed rows from later branching. For remaining nonzero rows require their permitted owner set to be specified nonempty subset of J_j. If a touched group i is forbidden as owner, initialize its projection in Z_i. Then branch as before on two uncharged groups (all remaining uncharged choices are permitted). At termination a unique uncharged group, if any, is permitted and can own; otherwise select any permitted owner. The comparator charged spaces necessarily contain all initialized vectors, so same completeness and depth bound from initial total dimension. This includes mandatory ownership outside a footprint by charging all its projections if explicitly fixed. Zero rows with permitted groups can be handled separately.

Different prescribed residual rank caps rho_i are allowed by pruning sum_i max(dim Z_i,d_i-rho_i)>k. Any additional coordinatewise monotone upper bound on rank vector that implies total dimension<=k can be handled similarly. This is not a block-size/row-weight constraint or optimization of nonlinear actual local menus.

## 5. Exact rational sanity controls and limitation

(A) Three singleton anchor groups a,b,c, actual bridge rows a+b,b+c,c+a (triangle). Each local projection bank has rank1, with two parallel rows. Any charged group costs1 and covers all its incident projections. At least two charged groups are required to make every edge have at most one uncharged incidence (a triangle has no one-vertex cover); charging any two suffices. The algorithm rejects k=0 and1 and accepts2, exact minimum physical owner core2. The earlier switch-submodularity criterion fails here (refined graph itself triangle), yet rank-budget branching works. This is not a hardness result.

(B) Any d>=2 singleton anchor groups with one bridge row h=(1,p,...,p), nonzero everywhere. At most one projected incidence may remain uncharged, so exactly d-1 dimensions are necessary and sufficient. Branching acquires this exact optimum d-1, improving isolation's d but reflecting the unavoidable high rank of the original footprint. One global rank-one bridge is not enough to guarantee low k. With residual cap rho=0, all d anchor dimensions must be charged as core after residual cap, so optimal capped cost always d independent of ownership, consistent with pruning even at root.

(C) Fixed two-group five-anchor cap control from earlier note: d_1=2,d_2=3, rho=2, bridges a_1+b_1 and a_2+b_2 with independent projected pairs. Capped costs 3,2,2,2 for A empty, either singleton,full (A owned in group1); not submodular. The rank-budget method finds exact k=2: one bridge owned in group1, other group2, actual t=(1,1) and max(t_1,d_1-rho)+max(t_2,d_2-rho)=2. At k=1, prune/branch completeness rejects all owners. This confirms cap doesn't require a submodular objective here.

These are ordinary abstract rational coordinate charts, no new native inventory. Core objective only under fixed anchor grouping, no generic low k, approximate or exact Boolean solving transfer without further independent structure, or universal complexity claim.
