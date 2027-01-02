# Cubical nerve and exact loop-skeleton Betti numbers

## Scope and statements

Take a nonempty stage-generic pair-consistent three-order stock S. A pair of distinct roots is ordinarily comparable in exactly one cyclic role (input/output both increasing in some direction). The adjacent-stage inversion order is F_r. Its maximal roots are precisely the loop critical arcs in bank r. The loop roots in a bank form an ordinary chain, so index them by 0,1,... in increasing input and output order.

As in the two-sided critical-triple construction, a box e=(e0,e1,e2) with e_r=(u_r,v_r) has stage bounds l_r=v_{r-1}, h_r=u_r (subscripts modulo 3). It is counted in J when l≤h, some actual root is componentwise ≥l, and some possibly different root is componentwise ≤h. Let Z_L be the set of three-index tuples of loop-only counted boxes, let K_L be their abstract simplicial triangle complex (arc labels are vertices), and let U be the cubical complex on the integer lattice Z_L: include each unit lattice cell of dimension 0 through 3 exactly when all of its vertices belong to Z_L. Write X=U's 2-skeleton.

For every fixed coordinate r, let S_i be the planar lattice set of the other two indices completing loop i to a counted triple. Regard S_i and S_i∩S_{i+1} as planar cubical complexes by the same all-vertices rule. Then:

1. The pair projection of Z_L onto adjacent roles is the full overlap relation between their loop banks.
2. Every coordinate fiber of Z_L is an integer interval (possibly empty). Each S_i is nonempty, 4-neighbor connected and contractible as a planar cubical complex. Every intersection S_i∩S_{i+1} is nonempty, with one or two connected components, each contractible.
3. X and K_L are homotopy equivalent by the finite subcomplex nerve theorem.
4. Over any coefficient field,
   beta1(K_L) = sum over consecutive i for any r of (components(S_i∩S_{i+1}) − 1),
   beta2(K_L) = number of full unit lattice cubes in Z_L.
   In particular the first sum does not depend on the slicing role; each summand is zero or one. The full cubical U has zero homology in dimensions ≥2.
5. The overlap S_i∩S_{i+1} is exactly the pair link of the virtual role-r arc (u_i,v_{i+1}). It need not be a genuine critical arc.

These are exact topological formulas, not a proof that the loop-only first Betti number is at most one and not a proof of J≥|S|. The uniform bound beta1(K_L)≤1 remains conjectural. No Euclidean realization is presumed in the theorem: all inequalities are in the stage orders.

## 1. Complete loop pair projection and interval fibers

Take roles 0,1 without loss, loop roots p,q with c_p≤c_q. This is necessary for overlap. If d_p≥d_q then role1's q-loop is active at p, since c_p≤c_q,d_p≥d_q; p's own role0 loop is active there. Choose any role2 F-maximal loop active at p; the resulting raw triple is counted. Otherwise d_p<d_q, pair consistency implies a_p>a_q (unless p=q, covered already). Role0's p-loop is then active at q, and choose role2's loop active at q. Thus every pair satisfying overlap extends to a loop-only triple.

For fixed other loops g=(C,D), h=(E,A), vary role0 loop e=(u,v). The counted conditions are D≤E, u≥A, v≤C, with a source witness a≥A,d≥D,c≥v and a target witness c≤C,d≤E,a≤u. If either required witness family without its final inequality is empty, there is no possible e. Otherwise put 
 C*=min(C,max{c_x:a_x≥A,d_x≥D}),
 A*=max(A,min{a_x:c_x≤C,d_x≤E}).
Then e is counted exactly when u≥A*, v≤C*. Both u and v increase along the loop index, so its allowed indices form an interval. Rotate to get every coordinate fiber.

## 2. Connected slices and adjacent intersections

Fix role0 loop e at root z. Every counted pair g=(C,D),h=(E,A) has C≥c_z, A≤a_z, D≤E. Therefore at least one of D≤d_z, E≥d_z holds. In the first case g is active at z and replacing h by any loop active at z gives a raw pair; in the second case h is active and we replace g. The raw pairs at z form a nonempty complete bipartite graph on the active loop sets. Thus the graph of the counted pairs in this slice, treating its row and column indices as vertices, is connected. Two edges of that graph incident to one vertex correspond to lattice points sharing a row or column; the interval-fiber property connects them via every intermediate lattice point. Hence the slice lattice set is 4-neighbor connected.

The consecutive slice intersection is nonempty, in fact all slices contain a common lattice point. Let p be the root of global maximal stage c and q the root of global minimal a. The corresponding role1 and role2 arcs are loops because they are F-maximal in their roles. We have d_p≤d_q: otherwise distinct p,q would have p≥q in all three stages, violating pair consistency. (If p=q it is equality.) For arbitrary role0 arc e=(u,v), the pair g=p,h=q overlaps it since c_p≥v, a_q≤u; p is a lower-bound source witness and q an upper-bound target witness. Therefore this same g,h pair occurs for every loop slice.

In the intersection of consecutive role0 loop slices, the stricter bound on u is u_i and the stricter bound on v is v_{i+1}. The independent pair witness conditions from Section 1 show exactly that this intersection is the loop-pair link of the virtual arc (u_i,v_{i+1}), including equality. Both its grid rows and columns are intervals.

