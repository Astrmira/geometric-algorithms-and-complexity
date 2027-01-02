# Unbounded local-to-global obstruction arity for fixed-coordinate realizations

## Theorem

For every integer m>=3 there exist two rational general-position old stocks P0,P1 with 9m identically labeled points and identical full old rank-three chirotopes, and a rational full realization P1 union {x_0,...,x_(m-1)} in general position, such that:

1. Let its full chirotope on all 10m labels be T. Each new label has a well-defined old-pair sign row, specifying a nonempty open arrangement cell of the fixed old configuration P0.
2. For every proper subset I of the m new labels there is a **simultaneous** rational realization of the entire restriction T|_(old union I) with the old coordinates exactly P0. In particular all actual pairwise cell/side-state tests pass, and all proper subsets of any fixed number of new labels pass.
3. There is no real simultaneous realization of all m new labels of T with the old coordinates fixed to P0, even though the complete abstract rank-three order type T is itself genuinely realizable (with P1).

Thus no bound independent of stock size on the number of new labels tested at once suffices for fixed-coordinate extension realizability, even under completely realizable abstract order-type data and actual realizability of every proper new-label restriction. The obstruction has linear old-label overhead (9m). It concerns relative fixed-coordinate realization, not nonstretchability of the full abstract order type and not any no-heptagon or special hull/gate property.

## 1. Generic centers and anchor choices

Choose rational centers c_i in R² for i modulo m, in positive angular cycle around the origin, with det(c_i,c_(i+1))>0. They can be selected in an open neighborhood of the vertices of a regular m-gon about the origin. Choose them generically subject to that open condition. Write v_i=perp(c_i)=(-c_iy,c_ix), and define old anchors
a_i=2c_i-c_(i+1).

We need these finite strict generic conditions:
- all center triples noncollinear, and distinct centers have distinct radial lines and do not lie on each other's affine perpendicular lines (the latter is the line through c_i perpendicular to c_i);
- anchors do not lie on any of these 2m radial/perpendicular lines;
- all anchor triples are noncollinear, no line through two anchors contains a center, and an anchor a_i lies on no center-pair line except its designated consecutive edge c_i c_(i+1).

The exclusion loci are genuine nonidentically-zero polynomial equalities. For the determinant conditions on centers and anchors this follows especially transparently by regarding a center as coefficient vector e_i and anchor as 2e_i-e_(i+1) in the space of independent center coordinates. Each such vector has sum one. A three-way determinant is identically zero precisely if the three coefficient vectors are affinely dependent. All center triples have independent vectors; one anchor and two centers can be dependent only at its designated pair; two distinct anchors and one center cannot be dependent (two cyclic supports share at most one index, and the exclusive-support coefficients cannot both disappear to create a unit vector); three anchors are linearly independent since the cyclic matrix 2I-S is invertible. The radial determinant conditions and perpendicular dot-product conditions are also not identically zero: a free center coordinate in an anchor's two-term expression can vary to change them, and the same fact is immediate for distinct centers. Therefore a finite union of proper algebraic zero loci cannot cover the nonempty open angular region. Density of rationals yields the required centers.

## 2. Eight old guard points per center

Use coordinates (s,t) relative to the positive basis (c_i,v_i): a point is s c_i + t v_i. Fix U=3^m, a small positive rational delta, eta=delta²/100, and
s_min=1/(1+U delta), s_max=1/(1+delta).
We require each target new cell at c_i to be contained in the strict rectangle
s_min < s_i < s_max,   -eta < t_i < eta.
Use four boundary lines, each specified by two old guard points:
- the upper line t=eta, at radial parameters r_1,r_2>1;
- the lower line t=-eta, at radial parameters r_3,r_4 with r_1<r_2<r_3<r_4;
- the inner radial cap s=s_min, at transverse parameters q_1,q_2>1;
- the outer radial cap s=s_max, at q_3,q_4 with q_1<q_2<q_3<q_4.

