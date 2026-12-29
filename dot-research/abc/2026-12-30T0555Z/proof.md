# C6: full facet and edge law for generic binary tangent substitution

This extends c6-random-binary-split-angle-law from 2+2 facets alone to every facet type in a generic binary substitution of a fixed *simplicial* inscribed four-polytope. It is an exact deterministic small-perturbation classification and a matching expectation formula for independent isotropic tangent cuts.

## 1. Setup and claimed laws

Let Q be a fixed full-dimensional simplicial four-polytope with m distinct unit-sphere vertices u and \(0\in\operatorname{int}Q\). At each vertex choose a tangent vector \(v_u\in T_uS^3=u^\perp\), in the generic set specified below. Replace u by the symmetric inscribed pair
\[
u^\pm(\epsilon)=\frac{u\pm\epsilon v_u}{\sqrt{1+\epsilon^2\|v_u\|^2}}.
\]
The rational symmetric stereographic variant has the same law. Fix the directions and take epsilon sufficiently small.

For an old edge uv let \(C_{uv}\) be its outward normal cone and define:
- \(I_{u|uv}=1\) if the hyperplane \(v_u^\perp\) intersects the relative interior of \(C_{uv}\) nontrivially, and 0 otherwise;
- \(I_{v|uv}\) similarly;
- \(J_{uv}=1\) if \(v_u^\perp\cap v_v^\perp\) meets that relative interior nontrivially, and 0 otherwise.

Then the new polytope is simplicial with \(2m\) vertices. Its facets are exactly:
\[
\begin{array}{c|c}
\text{type}&\text{count}\\ \hline
1+1+1+1 & f_3(Q)\\
2+1+1 & \displaystyle\sum_{uv\in E(Q)}(I_{u|uv}+I_{v|uv})\\
2+2 & \displaystyle\sum_{uv\in E(Q)}J_{uv}.
\end{array}
\]
In addition, the refined hull has the m within-cluster edges, and for each old edge uv exactly \(1+I_{u|uv}+I_{v|uv}+J_{uv}\) cross-cluster edges. There are no other edges. Thus the full facet and edge counts follow solely from the old normal cones and the generic tangent directions.

For independent isotropic Gaussian directions, let D_u be the gnomonic normal cell of u defined in c6-random-binary-split-angle-law. Let \(P_{uv}^{(u)}\) be the spherical perimeter of the radial projection of its facet corresponding to edge uv onto the unit sphere in T_u. Then the stabilized random counts satisfy
\[
\begin{aligned}
 E f_{2+2}&=m,\\
 E f_{2+1+1}&=\frac1{2\pi}\sum_{uv\in E(Q)}\left(P_{uv}^{(u)}+P_{uv}^{(v)}\right),\\
 E f_3(Q_\epsilon\ \text{stabilized})&=f_3(Q)+m+
 \frac1{2\pi}\sum_{uv\in E(Q)}(P_{uv}^{(u)}+P_{uv}^{(v)}).
\end{aligned}
\]
The expectation is of the eventually stabilized combinatorics for each direction choice, not a uniform statement for one fixed epsilon. These are geometric counts, not facet-independent-number bounds.

## 2. One simultaneous generic condition

For every nonempty proper old face G let W_G be the span of differences of its vertices, and \(L_G=W_G^\perp\), dimension \(4-\dim G\). For every subset S of distinct vertices in G require that the projections of their split directions \(v_u\), \(u\in S\), onto L_G have rank \(\min(|S|,\dim L_G)\) whenever dim G>=1. At a vertex face require only the nonzero tangent direction. There are finitely many faces and subsets, and the condition holds almost surely for independent isotropic tangent choices.

To prove this, if G contains distinct u,w then \(u\cdot(w-u)=u\cdot w-1<0\); hence u does not lie in L_G. The orthogonal projection of \(T_u=u^\perp\) onto L_G is surjective: the annihilator of its image in L_G equals \(L_G\cap\operatorname{span}(u)=\{0\}\). Thus the projected Gaussian has a full-dimensional continuous density in L_G, and distinct vertices provide independent draws. All declared rank conditions follow almost surely. It is important here that the generic condition covers not only old edges but all their containing old faces, including ridges and facets.

The refined vertices are all distinct and extreme for small epsilon because they are distinct points on a strictly convex sphere. The perturbed hull also contains zero in its interior for small epsilon: its support function converges uniformly to that of the fixed Q, bounded below by a positive inradius.

## 3. Complete classification of refined facets

### Necessary limit conditions, including exclusion of nonsimplicial refinement

Take any sequence epsilon tending to zero along which a refined facet occurs with a fixed set of contacted clone labels (passing to a subsequence is allowed because finitely many labels exist). Its outward unit normals admit a convergent subsequence, with limit a nonzero supporting normal n for Q. Let G be the old face supported by n. All contacted macro vertices belong to G.

