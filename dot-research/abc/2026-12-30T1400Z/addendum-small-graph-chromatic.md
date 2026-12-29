# Addendum: the minimal odd-face hitting set has a 3-colorable complement through ten surviving vertices

Let \(P\) be a convex \(d\)-polytope, \(d\ge4\), and let \(S\) be an odd-polygonal-2-face hitting set of size \(d-1\). If \(R=V(P)\setminus S\) has at most ten vertices, then its induced graph is **3-colorable**.

This theorem concerns graph coloring, not merely weak facet coloring (the latter already follows from a one-simplex defect fill). Nonbipartite examples with three graph colors occur at three surviving vertices and arbitrarily large sizes by the free-sum examples. The theorem rules out a genuinely four-chromatic example with ten or fewer surviving vertices, not all sizes.

The proof combines the codimension-two winding angle criterion, rational circular-coloring difference constraints, mod-two face homology, the intersection rule for genuine polygonal faces, and affine dependency rank. No numerical LP or assumed realizability of a graph is used.

## 1. Finite possible circular graph universes

Suppose contrary that the induced graph G on R requires at least four colors. By addendum-minimal-S.md, necessarily the cofacial nerve is the simplex boundary on S, the defect class is nonzero, \(H_1(K_S;\mathbb F_2)\) has dimension **one**, and G admits lifted circular angles with every adjacent pair at strictly more than a quarter circumference apart. Normalize that circumference to one. Order the n=|R| angles, breaking ties arbitrarily, and consider the feasible difference-constraint system on real variables \(x_1,\ldots,x_n\) and parameter \(\delta\):
\[
x_1\le x_2\le\cdots\le x_n,\quad x_n-x_1\le1,\qquad
\delta\le x_j-x_i\le1-\delta \quad(ij\in E(G),i<j).
\]
It has a solution at some \(\delta>1/4\). The maximum possible \(\delta_*\) is strictly below \(1/3\), since a solution at \(1/3\) or higher colors the graph by the three half-open sectors of circumference \(1/3\).

Every constraint is \(x_v-x_u\le a-b\delta\) with \(a,b\in\{0,1\}\). Difference constraints are feasible exactly when every directed cycle of their constraint graph has nonnegative total weight: necessity by summation, sufficiency by adding a common zero-edge source and taking shortest-path potentials in the absence of a negative cycle. It suffices to test simple directed cycles. In particular \(\delta_*\) is the minimum of \(A/B\) over those simple cycles having positive total B, with A an integer and \(1\le B\le n\). Cycles with B=0 are harmless since the system is feasible for some delta; there is a finite upper bound since any edge gives a two-constraint cycle. Thus \(\delta_*=q/p\) in reduced terms, \(p\le n\). At this optimum all edge weights are multiples of \(1/p\); the same shortest-path construction gives feasible potentials in \((1/p)\mathbb Z\). Translate them and reduce modulo p. This is a graph homomorphism into the circular complete graph \(K_{p/q}\) on labels \(0,\ldots,p-1\) in cyclic order, with two labels adjacent exactly when their shorter cyclic distance is at least q.

For \(p\le10\) and \(1/4<q/p<1/3\), the only possibilities are \(q/p=2/7\) and \(3/10\). If \(p>n\) the respective graph is unavailable. In each of these circular complete graphs, deleting any one label leaves a 3-colorable graph: cover the remaining consecutive cycle path by three consecutive groups of q labels (namely three groups of two in \(K_{7/2}\), or three groups of three in \(K_{10/3}\)). Thus a homomorphism of a four-chromatic G must be surjective.

Consequently:
* For n at most six no such graph exists.
* For n=7 the only universe is \(K_{7/2}\), with bijective labels.
* For n=8,9,10 the \(K_{7/2}\) universe has n−7 repeated labels; a repeated color is replaced by mutually nonadjacent false twins with all cross-color permissible edges. G is an arbitrary edge subgraph of that blowup. Up to dihedral symmetry the extra labels are respectively
  \[
  (0);\qquad (0,0),(0,1),(0,2),(0,3);
  \]
  \[
  (0,0,0),(0,0,1),(0,0,2),(0,0,3),
  (0,1,2),(0,1,3),(0,1,4),(0,2,4).
  \]
  For three distinct added labels the unordered positive circular gaps partition seven, giving \(1+1+5,1+2+4,1+3+3,2+2+3\), exactly the four listed patterns up to rotation and reflection; multiplicity 3 and 2+1 give the other patterns. Vertex permutations inside each color need no additional universe because all edge subsets are enumerated.
* At n=10 there is also \(K_{10/3}\) on ten distinct labels.

This accounts for all possible four-chromatic graphs by edge subsets of fifteen finite universes (not necessarily nonisomorphic graphs). In particular no empirical angle discretization is involved.

## 2. Homology rank and face-compatibility constraints

Let n,e,c be the vertex count, edge count and number of graph components of a candidate graph. Its graph cycle dimension over \(\mathbb F_2\) is \(e-n+c\). Its actual surviving 2-faces are convex even polygons because S hits all odd ones. Each boundary is an **induced even cycle** of G: a diagonal of a true polygonal face is not an edge of P. Therefore the rank of the actual polygon boundary rows must equal
\[
r=e-n+c-1
\]
since \(\dim H_1(K_S)=1\). This is a necessary rank condition even if K has higher-dimensional cells, as those do not change H1.

Enumerate every vertex subset of even size at least four whose induced subgraph is connected and all degrees two. These are exactly the candidate even polygon boundaries. If their total GF(2) boundary span has rank less than r, discard the graph.

