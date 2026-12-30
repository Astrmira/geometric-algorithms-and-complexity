# Sparse anchor chart: unknown grouping acquisition from hidden capped-core comparator by cooccurrence deletion

2026-12-28, Graph/C4/NAV. Pure rational finite-dimensional algebra and elementary bounded branching. Extends the supplied-anchor ownership methods to UNKNOWN anchor grouping, using a verified sparse fixed actual normal chart and an existential capped-core comparator. Exact bicriteria certificate, not optimal grouping for the original caps or generic sparse chart acquisition.

## 1. Actual anchor sparsity and hidden comparator

Let T be an n by d full-column-rank rational matrix normalized on a fixed actual row basis to identity. Work with K=col_R(T). Measure the support size of EVERY row of this fixed normalization, assume at most s, a nonnegative integer (if d>0 then s>=1 since identity anchor rows occur). No claim some favorable sparse anchor basis always exists.

Suppose there exists an UNKNOWN coordinate partition of all n actual row IDs such that K admits an orthogonal core of dimension at most k and a residual block diagonal on that partition with each residual block rank at most rho. Here k,rho nonnegative integers. The partition need not be given, and the core may be any real subspace, not necessarily rational or spanned by anchors. By the intrinsic-core cap formula, for its coordinate partition the minimum capped core cost is at most k.

This physical partition induces disjoint nonempty anchor groups I_i on blocks containing anchors; allow anchorless blocks. Every anchorless block has local supported subspace zero because all actual anchor coordinate values outside force all kernel parameters zero. For each nonempty anchor group put d_i=|I_i| and

  t_i=rank_Q { T_{j,I_i}: actual coordinate row j outside its physical block }.

Even if other rows lie in anchorless blocks or outside their support footprint, this formula holds: support in block i requires parameter coordinates zero outside I_i using identity anchors and all actual outside-row equations inside I_i. Its local supported dimension is d_i-t_i. Therefore

  sum_i max(t_i,d_i-rho) <= k.

In particular sum_i t_i<=k and each anchor group size d_i<=rho+k. No assumption that comparator's block assignment respects row supports beyond its actual physical partition.

## 2. Hidden charged basis supports form a small deletion set

For each unknown comparator group i, let Z_i be the span of all projected outside rows T_{j,I_i}. Choose a basis of exactly t_i actual such projected row vectors. They need not be original whole rows: each is a restriction of one actual rational row to I_i. Its coordinate support in the fixed normalized anchor coordinates has size <=s. Thus the union A_* of the supports of ALL these local basis vectors has size

  |A_*| <= s sum_i t_i <= sk.

This follows directly from the counted basis vectors, not from an assertion that every low-dimensional subspace has small coordinate support. Every vector of Z_i is zero outside the union of these basis supports in I_i, since linear combinations cannot introduce a nonzero coordinate there.

Take any actual row j. For every anchor group i whose physical block does NOT contain j, its projected vector is in Z_i, and all its nonzero entries are consequently inside A_*. Thus all nonzero anchor coordinates of T_j OUTSIDE A_* belong to the single anchor group of j's actual owner block; if j was in an anchorless block, there are no such nonzero entries. This applies to ALL actual rows including anchor identities.

Build the explicit undirected support-cooccurrence graph G on the d actual anchor indices. Join distinct anchors whenever some actual row of T has nonzero entries on both. Each row's nonzero support forms a clique. By the previous paragraph, after deleting A_* every edge lies within a single comparator anchor group. Hence every connected component of G-A_* is contained in one comparator group, has at most rho+k vertices, and A_* has size at most sk.

This is a necessary condition for the hidden favorable comparator, derived from actual support counts and exact rational charged ranks. In general it is not sufficient for the original (k,rho) comparator, but section 4 gives a constructive bicriteria implication.

## 3. Mechanical component-order deletion search

Given G, integers b=sk and R=rho+k, seek ANY vertex subset A of size <=b such that every connected component of G-A has order <=R. There is a simple deterministic bounded search.

At a node with currently deleted set A and remaining budget, compute all surviving connected components. If all have size <=R, return A. Otherwise choose a surviving oversized component and take a connected vertex subset W of size exactly R+1, e.g. first R+1 vertices discovered in a breadth-first traversal of that component. Such a prefix induces a connected graph because every newly discovered vertex has an earlier discovered parent. Every deletion set extending current A that achieves the cap must intersect W: otherwise its connected induced subgraph survives regardless of deletions elsewhere. Branch deleting each of the vertices of W, decreasing remaining budget by one. At zero budget reject unless all components obey cap.

