# C6 — Edge-local adaptive weighted independence for arbitrary-dimensional generic macro velocity stocks

## Statement

Use the actual spherical refinement model, old full-dimensional simplicial four-polytope p_i and its facet-hitting graph H of the previous second-jet sector theorem. Each macro now has an arbitrary finite stock of distinct tangent velocity labels U_i (dimension zero to three, including face and edge interior labels); n_i=|U_i|. Actual unit-sphere paths satisfy
\[
 X_{iu}(\epsilon)=p_i+\epsilon u+\epsilon^2(a_{iu}-\|u\|^2p_i/2)+o(\epsilon^2).
\]
No restriction on their higher-order terms is made.

For a nominal velocity edge E at macro i (the full line if U_i is collinear), let e be its direction, n_E the number of its labels including the two extreme endpoints, and K_E the number of vertices of the old projected-chord polygon
\[
 R_{i,E}=\operatorname{conv}\{\Pi_{p_i^\perp\cap e^\perp}r_{ij}:j\ne i\},
 \qquad r_{ij}=\frac{p_j-(p_i\cdot p_j)p_i}{1-p_i\cdot p_j}.
\]
Assume for every nominal edge that these projected chords are pairwise distinct. The polygon is genuine two-dimensional by old full dimension. Assume also that for any nominal velocity edges E,E′ belonging to different old macros i,j, their directions e,e′ and chord p_j−p_i are linearly independent. These are finite generic requirements achievable by arbitrarily small independent rotations of nominal stock directions in their tangent spaces, as in the transverse-line theorem.

Define D_E as follows using **only the old stock and first velocities**. For each non-H old pair i,j and each nominal edge E′ of j, consider the one-dimensional orthogonal complement to span(e,e′,p_j−p_i). Include its unique supporting ray if it supports exactly the two old macros i,j and no others. Project the ray onto p_i's tangent space; after identifying positive multiples, let D_E be the count of different resulting rays. It is at most the sum of nominal edge counts of those other macros j whose projected chord is a vertex of R_{i,E}; indeed the unique two-macro old support forces that chord to be the unique extreme maximizer. This finite count permits multiple directions per eligible external macro.

Set
\[
    A_E=\min\{K_E,\sqrt{K_E+D_E},n_E\}.
\]
For a fine label u in the relative interior of a nominal velocity edge, define A_{iu}=A_E (its unique such edge). For all other labels including hull corners, set A_{iu}=1. Keep the second-jet genericity of the earlier sector theorem (all planar projected affine circuits broken; sector lifts every up-to-four-point affine independent), and additionally noncollinearity of all scalar lifted label triples for the finitely many polygon-edge directions and added D_E directions. All are finite nonzero polynomial conditions in the independent tangent jets, so open dense.

Assign arbitrary nonnegative weights w_{iu}. For all sufficiently small scales the actual fine polytope admits a set containing no whole cross facet of weight at least
\[
   \frac1{256\chi(H)}
      \sum_{i,u}\frac{w_{iu}}{\max(1,A_{iu})}.
\]
It admits a set containing no whole actual facet of weight at least
\[
   \boxed{
   \frac1{256\chi(H)}
     \sum_{i,u}\frac{w_{iu}}{\max(1,A_{iu},n_i^{1/3})}}
\]
at each sufficiently small scale. The cross-only witness family and resulting set can be fixed independently of higher-order path terms at sufficiently small scales (threshold depends on the paths); the full-facet set may vary with scale. No fine simplicity assumption is required.

This is a weighted, local-size-sensitive extension of the transverse-line square-root theorem and general-sector linear coloring theorem. It distinguishes edges of the same macro with widely differing support-sector complexity; extreme corners and non-edge labels incur no such cost. If no nominal edge contains an interior label, the local cross factor is uniformly constant. The result remains a lower bound in a structured refinement model, not a universal 4D polytope bound or an upper construction for the original C6 question.

## The fixed local witness inventory

Use G0_i comprising the velocity hull corner graph (planar in dimensions ≤3) and the off-edge planar-face upper subdivision edges of the first generic second-jet theorem, with pairs sharing a nominal edge removed from those subdivision graphs. In dimension three these off-edge graphs glue to a single planar graph on the velocity hull boundary. In dimension two they are a union of two planar graphs (two normal choices); lower dimensions have none. Thus G0_i is a union of at most three planar graphs, each induced subgraph on b≥3 labels having fewer than 9b edges. It is 17-degenerate. Orient its edges from earlier to later in a degeneracy deletion order, giving outdegree at most 17. The orientation is independent of all weights.