There is a second independent constraint from the convex face axiom: two distinct actual 2-faces intersect in a proper common face (or are disjoint), so their vertex sets may intersect in at most two vertices, and an intersection of size two must be a graph edge. In particular two distinct polygon candidates sharing three vertices or two nonadjacent vertices are incompatible. The chosen actual polygon set must be pairwise compatible. The replay enumerates all pairwise-compatible subsets by a depth-first inclusion search with rank elimination; it tests whether any such subset has rank at least r. Equivalently one may look for a linearly independent subset of size r, which exists whenever a compatible set has enough rank. This still imposes only necessary face conditions, so rejecting a graph this way is safe; no compatible set is asserted to be realizable.

For the largest universes a cheap further necessary condition is used first. Each even polygon has at least two nonedge diagonals, and each nonedge pair belongs to at most one distinct 2-face by the same intersection axiom. Thus the number of even faces is at most \((\binom n2-e)/2\). Since r is at least \(e-n\), discard graphs with \((\binom n2-e)/2<e-n\). This optimization cannot discard any feasible graph.

## 3. Exact finite enumeration through ten vertices

The two Node replays scan all edge subgraphs of the fifteen universes. For a fixed universe, mark the largest proper-edge subsets for every ternary vertex color assignment (those edges whose endpoint colors differ). A subgraph is 3-colorable exactly when its edge mask is contained in one marked mask. Boolean downward subset propagation therefore rejects all 3-colorable masks exactly; fixing the first vertex's color to zero loses none by color symmetry. The implementation uses byte marks in the smaller universes and packed 32-bit words with the usual subset-shift propagation in the larger ones.

For each retained mask, graph components, all induced even cycles, binary boundary rank, and the maximum attainable compatible boundary rank are calculated literally. DFS on compatible faces prunes only when current rank plus remaining candidate count cannot improve the best rank, so no feasible rank is missed.

The counts of graphs initially not 3-colorable / surviving the unqualified even-boundary-span test / surviving polygon compatibility are:

| Universe (extra labels as above) | initial | homology | compatibility |
|---|---:|---:|---:|
| 7/2 base | 29 | 1 | 0 |
| +0 | 879 | 21 | 0 |
| +00 | 19,925 | 331 | 0 |
| +01 | 26,549 | 465 | 0 |
| +02 | 54,359 | 1,519 | 0 |
| +03 | 54,075 | 2,079 | 0 |
| 10/3 base | 8,974 | 988 | 0 |
| 7/2 +000 | 400,695 | 4,178 | 0 |
| +001 | 600,015 | 7,023 | 0 |
| +002 | 2,491,857 | 55,854 | 0 |
| +003 | 2,475,705 | 83,418 | 0 |
| +012 | 1,634,733 | 30,544 | 0 |
| +013 | 3,311,123 | 98,612 | 8 |
| +014 | 3,314,087 | 118,196 | 8 |
| +024 | 7,030,337 | 224,584 | 40 |

The homology column for the n=10 cases is after the cheap nonedge-count rejection, as implemented. Across all cases there are 1,938,046,976 edge-subgraph masks (these are graph masks with multiplicities, not unlabeled isomorphism classes), 21,423,342 initially non-3-colorable masks, 1,559,593 cheaply discarded among those in the largest cases, 627,813 with sufficient raw even-boundary span, and only 56 passing the polygon compatibility rank constraint. All 56 have n=10.

## 4. The final 56 fail affine geometry, not just homology

An independent Python verifier takes the complete literal list of the 56 surviving masks. For each, it recomputes components, candidate polygons and all pairwise-compatible linearly independent sets of the necessary rank. Every graph has 19 edges and required rank nine; each has exactly one compatible rank-nine selection. Every such selection consists of nine quadrilaterals. In every selection there is an edge incident to at least three selected quadrilaterals. Furthermore in every selection six quadrilateral supports can be chosen such that they are *peelably independent*: repeatedly one of the remaining supports contains a vertex not in any other remaining support, and remove that support. The verifier finds these six using exact set operations on the required support lists.

To see the geometric contradiction, let Q be the convex hull of the ten surviving vertices alone, of affine dimension p. Every surviving polygon and edge is a genuine proper face of Q: it was exposed in P with no S vertices tying, and restricting the functional to the surviving vertices preserves the face. The surviving points are still actual vertices because they were extreme in P.

If \(p\le2\), its graph is at most a polygon graph (or a segment) and is 3-colorable. If \(p=3\), each edge of a convex 3-polytope is in exactly two polygonal facets, contrary to the edge of triple required quadrilateral incidence.

If \(p\ge4\), the affine dependence space of these ten vertices has dimension \(10-p-1\le5\). Every actual convex quadrilateral face provides an affine dependence whose support is exactly its four vertices: their affine rank is three and every three vertices are affinely independent, so its unique nonzero dependence has no zero coefficient. Choose the six peelably independent supports found above and their nonzero dependence vectors. They are linearly independent over the reals: in any supposed linear dependence among the six vectors, at an exclusive vertex of one support its coefficient is nonzero while all five other vectors vanish, forcing the scalar weight of that vector to be zero. Iterate the peeling order. This forces affine dependence rank at least six, contradiction. This argument is independent of the signs or magnitudes of the actual dependency coefficients, and applies to any ambient dimension.

Thus none of the 56 possible remaining graphs can arise from literal convex-polytope faces. Together with the exhaustive finite graph reduction and homological compatibility elimination, this proves the claimed 3-color bound for up to ten surviving vertices.

## 5. Scope

The theorem uses specifically \(|S|=d-1\) and the resulting one-dimensional mod-two H1 in the nonbipartite case. It does not extrapolate finite enumeration to larger graphs or to large odd-face hitting sets. Reaching an actual graph with four colors in the general minimal-S case, or proving it impossible, remains a separate structural question. The C6 facet independence goal already benefits from the half-sized weak-color class regardless of the unresolved graph-coloring sharpness.
