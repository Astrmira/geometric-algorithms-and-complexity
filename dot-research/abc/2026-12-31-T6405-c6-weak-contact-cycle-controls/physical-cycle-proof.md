# True odd and even strict tangent cycles after a second-order spherical lift

The main holonomy theorem eliminates non-diamond theta subgraphs on generic macros, but it does not eliminate individual cycles. Here are four explicit rational full-dimensional macro stocks whose entire qualifying coplanar tangent-pair graphs are exactly \(C_5,C_6,C_7,C_8\), with strict real two-macro affine supports at every cycle edge. Furthermore each stock admits a genuine inscribed four-polytope blow-up having two sites in each macro cluster and all cycle edges realized by actual four-contact tetrahedral facets. The literal rational stocks are not tested against every polynomial defining the generic macro set. However the existence of each cycle graph persists on a nonempty open macro neighborhood as explained below, so it also occurs for macro stocks in the generic set. These examples show that longer cycles, including odd cycles, are genuinely compatible with strict support and actual higher-order physical contact, not just an artefact of an orthogonal-matrix axis.

## A. Exact tangent directions on a cycle from holonomy

Take one of the literal rational macro coordinate stocks listed in the checker, ordered cyclically. Form the product T of the chord reflections along the cycle. Its action fixes the root p and has determinant \((-1)^m\) for a cycle of m edges. Its unique real eigenline in the three-dimensional root tangent space has eigenvalue \((-1)^m\) on these four stocks: this is checked by exact nullspace rank. Choose any nonzero rational vector on that line and transport it successively by the chord reflections; all resulting \(v_i\) are tangent, nonzero, and have the same squared norm because transport is isometric. The final transported vector is the original up to the expected sign. Thus every cycle edge has coplanar affine tangent lines by the equivalence of the main proof.

The exact macro rank and strict supporting-normal feasibility checker enumerates ALL unordered macro pairs. On each of the four coordinate stocks there are precisely m coplanar tangent pairs, and every one has a nonnegative-oriented exact affine strict support, so the resulting graph really is a chordless cycle.

## B. Simultaneous second-order mean displacement

For these cycle edges \(ij\), the two tangent directions \(v_i,v_j\) are independent, and the macro difference belongs to their span. Choose one rational strictly exposing normal \(n_{ij}\) orthogonal to this span for each cycle edge; existence is verified by exact two-variable homogeneous strict feasibility. We show a reusable lifting criterion.

Choose vectors \(w_i\) satisfying
\[
 p_i\cdot w_i=v_i\cdot w_i=0,\qquad
 n_{ij}\cdot(w_i-w_j)=0,\quad
 w_i-w_j\notin\operatorname{span}(v_i,v_j)
                       \quad (ij\text{ a chosen edge}).
\]
For the four data stocks this is a solvable exact linear problem with finitely many linear-subspace exclusions. In the two-dimensional complement of \(p_i,v_i\) there are two scalar variables per macro. The m displayed equality constraints have exact rank m and nullspace dimension m on each stock. For every chosen edge at least one nullspace basis vector has shift difference outside its tangent span. Consequently each forbidden equality-of-span is a proper linear subspace of the full nullspace, and their finite union cannot cover it. A rational solution exists; the checker selects one and verifies all the equations and strict rank exclusions directly.

Now take the actual rational unit points
\[
 P_{i,\pm}=\frac{(1-\|\pm\epsilon v_i+\epsilon^2w_i\|^2)p_i
                     +2(\pm\epsilon v_i+\epsilon^2w_i)}
                     {1+\|\pm\epsilon v_i+\epsilon^2w_i\|^2}.
\]
Both tangent components are perpendicular to \(p_i\), so the squared norm is one. Because \(w_i\perp v_i\), the two denominators within one macro pair are identical, and the local difference direction is exactly \(v_i\). Let \(A_i(\epsilon)\) be the mean of its two sites. The common squared norm of the v's implies their mean radial factors differ only in order \(\epsilon^4\). For a cycle edge ij project \(A_i-A_j\) orthogonally to the two-dimensional complement of \(\operatorname{span}(v_i,v_j)\). The leading macro difference and its common order-\(\epsilon^2\) radial factor are killed because that macro difference belongs to the span. Dividing by \(\epsilon^2\) therefore gives a vector converging to twice the nonzero projection of \(w_i-w_j\).

Consequently for small positive \(\epsilon\), the two local difference vectors and the mean difference of the two chosen pairs have rank three. The four chosen sites are affinely independent, and their affine hyperplane has a normal which can be signed and normalized to converge to \(n_{ij}/\|n_{ij}\|\): the limiting span after the stated rescaling is exactly \(\operatorname{span}(v_i,v_j,w_i-w_j)\), whose orthogonal complement is the one-dimensional line of \(n_{ij}\). Its constant term converges to the old strict macro support constant. Since all other macro points were strict for the old normal, all their nearby physical clones remain strict. Thus every selected pair edge gives an actual tetrahedral facet simultaneously for sufficiently small positive \(\epsilon\). The literal checker uses no limiting signs for the conclusion: it computes the four-contact affine cofactors and every outsider score exactly on the explicitly generated rational physical points.

All four chosen macro stocks already span \(\mathbb R^4\) affinely, their cloned labels are verified distinct, and the actual hulls have affine rank five in homogeneous coordinates. Every unit sphere site is a true vertex.

## C. Controls and interpretation

The four exact five-/higher-dimensional parameter nullspaces above are not abstract feasibility certificates for an unrealized graph: the physical four-dimensional vector inventory is explicitly generated. Their dyadic perturbations \(2^{-7},2^{-6},2^{-7},2^{-7}\), respectively, suffice. Across the four stocks there are 26 true tetrahedral facets and 244 strict outsider comparisons, with both odd-cycle sign-reversing and even-cycle sign-preserving holonomies. These examples show that in the rank-one degenerate strict-pair model one cannot strengthen the generic block theorem to a forest or rule out non-class odd cycles. They do not exhibit any polynomial improvement to the original C6 independence rate.

## D. Generic sharpness, by an open neighborhood rather than an untested polynomial claim

The cycle's root holonomy always has the eigenvalue \((-1)^m\) on its three-dimensional tangent space, for a real orthogonal matrix of that determinant. On each literal macro stock the checker gives a single-dimensional eigenspace for this sign. This simple eigenvalue remains isolated under small changes of distinct macro positions, and its one-dimensional eigenspace varies continuously (equivalently solve the rank-three stacked eigen-equations in a local coordinate chart using a nonzero minor). Choose a locally continuous orientation and transport as before, giving exact tangent coplanarity on the whole cycle in the neighborhood. The two directions at each cycle edge remain independent, so its rank-two span varies continuously. Orthogonally project each old strict macro supporting normal to the moving two-dimensional normal complement; it remains nonzero and all strict macro signs persist. Every noncycle pair had rank three at the literal stock, an open condition, so no extra coplanarity edge appears. Thus the whole cycle graph is realized on a real open neighborhood, even when the macro positions are required to lie in the generic open dense stock set of the main theorem.

The shift-constraint rank m is also maximal at the witness (there are m rows), so after small macro perturbation its nullspace varies continuously when using the just-described continuous strict normals and local tangent-complement bases. The finite nonzero projected shift exclusions persist for a locally continuous choice of nullspace solution around the witness. The second-order physical lift consequently continues to work as well. In particular the generic theorem's allowance of longer cycle blocks is genuinely necessary, not merely an exceptional finite-stock event.