For each nominal E create three possible pair selectors:

* The union of the planar one-skeletons of its K_E three-dimensional sector lifts of the first generic second-jet theorem. Every induced set S on that edge has at most 3K_E|S| pairs. It covers every actual repeated pair lying on E, without using transversality.
* The union of upper convex chains of the scalar lifts (s(u),v·a_{iu}−M_i(v)||u||²/2), for its K_E polygon-edge directions and D_E extra directions. It has cutwidth ≤K_E+D_E as each chain crosses each line-coordinate cut at most once. By the minimum-degree prefix argument of the previous square-root theorem, its induced edge count is at most 2√(K_E+D_E)|S|.
* The complete graph on the edge's n_E labels. It has induced edge count at most n_E|S|/2.

Choose whichever achieves the displayed minimum A_E. It follows that the resulting pair graph G_E satisfies |G_E[S]|≤3 A_E|S|.

Also use a 3-uniform hypergraph T_E, the union of triangular facets of the K_E generic three-dimensional sector lifts; for a stock of exactly three labels include that triple. Its induced triple count is at most 2K_E|S|, since an old triangle on surviving labels remains a supporting triangle in their (generic) 3D hull, and planar Euler counting applies; it is also at most n_E²|S|/6 by the unrestricted number of triples. Since A_E²≥min(K_E,n_E²) we have
\[
                             |T_E[S]|\le2A_E^2|S|.
\]

## Coverage of every actual cross facet, not just formal contacts

The old and first/second-order support limit arguments are those of the previous packets. For any actual repeated-macro cross failure along scales tending to zero, fix its participating labels and pass to a limiting old unit support n_0=h p_i+νv at a repeated i, ν>0. The old support ratio is h/ν=M_i(v). A repeated label pair not sharing a nominal edge must lie on a planar maximizing face, with bounded effective face functional (divergence would push all repeated labels into a proper edge). Its pair then belongs to G0_i by the generic planar upper-face argument. If two repeated labels are the two endpoints of a nominal edge, the pair also belongs to G0_i.

For any repeated pair lying on E, the limiting tangent direction v is perpendicular to e. The effective line functional is bounded, since if divergent it forces a unique extreme endpoint. Thus every selected repeated pair with a fixed v belongs to its scalar upper chain, and every actual repeat belongs to an exposed face of a suitable 3D sector lift. If the limiting old support touches ≥3 macros, at least two distinct projected old chords attain M_i(v), so v is a polygon-edge normal included in the discrete selector. If a fine facet has exactly two macros with ≥2 labels in each:
- if either repeated macro has a pair not sharing a nominal edge or a corner-edge endpoint pair, G0 provides a witness;
- otherwise choose a repeated pair along a nominal edge of each macro. The limiting normal is orthogonal to these two edge directions and the macro chord. Transversality makes its ray unique; if exactly two old macros tie, it is one of the D_E rays at each edge unless their old pair lies in H, a case defeated directly by the macro color. If more old macros tie, the polygon-edge directions already cover it.

Consequently either selected pair option (sector union, discrete chain union, complete graph) supplies the needed witness for these facets. In particular the two-macro continuum that caused the linear all-pair selector lower is not silently counted as a single discrete direction per external macro; D_E counts directions across *all* its eligible edges.

The remaining cross case is two macros with ≥3 labels at one and one at the other. If any repeated pair is off-edge or the two endpoints of a nominal edge, G0 provides a witness. Otherwise all repeated labels must lie on the same nominal edge: if all were hull corners then any pair sharing an edge would be its endpoint pair; if any is not a corner it either belongs to a unique nominal edge or none. In the latter case an off-edge pair exists; in the former all other repeated labels must share that one edge. The effective sector lift then has an exposed simplicial triangle (or the single triple in a size-three stock), so T_E witnesses this fine facet. If a facet has ≥4 participating macros and no repeated label, the simplicial old support forces exactly four old macros on an old facet and hence contains an H-edge. These cases exhaust all possible actual facets with at least four affinely independent vertices, also nonsimplicial ones.

The finite-label compactness contradiction proves all these fixed witnesses cover every actual cross facet of every sufficiently small scale: if not, choose fixed failing facet labels along a sequence and apply the preceding limit argument. No convergence rate or power series expansion of support normals is assumed.

## Weighted adaptive thinning without a high-degree corner penalty

