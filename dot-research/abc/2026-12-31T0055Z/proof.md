# Voronoi solid-angle conservation forces a linear overhead in free unguarded replication of the singleton high-net stocks

The preceding weighted-singleton theorem gives actual arbitrarily large distinct free stocks with a \(2/1\) non-nested optimum pair and exact nesting price \(3/2\) at its two linear-fraction thresholds. It also shows that merely separating two copies does not give the additive upper bound at the high threshold. Here is a stronger three-dimensional **quantitative obstruction valid for arbitrary noncoplanar outer placements and arbitrary rotations**. It uses the equal solid-angle Jacobians on two sides of each shared Voronoi facet. The result rules out additive unguarded copying not just by one exceptional mixed ball, but by a required linear number of extra marks as the copy count grows.

It is a statement about replication of a concrete certified source family, not about general free three-dimensional threshold profiles or a lower bound on their nested stretch after replication.

## 1. Setup and theorem

For either of the two recent weighted-singleton 24-site sources, each expanded copy has thirteen heavy original centers, each replaced by \(t\) distinct sufficiently small clones, and eleven singleton points. Here \(t\ge25\). Its high threshold is respectively \(s=11t+6\) or \(s=11t+10\), and its high optimum is one, attained uniquely at the specified singleton \(q\). These exact physical upper/lower statements were proved independently in the preceding source package. In particular for **any** direction \(n\in S^2\), the count of heavy original source centers strictly on the positive side of \(q\) satisfies
\[
        h(n)=\#\{p\text{ heavy original}: n\cdot(p-q)>0\}\le11.    \tag{1}
\]
Indeed if twelve heavy centers were strictly there, a plane moved slightly to miss \(q\), approximated by an actual finite ball, would hit at least \(12t>s\) in the true clone stock. Equivalently its old weighted mask alone contradicts the certified singleton net. Every displacement in (1) is nonzero, and its positive directions form one hemisphere. Thus irrespective of the source orientation,
\[
                              \int_{S^2}h(n)\,d\omega=26\pi.       \tag{2}
\]

Place \(B\) copies at any fixed distinct outer positions \(q_i\in\mathbb R^3\), aligning their specified high singleton marks with these positions. Allow arbitrary rotations and positive similarity factors of the copies. Take all copy diameters sufficiently small compared with the minimum outer separation, and retain sufficiently small source-relative clone displacements. Assume the original strict local witness families are independent between copies, as in the usual separated-copy lower-bound transfer; for any fixed outer placement this is achieved by taking the copies sufficiently small. No global guard labels are introduced. The selected set in the following theorem may consist of *any* labels of the union.

**Theorem.** For every fixed \(B\ge2\) and \(t\ge25\), and sufficiently small copy and clone scales as above, any actual global \(s\)-net on the union has cardinality \(T\) satisfying
\[
                        \boxed{\displaystyle
                        24T\ge26B-11,\qquad
                        T\ge \left\lceil\frac{26B-11}{24}\right\rceil .}
                                                                    \tag{3}
\]
In particular for all \(B\ge6\) an additive size-\(B\) high optimum is impossible **even when the outer positions are fully free in three dimensions**, and the required extra price is at least \(B/12-O(1)\).

The claim is uniform over which actual labels are selected and over all local rotations, for any fixed distinct outer positions and sufficiently small relative scales. It does not require ordinary or lifted general position of the *outer* positions. Smallness may be chosen depending on \(B\), the fixed source, and outer minimum separation; no claim of a fixed precision budget is made.

## 2. Solid-angle conservation for a finite Voronoi diagram

