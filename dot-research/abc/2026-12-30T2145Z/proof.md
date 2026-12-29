# All-pair empty tangent macro banks need not have a common cyclic order, and admit arbitrary-size pocket substitution

This gives a new physical rank-one macro mechanism beyond the moment-curve's single global parameter order. A five-macro rational three-dimensional bank has unique strict empty spheres tangent to the two prescribed lines for **every** pair, but its five cyclic neighbor orders do not come from any common circular order of the macros. This is also witnessed as an actual inscribed neighborly 4-polytope on ten vertices grouped into universal edges, every two groups spanning one tetrahedral facet. A new local-arc substitution theorem propagates the non-common-order structure to arbitrary larger finite macro stocks, preserving true strict empty tangent pairs and inheriting local block orders. It is not yet a construction with a proven polynomially small full facet independence ratio: the remaining task is to use these richer link order systems to impose many independent local pair inventories.

## 1. Algebraic five-macro non-common-order seed

Work initially on the unit 3-sphere in \(\mathbb R^4\). Let \(P_0,\ldots,P_4\) be the vertices of a regular simplex on that sphere. Thus \(P_i\cdot P_j=-1/4\) for i≠j and their centroid is zero. Use homogeneous affine representatives \(A_i=(1,P_i)\), an invertible affine basis. Prescribe tangent vectors via the rows of the following matrix:
\[
M=\begin{pmatrix}
0&910&90&-173&-827\\
896&0&104&-312&-688\\
382&618&0&-817&-183\\
824&176&-863&0&-137\\
444&-443&556&-557&0
\end{pmatrix}.
\]
Its diagonal vanishes and every row sum is zero. Hence \(V_i=\sum_j M_{ij}P_j\) is the spatial part of \(\sum_j M_{ij}A_j\), with \(V_i\cdot P_i=0\): each gives a genuine sphere tangent line at its macro point.

For each unordered pair i,j let K be the three complementary column indices, in increasing order. The cross product of the two restricted rows \(M_{i,K},M_{j,K}\) has all three components strictly of one sign (literal integer checks for the ten pairs). Orient it positively and insert two zeros at i,j to obtain a barycentric affine functional \(f_{ij}\) on the simplex. It vanishes on \(P_i,P_j\) and on both tangent directions \(V_i,V_j\), and is strictly positive on the other three macro points. The two restricted rows are independent because the cross product is nonzero, so the affine functional solving these two values and two tangent constraints is unique up to scale.

Every such strictly supporting functional has a common strictly positive pole on the sphere. In fact choose one source i and a small nonzero tangent displacement on the sphere
\[
q=\frac{1-t^2\|V_i\|^2}{1+t^2\|V_i\|^2}P_i+
  \frac{2t}{1+t^2\|V_i\|^2}V_i .
\]
The formula is the usual rational parametrization along the chosen tangent direction. For a support f incident to i, \(f(P_i)=0\), its derivative on \(V_i\) is zero, and \(f(0)>0\) (average of its five nonnegative simplex values with three positive). Hence \(f(q)=(1-(1-t^2\|V_i\|^2)/(1+t^2\|V_i\|^2))f(0)>0\). For every other support strict positivity at \(P_i\) persists for sufficiently small t. In the stereographic chart from pole q the affine functionals become ordinary sphere powers multiplied by positive denominators. Their squared-norm coefficient has sign of \(f(q)>0\), so every actual pair has a unique **empty** sphere through it tangent to both prescribed physical line directions, with all others strictly outside. This is not just a collection of abstract contact hyperplanes.

There are exact rational R³ versions. First approximate the regular simplex by rational points on the unit 3-sphere, still affinely independent (using rational inverse stereographic coordinates). To preserve the tangent condition exactly for slightly perturbed simplex vertices take
\[
m_{ij}=M_{ij}/\|P_j-P_i\|^2\quad(i\ne j),\qquad
m_{ii}=-\sum_{j\ne i}m_{ij}.
\]
Then \(V_i=\sum_jm_{ij}P_j\) satisfies
\(V_i\cdot P_i=-\frac12\sum_{j\ne i}m_{ij}\|P_j-P_i\|^2=0\).
At a regular simplex the off-diagonal scaling factor is constant, so the strict minor signs remain under a sufficiently close rational approximation. The pole formula is rational, and a rational Householder transform sends that rational unit pole to the north pole, giving actual standard R³ coordinates and tangent vectors rationally by stereographic projection and its derivative. The replay uses explicit millionth-denominator chart coordinates, then checks all ten spheres and link orders directly over the rationals.

