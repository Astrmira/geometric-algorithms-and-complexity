# C6 two-dimensional first-order cluster obstruction: at most two tangent macro supports and a sparse rich-pair graph

This is a geometric restriction on using two-dimensional first-order local direction banks (rather than collinear banks) to encode reciprocal rich 2+2 or 3+1 contacts. The obstruction holds for actual spheroidal supporting facets including lower empty spheres, upper containing spheres, and supporting planes in a stereographic chart. It is not a universal bound for all four-dimensional inscribed polytopes. In particular degenerate many-macro common supports and four-singleton macro facets remain separate.

## 1. Necessity of a tangent macro support for a nonboundary local pair

Fix distinct macro sites \(p_1,\ldots,p_m\in\mathbb R^3\). The finite local cluster of macro i has actual sites
\[
x_{ia}(\epsilon)=p_i+\epsilon y_{ia}+o(\epsilon),
\qquad \epsilon\downarrow0 ,
\]
where its distinct first-order directions \(y_{ia}\) span a two-dimensional affine plane parallel to a linear plane \(T_i\). Suppose no three direction labels in any cluster are collinear in that plane. A local pair is a boundary pair if its direction segment is an edge of the convex hull of that direction bank; all other pairs are nonboundary. A point in the interior of a bank is incident to no boundary pair.

In the stereographic chart an actual support of the inscribed four-polytope is equivalent to a signed affine power
\[
\Phi_\epsilon(x)=a_\epsilon\|x\|^2+b_\epsilon\cdot x+c_\epsilon
\]
nonnegative on all actual sites and zero exactly on the supported face. For each finite prescribed face that occurs along any sequence \(\epsilon\to0\), normalize the coefficient vector to Euclidean norm one and pass to a convergent subsequence with nonzero limiting power \(\Phi\). It is nonnegative on the macro sites and vanishes at every contacted macro. If there are at least two distinct contacted macros, a positive/negative leading coefficient gives a finite nonzero-radius empty/containing sphere, respectively; zero leading coefficient gives an affine plane with nonzero linear part (a nonzero constant cannot vanish on the contacted macros). The gradient at each contacted macro is nonzero: for a sphere a zero gradient would give its center itself on the zero sphere and radius zero, impossible with a second distinct macro contact.

If the face contains local labels a,b of cluster i, subtract its two zero equations and divide by \(\epsilon\), then pass to the limit. For any other c of that cluster, subtract one contact equation from its nonnegative support inequality and divide by \(\epsilon\). This yields
\[
\nabla\Phi(p_i)\cdot(y_{ib}-y_{ia})=0,\qquad
\nabla\Phi(p_i)\cdot(y_{ic}-y_{ia})\ge0 .
\]
No rates of convergence of the support coefficients are required. If the tangential projection of that nonzero gradient to \(T_i\) is nonzero, these inequalities give a genuine supporting line of the planar direction hull containing both a,b. General position then makes that pair a boundary edge: no third label lies on the line. Therefore **every nonboundary contact pair (or any three or more contacts at one cluster) forces the limiting macro sphere/plane to be tangent to the prescribed plane \(p_i+T_i\)**. For leading coefficient nonzero its center is on the actual normal line of that plane; for an affine limit its plane is exactly \(p_i+T_i\).

## 2. At most two tangent supports per macro (including both signs at infinity)

Fix one macro p and a nonzero normal vector n to its assigned tangent plane. For \(q=p_j\ne p\) put \(d_j=q-p\), \(h_j=n\cdot d_j\), \(w_j=\|d_j\|^2>0\). Consider a finite tangent sphere centered at \(p+t n\) with t>0, of radius \(t\|n\|\). Its outward power at q is precisely
\[
w_j-2t h_j.
\]

* An empty tangent sphere on this side must have \(t\le w_j/(2h_j)\) for every h_j>0. If there is a positive h_j, the only value of t which also contacts at least one other macro is the **first contact**
\[
t_{\rm min}=\min_{h_j>0} w_j/(2h_j).
\]
Its other contact set consists exactly of the minimizers. If no h_j is positive, no finite empty tangent sphere on this side can contact another macro.
* A containing tangent sphere on this side requires all h_j>0 (otherwise w_j−2t h_j>0). In this case its only possible value contacting some other macro is \(t_{\rm max}=\max_j w_j/(2h_j)\); its contact set consists of the maximizers. This includes the possibility that all ratios equal and the empty and containing sphere is geometrically the same surface.
* The affine plane tangent support with empty positive side is \(-n\cdot(x-p)\ge0\), so requires \(h_j\le0\) for all j. It contacts another macro exactly when some h_j=0.

