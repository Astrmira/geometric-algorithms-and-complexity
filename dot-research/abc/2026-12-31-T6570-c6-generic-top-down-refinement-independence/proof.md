# Complete graph coverage of generic top-down spherical refinement trees

## 1. Model, main statement and distinction

We treat true inscribed four-dimensional stock configurations with a **single small parameter** and otherwise fixed generic tangent increment vectors, in which every more remote tree level uses a smaller scale. Unlike the preceding bottom-up fixed-child theorem, this model permits arbitrary dependence among the scale ratios: the complete descendant shape at a node varies with the same parameter and need not be fixed before its outer placement.

Fix b_0≥1 distinct macro points \(p_i\in S^3\) in affine general position, and an isometry \(T_i:\mathbb R^3\to p_i^\perp\) at each. Attach a separate finite rooted tree to every macro (a singleton tree is allowed), with no unary internal node. At each internal node u with b_u≥2 children fix vectors \(v_{u,c}\in\mathbb R^3\), one per child c. For a final leaf \(\ell\) of the i-th tree let
\[
 X_\ell(\epsilon)=\sum_{u\text{ internal ancestor of }\ell}
          \epsilon^{a_u} v_{u,c(u,\ell)}, \qquad
 P_\ell(\epsilon)=
 \frac{(1-\|X_\ell\|^2)p_i+2T_iX_\ell}{1+\|X_\ell\|^2}.
\]
All exponents \(a_u>0\) are fixed and strictly increase along each ancestor chain. They may be arbitrary positive reals; no special ratio growth is required. Fix the finite trees, exponents, and macros. The vectors v are chosen outside a finite union of proper algebraic exceptional sets, explicitly justified below. They can be chosen rational if the other finite data permit; this is a genericity condition, not a probability assertion.

Write N for the total final labels, B for maximum branching b_u and H for maximum internal-node depth. For all sufficiently small positive ε the N labels are in affine general position (assuming N≥5), are true vertices of a simplicial inscribed four-polytope, and there exists a simple graph G on the actual final labels meeting every actual tetrahedral facet in an edge, with
\[
 |E(G)|\le 36\sum_u b_u N_u + \frac12\sum_u b_u^2+\frac12b_0^2
     \le (36BH+B)N+\frac12b_0^2.
\]
Thus
\[
 \boxed{\ \alpha(Q_\epsilon)\ge
       \frac{N}{72BH+2B+b_0^2/N+1}\ .\ }
\]
For binary trees the stronger estimate is
\[
 |E(G)|\le 2\sum_u N_u+\frac12 b_0^2\le 2HN+\frac12 b_0^2,\qquad
 \boxed{\ \alpha(Q_\epsilon)\ge\frac{N}{4H+b_0^2/N+1}. \ }
\]
For a single macro the b_0²/2 can be omitted altogether, and similarly no top macro tetrahedral charge is needed when b_0<4.

In particular fixed or bounded top macro and branching counts with logarithmic-depth trees cannot yield polynomial savings from the independent number by successive generic top-down splitting. This does **not** apply to the specially correlated higher-order tangent and curvature choices in the monograph's known hard tree construction, or to arbitrary non-generic or freely changing stocks. The genericity of all increments, including the absence of certain higher-order first-derivative ties, is essential.

## 2. Two elementary linear algebra facts, and the selected branching constraints

Two final leaves in the same macro first diverge at an internal node u when they choose different children c,d there. Their raw coordinate difference, divided by \(\epsilon^{a_u}\), tends to \(v_{u,c}-v_{u,d}\). Contributions strictly deeper along either chain vanish at this scale, with no restriction on exponents on unrelated chains. The spherical formula then gives the corresponding actual ambient difference divided by \(\epsilon^{a_u}\) tending to \(2T_i(v_{u,c}-v_{u,d})\).

For a subset of s selected leaves, precisely r of its top macros are used. At every branching node where k≥2 child branches contain selected leaves, use k−1 difference constraints between one selected representative in the first used child and one representative in each other used child. The total number of these constraints below the top macros is s−r. More precisely, the representative connections at all such nodes form a spanning tree on each macro's selected leaves: recursively connect the already-connected child subtrees by k−1 distinct edges. Replacing the selected homogeneous rows by one reference row per macro and these pair-difference rows is an invertible row operation. We will use this fact both for support ties and for rank of five-label affine determinants.