## 2. Why the five neighbor rotations are genuinely non-common

At a given source i contract its homogeneous point/tangent plane \(\mathrm{span}(A_i,(0,V_i))\) to a rank-three quotient. The other four macro point representatives project to the four extreme rays of a convex quadrilateral cone: the pair-support functional for (i,j) descends to a form zero at projected j and strictly positive at the other three. The unique projected dependence is the row of M (or of m after rational perturbation) on the four other columns. It has two positive and two negative coefficients. In a convex quadrilateral, its opposite pairs are precisely the two sign classes of that unique affine Radon circuit after positive affine normalization. The source's cyclic neighbor order in the quotient is equivalently the cyclic order of the boundary edges of its dual section. After the chosen stereographic chart that section is exactly the ordinary macro Voronoi section in the two-dimensional normal plane at the source. Each strict tangent pair center lies in the relative interior of its corresponding edge. Since the macro center is an interior point of the section, the pair center rays in physical normal coordinates have the same circular order (up to reversal).

For this stock the unordered opposite-partition lists, in source order 0,...,4, are
\[
12|34,\quad 02|34,\quad 01|34,\quad 01|24,\quad 02|13.
\]
Already the first three make a common global circular order impossible. In any cyclic order of five labels, the open arcs between labels 3 and 4 contain altogether the other three labels. Removing one of them makes 3,4 opposite in the resulting four-cycle exactly if both remaining arcs contain one label. Before removal the arc sizes must therefore be 1 and 2 (or 2 and 1), and this is possible only for the two labels on the arc of size two, not for the third. Here deleting each of 0,1,2 demands 3,4 opposite, an impossibility. This is invariant under reversing local or global cyclic orientation. The replay also independently enumerates all 12 global cycles up to dihedral equivalence, and checks exact angular orders of the actual rational empty-sphere centers.

A small actual rank-one split into two neighboring sites \(p_i\pm\lambda v_i\) produces all ten strict physical pair-of-pair tetrahedral facets: the nonsingular tangent sphere system and strict outsider gaps persist by the usual divided contact equations. For the rational seed the replay verifies the **entire** ten-vertex inscribed-polytope facet inventory of 35 tetrahedra, all ten paired facets, and actually traverses each paired edge's simplicial link eight-cycle. The two child endpoints of every other macro are adjacent in that link (their union with the source pair is a facet). Contract them to their macro name; the extracted circular orders are
\[
(1,3,2,4),\quad(0,3,2,4),\quad(0,3,1,4),\quad
(0,2,1,4),\quad(0,1,2,3),
\]
up to reversal. They match the actual exact tangent sphere angular orders and remain non-common. Thus this is not a failure induced by comparing different arbitrary coordinate projections.

## 3. General rank-one macro substitution by a Voronoi corner pocket

Let \(p_1,\ldots,p_m\in\mathbb R^3\) be distinct macros (m≥4) with prescribed nonzero line direction \(V_i\) at each. Assume for every pair i≠j there is a **unique** finite empty sphere through p_i,p_j tangent to these line directions at its contacts, strictly excluding every other macro. Assume its linear contact/tangent system is nonsingular (holds in the seed above and is preserved by the construction below). Write its center relative to source i as \(W_{ij}=C_{ij}-p_i\). Thus \(W_{ij}\in V_i^\perp\), and
\[
W_{ij}\cdot(p_j-p_i)=\|p_j-p_i\|^2/2,\qquad
W_{ij}\cdot(p_k-p_i)<\|p_k-p_i\|^2/2\quad(k\ne i,j).
\]

Consider the planar normal section
\[
K_i=\{W\in V_i^\perp: W\cdot(p_j-p_i)\le\|p_j-p_i\|^2/2\ \forall j\ne i\}.
\]
It is full-dimensional in the plane, with 0 strictly interior; each of its m−1 half-plane constraints gives a distinct genuine edge (possibly unbounded), because \(W_{ij}\) lies on that edge and strictly satisfies all other inequalities. None of the projected constraint normals is zero by the contact equality. Since m−1≥3, the section has a vertex: if any boundary edge were the entire unbounded line, all other nonredundant constraints would be parallel and there would be at most two edges; otherwise an edge has some finite endpoint where a second nonparallel constraint is active. This covers bounded and unbounded polygons.

