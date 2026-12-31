# C6: sixty of the sixty-one HJ(4,3) combinatorial lines have a joint rational tetrahedral embedding

**Strong new finite partial result.** There is an explicit rational placement of all 64 words of \(HJ(4,3)\) in ordinary \(\mathbb R^3\) such that all **60** four-sets corresponding to nonempty wildcard sets of size one or two are full-dimensional tetrahedra, and every pair meets only in its common vertex (if any). The only excluded line is the three-variable body diagonal. This improves the previous actual 52-line construction and overcomes its cross-layer obstruction, using a non-extrusion model. The body line in the present stock remains collinear; no embedding of all 61, no regular/Delaunay realization and no four-polytope facet construction are asserted.

The important feature is a deliberately **degenerate first-order transverse curvature at every coplanar axis/axis/synchronized concurrence**, with higher-order sign corrections. It avoids the previous theorem's generic-first-order affine-grid obstruction, rather than contradicting that obstruction.

## 1. Explicit word placement

Write the word as \(p=(x,y,z)\in\{0,1,2,3\}^3\). For positive \(\epsilon\), put
\[
\begin{split}
  p^\epsilon&=p+\epsilon F(p)+\epsilon^2 G(p),\\
  F(x,y,z)&=(y^2-z^2,\ z^2-x^2,\ x^2-y^2),\\
  G(x,y,z)&=(g(y),g(z),g(x)),\qquad g(t)=2t^3-3t^2 .
\end{split}
\]
The explicit validated bank is \(\epsilon=1/100\), hence all coordinates have common denominator 10000. The following analysis proves the desired pairwise separations for all sufficiently small positive \(\epsilon\), and the exact certificate selects this concrete value without relying on an implicit perturbation scale.

Use coordinate indices \(i=0,1,2\) cyclically, the unit vectors \(e_i\), and write the three possible one-coordinate curvature vectors
\[
  A_0=(0,-1,1),\qquad A_1=(1,0,-1),\qquad A_2=(-1,1,0).
\]
Along any combinatorial line varying a set \(S\) of coordinates, the variable parameter \(t=0,1,2,3\) gives a constant translation plus
\[
    tV_S+\epsilon t^2 Q_S+\epsilon^2 g(t)R_S,
\quad V_S=\sum_{i\in S}e_i,\quad Q_S=\sum_{i\in S}A_i,\quad
 R_S=\sum_{i\in S} e_{i-1\ (\mathrm{mod}\ 3)} .
\]
For a singleton \(S\), the three vectors \(V_S,Q_S,R_S\) are independent (the \(Q_S\) components occupy both other coordinates, and \(R_S\) is one of those coordinates). For a doubleton \(S=\{i,j\}\), \(j=i+1\) cyclically, write \(k=j+1\). The curvature is \(Q_S=e_i-e_j\), the tangent \(V_S=e_i+e_j\), and \(R_S=e_k+e_i\) has nonzero excluded component. These are again independent. Thus the three nonconstant polynomial coefficient vectors \(V_S,\epsilon Q_S-3\epsilon^2R_S,2\epsilon^2 R_S\) are independent for every \(\epsilon>0\), and the four distinct moment parameters give a genuine tetrahedron.

For the excluded body diagonal \(x=y=z=t\), \(F=0\) and \(p^\epsilon=(t+\epsilon^2g(t))(1,1,1)\); it therefore remains collinear. This is an honest missing line, not a degenerate tetra accepted as feasible.

## 2. Pairwise separation away from coplanar degeneracies