The first linear algebra fact concerns r≥2 distinct spherical macros. Let \(L=\mathrm{span}\{p_j-p_{i_0}\}\) be their affine difference space, of dimension r−1 (for r≤5) by macro general position. For any contacted i, L contains a chord \(p_j-p_i\) not in \(p_i^\perp\), since \(p_i\cdot(p_j-p_i)=p_i\cdot p_j-1<0\). Consequently projection \(T_i(\mathbb R^3)\to\mathbb R^4/L\) is surjective. Also no nonzero vector orthogonal to L is radial at any contacted macro, by the same chord calculation.

The second fact concerns ordinary coordinates and the paraboloid lift \(\widehat v=(v,\|v\|^2)\). For r≥2 distinct base centers \(v_c\) in affine general position after lifting (up to five), define
\[
 W=\{(a,C)\in\mathbb R^3\times\mathbb R:
     a\cdot(v_c-v_{c_0})+C(\|v_c\|^2-\|v_{c_0}\|^2)=0
          \text{ for all selected }c\}.
\]
This has dimension \(5-r\). At every selected center \(v_c\), the linear map
\[
 (a,C)\in W\longmapsto g_c=a+2C v_c\in\mathbb R^3
\]
is injective. In fact if \(g_c=0\), equality of the two quadratic scores at another distinct selected center \(v_d\) implies \(C\|v_d-v_c\|^2=0\), hence C=0 and a=0. Thus g_c is nonzero at every such center for every nonzero element of W, not just for a generic support.

## 3. The finite genericity conditions and why all are achievable

Require that at each node its finite ordinary child-vector stock \(V_u=\{v_{u,c}\}\) is in affine general position through four labels and its paraboloid lifts \((v_{u,c},\|v_{u,c}\|^2)\) through five labels. Require that nonzero child-vector differences from two different nodes are never parallel. All these are standard finite proper polynomial exclusions; the paraboloid is not contained in an affine hyperplane, so one may select finitely many points successively avoiding the proper candidate zero sets. These requirements imply in particular that all within-node child increments are distinct.

