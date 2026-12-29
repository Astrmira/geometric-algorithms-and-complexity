# Arbitrary higher-order rank-two cluster obstruction by exact tie-line anchoring and recursive planar refinements

This theorem removes the second-order genericity, finite-order expansion, and bounded local coplanarity assumptions of addendum-second-order-local-lift.md. For fixed macro sites and planar first-order direction banks with no three labels collinear, the repeated-cluster portion of the true intermacro facet inventory can be hit by avoiding edges in a union of at most two planar graphs on each local direction bank. The graphs exist uniformly for all sufficiently small scales and may depend on the scale. This includes weak many-macro supports on a common tangent sphere or plane, and arbitrary higher-order local degeneracies. Four-singleton macro facets and all-within-one-cluster facets remain separate; hence this is an architecture obstruction, not a universal C6 bound.

## 1. Statement and fixed hypotheses

Take finitely many distinct fixed macros \(p_i\in\mathbb R^3\). Each actual finite cluster consists of
\[
x_{ia}(\epsilon)=p_i+\epsilon y_{ia}+o(\epsilon),\qquad\epsilon\downarrow0,
\]
where the distinct local labeled y's lie in an affine plane parallel to a fixed linear plane \(T_i\) of dimension two, with no three collinear. Clusters of at most two labels can simply use their boundary edge graph. For larger clusters the plane is uniquely spanned by the direction differences. The small remainders are arbitrary, no second-order expansion or regularity in ε is assumed. Take the actual inscribed hull under inverse stereographic mapping, with its supporting facets represented by oriented nonnegative signed sphere powers in the three-dimensional chart.

For every sufficiently small ε there are at most two planar graphs per source i, drawn on its first-order direction labels in their plane (one boundary graph if there are no qualifying tangent supports), such that every actual intermacro facet with at least two vertices from a cluster contains a local pair which is an edge of the union of that cluster's graphs. In a simplicial stock a stronger statement holds: **every** repeated-cluster pair of every intermacro facet is captured. For nonsimplicial stock only the asserted facet-hitting guarantee is needed and proved in the zero-residual branch below.

Consequently, from arbitrary locally independent selections \(I_i\) (avoiding the within-cluster facets), one can retain at least \(\sum_i|I_i|/12\) labels avoiding every actual intermacro facet which contains a repeated cluster, without any macro contact-size cap. If all direction labels of each cluster are in convex position, the same gives \(\sum_i|I_i|/4\), since two planar graphs drawn in the polygon may be glued on the opposite disks of a common boundary circle. The all-singleton cross-macro facets must be handled separately, and the local independent sets may themselves be small. No uniform computation-time or perturbation-size bound is claimed.

## 2. Reduction to finitely many fixed tangent macro supports

Proof.md §1 shows that an actual repeated pair which is not a boundary edge of its first-order direction hull must, in every surviving limit of normalized support powers, force a support tangent at its macro to \(p_i+T_i\). Its limit is either a finite nonzero-radius oriented empty/containing sphere or a supporting plane. It has at least one other macro contact, since this is an intermacro facet on a fixed finite labeled stock. Its oriented surface therefore belongs to the at most two fixed qualifying tangent supports of source i (proof.md §2), even if a support surface touches an arbitrary number of other macros. If there is no qualifying tangent support, all repeated pairs are direction boundary edges.

We shall fix one such oriented tangent support \(\Phi_0\) at one source macro p. Its **macro contact set** J consists of the macros where its limiting power vanishes, and includes p and at least one other macro. We deal with recurring actual facets with this limit, using a fixed sequence ε→0 and repeatedly passing to subsequences. All other macros have strictly positive limiting power; they need not enter the comparison determining the following endpoint. Every actual other-macro contact of a facet with this limit must be in J.

Write actual coordinates relative to p as \(x-p=(X,Z)\), with X the orthogonal projection onto the two-dimensional plane T (in any orthonormal coordinates) and \(Z=n\cdot(x-p)\) for a chosen unit normal n. For source labels the differences in X are ε times their direction-plane differences plus o(ε); all Z_a share one first-order normal value εz0, so their differences are o(ε). T is fixed. This holds even if the directions lie in a translate of T.

There are two parameterizations of actual powers near the chosen limit.

