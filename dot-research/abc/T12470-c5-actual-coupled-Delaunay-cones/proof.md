# Actual coupled quadratic cones by gluing shared empty caps

## Precise result

There is an explicit actual affine-GP ordinary 27-site stock in R³ with complete Delaunay incidence system as follows: 3 distinct maximal empty ordinary balls with 11 boundary labels each, 8 distinct maximal empty ordinary balls with 6 boundary labels each, and 54 tetrahedral cells. These are ALL full-dimensional Delaunay cells (65 total), with no other nonsimplicial cell. The total relative-height quotient is 3(11−4)+8(6−4)=37, physical first-order residual rank 35, stress dimension exactly2.

Its complete physical unquotiented local realization germ (same labeled Delaunay subdivision including hull) is analytically isomorphic to
  R^19 × { (z,u₁,v₁,u₂,v₂) :
     z²+||u₁||²=||v₁||²,  z²+||u₂||²=||v₂||² },
where z∈R and u₁,u₂∈R^6, v₁,v₂∈R^7. This is a coupled cone with ONE shared variable, not the product of two independent split cones. Its transverse link has torsion-free reduced integral homology of ranks 3 at degree12, 1 at13, 4 at18, and 1 at24. In particular its topological link differs from the independent product join (despite the coincident total reduced Betti number9). Full physical local homology has ranks3,1,4,1 in degrees32,33,38,44 respectively. This is a true nonmanifold local germ. It does not prove arbitrary local universality or a five-label-cell-only theorem, nor classify all fibers of the relative-height residual map.

## 1. Explicit algebraic construction by common tube gluing

Start from the exact 14-site Clifford stock in the previous small-stock packet as spherical sites p_T on S³_ρ, with centers c_i on unit S³, N=7,k=2,u=1,v=3, a=48/73,b=55/73. Site labels U_j=0,...,6 and D_j=7,...,13 as defined there. Each center plane c_i·p=ρ² supports a genuine empty cap with exactly6 sites. We now work in the unit chart x_T=p_T/ρ and deliberately use x_0 (U_0) as a temporary north pole, not the original external pole of that packet.

Let H₀ be the Householder reflection sending x₀ to e₄, equivalently define w=p₀−ρe₄ and H₀x=x−2(x·w)w/(w·w). Write C_i=H₀ c_i and X_j=(H₀ p_j)_{1:3}/(ρ−(H₀ p_j)_4) for j=1,...,13. Label the omitted north p₀ as ∞ in the temporary chart. The selected three incident cap indices at p₀ are I={0,1,3}. Because C_i4=ρ for these, their transformed plane inequalities are precisely
  n_i·X≤ρ, n_i=(C_i)_{1:3}, i∈I.
The three normals span a 2-plane and have strictly positive dependence: they are the images of the tangent cap normals c_i−p₀ under a conformal chart at that contact, and original α>0. Thus their three halfspaces define a genuine triangular prismatic tube with common axis direction
  W=n_0×n_1≠0.
The three adjacent face labels across the triangle U₀'s three edges are exactly j=7,11,13; each has incidence to a pair of shared planes, and lies strictly outside the third (the original strict cap gap). They therefore project transversely to the three distinct corners of the triangular prism. Let z̄=(X_7+X_11+X_13)/3, which lies strictly inside all three exterior halfspaces.

For i not in I, the original cap becomes a genuine ordinary finite empty ball in this temporary chart, since the pole p₀ is strictly outside it. Its equation has coefficient γ_i=C_i4−ρ<0, center b_i=−(C_i)_{1:3}/γ_i, radius²=(1−ρ²)/γ_i². Exactly its six original incident labels, all finite, lie on it and all other old labels are strictly outside.

The combined temporary finite labels are
  Y=(X_1,...,X_13, X_1+100W,...,X_13+100W),
and a SINGLE common north label ∞ is appended (label26). Translation by 100W preserves each of the three shared plane inequalities and their boundary contacts exactly. Thus each shared plane contains 5+5+1=11 stock labels, while the 4 nonshared finite balls in each copy have the same six boundary labels as their original group.

Choose the new finite inversion pole
  z=z̄−100W+(1,2,3)/1000.
The final ordinary stock is explicitly
  y_j=(Y_j−z)/||Y_j−z||²  for j=0,...,25,
  y_26=0  (the old north).
This is inversion at z followed by translation. No approximate coordinates define the stock.

## 2. Actual strict outside inequalities, ordinary orientation, and counts

The native rational interval proofs certify in this temporary chart:
  ||W||>4/5, all ||X_j||<5,
  each finite ball's center norm and radius are less than 4 (indeed |γ_i|>1/4),
  ||z̄+(1,2,3)/1000||<2,
  n_i·(z̄+(1,2,3)/1000)<ρ for all three shared planes.
