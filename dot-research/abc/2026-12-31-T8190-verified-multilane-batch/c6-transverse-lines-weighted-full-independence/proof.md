# C6 — Square-root weighted cross independence for generic transverse line refinements, plus full facet independence

## Physical model and new statement

Let p_i (1≤i≤m) be the distinct rational or real unit vertices of a full-dimensional simplicial old four-polytope. Let H hit an edge of each of its tetrahedral facets. Refine each p_i by actual unit sphere paths
\[
   X_{iu}(\epsilon)=p_i+\epsilon u+\epsilon^2
      (a_{iu}-\tfrac12\|u\|^2p_i)+o(\epsilon^2)
\]
for distinct nominal tangent velocity labels U_i, each of which is a **line stock or a singleton**. The line need not pass through zero. Write e_i for a nonzero direction of a line stock. Require the following finite generic directional conditions:

1. For each line macro i, projections of all normalized old chords
\[
             r_{ij}=\frac{p_j-(p_i\cdot p_j)p_i}{1-p_i\cdot p_j}
\]
onto its two-dimensional tangent plane orthogonal to e_i are pairwise distinct. Their convex hull R_i is a full-dimensional polygon; see the preceding square-root selector theorem (full old affine dimension forces the old chord stock to affinely span the tangent three-space). Write K_i for its number of vertices (equal to its number of edges); set K_i=0 for a singleton.
2. For every pair of line macros i,j, the three vectors e_i,e_j,p_j−p_i are linearly independent.

These hold after arbitrarily small independent generic rotations of the finitely many directions in their tangent spaces. For (1) only finitely many chord-difference parallel directions are excluded. For (2), for any chosen e_i the chord is not tangent to p_i, and a three-dimensional tangent space at p_j cannot be contained in span(e_i,p_j−p_i); hence the determinant rank condition is a nonzero polynomial and finite avoidance suffices.

Use generic independent second jets a_{iu} requiring (i) the 3D sector lifts of the predecessor to have every up-to-four-label affine determinant nonzero, and (ii) every scalar fixed-direction lift described below to have all triples noncollinear. All are finitely many nonzero polynomial conditions, so open dense.

Assign arbitrary nonnegative weights w to fine labels, with W_i their sum in cluster i and n_i=|U_i|. Then for all sufficiently small scales:

* There is a subset containing no entire **cross facet** (a facet meeting at least two old macros) with total weight at least
\[
              \frac1{16\chi(H)}\sum_i
                   \frac{W_i}{\max(1,\sqrt{K_i})}.
\]
The subset can be chosen uniformly over sufficiently small scales, since the cross constraints below are fixed by the old stock and first two jets.
* There is a subset containing **no entire actual fine facet** with total weight at least
\[
              \boxed{\quad
              \frac1{16\chi(H)}\sum_i
             \frac{W_i}{\max(1,\sqrt{K_i},n_i^{1/3})}.
              \quad}
\]
For arbitrary high-order paths this latter set may depend on the scale, because actual within-macro facets can vary. No uniformity is required for that claim. No simplicial assumption on the fine polytope is needed.

For example, bounded χ(H), m asymptotic to N^{2/5}, and balanced n_i asymptotic to N^{3/5}, where N is total fine vertices, give α≥Ω(N^{4/5}) in this actual generic transverse-line architecture; K_i≤m−1. This is a lower bound on full independence in a restricted but flexible model, **not** a universal four-polytope lower bound, nor a construction meeting the open sublinear upper goal. It does not imply an improved integral weak coloring bound.

## A finite pair witness graph for all 2+2 and ≥3-macro actual facets

Use the old support limit of the previous generic second-jet theorem. If a fine cross support tends to n_0=h_i p_i+νv (unit tangent v, ν>0) while repeating a label at a line macro i, then v⊥e_i and
\[
                h_i/ν=M_i(v)=\max_{k\ne i}v\cdot r_{ik}.
\]
If at least three old macros are tied under the limiting old support, the projecting chords for at least two distinct other macros both maximize. By injectivity the direction is an outward normal to a polygon edge of R_i. There are just K_i such directions, including all finer facets actually involving at least three macros and those involving only two whose limit happens to touch more.