For each macro separate labels into velocity hull corners and noncorners. At any n_i let L(u)=max(1,A_{iu}) for the cross-only theorem, or max(1,A_{iu},n_i^{1/3}) for the full theorem. First retain the category (corners or noncorners) with larger sum Σ w(u)/L(u); it contributes at least half the original. This separation is important: distinct nominal edge interiors are disjoint, but arbitrary high-degree corners could otherwise appear in many edge witness graphs. In the corner-only category all pairs belonging to nominal edges are endpoint pairs already in G0_i, and edge triple witnesses are impossible. In the noncorner category the pair and triple groups of different E involve disjoint label sets, and every active label on a given E has the same L.

On the chosen category independently sample label u with probability p_u=1/(64L(u)). Write B=Σ p_u w(u) over that category. Delete a label from each violated witness in the initial sample, charging the cost of duplicate deletions at most repeatedly.

For G0_i, delete the directed tail from each violated pair. Since every p≤1/64 and every outdegree ≤17, its expected lost weight is at most (17/64)B.

For each edge in the noncorner category, p=p_E is constant on its labels. Delete a minimum weight vertex from each violated pair G_E or triple T_E. For arbitrary nonnegative weights z, the layer-cake identity Σ_{e∈F}min_{u∈e} z(u)=∫ |F[{u:z(u)≥t}]|dt applies to any finite hypergraph F. The hereditary density bounds therefore give costs at most 3A_E p_E² Σ_E w and 2A_E² p_E³ Σ_E w. As L≥A_E, these together sum over all disjoint edge interiors to at most (3/64+2/64²) B. They vanish in the corner-only case (duplicates of G0_i ignored).

For the full-facet theorem, at the chosen actual scale assign each actual inner facet one affinely independent four-tuple of contacts inside its macro and call this local 4-uniform hypergraph Q_i. The induced quadruple count obeys |Q_i[S]|≤n_i |S|/2, by the distinct-support and boundary-pulling-Euler argument from the preceding weighted full-independence theorem. This remains valid for nonsimplicial actual fine facets. For a fully sampled quadruple, delete the label minimizing p_u w_u, not necessarily the smallest w_u. Its expected lost weight is at most
\[
             (\max p)^3\min_{u\in e}(p_u w_u).
\]
The layer-cake identity applied to the *sampling-adjusted* weights p_u w_u thus bounds this additional loss by (max p)^3 n_i B/2 ≤ B/(2·64³), since all L≥n_i^{1/3}. This is why unequal probabilities on a quadruple do not compromise the bound.

Total expected retained weight is at least
\[
     B\left(1-17/64-3/64-2/64^2-1/(2\cdot64^3)\right)>B/2.
\]
For the cross theorem omit the final term. Remembering the initial category choice gives at least 1/256 Σ w(u)/L(u) within each macro. Choose one proper H-color class with greatest total guaranteed local weight, losing a further factor at most χ(H). The union of the chosen local subsets cannot contain any actual cross facet by the fixed witness completeness and macro-H cases; in the full model it contains no inner facet either. This proves both formulas.

## Independent exact controls

Run `node check.mjs` (Node 18+, no dependencies). It uses exact BigInt rational homogeneous sphere macros and tangent bases, mixed velocity stocks of affine dimensions 0,1,2,3 (including actual edge-interior and face-interior labels), and generic integer second jets. It constructs all relevant projected polygons, every feasible additional old two-macro normal from other nominal edges, actual sector-lift hulls and exact fixed-normal scalar upper chains, chooses the local pair-selector minimum, and tests the hereditary pair/triple edge density on every edge sublabel subset. For each pair of actual rational scales it enumerates all actual fine facets, checks cross witnesses against H and the local inventory, and tests the inner quadruples. Exact finite weighted optimization of each selected category is checked against the explicit unequal-probability deletion expectation, then the actual union of selected macro-color-class subsets is independently tested against every actual facet.

Two mixed banks at two rational scales contain 572 actual fine facets, 480 cross and 92 inner. Of the cross, 36 are genuine 2+2 without any macro H-edge and 114 are 3+1 without H; four of these actual facets require the triangle witness rather than a pair. There are 30 nominal edge stocks; the minimum chooses 20 discrete selectors and 10 complete graphs, while the sector lift hulls are also explicitly computed and checked for genericity. All 3,576 assertions pass. This tests the geometric witness interface and the variable-weight probability proof on actual polytopes; the continuum proof supplies the general claim.
