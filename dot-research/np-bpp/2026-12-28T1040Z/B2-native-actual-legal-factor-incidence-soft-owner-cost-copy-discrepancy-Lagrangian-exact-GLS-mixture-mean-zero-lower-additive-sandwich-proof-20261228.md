# Exact Lagrangian lower for legal actual owner-factor copy states

2026-12-28 C7. Compact lower certificate extending the earlier exact legal soft-cost owner-factor response DP and additive sandwich. Uses standard finite LP duality and GLS rational strong separation/optimization (previous exact support-face proof cited); NAV prior local profile conflict/load LP adjacent but not this convexification of globally retained legal states. No generic dual gain or integrality.

## 1. Complete legal soft response states

Keep verified actual original row owner factors (disjoint, or rational fractions summing to1 for each original row), class-literal representation preserving every true exact target, actual private/shared class ownership, deleted incidence set E', retained width w. Use previous COMPLETE local soft cost response F_B(pattern,q), where q is exact original selected weight of that factor's private actual material classes, cost is min weighted original even-row D count over those private phases, with actual attaining witness. One may instead choose true nonexact-row indicator Q cost, below. Exact response for all full b,q necessary, not a partially sampled table. Explicit patterns or verified aggregate f_B(product,q) with polynomial finite state and exact private witness routines as before.

Each finite relaxed state z contains global shared bits, full copied local patterns agreeing on retained incidences, private weights q_B and attaining private witnesses. Its legality is TRUE original weight as before:

    W = fixed constant weight + sum_shared class actual literal weights
                    + sum_B actual private weight q_B <= N/3.

Never count a virtual copied shared phase as an additional material. Let c(z)=sum_B F_B(b_B,q_B) be its local owner-weighted cost; in [0,N], rational when fractional rows. Let d_e(z)=global_bit_c−local_copy_e on each deleted incidence e=(B,c), giving d∈{-1,0,1}^m. Z is the finite actual feasible LEGAL relaxed state set, possibly empty. Complete response may store only one minimizing private witness per pattern and q: neither d nor W depends on which witness with that same q, so discarding higher-cost alternatives cannot hurt minimum costs or mean-d convexified lower.

Every original class-consistent LEGAL physical word maps to a relaxed state by aligning all local copies and choosing its actual private weights, with d=0 and c no greater than its original cost. Conversely any relaxed state with d=0 backfills one true original class-consistent legal word, all owner fractional costs sum exactly to original cost, so c equals actual cost. Thus true restricted legal optimum OPT_C equals min{c(z):z∈Z,d(z)=0}, infinity if none. Identity class bank gives unrestricted original legal optimum; target-only aliases do NOT preserve arbitrary near optima, so general lower applies only OPT_C. Every exact target still included by premise.

## 2. Exact Lagrangian optimization oracle

For any rational mu∈Q^m use previous legal-weight resource incidence DP minimizing

    c(z)+mu·d(z) over z∈Z.                                          (1)

Add the shared global contribution (sum deleted incidence mu_e at that class)*bit at its forget, factor forget cost F_B(full pattern,q)−sum its deleted mu_e*copybit, along with actual private weight resource q; true shared material weight counted once and constant weight once. For explicit local menu patterns these terms given. For implicit finite aggregate f_B(product,q), fold deleted copy choices keeping min −sum mu_e*copybit per reachable product, with backpointer; at factor forget choose product and q jointly with f_B. Since local cost response depends exactly on full aggregate and q, keeping one mincopy witness per aggregate product suffices even across different q. Retained product states/join exact, legal cumulative weight s integer bounded by N as previous theorem. Signed rational costs exact; reconstruct minimizing z, actual cost and discrepancy.

Thus polynomial-bit oracle (1) runs K^O(w+1) poly(input,N, mu bits, actual witness time), for polynomial explicit state/monoid size K, fixed w etc. No arbitrary high-rank weighted codeword optimization. If Z empty already no original class-consistent legal word and no exact target.

## 3. Dual LP over all actual relaxed states

For nonempty Z, consider finite (possibly exponentially many inequalities) rational polyhedron

    R = { (mu,t) : t <= c(z)+mu·d(z) for every z∈Z },

maximize t, mu unrestricted. Feasible at (0,0) since c>=0. Equalities for copies are NOT assumed in every state. This is a standard Lagrangian dual for mean copy consistency.

