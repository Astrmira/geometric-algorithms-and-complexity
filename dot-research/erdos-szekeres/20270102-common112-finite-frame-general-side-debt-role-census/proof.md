
# Off-diagonal side debt and exact finite role/deficit census in the weighted H frame

This is an independent necessary-constraint strengthening for the finite large-b weighted frame model of A=a=3,d=2, K=b+2. The entire size bound W=6b-5 is **not proved**; many symbolic candidates survive. The novel all-size debt below uses actual lower and upper chains, and includes all available corner points, not just the old common diagonal corner. The census is a precise finite enumeration of a deliberately relaxed role/label/signature universe and its debt constraint, not a count of physically realizable frames.

## 1. Setup and all-role inventory

Use the earlier actual two-sided separator labels (i,j) and exact original alpha,beta. It gives six nonexceptional H chains with beta>=2, namely three interior I_(1,1), I_(1,2), I_(2,2) (alpha=2) plus three T_j (alpha<=1, j=0,1,2). Write the six lengths b-2-delta_i, delta_i>=0. Remainder E comprises:
- exceptional HH points, at most one per interior slot, alpha 2 or3 and beta>=2. Their symbolic beta is promoted to b in the necessary bounded-frame model; alpha=2 requires original beta=b.
- exceptional low-alpha top E_T, at most one for each j=0,1,2, alpha=0/1, beta=b, i<=j.
- exceptional low-beta E_S, at most one for each i=1,2,3, alpha=3, beta=0/1, i<=j<=3.
- nonexceptional low-beta S, at most one for each i=1,2,3, alpha=2,beta=0/1.
- corner C with alpha,beta<=1, including the optional hinge (0,0). The alive corner (remove that hinge) is a cup of at most four points, consisting of an optional (0,1) point, an increasing cup of (1,1) points, and an optional (1,0) point in that order.