Let \(Q\) be any finite set of \(T\) distinct points in \(\mathbb R^3\) (later the selected labels). Denote its ordinary closed Voronoi polyhedra by \(V_i\), one for each site \(q_i'\). Every \(q_i'\) is interior to its own cell. A ray from \(q_i'\) in unit direction \(n\) leaves that cell at finite distance exactly if some other site has \(n\cdot(q_j'-q_i')>0\), since its cell inequalities on the ray are
\[
            2r\,n\cdot(q_j'-q_i')\le\|q_j'-q_i'\|^2 .
\]
The recession directions of \(V_i\) thus form the normal cone of the convex hull at \(q_i'\), intersected with the unit sphere. For almost every unit direction \(n\), the maximizer of \(n\cdot q_j'\) over all selected sites is unique (ties lie in finitely many great circles). Hence the recession directions of the \(T\) cells partition \(S^2\) up to measure zero, with total solid angle \(4\pi\).

Almost every finite ray of a cell meets the relative interior of a two-dimensional Voronoi facet (the radial projections of edges and vertices have measure zero). For each shared facet of cells \(i,j\), denote \(d=\|q_i'-q_j'\|\) and \(r(c)=\|c-q_i'\|=\|c-q_j'\|\) at its point \(c\). The oriented perpendicular bisector plane has distance \(d/2\) from either site. Its infinitesimal solid angle, viewed from either site, is exactly the same nonnegative measure
\[
                             d\mu(c)=\frac{d/2}{r(c)^3}\,dA(c).   \tag{4}
\]
For completeness the usual radial-map Jacobian of a plane patch viewed from a point \(q\) is \(|(c-q)\cdot\nu|/\|c-q\|^3\) times planar area, where \(\nu\) is the unit plane normal. Both the normal distance and the viewing distance agree here, proving (4) pointwise. The statement is also valid for unbounded facets by exhaustion; their projected solid angles are finite. A facet relative interior has exactly two nearest sites: bisector planes for two different competitors of a fixed site cannot coincide unless those competitors are the same point (compare the parallel direction and midpoint offset).

The finite-direction solid angles summed over all cells are \(4\pi T-4\pi\). Each shared facet contributes its same \(\mu\) once from each site. Consequently
\[
                    \boxed{\displaystyle
                             \sum_{\text{shared facets }F}\mu(F)
                                               =2\pi(T-1).}       \tag{5}
\]
This is a conservation identity on the **actual** three-dimensional Voronoi diagram of the selected marks. The loss of one sphere of solid angle accounts for its unbounded directions, independently of the arrangement or degeneracies of the selected sites.

## 3. A mixed empty ball converts positive local directions into actual whole-cloud hits

Let \(A\) be any global \(s\)-net on the separated union, of cardinality \(T\). The isolated strict local source witnesses require at least one selected label in each copy. Call a copy *unedited* if it has exactly one selected label. Its label must be the specified unique high singleton \(q_i\): mapping that single label to the old weighted trace family forces the unique high optimum, which is a singleton, as proved in the preceding package. Let \(u\) be the number of these unedited copies. Every other copy has at least two selected labels, so
\[
                                  u\ge2B-T.                       \tag{6}
\]

Apply §2 to the **entire set of \(T\) actual selected labels**, including every extra mark in every edited copy. At a shared Voronoi facet point \(c\) the open ball centered at \(c\), radius equal to its distance \(r(c)>0\) to its two incident selected sites, misses *all* selected labels: its boundary contains those two, and every other selected site is farther away in facet relative interior. This is a genuine mixed ball, not a claim based only on outer center Voronoi geometry.

Suppose its incident site is the singleton of an unedited copy \(i\); its local direction is \(n_i=(c-q_i)/r(c)\). The other incident selected site is necessarily in a different copy, by unedited uniqueness. For sufficiently small diameters relative to the minimum outer separation \(d_0\), the distance from \(q_i\) to that site is at least \(d_0/2\), and hence \(r(c)\ge d_0/4\). This lower bound is uniform over all such facet points, even if the facet is unbounded.

Write the local similarity factor as \(\sigma_i\), rotation as \(U_i\), and a heavy source displacement from its high singleton as \(d_\ell\ne0\). Its actual clone labels have displacements of the form
\[
                         \sigma_i U_i(d_\ell+e),
                     \qquad \|e\|\le\zeta ,
\]
where \(\zeta\) is the source-relative cloud radius. A direct expansion of the physical squared power at the clone gives
\[
 r(c)^2-\|q_i+\sigma_i U_i(d_\ell+e)-c\|^2
       =2r(c)\sigma_i\, n_i\cdot U_i(d_\ell+e)
                         -\sigma_i^2\|d_\ell+e\|^2 .              \tag{7}
\]
All the finite source \(d_\ell\) have bounded norm and are bounded away from zero. With sufficiently small \(\eta>0\) bounding a fixed multiple of \(\zeta+\max_i\sigma_i/d_0\), every heavy displacement satisfying
\[
                               n_i\cdot U_i d_\ell>\eta
\]
gives strictly positive (7) for **all \(t\) clones of that source**, uniformly over the face point and rotations. Put
\[
                      h_i^\eta(n)
                          =\#\{\ell:n\cdot U_i d_\ell>\eta\}.
\]
By (1), \(h_i^\eta(n)\le11\). The area of the spherical cap \(n\cdot U_i d_\ell>\eta\), for \(0<\eta<\|d_\ell\|\), is exactly \(2\pi(1-\eta/\|d_\ell\|)\). Therefore (2) gives the uniform whole-sphere integral
\[
                         \int_{S^2}h_i^\eta\,d\omega
                                      \ge 26\pi-C\eta .           \tag{8}
\]

At any face with two unedited incident singleton sites, if \(h_i^\eta(n_i)+h_j^\eta(n_j)\ge12\), then the actual empty mixed ball just described hits at least \(12t>s\) original labels in these two copies, by (7). This contradicts that the selected labels form an \(s\)-net. Hence this pair sum is at most eleven everywhere in the corresponding face interior. On a face with only one unedited incident site, its single contribution is at most eleven by (1); on faces with two edited sites the contribution to our count is zero. If desired shrink any such contradicting open ball radius by an arbitrarily small positive number, retaining all the strictly hit labels while making both incident marked equalities strictly exterior.

## 4. Integrate and obtain the integer quantitative bound

Integrate (8) over finite directions in the Voronoi cell of every unedited site. The sum of all discarded recession-cone solid angles, even including the edited sites, is \(4\pi\); the integrand is at most eleven. Consequently the total contribution from finite rays of the unedited cells is at least
\[
                              26\pi u-C\eta u-44\pi .             \tag{9}
\]
On the other hand each shared facet contributes its single \(\mu\)-integral from (4), with the sum of the incident unedited contributions as integrand. By §3 this sum is bounded above by eleven for every face. Using the actual-diagram identity (5) gives the upper bound
\[
                              22\pi(T-1).                         \tag{10}
\]
Comparing (9)-(10) and absorbing the fixed factor \(2\pi\),
\[
                               13u\le11T+11+C'\eta u.
\]
The scales of all copies and clouds may be chosen sufficiently small that \(C'\eta B<1\). Since \(u\le B\) and \(13u,11T+11\) are integers, the resulting inequality implies the exact integer bound
\[
                                  13u\le11T+11.
\]
Use (6) to get \(13(2B-T)\le11T+11\), which is precisely (3).

Notice the important strength of this proof: the Voronoi diagram is constructed anew on **whatever additional selected labels the net chose**, not just on the original singleton marks. Hence the argument forces a linear extra-cardinality overhead, rather than only disproving that a single globally additive representative set happens to work. No assumption on edited copies' internal net geometry is used; their marks can be anywhere among the original labels.

More generally the same proof works for any source with \(H\) equally heavy original clouds of weight \(t\), a unique high singleton optimum at threshold \(at+b\) with \(0<b<t\), and each other local label of arbitrary bounded singleton cost. The high singleton implies \(h(n)\le a\) for the strictly positive heavy-center count. Replacing 13 and 11 throughout gives
\[
                 H u\le aT+a,\qquad (H+a)T\ge2HB-a
\]
for sufficiently small relative copies. This bound improves the additive value \(B\) whenever \(H>a\) and \(B\) is sufficiently large. The concrete family here has \(H=13,a=11\).

## 5. Independent actual mixed-ball controls and conservation checks

The replay uses the actual preceding seed-9 weighted-singleton source, \(t=25\), with rational source coordinates, rational signed-permutation orientations, and very small clone and similarity scales. It constructs three noncoplanar outer configurations with \((B,T)=(6,6),(10,10),(18,19)\); in the last case copy zero has an extra selected singleton mark so the actual Voronoi diagram has nineteen sites and seventeen unedited one-mark copies. These cardinalities all violate (3).

On a shared facet it verifies **exactly** the equal outer distances, strict farther condition for every other selected mark, and equality of the two squared solid-angle Jacobians from (4). A true finite-radius ball centered at the facet witness is then evaluated on every actual rational clone label; its radius is shrunk slightly to make every selected mark strictly exterior while retaining all positive labels. For the three respective controls, these actual mixed balls hit 312 labels at the high threshold 281, missing all 6,10,19 selected marks. The final control's witness lies on the face between unedited copies 1 and 2 rather than the edited copy 0, exercising the extra-mark version. Their total stocks contain 2,016,3,360,6,048 distinct labels.

An independent twelve-mark rational outer bank checks the ray-conservation mechanism: 117 generic rational directions, 1,287 finite-ray boundary certifications, a unique unbounded recession-direction cell per direction, and 1,404 exact antipodal count identities \(h_i(n)+h_i(-n)=13\). These finite controls exercise the analytic geometry of the proof; they are not the source of the universal integral inequality.

Dependencies: the just established c1_c3_free_weighted_singleton_nonnesting package (complete weighted source optima, singleton upper transfer), elementary true Voronoi geometry and solid angle. The method establishes a quantitative **free unguarded replication obstruction** and does not claim that the replicated global optimum has no nested pair or that the v5 polynomial-interior full-logarithm window has been constructed.
