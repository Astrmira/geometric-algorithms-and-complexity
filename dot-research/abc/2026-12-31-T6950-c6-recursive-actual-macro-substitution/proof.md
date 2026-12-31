# Recursive all-pair tangent macro substitution with independently chosen child orders

The scalable tangent macro family supplies more than one fixed macro layout. It can be substituted recursively into its own macros with independently chosen finite local layouts, keeping genuine strict bitangent supports for every pair of new macros. We prove this exactly for the scalar macro model that transfers to real ordinary local-sphere refinements. We also track the actual cyclic normal polygon orders, including a distinguished origin bead. The result is a new physical hierarchy mechanism, not a polynomial independence improvement by itself.

## 1. Admissible tangent macro stocks

An admissible scalar macro stock consists of distinct real axial coordinates X_i, two-dimensional transverse coordinates Y_i and slopes V_i. Put
\[
 C_{ij}=\frac{Y_j-Y_i-(X_j-X_i)V_i}{(X_j-X_i)^2}.
\]
For every distinct pair i,j assume \(C_{ij},C_{ji}\) are linearly independent and the unique vector \(w_{ij}\) solving
\[
                      w_{ij}\cdot C_{ij}
                     =w_{ij}\cdot C_{ji}=1                  \tag{1}
\]
satisfies \(w_{ij}\cdot C_{il}<1\) for every l≠i,j. Equivalently the scalar power \(X^2-w_{ij}\cdot Y-\ell X-c\) contacts both macros with both prescribed tangents and is strictly positive at every other macro. The equivalence follows by taking \(\ell=2X_i-w_{ij}\cdot V_i\), choosing c to vanish at i, and using (1): the reverse equation gives the second tangent condition, the forward one the second value. In particular the same strict inequality based at j follows from the one based at i.

Require in addition a strict recession vector at every macro i: some real two-vector \(u_i\) with
\[
                             u_i\cdot C_{ij}<0 \quad(j\ne i).
                                                               \tag{2}
\]
The set of such vectors is an open cone. In the oriented affine homogeneous coordinates \(1,Y_1,Y_2,X,X^2\), require the four-row affine determinant of the value/tangent rows of i followed by those of j to be positive, taking each tangent normalized to axial component one. Call this last condition the positive pair orientation. It holds for the lex-tangent stock proved in the companion tangent-macro packet; positivity is unchanged by swapping the two two-row pairs.

Condition (1) implies all the C_{ij} are distinct exposed vertices of a planar convex polygon. In view of (2), the origin is also a distinct strictly exposed vertex of the augmented polygon
\[
                  K_i^\circ=\operatorname{conv}
                           \bigl(\{0\}\cup\{C_{ij}:j\ne i\}\bigr).
\]
Indeed the functional corresponding to u_i exposes 0 uniquely, and w_{ij} exposes C_{ij} uniquely because its value is one there, zero at 0, and <1 elsewhere. With at least three macros this is a full two-dimensional polygon (three or more distinct exposed points in a plane cannot be collinear). The actual cyclic order of this augmented polygon, oriented counterclockwise in the common transverse coordinates, is the link order with origin bead. This formulation tracks the gap relevant to recursive substitution; it does not incorrectly assume each normalized support region is bounded.

## 2. Local admissible lex stocks have all support normals and recession vectors in one open halfplane

For any finite lex-tangent macro stock of the companion proof, use the explicit C,H,R there, original paired endpoint heights r_i=T_i/R,T_i and consecutive planar parameter pair t,t+1. The vector
\[
                      n_i=(-(2t+1),1)
\]
annihilates V_i. The planar edge direction on the convex parabola gives \(n_i\cdot(Y_j-Y_i)>0\) for every other bead j (its midpoint is a convex combination of two other actual planar vertices). Thus (2) holds with \(u_i=-n_i=(2t+1,-1)\). All these recession vectors have strictly negative second coordinate.

