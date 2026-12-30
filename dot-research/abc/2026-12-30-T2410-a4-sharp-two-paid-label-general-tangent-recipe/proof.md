# A4 — Sharp weighted two-paid-label tangent recipe: 2/9, even for arbitrary nonconvex lifted macro supports

## Scope and main theorem

In the macro-clone scheme of A4, fix a finite arbitrary spatial support with positive normalized macro weights \(w_i\). For each macro label \(i\) permit one arbitrary affine slope line \(s\cdot v_i=r_i\), where \(v_i\ne0\) is horizontal. A full witness for a macro pair is a strict downward cap containing both endpoints, paying its entire macro trace. A one-isolated-endpoint tangent witness is a cap through one macro endpoint \(i\), with slope on its common line, strictly containing the other endpoint and having every non-isolated macro comparison strict; it pays its strict interior labels and not \(i\). Also require a full strict witness for every macro label for its two-clone same-cluster pairs. The lifting/cloning lemma proves the infimum \(\delta_{\rm down}\) is at most a common upper bound on the paid masses of this recipe.

Assume a chosen witness for every macro pair and within-cluster case has a **paid support of at most two labels** (not merely small weight), and all paid masses are at most \(b\). Allow arbitrary spatially nonconvex macro geometry, arbitrary real weights, arbitrary independent affine slope lines, all available full/tangent cap traces and pairwise orientation choices.

**Theorem.** Necessarily \(b\ge2/9\). The bound is attained in the limiting recipe by the usual nine-center construction, and the companion replay gives a fresh exact integer nine-center realization with 21 full two-site witnesses and 15 one-isolated-endpoint two-paid-site witnesses, including actual arbitrary-affine-line tangent microclones.

Thus the entire two-paid-label one-isolated-endpoint route, including reweighting, hidden macro points and generalized tangent slopes, cannot improve the known \(3/14\) unrestricted upper bound. This is a sharp obstruction to a particular recipe class. It is **not** a lower bound \(2/9\) on \(\delta_{\rm down}\) for arbitrary caps or other blowup mechanisms; indeed \(3/14<2/9\) is already known using six-paid-label witnesses.

## 1. Exact two-end compression of a tangent line

Parameterize a chosen affine slope line at label \(i\) as \(s(t)=s_0+t d\), passing through a fixed macro label via the cap intercept \(z_i-s(t)\cdot x_i\). For each other label \(j\), the relative score to \(i\) is
\[
 z_j-z_i-s(t)\cdot(x_j-x_i).
\]
As a function of \(t\) this is affine. Thus the set of parameters where \(j\) is strictly inside the tangent cap is a half-line, the whole line, or empty. It may be undefined as a strict witness at finitely many boundary roots; the argument below only uses chosen strict witnesses.

Given any finite family of selected tangent witnesses at \(i\), take a witness of least parameter and a witness of greatest parameter. Any other label lying strictly in any selected cap lies strictly in at least one of these two extreme caps: an affine function negative somewhere in the interval between the two parameters cannot be nonnegative at both ends. Their union covers the interior labels of every selected witness, in particular all partners that \(i\) was to isolate itself against. The two witnesses retain their original paid cardinalities and mass constraints.

In fact this is an exact simplification of the general affine-slope-line recipe: conversely any two actual strict tangent caps through \(i\) have slopes \(s_1,s_2\), which define a common line \(s\cdot v_i=r_i\) for a nonzero perpendicular \(v_i\) and \(r_i=s_1\cdot v_i=s_2\cdot v_i\). If the slopes coincide, use any line through that slope. The general tangent microclone lemma (previous packet) then realizes both chosen caps on the same 1D microcurve. Therefore for general affine lines, selecting at most **two arbitrary tangent masks per macro site** is equivalent for pair coverage to using an arbitrary number of witnesses along one common line. This does not hold if the line is additionally required to pass through a specified exposing slope, as in the older paraboloid-only recipe.

## 2. Half-integral weighting reduction on the same geometry

Assume towards contradiction that the recipe has \(b<2/9\). Fix the actual chosen witnesses and their paid label masks; do not change any cap or its orientation. Optimize the following finite linear program on their original labels:
\[
 \max \sum_i x_i,\qquad
 0\le x_i\le1,\qquad
 \sum_{i\in M}x_i\le1 \quad\text{for every chosen paid mask }M .
\]
The original vector \(x_i=w_i/b\) is feasible. Its sum is \(1/b>9/2\). The upper bound \(x_i\le1\) follows already from the full within-cluster witness containing label \(i\), so it does not impose an extra assumption. Since every paid mask has one or two labels, the only nontrivial constraints are edge inequalities \(x_i+x_j\le1\).

