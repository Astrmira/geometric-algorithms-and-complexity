# C6 — Sharp square-root local sector bound for actual cross facets involving at least three macros

This sharpens the local-selector bound in `c6-generic-second-jet-sector-coloring` under an explicit generic projection hypothesis. It applies to **actual** inscribed four-dimensional fine polytopes, not to an abstract facet hypergraph.

## Theorem and scope

Use the old full-dimensional simplicial inscribed four-polytope, the macro facet-hitting graph H, the distinct nominal tangent velocities, the actual unit-sphere paths
\[
 X_{iu}(\epsilon)=p_i+\epsilon u+\epsilon^2(a_{iu}-\tfrac12\|u\|^2p_i)+o(\epsilon^2),
\]
and the old normalized chords r_ij of the predecessor. For every nominal velocity edge E with direction e, assume the projections of the old chords r_ij (j ≠ i) onto the two-dimensional tangent plane perpendicular to e are **pairwise distinct**. Their convex hull R_{i,E} is a genuine polygon: the old r_ij affinely span the three-dimensional tangent space. Indeed the homogeneous coordinates of p_j are, up to a positive factor, proportional to
\[
 (\|r_{ij}\|^2-1,2r_{ij},\|r_{ij}\|^2+1)
\]
in an orthonormal chart centered at p_i. A linear affine relation on r_ij therefore gives a hyperplane containing all old p_j and p_i, contradicting old full dimension. Consequently the projection has affine dimension two.

Let K be the maximum number of edges of any such polygon (at least three, or set K=3 if no nominal edges). For each polygon edge choose its outward normal v in the tangent plane perpendicular to E. For every nominal E and each such v impose the generic condition that all triples of distinct line labels (s(u),q_v(u)) are noncollinear, where
\[
 q_v(u)=v\cdot a_{iu}-\tfrac12M_i(v)\|u\|^2,
 \qquad M_i(v)=\max_{j\ne i}v\cdot r_{ij}.
\]
Keep the planar velocity-face genericity of the predecessor (each projected affine circuit is broken by its lifted height). All these second-jet conditions are finitely many nonzero affine polynomial inequalities in independent tangential jet components; hence they hold on an open dense set for fixed old stock and first velocities. The projected-chord injectivity is also a generic condition on nominal edge directions: equality of two projections occurs only when the edge direction is parallel to their nonzero difference. These can be avoided by an arbitrarily small generic rotation of the whole local velocity stock, preserving its face incidences.

Then for all sufficiently small scales there is a fixed weak coloring of every actual fine facet involving at least three old macros by at most
\[
    12\lfloor\sqrt{4K+5}\rfloor\chi(H)
\]
colors. Without planar velocity stocks, replace 12 by 4. Every actual transversal fine facet is also covered (it uses exactly four old macros), as is any two-macro fine facet whose macro pair is an H-edge. On each nominal edge the proper local selector palette grows only as O(√K). This is sharp in order for an edge-selector strategy, even when the old hitting graph is three-colorable.

There is no conclusion here for arbitrary two-macro fine facets not hit by H or single-macro fine facets. The sharpness below is not a lower bound on unrestricted weak chromatic number or on independent-set size.

## Actual supports force discrete polygon-edge directions

Take any sequence of actual fine support facets meeting at least three old macros, with fixed participating labels, at scales tending to zero. Pass to a convergent subsequence of unit support normals n_ε → n_0. If repeated labels lie at macro i, put n_0=h p_i+νv, with tangent v of unit length and ν>0. As in the predecessor, support at a second macro forces h/ν=M_i(v). In the present situation there are at least two different such other macros. If a repeated pair is on a nominal velocity edge E, the first-order score equality forces v perpendicular to E. The two other macros have distinct projected chords by injectivity, both maximizing v. Thus this direction exposes a nontrivial segment of the genuine polygon R_{i,E}. Since v is nonzero, the exposed face is one of its polygon edges. This reduces the continuum of sector normals to at most K fixed outward normal rays.

