# C6: HJ(4,2) is genuinely inscribed polytopal and unweighted Delaunay

The preceding negative packet proves all nine-line \(HJ(4,2)\) cannot be embedded on the cubic moment curve in \(\mathbb R^3\) in any order, and gives a large-parameter obstruction to cyclic-projection height lifts. **The same finite hypergraph nevertheless has a true rational general-position linear embedding in \(\mathbb R^3\), in fact as nine tetrahedra of an ordinary unweighted Delaunay triangulation; moreover all nine four-sets are exact simplicial facets of a rational inscribed general-position 4-polytope.** This establishes a genuine separation between the cyclic/alternating-projection architecture and unrestricted physical geometry at the smallest two-parameter square. It does not prove the analogous result for larger parameter dimensions \(n\ge3\).

The larger question is the one explicitly raised by Dobbins and Lee, *Polytopes with large transversal ratio* (2026), https://arxiv.org/abs/2603.16298, Question 1.8: can \(HJ(4,n)\) be geometrically embedded in \(\mathbb R^3\) for every \(n\)? Their general high-transversal construction uses dimension at least five. Here only \(n=2\) is proved; the asymptotic four-dimensional C6 question remains open.

## 1. Four-dimensional geometry

Let \(P=[-1,1]^2\times[-1,1]^2\) in coordinates \((x,y,z,w)\). Index the edges of each square by \(0,1,2,3\): edge 0 fixes first coordinate \(-1\), edge 1 fixes second coordinate \(-1\), edge 2 fixes first coordinate \(+1\), edge 3 fixes second coordinate \(+1\). Write \(s_i=-1\) for \(i=0,1\) and \(s_i=+1\) for \(i=2,3\). The two-edge product rectangle indexed \((r,c)\) consists of two fixed coordinates \(s_r,s_c\) and two free coordinates \(f,g\in(-1,1)\), one in each square.

Define
\[
    A=497/500,\quad B=-12/25=-240/500,\quad
    T=A+B=257/500,\quad R=897/500 .
\]
Then \(A^2+B^2=304609/250000\) and \(2+A^2+B^2=R^2\) exactly. Select one point in the relative interior of each of the sixteen edge-product rectangles, with its \(f,g\) on the rational circle \(f^2+g^2=A^2+B^2\). Match the rows to columns by \(\pi=[2,3,0,1]\), so each matched rectangle has opposite fixed signs \(s_r+s_{\pi(r)}=0\). At these four matched cells choose \((f,g)=(A,B)\) or its interchange; their coordinate sum is exactly \(T\). At every other cell choose rational circle points with
\[
                         s_r+s_c+f+g<T .
\]
All free coordinates have absolute value less than one.

These constraints are feasible even for high-high rectangles: \(A^2+B^2\) is large enough that the circle near the southwest diagonal has \(f+g<T-2\) while both coordinates remain inside \((-1,1)\), and rational points on the circle are available by rational rotations of the known point \((A,B)\). For example the explicit generator uses
\[
 (f,g)=\frac{\big((v^2-u^2)A-2uvB,\ 2uvA+(v^2-u^2)B\big)}{v^2+u^2}
\]
with integer \(v=100\), \(u\in[-1000,1000]\), and picks from the finite admissible pools.

Take the convex hull of just the sixteen chosen points. Each lies on the sphere of radius \(R\) centered at zero. The eight coordinate support planes of the two squares each contain exactly the four selected points of its corresponding row or column: the others are strictly below that plane, because the free coordinates are strict interior edge coordinates. The additional support plane \(x+y+z+w=T\) contains exactly the four matched points, all others strictly below. The finite rational bank in data.json has all \(\binom{16}{5}=4368\) affine determinants nonzero, so every four distinct selected points are affinely independent, in particular the nine four-sets in these planes. They are therefore genuine three-dimensional simplex **facets**, not nonmaximal supporting faces. Each selected point is a vertex of one of these simplex facets and hence a vertex of the full convex hull. The stock is full-dimensional (also follows from five-point determinants) and simplicial. Relabel the columns by \(\pi^{-1}\) to identify the selected matching with the standard diagonal \(r=c\) of \(HJ(4,2)\); row and column lines are unchanged as families.

The same source also computes the full actual 4-polytope boundary, not just the nine named facets: there are 61 tetrahedral facets in this particular stock. Its facet-independent number is exactly 11 out of 16, from complete subset enumeration. This finite ratio says nothing about sublinear independence at growing size.

## 2. Rational ordinary Delaunay transfer

Choose the sphere pole \(p_*=(-R/2,-R/2,-R/2,-R/2)\). Its norm is exactly \(R\); each coordinate is \(-897/1000\), strictly inside all eight coordinate support halfspaces, and its coordinate sum \(-2R<T\) puts it strictly inside the diagonal support halfspace. It is not a stock vertex. Use the rational orthogonal Hadamard transform
\[
      O=\frac12\begin{pmatrix}
       1&1&1&1\\1&-1&1&-1\\1&1&-1&-1\\1&-1&-1&1
      \end{pmatrix},
      \quad O p_*=(-R,0,0,0).
\]
For \(O p=(u_0,u_1,u_2,u_3)\), stereographically project to the hyperplane \(u_0=0\):
\[
        \phi(p)=\frac{R}{R+u_0}(u_1,u_2,u_3)\in\mathbb R^3.
\]
All projected coordinates are rational. The spherical cap cut out by any of the nine named supporting planes on its exterior side excludes the pole. Under stereographic projection its boundary sphere section becomes an ordinary finite sphere in \(\mathbb R^3\), and the closed cap becomes the ball it bounds. Each of the four vertices remains on this ball's boundary; every outsider is strictly outside because the original facet support was strict. Thus these are ordinary unweighted Delaunay tetrahedra, not weighted power cells. The hemisphere/cap argument applies to each named facet; the exact checker additionally tests all nine empty spheres directly by rational circumsphere power computations after projection, independently of the transfer theorem.

