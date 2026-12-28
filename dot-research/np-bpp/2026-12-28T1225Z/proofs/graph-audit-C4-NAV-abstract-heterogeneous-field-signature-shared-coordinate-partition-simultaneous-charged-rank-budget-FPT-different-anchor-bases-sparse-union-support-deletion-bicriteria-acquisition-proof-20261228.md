# Heterogeneous field signatures on a shared coordinate partition: simultaneous rank-budget branching and sparse union-anchor acquisition

2026-12-28, Graph/C4/NAV. Pure finite-dimensional linear algebra over a finite list of fields, each with its own verified actual normal chart and possibly different rank/anchor basis. Distinct from one-matrix reduction rank comparison and individual field cheap-span saturation. Exact common physical coordinate grouping, no assumption favorable comparator, small support/fields/ranks, or generic solver.

## 1. Field-specific anchors and exact common-partition rank invariants

For each f in a finite index set, let T^f be an n by d_f full-column-rank matrix over field F_f (rational field or explicitly represented finite field, exact arithmetic), on the SAME actual coordinate IDs {1,...,n}. Let K_f=col(T^f). Each chart may have different dimension and coefficients; no relation by modular reduction is required. Normalize each on its own actual row basis A_f to identity via square inverse. Parameter coordinates in chart f are indexed by its actual anchor IDs A_f. Let A_all=union_f A_f. Supply a partition of A_all into nonempty groups I_i; a common physical coordinate partition respecting this grouping must place actual anchor ID j in the physical block B_i indicated by its group, consistently across ALL charts. Some I_i may contain zero anchors for a particular field. All remaining actual coordinate IDs can be assigned to any block or additional anchorless blocks.

Write d_{i,f}=|I_i intersection A_f|. For each actual coordinate row j, its local projected vector v_{j,i,f} is the restriction of normalized row T^f_j to these anchor parameter coordinates. For any common physical owner assignment, local supported subspace dimension in chart f is exactly

  a_{i,f}=dim(K_f intersection E_{B_i})=d_{i,f}-t_{i,f},
  t_{i,f}=rank_{F_f} { v_{j,i,f} : actual coordinate row j NOT owned by i }.

Indeed actual identity anchor equations outside B_i force all parameter coordinates outside I_i intersection A_f zero. Remaining outside-row equations precisely involve those projected vectors, and conversely their vanishing gives support in B_i. Anchorless blocks (no anchor in ANY field) have local supported dimension zero in each chart.

Disjoint physical support subspaces are linearly independent over any field. To require residual supported subspaces each of dimension <=rho_f (or individual group cap rho_{i,f}), the minimum complement dimension in K_f is therefore

  c_f = d_f - sum_i min(a_{i,f},rho_f)
      = sum_i max(t_{i,f},d_{i,f}-rho_f).

This is an exact direct-sum deficiency over finite fields, not an orthogonal metric. For F_f=Q extended to real, it is exactly the intrinsic minimum orthogonal core dimension with residual rank cap, by the earlier theorem. Uncapped deficiency is sum_i t_{i,f}. These are independent minima achieved on the SAME coordinate partition, with field-specific complement/residual choices. All ranks and witnesses computed by field-specific Gaussian elimination. No interchange of homogeneous rank values across different fields is assumed.

## 2. Exact simultaneous owner budget branching with mandatory anchors

Supply nonnegative integer budgets k_f and caps rho_f, and seek ANY common owner assignment respecting the union-anchor grouping with c_f<=k_f for EVERY chart. One may omit caps by setting rho_f>=d_f.

For every j define its UNION footprint J_j={i: v_{j,i,f}≠0 for at least one f}. If j belongs to A_all its owner is MANDATORY group containing that actual ID; it may be an anchor in one field yet have multiple projections (or even just other-group projections) in another field. We do not move these anchors. A free actual row (outside A_all) with nonempty footprint may be assigned within J_j without worsening any field rank: if current owner outside footprint or anchorless, move to a touched group, remove its projections there in all fields, add only zero projections at old owner, and leave others unchanged. Truly zero rows across all fields may go anywhere. This verifies existence of an optimum with free nonzero rows owned in their union footprints, absent additional size constraints.

