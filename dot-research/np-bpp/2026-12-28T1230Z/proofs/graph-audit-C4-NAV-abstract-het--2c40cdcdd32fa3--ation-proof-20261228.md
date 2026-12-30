# Mixed-field pair-footprint owner optimization: sign DSU and bipartite iff for ordinary submodularity

2026-12-28, Graph/C4/NAV. Pure represented-matroid algebra, following heterogeneous shared-coordinate partition rank budgets and the one-field refined projection-component switching theorem. Different objective: exact positive weighted SUM of uncapped mixed field deficiencies, not simultaneous individual budgets or capped ranks. Same actual owner ID across fields, different anchor bases and dimensions allowed.

## 1. Effective footprints after mandatory assignments

Use actual normalized field charts T^f with field-specific anchors A_f and supplied groups I_i of the union A_all. A common physical assignment respects mandatory ownership of each actual anchor ID (even if it projects in several other-field groups), plus any other given fixed owners. For each local group+field (i,f) initialize F_{i,f} as the span of all mandated-row projections not owned there. These ranks are fixed. For all remaining free rows, take their actual projected vectors modulo F_{i,f} (exact Gaussian quotient). For a row j define its EFFECTIVE union footprint J_j as groups i where at least one field quotient projection v_{j,i,f} is nonzero. Moving a free row currently owned outside its effective footprint into it never increases the cost in any field: other projections at old owner are already in F_{i,f}, and the new owner need not charge its quotient projection. Free rows of zero effective footprint may own anywhere; singleton effective footprint rows may own at their unique affected group. These simplifications preserve an optimum and add no new quotient ranks. No coordinate size/boundary quota imposed.

Assume every remaining free bridge row has effective UNION footprint exactly two distinct groups. This is stronger than each individual field having two or fewer projections: they could otherwise touch more groups in union. The objective we optimize is

  C = sum_{i,f} w_{i,f} (dim F_{i,f} + rank_{i,f} of nonowned free quotient projections),

with fixed positive rational weights w_{i,f}>0. Each rank term equals the actual unowned projection cost in that field/group by rank contraction. In particular taking weights constant across groups of a field gives weighted sums of that field's uncapped intrinsic core/linear deficiency. We do NOT assert this scalarization optimizes caps or arbitrary per-field budgets. Zero weights may be removed from this objective and an effective footprint recomputed for the retained terms, but the theorem below assumes strictly positive weights for all included terms.

## 2. Refined local component graph with same-sign and opposite-sign constraints

For each (i,f), form the represented matroid on incident free actual row IDs with nonzero quotient projection there. Compute its finest direct-sum components by the fundamental support graph using any actual local basis of that projection span. For any subset, local rank is sum of ranks restricted to these components. Distinct rows and parallel projections retain their actual IDs. A vertex is now a local matroid component identified by (i,f,C).

For a given actual two-footprint row j touching groups i and i', each nonzero quotient projection belongs to one vertex at its group and field. It may have many such vertices across fields at the same group. A single owner bit for j controls every field simultaneously, so all its incident component vertices at group i must have the SAME unowned-membership orientation sign, and those at group i' must have the OPPOSITE sign. Impose this equality/opposition constraint for every j:

- DSU-union all component vertices of j at one group, separately for the other group.
- After all unions, put an opposite-sign edge between the two DSU classes of each actual j. A self-loop fails the test; parallel edges retained.

The resulting graph is mechanically checked for bipartiteness. DSU may link several field components indirectly through many rows, which is required for a common owner encoding. It does not alter projected rank spaces; it only constrains the sign shared across them.

If this signed constraint system is consistent, color DSU classes L/R. Each actual bridge has one endpoint group sign L and the other sign R (all component incidences at its endpoint group agree by DSU). Let A be the actual bridge rows owned at their L group. At any local component vertex of sign L the unowned set is H_v minus A; at sign R it is H_v intersection A. Thus the total objective is its constant fixed-owner rank part plus

  sum_{v:L} w_v rank_v(H_v minus A) + sum_{v:R} w_v rank_v(H_v intersection A).