Pick a vertex \(Z_i\) of \(K_i\), and choose two nonparallel active constraint normals there. Their sum in the normal plane gives a linear functional \(A_0\cdot W\) taking a strictly larger value at \(Z_i\) than at 0 or at any of the finitely many sample centers \(W_{ij}\): the two edge maximum inequalities are both equalities at the vertex, while at every sample center at least one is strict. In particular its value at \(Z_i\) is positive. Pick a point \(W_i^*=(1-\eta)Z_i\) for sufficiently small positive η, preserving this strict separation from the sample centers. It is strictly interior to K_i, nonzero. Normalize
\[
A_i=\frac{\|V_i\|^2}{2A_0\cdot W_i^*}A_0,\qquad
B_i=V_i\times W_i^*,\qquad C_i=-W_i^* .
\]
All three belong to the normal plane. They satisfy
\[
2W_i^*\cdot A_i=\|V_i\|^2,\quad
W_i^*\cdot B_i=0,\quad W_i^*\cdot C_i<0,\quad
\|V_i\|^2-2W_{ij}\cdot A_i>0\ \forall j\ne i .
\]
In particular A_i,B_i are independent. Every datum can be rational for rational inputs: choose rational polygon vertex, rational small η, rational line coefficients and use the above formulas (orthogonal projection in a rational vector plane is rational). This point W_i^* is the corner pocket that leaves room for internal child-pair spheres while preserving all old cross tangent spheres.