The translations have length >80. Thus every finite ball from one group strictly avoids all finite sites in the other group (distance to its center >80−5−4>4), and north is automatically outside bounded balls. The chosen z lies strictly outside each finite ball (its distance to their centers is >80−2−4 for the closer group, even larger to the other). It also lies strictly outside each of the three shared halfspace interiors by orthogonality W·n_i=0 and the certified transverse inequality. All exact shared-plane nonincident label inequalities were independently checked directly in the audits (both copies). There are no extra contact labels.

Inversion at z takes each selected finite empty ball into an ordinary bounded empty ball, since its power q(z)>0; after translating the image origin, the transformed sphere equation is q(z)|y|²+(2z+b)·y+1=0 for original q(X)=|X|²+b·X+c, with positive quadratic coefficient. The old north maps to y=0, strictly outside these finite-origin balls. For each shared generalized halfspace, the forbidden interior was n_i·X>ρ and n_i·z<ρ. After inversion its equation is
  (n_i·z−ρ)|y|²+n_i·y=0.
The coefficient is strictly negative, so the forbidden side projects to the interior of a true bounded positive-radius ordinary ball; north maps to its boundary origin. All other labels preserve the exact strictly outside side. Thus the actual combined ordinary stock has 3 chosen 11-contact balls and 8 chosen 6-contact balls, with shared incidence pattern and strict physical emptiness.

There are 27 labels, one per actual site. The site with label26 is incident to exactly the three shared spheres; every other site is incident to its original three cap spheres, with any shared ones identified. This gives 81 total circle-plane contacts (3·11+8·6=81). The chosen 11 spheres are distinct.

## 3. Exact affine GP of the final stock and complete actual hull

Two separate finite field verifiers use roots of unity and both signs of ρ as in the original small-stock proof. All operations defining H₀, X, W, z and final inversion are rational in the base cyclotomic coefficients and ρ, with every denominator nonzero in the actual real construction and in both tested field reductions. If a final affine determinant vanished for the real positive root, its product at ±ρ (after clearing nonzero denominators) would be zero in the base cyclotomic field. Nonzero reductions for both roots exclude this. The original argument for compatible primitive 4N-th roots applies. The first prime p=2000000000153 directly evaluates all C(27,4)=17,550 real-affine determinant expressions of the final inverted sites per root; zero failures. The independent prime p=1000000000721 instead builds unit spherical points x(Y), north e₄, and the new pole x(z), where x(y)=(2y,|y|²−1)/(1+|y|²), and checks every 4-site homogeneous determinant together with the new pole in ambient R⁴; both roots and every label quadruple, zero failures. The sphere chart at x(z) and the chosen inversion image differ only by similarity (both stereographic Möbius charts send this pole to infinity), or directly use the correspondence of planes through the pole. Thus all final points are distinct and affine GP. In particular no forbidden collinear/cyclic mixed configuration survived.

For the complete Delaunay subdivision, form the actual 4-polytope convex hull K of 27 spherical labels x(Y), old north e₄, and the new pole x(z) (28 total spherical vertices, with old north counted among the 27). Numerical hull discovery nominated 64 tetrahedron facets besides the eleven selected facets; both exact audits certify this full list independently. All 64 tetrahedron facets have 1,536 strict outside supporting determinant signs; the selected nontriangular facets (3 of eleven vertices and 8 of six) have 227 strict outside support signs. Their actual internal triangular ridge signs are exhaustively checked (4,440), and each has its correct 2k−4 supporting triangular ridges. All 187 distinct triangle ridges occur in exactly two listed genuine facets, and the listed dual graph is connected. Since each verified actual ridge lies in exactly two true facets, dual connectivity of the full convex hull forces no missing facet. Exact f-vector:
  (f₀,f₁,f₂,f₃)=(28,140,187,75),
  64 tetrahedron facets, 8 six-vertex facets, 3 eleven-vertex facets, no other.
Ten tetrahedron facets contain new pole x(z), so the ordinary finite Delaunay subdivision has 65 full-dimensional cells (54 strict tetra, 8 six-site, 3 eleven-site). The primary verifier uses rational interval determinants directly; independent verifier separately reconstructs coordinate intervals and sign bounds on exact integer determinants with 432ε Hadamard error enclosure, and computes nontriangular facet ridges using an outside reference vertex instead of computed facet normal. Both prove complete actual hull/support/ridge closure. In particular every chosen nontriangular ball is a true maximal empty sphere, and no unaccounted nontriangular cell changes the rank or local realization germ.

## 4. Joint angle submersion rank25 and residual stress rank35/37