**Finite sphere.** Write the fixed oriented sphere power \(\Phi_0(x)=\sigma(\|x-c\|^2-R^2)\), \(\sigma=\pm1\), and choose the outward radial unit normal \(n=(p-c)/R\). Because the limiting squared-norm coefficient is nonzero, actual powers may be normalized by a positive scalar to have that same coefficient σ. They can then be written exactly
\[
H(x)+u\cdot X+t K(x)+d,\qquad H(x)=\Phi_0(x),\quad K(x)=Z(x),
\]
with u,t,d→0. This holds for actual empty or containing spheres with the chosen limit sign. For every other macro q in J,
\[
K(q)=n\cdot(q-p)=-\|q-p\|^2/(2R)<0 .
\]
**Plane.** Choose n so that \(\Phi_0(x)=Z(x)\) is its nonnegative orientation. Translate coordinates to p; normalize the actual coefficient of Z in the linear part to one, a valid positive normalization as the support tends to the plane. Again the exact actual power is
\[
H(x)+u\cdot X+t K(x)+d,\qquad H(x)=Z(x),\quad K(x)=\|x-p\|^2 ,
\]
with u,t,d→0. Now every other macro q in J satisfies \(K(q)=\|q-p\|^2>0\). This also handles actual sphere powers tending to an affine support regardless of their leading sign.

For either case, the scalar H on source labels is affine to first order (indeed its first-order term is normal and common). On the source bank, K is likewise a common affine first-order term plus o(ε) (sphere case), or is O(ε²) (plane case). The important stronger fact is that **every reference-fit residual of K on a local subset is o(ε)**, as verified below.

## 3. Exact line of reference ties on any subset of a local bank

Let A be any subset of at least three source direction labels; by the no-three-collinear assumption they span a planar affine hull. Fix three reference labels in A. At sufficiently small ε their actual projected X coordinates are affinely independent, since their scaled projected direction triangle has nonzero limiting area. Fit the unique affine functions
\[
H^{\rm aff}(X)=h_0+h_1\cdot X,\quad
K^{\rm aff}(X)=k_0+k_1\cdot X
\]
to the actual H and K values at those three reference labels. Define exact residuals on A,
\(H_a^r=H(x_a)-H^{\rm aff}(X_a)\),
\(K_a^r=K(x_a)-K^{\rm aff}(X_a)\).
The reference values of both residual vectors are zero.

Since the reference distances scale as ε times a fixed nondegenerate triangle, fitting K to the three reference values whose differences are o(ε) gives \(k_1=o(1)\), \(k_0=o(1)\); for all a in A, \(\|K^r_A\|_\infty=o(\epsilon)\). (More sharply the common O(ε) normal translation cancels exactly in the fit.) Similarly \(h_1=o(1)\), \(h_0=o(1)\). These facts follow by solving the 2×2 difference interpolation system with inverse O(ε^{-1}); uniformity is trivial for this fixed finite subset.

For any scalar t, define the reference-tie power
\[
F_t(x)=H(x)+tK(x)-H^{\rm aff}(X)-tK^{\rm aff}(X).
\]
It vanishes on the three reference sites. On the A labels its values are precisely the vector \(R_A(t)=H_A^r+t K_A^r\); let \(r_A(t)=\|R_A(t)\|_\infty\).

For any actual site q' of another macro q in J, the value \(F_t(q')\) is an affine function of t with derivative
\[
K(q')-K^{\rm aff}(X(q'))\longrightarrow K(q).
\]
All these finitely many derivatives are therefore of the same strict sign, bounded away from zero uniformly for sufficiently small ε. They are negative in the finite-sphere case and positive in the plane case. The reference-line feasibility requirement \(F_t(q')\ge0\) for every such actual other-macro site is a closed half-line. Denote its unique finite endpoint by \(T_A^*(\epsilon)\). In the sphere case it is the minimum of the roots of these affine constraints; in the plane case their maximum. At the endpoint all the inequalities hold and some site in a different macro has equality. This construction uses the **actual** other sites, not just leading macro positions or a guessed tangent ball. No constraint from source labels is imposed on this reference-line endpoint; that is deliberate, since actual rich supports need not tie the three references. Also no constraint from outside J is needed.

## 4. Stability lemma for any actual nonboundary pair in A

Suppose an actual intermacro supported face with the fixed limit has two contact labels a,b in A which do not form a boundary edge of conv(y_A). Its actual normalized power may be written
\[
\Phi(x)=F_t(x)+v\cdot X+\delta ,
\]
for the same exact parameter t and the difference v,δ of its other coefficients from the reference-tie line.

There is a constant c>0 depending only on these fixed direction labels and this fixed nonboundary pair such that for every unit vector e in T,
\[
\max\left\{|e\cdot(y_b-y_a)|,\ 
        \max_{c'\in A}[-e\cdot(y_{c'}-y_a)]_+\right\}\ge c .
\]
Indeed if the continuous expression vanished at a unit direction, the pair would lie on one supporting line of the planar direction hull, hence be a boundary edge by no three collinear. Compactness of the unit circle gives a strictly positive minimum. The same inequality with every difference replaced by the corresponding actual projected difference divided by ε holds with c/2 for sufficiently small ε.