This is complete by induction along any feasible hidden deletion set, and sound by checking the returned components. Branch factor R+1, depth at most b, polynomial graph work per node. Runtime (R+1)^b poly(n,d,input bits) when R>=1 (for R=0 every anchor must be deleted; solve directly). Stop if actual budget exceeds d or graph already small; bounding by d is harmless. Graph construction from support coefficients polynomial, no arithmetic tolerance. If a declared hidden core/cap comparator exists, section 2 guarantees a deletion set within b, so complete search succeeds; failure excludes the declared comparator in this verified sparse chart, not general Boolean feasibility. In particular (rho+k+1)^{sk} poly is a measured conditional QP whenever s k log(2+rho+k)=O(log^2 n), no generic such parameter bound.

## 4. Exact physical partition and bicriteria rank certificate from ANY successful deletion

Let A be the found deletion set. Use each nonempty connected component of G-A as an anchor group, and if A nonempty use one additional exceptional anchor group consisting of ALL anchors in A. Every actual row has its nonzero support outside A in at most one component, since that support is a clique in G-A. If this outside support is nonempty, assign the actual coordinate row to that component's physical block. Otherwise assign it to the exceptional group if it exists; truly zero rows may be assigned to any existing group or an anchorless zero block. Every identity anchor row is assigned to its own group by this rule. If d=0, the trivial zero kernel handles all partitions and ranks.

For any outside component group i, every row outside its assigned physical block has ZERO projection on its anchor indices: if the projection were nonzero the rule would have assigned it there, as it cannot meet two components. Thus its exact charged rank t_i=0. Its local supported subspace has dimension equal to its full group cardinality and is supported entirely in its actual physical block. Size <=R bounds this residual dimension.

For the exceptional group A, projected constraints can arise from rows owned by outside groups. Its exact rank t_A<=|A|, local supported dimension |A|-t_A<=|A|. There are no other nonzero charged ranks. The intrinsic minimum real orthogonal core for this explicit physical partition is therefore exactly t_A, no more than sk. Using the mother theorem compute the actual rational core and local residual projectors; all original coordinate IDs included. Actual residual rank cap at most max(R,|A|-t_A) <= max(rho+k,sk). Thus we have acquired

  k_out <= sk,    rho_out <= max(rho+k,sk),

without learning the original anchor groups or charged spans. This is a bicriteria guarantee on the core and residual ranks, not exact optimum under original rho and k. The actual ranks may be much better and are mechanically verified; the earlier owner optimization/laminar refinement may optionally be applied to this explicit decomposition. No small measure is promised without the hidden comparator (though any successful deletion yields this actual certificate regardless of comparator).

## 5. Pure rational controls and strict limitation

(A) Star support chart: d=m+1 actual identity anchor rows (a,b_1,...,b_m), plus actual rows a+b_i for each i. Here s=2. The singleton comparator grouping assigning bridge a+b_i to group b_i has charged rank1 only in group a. All leaves have supported dimension1, center has zero supported dimension, so k=1,rho=1. The cooccurrence graph star has deletion set {a}, after which outside components singleton. The construction assigns every bridge to its leaf group, giving the actual same core rank1 and residual cap1. The algorithm does not need source labels or comparator; with m sufficiently large, any bounded-size deletion achieving R=2 must remove center. Constant-size pure support branching acquires a genuine growing-family decomposition of this abstract chart.

(B) Complete support graph on d anchors (e.g. include each actual pair row e_i+e_j), still s=2. The necessary deletion property shows any capped intrinsic comparator (k,rho) in this chart must satisfy d<=rho+k+sk, since deleting at most sk vertices leaves a clique of dimension d-|A|, one graph component unless empty. Thus sparse individual normals alone do not force small core plus small residual ranks. This is a method/structural boundary in abstract rational geometry, not physical native inventory or a solver lower bound.

No generic sparse actual anchor chart, existence of favorable comparator, small k/rho, original cap optimality, or Boolean solver result is claimed. All conclusions are exact finite-dimensional support and rank certificates under the stated assumptions.
