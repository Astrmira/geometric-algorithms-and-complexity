
# Exceptional order propagation and phase-path dynamic programming for side debt

This independently strengthens the finite necessary role universe and flexible-endpoint side debt for A=a=3,d=2, while leaving the original exact cardinality open. The new checks are finite order/label constraints, not geometric realizability of entire frames. The analytic path augmentation remains an actual geometry statement whenever its input labels come from a real stock.

## 1. Exact total-order consistency in the exceptional label relaxation

All exceptional pairs in an original stock compare by M. Original two-sided separator labels are i,j and all exceptional pairs have distinct labels. For exceptional vertices u,v the possible forward x-direction u->v must satisfy:
1. i(u)<i(v) or j(u)<j(v) (every M edge changes a label in the positive direction);
2. beta(u)>0 and alpha(v)>0 (an M edge would otherwise contradict the zero cap-out or cap-in rank);
3. if beta(u)<=1 then i(u)<i(v), since the M edge is maximal-high by the original forced endpoint fact;
4. if alpha(v)<=1 then j(u)<j(v), since the M edge is maximal-low.

For these tests a symbolic promoted top beta is just a value >1, and low beta is the exact zero/one rank. These rules imply, for example, that a low-alpha exceptional E_T must be first in its own column among exceptional labels, and a low-beta E_S must be last in its own row.

If neither orientation is possible for any pair, reject the inventory. If exactly one orientation is possible, put that forced directed edge in a graph. Reject if its transitive closure contains a cycle. This is an exact feasibility test for a *total order satisfying just these pair predicates*: if the forced graph is acyclic take a topological order, since each unordered pair with no forced edge permits both directions. It does not claim that the resulting order has any physical sector embedding, realizes the other inversion flags, or satisfies convexity. Every true original exceptional inventory necessarily passes it.

## 2. Guaranteed High-to-Low paths need not stay in one column and row

Take the same actual base upper cap endpoints p,q as in the previous flexible-endpoint theorem, with comparable labels i(p)<=i(q), j(p)<=j(q). (For our present i>=j side groups this is automatic.) Consider any subset of exceptional vertices whose labels are within that componentwise interval and can be arranged as a componentwise nondecreasing label sequence. Distinct exceptional labels imply their x-order is exactly this sequence. Include any exceptional base endpoints p,q, and never duplicate them. If p or q is nonexceptional, treat its occurrence at the corresponding end of the label sequence as a virtual joining step.

Between two actual exceptional nodes the edge is M. For a componentwise-increasing label comparison:
- keeping the j coordinate fixed, or having beta(source)<=1, forces membership in maximal-high (and thus a High step), whenever an actual M edge is possible;
- keeping the i coordinate fixed, or having alpha(target)<=1, forces membership in maximal-low (a Low step), whenever M possible.
Both may hold; if neither is forced, the actual middle edge still belongs to at least one family.

For the first virtual joining step p->e, if p precedes the first exceptional, the edge is L/M because the exceptional target has no H incoming. A L edge is a harmless first step before every middle edge. The same guaranteed M classifications apply if it is M. If no M edge with those labels and rank flags is possible, the only valid actual forward joining edge is L, so it is harmless whichever phase is chosen. If the exceptional lies before p, the prior flexible-endpoint proof moves the upper cap endpoint to that exceptional, and eliminates the virtual step from the lower path. The final virtual step e->q is symmetric: possible M/H, H is harmless last, an impossible M means only the harmless H can occur in forward order, and a selected exceptional beyond q simply replaces the endpoint and removes the virtual joining step. An ordinary edge directly between the two base endpoints with no exceptional nodes gives a one-edge cup automatically.

A sufficient condition for a guaranteed actual cup is therefore: use a path of guaranteed High (or phase-neutral virtual) edges, followed by at most one arbitrary M-compatible bridge, followed by a path of guaranteed Low (or phase-neutral virtual) edges. The bridge's actual membership in at least one family suffices; assign it to the final High or first Low phase accordingly. If it is a harmless outer virtual edge, it is at the appropriate end. The path remains a cup upon removing either virtual joining step. It may include much more than the single column/row sequence because low-beta exceptional sources force High edges across columns, and low-alpha exceptional targets force Low edges across rows.

