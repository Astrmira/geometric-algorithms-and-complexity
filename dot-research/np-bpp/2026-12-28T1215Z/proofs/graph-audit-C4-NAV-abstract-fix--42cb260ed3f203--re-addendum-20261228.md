# Exact optimal bridge-row ownership for fixed anchor groups: two-way and bipartite-footprint SFM

2026-12-28, Graph/C4/NAV. Pure rational linear algebra addendum to graph-audit-C4-NAV-abstract-common-pivot-cross-field-coordinate-cut-rank-defect-cheap-matroid-components-rational-bridge-projection-footprint-intrinsic-core-proof-20261228.md. The earlier bridge isolation certificate can overpay; here optimize assignments exactly in measured cases. A common p-unit pivot may acquire groups from the cheap field but is not needed for the algebra once actual anchor groups are supplied. No generic multiway optimization or solver claim.

## 1. Exact ownership objective and monotonic simplification

Let T be n by d full-column-rank rational matrix with actual row anchor basis normalized to identity (change parameter coordinates by its inverse). Let K=col_R(T). Fix a partition I_1,...,I_s of the actual d anchor indices into nonempty groups, with d_i=|I_i|. A physical coordinate partition respecting this grouping assigns each nonanchor actual row/coordinate j to exactly one block B_i containing the anchor group I_i, or to an additional anchorless block. There is no requirement that T_j support lie in the assigned group.

For any such assignment, the local supported subspace K intersection E_{B_i} is parameterized by y supported on I_i with T_{j,I_i} y=0 for every j outside B_i. This follows from all actual anchors outside I_i, and the converse is by direct equation check. Hence its dimension is d_i-t_i where

  t_i = rank_Q { T_{j,I_i} : j not assigned to group i }.

Anchorless blocks have local supported dimension0 because all d identity anchors outside force y=0. Therefore intrinsic minimum real orthogonal core over this physical partition is sum_i t_i. This is exact, and a residual cap rho changes the cost to

  sum_i max(t_i,d_i-rho),

by the mother intrinsic-core formula. These objectives involve actual projected row vectors, not number of bridge rows.

For any row j define its nonzero footprint J_j={i:T_{j,I_i}≠0}. Truly zero rows can be assigned anywhere, contributing no constraint. If j is nonzero but currently assigned to an anchorless block or to any group outside J_j, moving j to a group i in J_j can only decrease t_i (remove one row from its constraint bank), does not increase the former group's t (j projected there is zero), and leaves every other t unchanged. If the former block was anchorless its local dimension remains zero. Thus for both uncapped and capped objectives there exists an optimum assigning each nonzero j to a group in its footprint. In particular the rows with singleton footprint may be assigned to their unique group without loss. This proves there is no need to isolate bridge rows or to assign them to unrelated groups in the optimization with fixed anchor groups. Additional coordinate-size constraints are NOT included in this monotonicity statement, since moving rows can violate those.

The remaining optimization is over actual bridge rows H with |J_j|>=2. Local constraint rank banks receive the projection of each bridge row at every touched group except its owner. Each projected vector is fixed by T and the actual group; repeated or dependent vectors and duplicate supports retain their actual IDs.

## 2. Two anchor groups and exact SFM acquisition

For s=2 every bridge has footprint {1,2}. Choose A subset H to own in group1; remaining H minus A own in group2. The exact uncapped core objective is

  f(A)=rank_Q(T_{H minus A,I_1}) + rank_Q(T_{A,I_2}).

Rank of a subset of fixed projected row vectors is a matroid rank function (allowing loops); it is submodular. Complementation in a fixed ground set preserves submodularity. The sum f is therefore submodular on H. Exact polynomial value-oracle SFM, with Gaussian evaluation of both projected ranks, obtains a globally optimal row ownership among ALL physical coordinate partitions respecting these two prescribed anchor groups, including assignments originally allowing extra anchorless blocks (by section 1). The algorithm returns actual block IDs and the exact rational minimum core and local residual projectors by the intrinsic-core theorem.

If some bridges have mandatory owner group, fix their membership or nonmembership in A; rank of fixed sets union a variable subset and restriction by fixed membership preserve submodularity. Mandatory singleton/zero rows require only consistency with the permitted physical ownership restrictions. No general constraints on group sizes, nonlinear response menus or target choices enter this theorem.

## 3. Many anchor groups, pair footprints on a bipartite graph

Suppose every bridge footprint has size exactly two. Make a graph on anchor groups with an edge for each actual bridge row linking its two touched groups; multiple edges allowed, actual IDs preserved. Suppose this graph is bipartite, verified by ordinary graph traversal; write sides L,R. For each bridge row choose its owner as one of its two endpoint groups. Let A subset H be the bridges owned by their L endpoint (each edge has exactly one). Let H_i be the incident bridge set for group i, and r_i(X)=rank_Q(T_{X,I_i}) for X subset H_i. Then the uncapped core cost is exactly

  f(A)=sum_{i in L} r_i(H_i minus A) + sum_{i in R} r_i(H_i intersection A).

Each rank restricted to incident edge set and each complemented restriction is submodular on the full H (unrelated edges have no effect). Their sum is submodular. Thus exact ordinary SFM optimizes ownership globally for this measured pair-footprint bipartite class, despite arbitrarily many anchor groups. The simplification in section 1 again guarantees that no optimum is missed by disregarding anchorless and outside-footprint ownership. This includes graphs with isolated anchor groups and disconnected bipartite components; isolated groups charge zero bridge rank. Fixed owner constraints can be handled by restriction as in section 2.

If some bridge touches three or more groups, or the interaction graph is not bipartite, this common binary orientation proof does not apply. It does not assert impossibility of another algorithm or general NP-hardness. No claim of optimum over the original anchor-group selection, which remains supplied or acquired under a separate premise (e.g. the earlier measured cheap matroid component criterion).

## 4. Residual cap caveat and strict rational control

The capped objective sum_i max(t_i,d_i-rho) is not generally submodular in the owner choices, even with only two groups. Here is an exact same-class control: five anchor coordinates, I_1={1,2}, I_2={3,4,5}, residual cap rho=2, identity anchor rows, and two bridges h_1=e_1+e_3, h_2=e_2+e_4. Both projections are independent on each group's two bridge rows. Therefore for A subset of these two bridge IDs,

  t_1=2-|A|, t_2=|A|,
  cap cost = max(2-|A|,0)+max(|A|,1).

The values at empty, either singleton, and full set are 3,2,2,2, respectively. Submodularity at the two singleton sets would require 2+2>=3+2, false. This is exact rational arithmetic with genuine actual anchor rows and two-footprint bridge assignment (no physical inventory claim). Thus the SFM theorem is for minimum uncapped intrinsic core. The exact capped cost can always be computed on returned assignments and additional local dimensions moved into the core, but original cap-focused optimal owner acquisition is not guaranteed.

For the previous strict rank-one row h=(1,p,...,p), if d=2 there are two singleton anchor groups and the bridge may be assigned to either; SFM gives cost1 rather than isolation's2. For d>2, footprint size d falls outside the pair-footprint theorem, although any single owner still lowers isolation cost by one in that particular explicit example. This illustrates both useful ownership improvement and precise larger-footprint boundary.

Pure algebra only. No universal bipartite bridge graph, low bridge rank/core, favorable anchors, or general classification theorem.
