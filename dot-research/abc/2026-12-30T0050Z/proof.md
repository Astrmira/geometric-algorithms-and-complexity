# C6: generic Clifford-product subgrids have a linear independent set against every nonsimplex facet

Let U=(u_i) and V=(v_j) be finite distinct points on two circles in orthogonal two-dimensional planes, with positive circle radii. For any subset of index pairs S⊂[r]×[c], take Q=conv{(u_i,v_j):(i,j)∈S}. After choosing rational radii 3/5 and 4/5 the vertices lie on the unit sphere in four dimensions. Every distinct selected site is an extreme vertex by the strict convexity of the sphere.

There is an open dense full-measure generic condition on U,V such that, simultaneously for *every* S whose hull has dimension four, there is a vertex subset of size at least |S|/4 containing no entire nonsimplex facet. In particular, if Q has no simplex facets at all, \(\alpha(Q)\ge |S|/4\), so this generic Clifford subgrid family cannot have transversal ratio tending to one. An entirely elementary greedy-color proof gives |S|/5; the |S|/4 version uses Brooks' standard graph coloring theorem. This is not a statement for arbitrary inscribed four-polytopes or nongeneric product coordinates.

## 1. A generic affine independence lemma for product forests

Regard a set of five grid labels as the five edges of a bipartite graph on their incident row and column labels. Suppose the graph is a forest, uses at least three incident rows and at least three incident columns. Then the corresponding five product points are affinely independent for generic choices of the circle directions.

To prove that their five-row affine determinant is not identically zero on the product of circles, construct a specialization (repeated row/column coordinates are permitted only for this nonidentity witness). Let the forest have R rows, C columns and c_0 connected components. Since it has five edges, R+C=5+c_0. Merge row vertices from different components until exactly three row groups remain, and column vertices from different components until exactly three column groups remain. Each component contains a row and a column because there are no isolated incident vertices. Thus whenever more than one component remains, the required same-side merge can be performed between distinct components. The total number of needed merges is R+C−6=c_0−1, so there are enough components and no merge is attempted inside one component. Each merge preserves acyclicity, creates no duplicate edge, and reduces the component count by one. The final graph is a spanning tree on three row groups and three column groups.

Assign three distinct noncollinear circle points to the row groups and independently three such to the column groups. The five tree-edge product points are affinely independent: an affine relation among them, with coefficient sum zero, gives zero row and column degree sums by the affine independence of each of the two triangles. A leaf vertex of the tree then forces its unique incident edge coefficient to vanish; iterating removes the whole tree. Thus the actual determinant in this specialization is nonzero.

There are finitely many relevant five-edge forests in the complete grid. Their determinants are real-analytic functions of the independent circle angles, each not identically zero by the witness above. On the connected parameter torus each zero set has empty interior and measure zero. Their finite union, together with coincident-coordinate conditions within either circle, can therefore be avoided generically and uniformly for all S. This is the only genericity condition needed below. No assumption about parallel chords is required.

There are also rational such banks with O(log(2+rc)) bits per coordinate. Parametrize each unit circle by \(t\mapsto((1-t²)/(1+t²),2t/(1+t²))\), followed by fixed rational positive radius scaling. The witnesses above can use three rational parameters, so after clearing denominators every relevant determinant is a nonzero integer-coefficient polynomial. Multiplying each affine row by \((1+t_i²)(1+s_j²)\) shows its total degree is at most 20. The product over at most \(\binom{rc}{5}\) relevant determinants and all row/column parameter-difference polynomials is nonzero of total degree at most \(20\binom{rc}{5}+\binom r2+\binom c2\). A nonzero polynomial of degree D cannot vanish on the Cartesian product of a set of D+1 integers (induct on the number of variables, or use the elementary polynomial grid lemma). Hence an assignment of polynomially bounded integer circle parameters avoids all the equalities simultaneously. The rational coordinate denominators and numerators have the asserted logarithmic bit bound.

## 2. Every rich facet contains a cyclic row or column neighbor pair