The maximum number m of selected actual exceptional nodes obtainable by this sufficient condition is a short exact dynamic program on at most nine exceptional vertices plus the two virtual endpoints. Orient its candidate arcs by the componentwise increasing labels; place a virtual p first and q last, with ties only between a virtual endpoint and an exceptional of the same label. Put weight one on each actual exceptional node and zero on a virtual endpoint. For an edge where M is possible, its guaranteed High and Low flags are given by the rules above and must increment their corresponding coordinate. A M-incompatible arc between actual exceptional vertices is forbidden; a M-incompatible virtual arc at the appropriate end is harmless as discussed. Compute longest guaranteed-High path weights F[u] from p and longest guaranteed-Low path weights B[v] to q. For every allowable arbitrary bridge u->v, take F[u]+B[v]. Include the pure-phase paths too. The maximum is the desired m for this particular sufficient criterion. Distinct prefix/suffix paths do not repeat vertices because they progress in the same acyclic label order.

## 3. The genuine geometric debt for every such path

The flexible-endpoint proof applies verbatim to the selected subsequence of exceptional vertices, not just the whole column/row union. Indeed all selected labels lie in the componentwise interval from p to q. Any selected exceptional before p has actual H edge to p (reverse M impossible by label order, L impossible from exceptional), and any selected exceptional after q has actual L edge from q. Take the earliest left and latest right exceptions as new cap extrema. The lower path in Section 2, with virtual steps removed where those extrema change, is a genuine cup, and contains the selected exceptional sequence in its actual order. It does not contain any internal nonexceptional base-cap vertex. As before, the upper cap has only the optional exceptional p and q from the side groups, which are extreme points if present. Thus internal vertices are disjoint and the count of the two paths adds to the actual convex polygon size.

Exactly as in the earlier flexible-endpoint derivation, the binary numbers of moved endpoints cancel. With m selected exceptional vertices counted including any exceptional base endpoints,
$$
 \delta_{T_j}\ge m+c^H_j+s_i+c^L_i-\mathbf 1_{i=j}d_j-4.
$$
This is a precise analytic necessary inequality. It needs neither exceptional base endpoint nor a prescribed side of the cap for the selected exceptions. Use the maximum guaranteed m to strengthen the debt.

For the coarse role census, if E_T_j is absent the first actual T_j point has an unknown i label in {0,...,j}; take the **minimum of the guaranteed DP value across every possible i**. This is safer than supposing monotonicity of the phase-DP value in that unknown label. Its alpha value does not affect any outgoing-middle classification and its beta is in the high band. If q is E_S or S its actual second label is known and its alpha high; if only corner L_i vertices are present, the largest second label is the true last vertex and alpha low. These data specify the lower bound on m without assigning the six macro first/last annotations.

## 4. Exact grouped symbolic reduction

The replay starts from the same unexpanded finite role inventory as the earlier debt census. It filters each exceptional assignment by the necessary order consistency of Section 1 and groups the surviving ones by the resulting phase-DP profile, top-presence indicators and E_S labels. S and corner groups are as in the prior flexible-endpoint packet. No nine-vertex physical order type is assumed from the pair-order test. The exact counts are:
- before all these new checks, the base role universe had 418,605,552 overweight remainder signatures and 73,677,746,739 with deficits;
- the exceptional order consistency leaves 210,808,534 remainder signatures, 28,527,068,773 with deficits, 2,740,187,573,376 with both deficits and offsets;
- imposing the stronger phase-path debt as well leaves 146,002,421 remainder signatures, 1,625,780,724 with deficits, and 80,882,344,872 with deficits and offsets.

The surviving existential groups are counted with exact integer multiplicities, including each e-size stratum. The maximum remaining slack e-8 minus the summed lower side deficit is five in this particular relaxation. The residual is still not a physical frame census and is not closed. The aggregation avoids expanded enumeration of the billions of explicit deficit vectors; it is an algebraic finite necessary constraint on every surviving role signature. Stronger pair-order/sector/whole-frame constraints should be applied before any attempted full search.

This packet uses two old results: the original two-sided inversion rank separator and the immediately preceding flexible-endpoint debt proof. The new part is the pair-order consistency characterization, guaranteed phase-path DAG (with virtual endpoint handling and the unknown-i minimum), and the sharper finite counts. No reconstruction of the original stock from a surviving relaxed signature is claimed.

Run node replay.js for the exact finite role counts. This control tests the symbolic combinatorial count, not geometric validity of every output pattern; the actual path arguments in Sections 1–3 are the proofs.