Every projected quadruple has nonzero affine determinant (1,820 tested) and every projected lifted quintuple has nonzero determinant (4,368 tested), so there is no coplanar degeneracy of tetrahedra and no five cospherical sites. The Delaunay triangulation of the specific projected 16-point stock has exactly 45 tetrahedra, including all nine named HJ lines; its tetrahedron-independent number is also 11. This gives true geometric compatibility of the nine tetrahedra in actual 3D.

The result also has a simple numerical-scale description: all 4D points are on one rational sphere in the nine closed support halfspaces with precisely the specified equality sets, the nine actual tetrahedral facets are exact, the pole is rational, and a rational orthonormal coordinate change gives rational Euclidean 3D points. No generic projection convention or infinitesimal height is used in the final bank.

## 3. Independent direct 3D embedding by saddle geometry

As a separate constructive control not relying on regular triangulation or on the above sphere, there is another explicit rational 3D embedding of the same nine-line hypergraph. Put \(u=i+\delta U_{ij}\), \(v=j+\delta V_{ij}\), then
\[
 x=u+\epsilon v,\qquad y=v-\epsilon u,\qquad z=xy+\delta W_{ij},
 \quad \epsilon=1/100,\quad\delta=10^{-6}.
\]
At zero perturbation \(\delta=0\), the rotated row and column directions give opposite signed vertical separations relative to the saddle tangent plane through a shared cell \(o\):
\[
 \zeta_o(p)=z_p-z_o-y_o(x_p-x_o)-x_o(y_p-y_o)
            =(x_p-x_o)(y_p-y_o).
\]
On a row the latter is \(\epsilon(\Delta j)^2>0\); on a column it is \(-\epsilon(\Delta i)^2<0\). After small rational perturbation the exact signs remain strict. Distinct rows and distinct columns separate by \(u\) or \(v\).

For the matching \([1,0,3,2]\), use \(u\) or \(v\) supporting planes at the extreme row or column contacts, choosing the matching cell's corresponding free perturbation to be the unique row or column extreme as appropriate. For the remaining contacts use explicit tangent-plane linear corrections:
- at matching cells with \(i=0,3\), separate the diagonal from the column by \(\zeta_o-(\pm3/2)\Delta v\), where sign positive for \(i=0\), negative for \(i=3\);
- at matching cells with \(i=1,2\), separate the diagonal from the row by \(\zeta_o-(\pm3/2)\Delta u\mp(1/25)\Delta v\), signs \(+,-\) for \(i=1\), and \(-,+\) for \(i=2\).

The coefficient choices can be seen before the small perturbation from the projected diamond \((0,1),(1,0),(2,3),(3,2)\). For example at \((1,0)\) the other diagonal differences in \((\Delta u,\Delta v,\zeta)\) are approximately \((-1,1,-1),(1,3,3),(2,2,4)\), and \(\zeta-(3/2)\Delta u\) is positive on each. The small negative \(4\epsilon\Delta v\) term puts the row points on the opposite side, since their positive \(v\)-increments are \(1,2,3\). The final explicit perturbations and all separating signs are verified exactly rather than by relying on the informal small-\(\delta\) argument.

Run `node check-saddle.mjs: constructs the rational finite stock by the given reproducible integer perturbations, common coordinate denominator \(10^{16}\), verifies nine nonzero signed tetrahedral volume determinants, and explicitly verifies a separating plane for each of all \(\binom92=36\) pairs. For pairs with a shared vertex, the plane contains that vertex and places all six exclusive vertices strictly in opposite open halfspaces; for disjoint rows or columns all their vertices lie strictly on opposite sides. Thus intersections are precisely the required common faces. 334 exact assertions. This independent saddle construction establishes the pure geometric part by elementary affine separation; it is not claimed to be the same Delaunay stock.

## 4. Reproduction and exact inventory

Run `node check.mjs data.json for the polytopal and ordinary Delaunay bank. The input lists sixteen explicit rational 4D coordinate tuples. The checker:
- verifies all norms and all coordinate/diagonal supporting inequalities exactly, plus the pole's exact sphere/halfspace conditions;
- enumerates all 4,368 five-point oriented affine determinants of the original stock, all nonzero, and all 1,820 quadruples for full facet classification; 61 real facets, all nine named;
- rationally transforms to the projected stock, checks all 1,820 projected quadruple volumes nonzero and all 4,368 five-point lifted determinants nonzero;
- directly solves the circumsphere power equation of each named projected tetrahedron using integer determinant Cramer numerators: 36 boundary tests and 108 strictly positive outsider powers. It also enumerates all projected tetrahedra by emptiness and finds 45, including the nine named.
- enumerates all \(2^{16}\) subsets for the exact independent numbers of both full hypergraphs.

The checker has 177,046 exact assertions and the result archive contains all 61 facets, 45 Delaunay tetrahedra, rational projected coordinates, independent witnesses and exact positive minimum power margins. The separate saddle source and results are included. A *discovery* generator `generate.mjs is provided for reproducibility; the proof checker reads fixed coordinate data and does not depend on searching for another stock. All files use exact integer/rational arithmetic.

Scope: exact positive finite \(HJ(4,2)\) for true inscribed 4-polytopes and ordinary spatial Delaunay tetrahedra, contrasting the earlier exact negative on every cubic-moment-curve order. It is not a construction of the full \(HJ(4,n)\) for arbitrary \(n\), nor evidence of a useful asymptotic transversal ratio from this finite stock.
