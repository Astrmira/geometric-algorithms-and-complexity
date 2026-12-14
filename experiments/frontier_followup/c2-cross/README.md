# C2: transverse low-rank fibres cannot both be short

In the full product table of depth m, q=2^20, let the ball at horizontal and vertical leaves (s,t) have power
```
 F_st(x)=|x−c_st|²−R_st².
```
A row x_v(s,t) is indexed by the horizontal block of height v containing s and the vertical prefix of length v containing t. It is hit exactly on this product. Count the dimension of a span of powers as polynomials, i.e. rank of their coefficients in X=(1,x,|x|²) in dimension three.

**Theorem.** Suppose at every t the powers as s varies span dimension ≤3 and at every s the powers as t varies span dimension ≤3. Then the rational coordinate cost is **Ω(m²/log m)**, counting the data alone or the queries (centres and squared radii) alone. No simultaneous global rank reduction is assumed. Even the two directional descriptions may be supplied by **different** balls realizing these incidences on the same points, with rank ≤3 in their own direction only. For the query-only statement we use a single physical table with both rank conditions.

In particular the two families may be arbitrary circles with unrelated axes, with constant query radius on each circle. This includes exact tangency, arbitrarily ill-conditioned moving poles, no embedding of the axes in regular stacks, no common circular order, and no assumption on the centres' location relative to the data. The proof does not harvest low-curvature triples: tangent circles have curvature times radius exactly one in both directions. More generally arbitrary independently weighted planar centre sets qualify in either direction when R²=|c−o|²−β for some o in the plane and β of either sign, separately per fibre. The conclusion is not proved for a low-rank description on only one side or general free powers.

## Positive charts fixed before any sampling

In either direction, independently for each fibre, we can use strict signs represented by arbitrary linear combinations of three forms Q,A,F in X where
```
 Q_t(x) = |x−p_t|² + c_t,                c_t>0.
```
Here p_t is an auxiliary pole, c_t an offset, not a centre or a radius. Reverse-fibre poles are denoted p'_s. For collinear centres the powers lie in the span of 1, a linear coordinate and a common quadratic-affine form. Make signs strict by increasing all constant terms infinitesimally. Replace 1 by 1+ε|x|² for sufficiently small ε, then rescale it. Otherwise rank ≤3 implies that the centres span a plane: differences of powers span at most two dimensions, and their linear parts span two. Their constants are linear in those parts, giving a unique o in the affine centre plane such that all F_st(o) equal β. The space is spanned by |x−o|²+β and the two transverse linear coordinates of x−o in that plane. If β≥0 increase it slightly, also resolving all ties. If β<0 take p on the radius √(−β) circle in that plane about o avoiding the finite sample. The span contains |x−p|², strictly positive on the sample. Add a sufficiently small positive multiple of this form to all tests to make them strict, then replace the form itself in a spanning basis by |x−p|²+c with c>0 sufficiently small. This retains all signs.

Each such description can be chosen with O(b) rational bits if data have b bits. Keep only strict feasibility and c>0. At each horizontal label eliminate the three scalar coefficients of the test independently by linear inequalities, leaving bounded-degree polynomial sign tests in the fixed number of variables p,c,A,F. Their coefficients have O(b) bits, and the feasible projection is open. Use the fixed-dimensional open-cell argument of [the signed theorem](../c2-signed/README.md). No global agreement or preservation of distances between initial poles is needed. The argument works for bounded-degree algebraic data of height exp(O(b)) as well (each test/cell-bound computation uses only constantly many inputs, as in that proof). For short queries first replace data by such points by [note 90](../../../notes/90_parallel_centers_arbitrary_radii.md), preserving incidence in the same queries. Since there is one physical table in that case both ranks persist. Thus assume b=o(m²/log m) and all chart and point descriptions short, with b=Ω(m) by distinct labels.

## A common inversion separates one of two potentially singular directions

Take uniform independent leaves s,t,u. With probability at least 1/2,
```
 |p_t−p'_s| ≥ |p_u−p'_s|.
```
Fix z=p_u giving this density. For every such (s,t), write d=|p_t−p'_s|. Then |p_t−z|≤2d and |p'_s−z|≤d. For **every** row x=x_v(s,t), either |x−p_t|≥d/2 or |x−p'_s|≥d/2. Thus at least one orientation is good, meaning its own
```
 Q_t(x) ≥ D_t²/16,           D_t=max(|p_t−z|, √c_t),
```
or the corresponding reverse condition. This also holds at d=0. Average over integer v∈[m/5,4m/5]. Some orientation has good probability ≥1/4; if necessary transpose (height v then becomes m−v). Keep fibres whose conditional good probability is ≥1/8, a constant fraction. Bin D_t dyadically into O(1+b) bins and choose the largest population, so D≤D_t<2D there with a common short positive dyadic D.

