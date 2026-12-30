# C6: arbitrarily expandable inscribed tangent macro skeletons with genuinely non-common normal orders

## 1. A real macro model and the result

A *strict pair-tangent skeleton* is a finite full-dimensional stock of distinct points \(U_i\in S^3\subset\mathbb R^4\), with nonzero tangent vectors \(V_i\in U_i^\perp\), such that for every pair \(i,j\):

* \(U_j-U_i,V_i,V_j\) are linearly independent;
* the unique normal ray \(n_{ij}\) (with suitable sign) annihilating these three vectors supports the stock at exactly the two macros \(U_i,U_j\): \(n_{ij}\cdot(U_i-U_k)>0\) for all \(k\ne i,j\).

This model arises in rank-one local pair-substitution architectures. At a fixed source \(i\), all such supporting normals belong to its three-dimensional tangent-normal subspace \(V_i^\perp\). Intersect the pointed convex cone
\[
 \mathcal C_i=\{n\in V_i^\perp:n\cdot (U_i-U_j)\ge0\ \text{for all }j\ne i\}
\]
with any positive affine slice, obtaining a convex polygon. Each \(n_{ij}\) is in the relative interior of its unique boundary side (all other inequalities strict), so the opponent labels have a well-defined cyclic order of these sides, up to reversal and rotation.

**Results.**

1. There is an explicit rational five-macro strict pair-tangent skeleton for which the opponent cyclic orders do **not** come from deleting the source label from one common cyclic order (even when independently reversing each local cycle is allowed). This is actual \(S^3\) geometry and actual tangent supporting normals, not just an abstract polytope.
2. Any strict pair-tangent skeleton can be expanded arbitrarily: replace each macro by any prescribed finite number of distinct nearby macros on an explicit local smooth sphere curve, with its actual derivative directions, preserving all strict pair-tangent supports among *all* expanded macros, including within each group. If the original skeleton is rational, this expansion admits rational points and rational tangent vectors, with an arbitrarily small common rational expansion scale.
3. For each expanded source, its opponents in other old groups appear in consecutive group blocks after omitting its own old group; the order of those group blocks is the original source group's cyclic normal order. Thus expansion of the five-macro stock produces arbitrarily large physical strict pair-tangent skeletons still having no common global cyclic order, by restricting a proposed common order to one representative per original group.
4. All these skeletons have literal inscribed doubles: replace each macro by two arbitrarily close points on its tangent great circle. For sufficiently small pair scale every union of two matched pairs is an actual tetrahedral facet of the resulting neighborly inscribed four-polytope. The macro normal orders appear as the cyclic orders of matched opponent blocks in its universal-edge links.

This is a positive realization result for programming pair contacts beyond a shared moment-curve/opponent order. It does not yet produce a high-transversal full micro-pair assignment, prove a polynomial independence saving, or assert arbitrary prescribed orders.

## 2. Explicit rational base skeleton

Take the five rational unit vectors
\[
 U_0=(0,0,0,1),\quad
 U_{1,2,3,4}=(24s_1/43,24s_2/43,24s_3/43,-11/43)
\]
with tetrahedron sign vectors \((+++),(+--),(-+-),(--+)\), respectively. This is a small rational deformation of the regular four-simplex. Let
\[
 M=\begin{pmatrix}
 0&-9&7&-11&13\\
 -10&0&9&-10&11\\
 14&7&0&-18&-3\\
 11&15&-20&0&-6\\
 -4&11&7&-14&0
 \end{pmatrix}.
\]
Put \(W_i=\sum_j M_{ij}U_j\) and \(V_i=W_i-(W_i\cdot U_i)U_i\). These are exact nonzero rational tangent directions. For the regular simplex undeformed model \(M\)'s diagonal zero and row sums zero give exact tangency without the projection. There the positive support through \(i,j\) has affine barycentric coefficients zero at those two labels and proportional to the cross product of the two rows of \(M\) restricted to the other three labels; each such cross product has all three components of the same strict sign. This gave a simple exact integer search for the displayed matrix, but our rational unit model is checked directly below and does not rely on approximation tolerance.