Every bitangent support normal w_{ij} of the scalar lift also has strictly negative second coordinate. Here is a direct sign verification, useful rather than just an asymptotic drawing. For i<j use the pseudo-rows A_i,B_i,A_j,B_j of the previous proof (for η=0). The homogeneous cofactor of column Y_2, in the ordered columns \(1,Y_1,Y_2,X,X^2\), is the determinant of the four columns \(1,Y_1,X,X^2\), with positive cofactor sign at this column. Write T=T_j. In expanding its last column, deletion of A_j (row 3) has negative cofactor sign and negative pseudo-height at most \(-T^2/8\). Its remaining affine three-row minor has B_j with largest X=T in its last row, and the first two rows are A_i,B_i with planar first-coordinate difference exactly +1. Thus its dominant term is positive T; the sum of the other two terms is at most \(2(N+1)T/R^2\), giving positive magnitude >T/2. The main contribution to the Y_2 cofactor is positive and exceeds \(T^3/16\). Deleting B_j leaves largest X≤T/R, so contributes at most \(9(N+1)T^3/R\) in absolute value (use the preceding bound of three on the pseudo-height, and three planar first-column minors, each ≤N+1). The other two terms together are at most \(18(N+1)T^3/R^4\). With \(R=1024C+1\), these are strictly smaller than \(T^3/16\). The cofactor of Y_2 is therefore positive. The coefficient of the height column is the strictly positive affine four-row determinant, so the normalized power \(X^2-w\cdot Y-\ell X-c\) has \(w_2<0\). This works for all prescribed pairs and arbitrary planar σ. Thus the finite collection of every local support normal and every local recession vector lies in one open halfplane, namely \(y_2<0\).

This is the only special feature needed of the local tangent stock beyond its admissibility and positive pair orientation. It equally permits any future local stock with its support and recession vectors in a common open halfplane, after an invertible positive-determinant coordinate transformation.

## 3. Substitution theorem and all pair supports

Let an admissible parent stock be given. At each parent i choose any independent finite admissible local tangent stock with coordinates \(x_r,y_r,v_r\), actual scalar pair normals \(w^{\rm loc}_{rs}\) and strict recession vectors \(u^{\rm loc}_r\), all in one open halfplane as in §2. The numbers and orders of children and the planar permutations can differ independently at every parent. At parent i choose a positive-determinant invertible transverse map A_i whose inverse transpose sends all these finitely many local normals and recession vectors inside the open parent cone (2). Such a map exists: after choosing a rational strict parent vector u and an independent rational vector t with \(\det(u,t)>0\), the linear map
\[
                             M(v)=(-v_2)u+\delta v_1 t
\]
has positive determinant for δ>0, and for every finite v with v_2<0 its image lies in the parent cone for sufficiently small δ. Take \(A_i=M^{-T}\). The whole construction can use rational data, since all strict cone inequalities are open.

Choose small positive rational \(\zeta_i\), one per parent, and then a common sufficiently small positive rational ε. The new macro at child r of i is defined by
\[
 \begin{split}
 X_{ir}&=X_i+\epsilon x_r,\\
 Y_{ir}&=Y_i+\epsilon x_rV_i+\epsilon^2\zeta_i A_i y_r,\\
 V_{ir}&=V_i+\epsilon\zeta_i A_i v_r .
 \end{split}                                                   \tag{3}
\]
Here the slope is prescribed by the displayed formula; no differentiability of the finite stock is needed. All new axial coordinates are distinct for sufficiently small ε since the parent coordinates and the local axial coordinates are respectively distinct.