Choose z' a common perturbation of z of size ≤D with a short description, off all sample points, so that
```
 Pr{|x_v−z'|<D/100} ≤ 1/1000
```
over the retained t and uniform s,v. For example take a grid of mesh D/2^(10m) in the cube z+[−D/2,D/2]^3. Every fixed x excludes a fraction at most (0.02+o(1))³ by coordinate intervals; all exact coincidences together cost o(1), since the table has (m+1)q^m rows. Use averaging. Invert simultaneously by y=(x−z')/|x−z'|². The chart forms divided by |x−z'|² are linear in (1,y,|y|²), still short. Colour a match if good and |x−z'|≥D/100. Its probability is ≥0.12. On every coloured row at a matching t, the new denominator satisfies
```
 1/169 ≤ Q_t(x)/|x−z'|² ≤ 140000.
```
Indeed |x−z'|≤√Q_t+3D≤13√Q_t. The upper bound follows from |x−p_t|≤|x−z'|+3D, c_t≤4D² and in fact applies for **all** retained t on every row coloured anywhere in the group, including misses. Positivity holds everywhere. Neither orientation need have globally bounded original condition numbers.

## Re-anchor and apply the three-site test

We specify the density details to avoid requiring both a uniformly well-conditioned tree and a common angular order. For two distinct uniform heights in the working interval, the probability both are coloured on the same (s,t) is ≥0.12²−o(1) by Jensen. Order them as b₀<v, discard pairs closer than δm with δ=1/10000 and b₀ with less than 2δm remaining. This loses <0.001. At each b₀ ignore vertical b₀-prefixes whose retained density is less than m^(−2) times the initial retained density; they cost o(1) in the conditional experiment. Averaging gives a fixed b₀, prefix J₀ of that length with inverse-polynomial retained density, and subsequent interval [b₀+δm,4m/5] of length Ω(m), with joint colour probability ≥0.012 under retained t there and uniform s and subsequent v.

Use the horizontal b₀-blocks as bottom labels. Keep one fixed column label in each block. The row of that block paired with J₀ is the new anchor, and both colour tests are constant as the original s ranges in the block. At t allow only labels whose new anchor is coloured. Divide the three-form tests by the positive transformed Q. Perturb zero F coefficients infinitesimally to nonzero preserving strict decisions, then take the F sign retaining more contributing (label,height) pairs at t and orient it accordingly. Thus the retained tests have the required form F/Q<L_s(A/Q), with L_s affine. The probability of an available label and coloured later row together is ≥0.006. On every retained anchor and every later coloured match the denominator has both bounds; on every row coloured by a matching retained fibre it has the upper bound in all other retained fibres. Constant-size algebraic evaluations stay in exp(±O(b)) when nonzero.

Here are explicit links and hypotheses for the remaining argument.

* Use [the coloured logarithmic bands](../c2-coaxial/LOG.md), h=⌈C log m⌉. With the present smaller colour probability count the **mean eligible fraction directly**: availability and colour contribute ≥0.006 in mean over positions. Paths ending available but ever dropping below density 0.001 cost ≤0.001 by stopping at the first such drop. Populated-step sibling exclusions cost ≤16/q; bad band positions cost ≤0.00002+o(1) by the forward trials there. Two-step density failures, total-window span failures and trimmed ends cost o(1). Thus a fixed positive fraction of paths have a fixed positive fraction of eligible coloured positions. All counts here are under uniform horizontal paths, averaged over retained t in J₀; none requires an initial positive fraction of *all* t after binning.
* As in [the logarithmic local-maximum argument](../c2-local-max/README.md), take four spaced positions f,j,l,n per group, enlarging the fixed group size to obtain Ω(m/h) such windows. Choose common representatives in the populated child blocks; their availability density is bounded below by a fixed constant. Record selected positions, common orders and proxy bins. The comparisons use only strict affine-line signs in the two projected coordinates, bounded-degree tests in a fixed set of chart parameters, and O(b) log ranges. A common vertical population T of relative density exp(−o(m)) in J₀ remains, since the initial inverse-polynomial cost is negligible. At each tested site every matching leaf in T has that row coloured, so all miss and matching bounds required by the [polar proof](../c2-polar/README.md) hold in the common y coordinates.
* Specifically the residual through two sampled start anchors has match interval [g_v/E,E W_v], miss upper E W_f and absolute bound E W_v at the start anchors with E=exp(h/1000); the constant denominator bounds fit inside E for large m. The consecutive ratios g_v/W_previous≥exp(h/4)/64 and W_v/g_v≤exp(o(m)) are the logarithmic-band estimates. Free vertical depth is at least δm. Apply the original-chart magnitude count with κ=δ/100 in y, giving radii larger than exp(κm) times anchor radius and forcing r_n≫r_l≫r_j by the two support comparisons. Freeze at j−h and transport the horizontal numerator by the determinant bound; it uses only upper denominator bounds on earlier matching rows and the later rows at the frozen leaf, and a lower bound at the reference anchors. All these hold. Antipode flattening and the local-maximum count in the frozen chart now give comparable supports at j,l comparable to r_j,r_l respectively, impossible. As in the local-maximum proof, losses exp(−Ω(m)) by conditional charging and o(m/h) flagged windows cannot exhaust T.

This conclusion uses the *opposite* direction only to find many matched rows with good denominators after a single common inversion. No assertion that the entire pole cloud is well separated, or that upper bounds hold at untested rows, is needed.