Use the exact plane tangency-discriminant framework of the original cone theorem on this glued spherical chart. Each of the 27 actual sites is on the three inherited planes of its triangular contact. These planes still have independent normals and tangent triple intersection at the site: Möbius translation along the tube maps the first configuration's actual tangent incidences to the second, preserving oriented cap angles and tangencies. Independence of the three homogeneous plane equations persists under the invertible projective Lorentz transformation; since they have a common site, this also proves independence of their ordinary normal rows. Positive tangent dependence of their normals is preserved by the local conformal derivative and simultaneous positive cap-normal scalings. Hence their local discriminants satisfy D_T=κ_T Φ_T with Φ_T equal to sum of three shared pair angles minus 2π, κ_T positive analytic, as established in the original cone proof. Nearby pair angle functions are themselves Möbius-invariant: when two cap spheres meet transversely, the normalized Lorentz product equals the angle of their cap normals on the intersection, and conformal maps preserve that angle. Pair intersections here are nondegenerate since each pair in a triangle has pair angle strictly between 0 and π. This invariance also shows the restricted angle-map rank for the second copy is inherited from the first after tube translation.

The normalized center-plane parameter dimension is 4·11=44. There are 27 angle defects (one shared face U₀ and thirteen other sites per copy). Each copy has its exact alternating defect identity Σ_U Φ−Σ_D Φ=0. The two identities are independent, as they share only the single U₀ defect and have disjoint sets of other face labels. Hence the joint defect image is contained in a fixed codimension-two subspace W of R²⁷.

The crucial rank with the three common planes fixed is 12 for one original seven-center copy. Indeed on the other four normalized plane parameters (16 directions), the single-copy defect output has shared Φ₀=0 identically and the one original alternating relation, giving upper rank12. The independent exact finite-field derivative certificate at the real base computes rank12 directly from the tangency Jacobian
  D'_T=2 Σ_{i∈T} α_{T,i}(d_i'−p_T·n_i')
using plane variations with the fixed shared-plane columns removed. Derivative D' is equivalent to Φ' by nonzero diagonal κ at tangency. The actual modular pivot lower bound, together with this exact upper, proves real rank12. It is unaffected by Möbius relocation. Varying the four nonshared planes in group1 gives the whole 12-dimensional subspace of its outputs with shared defect fixed zero; varying group2 gives an independent second such subspace because their private planes and private output labels are disjoint. Finally some shared-plane variation gives nonzero derivative to the shared defect: vary d_i of one common plane with its normal fixed, and the shared triangle D'_0=2 α_i d_i' is nonzero. This supplies a 25th independent output direction. Thus the joint angle derivative is exactly onto W, of rank25. A second independent modular calculation directly builds all actual translated-chart cap planes and confirms joint rank25 on both roots.

The exact site incidence derivative kernel is linearly equivalent to the center-plane tangency derivative kernel (dimension44−25=19) plus one independent signed line speed at each of the 27 sites, by differentiating the line-coordinate decomposition and using unique plane recovery from four anchor sites per ball. Therefore its dimension is 46. Actual site manifold dimension 3·27=81, so physical residual rank=81−46=35. The relative-height quotient of each eleven-label ball is 11−4=7, of each six-label ball is2, hence total37. The cokernel dimension is exactly2. Equivalently the two original explicit stresses extend by zero on the other group's private labels (on the three shared spheres, still true gauge annihilation), so are independent nonzero full-system stresses; the direct actual sphere-tangent residual RREF of the independent field audit proves rank35/37 on both roots, matching the analytic rank argument. No all-orbit rank claim is inferred from abstract gluing.

## 5. Exact coupled local zero-layer cone

For each of the 27 actual sites, let ξ_T be the signed coordinate along its triple-plane intersection line relative to the closest point to origin (unit sphere chart). The analytic incidence equations in plane/line coordinates are D_T(M)+ξ_T²=0. Both old north and all other labels are treated as ordinary movable sphere points here. Plane coefficients for the shared 11-label spheres are unique from four independent anchors, just as the other spheres; the plane-site solution set is analytically equivalent to the actual selected incidence zero-layer by site reconstruction and unique fitted planes.

As in the original cone theorem, rescale η_T=ξ_T/sqrt(κ_T(M)) with positive analytic factor. The exact equations become Φ_T(M)+η_T²=0. By the proven rank25, the joint angle map is locally a submersion onto W, giving coordinates (z_{free}∈R^19,h∈W) on the 44-dimensional plane data. Thus h_T=−η_T² and both independent alternating identities are exactly the two quadratic compatibility equations. Since the shared face is U₀ for both groups, let z=η_shared. Each copy has six private U labels (u_j∈R^6) and seven private D labels (v_j∈R^7). The resulting analytic zero-layer germ is precisely the claimed R^19× coupled cone, with no higher-order residual term. The full hull certificate and strict support/ridge margins upgrade the selected incidence germ to the complete local actual Delaunay subdivision stratum: all strict tetrahedral determinants and all chosen facet ridge signs stay fixed; every original nonsimplicial sphere equality is exactly in this list; preserving them keeps every facet and ridge and excludes additional facets by dual-connectivity closure. Conversely preserving the full subdivision requires exactly these incidences.

