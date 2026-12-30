# C6: every Gale-sewn neighborly four-polytope has a linear independent set and weak chromatic number at most three

## Result

Let P be any Gale-sewn neighborly four-polytope on N vertices, in the double-extension family of Padrol. For N>=6,

    alpha(P) >= ceil((N-2)/3)+2,
    weak chromatic number <= 3.

For the five-vertex simplex the conclusions hold directly. More precisely there is an outerplanar graph on N-2 of the vertices such that **every facet of P contains an edge of this graph**, including facets containing either or both of the two remaining vertices. The graph depends only on the last double-extension permutation and the old polygon's cyclic order, not its sign signature.

Consequently this large family of inscribable neighborly four-polytopes cannot realize even alpha=o(N), let alone a polynomial sublinear C6 independence construction. This is a method obstruction for Gale sewing, not for arbitrary neighborly or inscribed four-polytopes, nor for arbitrary polytopes with a universal edge.

### Starting point from the primary papers

Arnau Padrol's [Many neighborly polytopes and oriented matroids](https://arxiv.org/abs/1202.2810), the published Double Extension Theorem 4.2 and Construction D, define Gale sewing by two lexicographic extensions of a balanced rank-r Gale dual. On old labels a_1,...,a_r chosen distinctly and signs sigma_j, the newly added dual elements have signed lexicographic signatures

    p=[a_1^(sigma_1),...,a_r^(sigma_r)],
    q=[p^-,a_1^-,...,a_(r-1)^-].

Each double extension increases primal dimension by two. Hence the last extension producing a four-polytope acts on the Gale dual of a convex polygon with n=N-2 vertices, r=n-3. Bernd Gonska and Arnau Padrol's [Many neighborly inscribed polytopes and Delaunay triangulations](https://dmtcs.episciences.org/articles/2389/download), Lemma 5.4, proves inscribability of this entire family. These are the external premises; the facet graph and independence bound below are the new argument. Section 4 also gives a direct rational inscribed realization and verification in dimension four.

## 1. Primal coordinates and their exact lex signs

Let the old polygon vertices have planar coordinates (x_i,y_i) in strict convex position with no three collinear. Let the rows 1,x,y span the kernel of its Gale matrix. Extend the chosen rank order a_1,...,a_r arbitrarily by the three unused old labels, giving a total order of n labels.

For the first and second extension coefficients choose P_i and Q_i such that

    P_(a_j)=sigma_j epsilon^(j-1)  (1<=j<=r),
    Q_i=-P_i - delta^j if i=a_j and 1<=j<=r-1,
    Q_i=-P_i otherwise,

with zero P_i at unlisted labels. Take epsilon sufficiently small, then delta sufficiently small for the fixed epsilon. These are exact realizations of the two prescribed lexicographic signatures: the new Gale columns are the indicated linear combinations of the old Gale columns.

The kernel of the extended Gale matrix has five basis rows: the old rows 1,x,y with zero new coordinates, and rows (-P,1,0), (-Q,0,1). Replace the latter second row by their sum. The homogeneous primal columns become

    old label i: (1,x_i,y_i,u_i,v_i),  u_i=-P_i, v_i=-P_i-Q_i;
    new p:       (0,0,0,1,1);
    new q:       (0,0,0,0,1).

Thus the first r old entries of u are signed lexicographic powers, the first r-1 entries of v are positive lexicographic powers, and all remaining entries vanish. The affine-chart functional first_coordinate+v is positive on every column. Normalization by that functional yields a genuine affine realization of the dual polytope, with the same homogeneous determinant signs.

The following leading-sign facts are valid for sufficiently small epsilon then delta; all relevant minors are finitely many.

