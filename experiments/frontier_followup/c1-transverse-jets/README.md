# C1: moving mixed jets and concentration at normal contact

The comb of [resonant-comb](../c1-resonant-comb/README.md) suggests replacing its two squeezed transverse features by arbitrary functions. Here is an obstruction for a class of **mixed**, not necessarily separated, jets. It localizes where a full-log example on bounded polynomial charts would have to come from. It does not cover arbitrary orientations near singular contact.

## 1. Uniform derivative on a moving rectangle

Use the parameter precision of [128](../../../notes/128_separated_polynomial_scales.md): N pairs, the logarithm of the span divided by the least positive difference on each coordinate axis at most N^C (a constant list is allowed). Write L=ceil(log₂(2N)), J=log₂(2L). Fix degree b and κ≥1. Each query chooses a rectangle I×D, a real polynomial Q(x,y) of degree ≤b, an axis and a sign. On the entire rectangle the signed derivative on that axis is between h and κh for some h>0. Restrict Q<0 to that rectangle, allowing independent open or closed rectangle endpoints. Then

    Σ_{r=1}^N τ_r = O_{b,C,κ}(N L² / J^(1/64)).

This includes arbitrary moving rational boundary graphs A(y)/B(y) with 0<h≤B≤κh on the chosen interval (no common denominator); also genuinely implicit boundaries. The profile applies to any bounded union of such pieces. For example, all suffix-halfspace tests on (X,Y,P(Y)+X S(Y)) with coefficient of X equal to a+dS(Y) satisfying the condition on their chosen Y window are covered. There is no limit on the relative scale of the axes themselves. A fixed-degree mixed graph gives the same conclusion for any ball whose pulled-back power satisfies the condition, without needing to ignore quadratic terms in the power.

### Proof

Swap and reflect axes so Q_x>0. Truncate each interval to the closed hull of its sampled coordinates. Constant-coordinate pieces are unions of boundedly many intervals. Remove rectangles where all or no x pass by splitting y at roots of the two endpoint polynomials. Identically zero endpoint polynomials give empty or full open-ended x intervals, and isolated y values cost intervals. Elsewhere the only remaining boundary is a unique graph x=g(y) inside I, with Q(g(y),y)=0. It is smooth and has boundedly many monotonicity pieces: on its irreducible factor Q₀ the derivative can vanish only at common zeros of Q₀ and (Q₀)_y, unless the factor is independent of y. Distinct factors cannot meet on this graph since Q_x never vanishes. This gives the bound by Bézout; constant segments are rectangles. Truncate each monotonicity interval again to its sampled hull. We need only handle x<g(y) on a rectangle with g strictly monotone.

Here are the two normalized estimates on **every** subinterval [a,d] in the y domain. Fix o therein. The mean value theorem gives

    h |g(o)−g(y)| ≤ |Q(g(o),y)| ≤ κh |g(o)−g(y)|.             (1)

Taking o=a, the polynomial in y in the middle has sup norm ≤κh |g(d)−g(a)|. More carefully, to estimate g' at any z in this subinterval take **o=z** and use the same sup bound; interpolation on b+1 equally spaced nodes bounds |Q_y(g(z),z)| by C_b κh |g(d)−g(a)|/(d−a). Dividing by Q_x gives the bounded normalized derivative of g, even at endpoints. Second, on an allowed ray write Q(g(o),o±t)=Σ_{i=1}^b c_i t^i. Monotonicity and (1) bound the sup norm on [0,t] by κh times the absolute g-increment at t. Interpolating in the variable t'/t and using the triangle inequality in reverse gives

    |g(o±t)−g(o)| ≍_{b,κ} max_i |c_i| t^i / h.              (2)

The maximizing index changes boundedly often. In particular the powers are **strictly positive**; merely balancing two large terms in an arbitrary implicit equation need not give this.

For precision about the reduction, apply [128 §§1–3](../../../notes/128_separated_polynomial_scales.md) to the *separated* inequality x−g(y)<0, with axes oriented as there. The following facts justify the transfer; no common choice of g is needed.