For completeness the at-most-two component proof for this virtual link uses no genuine-arc property. A fixed arbitrary role0 corner (u,v) uses ordered role1 loop roots P=(a_P,C,D) increasing C,D and role2 loop roots Q=(A,c_Q,E) increasing E,A. Take counted pairs (P_i,Q_i),(P_j,Q_j) in different graph components and assume P_i precedes P_j. If Q_i≤Q_j, the cross (P_i,Q_j) is counted: overlap D_i≤D_j≤E_j, source from pair j, target from pair i. Hence Q_i>Q_j. Then (P_i,Q_j) still has overlap and source from pair j. Its target would exist at P_i if a_{P_i}≤u, so separation forces a_{P_i}>u. Conversely the cross (P_j,Q_i) has overlap and target from pair i. Its source would exist at P_j if a_{P_j}≥A_i, hence separation forces a_{P_j}<A_i≤u. Three components ordered by P would require the middle P's a both <u and >u. Impossible. As each row/column fiber is an interval, bipartite pair-graph components are exactly the same as grid 4-neighbor components. Rotating the proof establishes the bound for all bridges.

## 3. Planar lattice contractibility with thin and degenerate cases

If a finite planar lattice set has interval rows and columns, each 4-neighbor connected component also has interval rows and columns: two points with the same row or column belong to a common segment of that row/column, already in the component. Consider one nonempty connected component. Every occupied column is a vertical integer interval; no gap between occupied columns is possible. Two successive columns have a nonempty common vertical interval, or the component would split there. The planar cubical complex between them is exactly the product of this common interval with the unit horizontal segment, together with the full column segments at the ends. This includes the case where one interval is a single point (a horizontal edge, not a rectangle).

Inductively retract from the rightmost column to the complex of all earlier columns: first deform the new vertical segment onto the common interval by the continuous clipping map, by linear interpolation fixing the common interval, and simultaneously leave the bridge and previous columns fixed. Next slide the horizontal bridge onto the old column. Each is a strong deformation retraction. The first column is a segment or point and is contractible. This proves the contractibility claims without requiring 2-dimensional interiors, nondegeneracy, or a smooth topological boundary.

## 4. Homotopy equivalence through the finite nerve

Cover X=U^(2) by the cubical slice subcomplexes at every fixed-coordinate integer level of each of the three roles. Every cell of dimension at most two has at least one fixed coordinate and therefore belongs to the cover. Slices are contractible by Sections 2–3. Two slices of the same role with unequal levels are disjoint. Two of different roles intersect in the cubical line segment spanned by the corresponding coordinate fiber (possibly empty); the interval property proves that a nonempty intersection is contractible, including a single lattice point. Three distinct-role slices intersect in a singleton precisely for a tuple in Z_L. Larger nonempty intersections are impossible. Thus the nerve is exactly the triangle complex K_L, with every role-labeled loop as a vertex. The standard nerve theorem for a finite cover by subcomplexes with all nonempty finite intersections contractible yields X≃K_L. This is the subcomplex version of the theorem, applied after cubical subdivision if desired; no open-set issue is needed.

## 5. Slicing the full cubical complex

Pick any role r and build U by successive lattice-coordinate levels. Between level i−1 and i the complete cubical bridge is exactly (S_{i-1}∩S_i)×[i−1,i]. This follows cell by cell: a product cell occurs precisely when all its vertices in both neighboring layers are occupied. The new layer plus bridge deformation retracts onto the new layer (slide every horizontal bridge point along its vertical-coordinate segment). Its intersection with the previous full complex is the copy of S_{i-1}∩S_i at the old layer. By Section 3 every connected component of that intersection is contractible; by Section 2 it has k=1 or 2 components. Old complex and new piece are connected.

The reduced Mayer–Vietoris sequence over a field therefore increases beta1 by k−1 and preserves zero homology in every dimension ≥2. Start with S_0 contractible. This proves the stated sum for beta1(U), and H2(U)=H3(U)=0 (and higher groups vanish by dimension). Attaching 3-cubes to X does not change H1, so beta1(X)=beta1(U)=beta1(K_L). All cubes are independent in the relative group H3(U,X), since the relative cellular chain groups contain only those 3-cubes and no other dimensions. The long exact sequence of the pair (U,X), together with H3(U)=H2(U)=0, gives an isomorphism H3(U,X)→H2(X). Therefore beta2(K_L)=beta2(X) is exactly the count of full unit cubes, in every coefficient field.

## 6. Exact replay

Run node check.js. It constructs the true critical ranks/arcs and two-sided triples, and computes the loop-only simplicial boundary matrix over GF(2) by exact binary elimination. It separately creates the occupied cubic lattice from the loop ordinals, checks every coordinate fiber, all adjacent pair projections, the planar slice connectivity, every bridge component count, the three separate beta1 sums, and beta2 by an independent eight-corner cube test. The 1801 banks include bounded actual integer plane stocks, abstract pair-consistent order stocks and the earlier ten-root fixture. The largest observed beta1(K_L) is one, but this is not a theorem. One explicit actual eight-root GP fixture with beta1=1 and beta2=1 is included; its determinant audit uses integer arithmetic.