Together with the m anchors there are 9m old points. The actual row signs against these four pairs force the displayed rectangle exactly on their constraint sides, even if the full arrangement cell is a smaller polygon.

We must ensure intended new points share their complete old-pair row, not merely the four wall signs. As delta tends to zero, each group of four radial-wall endpoints lies along the radial line through c_i, and each group of four cap endpoints lies along the perpendicular line through c_i. The 2m limiting group lines are distinct; they contain no other center or anchor by genericity. Choose the eight scalar parameters per center generically in their open prescribed ordering ranges. This can be done one at a time, avoiding finitely many parameter values: each incidental line through previously chosen points or through a center and a previously chosen point meets the current group line in at most one point, unless it is the same group line. Endpoints from other groups and anchors are excluded from this group line; exclude also intersections with every other group line and every center-pair line. Thus at the limit the only old collinear triples are within a single guard group of four, the only old pair lines passing through a new center arise from the intended group lines of that center, and no guard point lies on any center-pair line. The previously excluded anchor coincidences cover the finite initial configuration before this selection. All parameters can remain rational.

For every sufficiently small positive delta, old GP follows: within a four-point group, the two endpoints on each of two distinct parallel lines ensure each triple is strictly noncollinear; every other old determinant has a nonzero limit. The row signs are constant throughout each center's thin rectangle. For guard pairs from its own radial group, the only nonboundary lines join an upper endpoint at s=r_a to a lower endpoint at s=r_b>r_a. At s<s_max<1<r_a those joining lines lie strictly above eta, so they cannot cut the rectangle. Analogously a cross-cap line from s_min at q_a to s_max at q_b>q_a has s<s_min at t<q_a, so it also cannot cut the rectangle. Boundary pairs trivially miss the open interior. For any other old pair line, the limiting line does not contain that center, so its sign is constant throughout the shrinking rectangle by continuity. This includes all lines involving anchors.

## 3. P0, P1 and a complete true target table

Let P0 be the anchors a_i and the just described guard points. Let P1 have the same guard points, and move each anchor to
a'_i = a_i + K_i delta perp(c_(i+1)-c_i),
where a positive constant K_i is chosen to satisfy
K_i |c_(i+1)-c_i|² > 4 det(c_i,c_(i+1)).
For sufficiently small delta, all old triples involving any anchor have identical strict signs in P0 and P1 because their limiting determinant is nonzero. Triples with only guards are unchanged. Likewise all old-pair rows in the respective small rectangles agree between the two configurations. The lines involving shifted anchors have nonzero determinant at each limiting center; the remaining lines are fixed.

Define the new target points in P1 by x_i=c_i/(1+2 delta). This puts them strictly inside all their rectangular bounds, since U>2. For a point pair on the corresponding radial axes written x_i=s_i c_i, x_j=s_j c_j, set u_i=1/s_i-1 and u_j=1/s_j-1. For j=i+1 modulo m the following exact determinant identity holds:
det(a_i,x_i,x_j)=det(c_i,c_j) s_i s_j (u_j-2u_i).
Indeed expand the determinant with a_i=2c_i-c_j to obtain det(c_i,c_j)(s_i s_j+s_i-2s_j).
For equal u_i=u_j=2 delta this is strictly negative; moving the anchor adds K_i delta s_i |c_j-c_i|², strictly dominating the negative term by the choice of K_i. Hence the target table T contains
chi_T(a_i,x_i,x_(i+1))=+ for every cyclic edge.
Any other old point's determinant on any new pair is nonzero in the limit, because no undesignated anchor or guard lies on that center-pair line; all-new triples have nonzero limiting determinants by genericity. All old/new rows, all old/new pair triples, and all-new triples of P1 plus the target new points are thus strict. T is a genuine GP order type with the required old chirotope.

## 4. Every proper new restriction is physically realizable with P0