If a fine facet contains at least two labels in each of two line macros i,j, n_0 is also perpendicular to e_j as well as to e_i and the chord p_j−p_i. By directional transversality these three constraints determine one line of normals in ambient R⁴. There is at most one supporting orientation, since opposite old supports sharing a point would force all old macros into their support hyperplane. If this normal has exactly two tied old macros, r_ij is the unique maximizing projected chord, hence an extreme point of R_i. By projected injectivity each extreme point corresponds to at most one macro j. Thus for each i there are at most K_i additional such directions, obtained by this finite pair test against the old support; if its support ties additional old macros, it was already included in the polygon-edge directions.

For each of the ≤2K_i fixed tangent normal rays v, define height on the line stock
\[
          q_v(u)=v\cdot a_{iu}-\tfrac12M_i(v)\|u\|^2 .
\]
Use the line coordinate s(u). The generic condition (ii) makes every nonvertical exposed edge of (s(u),q_v(u)) an ordinary edge of its upper chain. Whenever repeated actual labels lie there, the effective score functional on the line (projection of actual n_ε onto the line direction divided by ε) must be bounded: an unbounded functional normalized to unit scalar would force a unique maximizing endpoint among distinct s. Taking a subsequential limit of the divided order-two comparisons thus puts the repeated pair on that strict upper chain. The same applies to an actual sequence of any such finer facets by finite-label compactness. Every chain has strictly increasing s; its consecutive edge pairs cross any cut of the ordered line labels at most once.

Define G_i as the union of all these upper chains. It has cutwidth ≤2K_i. A pair in a repeated line macro of an actual ≥3-macro facet, or at either repeated line macro of an actual 2+2 facet, belongs to G_i for every sufficiently small scale. If an actual fine facet has more than four vertices and at least two in each of two macros, the same argument selects a pair; it does not need simplicity of the fine facet.

Any induced subgraph of G_i with minimum degree δ has ≥⌊(δ+1)^2/4⌋ edges crossing the cut after its first ⌊(δ+1)/2⌋ vertices (each prefix vertex has at most prefix-size-minus-one internal neighbors). Hence δ≤⌊√(8K_i+1)⌋−1. This upper bound also bounds the degeneracy and therefore yields for every sublabel set S
\[
                    |G_i[S]|\le3\sqrt{K_i}|S|.
\]
For singleton or zero pair graph the bound is immediate.

## The remaining 3+1 facets use a 3-uniform local triangle selector

An actual cross facet not covered by the preceding pair case or by the macro-H transversal case can only involve two old macros and have at least three labels at one line macro i. Indeed a four-dimensional facet has at least four vertices, and any repeat at ≥3 macros is already covered. For this remaining type n_0 must lie on a 3D sector lift, but it need not have a fixed tangent direction.

Choose any maximizing projected extreme chord r of R_i at v. The actual repeated labels are in a maximizing face of the fixed sector lift
\[
    z_r(u)=\big(s(u),\Pi_{e_i^\perp\cap p_i^\perp}a_{iu}
                              -r\|u\|^2/2\big)
\]
by the same effective scalar limit argument. The maximizing normal (ℓ,νv) is nonzero. Genericity (i) makes its exposed face with at least three labels a triangle if there are at least four labels in the stock; if just three labels, include the single triangle. Thus the union T_i of convex hull triangular facets of these K_i three-dimensional sector lifts hits every such 3+1 finer facet by a hyperedge of three labels. If some stock contains fewer than three labels, use no triples.

For any induced sublabel set S, each old triangle all of whose vertices survive is still an exposed triangle in the convex hull of that subset. If |S|≥4, genericity makes it full dimensional and simplicial, so its number of triangular facets is at most 2|S|−4 by Euler's formula; smaller subsets are trivial. Consequently
\[
                       |T_i[S]|\le2K_i |S|.
\]
Importantly, this is a bound on the induced **triangle hypergraph**, not on its one-skeleton. Coloring the one-skeleton as in the linear selector theorem would lose the square-root gain.

Transversal fine facets with no repeats use four old macros on a common old tetrahedral facet, so they contain an H-edge. This completes the cross classification even when an actual fine facet is nonsimplicial.

## Weighted thinning avoids both types at cost only √K, not K