For the contact equality and nonnegativity in A,
\[
v\cdot(X_b-X_a)=-[R_b(t)-R_a(t)],\quad
v\cdot(X_{c'}-X_a)\ge-[R_{c'}(t)-R_a(t)].
\]
Therefore \(\|v\|\le C r_A(t)/\epsilon\). Actual equality at a gives also \(|\delta|\le C' r_A(t)\), since X_a=O(ε). All actual sites of the other macros have bounded X coordinates, so their power correction relative to the reference tie line is bounded by \(C''r_A(t)/\epsilon\).

Use both the macro inequalities and at least one actual other-macro equality. In the negative-derivative sphere case, if \(t>T_A^*\), the reference constraint attaining the endpoint there is negative by at least a fixed positive constant times \(t-T_A^*\), and the actual correction must restore nonnegativity. If \(t<T_A^*\), *all* reference constraints are positive by at least a constant times \(T_A^*-t\), and an actual other macro contact in J must cancel its value. The positive-derivative plane case is the same with reversed roles. It follows that
\[
|t-T_A^*|\le C_A r_A(t)/\epsilon .
\]
Consequently
\[
\|R_A(t)-R_A(T_A^*)\|_\infty
\le |t-T_A^*|\,\|K_A^r\|_\infty
=o(r_A(t)).
\]
This is the crucial relative estimate. It does not assume a leading non-affine term of any finite order, and its error is relative to the residual on the **current subset A**, not to the entire original bank. All constants are fixed before ε and may be taken over the finitely many pairs of A.

If \(r_A(T_A^*)=0\) along a sufficiently small scale in this regime, the inequality, with factor less than 1, forces \(r_A(t)=0\), then v=0 and δ=0. Every actual site label of A is thus on the supported face. For a simplicial intermacro four-polytope facet this is impossible when |A|≥4 (there is another macro contact as well); if |A|≤3 all pairs are already direction boundary. For an arbitrary nonsimplicial facet the entire contacted A contains some boundary edge of A, so a graph containing that edge can hit the full facet.

Otherwise, on any sequence with \(r_A(T_A^*)>0\), pass to a subsequence so the normalized reference residual vector \(R_A(T_A^*)/r_A(T_A^*)\) converges to a vector \(g_A\). Its max absolute coefficient is 1, and its three reference coefficients are zero. It is not affine in the direction y's, since an affine function vanishing at the three noncollinear references would vanish everywhere. The relative estimate shows that the actual residuals \(R_A(t)/r_A(T_A^*)\) converge to this **same** vector for all relevant actual nonboundary contact pairs. Also \(\epsilon v/r_A(T_A^*)\) is bounded. Taking a further subsequence for the actual contact pair if needed in its slope, its nonnegative comparisons and equality yield a real lower supporting affine form of the fixed three-dimensional lift \((y_a,g_A(a))\) containing a,b. Thus every such recurring nonboundary pair belongs to a common lower face of this lift. No genericity of this lower face is assumed; it may be highly nonsimplicial or carry nonvertex labels.

## 5. Recursive planar subdivisions deal with all residual degeneracy

This is where it is essential that the preceding comparison is **relative for any subset**, rather than just a single global limit regular triangulation.

Fix a sequence of positive ε tending to zero. Stabilize the finite full labeled facet inventory by passing to a subsequence (all subsets of the finite label universe are finite in number). The oriented normalized support of each recurring facet has a convergent subsequence, chosen concurrently for all these finitely many facets. For each macro i, each one of its at most two fixed qualifying tangent support limits, and **each subset A** of that local label bank of size at least three, form the exact reference line and endpoint above. There are finitely many such objects. By successive finite subsequence selection, for each object its endpoint residual is either identically zero along the subsequence, or always nonzero and the normalized vector converges. These choices are made once for the whole stabilized inventory. In particular every nonzero limit \(g_A\) is fixed independently of which actual facet is considered. Further subsequences for individual actual slopes in §4 retain all these fixed outcomes.

For one i and one support limit, construct a straight-line graph in the direction plane recursively as follows.
1. At a subset A include the boundary edges of conv(y_A). For singleton/two-label subsets include the trivial graph or segment. For a zero-residual branch stop here.
2. For a nonzero normalized residual limit \(g_A\), the lift \((y_a,g_A(a))\) is full-dimensional in 3D by the preceding nonaffinity (thus |A|≥4). Project its genuine lower hull facets (supporting normals with positive last coordinate, orienting the form nonnegative) to the direction plane. Their projected convex polygons form the usual lower regular subdivision of conv(y_A): the lower hull is the graph of the piecewise-affine convex minimum height over the projection, so distinct maximal polygon interiors are disjoint and their common boundaries agree. Add every boundary edge of this subdivision to the graph. Outer direction boundary edges are already included; no third direction label lies in the interior of a projected edge because no three directions are collinear.
3. For each projected lower polygon, recurse on its full lower contact label set \(A_F\), including any nonvertex labels in the face. It is a strict subset of A: all of A on one support plane would contradict the proved nonaffinity. If |A_F|≤3 the recursion is already just its triangle/edge. For a larger face the reference triple is newly fitted **inside that subset**, using all the actual sites of the same other macros as before. Its polygon conv(y_A_F) is exactly the lower polygon being refined.

The recursion terminates, since any genuine child has strictly fewer labels. Every recursively added straight-line edge lies inside its parent's polygon. Distinct sibling polygon interiors are disjoint, and their common boundary edges have precisely the two labeled endpoints; thus recursive graphs in these polygons cannot cross each other or the parent boundary. Each node's subdivision itself is planar. The complete constructed graph is consequently a planar straight-line graph on the original direction labels. Any labels which never occur in a refinement can be treated as isolated vertices, except where already included in boundary edges.

To verify the graph covers an intermacro facet's two local contact labels, start at the whole bank and descend. If they form a direction boundary edge of the current A, that actual pair is already an added graph edge. Otherwise use §4: a zero residual forces all labels of A to contact the actual facet (hence an added boundary edge of A lies in the full facet, and in the simplicial case this cannot occur for a nonboundary pair). In the nonzero case the pair lies in a genuine lower face of the fixed lift. If a lower edge, it is a subdivision boundary edge: every lower edge belongs to some lower facet, since the lower supporting normal with positive height component lies in the cone of its incident facet inward normals and at least one of those normals has positive height component. There are no intermediate collinear labels on that edge. For a 2D lower face, if the pair is a boundary edge of its polygon it is captured; otherwise descend into the strictly smaller complete contact set \(A_F\). The actual pair still belongs to that subset, so §4 applies there unchanged. This descent must terminate. A nonzero branch never leads to a proper face containing all of A. Thus any simplicial repeated pair itself is captured, or in the nonsimplicial case its full facet contains a captured pair (possibly a different pair in A at a zero branch). This verifies coverage of the entire stabilized facet inventory simultaneously.

The proof so far constructs the graph after extracting a subsequence. It proves the claimed **for-all-sufficiently-small-scale existence** by contradiction: if arbitrarily small scales had an inventory which could not be captured by such local planar graphs for the finitely many tangent support classes, choose a sequence of those scales. The above stabilized inventory and fixed limiting support/refinement construction would give the necessary graphs for every element of its subsequence (discarding finitely many scales in the estimates), contradiction. There is no assertion that one graph must work for all ε or that the graph is obtained by a bounded-time calculation.

## 6. Color and scope

Direction-boundary edges are included in every graph. At a source with one or two qualifying tangent limits, the union of its corresponding planar graphs captures every recurring repeated-cluster pattern as above. If there is no tangent limit, use just the direction boundary cycle plus isolates. The union of two planar graphs on the same k labels has, on any r≥3 induced vertices, at most \(6r-12\) edges, hence 11-degenerate and 12-colorable. For convex-position direction labels, each planar straight-line graph is drawable in the same cyclic polygon with all vertices on the boundary. Drawing one in each of the two disks of a sphere glued along that cyclic boundary gives a planar union, so four colors suffice. When only one graph exists its planar four-coloring is also enough. Selecting largest color classes independently inside each already-locally-independent set verifies the numerical claims in §1.

The theorem controls pair-rich intermacro facets only. In an inscribed 4-polytope with a simplicial cross facet using four distinct macro labels, one source singleton at each, there is no repeated pair and nothing in this argument decides that facet. Likewise a within-one-macro facet may have arbitrarily complicated internal higher-order geometry. Thus this removes the entire arbitrary-local-degeneracy branch of the previously studied **rank-two repeated-pair cross architecture at a fixed macro scale**, but not the possibility of a C6 full polynomial-saving construction using all-singleton macro facets or fundamentally different arrangements.
