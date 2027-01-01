# Fourteen-site exact ordinary 3D stress and singularity (smaller cyclic Clifford stock)

This is a separate compact actual stock using the same general cyclic Clifford geometry proved in the N=53 packet. All formulas there are reused with the following **different exact constants**:
  N=7, k=2, u=1, v=3, a=48/73, b=55/73,
  rational UNIT pole N₀=(68,320,124,−47)/353,
whose stereographic parameter is (17/100, 4/5, 31/100).
Here a²+b²=1 and all six edge directions ±u,±v,±(u−v) modulo N are distinct (they are ±1,±2,±3). The cyclic label triangulation has 14 distinct ordered faces U_j=(j,j+u,j+v), D_j=(j+u+v,j+v,j+u), each of its 21 edges shared by one triangle per color. These facts are exact.

Centers, ordered triangle circumcenters p_T, common radius ρ, Householder H, projected ordinary sites y_T, positive-radius ordinary balls Q_i, and explicit contact stresses are exactly the algebraic formulas of the N=53 proof with these constants; all below are independently verified for this new size. The upper pole bound is established by explicit seven rational interval dot checks (rather than the convenient coordinate L1 bound used at N=53). Both colors and all incidences are physically realized, not abstract templates.

## Physical support and affine GP

Exact interval computation proves all three α>0 (approximately .1319863850,.4266644616,.4413491533), ρ≈.4211769683, and every nonincident center gap ρ²−c_j·p_U0 strictly >1/8 (minimum ≈.1332449184). Cyclic rotations and reflection prove the corresponding strict gaps for all 14 sites and all 7 centers. This gives exactly 42 incident label contacts (3 per site) and 56 strict outside powers (4 per site) before projection. The exact rational pole dot bound is <.392<ρ, so every cap transforms to an ordinary bounded empty ball with positive radius squared, using the same formula γ_i=c_i·N₀−ρ<0, center −(Hc_i)_{1:3}/γ_i, radius²=(1−ρ²)/γ_i². Each of these seven balls has exactly six stock sites on its boundary, no others inside or on. The independent full-hull audit uses a different exact interval reconstruction and checks all outside-cap signs including the pole.

Two distinct prime-field certificates using cyclotomic primitive roots and product of both ±ρ pole determinants prove affine general position of all projected 14 sites:
  p₁=1000000000721, ζ=509417472974, i=444796227614,
  α mod p₁=(303927030730,393765352163,302307617829), ρ²=589642494597 mod p₁, roots (331024126679,668975874042).
The canonical cyclic four-label orbit count is 143; times 7 equals C(14,4)=1001. Both roots for each quadruple give 2,002 nonzero determinant checks.
  p₂=2000000000153, ζ=1111742743656, i=122555298454,
  α mod p₂=(1885723236573,1762911173582,351365590152), ρ²=1885953623875 mod p₂, root 138259500937 and its negative.
Independent RREF and redundant anchored translates cover every 4-subset, 4,284 nonzero determinant checks. Prime, root, normalization, rank and denominator checks as in the main packet; a vanishing actual determinant would give zero product in Q(ζ_7,i), contradictory to its nonzero field reduction. Thus every four actual ordinary sites are affinely independent, and all labels distinct.

There is exact full-support ordinary empty-sphere stress by the same role/product cancellation, with all 42 coefficients nonzero. Each six-site cell contributes two quotient dimensions. Independent tangent residual RREF rank13 mod p₂ plus explicit stress proves actual rank13/quotient14/cokernel dimension1. This is a genuine physical counterexample to universal 3D first-order independent resolution now with only FOURTEEN sites.

## Complete actual Delaunay subdivision

The actual 4D convex hull of the fourteen p_T and the pole ρN₀ has f-vector exactly (15,71,98,42): 35 tetrahedron facets, 7 six-vertex facets, all latter exactly the seven selected caps. Of the tetrahedron facets, 12 contain the pole. Thus the complete ordinary unweighted 3D Delaunay subdivision has 30 full-dimensional cells = 23 tetrahedra + 7 six-vertex cells. No extra nonsimplicial cells are omitted.

Numeric facet discovery merely nominated candidate labels. Both exact hull verifiers prove 385 outside tetra determinant signs, 63 outside six-cap signs (pole included), 420 internal six-facet ridge signs, all 98 actual triangle ridges paired exactly twice and the listed dual graph connected. The exact interval implementation and the independent integer-coordinate determinant/Hadamard error enclosure both PASS. Facet dual connectivity of the actual full polytope implies no missing maximal facet, by the same ridge closure proof in the larger packet.

## Exact full local Delaunay zero-layer and nonlinear opening

All structural arguments of the exact-angle-cone and nonlinear packets depend only on the U/D role structure, the physical strictness, and the exact rank-one residual stress; they hold verbatim with N=7. Here the ordinary projected site tangent dimension is 3·14=42; derivative rank13, kernel29. Normalized supporting-plane parameter dimension 4·7=28; tangency derivative rank13 by the kernel decomposition with 14 independent line offsets; tangency manifold dimension 15. The Lorentz pair-angle defect map obeys exact alternating relation and is a submersion onto the 13-dimensional defect hyperplane. The sphere-line incidence equations rescale analytically to the explicit cone. Consequently the FULL local ordinary Delaunay subdivision realization germ of this stock is
  R^15 × {η∈R^14 : Σ_{U_j}η²−Σ_{D_j}η²=0}.
This is its true incidence zero-layer, not a generic output-fiber classification. The local homology ranks 2 at degree22 and 1 at degree28 follow from the link S^6×S^6 and product R^15; hence a genuine nonmanifold singularity. The ordinary similarity quotient has a free local seven-dimensional slice factor and the corresponding nonzero local homologies at degrees15 and21. No global disconnectedness or fixed-dimensional universality claim follows.

The full stress Hessian on the derivative kernel has exact signature (7,7), rank14, nullity15 by the same angle-cycle discriminant cancellation (or exact cone formulation and prior Hessian identity). Moving one site on its tangent line gives either stress quadratic sign, so the exact selected relative-height residual map is nevertheless locally onto, with sharp square-root displacement along transverse residual rays. The stress is full-support unique, so removal of any one incidence makes the reduced constraint derivative surjective at base. The seven empty balls still have six labels, not the conjectured elementary five-label-only cells.

The stock occurs below 16 labels, but this does not imply a counterexample or proof for C5's original H(16,3) safe-five problem: the quantity here is local EMPTY-sphere resolution stress and realization-space topology, not the unrestricted 3-point ball-trace independence parameter.