Every exceptional pair comparison is M, so **every label pair is unique across all three exceptional roles**, not only within a role. Consequently there can be at most 9 exceptional points, 3 S and 5 C: e=|E|<=17. The original surplus inequality n>W is exactly sum delta_i<=e-8, therefore in this sharper inventory sum delta_i<=9. For b>=13 all six chains contain at least two points and the macro frame contains at most 29 points. (The earlier proof's 30/10/large threshold 40 are still valid.) None of these counts argues that the actual bound holds.

Some further necessary label facts sharpen the discrete enumeration. An exceptional top with alpha=0 has i=0: it has no L/M incoming edge, and cannot have a special High incoming H because its beta=b. Similarly any low-beta S or E_S with beta=0 has j=3: no H/M out, and no special Low L out to alpha<=1 from alpha>=2. At most one E_T has alpha0, at most one E_S has beta0, and at most one S has beta0; a pair sharing the relevant rank would violate its mandatory L/H/M rank change. For the corner mixed-rank points, (0,1) has i=0 (no High incoming) and (1,0) has j=3 (no Low outgoing). Any two (1,1) vertices compare by M, both maximal-high and maximal-low, so their labels strictly increase in both coordinates in x-order. Every alive corner label pair is distinct, and for any earlier p and later q in that corner, i(p)<j(q) by the old separator. If the (0,1) endpoint occurs, its j is strictly below the j of the next (1,1) vertex (the connecting edge is L/M and Low). Dually the optional (1,0) endpoint has i strictly higher than the previous (1,1) i. All these constraints hold in the original stock; they are not sufficient for existence.

## 2. General H/L cap debt, using all corner vertices

For j=0,1,2 let t_j=1 iff E_T_j is present, and c^H_j be the number of alive corner points of fixed j. For i=1,2,3 let s_i=1 iff S_i present and x_i=1 iff E_S_i present, taking zero at i=0; let c^L_i be the number of alive corner points of fixed i. Let d_j=1 iff an alive corner point has label pair (j,j), else zero.

For any i>=j, the fixed-j H group consists of the actual entire long chain T_j, optional E_T_j, and all c^H_j corner vertices. It is one actual H cap by the separator. The fixed-i L group consists of optional S_i, E_S_i, and c^L_i corner vertices, one actual L cap. The separator orders all distinct H group vertices before all L group vertices. They may share at most one vertex (exactly when i=j and d_j=1; that vertex is the H group's last and L group's first). Concatenate the H and L groups, omitting a duplicate shared vertex. If they are disjoint the cross edge may have any sector; between H and L it still yields a true cap, using their same-sector cap properties. If the L group is empty, just use the H group. Thus a real convex-position cap alone gives
$$
 \delta_{T_j}\ge t_j+c^H_j+s_i+x_i+c^L_i-\mathbf 1_{i=j}d_j-4,
$$
because the cap has at most K=b+2 vertices. This is a simultaneous side debt, applying also if either exceptional endpoint is absent.

## 3. General off-diagonal E_T/E_S lower-cup augmentation

Suppose additionally that E_T_j=p and E_S_i=q are both present for i>=j. Their labels are (i_p,j) and (i,j_q), respectively. Among all exceptional vertices, take the union of the following two finite label sets:
- column j, with first coordinate >=i_p;
- row i, with second coordinate <=j_q.

Order the column points by increasing first coordinate and the row points by increasing second coordinate, counting their intersection only once (possible only when i=j). These labels are componentwise ordered from p to q: every column point has first coordinate <=j<=i; every row point has second coordinate >=i>=j. A reversed x-order would contradict the requirement that each M comparison increments at least one label. All their edges are M since the points are exceptional. Fixed-column M edges are maximal-high (a Low edge would increment j), fixed-row M edges maximal-low. If the two pieces are disjoint, the joining M edge is in at least one of these families, so it can be placed at the corresponding end/beginning of the two blocks. Hence this exceptional path is an actual High-then-Low cup. Let L_(j,i) be its number of edges, namely the cardinality of the displayed union minus one.

The cap in Section 2 has p as its left endpoint (largest beta=b in its H group) and q as its right endpoint (largest alpha=3 in its L group). Its length in edges is
$$
 b-2-\delta_{T_j}+s_i+1+c^H_j+c^L_i-\mathbf 1_{i=j}d_j.
$$
The internal vertices of the exceptional cup and of this nonexceptional-interior cap are disjoint; they use exactly the same x-extreme endpoints. The true convex polygon they form must have size <=b+2. Therefore
$$
 \boxed{\delta_{T_j}\ge L_{j,i}+s_i+c^H_j+c^L_i-\mathbf 1_{i=j}d_j-3.}
$$

This strictly generalizes the earlier coupled diagonal debt (which selected just the HH column/row and at most the shared corner), includes off-diagonal i>j, and charges every available corner point in the two actual side groups. Neither the cap-only inequality nor this cup+cap inequality asserts independent charges across different i: for a given j take their maximum. For the three different j's the inequalities give simultaneous lower bounds on their own three side deficits. The three remaining interior deficits are still nonnegative. Multiple apparent uses of the same corner in alternative polygons are not summed as though disjoint.

## 4. Exact finite symbolic enumeration (not geometric realizability)

The standalone replay enumerates the role/label inventories in Section 1. The six H-chain classes are treated as already present, as is guaranteed for any large-b overweight original stock. This count does not assign their endpoint labels, all pair sectors, triples, or inversion flags. It is a coarse finite necessary universe before the physical frame conditions, intentionally a superset. The enumerated choices include:
- each interior exceptional slot absent or alpha 2/3, every E_T and E_S role absent or any permitted label/rank;
- unique labels across exceptional roles and the restrictions on their zero ranks;
- each S_i absent or any permitted j,beta;
- every chain of alive (1,1) corner labels strictly increasing in both coordinates, either possible mixed-rank endpoint with its required extreme label condition and order, the optional dead hinge, and all stated alive-label restrictions.

There are 418,605,552 such remainder signatures with e>=8 (up to e=17). For a fixed signature of size e there are C(e-2,6) choices of the six nonnegative deficits with sum <=e-8. Including the two rank offsets t_i,s_i>=0 with t_i+s_i<=delta_i for each macro gives C(e+10,18) choices: substitute delta_i=t_i+s_i+r_i with r_i>=0 for eighteen nonnegative coordinates of sum <=e-8. The exact totals before the new debt constraints are 73,677,746,739 signatures including deficits, and 8,261,792,964,284 signatures including deficits and offsets. This is not the total number of all possible finite frame patterns, only the stated role-coordinate portion.

For the debt verification one can group without enumerating those enormous products. Exceptional patterns are grouped by e, the t_j and x_i indicators, and the L_(j,i) values for existing pairs (699 distinct groups). S patterns group by the three s_i indicators (eight groups). Corner patterns group by their total size, C^H and C^L counts and diagonal indicators (200 groups). Multiplicities are exact integers and no distinction affecting Sections 2–3 is lost by grouping. For each combined group, compute each of the three side lower deficits d^*_j as the maximum of zero and all cap-only and cup+cap right-hand sides. Set D=sum d^*_j. If D>e-8 no deficit choice survives; otherwise the number of survivable deficit choices is C(e-8-D+6,6), by translating the three constrained coordinates. For offsets as well, use the product over six deficits of
$$
 \sum_{\delta\ge d^*} \binom{\delta+2}{2}z^\delta
$$
(truncated at degree e-8, with d^*=0 for the three interior classes). Summing its coefficients through e-8 counts exactly the offset choices.

The new debt leaves 371,000,250 remainder signatures, 9,117,657,334 deficit signatures, and 514,510,143,691 deficit-plus-offset signatures in this relaxation. Thus about 87.6 percent of the former deficit universe and 93.8 percent of the former offset universe are rejected without assigning any new pair sectors or triples. The residual is still far too large for blind expanded enumeration; actual frame constraints and stronger symbolic algebra are the appropriate next step. In particular the surviving examples in this count are abstract label assignments, not alleged counterexample coordinates.

The replay reports every e-stratum independently, uses only exact integer arithmetic, and includes the uncoupled counts to cross-check that aggregation preserved multiplicity. Sections 2–3 are the analytic all-size proof of the debt; the finite census does not replace that proof. No implication from a surviving symbolic signature to geometric realizability, or to failure of the original bound, is asserted.