**Within a parent.** The exact new quotient vectors at children r,s are
\[
                              C'_{ir,is}=\zeta_i A_i C^{\rm loc}_{r,s}.
\]
For both directions they are independent, with unique pair support normal
\(w'_{ir,is}=A_i^{-T}w^{\rm loc}_{rs}/\zeta_i\).
Every other child in the same group has the strict inequality by the local stock. For a child l of any different parent j, \(C'_{ir,jl}\to C_{ij}\) as ε→0 with fixed local data and ζ; the new support normal lies strictly in the parent recession cone by the choice of A_i and ζ_i>0. Thus all such other-parent dot products are strictly negative for sufficiently small ε, in particular <1. The same proof handles all within-group pairs simultaneously.

**Across two parents.** For children r,s at different parents i,j the two quotient vectors \(C'_{ir,js},C'_{js,ir}\) converge to the independent parent pair \(C_{ij},C_{ji}\). Consequently the unique normalized support vector tends to \(w_{ij}\). For a child in any third parent the strict parent inequality persists. For another child l in parent i its same-group quotient vector is exactly \(\zeta_i A_i C^{\rm loc}_{r,l}\). Choose all ζ_i sufficiently small first so that for every parent support normal w_{ij} these finitely many dot products have absolute value less than 1/2. Then they remain <1 for the actual cross-parent support, as ε→0. Similarly all the other children of j are strict on using the j-centered quotient; by the equivalence to the single scalar power described at (1), these are exactly the required physical outsider inequalities for the same pair support. This handles every cross-parent pair, with a single common finite ε. No argument assumes preservation of all old four-distinct macro facets, which would be false in general: this is the two-tangent linear system and its within-group quadratic remainder.

**Recession and orientation are preserved.** For a new child r of i take \(u'_{ir}=A_i^{-T}u^{\rm loc}_r\). Its dot with a same-parent quotient vector is \(\zeta_i u^{\rm loc}_r\cdot C^{\rm loc}_{r,s}<0\); for all other-parent quotient vectors the limit is strictly negative by the choice of A_i, and the signs therefore persist for small ε. Positive pair orientation for cross-parent children persists by continuity of the nonzero parent affine four-minor. For same-parent children the affine shear subtracting the parent center/tangent and rescaling axial coordinate by 1/ε and transverse coordinates by \(\zeta_i^{-1}\epsilon^{-2}A_i^{-1}\) takes the two child value/tangent rows to the local rows up to positive tangent normalization factors. This affine map has positive determinant since ε,ζ_i>0 and \(\det A_i>0\). The local pair affine determinant is positive, so the new one is positive. Thus every new stock is admissible with positive pair orientation, as required to iterate the theorem.

The companion true sphere refinement transfer now applies to the entire new finite admissible stock: arbitrary local strict pairs at its actual macro support normals transfer to true ordinary empty tetrahedra after a further common sufficiently small fine-scale parameter and stereography. One can iterate (3) to any fixed finite tree depth with independent child permutations and sizes at every internal node, choosing the scales successively in the stated order. No assertion is made about a uniform bit bound for all levels.

## 4. Genuine augmented link-order substitution

We next make precise how all cyclic macro link orders evolve. Fix a child a=(i,r). In its augmented normal polygon:
* the points from external parent j cluster near the old exposed vertex \(C_{ij}\) as ε→0;
* all points of its own parent are the exact small copy \(\zeta_i A_i C^{\rm loc}_{r,s}\); together with the marked origin these cluster near the exposed parent origin as ζ_i→0.

First choose ζ_i sufficiently small, in addition to §3, and then ε sufficiently small. All these clusters are pairwise separated by lines: the parent origin is exposed by its strict recession direction, and every other parent vertex \(C_{ij}\) by the strict normalized direction \(w_{ij}\), with strict margins against all other parent vertices and 0. For small enough disjoint neighborhoods these same separating directions, with intermediate thresholds, separate each whole cluster from all the others. In a strictly convex-point polygon the points on one strict side of a line form one consecutive cyclic interval of vertices, since a line intersects the convex boundary at most twice. Therefore the clusters occur as consecutive blocks. Their global cyclic order is the parent polygon's augmented cyclic order: take one representative from each cluster; its oriented triple signs agree with those of the distinct parent vertices by sufficiently small perturbations. (Two-block trivial cases can be read directly by separation.) The own-parent block's restriction is the actual local augmented cyclic order of child r, since its points and the origin are exactly a positive-determinant image of the local augmented polygon.

For an external parent j, its block is in the *increasing* local axial order x_s, with consistent counterclockwise orientation. This can be seen in either of two exact ways. Using homogeneous value/tangent rows, the quotient determinant of two child points s_1<s_2 in that block and a point q from a different external parent has leading term proportional to
\[
 \epsilon(x_{s_2}-x_{s_1})
             \det(L_i,D_i,L_j,D_j,L_q)
\]
with positive factors (normalized D has axial component one). The old five-row determinant is strictly positive since the old pair support and its affine four-minor are positive, and q is an outsider. The expansion follows directly from subtracting the two j-child value rows (their linear terms are \(\epsilon x_s D_j\)), while the lifted quadratic terms of order ε² do not affect this leading sign; the i-child value/tangent rows converge to the old ones. Quotienting by them and slicing on the positive squared axial residual preserves this sign, as the columns can be ordered \(1,X,Y_1,Y_2,X^2\) by an even permutation. Hence the actual polygon triples of any two increasing x_s in this block and any fixed external representative q have the increasing sign. This determines the internal linear order starting after q. Such q exists when there are at least three parents. The same conclusion can also be checked from the expansion
\[
 C'_{ir,js}= C_{ij}+\epsilon(A_{ij,r}+x_s D_{ij})+O(\epsilon^2),
 \quad D_{ij}=\frac{V_j-V_i}{X_j-X_i}-\frac{2C_{ij}}{X_j-X_i}.
\]
Tangency gives \(w_{ij}\cdot(V_j-V_i)=2(X_j-X_i)\), hence \(w_{ij}\cdot D_{ij}=0\), and \(D_{ij}\ne0\), since otherwise \(C_{ji}=C_{ij}\) contradicts independence. Any external parent cluster lies strictly on the same interior side of this old supporting line. This also establishes the strict first-order orientation between two different x_s and one external point.

Thus an augmented order under one substitution has a simple exact description: **replace every other parent's bead by its child block in increasing axial order, and replace the origin bead by the own-parent local augmented polygon word, in its induced order at the position formerly held by the origin**. The precise cyclic cut of the own block is not fixed by its cyclic order alone, but the block is contiguous and its restriction has the local order. That is all the recursion below needs.

In particular in any iterated finite hierarchy, the final augmented cyclic order at any source leaf (using the origin bead to mark that source) is compatible with the common rooted subdivision tree: every descendant-leaf set of every fixed subtree forms a contiguous cyclic block in every row order, even the source-containing subtrees when the source is represented by its origin bead. This follows inductively from block replacement, because **the next own-group insertion is in the previous origin bead's position**, not in an arbitrary external block. This statement allows independent local permutations at all internal nodes. It is a structure restriction, not a claim of arbitrary mutually independent rotation systems.

## 5. Scope and physical controls

This is an analytic recursive macro support theorem. It genuinely supports independent varying child configurations and all macro pair interactions simultaneously, and the exact fine sphere transfer is available afterward. It does not yet produce a polynomial-saving family of actual tetrahedra: one must construct suitable local selector coefficients and prove a small global independent number. The common hierarchical block structure also suggests an extension of the interval-star obstruction for balanced subdivisions if bounded-star local assignments are retained; the absence of a single common cyclic order by itself is not enough.

The companion exact replay constructs lex local stocks as in the earlier tangent packet, computes all scalar pair support vectors via independent rational two-by-two systems and checks their strict macro outsiders and recession signs. It then chooses explicit rational cone compressed A_i, ζ_i, and sufficiently small ε, verifies all pair systems and strict powers/quotient signs anew, and checks every actual augmented convex polygon's cluster order, external axial order, own local cyclic restriction, and subtree block property over multiple substitutions. At least one fully physical fine-refinement catalogue is also checked by the already independent ordinary sphere cofactor machinery. The analytic proof above, not any finite depth experiment, is the arbitrary finite-depth assertion.
