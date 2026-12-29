# Strengthened eventual finite-loss floors for caps eleven and twelve

This supplements the small-E core restriction. All statements assume k>2q (fixed q∈{11,12}); the preceding lower curvature results also apply for some smaller k, but the present simplification uses this eventual scope. The leading coefficients are already sharp; exact bounded additive residues are not asserted.

## 1. External-neighbor transitions force face excess

Let F be a nontriangular polar face of length f all of whose vertices \(v_1,\ldots,v_f\) have degree three. Its boundary is induced by 3-connectivity, as proved in the companion note. Each boundary vertex has one distinct-from-boundary third neighbor \(x_i\). There must be at least three different external neighbors: otherwise deleting their at most two vertices would isolate the face cycle from any remaining outside vertices. If there were no remaining outside vertices, the entire graph would have at most f+2≤q+2 vertices and hence at most \(2q\) faces by planarity, contrary to our eventual scope.

The cyclic sequence x_i therefore has at least three transitions \(x_i\ne x_{i+1}\). Across each corresponding boundary edge \(v_iv_{i+1}\), the other face must include the two different external neighbors (both endpoints have degree three), hence has length at least four. All such opposite faces are distinct, since distinct facets of a convex polytope intersect in at most one edge. In addition to the excess f−3 of F itself, these transitions force three other units of excess. Thus
\[
                         E\ge f\ge4 .
\]
In particular for E≤3 every nontriangle has a high boundary vertex, and the high-centered fan augmentation gives t≤E and \(R_\Sigma\ge12-3E\).

### The equality case E=4 with an all-low face

If E=4 and an all-low face exists, it is a quadrilateral with precisely three external-neighbor transitions. Relabel its cycle v_1,v_2,v_3,v_4 so that \(x_1=x_2=a,\ x_3=b,\ x_4=c\) with a,b,c distinct. The three opposite nontriangles must be quadrilaterals, explicitly
\[
 (v_2,v_3,b,a),\quad(v_3,v_4,c,b),\quad(v_4,v_1,a,c).
\]
All other faces are triangles, including \((v_1,v_2,a)\). The external vertex a is high, because it is adjacent to the four distinct vertices v_1,v_2,b,c.

The middle opposite quadrilateral cannot be all low: otherwise b and c both have degree three, neighbors consisting respectively of v_3,a,c and v_4,a,b. The other face along edge bc must then be triangle (b,c,a). The original quadrilateral, the three displayed neighbor quadrilaterals, and the two identified triangles form a connected closed spherical cellulation on seven vertices. Every listed edge is incident to exactly two of those faces. Connectedness of the full dual face graph forces these six faces to be the entire map, contradicting k>2q. Thus the middle quadrilateral contains a high vertex b or c.

Now augment by diagonals \(a v_3\), \(a v_4\), and either \(b v_4\) if b is high or \(c v_3\) if c is high. These promote only v_3,v_4 among the original low vertices. Add diagonal \(v_1v_3\) in the original all-low quadrilateral, promoting at most one further low point. Hence t≤3 and \(R_\Sigma\ge3\) in this all-low E=4 case.

## 2. Pair-charge improvement when high-centered fans exist

Suppose every nontriangle has a high boundary vertex, and augment each via its high-centered fan. Let t≤E be the original degree-three vertices promoted by augmentation, and let r be the retained core degree after stripping all augmented degree-three vertices. Each surviving original high vertex of original degree d≥4 has minimal possible core degree \(r_{\min}=\max(3,\lceil d/2\rceil)\); promoted vertices have minimum core degree three. Define S to be the sum, over all surviving vertices, of the actual retained degree minus these respective minima. All terms are nonnegative. Exact core curvature gives
\[
                         S=R_\Sigma+3t-12 .
\]
Each of the E added edges has an original high endpoint, so at most E added incidences in total fall on promoted low vertices. Among t promoted vertices, at most E−t can have at least two added incidences, and at most S can have retained degree ≥4. Therefore at least \(2t-E-S\) (interpreted as a trivial lower bound if negative) are promoted vertices of augmented degree four and core degree three; call them marked.