* On each rectangle the two univariate terms are monotone. After cutting to the possible hits and normalizing to unit variation, the derivative bound just proved and the linear term give the central rectangle. Each of the two complementary arms has the horizontal cutoff a fixed fraction of its length away from the far endpoint, possibly after swapping axes. All rank trees use the original x,y or their reflections.
* In the last child of that rank split, the increment from any pivot is linear or satisfies (2). The two nonconstant increments G,H of 128 §2 therefore give H⁻¹(G(t)) comparable to a constant times t^(i/j), with i,j in 1,…,b on a bounded number of successive subintervals. Indeed both arguments increase and each dominant index switches boundedly often. This supplies the positive time gap and the bounded scale error in [127 §§2–5](../../../notes/127_axis_ellipse_scales.md); increase B as in 128 §3. The span hypothesis is used only for the two original coordinate lists.
* Horizontal suffixes on the eligible whole group, and upper graphs on the common prefix of the vertical tree, have bounded order changes: they are monotone arcs of Q=0, possibly inverted or clipped by constant endpoints. The factor and resultant argument of 128 §1 applies to the same original coordinates, including coincident arcs. In particular comparison in the common interval does not require comparing two unrelated *translations* of g as functions of a new global coordinate. The additional rectangle clips are just the original monotone-rectangle endpoints in that argument. Trace counts and VC bounds follow by monomial lifting and four coordinate cuts. These are the geometric inputs to the short-window, near-boundary, and interior estimates; the two-prefix counting is unchanged.

This proves the same exponent as 128, following also the transfer in [rational-separated](../c1-rational-separated/README.md), but without a query-independent denominator or any reciprocal list. Boundedly many pieces cost a constant by lowering the threshold accordingly. For integrals in the underlying argument use τ(s)=τ_{ceil(s)}, zero above N.

## 2. Consequence for **all** queries: the hard residue is critical

On the square [−1,1]² normalize each nonzero polynomial to coefficient maximum one, still denoted Q. No transversality assumption is needed here. For fixed 0<δ<1, at each r there is a common sample subset S_r with

    Σ_r |S_r| = O_{b,C,δ}(N L² / J^(1/64))

such that **every** polynomial query missed by S_r has fewer than δr hits outside

    −δ<Q<0,      ||∇Q||_∞<δ.                                (3)

Here the query is Q<0, optionally intersected with a rectangle. Partition the square into O_{b,δ}(1) small rectangles so that on every closed cell the oscillations of Q and each first derivative are below δ/2, uniformly by the coefficient bound. If one hit has Q≤−δ, the cell is wholly negative. If one derivative has magnitude ≥δ at a hit, that derivative on the cell has fixed sign and ratio ≤3. Thus the outside hits are covered by a constant number of rectangle or §1 pieces within the query. Net those at threshold δr divided by the number of cells. Ordinary rectangles cost O(NJ/r) up to a fixed factor by [120 §4](../../../notes/120_all_balls_on_digit_samples.md). This proves the assertion, including small r by taking all sites. Zero polynomials yield no strict hits.

Suppose the full logarithm is forced on every integer r in a fixed polynomial band [N^a,N^d], 0<a<d<1. Except on a fraction o(1) in harmonic measure there, |S_r|=o((N/r) ln N) (use Markov with factor J^(−1/128) on the target). Hence the subfamily of heavy queries with **fewer than δr noncritical hits** still costs Ω((N/r) ln N): a net for it supplemented by S_r covers everything. By a slow diagonal choice one may take δ→0 with N. This is a necessity for the hard subfamily, not just a statement that one tangent example exists.

## 3. Geometry of the residue

For a fixed polynomial surface parametrization p on the square, use

    Q(x,y) = ||p||² − 2c·p + ||c||² − R²

divided by its largest absolute coefficient. Assume the five polynomials 1,p₁,p₂,p₃,||p||² are independent (otherwise all sites lie on one plane or sphere). Then the normalization factor is comparable, with chart-dependent constants, to max(1,||c||,| ||c||²−R² |), by injectivity of this fixed finite-dimensional map. For a nonempty proper ball trace this is comparable to 1+||c|| since the chart is bounded. Thus (3) forces near contact in normalized power and near orthogonality of c−p to both chart tangents after division by 1+||c||. Subsequence limits at hits as δ→0 are stationary zero contacts: finite tangent spheres (possibly zero radius) or tangent planes at infinity, assuming rank two at the limit. This includes the saddle p=(x,y,xy), where the ball power genuinely couples the variables. On this saddle the limiting normal at (x,y) is parallel to (−y,−x,1). Nothing here rules out concentrations at those contacts; it identifies a necessary route for a full-log construction, not a general C1 upper bound.
