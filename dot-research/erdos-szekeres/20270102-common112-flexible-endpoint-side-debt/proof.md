
# Flexible exceptional endpoints: a side-debt inequality without exceptional endpoints

This strengthens the preceding off-diagonal cap/cup debt in the A=a=3,d=2 actual common-half-window table. Neither E_T nor E_S need exist. More importantly, exceptional points outside the base side groups are not assumed to lie between their endpoints. Their possible positions are resolved by moving the upper cap extrema; the resulting contribution to total convex size is independent of which side they occupy. The original exact count remains open.

## 1. Setup and selected labels

Use all definitions and actual separator facts of the preceding finite role/side-debt packet. Fix j=0,1,2, i>=j, and assume the fixed-j H group (which includes the long T_j chain) and fixed-i L group are both nonempty. Their union is an actual cap, with at most the one shared corner at i=j. Let p be its first point, in the H group, and q its last point, in the L group. In the large-b overweight application the T_j chain has at least two points, so p<q always. The H group counts b-2-delta_(T_j) nonexceptional high vertices, optional exceptional top t_j, and c^H_j alive corner vertices. The L group counts optional S_i (s_i), E_S_i (x_i), and c^L_i corner vertices.

Let i_p be p's first label, j_q be q's second label, so p is labeled (i_p,j) and q is (i,j_q). Select the exceptional vertices in the union
$$
 U=\{e:J(e)=j,\ I(e)\ge i_p\}\ \cup   \{e:I(e)=i,\ J(e)\le j_q\}.
$$
Every selected label lies in the componentwise interval from p's label to q's label since i_p<=j<=i<=j_q. Let m=|U|. This union contains p if it is exceptional, namely whenever t_j=1; similarly it contains q whenever x_i=1. The other exceptional points in U are different from every vertex of the two base groups: the only exceptional vertex of the fixed-j low-alpha H group is E_T_j if present, and the only exceptional vertex of the fixed-i low-beta L group is E_S_i if present.

All exceptional points compare by M and have unique label pairs. Thus the selected column in increasing I, then selected row in increasing J (omitting a common intersection), is their actual increasing-x order. The column steps are High, row steps Low; the one possible disjoint connector is M and belongs to at least one of the two families, and can be assigned to the appropriate phase. Therefore the selected exceptional sequence is itself a cup.

## 2. Genuine exterior points bought on the cap, rather than thrown away

There is a useful dichotomy for a selected exceptional e even when it does not lie between p and q in x-order.

If e<p, the actual edge e->p cannot be M, because both labels of e are >= those of p, and every M comparison strictly increments at least one label in its forward order. It cannot be L because an exceptional point has no outgoing L edge. Hence it is H. If e>q, the edge q->e cannot be M for the opposite label comparison, and cannot be H because an exceptional target has no incoming H edge. Hence it is L.

If any selected exceptional lies strictly before p, use the earliest one as new left endpoint P; otherwise let P=p. If any selected exceptional lies strictly after q, use the latest one as new right endpoint Q; otherwise Q=q. In either case the original base cap extends to a genuine cap P,...,p,...,q,...,Q by the H/L dichotomy. Let l,r be the two binary indicators of these endpoint replacements. They cannot be one at an already exceptional base endpoint: an exceptional p has no incoming H and an exceptional q has no outgoing L. Thus l<=1-t_j and r<=1-x_i.

Take the lower path from P through all selected exceptional points in their actual x-order to Q, adding p or q only if still used as an extreme endpoint and not already exceptional. This is a true cup. To verify the potentially new joins:
- If P=p is nonexceptional, its edge to the first selected exceptional is L or M (no H incoming to exceptional). If the first point lies in the column, a middle edge keeps j fixed and is High. If there is no column point and the first point is in the row, the edge may be High or Low but the remainder of the row is Low; either phase is compatible. L always prepends a cup.
- If Q=q is nonexceptional, the last selected exceptional to q is M or H (no L outgoing from exceptional). A last row point gives a Low middle edge by fixed i. If there is only the column, its preceding block is High, so either phase of the last middle edge works. H always appends a cup.
- These cover singleton selected sequences too. If a base nonexceptional endpoint was replaced, there is no corresponding joining edge on the lower path. The pure exceptional column/row path was already a cup. If U is empty the lower path is the direct chord pq.