This polytope has half-integral extreme points. For completeness, take a vertex and the graph on its strictly fractional variables with edges for tight \(x_i+x_j=1\). Any bipartite component (including a singleton) could be perturbed a small amount in alternating directions preserving its tight edges and all other slack inequalities, and remaining strictly between zero and one. This contradicts extremality. Each fractional component therefore contains an odd cycle, which forces all its variables to be exactly \(1/2\). Variables at their box boundaries are zero or one. A bounded linear program attains its optimum at such a vertex.

Choose an optimal extreme point; its objective is a half-integer strictly exceeding \(9/2\), hence at least five. Remove all zero-weight labels and restrict the unchanged chosen geometric witnesses to the remaining support. This deletion preserves strict interior/exterior signs, the common slope-line property, the chosen isolated endpoints whenever their pair remains, and all paid-mass and cardinality bounds. It removes any need for within-cluster witnesses of deleted labels. Every remaining label still has its original full within-cluster witness. No geometric relocation is used in this LP step.

Let \(H\) be the number of remaining labels of weight one and \(M\) the number of remaining labels of weight \(1/2\) in the scaled LP units. Put \(t=H+M\). Then
\[
                         2H+M\ge10.                         \tag{1}
\]
Every pair of this positive support belongs to an actual downward cap of at most three positive labels: a full paid trace has at most two, and a tangent trace has at most two paid labels plus its isolated endpoint. The all-small-inventories downward cap3 theorem from the previous packet gives \(t\le9\), since \(\binom t2>6t-18\) for \(t\ge10\). Necessarily \(H\ge1\).

## 3. A single common planar support graph

Use the previous common descent triangulation theorem on the remaining positive support. There is a single simple planar graph \(G\) on these \(t\) labels such that every nonempty downward cap trace induces a connected subgraph. In particular an isolating two-label trace is an edge of \(G\). Projected degeneracies cause no issue: strictify and perturb the finite family of cap traces in that theorem to get the common abstract planar support. We do not need \(G\) to be the exact two-cap graph or all labels to be lower exposed.

Call the weight-one labels heavy, the half labels middle. Every heavy-heavy pair must use a tangent witness since its full paid mass would be two. Its paid labels contain the other heavy endpoint alone, because adding any other positive label would exceed one; hence its underlying trace is exactly the pair. Thus the heavy labels induce a clique in \(G\), so \(H\le4\) by planarity.

Use the chosen recipe to orient every heavy-heavy and heavy-middle pair from its isolated endpoint toward the paid partner. These pairs cannot use full witnesses. Also orient a middle-middle pair when it is a nonedge of \(G\): a full witness on two paid labels would give an exact two-label cap and hence an edge, so its chosen witness must be tangent. Compress each site's chosen tangent witnesses to its two extreme traces as in §1, and use only these two masks to cover all originally oriented partners. Each compressed trace still induces a connected \(G\)-subgraph after adding its isolated site.

## 4. Separate counts of heavy-heavy, heavy-middle and middle-middle

Write
\[
 a=\binom H2,\qquad c=\binom M2 .
\]
An outgoing arc toward a paid heavy label consumes a mask containing exactly that heavy label and no other positive label. Distinct outgoing heavy partners therefore require distinct masks.

**Heavy tails and cross adjacency.** The \(a\) heavy-heavy arcs consume at least \(a\) of the at most \(2H\) available masks at heavy tails. A remaining mask serving middle partners contains at most two middle labels (their paid mass is at most one). Consequently the number of heavy-to-middle arcs is at most \(2(2H-a)\). Thus at least
\[
                      J_0=\max(0, HM-4H+2a)                  \tag{2}
\]
cross arcs are middle-to-heavy.

There is a stronger count for nonadjacent middle partners. A tangent cap containing a heavy isolated label and its at most two paid middle labels must have a neighbor of the heavy label among the paid labels; otherwise the induced cap subgraph would be disconnected. So each such mask can cover at most one nonadjacent middle partner. A heavy-middle nonedge cannot be oriented middle-to-heavy, for that mask pays the heavy alone and its underlying exact-two trace is an edge. Hence all cross nonedges are heavy-to-middle and number at most \(2H-a\). The cross adjacency count is at least
\[
                             R=HM-2H+a.                      \tag{3}
\]