Apply this on both sides of the normal line, by replacing n with −n. Across both sides, and across both sphere orientations and the plane case, at most two such supports contacting any other macro exist. Indeed:
1. If both positive and negative h occur, there is exactly one first-contact empty sphere per side; no containing sphere or supporting plane.
2. If all h are nonzero and have one sign, there is one first-contact empty sphere and one last-contact containing sphere on the side of that sign, possibly the same surface; no qualifying support on the opposite side.
3. If positive and zero h occur but no negative h, there is one empty sphere toward positive h and one supporting plane on the other side. Containing spheres are impossible. The opposite case is symmetric.
4. If all h=0, there is no finite tangent sphere contacting another macro; the common tangent supporting plane can have both orientations but is geometrically a single surface.

The nested-ball explanation behind the first-contact formula is worth emphasizing: two spheres tangent at the same point with centers on the same normal ray are nested. The smaller sphere's distinct boundary contact would be strictly inside the larger sphere, forbidding larger emptiness. The containing case is the reverse. The exact inequalities above also take care of all signs, ties and the limiting plane, without any genericity assumption on the macro positions.

A tangent support is called strict two-contact if its macro boundary contains exactly p and one other macro. In this case assign a directed edge from p to that other macro. The directed graph over all such supports has outdegree at most two at every macro. This does not depend on how many different local faces might converge to that same macro support.

## 3. Consequences for actual cross-cluster facet independence

Consider only intermacro facets which contain at least two contacts in some cluster having a nonboundary direction pair, and have a strict two-macro limiting support. By §1 the source macro's directed edge to the other macro exists. If two clusters each contain a nonboundary pair (the rich 2+2 case), both directed edges exist. Thus reciprocal rich 2+2 interactions are supported on a graph with maximum degree two, whereas all directed rich interactions use the underlying graph of a directed graph of outdegree two. Every induced subgraph of that underlying graph has at most \(2|U|\) edges, hence is 4-degenerate and admits a proper five-coloring. The reciprocal graph is itself 2-degenerate and 3-colorable.

Here is a useful weighted formulation. Assume every intermacro forbidden facet uses exactly two macro clusters and its limiting sphere/plane support is strict against all other macro points. One may instead state the same conclusion for the designated family of such limiting facets. Each intra-cluster local forbidden family is arbitrary; take an independent set of size \(\alpha_i\) for that local family. The direction boundary-edge graph is a cycle on the convex hull boundary labels plus isolated labels. Proper three-color it and keep the largest color within the chosen local independent set, retaining at least \(\alpha_i/3\). Every pair of selected labels in that cluster is now nonboundary. Color the macro underlying tangent graph with five colors, and keep the heaviest color, weighting macro i by its remaining chosen labels. Then the resulting selection contains at least
\[
\frac1{15}\sum_i\alpha_i
\]
labels and no designated facet. Every cross facet with four or more vertices distributed across just two nonempty clusters has a pair in some cluster, and if the facet were completely selected that pair would force the directed tangent edge to its other selected macro, contradicting their being in the same independent macro color class. Every local forbidden set remains avoided. If all cross facets are 2+2 (or, more generally, use at least two contacts in each of their two clusters), both sides require tangent edges so the three-color macro graph gives the stronger \(\frac19\sum_i\alpha_i\) bound.

This is a uniform finite-architecture statement: the possible limit supports determine the finite macro graph. In a family of actual configurations approaching those fixed macro/first-order data, any cross facet pattern recurring for arbitrarily small scales has a convergent power subsequence as in §1. Under the stated strict-pair limiting assumption, every recurring cross-facet conflict after local pair filtering is captured by the graph. Finitely many labeled patterns ensures the same bound for all sufficiently small positive scales (or exactly for the specified recurring inventory). It is not assumed that one fixed normed power works for every scale.

For example, when all internal forbidden sets have a boundary direction pair, each \(\alpha_i\) can be replaced by the whole local stock before that filtering, giving a linear-size omitted set, despite arbitrarily complicated higher-order local site offsets. Even without such internal structure, the cross-cluster part alone can reduce the achievable independent sum of local solutions by only a constant factor in this architecture. This contrasts with the hoped-for densely independently programmable rank-two reciprocal-pair bank. If a facet uses four different macros with one singleton from each, no tangent condition follows; such facets must be separately avoided, e.g. at the macro level. Arbitrary nonstrict multi-macro limiting supports likewise require a different argument.