For any sublabel hypergraph F of edges of size r on a fixed weighted stock, write m(F)=Σ_{e∈F}min_{u∈e}w(u). For S_t={u:w(u)≥t}, the finite layer-cake identity gives
\[
               m(F)=\int_0^\infty |F[S_t]|\,dt.
\]
The hereditary edge bounds above thus give m(G_i)≤3√K_i W_i and m(T_i)≤2K_i W_i. Choose an independent random Bernoulli subset of labels of cluster i with rate p=1/(8L), L=max(1,√K_i). Delete a minimum weight label of each pair or triple wholly included in that initial subset, with union of all deletions (even duplicate deletions can only lower the cost bound). The expected retained weight is at least
\[
    pW_i-p^2 m(G_i)-p^3 m(T_i)
    \ge \frac{W_i}{L}
         \left(\frac18-\frac3{64}-\frac2{512}\right)
    =\frac{19W_i}{256L}>\frac{W_i}{16L}.
\]
Hence a local subset with this weight exists. Choose one proper macro color class of H of maximum sum of these guaranteed local weights, retaining only the local subsets of those macros. Each cross facet is defeated either by its mandatory pair or triple or by its old H-edge. At least the average over χ(H) macro classes is attained. The argument allows arbitrary weights and does not multiply a pair-color palette by a triangle-color palette.

## Include actual inner facets with a fourth-order term

At any one sufficiently small actual scale the fine stock is full-dimensional (since old macros are full-dimensional and distinct). For every facet contained in one macro i choose four affinely independent vertices on it; define the local 4-uniform set Q_i of those contact tuples. For any sublabel set S in that macro, each retained four-tuple remains supported by its original hyperplane. Distinct original facets cannot share this three-dimensional affine hull: four affinely independent points determine the ambient hyperplane. If conv S is four-dimensional, distinct retained tuples therefore correspond to distinct facets of conv S. If it is three-dimensional, they all determine its affine hull and at most one such tuple occurs; lower dimension permits none.

For a four-polytope on s vertices the number of facets is at most s(s−3)/2: compatibly triangulate its boundary using no new vertices (pulling triangulation); the resulting simplicial 3-sphere has f_2=2f_3 and Euler f_0−f_1+f_2−f_3=0, hence f_3=f_1−f_0≤s(s−3)/2. Each former facet has at least one tetrahedron, giving the same upper bound for it. Consequently for any S, including the lower-dimensional cases,
\[
                         |Q_i[S]|\le \tfrac12 n_i |S|.
\]
The layer-cake bound gives m(Q_i)≤n_iW_i/2. Repeat the preceding local weighted thinning with L=max(1,√K_i,n_i^{1/3}) and delete a minimum weight label from every fully sampled pair, triple or quadruple. The additional expected loss ≤n_i p^4 W_i/2 ≤W_i/(8192L) leaves the total above W_i/(16L). The macro color-class selection still kills all transversals and all cross facets, while the local quadruple deletions also kill inner facets. This proves the full actual weighted bound claimed.

The pair witnesses require the directional transversality of the two line macro edges. Without it the possible 2+2 limiting supports can fill an entire sector continuum; our earlier linear all-pair lower example specifically uses independently varying outer velocity edges and is not in this all-line model. Repeated nominal velocities, nonlinear leading paths with coincident labels, arbitrary-dimensional velocity stocks, and non-generic second jets are likewise not covered.

## Exact independent controls

Run `node check.mjs` (Node 18+, no dependencies). Three banks of rational old sphere stocks use all lines or a mixture of lines/singletons, with generic independent integer tangent directions at each macro and generic second jets. The checker constructs every projected polygon, every old support normal from the three-vector transversality constraint, and the corresponding exact scalar-height upper chains and 3D triangle sector hulls. It tests ordered cutwidth, induced pair/triple edge bounds on every sublabel subset, and exact finite weighted optimum against the layer-cake expectation. The two rational scales use independent chart-generated physical sphere placements. It enumerates **all actual facets** at both, verifies whether each lies in the proper cross/inner witness type, and independently constructs an actual full facet-free weighted subset using exact local subset enumeration followed by macro color-class selection.

The six actual stocks contain 698 facets total: 654 cross, 44 inner; these include 118 actual 2+2 and 160 actual 3+1 cases. Across the banks, 382 local induced subsets and 63 weighted tests were checked for cross witnesses; the additional inner-quadruple and global actual facet-free controls are included in the 4,132 exact assertions. This is physical geometry with independently verified supporting hyperplanes. The continuum proof, rather than the finite examples, gives the asymptotic result.
