
# Conditioning-angle bound for two nearly parallel mean slabs

This is an exact consequence of the joint-halfspace/transverse theorem and its refined normal-band bound. It is useful in the ten-equation residual problem when a second mean-small affine direction exists, but its spatial normal becomes nearly parallel to the first.

Let two affine three-flats have unit normal lines meeting at angle \(\phi\in(0,\pi/2]\), write \(\theta=\sin\phi\), and assume the stock in \(\mathbb R^4\) has mean distances at most \(C\gamma\) to each flat. For all separated affine tests of margin \(\gamma\) the strong net cost satisfies
\[
 \boxed{\quad
 \tau\le O_C\!\left(R\left[1+\ln\ln\!\bigl(3+\ln(1/\theta)\bigr)\right]\right).
 \quad}                                                             \tag{1}
\]
No lower bound on \(\gamma\), no spread bound, and no absolute normal-angle lower bound is needed for this estimate. If \(\theta\) stays bounded below, it is linear; if \(\theta\to0\) it depends on the angle rather than on the margin's numerical scale.

Orient the normal lines so their dot product is \(c=\cos\phi\ge0\). Choose orthogonal coordinates with the first affine residual \(z\) and the tangential coordinate \(y_1\) along the other normal's component perpendicular to the first. Translate \(y_1\) to absorb the second affine constant. The two residuals become \(z\) and \(cz+\theta y_1\); both mean absolute values are \(O(C\gamma)\). Exact affine translation does not affect the test normals or separation margins.

Under the invertible coordinate scaling \(w=\theta y_1\) (keeping the remaining two tangential coordinates and \(z\) unchanged), these affine residuals are \(z\) and \(cz+w\). Their transformed unit normal lines have angle at least \(\pi/4\) and mean normalized distances \(O(C\gamma)\).

Write each original normalized test normal as \((u_1,u_2,u_3,v)\). First process all queries with \(|u_1|\le\theta\). Their coefficients in the new coordinates are \((u_1/\theta,u_2,u_3,v)\), whose norm is at most \(\sqrt2\), because the other original squared components sum to at most one. The separated margin is preserved before normalizing and is at least \(\gamma/\sqrt2\) afterwards. The two uniformly transverse mean slabs therefore give a linear net for this entire subset of queries, by the previous two-flat theorem.

For the remaining queries, \(|u_1|>\theta\). Return to the original first slab. Their largest tangential component has magnitude at least \(\theta\); therefore the ratio \(r=v/u_\ell\) has \(|r|\le1/\theta\). There are at most \(O(1+\ln(1/\theta))\) nontrivial dyadic ratio bands. The refined band-count theorem gives precisely the overhead in (1) for these remaining queries. Union the two nets.

This approach is not merely applying the transverse theorem at a small angular constant to both families. The potentially extremely near-normal tail \(|u_1|\le\theta\) is handled by a **coordinate scaling** that straightens the two residual normals while keeping those tests' coefficient norm and margin uniformly controlled. The remaining normal scales are then cut off by the geometric angle, independent of \(\gamma\). If only one affine residual is available, or the second residual does not meet the same mean budget, this deduction does not apply.