The supporting normal for every pair is obtained by four-dimensional cofactors of the three rows \(U_j-U_i,V_i,V_j\), oriented to give positive gaps at the other three macros. Every cofactor vector is nonzero and all thirty gaps are strictly positive. The exact normal-cone cyclic orders in the rational model, up to independently reversing and rotating each row, are
\[
 \begin{array}{c|c}
 0&1,2,3,4\\
 1&0,2,3,4\\
 2&0,3,1,4\\
 3&0,2,1,4\\
 4&0,1,3,2 .
 \end{array}
\]
They have no consistent common circle. Orient any proposed common circle so its deletion of 0 reads \(1,2,3,4\). There are only four slots into which label 0 can be inserted. Testing these four circles against the other four deletions, allowing independent reversal each time, refutes all four. The replay actually obtains both this exact normal-cone order and the universal-edge link orders of its tiny literal rational doubles; they agree up to rotation/reversal. No numerical angle sorting is used: the cone cyclic order is computed via the feasible intersection of pairs of boundary side inequalities on a rational compact slice.

## 3. Choose a strictly supporting internal normal and a local sphere-curve jet

The normal cone \(\mathcal C_i\) is full-dimensional relative to \(V_i^\perp\) because the radial direction \(U_i\) has strict positive gaps. It is pointed because the projected macro differences span \(V_i^\perp\): the original macro differences span \(\mathbb R^4\). Write \(d_j=U_i-U_j\), and \(\eta_i=\sum_{j\ne i}d_j\). For every nonzero \(n\in\mathcal C_i\), \(n\cdot\eta_i>0\), since the summands are all nonnegative and if all were zero \(n\) would vanish. Its slice \(n\cdot\eta_i=1\) is therefore a compact convex polygon. Use \(\bar n_{ij}\) for the pair normals on this slice and \(\bar u_i=U_i/(U_i\cdot\eta_i)\) for the radial direction on the slice, strictly in its interior.

Choose any two adjacent boundary sides \(j,k\) and their common corner \(q\). It is distinct from all \(\bar n_{i\ell}\), which lie strictly in individual boundary sides. All those side-interior normals and the radial point have a strictly positive scalar product with \(d_j+d_k\), whereas \(q\) has zero. Choose a small positive rational \(e<\min(\bar n_{i\ell},\bar u_i)\cdot(d_j+d_k)\), and put
\[
 w=\operatorname{proj}_{V_i^\perp}(-d_j-d_k+e\eta_i).
\]
Then \(w\cdot q=e>0\), while \(w\cdot\bar n_{i\ell}<0\) for every \(\ell\ne i\) and \(w\cdot\bar u_i<0\). On the segment from \(q\) to \(\bar u_i\) there is a unique interior zero of this linear functional; call it \(N_i\). It is strictly interior to \(\mathcal C_i\), so supports at just macro \(i\), not any other macro. It satisfies \(N_i\cdot w=0\) and is not proportional to \(U_i\). All choices here may be rational for rational skeleton data, using linear solve, positive comparison and interpolation.

Set \(A=V_i/2\). Rescale \(w\) by a positive scalar to obtain a vector \(K_2\) with
\[
 U_i\cdot K_2=-2\|A\|^2,\quad V_i\cdot K_2=N_i\cdot K_2=0,\quad
 n_{ij}\cdot K_2<0\quad(j\ne i).
\]
Such a rescaling is possible by \(U_i\cdot w<0\). Choose nonzero \(K_3\) orthogonal to \(U_i,N_i,V_i\); these three vectors are independent, so this choice is a one-dimensional nonzero space and \(K_3\) is independent of \(V_i\). Furthermore \(K_2\) has a nonzero radial \(U_i\) component, so \(V_i,K_2,K_3\) are independent, all annihilated by \(N_i\).