Consider a supporting hyperplane of a facet, maximizing \(a\cdot u_i+b\cdot v_j\) on S, for vectors a,b not both zero. First suppose a≠0,b≠0. View its contact vertices as edges of the bipartite incidence graph of rows and columns. In any connected component all contacting row projections \(a\cdot u_i\) are equal and all contacting column projections \(b\cdot v_j\) are equal: a step through a common column equates row projections, and a step through a common row equates column projections; traverse the component.

A nonzero linear functional on a circle assumes any fixed value at at most two distinct points. Hence each connected contact component has at most two distinct rows and at most two distinct columns. Its vertex degrees are at most two, and its only possible cycle is a four-cycle, representing the four corners of a selected rectangle.

If the contact set has at least five vertices and contains no rectangle, its incidence graph is a forest. Take any five of its edges. Maximal degree two implies at least three distinct rows and at least three columns among them. Section 1 makes these five points affinely independent in R⁴, impossible when they all lie on the facet's supporting hyperplane of dimension three. Thus every such nonsimplex facet contains all four selected corners of a rectangle.

For any two rectangle contacts (i,j),(i,j') in the same row i, the nonzero linear functional b achieves its maximum over the selected columns neighboring that row at both v_j,v_j'. These are endpoints of a supporting polygon edge in the convex hull of that row's column sites on its circle. They are therefore cyclically consecutive **within the selected neighbors of that row**, even if not consecutive in the full circle bank. This holds also when the row has just two sites. Thus each nonsimplex facet with a,b both nonzero contains at least one such row neighbor pair (indeed also a column neighbor pair).

If a=0,b≠0, the support contacts occupy at most two columns whose column projection is maximal. A nonsimplex facet has at least five sites, so some one of these columns contains at least two contact sites; in fact it contains every selected site in that column, since the support ignores rows. It therefore contains a cyclically consecutive pair of selected sites in that column's row-neighbor order. Symmetrically if b=0.

## 3. Graph coloring gives a linear independent set

Define a graph on the selected grid labels. In each row cyclically order its selected column neighbors and join consecutive sites (two neighbors give one undirected edge, one or zero give none). In each column similarly order the selected row neighbors and join consecutive sites. The union graph has maximum degree at most four.

Every nonsimplex facet contains a graph edge by section 2. Any independent color class is therefore a vertex set containing no whole nonsimplex facet. A greedy five-coloring gives size at least |S|/5. To use four colors, observe that any clique of this graph with three or more labels must lie in a single row or a single column: two distinct labels in the same row have different columns, and a label adjacent to both cannot belong to two different columns simultaneously, so it must be in that row. The same argument holds with rows and columns interchanged. Within a row or column the graph is a cycle (or one edge), so a clique has size at most three. Hence there is no K5. Each connected component of maximum degree at most three is greedily four-colorable; for a component of maximum degree four, Brooks' theorem gives a four-coloring because it is not K5. Thus all of the graph is four-colorable, giving an independent color class of size at least |S|/4. In the all-nonsimplex case this is independent against the *whole* facet hypergraph.

The result permits arbitrary sparsity, arbitrary deletion pattern S, arbitrary numbers of row and column sites, and arbitrary generic rational circle coordinates. It is a genuine order obstruction for a natural four-dimensional nonsimplex product architecture, not a result about its simplicial facets.

## 4. Genericity is essential to this particular neighbor-graph proof

Here is an exact nongeneric escape from the rich-facet classification. Take five contact sites of a product of two unit circles, with pairs
\[
\begin{array}{c|c}
u&v\\ \hline
(1,0)&(-1,0)\\
(0,1)&(0,1)\\
(3/5,4/5)&(-3/5,-4/5)\\
(-3/5,4/5)&(3/5,4/5)\\
(-1,0)&(1,0)
\end{array}
\]
and add the site \(((-1,0),(-1,0))\). The five contact pairs have distinct rows and distinct columns, lie in the hyperplane u_x+v_x=0, and span that three-dimensional hyperplane; the added site has sum −2, ensuring full affine dimension four and strict support. The five matching edges therefore form a nonsimplex facet with no rectangle and no row/column-neighbor graph edge among its vertices. Fixed radius scaling 3/5,4/5 and adjusted support coefficients put the example on the unit sphere rationally. This disproves a naive nongeneric extension of the classification, not the possibility of a different independent set or a universal linear bound.
