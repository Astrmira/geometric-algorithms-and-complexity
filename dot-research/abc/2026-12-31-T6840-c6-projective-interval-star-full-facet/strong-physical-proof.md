# Sharper physical full-facet conclusion: local cyclic-four is stable, so no pure-local logarithmic loss

Keep the exact architecture and notation of proof.md and the companion narrow-band construction. There is a simpler, stronger use of its true physical lift. The arbitrary-height cyclic-three argument in §4 of the preceding proof is useful for other models, but is unnecessary here.

At fixed macro s, the raw ordinary coordinates and the squared-norm lift are (6),(7). Apply the following invertible affine column operations to the homogeneous paraboloid rows within that macro:
\[
 \begin{split}
 (X-s^2)/\lambda&=b,\\
 (\mathbf Z-(s^3,s)-\lambda b\mathbf V(s))/\lambda^2
       &=\mathbf B_b,\\
 (X^2+\lambda^4\|\mathbf Z\|^2-s^4-2s^2(X-s^2))/\lambda^2
       &= b^2+\lambda^2\|\mathbf Z\|^2 .
 \end{split}                                                  \tag{15}
\]
All scale factors are positive and nonzero. Consequently the exact homogeneous local rows are affinely equivalent to
\[
                 (1,b,B_{b,1},B_{b,2}, b^2+\lambda^2\|\mathbf Z_b\|^2).
                                                               \tag{16}
\]
The finite fixed-data limit as λ→0 is exactly \((1,b,B_{b,1},B_{b,2},b^2)\). On either common sign class of Q, equations (1),(4), with nonzero a and positive s, give an invertible affine transformation of this limiting local stock to \((1,b,b^2,e^{\nu b},e^{2\nu b})\), up to nonzero constant factors in the exponential columns. In detail \((b^2,L,C)\) is triangularly related to \((b^2,1/Q_b,1/Q_b^2)\) with nonzero diagonals \(1,-Aa,a^2\), and (4) is invertible on L,C. As shown in §3 of the preceding proof, every ascending five-label determinant on either sign class has the same nonzero sign. There are finitely many such determinants. By continuity they all keep these strict signs for (16) for every sufficiently small λ. If the ordinary points are perturbed by \(o(\lambda^2)\) in normalized (X,Z) coordinates, the same affine column operations produce the same limiting rows, so the statement also persists.

It follows that the *actual* inscribed local hull of each common-sign class is cyclic-four (when the class has at least five vertices), not just its limiting weak score catalog. This is because ordinary paraboloid homogeneous rows and spherical homogeneous rows differ by an invertible linear transformation and positive row factors, preserving proper support signs and affine ranks. Every true pure local tetrahedral facet whose labels all survive within that sign class is an actual proper exposed tetrahedron of that induced local stock, and therefore contains a cyclically consecutive pair in the full retained sign order. No arbitrary scalar height over a base is being assumed: we used the exact physical height and the fixed-data limit.

We can now omit the Wronskian-group filter and dyadic pure graph entirely. Keep one heaviest of five macro cyclic-square colors and then each macro's heaviest of two sign classes, retaining at least \(N/10\) labels. For each retained sign subsequence of at least five labels use any proper three-coloring of its cyclic adjacency graph. In §1 of proof.md use the same safe-label interval selection with r=κ=2, and then retain the largest cyclic color class among safe labels. Original consecutive pairs are still consecutive in the retained sign subsequence, so both the cross-pair rule and the three-plus-one cyclic rule remain valid. In tiny sign classes (at most four labels) use a single label whenever the macro is retained, as before. This is already within the small-row case of that probability estimate. A macro that originally carried just k_i=1 label also fits this argument: its intervals are empty, it has no repeated-contact pattern, and it may simply keep that single label when retained. Other macro roots are never affected by its having only one label. Formula (11) now applies with c=3 and g=1. For fewer than three original macros the macro color reduces the mixed case to one macro, where the pure argument suffices.

The four-distinct and two-plus-one-plus-one facet exclusions and the weak two-plus-two and three-plus-one implications from §3 remain unchanged. The exact formula (15) supplies the only additional case, pure facets. Thus the sharpened full-facet conclusion for the stated physical fixed-data inscribed architecture is
\[
                 \boxed{\displaystyle
                 \alpha(Q_\lambda)=
                   \Omega\!\left(\frac{N}{(1+\log m)^2}\right).}
                                                               \tag{17}
\]
Here and throughout an Omega with N on the right denotes a lower bound, not an asymptotic equality or matching upper estimate. The implicit universal constant can be taken as the preceding interval-star constant with the macro/sign loss (use 10 times \(C_{2,2,3}\)). For sufficiently small λ this works for every fixed finite stock; the smallness threshold may depend on that stock. It covers independently chosen real projective poles and scales and independently signed old banks. It is not a theorem for arbitrary local height functions or for unrestricted inscribed four-polytopes.

The strengthened native replay replaces exhaustive tetrahedron scanning by a separate exact facet traversal, in addition to verifying all strict outsider signs anew. It seeds one literal strict tetrahedron by scanning four-subsets. In homogeneous integer coordinates let L be its oriented strict support and let J be a triangular ridge. Choose an integer G vanishing at J with G positive at the fourth vertex of the current facet, using cofactors of the three ridge rows and one coordinate unit row. Such a G exists since the ridge rows have rank three and the fourth row is independent. If necessary replace G by \(L(o)G-(G(o)+|G(o)|+1)L\) for one outsider o, so G is negative at that outsider and remains positive at the old fourth vertex. The first new contact of \(L+tG\), \(t>0\), occurs at the minimum exact positive ratio \(L(z)/(-G(z))\) over outsiders with \(G(z)<0\). The replay verifies the minimum is unique and checks all outsider signs of the new literal facet. The resulting tetrahedron is the actual other facet across J. Iterating until all known triangular ridges have exactly two independently verified strict facets gives a complete inventory: the dual facet adjacency graph of a full-dimensional convex polytope is connected, so a nonempty ridge-closed subset of its facets must be all facets. This additionally certifies the tested hulls are simplicial, since all of their facets have been reached and are strict tetrahedra.

The control checks (15),(16) directly in rational arithmetic via the full common-sign five-minor comparisons with their fixed-data limits. It checks cyclic adjacency in every same-sign pure tetrahedron (and repeated triple) of the complete actual facet inventories, the earlier macro and interval conditions, the literal pole cases, and the final chosen union against every actual facet, without any Wronskian group cut. It also retains the independent exact integer interval/block probability controls.