Choose a sufficiently small real local parameter interval around zero, then any finite stock of distinct rational child parameters t within it for each parent i (possibly just one parameter 0 for an untouched parent). Let
\[
F_i(t)=A_i t^2+B_i t^3+C_i t^4,\qquad
Q_i(t)=p_i+\epsilon t V_i+\epsilon^2 F_i(t).
\]
Each child macro has line direction \(V_i+\epsilon F_i'(t)\), proportional to the actual curve derivative. Children of a fixed parent are distinct because their projection on V_i is exactly linear in t.

### 3a. Child pairs within a parent

Seek a limiting center relative to p_i in the normal plane, \(W(a,b)\), for a,b distinct child parameters. Its scaled local power polynomial is
\[
\|V_i\|^2t^2-2W\cdot F_i(t)-L t-D.
\]
To have this proportional to \((t-a)^2(t-b)^2\), matching cubic and quadratic coefficients requires
\[
 W\cdot[B_i+2(a+b)C_i]=0,\qquad
2W\cdot[A_i-(a^2+4ab+b^2)C_i]=\|V_i\|^2 .
\]
At a=b=0 these have the unique solution \(W_i^*\). Since A_i,B_i are independent, for sufficiently small |a|,|b| the same linear system is nonsingular, W(a,b) depends continuously on them, remains strictly inside K_i, and \(W(a,b)\cdot C_i<0\). The coefficient \(q=-2W\cdot C_i\) of t⁴ is then positive; choose constants L,D to match the linear and constant coefficients of the factored quartic. Thus the power is strictly positive for every other local parameter.

This is the actual limit of a finite sphere through the two child sites with both tangencies imposed. Parameterize its center relative to p as
\(w=W+\epsilon L V_i/(2\|V_i\|^2)\), and its constant normalized power coefficient relative to p as \(-\epsilon^2 D\). Since F_i(t) is in the normal plane, the literal sphere power on Q_i(t), divided by \(\epsilon^2\), is exactly
\[
\|V_i\|^2t^2-2W\cdot F_i(t)-Lt-D+\epsilon^2\|F_i(t)\|^2 .
\]
The four value/derivative equations at a,b are linear in W,L,D. Their homogeneous system is nonsingular: a difference of degree at most four with those double roots is a scalar multiple of the quartic, and matching coefficients gives precisely the homogeneous normal equations above, forcing W=0, then L=D=0. Thus the actual coefficients converge to the indicated positive-factor solution as ε→0. The actual sphere radius is positive (it already contacts two distinct child sites). Its powers on other child sites of the parent are strictly positive by the strict limiting quartic. For every other parent macro the limiting sphere centered at \(p_i+W(a,b)\) with radius \(\|W(a,b)\|\) has strict positive power because W(a,b) is in the interior of K_i. Their children also retain that positivity at small ε. This gives unique, strictly empty literal tangent spheres for every same-parent child pair.

### 3b. Child pairs of different parents

As ε→0, their tangent sphere linear system tends to the nonsingular original parent pair system (divide actual child tangent vectors by their ε derivative scale). The center tends to C_ij, and all other parent macros have strict positive gaps. To check the other children of either contacted parent, examine the sphere's power along Q_i(t). Its second derivative divided by \(2\epsilon^2\) is
\[
\|V_i\|^2-(C-p_i)\cdot F_i''(t)+O(\epsilon),
\]
uniformly over the fixed bounded parameter interval. At t=0 and C=C_ij this is
\(\|V_i\|^2-2W_{ij}\cdot A_i>0\).
Choose the local intervals sufficiently small that this strict positivity holds for all t in each interval at all the finite parent sphere centers; then it also holds at the nearby actual child pair centers for sufficiently small ε. The literal sphere power has value and derivative zero at the chosen contacting child parameter, so this strict convexity implies positive power at every other child parameter in that parent and likewise at the other contacted parent. All remaining parents retain their strict macro sphere gap. Thus every cross-parent child pair also gives a unique strict empty tangent sphere. Take one ε after finite local data, intervals and parameters, small enough for all prescribed pairs.

This proves the substitution for arbitrary finite branching counts, including one untouched child at some parents. It is a true geometric construction, not an abstract neighborhood relation.

### 3c. The old circular order is inherited as separated neighbor blocks

At a child of parent i, centers for all neighbors in parent j≠i approach the same nonzero vector W_ij relative to the child. These different parent-ray directions are distinct: a strictly empty sphere tangent at i sharing the same center ray but different other contact would violate the nested empty-ball inequality; same sphere would violate strict pair contact. A vertex of K_i has a different radial direction from each edge-interior sample center, since every ray from interior 0 has at most one finite endpoint on the polygon boundary. We chose \(W_i^*\) on that vertex ray. By making the local interval small, every within-parent limiting center W(a,b) has direction in a small neighborhood of that pocket ray, disjoint from all parent sample rays.

Angular ordering in the child's slightly moved actual normal plane is continuous for these separated groups (use an orthonormal basis depending continuously on its direction). Therefore all children from any other parent form a contiguous cyclic neighbor block, all other children of the same parent form a separate block if any, and contracting the different-parent blocks preserves exactly the old circular order at parent i, up to orientation. Choosing one child representative of every original parent shows that if the new macro system had a single common cyclic order restricting to all its local neighbor orders, so would the old system. Thus non-common order persists under arbitrary finite substitution rounds. Starting with the five-macro seed, one can obtain non-common all-pair tangent systems for arbitrarily large—and indeed every larger—macro counts. The construction does not provide arbitrarily prescribed independent block permutations; it establishes true hierarchical non-common order and its exact geometric preservation.

## 4. Literal exact controls

The independent seed replay uses rational simplex approximants and rational Householder/ stereographic operations as in §1. It checks all ten actual distinct macro empty tangent spheres, 50 exact macro power comparisons, all 12 candidate global cycles, and the complete literal ten-vertex polytope facet inventory. At micro exponent 6 it obtains 35 actual tetrahedral facets, including all ten pair-of-pair supports, and exactly the five non-common physical link rotations. All arithmetic after the stated hardcoded rational approximation is rational; no hull geometry is inferred from a floating test.

The separate recursive pocket replay constructs three larger true rational macro stocks using the exact corner and bound formulas above: a 10-label binary expansion of the five-macro seed, a second binary expansion to 20 macros, and an independent 15-label ternary expansion. Before reusing a bank at a further level, the replay can simplify its very large rational coordinates to dyadic rational approximants, explicitly rechecking every tangent sphere center, strict outsider sign, nonsingular center equations and all circular orders. Such simplification is valid because these finite inequalities and angular orders are open at the actual strict stock; it is an optional rational size reduction rather than a limiting assumption. Max checked dyadic precision is 256 bits.

In these three literal macro stocks, all 340 pair spheres are strict and tangent by exact rational center and outsider comparisons (5,825 macro power tests), with all 45 local inherited block rotations verified exactly. Max tested small local arc exponent is 96, and the physical macro-substitution ε exponent is 8 in these instances. Each refined macro is further split into a literal nearby two-label rank-one bank; for every pair of such macros the strict four-site circumsphere support is checked by integer affine cofactors against every site. Across the three actual paired stocks this gives 90 actual site labels, 340 strict physical 2+2 facets and 11,650 exact support comparisons. The max further micro exponent is 120. These are all predicted facets; the complete unspecified facet inventory is not asserted for the larger stocks.

**Remaining obstacle.** This proves that the all-pair rank-one macro world is more flexible than a common scalar target order, and that the genuine geometry survives arbitrary size refinement. It does not prove enough independent **local pair exposure programming** on those block-ordered neighbor directions to force sublinear total independence, nor does it show arbitrary link rotations are possible. That global coding/construction problem is the next distinct question.
