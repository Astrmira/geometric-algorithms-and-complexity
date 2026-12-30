# A4 — Single-site vertical escape obstruction for X28, and the general lifted tangent-clone mechanism

## I. Scope

Fix the 28 exact planar EGSW X28 coordinates \(p_i\) and original paraboloid heights \(z_i=\|p_i\|^2\), from main \`experiments/exp09b_3d_egsw28_shatter.py\`. In this packet keep all projected coordinates and 27 of the heights fixed, and raise exactly one remaining height by a nonnegative amount \(h\). Consider strict downward caps on these lifted coordinates.

For each pair the **full size** is the minimum number of macro labels in a downward cap containing both. We prove an obstruction to the general one-isolated-endpoint tangent-clone scheme (defined in §V), not merely to the original fixed planar circle normals. In that scheme a full witness pays all its labels; a tangent witness can isolate one arbitrary clone from one macro cluster and pays all other included macro clusters. Its full underlying macro cap, after strictification, contains at most one more label than its paid clusters.

**Theorem.** The projected hull vertices of this exact X28 are labels 4, 12, 24. For 24 of the remaining 25 labels, once its upward height reaches the lower-envelope height determined by the other labels, some pair involving that raised label has full minimum size at least eight. This remains true for every larger height, including all future degeneracies. Thus, regardless of the chosen single-tangent affine slope lines, no such raise can yield strict improvement below \(3/14\) by a one-isolated-endpoint recipe with weights whose lightest seven labels have total mass at least \(3/14\).

The sole exception in the first hidden chamber is label 11. It has six consecutive open height chambers after first losing strict lower exposure in which the maximum full minimum size of its incident pairs equals seven. Starting in the seventh chamber, its pair with label 17 requires at least eight, and the obstruction then holds forever, including the boundary of the seventh chamber.

The bounded height interval of the exceptional label 11 is **not excluded** by this theorem. We separately tested the six rational chamber midpoints with a more restrictive anchored-direction tangent scheme, but do not include or use those exploratory tests in the theorem: changes of angular inventory within an open full-trace chamber would need further analysis. Raising several labels together, lowering a label, changing horizontal geometry, strongly nonuniform macro weights, and recipes with other clone mechanisms remain entirely outside the obstruction.

## II. Exact first-hidden chamber

Let \(q_i=p_i\) be the horizontal projection of the raised label. Since all 28 projected macro coordinates have no three collinear (checked exactly), a label other than the three convex-hull vertices has its projection strictly inside a triangle of other labels. The lower envelope at its projection, before raising this label, is the minimum affine height interpolation among all triangles of other labels containing that projection. To see this, take a lowest point of the vertical fiber in the convex hull of the other spatial labels. It lies in an exposed lower face, so a convex combination of at most three vertices in that face suffices. The no-three-collinear projected hypothesis ensures a containing triangle is nondegenerate and contains the projection strictly, rather than on a segment. The same argument with upper faces gives the maximum height of the fiber.

For a candidate triangle \((a,b,c)\), let
\[
 A=|\operatorname{orient}(p_a,p_b,p_c)|,\qquad
 (\alpha,\beta,\gamma)=\frac{1}{A}\bigl(
 |\operatorname{orient}(q_i,p_b,p_c)|,
 |\operatorname{orient}(p_a,q_i,p_c)|,
 |\operatorname{orient}(p_a,p_b,q_i)|\bigr)
\]
where the three areas have their consistent orientation sign, and restrict to triangles for which all three are strictly positive. The normalized coefficients sum to one. The vertical raise at which the site loses strict lower exposure is
\[
 g_i=\min_{(a,b,c)}(\alpha z_a+\beta z_b+\gamma z_c-z_i)>0.
\]
The strict positivity follows also from the paraboloid's strict convexity. The minimum and maximum interpolating triangles and exact numerator/denominator coefficients are retained in the result data. In particular the first sampled hidden point for each interior projection is strictly between the lower and upper fiber endpoints, so it is genuinely spatially interior in the convex hull of the other labels, not simply hidden from one direction while spatially extreme.

All possible full cap trace changes as \(h\) varies occur at heights
\[
  h_{abc}=\alpha z_a+\beta z_b+\gamma z_c-z_i
\]
for triples of other projected labels, now using signed affine coordinates even if \(q_i\) lies outside their triangle. These are precisely the possible coplanarities involving the moving label and three fixed labels. The proof of full trace exhaustiveness in §III shows why *all* strict traces are constant on each consecutive open height interval between these events. Generate every such rational value, discard duplicates, and sort those at or above \(g_i\). The first open hidden chamber begins at \(g_i\); evaluate one exact rational midpoint before the next critical value.

At label 11 there are 384 distinct critical values at or above \(g_{11}\). The first seven consecutive hidden chambers have maximum incident full sizes \(7,7,7,7,7,7,8\). In the seventh chamber pair \((11,17)\) has full minimum size eight. The exact first event and seventh-chamber lower endpoint are:
\[
\begin{aligned}
 e_0&=56159694003570980905559533050854413799/
               2259402227668428858881,\\
 e_6&=80087832330819601026864580179348477539/
               3048097071064283149691 .
\end{aligned}
\]
The residual window of full-cardinality uncertainty is \([e_0,e_6)\), with open chamber boundaries treated as in §IV. Again, this is a precisely delimited residual, not a proof of feasibility there.

## III. Enumerating actual full caps for arbitrary lifted heights

At each rational midpoint, multiply every height by its common positive denominator. For each projected noncollinear triple \((a,b,c)\), use the exact downward-oriented plane through its three lifted points. For any other label \(r\), its sign relative to that plane is obtained by the signed-area interpolation, or equivalently by the oriented four-point determinant. No additional label is coplanar at these chamber midpoints, verified by the replay. Let \(L\) be the strictly lower labels of this triple plane. Every subset of the triple's three labels can be included while excluding its remaining boundary labels by an arbitrarily small affine plane perturbation: the three affine equations at the projected noncollinear labels are independent, and all other label signs are strict. Thus all traces comprising \(L\) plus any subset of the triple are real strict cap traces.

Conversely any strict cap trace corresponds to a nonempty open cell of the three-dimensional arrangement in parameters \((a,b,d)\) of the affine boundary planes \(z_p-a x_p-b y_p-d=0\). That cell's closure is a nonempty pointed convex polyhedron: the normals \((x_p,y_p,1)\) span dimension three, so no common lineality can remain after assigning a sign to each inequality. A nonempty pointed polyhedron has a vertex. At a generic midpoint this vertex is determined by a projected-noncollinear triple and no other plane passes through it. The trace is therefore among the enumerated strict perturbations of its vertex. Full pair cardinalities computed this way are exact, and not just a pencil restriction that could miss hidden-support witnesses. Since all strict signs of every triple against the other labels remain constant within a critical open height chamber, the entire finite trace family remains constant there.

For incident pairs of raised label \(i\), only triples with \(i\in L\) or \(i\) on the triple boundary need be considered. The minimum trace from that triple containing \(i,j\) is \(L\) plus the required boundary endpoints. The replay computes every such incident minimum for each first chamber and the seven exceptional chambers. The first chamber of each of the 24 ordinary labels already has a partner of size at least eight. The 25th label is 11 as detailed above.

## IV. Monotonic continuation including critical heights

For every fixed partner \(j\ne i\), its full cap minimum with raised \(i\) is nondecreasing in \(h\). In fact any cap containing the higher copy of \(i\) also contains its lower copy, and all other labels and their membership are unchanged. Thus the same cardinality is attainable at the lower height, proving monotonicity.

For a critical height endpoint, if a smaller full cap were attainable at that endpoint, strictify it by increasing the intercept below the least positive gap of excluded labels. It then remains valid for sufficiently small upward perturbations of the moving site. This would contradict impossibility in the adjacent open chamber. Hence the first-chamber obstruction extends to its lower endpoint \(g_i\), and the exceptional seventh-chamber obstruction extends to its lower endpoint \(e_6\). Monotonicity extends both to every later height without any further angular or trace enumeration.

If even a full cap containing an incident pair needs eight labels, then any one-isolated-endpoint tangent witness for that pair pays at least seven distinct other macro labels. Indeed strictifying the macro cap makes the isolated label included and changes no other comparison, giving a full witness with at most one more label than the paid clusters. The weight hypothesis on seven labels implies paid mass at least \(3/14\). This conclusion holds for arbitrary tangent slope lines and arbitrary permitted strict tangent comparisons.

Uniform weights cannot strictly improve the \(3/14\) value under even the exceptional single-raise perturbation using one isolated endpoint: already in the original stock every label occurs in some hard pair of full minimum seven, as proved in the previous exact inventory packet. Monotonicity of that pair prevents its full minimum decreasing under a raise. The stronger theorem here is relevant to nearby **nonuniform** weights, where a six-label paid mask might become lighter.

## V. General one-isolated-endpoint tangent-clone mechanism

This is an independent constructive lemma explaining why arbitrary lifted (not necessarily paraboloid or convex-position) macro supports are natural candidates for the downward-depth problem.

Let macro label \(i\) be \(P_i=(x_i,z_i)\) with \(x_i\in\mathbb R^2\), and positive cluster mass \(w_i\). Fix for each macro label a nonzero horizontal direction \(v_i\) and a vertical derivative \(r_i\). The allowed tangent slope line is
\[
                    s\cdot v_i=r_i .
\]
Suppose each macro pair has one of the following witnesses:
* a full strict downward cap containing both, of total macro mass at most \(b\);
* a cap through one endpoint \(P_i\), with slope on that label's fixed line, containing the other endpoint strictly and with every other macro comparison strict, of interior mass (not counting \(i\)) at most \(b\).
Also suppose each macro label has some full strict cap of mass at most \(b\) containing it (for within-cluster pairs).

Replace each macro label by \(m\) distinct clones along
\[
    P_i(t)=\bigl(x_i+t v_i,\ z_i+t r_i+t^2\bigr),
       \quad t=0,\epsilon/m,\ldots,(m-1)\epsilon/m ,
\]
giving each clone mass \(w_i/m\). For distinct macro points a sufficiently small positive \(\epsilon\) makes the clusters disjoint. For a tangent witness at \(i\) and a selected clone parameter \(t_0\), change its slope from \(s\) to
\[
                s'=s+\frac{2t_0}{\|v_i\|^2}v_i
\]
and set the cap intercept to pass through \(P_i(t_0)\). The affine score along the clone curve minus that intercept equals exactly \((t-t_0)^2\), because \(s\cdot v_i=r_i\) and \(s'\cdot v_i=r_i+2t_0\). Increase the intercept by half the adjacent squared gap. The selected clone is strictly inside and every other clone of this macro label is strictly outside. The other macro comparisons retain their strict signs for all clone parameters and all selected \(t_0\) if \(\epsilon\) is sufficiently small: the slope and intercept change continuously by \(O(\epsilon)\), the positions by \(O(\epsilon)\), and there are finitely many chosen macro witnesses with positive margins. The same finite margin argument preserves every full witness on all of its clusters. The within-cluster assumption handles any two clones of the same macro label.

Every clone pair therefore has a cap of mass at most \(b+(\max_i w_i)/m\). Since the global downward-depth constant is the infimum over all finite weighted stocks, taking \(m\to\infty\) proves \(\delta_{\downarrow}\le b\). This enlarges the old paraboloid tangent recipe to arbitrary lifted macro coordinates, with arbitrary fixed affine tangent slope lines. It does **not** authorize two isolated endpoints simultaneously; that would require additional compatibility. In the old planar paraboloid recipe the slope lines pass through the ordinary exposing slope \(2p_i\), whereas here their affine intercept is independent.

## Reproducible exact data

The self-contained Node replay embeds all 28 integer macro centers and reconstructs their paraboloid heights, enumerates all containing projection triangles, all relevant coplanarity raise events, and every three-point sign inventory at each rational chamber test. It checks 84,825 containing-triangle area tests, 76,050 coplanarity-event tests, and 2,620,800 exact remaining-label tetrahedron sign comparisons. The output records the three projected extreme vertices, 25 first-hidden chambers and their exact full incident depths, and seven consecutive chambers at label 11.

An independent physical tangent-clone control uses five spatial labels
\[
 (0,0,0),\ (10,0,1),\ (0,10,2),\ (3,3,10),\ (2,2,2).
\]
The last is strictly inside the tetrahedron of the first four, with positive weights \((7,2,2,2)/13\). The macro affine cap through it with slope \((0,-1/10)\) contains the first two labels strictly and excludes the third and fourth. Choose horizontal tangent direction \((1,0)\), derivative zero, and use clone curves as in §V with small rational parameters. For \(m=2,7,17\), the replay constructs all five clusters, then forms the modified actual rational affine cap for every selected clone of the spatially interior label. It verifies 1,710 exact signed comparisons: every such cap contains the two entire strictly interior clusters, exactly the selected clone of the hidden macro point, and excludes all remaining clones. This is an actual nonconvex-support realization of the tangent mechanism, not a claim of a global numerical improvement to \(3/14\).