For each subset of s=4 or 5 final labels, consider the representative branching difference constraints of §2. If r≥2 top macros are used, first put their r−1 macro differences in a matrix, and then put the s−r selected branching differences as vectors \(T_i(v_{u,c}-v_{u,c_0})\). Require the resulting s−1 rows to be independent. This is a proper algebraic rank exclusion: modulo the macro difference space L, the T_i maps are surjective by §2. The required differences at each particular selected branching node are freely prescribable in its independent child-vector variables (choose a base child's vector and the other selected vectors by adding desired differences). Different nodes use independent variables. Thus one can prescribe the s−r projected vectors independent, as their count is at most the quotient dimension \(5-r\). For s=4 the orthogonal complement of these three constraint rows is a line. In every contacted macro and at every branching node therein **not among these selected branching nodes**, require its every child-difference vector to have nonzero dot product after applying T_i with a nonzero vector of that line. This too is a proper polynomial exclusion, expressed by adding that vector as a fourth row and requiring its determinant nonzero: by §2 the line vector's tangential projection at that macro is nonzero, and all child-vector variables of that unused node are independent of the three-row constraints.

If all s selected leaves use just one top macro, take their first divergence node w (their common lowest ancestor). They use r≥2 distinct children there. Put the r−1 paraboloid difference rows of those selected centers \(v_{w,c}\) in the constraint matrix on (a,C), and for the s−r selected branching differences at nodes z strictly below w, use rows
\[
   (d_z,\,2v_{w,c(z)}\cdot d_z),\qquad
   d_z=v_{z,c'}-v_{z,c''},
\]
where c(z) denotes the child of w containing z. Require rank s−1. The first rows define W in §2, for generic fixed base centers at w. Every downstream row induces an arbitrary linear functional on W by freely choosing d_z, since the gradient map W→R³ at that selected center is injective; its dual is surjective. Again all selected difference vectors at one node are independently prescribable, and different nodes independent. We may therefore choose them independent as linear functionals on W. In the case s=4 this gives a one-dimensional nonzero coefficient space. For every node z below w in a selected child tree **that is not among the selected branching nodes**, and every child-difference vector of z, require its dot product with the corresponding gradient of this coefficient line to be nonzero. This is again a nontrivial polynomial determinant condition: the gradient is nonzero by §2 and those unused variables were not involved in the constraints. Only nodes below w in the selected branches are needed, not ties at w itself.

All these finitely many conditions are algebraic with fixed real macro/frame coefficients; rank conditions can be encoded as a nonzero sum of squares of appropriate minors. Each is nontrivial by the constructions just given, separately for each literal selected set and test condition. The union of their zero sets is a proper closed algebraic subset of the full finite increment parameter space. There is therefore an open dense set of simultaneous choices, including rational choices by density. These are the generic choices throughout the theorem. The argument for s=5 is used to prove actual affine general position; the argument for s=4 guarantees the unique limiting coefficient line and all subsequent unused-branch strict decisions. We do not assume that arbitrary non-generic fixed increments satisfy these conditions.

## 4. Actual general position for small parameter

If s=5 labels use r≥2 top macros, perform the homogeneous row operations of §2. Divide each resulting intra-macro branching difference row by its own positive \(\epsilon^{a_u}\). The r reference rows tend to the macro homogeneous rows \((1,p_i)\), and the other s−r rows tend to \((0,2T_i d_u)\). By §3 these five rows have full rank, because their four difference constraints are independent, so the actual determinant is eventually nonzero.

If all five labels use the same top macro, first use their ordinary chart coordinates X. The positive homogeneous stereo formula sends \((1,X,\|X\|^2)\) by an invertible linear map and positive row normalization to \((1,P)\), so it preserves ranks and strict supporting-face inventories. Take their first divergence w, subtract the common ancestral raw prefix from all points of w's subtree and divide raw coordinates by the positive \(\epsilon^{a_w}\). Both operations are invertible affine maps on raw coordinates and induce invertible affine maps of their paraboloid lifts. The rescaled raw positions y of selected labels now tend to distinct base centers \(v_{w,c}\) at their r≥2 used children. Perform the representative row operations on the lifted rows (1,y,||y||²), one reference per selected child. At a deeper selected branching node z, divide its representative difference row by \(\epsilon^{a_z-a_w}\). Its limit is \((0,d_z,2v_{w,c(z)}\cdot d_z)\). The r reference rows and s−r difference rows now have full rank by the pure-macro rank condition of §3. Thus the original homogeneous five-row determinant is eventually nonzero as well.

There are finitely many five-label tests. All actual labels are distinct for sufficiently small ε (for same macro use their first-difference limit; across macros distinct limiting p_i). Hence for N≥5 affine general position holds simultaneously at sufficiently small ε. The unit sphere is strictly convex, so every distinct label is a true vertex; the convex hull is full-dimensional and simplicial.

## 5. The limit support of every tetrahedral facet

In the following arguments, if any claimed finite-label coverage property were to fail at arbitrarily small ε, choose a sequence ε→0, pass to a subsequence with the same four literal labels, and pass to a convergent subsequence of normalized support coefficients. This finite-pattern procedure gives uniform sufficiently small ε for all actual facets in a fixed finite hierarchy. All sign comparisons below orient the support so its contacted labels maximize its score.

**Case A: at least two distinct top macros.** Let n_ε be an actual outward unit normal and write n for a subsequential limit. Support equalities of the four contacted labels imply n annihilates the r−1 macro differences. Subtract two contacted labels at every selected representative branching pair and divide by their appropriate \(\epsilon^{a_u}\). The leading difference formula of §2 shows n also annihilates the 4−r projected branching differences. By §3 their three rows are independent, so n is a nonzero vector in the unique prescribed normal line. Moreover \(g_i=T_i^T n\) is nonzero for each contacted macro by §2, and its dot products with all child differences at unused branching nodes of that macro are nonzero by §3.

**Case B: all four labels in one top macro.** Take their first divergence node w, with r≥2 selected children there. Use the exact raw prefix subtraction, scaling and paraboloid-lift coordinate transformations of §4. The actual support within this w-subtree is represented by a quadratic score
\[
       q_\epsilon(y)=b_\epsilon+a_\epsilon\cdot y+C_\epsilon\|y\|^2 .
\]
This follows from the homogeneous stereo transformation, and subsequent translation and scaling. The score is maximized with equality at the four contacts (subtract its common maximum, if desired). Its nonconstant coefficient vector (a_ε,C_ε) is nonzero, since a constant score cannot strictly expose four labels in a full-dimensional substock with other labels. In the special case this whole subtree has exactly four labels, the original actual ambient support still gives a nonzero nonconstant score: an identically constant score after homogeneous support transformation and the contact equation would be identically zero, implying the original affine functional was zero. Normalize the nonconstant vector to norm one without changing its orientation. The additive constant is immaterial; if contact scores are normalized to zero it remains bounded by any bounded rescaled contact position.

Let (a,C) be its nonzero subsequential limit. The branch-center score equalities give membership in W of §2. Subtract the contacted representative pairs at each deeper selected branching node z, divide by \(\epsilon^{a_z-a_w}\), and use the exact quadratic difference to get \(g_{c(z)}\cdot d_z=0\) with \(g_c=a+2Cv_{w,c}\). Thus the three prescribed rows of §3 annihilate (a,C) and have rank three. In each selected child of w, g_c is nonzero by §2 and has nonzero dot product with every unused child-difference vector below w, by §3.

In particular in either case every selected branching node strictly below the initial macro groups has a well-defined common leading ordinary gradient g in its macro group (case A: g_i, case B: g_c). This gradient is the same at all deeper nodes in that group. No conclusion of this type is needed at the exceptional first divergence w of case B, where the quadratic term is genuinely relevant.

## 6. A fixed small graph of possible leaf pairs at every internal node

At any internal node u, independently of ε, form the actual ordinary hull graph of its child increments V_u, which is planar and has at most 3b_u edges. For any such graph edge {c,d}, set \(D=v_{u,c}-v_{u,d}\ne0\). Consider the circle of unit ordinary gradient directions \(g\) orthogonal to D, i.e. the unit circle of the two-dimensional linear plane D^⊥ in R³.

For every internal descendant node z strictly below u, each edge of its corresponding ordinary hull graph gives a line of zero dot product for the direction g. By the cross-node nonparallel condition of §3, this zero set meets the circle in exactly two antipodal points or not at all (with the nonparallel condition it meets in two points). These finitely many directions partition the circle into open arcs, or one undivided circle if there are none. Along any such arc the child vector maximizing the dot product at every descendant node is unique and constant: a nonunique maximum lies on an exposed face having a hull edge with equal endpoint scores; and a change of maximizer by continuity requires such an equality somewhere. This remains true for the small-dimensional simplex hulls with up to four children. Nonvertex increment labels, if any, cannot uniquely maximize.

For each arc, begin in child c and repeatedly choose the unique maximizing vector downstream, until a final leaf is reached; do the same from child d. Put the resulting literal pair of final leaves into G_u. Do this for every edge of the child hull at u. In binary trees the sole child difference and the sole hull edge suffice.

Count the possible pairs. The strict descendants' hull edges number at most \(3\sum_{z\text{ below }u}b_z\le6N_u\), because a no-unary tree with N_u leaves has at most 2N_u−2 edges. Thus at most 12 N_u cut directions occur and at most that many arcs (the no-cut case has one). Since there are at most 3b_u choices of child hull edge at u,
\[
          |G_u|\le 36 b_u N_u .
\]
For binary all strict descendant internal nodes number at most N_u−2 and each has precisely one hull edge. This gives \(|G_u|\le\max(1,2(N_u-2))\le2N_u\). Importantly this graph is defined once for node u from its fixed raw increment data, and does **not** depend on how far above u the tetrahedron first diverges, the other contacted top macros, or on the particular limiting gradient arising in a facet.

Now consider any actual tetrahedral facet not falling in a four-distinct first-level case. Take a terminal selected branching node u (one having at least two selected child subtrees but no further selected branching node below it); choose any two of its selected child branches. If the facet meets distinct top macros and has repeated macro labels, such a u exists in a repeated macro. If the facet lies in one macro with fewer than four different first-divergence children at w, some child of w contains at least two selected labels and such a terminal node u exists strictly below w. In either situation §5 gives a common nonzero g on all vertices below u. The chosen selected child increments at u are tied maximizers of g over V_u: compare any selected leaf with a leaf in any other branch of u and divide by the first-difference scale. Ordinary general position implies every pair of distinct tied maximizing increments belongs to a proper exposed simplex face of the ordinary hull (or to the simplex graph for b_u≤4), hence defines a true child-hull edge. Thus g is in its orthogonal circle.

At all nodes on the selected paths below u, there is exactly one selected leaf in that branch and no selected branching node. Its branch choice must maximize g strictly against other child vectors by the same limiting score comparison and the generic unused-difference condition of §3. In fact g avoids all descendant hull-edge tie angles below u, by the finite genericity exclusions, and so is in an open arc of the pair graph construction. Its selected leaf in each of the two chosen branches is precisely the unique leaf produced by that arc's sign decisions. Their actual pair belongs to G_u. This proves that the union of these graphs covers every repeated-group facet described above, using the finite-pattern contradiction procedure of §5. It does not rely on any assumption that the true final tangent coordinate hull itself is fixed or has no degenerating margins.

## 7. The distinct-four cases and complete graph count

There remain two types. A facet with four distinct top macros has a limiting true macro support through four affinely independent macro points. A facet wholly under one macro whose first divergence w has four distinct selected children has a limiting true support of the lifted base points \(\widehat v_{w,c}\) at w, after the exact homogeneous transformations and the scaling of §4. In either case, if the total number b of available groups is ≥5, the relevant base stock is full-dimensional and simplicial by the fixed genericity. Each four-group pattern giving a limit support is an actual base tetrahedral facet with a unique outward normal. If b=4 the base is one affine three-flat and the two outward orientation possibilities are both allowed.

For one fixed pattern and orientation there is at most one actual tetrahedral lift at sufficiently small parameter. Orthogonally project the actual (transformed if necessary) labels onto the affine three-flat of the fixed base tetrahedron. Over its barycenter, every possible four-point lift's projected simplex contains that point in its interior for sufficiently small parameter, by affine independence and continuity. All actual supporting facet normals for this pattern/orientation have eventually positive dot product with the fixed orientation; this follows from the unit normal limit. Each actual relative-interior point of such a facet over the old barycenter must then equal the unique upper boundary point of the actual relevant convex hull on that projection fiber. Distinct facets have disjoint relative interiors. Thus two different lifts are impossible. Here in the pure-macro case take the entire w-subtree's actual transformed hull; a true global facet contained in this subtree is also a true support tetrahedron of it, with all outsiders strict. All rank-preserving transformations were already justified. If that subtree has exactly four labels the at-most-one claim is automatic. Consequently at most \(b(b-3)/2\) such actual facets occur for b≥5, at most two for b=4, and none for b<4. In all cases the number is at most b²/2.

Add one literal pair from each of these actual facets, as needed at the initial top macros and at every possible first divergence w. Together with the union of G_u, this covers **all true facets**. Sum its edge sizes using the no-unary forest inequalities \(\sum_u N_u\le HN\) and \(\sum_u b_u\le2N\):
\[
  |E(G)|\le36\sum_u b_u N_u+\frac12\sum_u b_u^2+\frac12b_0^2
              \le (36BH+B)N+\frac12b_0^2.
\]
For binary only the top macro four-distinct case is possible, not a four-distinct first-divergence group inside any tree. The binary pair graph bound gives \(|E(G)|\le2HN+b_0^2/2\). Finally for any graph its independent number is at least \(N^2/(N+2|E|)\), by selecting vertices first among their neighbors in a uniformly random order and using Cauchy--Schwarz. Since every graph-independent set is facet-independent, this proves both stated bounds.

## 8. Scope and replay

The proof permits the outer finite stock to have many macros, but the advertised Ω(N/log N) applies only when its \(b_0^2/N\) term and the branching/depth terms allow that order. All genericity requirements and scales are for a **fixed finite tree**; for a growing sequence, one may separately choose generic data and then sufficiently small ε for each size. The thresholds need not be uniform. The nonzero-gradient argument in pure macro subtrees is crucial and is not replaced by a claim that tangent projection of every spherical support is nonzero at the single top macro (which is false). The theorem excludes this particular independent generic increment mechanism as a polynomial-improvement method, not correlated degenerations with unused ties, ordinal stocks with vector directions themselves depending on ε, general nonhierarchical stocks, or the monograph's full open problem.

The companion exact control checks true rational unit-sphere hierarchical stocks, the full four-/five-label generic constraint inventories in the tested banks, all physical support facet signs, and the fixed coin-circle pair graphs by exact integer angular sorting of each finite critical-direction arrangement. Six physical root banks (71 final labels total) exercise binary, ternary and five-branch first divergences, a nonuniform tree, one through five outer macro groups, both dense successive exponents and doubled successive exponents. They check 3,941 four-label and 7,916 five-label complete generic rank inventories, 32,588 nonzero unused-direction tests, 7,916 actual five-row general-position determinants, and 39,580 exact outsider support signs. All 223 actual tetrahedral facets are covered: 131 pure macro, 92 cross macro, 211 repeat-type and 12 distinct-four, including two opposite-side lifts of a single four-macro pattern. The 353 exact direction arcs give the fixed pair inventories; 154 explicit terminal-path sign checks verify the selected physical leaves, rather than only finding some coincidental graph edge. A fresh complete physical facet enumeration independently rechecks the final graph cover with another 39,580 exact outsider support signs. Actual rational ε=2^{-30} or 2^{-50} is only accepted after those physical checks. No finite control replaces the analytic genericity proof.