Here is a rational smooth curve on the unit sphere having these Taylor coefficients. Let
\[
 z(t)=A t+B t^2+C t^3+D t^4,\quad z(t)\in U_i^\perp,\quad
 S_i(t)=\frac{(1-\|z(t)\|^2)U_i+2z(t)}{1+\|z(t)\|^2}.
\]
Choose \(B=(K_2+2\|A\|^2U_i)/2\), which is tangent and orthogonal to \(A\), and choose \(C=(K_3+2\|A\|^2 A)/2\). Then
\[
 S_i(t)=U_i+t V_i+t^2 K_2+t^3 K_3+t^4 K_4+O(t^5),
\]
where
\[
 K_4=2D-2\|A\|^2 B+
    [-2(\|B\|^2+2A\cdot C)+2\|A\|^4]U_i.
\]
These follow by expanding \((1+r)^{-1}=1-r+r^2+\cdots\), \(r=\|z(t)\|^2\), and using \(A\cdot B=0\). Since the tangent component of \(N_i\) is nonzero, choose tangent \(D\) to be a sufficiently large negative multiple of that component, giving \(N_i\cdot K_4<0\). For example with \(K_{40}\) the displayed coefficient at \(D=0\), take
\[
 D=-\frac{|N_i\cdot K_{40}|+1}{2\|\operatorname{proj}_{U_i^\perp}N_i\|^2}
                          \operatorname{proj}_{U_i^\perp}N_i.
\]
Then \(N_i\cdot K_4\le-1\) and \(V_i,K_2,K_3,K_4\) are linearly independent. All these operations are rational if the skeleton was rational. The sphere formula gives unit norm exactly for all real \(t\), and its derivative is rational for rational \(t\).

## 4. Expansion preserves every strict pair support