## 6. Exact link topology (not total-Betti inference)

In the cone variables (z,u₁,v₁,u₂,v₂), put base b=(z,u₁,u₂)∈R^13. On the cone b=0 implies v₁=v₂=0, so a transverse radial link can be taken by ||b||=1. For such b∈S¹², the lengths of v₁,v₂ are respectively r₁=√(z²+||u₁||²), r₂=√(z²+||u₂||²). Choose unit directions on S^6 for each v_j when r_j>0; collapse that direction entirely when r_j=0. The degeneracy loci
  B₁⁰={z=0,u₁=0,u₂∈S^5},
  B₂⁰={z=0,u₂=0,u₁∈S^5}
are two disjoint embedded S^5's in S¹². Thus link L is the explicit pushout quotient of X=S¹²×S⁶×S⁶: on A₁=B₁⁰×S⁶×S⁶ collapse the FIRST S^6 fiber (to B₁=B₁⁰×S⁶_second); on A₂=B₂⁰×S⁶×S⁶ collapse the SECOND S^6 fiber (to B₂=B₂⁰×S⁶_first). The continuous radial construction is a continuous bijection from the compact quotient to the link and hence homeomorphism.

Because the disjoint inclusions A₁⊔A₂→X are closed submanifold cofibrations (tubular neighborhoods), this pushout models the homotopy pushout. Its Mayer–Vietoris exact sequence uses the map
  f_n:H_n(A₁⊔A₂)→H_n(X)⊕H_n(B₁⊔B₂)
given by inclusion to X and negative collapse projections. The base inclusion S^5→S¹² kills positive degree5 homology and preserves degree0; the two fiber inclusions are identities. The collapse maps kill precisely the collapsed fiber's positive degree factor and retain the other factors. The entire free-abelian calculation, using Künneth and the indicated factor bases, is:
* n=0: source rank2, target rank3, image rank2 (primitive), coker rank1, kernel0.
* n=5: source rank2 (base of each A), target rank2 (both B bases); projection is iso, kernel/coker0.
* n=6: source rank4 (two fiber generators per A), target rank4 (two X fibers, one remaining fiber in each B). Columns A₁ first→X first, A₁ second→X second−B₁ fiber, A₂ first→X first−B₂ fiber, A₂ second→X second. Unimodular full rank, kernel/coker0.
* n=11: source rank4 (base5 times one fiber6), target rank2 (one retained base-fiber per B). Inclusion to X kills base5; respective collapse kills two generators and is iso on the other two. Image primitive rank2, coker0, kernel rank2.
* n=12: source rank2 (fiber products in each A), target rank2 (X base12 and X two-fiber product). Both source generators map onto the same primitive X fiber-product generator (up to orientation); projection to B kills them. Image rank1, coker rank1, kernel rank1.
* n=17: source rank2 (base5 times both fibers), target0; kernel rank2, coker0.
* n=18: source0, target rank2 (X base12 times one of two fibers); coker rank2.
* n=24: source0, target rank1 (X base12 times both fibers); coker rank1.
* All other positive degrees zero.
The primitive maps ensure the short sequences of coker f_n and ker f_{n−1} consist of free abelian groups and split. It follows that H̃_n(L) has exactly ranks3 at12 (1+2),1 at13,4 at18 (2+2),1 at24, all torsion-free; all other reduced groups vanish.

For the full cone germ product R^19, local integral homology shifts link reduced degrees by 20, giving ranks3,1,4,1 in degrees32,33,38,44. This is nonmanifold. It is a distinct exact topology from the separated two-copy product link join (which has ranks4,4,1 in degrees13,19,25). The shared variable coupling is therefore topologically substantive, not simply the same product in different coordinates.

## 7. Limitation of naive repeated gluing

Translating three or more copies in the SAME shared triangular tube cannot preserve affine GP after any reproject. Each prism corner is the intersection line of two of the common planes; each copy necessarily contributes its corresponding finite corner contact on that same line. Three distinct translated corner labels are collinear in the temporary chart, and together with the shared north they form a generalized circle. Every reproject preserves that concyclicity, forcing four coplanar final ordinary sites. Even perturbing the copies while retaining those same common plane incidences cannot avoid three points on a fixed corner line. Thus the above exact two-copy construction is not a naive arbitrary-k coupling theorem. Iterated couplings would need separate ports (disjoint shared plane triples and distinct shared sites) or another geometric mechanism and actual new GP/support proofs.