The lower path's internal exceptional vertices are distinct from all internal vertices of the base H/L cap. If p or q was moved off the extremes, it was nonexceptional and is not on the lower path; if still used it is a shared extreme only. Hence the two paths have no common internal vertex. Their genuine common-extrema convex polygon has cardinality
$$
 \begin{aligned}
 &\big(b-2-\delta_{T_j}+t_j+c^H_j+s_i+x_i+c^L_i-\mathbf1_{i=j}d_j\big)-1+l+r\\
 &\qquad +m+1-t_j-x_i-l-r\\
 &= b-2-\delta_{T_j}+c^H_j+s_i+c^L_i-\mathbf1_{i=j}d_j+m.
 \end{aligned}
$$
The second line is the edge count of the lower cup: all m exceptional points, plus each original nonexceptional endpoint still at an extreme, minus one. Thus the effects of the left/right replacements cancel exactly. Comparing with K=b+2 proves
$$
 \boxed{\delta_{T_j}\ge m+c^H_j+s_i+c^L_i-\mathbf1_{i=j}d_j-4.}
$$

When both base endpoints are exceptional this recovers the preceding generalized debt because m=L_(j,i)+1. The novelty is that it works with *neither* exceptional endpoint, and it charges selected exceptional points regardless of where their x-positions are. One must not insist that all of them lie between p,q; such a restriction would miss the exterior-extension mechanism. The complement of the selected set is not being charged by this one inequality.

## 3. Conservative finite reduction of role signatures

The earlier symbolic role census did not assign macro endpoint labels. To use the new inequality without expanding the enormous finite universe, make the following lower estimates for m:
- If E_T_j exists, p's label is that actual marked role. Otherwise p is the first point of T_j; use i_p=j, the largest possible value (so fewer exceptional column points are selected than with its unknown actual i_p).
- If E_S_i exists, q's second label j_q is its actual role label. Otherwise if S_i exists, q=S_i and use its label. Otherwise if the L group is nonempty, it consists of corner points of fixed i; its last point has largest j label, since their L edges are special Low edges, strictly increasing j. Use that maximum. If the L group is empty no endpoint-q debt is formed (the older cap-only bound still applies).

This gives a purely discrete lower bound on m for each i>=j and nonempty L group, directly from the exact remainder roles already enumerated. It is safe because the column count decreases as the lower threshold i_p increases, and the row count increases with its upper threshold j_q; the selected union intersection likewise only disappears when a selected point disappears. In particular no arbitrary choice of a physical H chain endpoint was substituted into the actual proof.

Group the exceptional inventories by their total size, the presence/actual labels of E_T,E_S, and all the resulting conservative m counts as functions of j,i,j_q. Group the S inventories by the actual second labels of their present vertices, and the corner inventories by the same earlier counts plus the maximal j of each fixed-i group. The independent exact count of base signatures is identical to the preceding packet; for each combined group impose the maximum of the earlier cap-only bounds and the above flexible-endpoint debts. Translate the three side deficit lower bounds as before, and use the same exact truncated generating functions for offsets.

The finite counts remain a relaxation. Surviving role signatures are not proposed actual point coordinates. The analytic inequalities are all-size valid in the original table and can be used as short constraints without enumerating every coordinate assignment.

Native exact enumeration: 1632 exceptional ×24 S ×200 corner grouped pattern types. From the same 418,605,552 coarse overweight remainder signatures, 334,659,161 survive the new constraints; from 73,677,746,739 deficit signatures, 4,620,855,599 survive (previously 9,117,657,334), and from 8,261,792,964,284 offset signatures, 269,044,494,182 survive (previously 514,510,143,691). The maximum remaining excess slack e-8 minus the sum of necessary side deficits decreases from six to five in this relaxation. All strata are emitted in the exact native JSON. Run node replay.js. No theorem of physical realization or complete exclusion is inferred.