# A4 — A common straight-line descent triangulation for all downward cap traces

## Result and scope

Let (P\subset\mathbb R^3) be a finite labeled stock with a fixed vertical axis; initially suppose the horizontal projections are distinct with no three collinear. Heights are arbitrary, including hidden points and coplanar lower faces. Then there is a **single** straight-line triangulation (T) of the projected stock, using every label, such that for every slope ((a,b)\in\mathbb R^2), with score (f(p)=z_p-a x_p-b y_p):
1. each vertex not globally minimizing (f) has a strictly improving ((f)-decreasing) neighbor in (T);
2. the induced subgraph on *all* global minimizers (including ties) is connected;
3. consequently every nonempty downward cap (z\le ax+by+d) induces a connected subgraph of (T).

For arbitrary projections and all finite actual cap traces, one common arbitrarily small perturbation preserves the entire trace family and gives the same abstract planar-support conclusion. The straight-line statement uses the perturbed projections, not a claim of nonoverlapping edges on a degenerate original projection. Open caps also have the same finite-trace conclusion. Weights are unrestricted and do not enter the construction.

This is a structural strengthening of the elementary fact that isolatable two-point downward caps form a planar graph. It holds for the unrestricted support appearing in the previous exact characterization (G_3=3(1-\delta_{\rm down})). It does **not** prove a numeric improvement to \(\delta_{\rm down}\), nor that arbitrary supports can be replaced by convex-position or paraboloid supports. In particular a planar support graph of small weighted diameter does not itself certify a shallow cap.

## Proof

Let (Q\) be the convex hull of horizontal projections. The lower envelope of the spatial convex hull is a continuous convex piecewise-affine function \(h:Q\to\mathbb R\). It is below the heights of all points; all projected hull vertices are attained. Triangulate its projected faces using every support point whose height is \(h\) at its projection, including points in the relative interior of a coplanar face. With no three projected points collinear, every nonvertex point in such a face is strictly interior, and no additional label intersects an edge. Different face triangulations share the already fixed face boundaries. For the degenerate case of one or two labels the single vertex or single edge suffices.

On this initial graph, the convex function \(h(x,y)-ax-by\) attains its minimum over \(Q\) at a nonempty convex face of its graph (possibly all of one projected face, an edge, a vertex, or a union of coplanar triangles). It equals the affine score at each triangulation vertex. Every globally minimizing label lies on this lower envelope: any point strictly above \(h\) has score strictly larger than the convex combination of scores at the lower triangle vertices at that projection.

**Strict lower neighbor on the initial graph.** If an initial vertex \(p\) is not a global minimizer, choose a global minimizer \(q\) and the projected segment from \(p\) to \(q\). Convexity gives strict decrease already at every sufficiently small positive displacement toward \(q\). In an incident triangle (or along an incident edge), the function is affine. Its value near \(p\) is the convex combination of the values at triangle vertices, so at least one adjacent vertex has strictly smaller score.

**Tied minimizers.** The set (M=\{x\in Q:h(x)-a x_1-b x_2=m\}\) is convex. Since the affine score in each triangle is at least (m) at every vertex, its intersection with (M) is precisely the face spanned by the minimizing triangle vertices. Therefore (M) is the realization of the subcomplex consisting of minimizer vertices, edges and faces. Its one-skeleton is connected (a finite complex has connected realization iff its one-skeleton is connected). This covers lower faces with many coplanar support points and nonunique global minimizers.

At the start of insertion, all unused labels lie strictly above the current triangulated surface. At each step, for every unused label (v), let
\[
r(v)=z_v-h_T(\pi v)>0
\]
be its vertical residual. Because all projected hull vertices were included and the projections have no three collinear, each unused projected point is in the strict interior of a unique current triangle. Pick any label (p) minimizing (r(p)) over the remaining labels. Split its triangle into three triangles joining (p) to its three vertices, with the given height at (p). Retain all old edges.

The new piecewise-affine surface differs from the old one by zero outside the split triangle, and inside by (r(p)\lambda(x)\), where (\lambda\) is the hat function equal to 1 at (p) and 0 on the old triangle boundary. For every remaining projected label in that triangle, (0\le\lambda<1), and (r(v)\ge r(p)>0). Its new residual is therefore strictly positive. Thus the induction continues through every label.

For any chosen slope simultaneously, an inserted label (p) is strictly above the affine interpolation of its three parent labels at the same projection. Consequently its score is strictly above the same convex combination of their scores, so some parent is strictly lower. All three parent edges remain in the final graph. The original convex lower-envelope descent edges remain as well. The inserted labels can never be global minimizers, as each has a strictly lower parent. Thus the initial minimizer subgraph is retained intact.

Starting at any vertex with score \(\le d\), strict descent reaches a global minimizer in finitely many steps and never leaves the cap. The minimizers are connected in the cap, proving the induced connectivity.

## Arbitrary projections and boundary traces

For a finite stock, any closed downward cap trace can be made strict by increasing the intercept slightly; choose the increase below the least positive score gap of excluded labels. The full and empty traces are also strictifiable. For an open cap, decrease its intercept slightly or choose a threshold strictly between the largest included score and smallest excluded score. There are finitely many traces, so select one strict affine witness for each. A sufficiently small common perturbation of all projected coordinates preserves their signs, and can make projections distinct and free of collinear triples. Apply the theorem to this perturbed stock. Its graph on the original labels supports every original trace, including repeated original locations. No equality of the two full trace families is needed; preservation of the original trace family is sufficient.

## Independent exact replay

The companion JS program uses integer support coordinates, BigInt oriented areas, determinants and rational residual comparisons. It constructs the initial lower-face triangulation from all supporting triples, groups coplanar faces, inserts all lower-face interior labels, then verifies every minimal-residual insertion and retention of all old edges. It independently enumerates the full slope-arrangement weak-order modes using all pair-equality line intersections, their active rays and open sectors, preserving every inactive sign with a small rational perturbation. At every mode it verifies each nonminimum vertex has a strict descending edge, all tied minimizers connected, and every nonempty threshold prefix connected. The arrangement argument: in the finite arrangement of nonparallel pair-equality lines, every two-dimensional face has a vertex in its closure, each one-dimensional face has a finite endpoint, and all local directions at a vertex are represented. Repeated/coincident lines are permitted. Exact tie controls explicitly include the entire initial lower face and a support with actual hidden labels. The proof itself covers all finite stocks via the preceding perturbation argument.