For this fixed v, compare actual fine scores of all labels along E, divide by ε², and take limits. The effective line functional (the projection of n_ε onto E's direction, divided by ε) is bounded: a divergent one would force the unique maximizing endpoint, contradicting the repeated pair. Along a subsequence, the selected pair belongs to a maximizing set of the scalar height lift (s(u),q_v(u)) for some linear functional (ℓ,ν). Noncollinearity of every triple ensures an exposed face with at least two labels is a single edge of the upper convex hull chain; it contains exactly those two labels. Every such chain, ordered by line parameter s, contains the two extreme endpoints and has strictly increasing line coordinates.

If no repeated pair belongs to any nominal edge, the previous planar velocity-face argument applies without change. Its effective functional cannot diverge, because that would force a repeated pair into a proper edge. The bounded limit gives an edge of its planar upper subdivision not deleted by the same-edge removal. Consequently an off-edge planar face graph or one of the discrete upper chains always hits the repeated labels.

All statements about actual sufficiently small-scale facets follow by the usual finite-label compactness contradiction: an infinite sequence of failing facets yields fixed labels and a convergent normal, for which the preceding limit analysis provides the missing witness. No series assumption on normals or on higher-order path terms is made.

## Cutwidth, chromatic number, and endpoint gluing

Fix a nominal edge E and order all its labels by s. Include every adjacent pair in every upper chain for the K_E discrete polygon-edge normal directions. Each chain crosses any cut of the ordered vertex list at most once; the union graph G_E consequently has cutwidth at most K_E (the maximum number of edges crossing a cut). Add the pair of extreme endpoints if absent, increasing cutwidth by at most one.

For any induced subgraph of this augmented graph with minimum degree δ, order its vertices by the inherited order. For δ≥1, take the first h=⌊(δ+1)/2⌋ vertices; each has at most h−1 neighbors in that prefix, so at least
\[
   h(δ+1-h)=\lfloor(δ+1)^2/4\rfloor
\]
distinct edges cross the cut. The case δ=0 is trivial. A cut in the induced order comes from an original cut and therefore has at most K_E+1 edges. Hence
\[
    (δ+1)^2\le4(K_E+1)+1,
\]
and the augmented graph can be properly colored by c_E=⌊√(4K_E+5)⌋ colors using a degeneracy order. This is a deterministic elementary coloring argument, not a generic graph chromatic estimate based only on edge density.

First color the nominal velocity hull corner graph by four colors, as it is planar, a cycle, or a single edge. Since the common palette c=⌊√(4K+5)⌋ is at least four, each nominal edge coloring can be palette-permuted to match the endpoint colors, which are different; different nominal edges share only endpoints. Combine that single local edge color with the color of the off-edge face graph, using 4 for full-dimensional velocity stocks or at most 12 for two planar sheets. Finally combine with any proper H-colors at macros. A repeated macro in a fine facet of the desired type is distinguished by a same-macro witness. A transversal facet lies on one old tetrahedral face and contains an H-edge. A fine two-macro facet with its macro pair in H is distinguished automatically.

Without the additional distinct-projection assumption, a polygon vertex with multiple old chords can support three macros while its normal direction varies continuously inside its sector, defeating the discrete argument. Exactly two macro facets similarly need not force an exposed polygon edge. The linear-in-K predecessor covers those generic cases; the current square-root improvement deliberately does not.

## Order-sharp physical lower family, including the added genericity

Use the earlier rigorous physical construction `c6-generic-line-cross-selector-clique`, with N distinct collinear nominal velocities s_a=16^a, and Q=binom(N,2) pair target directions v_ab=(2(s_a+s_b),−1). Their support values h_ab=2(s_a²+4s_as_b+s_b²) form a strictly convex ordered chain of pair targets; the predecessor built the genuine projected old-chord polygon of K=Q+1 distinct vertices. At each pair direction, exactly two old chords of consecutive polygon vertices maximize. Two local fine labels a,b uniquely maximize the second-order score after adding an appropriate line functional (the negative product of squared root distances, in the unperturbed jets). The old tetrahedron-hitting graph H is 3-colorable and contains no edge on any designated three-macro triple. For all sufficiently small physical sphere scales every pair (a,b) is therefore the only repeated-macro pair in an actual strict tetrahedral cross facet with exactly three old macros and no macro H-edge.

The original proof used finite strict margins and an arbitrarily small generic independent tangential jet perturbation. We can impose the present extra noncollinearity for all K fixed scalar-height lifts simultaneously, since each triple determinant is a nonzero affine polynomial in independent jets, and all desired strict pair margins persist under a sufficiently small perturbation after readjusting the one line functional. Thus all assumptions here hold, including pairwise distinct projected old chords.

Every local selector strategy of the stated form that witnesses these facets by a same-macro edge must contain every pair, the clique K_N. It therefore needs at least
\[
      N=\Theta(\sqrt{K}).
\]
This is a bound on this strategy only; different macro coloring rules or joint hypergraph witness selection could avoid these local edges. The leading constant in the universal local palette bound is not claimed sharp.

## Exact controls

The standalone `check.mjs` has independent upper and lower sections; Node 18+, no dependencies. It uses exact BigInt rational homogeneous coordinates. The upper section checks projection injectivity, genuine exposed edge normals, every specified scalar-height triple noncollinearity, exact fixed-normal upper chain support, cutwidth, proper coloring and endpoint gluing, and enumerates every actual fine facet for four macro/velocity banks (skewed cube, line, plane and pyramid) at two rational scales with independent third-order perturbations. It checks all actual ≥3-macro facets have a local or macro witness and checks additionally every actual two-macro facet whose macro pair is an H-edge. The lower section independently verifies the real predecessor clique construction for N=4,5,6 with the **additional** scalar genericity and all new discrete-chain unions equal to the complete graph; it verifies all designated strict fine tetrahedra at two exact rational scales. These controls are finite tests of the continuum proof, not its substitute.