Maintain charged spaces Z_{i,f} over each corresponding field for each group. Initialize them to contain the projections of ALL mandatory-owner rows at every group other than their actual mandatory owner, in every field. Other specified mandatory owners are treated exactly similarly. For freely owned rows, a group i is uncharged for j if there is ANY field f with v_{j,i,f} outside Z_{i,f}. At most one such group may remain if a valid shared owner is to be chosen. If each free row has <=1 uncharged group, assign owner to it if present, else any touched group (or arbitrary group for completely zero row). Then all actual nonowned projections lie in their respective spaces and t_{i,f}<=dim Z_{i,f}, so actual c_f bounded by the corresponding certificate cost. Mandatory rows satisfy this by initialization.

Conversely any valid shared assignment yields charged spaces W_{i,f} equal to spans of its actual nonowned projected vectors; every free row then has at most one uncharged group simultaneously across all fields. This is a common physical owner certificate, not separate per-field owners.

Branch as follows. Prune if for any field f

  sum_i max(dim Z_{i,f},d_{i,f}-rho_f)>k_f.

If an unresolved free row j has >=2 distinct uncharged groups i,i', choose one witnessing field f and f' respectively (may be equal or distinct). Branch adding v_{j,i,f} to Z_{i,f}, or v_{j,i',f'} to Z_{i',f'}. Each branch increases TOTAL dimension across groups and fields by exactly one. Any hidden comparator owner must leave at least one of these groups nonowned; its respective W span contains the actual witness projection, so the corresponding branch preserves all Z_{i,f} subset W_{i,f} if that held at parent. Initialization preserves these containments. Monotone budget pruning never discards a compatible branch. At every unpruned node total dimension <=sum_f k_f because each pruning expression dominates sum_i dim Z_{i,f}. Hence depth <=sum_f k_f, and exhaustive binary branch complete.

Runtime 2^{sum_f k_f} poly(total matrix input and representation bit size). Every success returns actual common owner partition, verifies each exact field rank/cap and constructs direct-sum witnesses. Exhaustive failure excludes only the declared budgets with these fixed union-anchor groups. The branch allows arbitrary footprint size and arbitrary interaction graph. One may use a combined monotone budget sum_f c_f<=k instead, with depth k. Prespecified forbidden owner groups for free rows can be handled by initializing their projections and restricting permitted owner sets, as in the one-field proof. No automatic small simultaneous budget.

## 3. Hidden common comparator implies a small deletion set in the union support graph

Now do NOT supply the grouping of A_all. Suppose there exists some hidden common physical coordinate partition with simultaneous capped deficiencies c_f<=k_f and residual caps rho_f in each field. Its induced union-anchor grouping respects actual IDs automatically. Assume measured sparsity of every normalized row of T^f in its OWN actual anchors, at most s_f.

For a hidden comparator block i, t_{i,f} is as in section 1. Since sum_i max(t_{i,f},d_{i,f}-rho_f)<=k_f, one has sum_i t_{i,f}<=k_f and d_{i,f}<=rho_f+k_f. The total number of distinct union anchor IDs in any comparator block is at most

  R = sum_f (rho_f+k_f),

since it is a union of field-specific anchor subsets (overlap only reduces count).

For each (i,f), choose a basis of t_{i,f} ACTUAL projected outside-owner rows generating the comparator charged span. Each is supported on at most s_f actual anchor IDs in A_f. Let A_* be the union of all such supports across groups and fields. Then

  |A_*| <= sum_f s_f k_f = b.

Every vector in any comparator charged span is zero outside A_* in its field anchor coordinates. Therefore for any actual coordinate row j, ALL its nonzero anchor coordinates OUTSIDE A_* across ALL fields lie inside the single actual comparator block owning j. For every other block its projections belong to charged spans and have no outside support. If comparator owner is anchorless, no outside support in any field. This is true also for actual anchor rows in A_all; the one field's identity anchor contributes its own ID unless deleted.