Suppose the refined facet contacts k distinct old vertex clusters, of which s are doubled (both clones occur). Thus its number of contact labels is k+s. Since each within-cluster difference is a positive scalar multiple of its split tangent direction, n is orthogonal to all s corresponding directions, in addition to belonging to L_G. Genericity implies \(s<\dim L_G=4-\dim G\) for n nonzero; for the excluded case of G a vertex, the at most two cluster labels cannot form a refined facet. Because Q is simplicial, \(\dim G\ge k-1\), so \(k+s\le4\). A facet needs at least four affinely independent contact points. It follows that every sufficiently small refined facet has exactly four contact labels, hence is a simplex.

Equality also forces \(\dim G=k-1\). Thus G is exactly the old face spanned by its contacted macro vertices; n belongs to the relative interior of its normal cone C_G. The restriction on duplicate vertices becomes \(s=4-k=\dim L_G-1\). At each singly contacted macro vertex u in G, genericity implies \(n\cdot v_u\ne0\): otherwise the s duplicate conditions plus this extra one would have full rank in L_G, killing n. Hence its chosen clone sign is necessarily the sign of n·v_u, since its projection is maximal among the two clones. This excludes limit normals on enlarged old faces and excludes zero sign ambiguity for singly represented vertices.

The argument applies to every potential contact set; there are finitely many, so any pattern ruled out by its limiting conditions is absent for all sufficiently small epsilon. In particular no hidden structural coplanarity could force an additional nonsimplicial facet in this generic, fixed-Q regime.

### Sufficiency and strict support

Conversely take an old face G with k vertices (k=2,3,4), a subset S of s=4−k of them to be doubled, and suppose a nonzero normal n in relint C_G is orthogonal to the corresponding split directions. The relevant intersection \(L_G\cap\bigcap_{u\in S}v_u^\perp\) is one-dimensional by genericity. At every other vertex u of G take the clone with sign of n·v_u, which is nonzero by the same rank argument. This defines four distinct contact labels.

Their three affine difference vectors can be chosen as k−1 between distinct macro clusters, and s within-cluster differences divided by epsilon. As epsilon tends to zero these vectors tend to k−1 independent old face differences and positive rescalings of the s selected split directions. Together they are independent: the projections of those s directions onto L_G have rank s. Hence the four refined contact labels define a unique affine hyperplane for sufficiently small epsilon, with unit normal converging to the direction of n. Choose that orientation.

All old macros outside G had strictly lower projection under n; this strict gap persists for their split points by continuity. For every singly represented macro u in G, the difference between favored and unfavored clones is a positive multiple of the favored sign times epsilon \(v_u\), and the nearby normal has the same nonzero sign on \(v_u\). Thus the unused clone is strictly below the support. The doubled clusters contribute both contacts by construction. This yields exactly four contacts, so their affine hyperplane is a strict actual tetrahedral facet. There is no ambiguity from higher-order perturbations.

### Counts by facet type

If k=4,s=0, G is an old tetrahedral facet. Its unique outward normal gives exactly one lift (choose one sign at each vertex).

If k=3,s=1, G is an old ridge R, a triangle. Its two-dimensional normal cone is a sector with two bounding rays corresponding to its two incident old facets. A selected doubled vertex u of R contributes exactly one refined facet iff the scalar n·v_u has opposite signs on those bounding rays, equivalently its zero line meets the relative interior of C_R. Sign equality is excluded by genericity. The two remaining clone signs are then uniquely determined. This proves the strict 2+1+1 condition.

If k=2,s=2, G is an old edge uv, and the condition is exactly \(J_{uv}=1\), with unique four-point facet. The outward orientation is unique since the old cone is pointed and all its nonzero normals have positive support. This is the double-double law already proved.

Because there are finitely many old faces and clone patterns, necessity and sufficiency together establish the classification simultaneously for all sufficiently small epsilon, for the fixed generic directions.

## 4. Edge classification and the exact sign-region count

Within each cluster the edge joining its two clones exists: the old unit vertex u itself strictly supports u relative to all other old vertices, and u·v_u=0 makes both split clones tie; all other split points remain strictly below for sufficiently small epsilon. There are m such edges.

Any cross-cluster edge between clones from u,v has, along a subsequence, a limiting support normal tying u,v as old vertices of a common supported face. Because the old Q is simplicial, any such distinct pair forms an old edge. Thus consider an old edge uv.

For an oriented sign pair (sigma,tau), the chosen clones of u,v give an actual edge precisely if there is n in relint \(C_{uv}\) with
\[
\sigma(n\cdot v_u)>0,\qquad \tau(n\cdot v_v)>0.
\]
For sufficiency, adjust this chosen n by orthogonal projection onto the hyperplane perpendicular to the difference of the two actual selected clone points. As that difference converges to u-v and n is orthogonal to u-v, these adjusted unit normal directions converge to n. They tie the two chosen points exactly; old outside macro gaps and the strict favored sign at each cluster persist, so these two points alone are a supporting edge.

