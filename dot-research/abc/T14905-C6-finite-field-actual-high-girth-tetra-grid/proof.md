# Finite-field girth amplification inside the actual spherical Hamming-grid tetra family

## Theorem

For every finite field of order q≥2, there is a generic rational inscribed simplicial four-polytope on S³ with N=4q⁶ vertices, and a selected linear four-uniform strict facet hypergraph on all N labels, which is q-regular, has exactly q⁷ tetrahedra, and has Berge girth six. The same selected hypergraph is realized as genuine strict ordinary Euclidean Delaunay tetra of N rational sites in R³, by the common-pole construction of c6-inscribed-linear-tetra-power-four-thirds. In particular actual high-girth regular linear tetra families can have a polynomially growing degree, with q⁷=Theta(N^(7/6)) selected facets. For arbitrarily large general N, adding unused labels in the common-pole neighborhood to a nearby prime-q construction gives a selected family of the same asymptotic order (on its used labels q-regular, added labels isolated). This leverages prime existence in a constant-factor interval, e.g. Bertrand's postulate.

The result is not a new weak-chromatic lower: this selected hypergraph is still explicitly four-partite by its role classes, and weakly two-colorable. It gives an actual geometric high-girth regular linear density result, and proves the sharp exponent of rectangle-free restriction inside the preceding Hamming-grid architecture.

## 1. Exact Hamming-grid description of the physical selected family

The preceding actual sphere construction with alphabet size k has N=4k³ labels and k⁴ marked tetra, indexed by p=(a,b),q=(c,d) in [k]². Its tetra on a tuple (a,b,c,d) uses the following four vertex labels in four disjoint role classes:
U^L_{(a,b),c},
V^L_{(a,b),d},
U^R_{(c,d),a},
V^R_{(c,d),b}.
Thus each role label is exactly the triple obtained from the four-tuple by deleting one of its four coordinate positions, with the deleted position as the role class. Two distinct tuples share a vertex if and only if they differ in exactly one coordinate, and then the shared vertex is the deletion of that changed coordinate. All k⁴ tuples are true strict facets (or true Delaunay tetra) of the SAME actual stock. We may therefore select any subset of the tuples without affecting actual geometric facehood.

Let a Berge cycle of length ell≥3 mean a sequence of ell distinct hyperedges and ell distinct hypervertices, where consecutive hyperedges cyclically contain their corresponding shared vertex. For such a cycle in this grid, its tuple sequence changes exactly one coordinate at every step. Write the changing-axis labels in cyclic order. Two consecutive changes cannot be on the same axis: if they were, the other three coordinate values would remain fixed through both steps, so the two shared vertices would be the identical deletion label, violating the definition of a Berge cycle. Also every axis that changes must occur at least twice in the closed cycle, since a single actual change on an axis cannot return its value to the initial one.

Consequently the full grid has no Berge cycle of length three or five. For three steps the only axis count without singletons is one axis three times, contradicting consecutive distinct axes. For five steps the only possible counts are one axis five times or two axes with counts three and two; the former is excluded, and two different axes cannot alternate cyclically in an odd word. For four steps, the only possibility is two axes changed twice each, cyclically alternating. This is precisely a nondegenerate axis-aligned rectangle of tuples in a two-coordinate fiber, the other two coordinates fixed. Conversely such a rectangle forms a Berge 4-cycle, because each of its four axis steps has distinct corresponding deleted-coordinate triple.

## 2. The finite-field selection

Take k=q² and identify the label alphabet of each coordinate with F_q², writing coordinate i as (x_i,y_i). Select precisely the tuples satisfying the field equation
y_1+y_2+y_3+y_4 = sum_{1≤i<j≤4} x_i x_j.
For any choices of the four x values and the first three y values, there is exactly one last y value. Thus there are q⁷ selected tuples. For any vertex label (the three retained coordinates in its role), the missing coordinate's x value can be chosen freely in F_q, and then its y is uniquely prescribed by the same equation. Therefore every one of the 4 k³=4q⁶ physical labels is used and has degree exactly q in the selected family.

There is no axis-aligned rectangle in any two-coordinate fiber. Fix two coordinates i,j to vary, and fix the other two coordinates. The equation on this fiber has the form
y_i+y_j=x_i x_j+A x_i+B x_j+C
for fixed field constants A,B,C. If all four combinations of two distinct labels (x,y),(x',y') at axis i and two distinct labels (z,w),(z',w') at axis j satisfy this relation, subtracting their equations in an alternating rectangular sum yields
(x-x')(z-z')=0.
Since the field has no zero divisors, x=x' or z=z'. But fixing the other varied coordinate, the relation then forces y=y' or w=w', contradicting distinct labels. This argument holds in every characteristic, including two.