## 4. What remains possible at a weak macro support

The two-support theorem is equally valid when a single tangent support has many macro contacts. If every qualifying macro boundary has at most h labels (e.g. a fixed general-position macro stock gives at most four cospherical or three coplanar sites), directed rich interactions through that support can be charged to at most \(2(h-1)\) neighbors per source. The underlying graph is then \(4(h-1)\)-degenerate and has a \(4h-3\) coloring. All intermacro facets containing a selected local nonboundary pair (not just two-cluster patterns) are excluded by keeping one such independent macro color class, provided every possible limiting macro support respects the contact cap. Four-singleton facets with no local pair are still outside this conclusion.

For reciprocal rich pairs there is an especially sharp description without a contact cap. Identify distinct geometric tangent-support surfaces (ignore whether a surface is oriented empty or containing if the same sphere/plane). To each surface assign the class of macro points on it whose prescribed tangent plane is exactly its tangent plane there. Each macro belongs to at most two qualifying surface classes, by §2. Two distinct surface classes intersect in at most one macro. To see this for spheres, common tangency at a point puts both centers and that point on one normal line. If they were tangent at two different shared points, both spheres would have the same two intersection points on the line of centers and thus the same center and radius, impossible. Two distinct planes cannot share a point and its same prescribed tangent plane; a plane tangent to a sphere meets it at just the one point. Consequently the reciprocal rich-interaction graph is a subgraph of the union of cliques on these classes. Equivalently the incidence system is that of a simple graph on the class names, with a macro incident to two classes corresponding to an edge, and private/isolated macro labels allowed. In particular large reciprocal degree can occur only through a genuinely large class of macros on **one common tangent sphere or plane**. It cannot arise by combining many separate unrelated pair spheres at one macro.

This identifies the remaining route to dense rank-two rich interactions: exploit a highly degenerate common support with many macros tangent to it, or a different higher-order/scaled limiting framework. A strict pair-only support architecture cannot supply dense pair products.

## 5. Literal exact physical witnesses and controls

The replay checks three small rational macro patterns and actual three-dimensional clusters at \(\epsilon=2^{-3},2^{-6},2^{-12}\). Each direction bank is planar, with no three collinear. Nonboundary contact directions are verified by strict points on both sides of their lines in *both* clusters. Actual supporting tetrahedra are checked directly by integer affine cofactors in lifted coordinates \((1,x,y,z,\|x\|^2)\), with the sign of the last coefficient explicitly required to be positive/negative/zero for empty/containing/plane. The inverse stereographic transformation preserves their strict true facets and their affine independence.

* Three coaxial macros at z=0,2,−2, with horizontal tangent planes, and small two-label interior direction pairs in each bank give actual empty sphere 2+2 facets from the central macro to both others, saturating two outgoing strict tangent neighbors.
* Three coaxial macros at z=0,2,4, with two interior direction pairs of the source at second-order normal offsets +\(\epsilon^2\) and −\(\epsilon^2\), give one actual strict empty 2+2 facet toward z=2 and one actual strict containing 2+2 facet toward z=4. The sign of the second-order source offset ensures respectively minimum/maximum sphere power at its designated nonboundary pair. This saturates the two-support bound on the same normal side when both orientations of inscribed facets are retained.
* Macros at (0,0,0),(2,0,0),(0,0,2), with local interior pairs exactly on z=0 and other local directions nudged to positive z at second order, give an actual affine plane support of four lifted independent contacts, including a nonboundary pair in each of the first two clusters. This tests the infinite-radius case directly; the four 3D contacts are not cocircular in their plane.

Across nine actual rational physical stocks there are 168 site labels, 15 strict actual cross facets (9 empty, 3 containing, 3 affine plane), 30 nonboundary contact pairs and 282 literal integer support comparisons. All are independently checked. A further exact macro support enumeration includes random rational macros and arbitrary nonzero rational normals, tied multiple sphere contacts, and common plane contacts: 678 source macros, 28,528 macro power signs, 1,346 strict pair candidates and 10 qualifying multicontact candidates. These computations corroborate the analytic uniqueness and real physical possibilities; the theorems do not rely on finite experiments.

**Scope:** all geometry here is at the fixed macro and planar first-order direction scale. The lower independence bounds use the specified strict-pair or bounded-contact family and must not be extrapolated to arbitrary unrelated facets, coalescing scale hierarchies with no such fixed limit, or all inscribed four-polytopes. The common-sphere/plane weak branch remains genuinely open.