- On any five old columns, expansion first along v selects the earliest ranked label in that five-set. At most four old columns have v=0, so this entry is nonzero. In its remaining four-column minor, expansion along u selects the next earliest ranked label; at most three u entries are zero. The leading coefficient then contains the nonzero planar orientation determinant of the remaining three labels. The sign factors of the two selected entries and their cofactor positions are fixed once the earliest pair and the column order are fixed.
- On q and four old columns, expanding q leaves the old 1,x,y,u determinant. Its sign is governed by the earliest ranked old label and the planar orientation of the remaining three.
- On p and four old columns, expanding p gives the signed difference of the old 1,x,y,u and 1,x,y,v determinants. The former is nonzero because only three old u entries are zero; the latter tends to zero as delta tends to zero, with epsilon fixed. Thus its determinant sign agrees with the q case when p and q occupy the same column position. Again one earliest old label is selected.
- On p,q and three old columns, expanding both new columns leaves just the planar orientation, up to a constant nonzero sign for their positions.

No numerical cancellation or uncontrolled common-scale limit is used. These are precisely the realizable lex extension signs.

## 2. Every actual facet contains a dynamic polygon adjacency

For a fixed facet F of the full four-polytope, keep its four columns in any fixed order and append an outsider x as the fifth column. Its hypothetical support condition is exactly that all these determinant signs over outsiders are the same nonzero sign (up to the one fixed orientation convention) because the polytope is simplicial and the columns are uniformly independent in sets of five.

Let k be the number of new labels p,q in F. There are 4-k old labels in F. Take their two latest-ranked old labels i,j. Delete from the polygon every old label up to and including the (2-k)-th earliest ranked old label of F, when k<2; when k=2, delete nothing. The surviving set is a cyclic-order polygon tail (possibly just the two labels i,j).

We claim i,j are consecutive in this tail's circular order. If there are no other survivors the claim is immediate. Otherwise let x range over all other surviving old labels, which are necessarily outsiders to F.

- For k=0, the earliest two ranks of F+x are the same fixed two removed old labels of F. By the first determinant-sign fact, the sign for F,x is a fixed factor times the planar orientation of i,j,x.
- For k=1, the one earliest old rank in F+x is the fixed removed old label of F. The corresponding p-only or q-only determinant-sign fact gives the same conclusion.
- For k=2, expansion along p,q gives that conclusion directly, with no rank restriction on x.

The append-x column convention is important: the selected earliest columns are fixed positions in the original four-column list, so the cofactor factor is independent of x. The support sign of the actual facet therefore forces every other surviving old point to have the same planar orientation relative to the chord ij. In a strictly convex polygon this is equivalent to i,j being consecutive in its cyclic vertex order. This proves the claim for **all** facets, not only the old-only facets.

Define G by starting with the original polygon's boundary edges and repeatedly deleting old labels in the total rank order. Insert every adjacency edge of each surviving cyclic polygon into G. The claim gives, for each facet, a specific edge ij of G among its old vertices. The choice of extension signs plays no part in G.

## 3. Outerplanar coloring and independence

The graph G is the edge graph of an ear triangulation of the original polygon. On deleting a surviving vertex with at least four surviving vertices, connect its two surviving neighbors. The introduced diagonal is an edge of the smaller remaining convex polygon: earlier removed ears lie outside that polygon, so no two introduced chords cross properly. Once three vertices remain their triangle is already complete. There are n boundary edges and n-3 diagonals, giving 2n-3 edges.

A direct proper three-coloring is obtained by coloring the last triangle with three colors and reinserting deleted vertices in reverse order. Each deleted vertex has exactly its two adjacent surviving neighbors in the graph restricted to labels that survive its deletion; earlier adjacency edges to still-surviving points remain boundary adjacencies until one endpoint is removed. The neighbors are adjacent to each other. Choose the third color. The cases of the remaining two/one vertex at the end are harmless, or one may start with the final triangle.

Every facet contains a G edge, whose endpoints have distinct colors. Hence assign p and q arbitrary colors among the same three: every facet remains nonmonochromatic. Additionally take the largest old color class (at least ceil(n/3) labels) and add **both** p,q. The resulting set contains no G edge and therefore no complete facet. Thus alpha>=ceil(n/3)+2 as claimed.

## 4. Direct rational physical inscribed construction of each signature

Although the preceding bound is combinatorial and applies to every realization, the following independently realizes the same all-five chirotope on the unit three-sphere using genuine exact rational points.