Let I be a proper subset of the cyclic new labels. The directed edges i->i+1 for which both endpoints belong to I form disjoint directed paths, possibly isolated vertices. They cannot contain a cycle because at least one label is absent. Along each path assign increasing rates
u_i=(3/2) delta · 3^r,
where r starts at 0 at the initial endpoint and increases by 1 along that path. Because the path length is at most m-2, delta<u_i<U delta. Place each new point in P0 at the rational axis position c_i/(1+u_i) (t_i=0).

Every retained cyclic anchor test is positive by the exact identity: u_(i+1)=3u_i>2u_i. Every other two-new/one-old triple has a nonzero limiting determinant and matches the target when delta is sufficiently small. Every old-pair row matches by the constant-row/unchanged-sign argument, and every all-new triple matches by its nonzero limit. These claims hold uniformly for this finite set of labels, or directly for all choices since u_i lies in a fixed O(U delta) band with U fixed for a given m and all points tend to their distinct centers. This proves simultaneous realization of the full restriction T|_(old union I). In particular it suffices to verify the m maximal proper subsets; all smaller restrictions follow by point deletion. This is much stronger than pairwise independent feasibility.

## 5. A cyclic inequality prohibits the full simultaneous realization

Suppose all m new points matching T could coexist with old coordinates P0. Their matching four boundary guard-pair signs force x_i=s_i c_i+t_i v_i, delta<u_i=1/s_i-1<U delta, and |t_i|<eta exactly (regardless of any additional arrangement cell constraints).

Put M=max_i ||c_i||_infty. Each anchor has infinity norm at most 3M. Since 0<s_i<1 and ||v_i||_infty<=M, the perturbation of the ideal radial determinant at edge i->j satisfies the elementary bound
|det(a_i,x_i,x_j)-det(a_i,s_i c_i,s_j c_j)| <= 16 M² eta + 2 M² eta².
Indeed each of the two linear cross-terms is bounded by (2 M)(4 M) eta, and the quadratic cross-term by 2M² eta².
Let D_min=min_i det(c_i,c_(i+1))>0 and
epsilon=(16M² eta+2M² eta²)(1+U delta)² / D_min.
Since eta=delta²/100 and all other constants fixed as delta tends to zero, choose delta small enough that epsilon<delta, in addition to the generic sign stability conditions above. The desired positive anchor sign in T, together with the ideal identity and s_i s_j>(1+U delta)^(-2), implies
u_(i+1) - 2u_i > -epsilon
for every i. Sum all m inequalities. Their left side is -sum_i u_i, strictly below -m delta, whereas the right side is -m epsilon > -m delta. Contradiction.

This exclusion is analytical and applies to arbitrary actual real coordinates in the full prescribed arrangement cells, not just to the radial witness paths or numerically sampled positions. No abstract oriented-matroid sign inconsistency is used: P1 proves T fully realizable.

## 6. Exact controls and scope

The three coordinate files case3.json, case4.json, case5.json instantiate independent examples with m=3,4,5, respectively 27,36,45 old points. They contain both entire old coordinate stocks, one full target realization on P1, and actual simultaneous coordinate witnesses for every single-new deletion on P0. A common positive integer scale clears all denominators. The verifier independently checks exact coordinate formulas for anchors, guards and path witnesses; strictness of every old, full and proper-subset determinant; equality of every target-restriction sign; all cyclic target anchors positive; and the exact rational epsilon<delta bound. Total 221,688 strict determinant checks. No floating feasibility, SAT solver, or approximate optimizer is used. The proof of arbitrary m is analytic and not extrapolated from the small controls.

These examples do not establish unbounded obstruction arity for a fixed number of old points: here old size increases linearly with m. Nor do they impose a no7 condition, a six-hull opposite-gate model, or arbitrary ES extremality. The conclusion addresses the independently important fixed-embedding extension problem, and explains why even a perfectly solved physical pair graph and complete realizable abstract order type cannot by themselves certify global coordinate feasibility.

Run `python verify.py` in this artifact directory with standard Python. The optional deterministic generate.py discovers generic integer centers and rational parameters and emits the exact witnesses; it is not needed for verification.