Fix any desired multiplicities in the old groups and distinct finite real parameters \(a\) within each group. Place the expanded macros at \(S_i(\delta a)\), with their tangent vectors \(S_i'(\delta a)\), for sufficiently small \(\delta>0\); derivatives are nonzero by their limits \(V_i\).

**Cross old groups.** For chosen \(S_i(\delta a)\), \(S_j(\delta b)\), \(i\ne j\), use the unique normal perpendicular to their point difference and both tangent vectors. Those three vectors converge to the independent original vectors, so the normal can be oriented and scaled to converge to \(n_{ij}\). All other old-group macros not in \(i,j\) stay strict by continuity of the original outsider gaps. Within group \(i\), the supporting linear functional has zero first derivative at \(t=\delta a\); its second derivative is strictly negative on the whole sufficiently small \(t\)-interval, because it converges uniformly there to \(2n_{ij}\cdot K_2<0\). Thus it is strictly concave on that interval and maximized uniquely at \(\delta a\). Every other macro of that group has a strictly smaller value; similarly for group \(j\). The two chosen values coincide by the point-difference condition. This gives strict pair support.

**Within one old group.** Fix two distinct parameters \(a,b\). The three support-normal constraints are perpendicularity to \(S_i'(\delta a),S_i'(\delta b)\), and \(S_i(\delta b)-S_i(\delta a)\). Their independent rescaled spanning combinations converge to \(V_i,K_2,K_3\), respectively. Explicitly take the first tangent, the difference of tangents divided by \(2\delta(b-a)\), and
\[
 \frac{2}{\delta^2(b-a)^2}\left[
    \frac{S_i'(\delta a)+S_i'(\delta b)}{2}
       -\frac{S_i(\delta b)-S_i(\delta a)}{\delta(b-a)}
                         \right].
\]
The Taylor expansion gives the stated limits (the last is the ordinary trapezoidal derivative discrepancy for the cubic term). These limit vectors are independent. For every small \(\delta\) the actual three constraints are independent and their normal can be oriented and scaled to converge to \(N_i\).

To determine the strict sign on a further fixed parameter \(z\ne a,b\), consider the residual
\[
 R_\delta(z)=n_\delta\cdot(S_i(\delta z)-S_i(\delta a)).
\]
It vanishes at \(a,b\) with zero first derivative in \(z\) there, exactly. Expand the sphere curve through its quartic Taylor coefficient; the uniform residual error and its first \(z\)-derivative are \(O(\delta^5)\) on the fixed finite parameter range. The quartic polynomial approximation to \(R_\delta\) therefore has four Hermite data equal to \(O(\delta^5)\). Subtract its leading term \(\delta^4(n_\delta\cdot K_4)(z-a)^2(z-b)^2\). The remainder is a cubic polynomial whose four values/derivatives at the distinct nodes \(a,b\) are \(O(\delta^5)\); the fixed invertible Hermite interpolation matrix makes all its coefficients \(O(\delta^5)\). Hence
\[
 R_\delta(z)=\delta^4(n_\delta\cdot K_4)(z-a)^2(z-b)^2+O(\delta^5)<0
\]
for every other fixed label in this group and sufficiently small \(\delta\), since \(N_i\cdot K_4<0\). All other old groups have a strict macro gap because \(N_i\) is interior to the original supporting cone. This verifies strict pair support also within each group.

The assertions hold simultaneously for a fixed finite expansion. We do not interchange the finite-label small-scale limit with increasing multiplicities; instead choose the scale afresh for each finite desired stock. Full dimensionality persists by selecting one point from each original group. For rational distinct parameters and rational small \(\delta\), all expanded unit sphere points and derivative directions are rational.

## 5. Preservation of non-common cyclic group orders

For a fixed expanded source of old group \(i\), normalize its new supporting cone by a compact positive slice as in section 1. With equal multiplicity in each old group, the slice functional \(\sum d_j\) converges to a positive multiple of the original \(\eta_i\); with unequal multiplicities it converges to the positive weighted sum of the old differences. Changing between these positive slices is a projective radial rescaling of the pointed cone and preserves its side cyclic order.

Each cross-old-group normal of this source converges, after normalization, to the corresponding old side-interior point \(\bar n_{ij}\), up to this harmless slice change. Choose a fixed linear projection giving coordinates on the original two-dimensional normalized normal plane. It stays a coordinate chart for the nearby expanded source planes for sufficiently small scale (a nontrivial two-coordinate minor remains nonzero). The original \(m-1\) side-interior points are in strictly convex position: each has its own exposing side inequality strict against the others. In particular no three are collinear, since a line meets the boundary of a strictly convex finite polygon-vertex set in at most two chosen points. Their convex hull has a nonempty interior. Choose an interior point; sufficiently small perturbations of one representative per old opponent group keep it interior. Directions from this interior point to near copies of the old side points have pairwise disjoint small angular neighborhoods, in the original cyclic order. All actual normalized new opponent normals themselves are strictly exposed vertices of their finite stock, because each has just its own pair constraint at equality. The cyclic order of their convex hull restricts to the cyclic order of the external-group normals alone. The angular argument therefore places the external group labels in consecutive blocks in exactly the original side cyclic order. Internal-group normals may interpose, and are deliberately omitted from this claim.

If a global circular order of all expanded macros induced all opponent side orders by deletion, restrict that proposed order to one expanded representative of each old macro group. The preceding block property, applied to each chosen representative source, would induce the original cyclic orders on all the other representatives, up to reversal. This contradicts the explicit five-macro base example. Thus non-common cyclic ordering survives arbitrary expansion.

## 6. Actual tiny inscribed universal-edge doubles

For any of our finite strict pair-tangent skeletons, replace each macro by the two rational sphere points
\[
 P_{i,\pm}(\lambda)=
 \frac{(1-\lambda^2\|V_i\|^2)U_i\pm2\lambda V_i}
      {1+\lambda^2\|V_i\|^2}.
\]
They are distinct, have norm one exactly, converge to \(U_i\), and their difference is a nonzero scalar multiple of \(V_i\). For each macro pair, their four actual contact points are affinely independent for sufficiently small \(\lambda\): subtract the two in each pair and divide by \(\lambda\), obtaining limits parallel to \(V_i,V_j\), and the remaining difference tends to \(U_j-U_i\), the independent triple. The actual hyperplane normal through these four points can be uniquely oriented and scaled to converge to \(n_{ij}\), with the outsider macro gaps strictly positive. All other physical pair endpoints stay strict for sufficiently small \(\lambda\). Thus the pair union is an actual strict tetrahedral facet. Every point is extreme by sphere strict convexity, and every unordered physical pair lies in one such tetrahedral facet, hence is an actual edge. The full inscribed hull is therefore neighborly, simplicial even without a genericity assumption: any nonsimplicial three-dimensional facet would contain a complete graph on at least five vertices inherited from the whole hull, contrary to planar graph structure of a three-polytope.

Each matched edge is universal and its link is a polygonal cycle alternating the paired opponent blocks. In duality, the rays of its normal cone correspond to the actual facets around that edge; their cyclic ray order is exactly the link-edge order, up to reversal. The particular rays for the pair-union facets converge to the macro normals on the distinct relative interiors of the original cone sides, so their cyclic order agrees for sufficiently small \(\lambda\) with the macro side order, by the same strict-convex point perturbation argument used in section 5. Thus the non-common order is present in an actual inscribed neighborly macro-double physical stock, not only in the limiting normals.

## 7. Why this is relevant and what remains open

This gives new geometric freedom for rank-one one-level pair programming: the common global opposing-macro circular order is not a necessary consequence of strict tangent pair supports, even on the sphere and with arbitrary stock growth. The projection-linear order assumptions of earlier monotone rank and bounded-cutwidth obstructions therefore cannot be imposed on this enlarged macro class without additional argument. At the same time, individual source orders are still convex normal-cone orders with hierarchical external blocks, and the new construction alone does not prove that arbitrary independent pair assignments (or suitably pseudorandom assignments) can be realized by local curvature heights. In particular neither the macro skeleton nor its matched-edge facets alone forces small independence fraction: choosing at most one endpoint of every matched edge avoids every matched pair-union facet. A genuine polynomial saving still requires an additional all-local-label pair-programming and independence argument.

## 8. Exact independent base and expanded sphere controls

The native base replay calculates the regular-simplex positive cross-product support test (30 signs) and the actual rational-sphere support normals directly (30 strict gaps), then independently computes each polygonal cone side adjacency from feasible intersections of boundary inequalities (60 exact checks). For the doubled stock the actual affine row after multiplying its positive rational denominator is a polynomial of degree two in the pair scale. Multilinear exact determinant expansion gives every one of the 252 five-row determinant polynomials and its first nonzero integer coefficient. The selected pair scale 2^-50 simultaneously makes all leading coefficients dominate, and direct rational evaluation of all 252 actual unit-sphere affine minors agrees exactly. Exhaustive 1,260 support signs recover 35 true tetrahedral facets, including the ten pair-union facets, and all 45 edges. All actual universal-edge link cyclic orders agree with the independently calculated macro cone side orders; the four candidate common global circles are explicitly excluded. All rational unit-sphere coordinates are saved as exact numerator/denominator strings in results-base.json.

The separate expanded replay constructs the full rational sphere germs by the formulas of section 3, checking 70 jet/tangency/sign identities. For three expanded macros per old group (15 macros, local cluster scale 2^-24) all 105 strict macro tangent-pair supports pass 1,365 exact macro gap tests; for five expanded macros per old group (25 macros, scale 2^-28), all 300 strict macro pair supports pass 6,900 gap tests. All 40 actual macro normal-cone cyclic orders are computed by exact rational planar convex hulls of the normalized supporting normals; all external blocks are contiguous after excluding their own old group and collapse to the same old non-common cyclic orders. The rational tangent doubles at pair scale 2^-40 give actual 30- and 50-vertex inscribed hulls containing all 105 and 300 specified pair-union tetrahedra, respectively. For the 30-vertex hull the independent exact scan of every candidate facet containing each universal paired edge recovers all fifteen complete link cycles and checks their opponent block orders against the independently computed macro normal-cone orders (60,396 actual support sign tests). For the 50-vertex stock all specified strict tetrahedra alone are directly checked against every other sphere site (13,800 support comparisons); the graph is neighborly by these pair supports, but the full link cycle scan was not performed in this larger control. The expanded replay prints the literal cyclic orders and exact count summary, stored compactly in results-expanded-summary.json. Both base and expanded native replays exit zero. No floating-point normals, angle sorting, fitted tangent planes, or combinatorial-only substitute for strict physical support is used.
