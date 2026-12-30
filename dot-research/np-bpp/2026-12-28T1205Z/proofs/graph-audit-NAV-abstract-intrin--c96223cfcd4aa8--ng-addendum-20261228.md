# Intrinsic core via all singleton cut intersections; terminal two-way minimum and exact merge saving

2026-12-28, Graph/NAV. Pure linear algebra addendum to graph-audit-NAV-abstract-coordinate-partition-intrinsic-minimum-orthogonal-core-matroid-rank-exposure-exact-residual-rank-cap-Pareto-cut-width-obstruction-proof-20261228.md. No multiway acquisition guarantee.

Let K subset R^n be a d-dimensional rational subspace with orthogonal projector M and actual coordinate-normal span W_S=span{M e_j:j in S}, rank r(S). Supply a coordinate partition B_1,...,B_b and let L_i=K intersection E_{B_i}, U_0=K orthogonal-minus direct-sum L_i, H_i=P_{U_0}(E_{B_i}). The earlier theorem gives W_{B_i}=H_i orthogonal-direct-sum L_i and U_0=sum H_i.

## 1. Cut intersection spans: exact intrinsic formula

For each i, sum_{j≠i} H_j=U_0. Indeed if u in U_0 is perpendicular to each H_j for j≠i, then (u,P_{U_0} e_a)=(u,e_a)=0 for every coordinate a outside B_i. Hence u lies in L_i, but U_0 is orthogonal to L_i, so u=0. This proves the span equality by orthogonality within U_0, including the one-block case U_0=0.

The earlier whole-block span decomposition now gives

  W_{B_i} intersection W_{[n] minus B_i} = H_i.

Consequently

  U_0 = sum_i [W_{B_i} intersection W_{[n] minus B_i}],
  dim H_i = lambda(B_i) = r(B_i)+r(complement)-d,
  max_i lambda(B_i) <= k_0 <= sum_i lambda(B_i).

This is an exact rational acquisition formula independent of a supplied Gram metric beyond the ordinary coordinate Euclidean projector. Every intersection is ordinary linear Gaussian elimination. A chosen basis of kernel coordinates (not necessarily orthonormal) transports the underlying spans by an invertible linear map, so the dimensions are intrinsic to the representable coordinate-normal matroid.

Caution: it is the SUM of cut subspaces, not just the maximum cut rank. The earlier rational hyperplane example K=sum x=0 on b coordinate pairs has each lambda=1 and k_0=b-1. The individual cuts span the entire large core. Likewise small ordinary two-way connectivity does not imply a globally small core under many-way cuts.

## 2. Exact two-way terminal acquisition by submodular minimization

Supply disjoint nonempty terminal subsets A,C of the coordinate IDs. Among all bipartitions S,complement with A subset S and C subset complement, the intrinsic minimum core rank is

  min_{Y subset [n] minus (A union C)} lambda(A union Y).

The function lambda(S)=r(S)+r(complement)-d is symmetric submodular because matroid rank is submodular and complementation preserves submodularity. Restriction to fixed terminals preserves submodularity; exact value oracle is rational rank. Standard polynomial-time submodular function minimization (SFM) therefore finds an optimal two-block partition for minimum core rank, with both blocks nonempty. No choice of terminal sets is claimed favorable; without terminals the trivial one-sided partition is allowed unless independently excluded. If nontrivial sides are the only requirement, enumerate one distinct terminal label in each side.

For residual rank cap rho, section 2 of the mother theorem gives two-block minimum core cost

  d-min(d-r(complement),rho)-min(d-r(S),rho)
  = max{lambda(S), r(S)-rho, r(complement)-rho, d-2rho}.

This follows by distributing the two independent minimum choices, or taking the max of the four pairwise alternatives in d minus their sum. Thus SFM of lambda alone is exact only when the residual cap terms do not increase the cost (e.g. rho>=d), or when the actual returned partition has a separately verified sufficient cost. The maximum above is not assumed submodular. No generic rank-constrained two-way optimization theorem, balanced separator guarantee or three-way SFM result follows. The affine local menus remain separate.

## 3. Exact core saving on merging a collection of blocks

Let I be a nonempty subset of block indices, merge those blocks into B_I, leave all others unchanged. Old local ranges remain local; the additional local space is exactly

  (U_0 intersection E_{B_I}) = U_0 intersection (sum_{j notin I}H_j)^perp.

Indeed subtract from any k in K supported on B_I its projections onto the old local spaces (all stay within B_I). The remainder is in U_0 supported on B_I. Conversely all such core vectors lie in the new local range. Their support condition is equivalent to being perpendicular to all coordinate normals P_{U_0}e_a outside B_I. Hence the exact gain of residual local dimension and saving in minimum uncapped core dimension is

  dimL_new(B_I)-sum_{i in I}d_i = k_0 - dim(sum_{j notin I}H_j).

If I=all blocks this saves k_0; if I singleton it saves zero. The new intrinsic core is the orthogonal complement of that additional local space within U_0, namely sum_{j notin I}H_j. This is stronger than a pairwise overlap heuristic: actual linear span and support are exact. It does not identify best sequence of merges under cap, size or prescribed boundary constraints; cap effects are independently determined by the mother theorem d-sum min(d_i,rho).

Strict small rational control: for K=sum x=0 on 2b coords in pairs, merging exactly t<b pairs gives new local dimension 2t-1 instead of t, saving t-1 in core. The b-t remaining H_j are independent, so k_0-(b-t)=(b-1)-(b-t)=t-1 exactly. For t=b the saving equals b-1. No native or solver lower claim.