Build graph G on actual IDs A_all: for each actual row j, take union of its normalized supports across all fields, and connect every pair in that union (a clique). This differs from just taking a union of per-field cooccurrence edges: a row may have disjoint field supports that still must share a physical owner. After deleting A_* every surviving edge lies inside a comparator block, so every connected component has <=R vertices.

Use exact bounded deletion search: if a current component has >R surviving vertices, choose a connected subset of R+1 (breadth-first prefix) and branch deleting one of these IDs. Every feasible deletion extension intersects that set. Depth b and factor R+1, time (R+1)^b poly(total input) for R>=1; if R=0 all union anchors must be deleted, handle directly. Success is checked graphically, failure excludes the stated hidden comparator by necessity. No hidden partition, field core or charged spans supplied. This is conditional, not a generic small b guarantee.

## 4. Any successful deletion gives simultaneous bicriteria partition, including anchor exception charge

Let A be ANY deletion set of size <=b with all components G-A of order <=R. Form anchor groups from each nonempty outside component, and one exceptional group consisting of A if nonempty. We MUST preserve ownership of every actual anchor ID relative to these groups, regardless of its readouts in other charts.

Assign all actual coordinate rows whose own ID lies in A to the exceptional group, even when their normalized support in another field extends outside A. For every other actual coordinate row, its union support outside A lies in at most one connected component by construction; if nonempty assign to that outside component, else assign to exceptional group (if no exceptional group and row all zero, assign arbitrarily). If the row ID is an actual anchor outside A, its own identity coordinate appears in this union from one or more fields, so this assignment places it in its own outside anchor component, as required. If all charts zero-dimensional, handle trivial zero kernel directly. All physical IDs are assigned once.

For a fixed field f, every outside group i sees nonzero projections from outside its assigned block ONLY for rows with ID in A: any other row meeting that outside component is necessarily assigned there. The projected rank sum over outside groups is therefore at most the number of nonzero group projections contributed by those exceptional actual rows. Each has at most s_f nonzero coordinates in field f, so

  sum_{i outside} t_{i,f} <= s_f |A|.

The exceptional group's own charged rank t_{A,f}<=|A intersection A_f|<=|A|. Hence uncapped deficiency/core in every field obeys

  c_{f,out}^{uncapped} = sum_i t_{i,f} <= (s_f+1)|A| <=(s_f+1)b.

Local supported dimensions a_{i,f}<=d_{i,f} are at most R on outside groups and at most |A| on exception. Thus common physical partition has residual cap max(R,|A|) <=max(R,b) for each field, and all these exact ranks can be checked; the actual measured values may be better. This produces a bicriteria simultaneous decomposition without learning hidden comparator or assuming the same field anchor bases.

If every field uses the SAME actual anchor IDs, each exceptional actual row j in A is an identity row in every normalized chart, has no outside support, and the sharper outside t=0 and total core bound |A| hold. The extra s_f|A| charge in the heterogeneous case is essential to respect actual ownership, not an artifact of treating different fields' anchors as unrelated variables.

Strict two-field abstract check: F_2 chart has anchors IDs1,2 and T^2 rows e1,e2,e1+e2; F_3 chart has anchors IDs2,3 and T^3 rows e1+e2,e1,e2 (actual local axes indexed by2,3). A_all={1,2,3}. Choose deletion A={1,2}, remaining singleton 3. Actual row1 belongs exception even though in F_3 its support contains outside coordinate3. In F_3 it contributes one outside charged rank; if one incorrectly assigned it to outside group3 by union support, it would violate its actual F_2 anchor ownership. Verified exceptional assignment gives core rank at most stated charge (direct rank formula), illustrating why the heterogeneous proof is not simply the identical-anchors case. Pure finite data only; no native physical claim.

All constructions are exact mixed-rank invariants for a shared coordinate partition of given charts. No generic small support, favorable grouping or simultaneous low core, no equality of Boolean targets assumed merely from equal dimensions, and no general solver consequence.