For necessity, let n be any limit of supporting normals of the actual cross-copy edge. It supports an old face G containing u,v; its two required signs may initially be weak. Let Z be the subset of these two macro vertices for which n·v_i=0. By genericity in the larger supported face G, their projections to L_G are independent and \(|Z|<\dim L_G\). The map from L_G to their sign coordinates is therefore surjective. Perturb n within L_G by a sufficiently small vector changing each formerly zero sign to its required strict sign and preserving nonzero ones. Because n is in the relative interior of C_G, this perturbation remains within that relative interior. Next add a sufficiently small positive multiple of an arbitrary vector in relint \(C_{uv}\). The resulting vector belongs to relint \(C_{uv}\) (a convex cone's relative interior plus any cone point remains in its relative interior) and preserves the now strict signs. This proves necessity and specifically resolves boundary signs; simply ignoring weak signs at the original limit would not be justified.

In the planar convex slice \(C_{uv}\cap\{n:n\cdot u=1\}\), each of the two split hyperplanes is an affine cut line, or does not meet the interior. Such a convex slice exists and is bounded because 0 is interior. The number of nonempty strict sign regions is exactly \(1+I_{u|uv}+I_{v|uv}+J_{uv}\): each line that crosses the polygon adds one region, and the second crossing adds one extra if the two lines meet inside. Genericity excludes a line through a polygon corner and a common crossing on the boundary. The cut lines are distinct when present (the restrictions are independent on L_uv), although they may be parallel in the slice; parallel lines give the same formula with J=0. Each sign region is convex and gives exactly one sign-pair edge. This proves the cross-edge formula.

## 5. Counting the 2+1+1 facets anchored at each vertex

At a fixed old vertex u take its convex bounded three-dimensional gnomonic cell D_u in T_u, with zero strictly inside. The split hyperplane v_u^\perp cuts it in a two-dimensional convex polygon through zero. By genericity it avoids all cell vertices (old facet normal rays) and crosses the cell edges transversely whenever it crosses their relative interiors.

The section polygon vertices correspond exactly to crossed edges of D_u, which are the old ridges incident to u whose two-dimensional normal sectors meet \(v_u^\perp\) in relative interior. These are precisely the anchored double-u facets of type 2+1+1. The section polygon edges correspond exactly to crossed facets of D_u (a face intersection is a single segment), which are the old edges uv satisfying \(I_{u|uv}=1\). An ordinary convex polygon has equal numbers of vertices and edges. Therefore for each u the number of its anchored 2+1+1 facets is \(\sum_{uv} I_{u|uv}\). Summing over u gives the displayed deterministic facet count. As an independent consistency check on the total, for a simplicial four-polytope the boundary Euler equation is \(f_0-f_1+f_2-f_3=0\); each triangular ridge lies on two tetrahedral facets and each tetrahedral facet has four ridges, giving \(f_2=2f_3\) and hence \(f_3=f_1-f_0\). Substituting the edge formula, \(f_0=2m\), and the old analogous relation recovers the same total.

## 6. Exact expectation of individual cut incidences by spherical perimeter

For a fixed old edge uv, radially project its corresponding face of D_u from zero to the unit two-sphere of T_u. The patch is a geodesically convex spherical polygon in an open hemisphere, with spherical perimeter \(P_{uv}^{(u)}\). Its edges are minor great-circle arcs, obtained by radially projecting straight polygon edges. An isotropic Gaussian \(v_u\) chooses an unoriented uniformly distributed great circle on this sphere as \(v_u^\perp\cap S^2\). The patch is crossed iff the original facet of D_u is crossed, i.e. \(I_{u|uv}=1\).

For a fixed patch edge of length ell in (0,pi), its two endpoint dot products with a uniform normal v_u have opposite signs with probability \(\ell/\pi\). This follows by projecting the isotropic normal onto the endpoints' two-plane: its angular coordinate is uniform, and the two sign hemispheres differ on wedges of total angular width 2ell out of 2pi. Away from null degeneracies, this sign difference is exactly the event that the great circle crosses the minor arc. The expected number of crossed boundary arcs is thus the sum of these probabilities, \(P_{uv}^{(u)}/\pi\). A generic great circle crossing the interior of this spherical convex patch meets its boundary exactly twice (its intersection with the patch is one connected arc); if it does not cross interior, zero times. Consequently
\[
\Pr(I_{u|uv}=1)=P_{uv}^{(u)}/(2\pi).
\]
This does not assume isotropy in the normal space of the edge itself; the random circle is in the tangent space of its specified vertex, the correct radial cell coordinates.

Linearity of expectation and section 5 yield the formula for the 2+1+1 count. The prior edge-angle theorem gives \(\sum E J_{uv}=m\) exactly. The 1+1+1+1 count is the deterministic old f3, completing the expected total law. The perimeter calculation is analytic, not inferred from simulated frequencies.

## 7. Independent true-geometric controls

The replay computes literal old facets, edges and ridges of small rational inscribed simplicial macro-polytopes. Generic tangent direction conditions are tested by exact restrictions on every relevant old face. It predicts each refined tetrahedral facet at the clone-label level by the limiting signs (all three facet types), predicts every cross-copy edge by the sign regions, and compares these to literal complete facet enumeration and induced edges of rational symmetric stereographic refinements. It also calculates the spherical radial perimeters and independently samples isotropic tangent cut signs to check the analytic expectation formula numerically. These are validation controls for the proof, not its basis.