By Section 1 there is no Berge 3-,4-, or 5-cycle. The selected family remains linear by the entire Hamming grid's linearity.

There is a Berge 6-cycle for all q, so the girth statement can be exact. For q≥3 in any suitable fixed two-coordinate fiber, absorb the fixed affine terms by translating y_i and y_j as functions of their x values (which preserves distinctness of alphabet labels). The fiber relation reduces to the incidence form y+w=xz+C. As a bipartite graph it is the affine incidence graph of points (x,y) and nonvertical lines with slope z and intercept C-w. Choose three points with distinct x coordinates that are not collinear, for example (0,0),(1,0),(a,1) for a distinct from 0,1. Their three distinct pair-connecting nonvertical lines form a six-cycle in the incidence graph. Its six graph edges, interpreted as six tuples with the other coordinates fixed, form a Berge 6-cycle: consecutive shared coordinate labels are the six distinct vertices of the point-line cycle, so their respective deletion-triple labels are all distinct. For q=2 there is a direct three-axis cycle starting with x=y=0 and toggling x_1,x_2,x_3,x_1,x_2,x_3 in turn, updating the altered y from the defining relation each step. For clarity the six successive tuples, listing each coordinate as (x,y), are
((0,0),(0,0),(0,0),(0,0)),
((1,0),(0,0),(0,0),(0,0)),
((1,0),(1,1),(0,0),(0,0)),
((1,0),(1,1),(1,0),(0,0)),
((0,0),(1,1),(1,0),(0,0)),
((0,0),(0,0),(1,0),(0,0)).
The next change returns to the start. These are all distinct, satisfy the equation, and their six shared deletion labels are distinct (the repeated axes occur with different remaining coordinates). This is a Berge 6-cycle.

Combining with the genuine physical stock for k=q² completes the theorem, including ordinary Euclidean Delaunay via its common pole. The rational construction and generic perturbation of that earlier theorem preserve ALL original k⁴ marked facets, so they automatically preserve this selected q-regular girth-six family; it need not be realized afresh by a combinatorial-to-geometric assumption. No artificial Steiner labels are introduced.

## 3. Sharp density order within rectangle-free grids

For arbitrary integer alphabet size k, any rectangle-free subset of the four-dimensional grid has O(k^(7/2)) tuples. Indeed choose any two fixed coordinate axes to vary and fix values of the other two axes. This defines k² disjoint fibers. In each fiber view the selected tuples as edges of a bipartite graph on two classes of size k. With no rectangle it is K_{2,2}-free. For its m edges, the sum over one class of binom(d_v,2) is at most binom(k,2), since no two vertices of the other class have two common neighbors. By Cauchy, the sum of squares of these degrees is at least m²/k. Therefore
m²/k - m ≤ k(k-1),
hence m≤k(1+sqrt(4k-3))/2=O(k^(3/2)).
Summing over the k² fibers gives the asserted upper. This is purely an architecture bound. Our finite-field construction has k=q² and q⁷=k^(7/2) tuples, reaching the sharp asymptotic order while forbidding rectangles simultaneously in all six coordinate-axis choices. In particular it has sharp exponent N^(7/6) for Berge girth at least five (equivalently at least six) within this Hamming-grid architecture.

## 4. Exact controls

The checker deterministically enumerates prime-field q=2,3,5 tuples (the analytic proof holds for finite fields of arbitrary order). It verifies every role-vertex degree, all global unique tetra pairs, the six families of two-coordinate fiber common-neighbor constraints, and explicit valid six-cycles. For q=2,3,5 respectively, N=256,2916,62500, selected q⁷=128,2187,78125, and global unique tetra pairs 768,13122,468750. The associated physical controls use the earlier rational spherical coordinate generator with k=q² and retain exactly these field tuples, checking strict supporting covectors on the original physical sphere; see control.json for the precise q values and physical test scope. No combinatorial test substitutes for the analytic physical transfer.

The q-regular high-girth family is a subset of the actual marked stock. It is still four-partite into its role classes and is weakly two-colorable, so this does not by itself improve the original C6 independence upper or settle a coloring conjecture. The result opens a different geometric design direction: inserting finite-geometry incidence systems into genuinely realizable dense facet banks, instead of expecting arbitrary random designs to be geometrically realizable.
