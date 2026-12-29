# C6: complete local pair exposure along one macro axis, true four-dimensional realization, and a directional obstruction

This result concerns a new natural submodel of the existing first-divergence construction. We explicitly distinguish its designated 2+2 facets from the full four-polytope facet hypergraph. It does not solve the C6 global polynomial-saving question.

## 1. One-parameter lower hull exposes all pairs

Fix k≥2 and positive abscissas b_i=16^i, i=0,...,k−1. At real parameter z let the planar sites be
\[
 (b,h_b(z)),\qquad h_b(z)=b^2(z-b)^2 .
\]
Every unordered pair a<h of the b_i's is an edge of the lower convex hull at a rational (indeed integer) parameter. More precisely choose
\[
 z=a+h+2\sqrt{ah}=(\sqrt a+\sqrt h)^2 .
\]
Here the square roots are integers. Subtracting the secant line through a,h from the quartic b↦h_b(z) gives exactly
\[
 (b-a)(b-h)\left[b^2-(a+h+4\sqrt{ah})b+3ah\right].
\]
To check, the general secant remainder is (b−a)(b−h)Q_z(b), where
\[
 Q_z(b)=b^2+(a+h-2z)b+(z-a-h)^2-ah;
\]
the b^4,b^3,b^2 coefficients agree with the original quartic, hence the difference is its vanishing linear interpolant.

For b≤a/16, the chosen quadratic factor divided by ah is at least
\[
 3-(1+1/16+4/4)/16>0
\]
because a/h≤1/16. For b≥16h the factor is positive since a+h+4√(ah)<16h. For a<b<h in the geometric sequence, b≥16a and b≤h/16; then the factor divided by ah is at most \(3-(1-1/16)b/a<0\). The corresponding signs of (b−a)(b−h) prove strict positive secant remainder at every other site. Thus all pairs are exposed, despite dependence on only one scalar parameter.

The integer parameter and entries have O(k) bits; we make no logarithmic-in-k bit claim.

## 2. Localization of nonadjacent pair windows

If a,h are not consecutive geometric abscissas, take the intermediate b=16a≤h/16, so a≤h/256. For a strict lower hull edge the secant remainder at b is positive and (b−a)(b−h)<0, giving
\[
 Q_z(b)=(z-a-h-b)^2-(a+h)b-ah<0 .
\]
The center a+h+b lies in [h,(1+1/256+1/16)h]; the squared half-width divided by h² is at most \((1+1/256)/16+1/256<1/4\). Therefore necessarily
\[
 h/2<z<2h.
\]
These coarse windows are pairwise disjoint even in closure for different maximum labels h=16^i.

## 3. Simultaneous true tetrahedral contacts

Let m≥2 arbitrary positive distinct macro abscissas u_i, and put
\[
 F(t)=(2t^3/3,t^4/6),\quad D=u^2+4uv+v^2>0,\quad p=3(u+v)/D,\quad q=6/D .
\]
For a distinct pair u,v, a suitable linear and constant remainder yields exactly
\[
 t^2-p F_1(t)+q F_2(t)-\ell t-c=\frac{(t-u)^2(t-v)^2}{D} .
\]
This follows by coefficient comparison, in particular the t² coefficient on the right is one. Thus the macroscopic support is strict at every third macro point.

At each macro u choose an independent rational affine reparameterization z=α_u v+β_u, with α_u≠0. For each b in the geometric label bank put
\[
 B_1(b)=\frac{4u b^2-2b^2(\beta_u-b)/\alpha_u}{3},
\quad
 B_2(b)=\frac{b^2(\beta_u-b)^2/\alpha_u^2-u^2b^2+3uB_1(b)}6 .
\]
At macro pair u,v the local height \(b^2-pB_1(b)+qB_2(b)\), multiplied by positive D, is exactly
\[
 b^2(v+(\beta_u-b)/\alpha_u)^2=\alpha_u^{-2} h_b(\alpha_u v+\beta_u).
\]
Therefore its strict lower hull edges are precisely those of the desired localized kinetic bank at the other macro's reparameterized value.