At \(\epsilon=0\) the original combinatorial line segments in the standard cube intersect only in a shared word. As already used in the cyclic-block construction, distinct variable sets either have disjoint wildcards (both intersection parameters fixed alphabet symbols by the other line's constants) or share some wildcard (parameters equal and fixed by a coordinate in the symmetric difference); lines with the same wildcard are parallel and separated unless identical. Thus every disjoint pair of original compact segments has a positive separation distance, so their perturbed four-point convex hulls remain disjoint for sufficiently small \(\epsilon\). The exact checker finds a rational separating plane for each baseline pair and verifies strict gaps in the perturbed bank.

For a shared vertex between two different wildcard sets \(S,T\), put \(n_0=V_S\times V_T\). If \(n_0\cdot Q_S\) and \(n_0\cdot Q_T\) are nonzero and have opposite signs, choose the plane through the common vertex whose normal is the cross product of the two *perturbed* line derivatives there. It tends to \(n_0\). Taylor expansion around the shared symbol annihilates the exact tangent term; on either line the remaining normal displacement has leading term \(\epsilon s^2 n_0\cdot Q\) for each nonzero parameter change \(s\). Thus the two tetrahedra have all their exclusive vertices on strictly opposite sides for sufficiently small \(\epsilon\).

The six directions from the three singleton and three doubleton wildcard sets have this opposite-sign property for:
- every pair of different singleton directions, by the three cyclic \(A_i\);
- every pair of different doubleton directions, using \(Q_{\{0,1\}}=e_0-e_1,\ Q_{\{1,2\}}=e_1-e_2,\ Q_{\{0,2\}}=e_2-e_0\);
- a singleton and a doubleton when the singleton coordinate is outside the doubleton.

These are direct cross and dot products of the displayed integer vectors. The only remaining pairs are a singleton belonging to a doubleton; then both tangents lie in the coordinate plane of the doubleton and the doubleton curvature is also in that plane, so the first-order normal curvature of the doubleton vanishes. This is exactly the deliberate degeneracy that permits resolution of the coplanar internal concurrence. We treat these pairs next.

## 3. Higher-order strict separator for every contained-axis/synchronized pair

Use cyclic coordinate names \(i,j,k\) with \(j=i+1,\ k=j+1\). The doubleton line varies coordinates \(i,j\) together. At a shared point with one of its singleton-axis lines, their two values are the same symbol \(t\in\{0,1,2,3\}\). The excluded coordinate is fixed. At such a point we choose a plane through the common perturbed vertex with normal
\[
            n=e_k+\epsilon u(e_i-e_j)+\epsilon^2\eta e_i ,
\]
where \(u,\eta\) are rational numbers depending on symbol and on which axis is involved.

On the \(i\)-axis, the leading normal displacement for a nonzero parameter change \(s\) is \(\epsilon[s(u+2t)+s^2]\), and on the \(j\)-axis it is its negative. Choosing \(|u+2t|<1\) makes every one of the three exclusive vertices strictly positive for axis \(i\), strictly negative for axis \(j\), for small \(\epsilon\). This works at endpoints as well. Here the identity \(F_k=x_i^2-x_j^2\) explains the opposite signs.

On the synchronized line the original \(F_k\) is identically zero, so its order-\(\epsilon\) normal displacement vanishes. Its first nonzero potential coefficient is order \(\epsilon^2\):
\[
    g(t+s)-g(t)+2u(2ts+s^2)+\eta s.
\]
Indeed \(G_k=g(x_i)\) and \(F_i-F_j\) increases on the synchronized string by \(2(2ts+s^2)\). We require this displayed coefficient to be uniformly negative on its three exclusive points if separating from axis \(i\), uniformly positive if separating from axis \(j\).

For internal \(t=1,2\), a scalar set of values \(h(s)=g(t+s)-g(t)+2u(2ts+s^2)\), \(h(0)=0\), can be made all positive (or all negative) at the other points by adding one linear term \(\eta s\) exactly when its two straddling chord defects have that strict sign. This follows by solving the upper/lower inequalities for \(\eta\) on negative and positive \(s\). For a chord using parameter triple \(t_l<t<t_r\), the sign of the defect is the sign of the second divided difference of \(g(x)+2u x^2\) on that triple. Since \(g(x)=2x^3-3x^2\), the divided difference is \(2(t_l+t+t_r)-3+2u\). Thus before the \(2u\) addition the two values are:
- at \(t=1\): 3 and 5 (triples \(0,1,2\) and \(0,1,3\));
- at \(t=2\): 7 and 9 (triples \(0,2,3\) and \(1,2,3\)).

Choose \(u=-11/4\) at \(t=1\), or \(-19/4\) at \(t=2\), when mixed needs to be negative; choose \(u=-5/4\) or \(-13/4\), respectively, when mixed needs to be positive. Each obeys \(|u+2t|<1\), and the two mixed chord signs are strictly of the desired sign. Therefore a rational \(\eta\) in the resulting nonempty open interval exists. At \(t=0,3\) choose \(u=-2t\); the three nonzero \(s\) values are all on one side, so a sufficiently large finite \(\eta\) of the correct sign uniformizes the mixed signs without needing chord conditions. In all cases the exact checker chooses a rational \(\eta\) from the simple linear inequality bounds.

Thus the axis retains its strict order-\(\epsilon\) sign, while the synchronized line obtains the desired opposite strict order-\(\epsilon^2\) sign. Higher-order contributions to the normal evaluation are polynomials in \(\epsilon\) and cannot change these leading strict signs for small positive \(\epsilon\). No assumption of generic perturbation is used; the tailored same-plane tilt is essential.

This covers every possible shared-vertex pair among the selected sixty lines. Since the family is finite, a common positive small parameter works; the next section supplies the exact rational choice.

## 4. Exact certificate, independent of limiting estimates

Run `node check.mjs (all integer BigInt arithmetic; no external data or dependencies). It enumerates all 60 line labels, 64 coordinates, and all 1,770 unordered line pairs. For disjoint base segments choose a strict baseline separator using the exact cross-product normal of skew lines or a closest endpoint-to-segment normal; for shared ordinary curvature pairs use the exact corrected tangent cross product, and for every degenerate contained-axis/synchronized pair construct the rational higher-order plane above by precise integer-scaled \(u,\eta\) inequalities. It then checks every pair on the full physical coordinates, including all higher-order terms, with strict opposite exclusive signs at a shared vertex or strict score interval separation for disjoint tetrahedra. The first tested parameter \(\epsilon=1/100\) passes the entire audit.

Results:
- 64 actual rational 3D points, common denominator 10000;
- 60 full tetrahedra with nonzero integer oriented volume determinants;
- 1,422 originally disjoint line pairs with exact strict separating gap;
- 252 shared-vertex pairs of ordinary opposite-curvature type;
- 96 shared-vertex pairs of degenerate contained-axis/synchronized type, with actual successful higher-order separating plane;
- all 1,770 pairs certified, 4,177 reported arithmetic/structural checks.

The summary contains all coordinate numerators, line index sets and tetrahedral volumes; the pair-certificate slices contain every separating normal, shared label if any, strict gap, and the rational numerator parameters for the 96 special planes. The checker reconstructs all data directly from the formula. Its output is exactly summary + concatenated pair certificates; no optimizer, floating-point support tolerance, or approximate "nearly separated" assertion is involved.

Scope: exact genuine straight tetrahedral embedding for all but the body line of the three-variable Hales–Jewett cube, via a non-affine two-order correction. It exceeds the previous 52-line model but still has a precisely identified missing line. It does not address larger parameter dimensions or guarantee regular triangulations/ordinary Delaunay/4D facet realization. The body line is explicitly degenerate and not counted.