Exact strong separation: for query (mu,t) call oracle (1); if its attained value below t, return violated inequality t−mu·d(z)<=c(z) for this actual witness z. Otherwise all inequalities hold. Coefficients of mu/t in {-1,0,1}; RHS c(z)∈[0,N] exact original local weighted cost, common denominator dividing product of supplied original owner coefficient denominators (polynomial total bit length). Thus a known polynomial per-row encoding bound, so R is well-described rational polyhedron in m+1 dimensions, even unbounded and/or lower-dimensional. Apply standard Grötschel–Lovász–Schrijver exact rational strong separation to strong optimization, including unbounded distinction, as cited and checked in previous minimal-face proof: GLS *Geometric Algorithms and Combinatorial Optimization* 2nd ed., Rational Polyhedra, DOI https://doi.org/10.1007/978-3-642-78240-4 ; primary author exact equivalence and bit scope in Grötschel–Nešetřil section 11 https://www.zib.de/userpage/groetschel/pubnew/groetschel-nesetril.pdf . Polynomial-dimensional/facet encoded oracle calls and rational bit arithmetic, no approximate subgradient method. Each separation oracle is exact polynomial-bit DP above.

For interpretation take the finite LP on probability masses p_z>=0,

    minimize sum_z p_z c(z)
    subject to sum_z p_z=1, sum_z p_z d(z)=0.                         (2)

If (2) feasible, it is bounded and attains optimum (finite simplex intersection). Its LP dual is exactly max t on R after sign convention for multiplier mu. Standard finite LP strong duality gives exact attained value L*=min expected local cost under mean discrepancy zero. This is a mixture over the WHOLE actual retained legal state space, not merely independent factor marginal feasibility. No claim mixture itself is a true exact/near physical assignment.

If (2) infeasible, 0∉conv{d(z):z∈Z}; strict separation by some mu makes min_z mu·d(z)>0. Scaling mu makes lower objective unbounded above since c>=0, so R's objective unbounded. Conversely unbounded excludes (2) by weak duality. Hence an exact unbounded result means no class-consistent original legal word (any would have actual d=0) and thus no exact target. This is stronger than an unspecified solver failure; require exact detected unboundedness or independent mean feasibility certificate, no NO on cap/time failure.

## 4. True lower and prior upper sandwich

For feasible convex mean, any actual original class-consistent legal word supplies one state with exact d=0 and cost <=its original cost. Therefore

    L0 <= L* <= OPT_C,

where L0 is previous unconstrained relaxed min c at mu=0. Positive L* sound original exact NO when true targets preserved (their cost0). For even-row D local cost, prior actual legal backfill of a state attaining L0 has D_actual<=L0+P_deleted, where P_deleted exact original row-touch payment (fractional owner sum if overlap; all paid original copies changes bounded). Combining yields exact measured stronger additive sandwich

    L* <= OPT_C <= D_actual <= L0+P_deleted <= L*+P_deleted.

No necessity to backfill the convex mixture or optimizers of nonzero multipliers; use ordinary legal primal response optimizer. Outside identity/full legal domain class representation, L* is ONLY lower for restricted optimum, not unrestricted arbitrary legal D.

If instead c is weighted local Q (nonexact count1 violation), same analysis gives L*<=restricted legal Q optimum. For actual legal native word, write q_j number rows count j; 3W<=N implies q0>=q2+2q3, so Q=q0+q2+q3<=1.5(q0+q2)=1.5D (indeed q3<=q0/2). Hence D>=2Q/3 for each legal word; lower 2L*/3 applies to class-restricted legal D, or unrestricted if identity/domain-complete representation. Q local cost0 corresponds exactly hard count1 local rows; D local cost0 only parity, not necessarily exact before consistency. Do not confuse them.

If L*=0, there may only be nonnegative convex combination of legal relaxed states with opposing discrepancies; no actual d=0 or zero-cost physical assignment follows. If input class bank identity, complete costs efficient, measured retained width and state sizes favorable, this gives polynomially computed exact lower certificate on unrestricted original legal optimum, but no generic positive gap/cost gain. No generic factor acquisition or convex integrality.

No new raw stock; standard LP duality and GLS oracle credit; independent audit requested.