Every marked vertex is incident to exactly two unstacked core triangles. Those two triangles meet along an edge from the marked vertex to a retained neighbor w, which has core degree at least four, by independence of degree-three core vertices. Charge that pair of unstacked faces to w. At any common recipient w, pairs charged by different marked vertices are disjoint, because otherwise two degree-three core vertices would lie on a common triangle and be adjacent. If w has u unstacked incident core faces, its received charge count is therefore at most \(\lfloor u/2\rfloor\).

For a recipient w with its individual slack s_w, its augmented degree \(\tilde d\) and retained degree r give u=2r−\tilde d. If it was originally high of degree d≥5, then u≤2s_w+1 and its received count is at most s_w. If it was original high of degree four or a promoted vertex, then u≤2s_w+2. In both latter cases r≥4 and the minimum was three, so s_w≥1, and the received count is at most s_w+1≤2s_w. Thus the total marked count is at most 2S. Consequently
\[
       2t-E-S\le2S,\quad
       3R_\Sigma\ge36-7t-E\ge36-8E.
\]
Combining with Section 1 and the preceding general 5E promotion bound proves
\[
 \boxed{R_\Sigma\ge
 \begin{cases}
 \lceil12-8E/3\rceil,&0\le E\le3,\\
 2,&E=4,\\
 12-5E,&E\ge5 .
 \end{cases}}
\]
For E=4 without an all-low face the pair-charge bound gives \(\lceil4/3\rceil=2\), while the all-low configuration just proved yields the stronger R≥3. In particular pure degree-three-or-q polars for q=11/12 are impossible for E≤4 in this eventual scope.

## 3. Tight triangulated profiles and unstacked face factors

For E=0, R_\Sigma≥12. If equality holds, every original high vertex has retained degree exactly its minimum. Hence only a degree-four vertex can have more than one unstacked incident core face, and such a vertex has retained degree three and two unstacked incident faces. Those two faces meet along an edge to a recipient that would also need two unstacked faces, hence would be another retained degree-three vertex. This violates core independence. Thus tight E=0 profiles have no degree-four anomalies.

Moreover with no degree four and exact minimum retained degree, each original high vertex has exactly one unstacked incidence if its degree is odd and zero if even. Therefore the unstacked core faces form vertex-disjoint triangles exactly covering the odd original high vertices. At q=12 the regular degree-q vertices are even; these triangle factors use only the odd anomalies d=5,7,9,11. Every d=5 vertex has retained degree three, so each factor triangle contains at most one such vertex. Consequently
\[
n_5+n_7+n_9+n_{11}\equiv0\pmod3,\qquad
                  2n_5\le n_7+n_9+n_{11}.
\]
This is another necessary tight-profile restriction.

## 4. New lower floors for the eventual loss

Using the arithmetic loss/congruence of the previous note, the new curvature bounds and tight-profile exclusions just proved, the fixed box enumeration up to D=200 gives the following stronger residue floors:

* q=11, residue modulo16:
\[
(60,55,66,73,64,55,50,65,68,71,70,45,60,71,66,65).
\]
* q=12, residue modulo6:
\[
(56,74,80,86,88,66).
\]

All enumerated minimizers are stored in the replay output. These are lower bounds on the loss D in \(4W=3(q+2)k-12q-D\), and no assertion of their attainability is made. A useful consequence is that even though cap twelve has the sharp arithmetic leading coefficient, each large residue requires additive loss at least 56; cap eleven has additive loss at least 45, with most necessary residue losses substantially larger.

## 5. Control

The replay independently checks the external-neighbor transition and E≥f bound on actual convex sphere maps (including all-low controls extending the cube), uses the explicit E=4 fan choice whenever such a local configuration appears, checks the marked low pair-charge construction from augmented core faces and the exact slack identity, and exhausts the stated arithmetic boxes. Where a rare profile is not encountered, the proof does not infer existence from the finite controls.
The independent run verified 356,389 arithmetic profiles, 340 tight exclusions, 364 sphere maps (323 inside k>2q), 688 fans, 207 promoted vertices, 1,491 facial chord checks, 362 pair-charge checks, 123 actual marked charges to 119 recipients, two explicit all-low controls and one exact E=4 rigid configuration, and 85,952 connectivity cuts, with no failures.