Use the old polygon (x_i,y_i)=(i,i^2), i=0,...,n-1, in its cyclic order; its planar triple orientation is nonzero and has the required cyclic sign. Any strictly convex labeled polygon has the same oriented matroid in this order.

For a sufficiently large positive integer L let old three-dimensional sites be

    S_i=(i,i^2,Z_i),
    Z_(a_j)=-sigma_j L^(r-j+1) for 1<=j<=r,
    Z_i=0 for the three remaining labels.

Add the site S_p=(0,0,L^(r+1)). Take stereographic images

    Phi(S)=(2S,||S||^2-1)/(1+||S||^2)

of all n+1 sites and the north pole q=(0,0,0,1). These are distinct rational unit-sphere points. To compare oriented matroids, use the homogeneous lift columns

    E_i=(1,x_i,y_i,Z_i,||S_i||^2), E_p=(1,0,0,L^(r+1),L^(2r+2)),
    E_q=(0,0,0,0,1).

The transformation from each E column to (1,Phi(S)) is one common invertible linear map of determinant +16 followed by a positive column scaling; E_q maps to the north pole. Thus lift determinants compute the real sphere determinant signs exactly.

For any five old labels, at least two Z entries are nonzero. Write E1>E2>=1 for the two largest height exponents in this five-set. On expanding along the last two rows, the unique highest power L^(2E1+E2) comes from using the squared-height term of the earliest-ranked label in the squared-norm row and the height of the second earliest in the Z row. Every alternative pair is lower degree, including squared planar coordinate terms. The remaining three-column orientation is nonzero. This is exactly the first lex sign fact of Section 1.

On q and four old labels, expansion leaves the height-leading 1,x,y,Z determinant, exactly the q sign fact. On p and four old labels, let E1 be their largest nonzero height exponent. The p squared-norm-row contribution has leading exponent 2(r+1)+E1, exceeding the Z_p contribution's exponent at most r+1+2E1 and exceeding the contribution from the first row (at most 3E1). Hence the p sign agrees with the q sign in the same column position, as in Section 1. On p,q and three old labels, expand q then use the highest exponent r+1 from p's Z entry, recovering the same planar orientation.

For finite n a uniform integer L is explicit. Each 5x5 lift determinant is an integer polynomial in L, with a nonzero integer leading coefficient. Each determinant is a sum of at most 120 permutation terms, with at most two monomials from a squared-norm entry, and planar row-product coefficient magnitudes bounded by 2(n+1)^7. Thus the sum of absolute monomial coefficients is at most 480(n+1)^7. Choosing L>1000(n+1)^8 makes lower terms strictly smaller than the leading term for every five-set. This establishes the entire Gale-sewn chirotope on the **actual** rational inscribed realization, not only selected facets. The balanced dual extension theorem of the primary paper implies neighborliness; the finite controls also independently enumerate every actual edge and facet.

## 5. Independent actual replay

The Python checker computes full exact Bareiss 5x5 determinants for two independent rational coordinate models: the primal kernel matrix of the lexicographic dual extension (with separate small epsilon,delta denominators cleared) and the actual three-dimensional paraboloid lifts with north pole. It compares every five-subset sign, checks actual rational sphere norms, and enumerates every physical supporting four-subset using those exact signs. It verifies complete neighborly edges, the expected total actual facet count, and the stated tail-adjacency edge for every facet in all three types (zero, one, two new labels). It independently checks noncrossing of every pair of dynamic graph edges, the proper three-coloring and the full-hull independent certificate containing p,q.

For six underlying polygon sizes n=4,6,8,11,15,20 and three distinct randomized/all-positive/all-negative last signatures per size, all 18 true inscribed four-polytopes pass. Totals: 102369 exact all-five sign comparisons, 1371 complete actual tetrahedral facets with types 867, 312, 192, 1599 true complete-graph edges, and 330 dynamic graph edges. Largest true sample N=22, max rational sphere coordinate bit length 1729. All verified independent certificates satisfy the theorem.

Run `python3 check.py`.

The method obstruction is not a claim that every inscribed four-polytope has bounded weak chromatic number (the C6 tree construction rules that out), nor that every neighborly polytope with a universal edge is obtained by a Gale double extension.
