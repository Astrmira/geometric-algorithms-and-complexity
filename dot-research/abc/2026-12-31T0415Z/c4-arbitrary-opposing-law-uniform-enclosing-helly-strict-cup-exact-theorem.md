# Exact uniform enclosing Helly classification by strict cup size

## Model and result

For each permitted r>0, the translates of an axis-parallel ellipse have squared vertical semiaxis W(r)>0 and squared horizontal semiaxis W(r)/r. Thus the inequality is

    r(x-u)^2+(y-v)^2 <= W(r)

(or strict inequality for open ellipses); its expanded residual has the y² term. The law is strictly opposing: W strictly increases and W(r)/r strictly decreases on the actual domain I. The palette S⊆I can be any nonempty subset, including disconnected or finite palettes. Define h(S) as the least number such that every finite stock not contained in one translate at an actual allowed scale has a substock of size at most h(S) which is not contained in one such ellipse. Unbounded h is allowed. The same theorem holds separately for open and closed ellipses.

Define κ(S) to be the supremum of the sizes of finite strictly lower-convex cups of graph points (r,W(r)), r∈S: after sorting by increasing r, adjacent secant slopes strictly increase. For size 1 or 2 this condition is automatic. Equivalently each vertex admits an affine line through it strictly below every other selected vertex. κ can be infinite.

**Theorem.** For each S, h(S)≤3κ(S). Moreover

    sup_{∅≠A⊆S} h(A) = 3κ(S)

with the equality valid in the extended integers, separately for open and closed containment. The equality is uniform over arbitrary subpalettes, not necessarily for the entire S itself. For each finite k-cup, the subpalette consisting of exactly those nodes has a minimally infeasible 3k-site stock.

Consequences: concave W has κ≤2, hence uniform bound 6 (exact when ≥2 scales; a connected concave full palette can have h=4). A globally convex piecewise-affine law with k maximal nonempty affine pieces has κ=2k (if each piece contains a nondegenerate interval) and exact uniform Helly 6k. Any strictly convex subinterval gives arbitrarily large cups and rules out a uniform finite number. This criterion needs no C² or analytic regularity; it applies also to nonconvex nonsmooth graph laws. It is not an assertion about the full-palette Helly number when κ is infinite, nor an epsilon-net theorem.

## Upper bound: dual line-cover compression

Take an arbitrary finite minimally infeasible stock P={p_1,...,p_n}. Each single deletion fits at some actual r_i∈S. Put

    m_Q(r)=min_{u,v} max_{p∈Q} {r(p_x-u)^2+(p_y-v)^2}.

For nonempty finite Q the minimum is attained; for empty Q put m_Q=0. For closed ellipses m_P(r)>W(r) for every allowed r, while m_{P\i}(r_i)≤W(r_i). For open ellipses the corresponding inequalities are m_P(r)≥W(r) and m_{P\i}(r_i)<W(r_i). The latter equivalence uses finiteness: strict containment by one center gives a positive slack.

At each r_i transform horizontally by sqrt(r_i). A minimum enclosing circle center belongs to the convex hull of its active sites. Otherwise strict separation gives a direction of movement reducing distance to every active site; the finitely many inactive sites have positive slack and stay within a smaller circle after sufficiently small movement, contradicting minimality. By planar Carathéodory choose a support T_i of at most 3 active sites and positive weights ω summing to 1 whose transformed weighted mean is the circle center. In the original coordinates let

    L_i(r)=r Var_ω(x)+Var_ω(y).

This is affine in r; expanding the weighted sum of squared distances about its weighted mean proves m_Q(r)≥L_i(r) for every stock Q containing T_i and every r>0. Equality L_i(r_i)=m_P(r_i) holds because all positive support sites are active at the minimizing weighted mean.

For closed containment say line i covers index j if L_i(r_j)>W(r_j); for open use L_i(r_j)≥W(r_j). Every index i is covered by its own line. If line i covers j then j∈T_i: otherwise T_i⊆P\j and the variance lower bound contradicts the deletion's feasibility at r_j, including the strict sign for open containment.