All terms are submodular on actual row IDs; restriction and complementation preserve submodularity, positive sums preserve it. Exact ordinary value-oracle SFM gives a globally optimal actual common physical owner assignment under the measured certificate. The ranks and physical groups are mechanically verified. No independence across fields or common actual pivot is needed.

## 3. Necessity for ordinary submodularity after per-row binary switches

Consider ANY encoding by one binary variable per two-footprint row (each variable may be complemented). At a local component each incidence is in the unowned set either when its bit is1 or when it is0. The signs of these membership conventions at the same actual group are identical across all fields for that row, and those at its other group are opposite.

Suppose an actual projection matroid fundamental circuit C contains row IDs e and f which have opposite membership signs in some local component. Fix all other actual owner bits so that the unowned local rows, apart from e,f, are exactly S=C minus {e,f}; possible because each row bit separately determines its membership at this endpoint. As C is minimally dependent, the ordinary two-variable rank mixed difference in membership coordinates is -1:

  rank(S+e+f)-rank(S+e)-rank(S+f)+rank(S)=-1.

With exactly one of the two owner bit orientations reversed, this becomes a +1 mixed difference in the owner variables. The associated weight is strictly positive.

Now consider every other local term, including all other fields. If it contains at most one of these two variable IDs, its mixed difference is zero. If it contains both, its group is a common endpoint group of those two actual union pair footprints. It is either the SAME endpoint group as the witnessed term or the other common endpoint if the footprints are parallel. In the same group, the orientation sign of each bit is identical to its witnessed sign regardless of field/component. At the other group BOTH individual signs reverse, still giving opposite signs for the pair. Since an ordinary rank function has nonpositive mixed differences in membership coordinates, opposite signs make each such contribution nonnegative in owner bit coordinates. Thus no cross-field cancellation is possible. All weights positive imply total mixed difference strictly positive, contradicting ordinary submodularity.

Therefore rows in a common fundamental circuit must share the same sign in any submodular encoding. The fundamental-circuit incidence connects exactly each local projected matroid component, so every component vertex must have uniform sign. The per-actual-row shared-owner constraints identify signs across all fields at a group and reverse between its endpoint groups, exactly the DSU/opposite-edge system of section 2. Hence this system must be consistent.

We have proved the iff:

  some per-row binary complement encoding makes the positive weighted uncapped mixed rank objective ordinary submodular
  iff the refined component same/opposite sign system (DSU quotient graph) is bipartite without self-loop.

This uses the effective UNION pair-footprint premise. A row touching more than two groups in union may have more than two owner options, and the shared-endpoint no-cancellation proof does not apply. The iff concerns only ordinary submodularity under these variable switches—no lower bound on other optimization methods, lifted formulations, FPT rank branching or general algorithms. Caps max(rank,const) can be nonsubmodular even in one-field two-group cases as earlier shown. A minimum weighted sum need not satisfy each individual rank budget; the independent simultaneous charged-subspace branch handles those exact budgets if favorable.

## 4. Strict small heterogeneous sign-synchronization control

On three shared singleton anchor groups a,b,c, use the same three actual nonanchor IDs j_ab,j_bc,j_ca. In field F_2 let their normalized rows be a+b, b+c, c (thus j_ca singleton in field2); in field F_3 let them be a, b+c, c+a (j_ab singleton in field3). Each field separately has a pair-footprint path after ignoring singleton-only rows; its local rank component interaction can be colored bipartitely. But for shared ownership the UNION footprints are the full triangle. Each group's incident nonzero projections in each field are parallel (singleton anchor), so any two sharing a field component must obey equal sign; each bridge ties all its occurrences at the same group across fields. Here the DSU classes collapse to the three group classes: a's two bridge IDs share F_3 local component, b's share F_2, c's share in both. Opposite edges form a triangle, so the combined positive weighted objective cannot be made submodular by per-owner switches. This demonstrates why combining independently favorable single-field owner encodings is not automatic. The simultaneous rank-budget branch can still solve small measured budgets. Exact abstract finite-field chart data include identity anchor rows, no native physical target construction or solver hardness claim.

Pure mixed finite-dimensional mathematics. No generic favorable union footprint, sign graph, small budgets/ranks or universal algorithm.
