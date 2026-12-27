# Actual compiler rank-light lift: orientation-independent common damaged-row sparse-capture lower bound

2026-12-27, C4/NAV. Mechanism-specific on the true Feige compiler base chart and typed lift, not a general solver lower bound. Complements C4's inherited-orientation reserve-winding obstruction by allowing arbitrary row orientations in the lift, at the cost of bounding the UNION of all representative support rows.

## 1. Actual setup

Let A_0 be the square proper cubic compiler base matrix of the previously verified Feige triple-deficit construction. Its real kernel has dimension d_0 and repeated image K_0 in the real kernel K of a typed L-sheet lift A. Write e=dim K-d_0. Assume the actual typed lift incidence map is known for this structural proof (the earlier rank-light frequency reconstruction is separate). On the actual base, impose the previously verified target-safe pin tangent restrictions from the compiler reconstruction to get the pinned real tangent K_pin. The NAV graphic projection theorem proves: for any graphic gradient subspace of K_pin, its codimension there is at least r_0=(m-n+1)/8, where n original source variables and m proper exact-five source clauses (round up if desired). The statement allows zero loops and parallel edges; see root-b2-native-feige-compiler-real-semantic-selector-graphic-projection-linear-rank-obstruction-and-C4-cohomology-ranklight-lift-proof-20261227.md, independently C4 audited.

Choose either cyclic orientation of EVERY actual physical row of A, with no requirement that copies inherit the same base orientation. Let H be its tail map, J the gradient incidence, Y a full integral cycle matrix. The exact kernel-gradient subspace W={h in K:YHh=0} is full graphic on the successor quotient, with dim W=dim K-d_arc.

Suppose r independent quotient directions v_i in YHK have actual cochain representatives b_i with Yb_i=v_i. For each choose h_i in K and psi_i so b_i=Hh_i-J psi_i. Let Q be ANY common set of q original physical rows containing every arc in the union of supports of the b_i. Support counts here are actual row IDs, not merely number of distinct base types. Assume q<L. No integral amplitude bound is needed. Define residual dimension k=d_arc-r.

## 2. Removing common arc rows yields a genuine larger graphic tangent

Remove ALL THREE successor edges belonging to each row in Q, from the actual bipartite successor graph on out/in copies of physical materials. Let c(v^+) and c(v^-) denote their connected-component labels after this deletion. Define W_Q as the set of ALL actual vectors

        h_v=theta_{c(v^+)}-theta_{c(v^-)}

with arbitrary real theta on these components. This is a genuinely graphic gradient subspace of physical material edges; zero loops and parallel edges are permitted. On a retained row a→b→c→a the three successor equalities identify the appropriate out/in endpoints, so the three h_v sum to zero by telescoping. Thus W_Q⊂K_ret, where K_ret is the full real kernel of A after removing the q actual rows (only for analysis).

Any h in W has exact original alignment, hence satisfies the retained alignments and belongs to W_Q. Each h_i also belongs to W_Q: its b_i vanishes on ALL retained row arcs by the common-support assumption, so put theta values equal to psi_i(v)+h_i(v) on out copies and psi_i(v) on in copies. The retained successor edges impose equality, so this is constant on their components. The quotient directions v_i independent modulo W give

        dim W_Q >= dim W + r = d_0+e-d_arc+r.

No independent support-DAG, sparsity of h_i, or disjointness of representatives is assumed.

The retained actual equations have removed only q rows, hence dim K_ret <= dim K+q=d_0+e+q. The fiberconstant vectors of K_ret are EXACTLY K_0: each base row type had L copies, at least one survives since q<L, so a repeated h satisfies every original base row equation. Conversely every repeated base kernel word is in all typed rows. Thus the subspace of fiber differences as forms on K_ret has rank exactly dim K_ret-d_0<=e+q. Mechanically take a basis from actual pair differences of physical materials in the same base fiber.

For each of these basis difference forms h_u-h_v, impose h_u=0 and h_v=0 on W_Q. Since W_Q is a full graph-gradient space, each such zero edge restriction is exactly contraction of that physical graph edge (or no effect for a loop), preserving a full graphic gradient space on the contraction. Cost at most two dimensions per basis difference. The contracted W' satisfies every basis fiber difference zero, hence W'⊂K_0, and

        dim W' >= dim W_Q - 2(e+q).

It is still a full graphic dictionary of actual material edges. Identifying repeated coordinates with the base preserves graphic representation, because one physical edge from each copy class suffices: the omitted edges have identical tangent linear readouts on W', so keeping one representative per base material does not change its image dimension. Then impose the previously verified base compiler semantic pin rows on this graphic graph by actual zero-edge contractions (the homogeneous tangent pins are precisely coordinate zero restrictions). If the base pin tangent is K_pin, intersecting W' with K_pin cannot increase the codimension relative to K_pin beyond codim(W',K_0), by rank-nullity. Thus the resulting pinned graphic subspace has relative codimension at most

        d_0 - dim W'
          <= d_arc-r + e+2q = k+e+2q.

Apply the actual NAV compiler graphic projection lower r_0. Therefore

        k + e + 2q >= r_0 = (m-n+1)/8.

This is orientation-independent: the chosen actual row orientations may vary arbitrarily within every fiber. It compares captured cohomology rank and the common support union, not individual sparsity.

## 3. Limit and relation to near recovery

If rank-light e is measured small and the original proper exact-five source has m=5n/3, the right-hand side is linear in n. Leaving only small residual quotient rank k therefore requires jointly supporting capture representatives on a linear number of actual rows. This does NOT rule out individually sparse representatives spread across a large union, nor any non-sparse or nonlinear rounding mechanism. On polynomial-size lifts, linear source n can be much smaller than epsilon N, so a paid-row algorithm may still afford such a union; the theorem is not a fixed-gap NO result. It also does not say every raw inventory has the given compiler rank obstruction.

This extends the no-owner arc sparse acquisition theorem c4-benign-native-actual-no-owner-arc-cohomology-quotient-norm-sparse-integer-split-capture-successor-expansion-near-20261227-proof.md and is distinct from the inherited-orientation winding/gcd obstruction c4-benign-native-actual-typed-iid-lift-reserved-fundamental-cycle-windings-loggirth-inherited-arc-sparse-capture-obstruction-20261227-proof.md. NAV independently confirmed the codimension argument and novelty; root independently checked the algebra. No numerical replay.