**Middle tails and middle nonedges.** Each of the at least \(J_0\) middle-to-heavy arcs reserves one singleton-heavy paid mask at its middle tail. The entire middle population has only \(2M\) masks, thus \(J_0>2M\) is already impossible. For a middle-middle nonedge, the requisite tangent mask has a paid middle partner. It cannot additionally contain a heavy label by the mass bound, and it contains at most two paid middle labels. Its induced connected trace again forces at least one paid label adjacent to the isolated site. Each remaining mask covers at most one nonadjacent middle partner. Consequently the number of middle-middle nonedges is at most \(2M-J_0\).

These three counts concern disjoint classes of graph edges. Combining them gives, for \(J_0\le2M\),
\[
 |E(G)|\ \ge\ a+R+c-\min(c,2M-J_0).                            \tag{4}
\]
Planarity requires \(|E(G)|\le3t-6\).

## 5. All ten possible integer cases

There are exactly ten choices \(1\le H\le4\), \(H+M\le9\), \(2H+M\ge10\). All are contradicted without further assumptions about the cap geometry.

| \(H\) | \(M\) | \(t\) | \(R\) | \(J_0\) | \(2M-J_0\) | Lower edge bound (4) | Planar max |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 8 | 9 | 6 | 4 | 12 | 22 | 21 |
| 2 | 6 | 8 | 9 | 6 | 6 | 19 | 18 |
| 2 | 7 | 9 | 11 | 8 | 6 | 27 | 21 |
| 3 | 4 | 7 | 9 | 6 | 2 | 16 | 15 |
| 3 | 5 | 8 | 12 | 9 | 1 | 24 | 18 |
| 3 | 6 | 9 | 15 | 12 | 0 | 33 | 21 |
| 4 | 2 | 6 | 6 | 4 | 0 | 13 | 12 |
| 4 | 3 | 7 | 10 | 8 | −2 | impossible | 15 |
| 4 | 4 | 8 | 14 | 12 | −4 | impossible | 18 |
| 4 | 5 | 9 | 18 | 16 | −6 | impossible | 21 |

Contradiction. Thus \(b\ge2/9\).

The proof crucially uses the paid cardinality bound of two, single isolated endpoint, and one common line per isolated site; it does not extend by replacing “two” with a weight-only threshold. The count of available masks follows from the affine line property and not from an arbitrary externally imposed limit on witness count. The graph is the common planar support for connected traces (not assumed to equal the exact two-cap graph). This is why the argument applies to nonconvex lifted geometry and hidden labels.

## 6. Exact matching construction and replay

The nine-center configuration in the replay is a rational integer approximation to a threefold cyclic nine-center layout inspired by EGSW Section 2, with two sites along a triangle side and an outward site near its backward continuation, rotated slightly. It is a fresh strictly nondegenerate planar integer realization explicitly embedded in the source and lifted to the paraboloid. We do not appeal to an unverified floating-point picture. Enumerate every supporting triple's strict full and tangent trace perturbations with exact integer determinants. For the tangent perturbations the isolated triple vertex has prescribed zero change, and the other two tied vertices prescribed positive/negative changes. Independent affine equations at the three noncollinear projections, followed by a sufficiently small rational perturbation, produce actual integer plane score coefficients with every non-isolated comparison strict. The replay verifies all these signs.

The chosen 21 full two-label witnesses and 15 tangent witnesses cover all 36 macro pairs at uniform macro mass \(1/9\). Every site has two actual allowed tangent masks, each of size two; their two slopes determine its general affine slope line. All within-cluster full witnesses are actual singleton paraboloid exposing caps. The replay also enumerates every strict tangent parameter interval along each of these nine affine lines and verifies its size-at-most-two trace union equals the union of its earliest and latest feasible traces (four or five feasible intervals at each site). This is an independent exact test of the two-end compression, not simply replaying the two chosen caps.

Finally it constructs the complete curved microclusters with the common tangent directions, and for each selected macro pair witness verifies on the actual rational coordinates every strict comparison. It independently checks \(m=2,5,11\), using an exact small scale \(2^{-128}\), including every selected isolated clone, each full pair witness and each within-cluster singleton witness. The banks represent respectively 153, 990, 4851 distinct clone pairs, and use 60, 105, 195 actual cap witnesses, with 1080, 4725, 19305 exact strict membership comparisons. Their worst mass is \((2m+1)/(9m)\) for the tangent witnesses and \(2/9\) for full witnesses; the general tangent clone lemma proves the limit \(2/9\). This yields the matching upper bound for the explicitly scoped two-paid-label macro recipe.

The source additionally enumerates and checks all ten integer obstruction cases in §5. All arithmetic of the geometric replay, microclone slopes and scores is rational BigInt arithmetic; the half-integrality and graph counting proof is analytic, not a finite empirical restriction on other geometries.