For common sufficiently small rational λ>0 use actual three-dimensional sites
\[
 X_{ub}=u+\lambda b,\quad Z_{ub}=F(u)+\lambda bF'(u)+\lambda^2 B(b),\qquad
 P_{ub}=(X_{ub},\lambda^2 Z_{ub}).
\]
If e_u is a strict lower hull edge at z=α_u v+β_u and e_v a strict edge at z=α_v u+β_v, then their four sites have a strictly empty circumsphere. To prove simultaneously for all such finite choices, solve the four equations of sphere power
\[
 X^2+\lambda^4\|Z\|^2-p_\lambda Z_1+q_\lambda Z_2-\ell_\lambda X-c_\lambda=0 .
\]
Subtract the two equations within each individual macro and divide by λ times their distinct label-abscissa difference. At λ=0 these are exactly the two macroscopic value and two first derivative conditions at u,v. The four unknowns have an invertible limiting matrix: the difference of two solutions is a quartic lacking its t² term, with double roots at u,v; it must be \(K(t-u)^2(t-v)^2\), so its t² coefficient KD is zero and K=0. Hence the actual matrix for small λ is invertible and its coefficients converge to the displayed macroscopic coefficients. In particular the four sites are affinely independent, since the coefficient matrix is proportional by nonzero column scale factors to the affine-coordinate matrix of the four sites.

Other macro leaves retain strict positivity by the quartic identity. Within a selected endpoint leaf, subtract the interpolant in b of the two actual zero contact powers and divide by λ². Constant and linear contributions cancel identically for the actual coefficients. The residual of X² divided by λ² is the secant residual of b², the residual of the Z terms gives the secant residual of −p_λ B_1+q_λ B_2, and the norm term tends to zero because it contains λ⁴ and Z is bounded at fixed finite input. Thus the limit is exactly the strictly positive local height remainder at every other label. This proves the strict empty sphere; it has positive radius as four distinct sites lie on it. One sufficiently small common λ works for all finitely many designated reciprocal edge pairs. Rational macro data produce rational sites; stereographic lifting yields their genuine four-dimensional inscribed polytope facets, provided the affine dimension is four (any one designated strict four-contact sphere and one additional site certify this).

This extends the local choice mechanism from a designated single pair at a tree's first divergence to an entire one-dimensional kinetic edge schedule, with independent affine maps per macro. It is not an assertion that the realized polytope has no additional facets.

## 4. A directed combinatorial obstruction for the designated hypergraph

Consider only the 4-uniform hypergraph of all designated reciprocal 2+2 facets, with m macros in increasing u order and k geometric labels per macro, allowing arbitrary nonzero α_u and arbitrary β_u. Its independence number is at least
\[
 \left\lceil m/2\right\rceil
 \left\lceil(\lceil k/2\rceil-1)/2\right\rceil .
\]
For large m,k this is at least (1/8−o(1))mk.

At each macro first retain the parity set of ceil(k/2) labels, so all retained distinct pairs are nonconsecutive in the full bank. Let z_0=α_u u+β_u be the hypothetical diagonal parameter. At most one window [h/2,2h] of these labels intersects z_0. Discard that label, if any. Partition the remaining labels according as their closed windows lie entirely to the left or entirely to the right of z_0. Retain the larger part, at least ceil((ceil(k/2)−1)/2) labels. Any exposed pair contained in the retained part has maximum label h also in that part; section 2 forces its parameter strictly in h's window. Thus every compatible other macro v must lie strictly on one fixed side of u, because z−z_0=α_u(v−u) and α_u has fixed nonzero sign. Call that macro's chosen direction left or right. At least ceil(m/2) macros share a direction. Keep only their retained labels, discarding all labels at the other macros. Between any two kept macros in order, if both point left then the earlier macro cannot expose a pair toward the later; if both point right the later macro cannot expose a pair toward the earlier. No reciprocal 2+2 facet can be fully selected.

The obstruction applies to the designated hypergraph, not all facets of the inscribed polytope of part 3. Other facets can lower its independence number; analyzing, suppressing, or exploiting them is an additional geometric task. In particular the local completeness of exposed pairs is not by itself enough to implement a polynomially small independence number by this one-axis affine encoding.