Choose an inclusion-minimal subcover of the finite indexed deletion graph points by these lines. Each of its m lines has a private covered index j (not covered by any other selected line). The m private graph nodes have distinct r: those with the same r have identical coverage. Shift each selected line downward until it passes through its private graph node. In the closed case the shift is strictly positive and the original line was ≤W at all other private nodes. In the open case the shift is nonnegative and the original line was strictly <W at all other private nodes. Hence every shifted line is strictly below every other private vertex. The private vertices form a strict cup, so m≤κ(S).

All n deletion indices are covered. Every covered index belongs to a supporting T_i of size ≤3. Therefore n≤3m≤3κ(S). The proof does not need the opposing monotonicity for this upper bound.

## Sharp lower bound on subpalettes

Take any k-cup with distinct r_1<...<r_k, W_j=W(r_j). There are affine lines ℓ_j(r)=α_j r+β_j passing through their own graph nodes and strictly below all the other graph nodes. They can be chosen with α_j,β_j positive and distinct α_j. Indeed each adjacent secant slope is positive by strict increase of W and is strictly less than W_i/r_i at *both endpoints* by strict decrease of W/r. At each internal node choose its slope strictly between adjacent secants; the strict increase makes all choices distinct. At each endpoint choose a sufficiently close slope just outside the adjacent secant. For k=1 choose 0<α<W/r. All β_j=W_j−α_j r_j are positive.

Write v_j=(sqrt(α_j),sqrt(β_j)); in the metric r_j x²+y² its squared norm is W_j. At all other cup nodes its squared norm is strictly <W_l. Let w_j=(-v_{j,y}/sqrt(r_j),sqrt(r_j)v_{j,x}); it is metric-orthogonal to v_j with same squared norm W_j. The linear map (x,y)↦x v_j+y w_j therefore takes the unit circle metric to the normalized target ellipse metric.

Use the following flat triangle in unit-circle coordinates, for small h>0:

    L=1−h²/64,  d=h²/(4L),
    A=(-L,0), B=(L,0), C=(L−d,h).
    y0=h/4+d²/(2h), center=(0,y0), R²=L²+y0².

Direct expansion shows equal squared radii R² for all three vertices. For h sufficiently small R²>1, and positive barycentric weights are
    w_C=y0/h, w_A=(1−(d/L)w_C)/2, w_B=1−w_A−w_C.
Thus for any center, the weighted sum of squared radii is R²+distance² from this circumcenter: no closed unit disk contains all three.

All proper pairs fit strictly inside some unit disk. Pair B,C is tiny (e.g. center (h²,0) for h small: B just inside, C squared norm = 1−(constant)h²+O(h⁴)); pair A,C has midpoint (-d/2,h/2), squared radius (L−d/2)²+h²/4= L²+ d²/4<1; pair A,B has center zero and squared radius L²<1. All chosen centers tend to zero as h tends to zero. For B,C note the coefficient of h² in squared distance of C to (h²,0) is 1−2(1+1/64+1/4) = −49/32; that of B is −2(1+1/64).

Map a copy of this template by the metric-orthogonal frame at every cup node j. Each triple is infeasible at its own r_j. The sites tend to ±v_j, all of which lie strictly inside every other target ellipse centered at zero. This finite strict margin persists for sufficiently small h after any of the designated pair-center shifts, which also tend to zero. Distinct α_j make the limiting pairs distinct across groups, so for sufficiently small positive h there are exactly 3k distinct sites. With allowed scales precisely the k cup nodes:

* the full stock is infeasible because the triple at each actual scale is infeasible there;
* deleting any one site leaves its remaining pair strictly contained at its designated scale and shifted center, together with all other triangles by the finite cross margin.

The same stock is minimally infeasible for both open and closed containment. This proves the uniform lower bound, and using each finite cup proves the extended-integer statement even for κ=∞. No inference is made that the witness remains infeasible if other scales are admitted.

## Exact rational controls

The companion replay uses rational graph nodes, exact dynamic programming for longest strict cups, supporting slopes with positive intercept, rational approximations of the frames (h small enough to retain strict variance and deletion inequalities), and an independently enumerated exact minimum enclosing circle for every allowed graph node. It checks the upper-bound line-cover mechanism and all lower witnesses without floating point. The abstract proof does not rely on the finite replay.
