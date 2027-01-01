# A genuine affine-GP three-dimensional empty-sphere first-order stress

## The exact result

There exists an explicit physical stock of 106 distinct finite points in R³ with no four coplanar, and 53 distinct actual ordinary empty balls, each with exactly six stock points on its sphere and every other stock point strictly outside. The selected 53 maximal empty sphere cells have a nonzero physical first-order incidence stress; indeed their total relative-height quotient has dimension 106 and their physical residual map has rank exactly 105, so the cokernel dimension is exactly ONE.

This is an actual counterexample to extending the planar independent-empty-cell first-order theorem universally to dimension three. It does not require weighted balls, nonempty spheres, or abstract sign data. It is NOT a counterexample to H(16,3), does not settle nonlinear perturbations or the local-universality conjecture, and does not assert that no other empty Delaunay cells exist in this stock. The exact stress rank refers to the selected 53 genuine empty six-label cells.

## 1. Explicit centers, triangular label torus, and circumcenters

Fix integers N=53, k=20, u=8, v=3. All center indices below are modulo N. Put a=3/5, b=4/5, ζ=exp(2π i/N), and use real R⁴ coordinates
  c_j=(a cos(2πj/N),a sin(2πj/N), b cos(2πkj/N), b sin(2πkj/N)).
Then norm(c_j)=1. Distinctness follows from the first phase. For every j define two ordered center triangles (the order denotes roles 0,1,2)
  U_j=(j,j+u,j+v),
  D_j=(j+u+v,j+v,j+u).
All these 106 triangles are congruent: addition of j is a simultaneous two-plane rotation; D_0 is the orthogonal reflection/conjugation of U_0 followed by the rotation u+v. For U_0 let d₁=c_u−c_0, d₂=c_v−c_0, G_{rs}=d_r·d_s. The exact affine circumcenter is
  (s,t)^T=G^{-1}(G₁₁,G₂₂)^T/2,
  α=(1−s−t,s,t),
  p_T=Σ_{r=0}² α_r c_{T_r}
for either ordered triangle type. The Gram determinant is positive; the three α's are positive (strict interval certificates below). Every p_T is perpendicular to the triangle direction span because all c vectors have unit norm and p_T is the circumcenter. Thus
  ρ²=|p_T|²=p_T·c_{T_0}=p_T·c_{T_1}=p_T·c_{T_2},
  |p_T−c_{T_r}|²=1−ρ²>0,
with the same ρ for all triangles by congruence. This provides a stock on the smaller sphere S³_ρ in ambient R⁴, before projection.

Write h(j)=c_0·c_j=a² cos(2π j/N)+b² cos(2π k j/N). Then all dot products of U_0's p with centers are exactly
  p_{U_0}·c_j=α_0 h(j)+α_1 h(j−u)+α_2 h(j−v).
The native rational interval replay proves that for each of the 50 labels j not in U_0, the strict gap ρ²−p_{U_0}·c_j exceeds 1/8. The independent replay uses a different circumcenter formula in terms of the three squared opposite sides A,B,C:
  α proportional to (A(B+C−A), B(A+C−B), C(A+B−C)),
  circumradius²=ABC/[2(AB+BC+CA)−A²−B²−C²], ρ²=1−circumradius².
It certifies α>0, 0<ρ²<1, and the same gap >1/8 for all 50. Representative interval values:
  α≈(0.319772208320995,0.284074077498656,0.396153714180347),
  ρ≈0.929917960731383,
  min strict gap≈0.125516795431414 (j=48).
Both scripts rigorously use rational Machin-formula bounds for π and Taylor bounds for cos. The ordered roles for all other triangles are transferred by exact rotations/reflection; therefore there are 318 exact dot equalities (3 per site) and 5,300 strict dot gaps (50 per site), with no additional incidence. Every center c_i occurs in exactly six ordered faces, once in each role on the U side and once on the D side. All chosen centers are distinct.

## 2. Stereographic projection yields ordinary empty balls

Use the explicit rational UNIT pole
  N₀=(5851561,142721,99179,2581)/5854142 ∈ S³
(the stereographic inverse of (1,1/41,1/59)).
It is strictly outside all closed caps c_i·x≥ρ, because
  c_i·N₀ ≤ a(|N₀₁|+|N₀₂|)+b(|N₀₃|+|N₀₄|)
           =9194943/14635355 < ρ.
The inequality is independently certified rationally by comparing its square with the lower interval endpoint of ρ². In particular no p_T/ρ equals N₀.

Let H be the rational Householder reflection sending N₀ to e₄:
  Hx=x−2 (x·w)w/(w·w), w=N₀−e₄.
The **explicit final ordinary three-dimensional sites** are
  y_T=(Hp_T)_{1:3}/(ρ−(Hp_T)_4).
Let C_i=H c_i and γ_i=(C_i)_4−ρ=c_i·N₀−ρ<0. The usual stereographic formula on the unit sphere is x(y)=(2y,|y|²−1)/(1+|y|²). Define
  Q_i(y)=|y|²+2(C_i)_{1:3}·y/γ_i−((C_i)_4+ρ)/γ_i.
Then exactly
  Q_i(y_T)=(1+|y_T|²)(c_i·(p_T/ρ)−ρ)/γ_i.
Since γ_i<0 and all nonincident dots are strictly below ρ², every Q_i(y_T)>0 outside the six incident labels, and equality holds precisely at those six. This is an ordinary positive-radius sphere, not an exterior trace, with center −(C_i)_{1:3}/γ_i and squared radius (1−ρ²)/γ_i²>0. No chosen bounded ball contains any stock point in its interior. Distinct caps transform to distinct sphere equations. The stock affine GP below makes every chosen six-label cell full-dimensional and maximal: four affine-independent sphere labels uniquely determine the sphere.

## 3. Complete exact affine-GP verification

We certify that every four final y_T are affinely independent (and all labels distinct). Under stereographic projection from ρN₀ on S³_ρ, four images are coplanar iff the five points consisting of those original p_T and ρN₀ are affinely dependent in R⁴. For example, a plane in stereographic Euclidean space transforms to an affine hyperplane through the pole; conversely any such hyperplane corresponds to a plane. Thus it suffices to prove nonzero determinants of their five homogeneous rows.

Use the invertible complex coordinate change (x₁,x₂,x₃,x₄)↦(x₁+i x₂,x₁−i x₂,x₃+i x₄,x₃−i x₄). Original center rows become (aζ^j,aζ^(−j),bζ^(kj),bζ^(−kj)); p_T is their α linear combination. All entries other than the ρ factor on the pole row belong to K=Q(ζ,i), including the α coefficients whose denominators are nonzero rational constants and the nonzero Gram determinant. For a quadruple J, let Δ_J(r) be the homogeneous 5×5 determinant with pole row r N₀. It is affine-linear in r, so
  Δ_J(ρ)Δ_J(−ρ) ∈ K
since ρ²∈K. If the actual positive-root determinant vanished, the product in K would vanish. We show each product has nonzero reduction in a finite field; this avoids any assumption about which square root of ρ² extends a chosen cyclotomic embedding. The map on the coefficient ring is valid: N=53 prime, a primitive 53rd root ζ' and square root i' of −1 in prime field p with p≡1 mod 4N together determine a primitive 4N-th root (choose integers A,B with 4A+NB=1 and w=ζ'^A i'^B, then w⁴=ζ', w^N=i'). This gives the cyclotomic polynomial specialization of Z[ζ,i] into F_p. All actual rational and Gram-system denominators used have nonzero reductions (checked by invertibility in field). Therefore any actual zero algebraic product must reduce to zero. No floating determinant comparison is used.

First exact modular certificate:
  p=1000000003801, ζ'=991263932449, i'=102352623986,
  α mod p=(934317345719,830180330798,235502331086),
  ρ² mod p=316446042295,
  roots ±ρ mod p=(103466148411,896533855390).
For each quadruple translation orbit, a unique representative is obtained by moving one U index to 0 (or one D index if no U) and taking the lexicographically least such tuple. The action of the cyclic prime group on 4-subsets is free: a nontrivial stabilizer would be the complete group, impossible on a 4-element set of two 53-cycles. The exact representative counts by number of U labels 0,1,2,3,4 are (5525,23426,35828,23426,5525), total 93,730. This times 53 equals C(106,4)=4,967,690. For each representative, its four-row affine hyperplane normal is computed from four 3×3 minors of the differences of its point-coordinate rows. It is nonzero. Test both pole roots at all 53 translated pole positions (equivalent to translating the quadruple). All 9,935,380 determinant evaluations are nonzero; no affine-dependent quadruple pre-projection either.

Independent full modular verification uses a different prime, different Gram-system solution, a rank-nullspace construction rather than 3×3 cofactors, and no canonical-orbit pruning:
  p₂=2000000001877, ζ₂=917882173228, i₂=291952981509,
  α mod p₂=(1608401461138,1201846470096,1189752072521),
  ρ² mod p₂=353196305167, ρ root=894884707973 (both signs checked).
It verifies primality by trial division, root orders, denominator inversions, and all anchored quadruples with at least one U translated to U₀ (all D translated to D₀); every quadruple with r>0 U labels has exactly r such translates, all D has four. Anchor counts (22100,23426,71656,70278,22100), and both roots tested at every cyclic translate of each anchor, 22,213,360 nonzero evaluations. This redundant coverage independently rules out a canonicalization omission. All raw checks PASS. The nonzero determinants also certify distinctness (any duplicate pair would force a zero quadruple determinant).

## 4. Nonzero exact physical incidence stress

For each incidence center i in triangle T, define σ_T=+1 for U, −1 for D, and λ_{i,T}=σ_T α_r when i is role r in T. Every one of the 318 λ values is nonzero by α_r>0. The equations are exact, not numerical.

At a center i, the three U incident roles and the three D incident roles each consist of role 0,1,2 exactly once, so Σ_{T∋i} λ_{i,T}=0. To check weighted site sum, expand
  Σ_{T∋i} λ_{i,T} p_T = Σ_{T∋i} σ_T α_{role(i,T)} Σ_{j∈T} α_{role(j,T)} c_j.
The coefficient of c_i cancels because it is Σσ_T α_role², roles once per color. For each neighbor j, the edge ij appears in exactly two faces of opposite colors. In the two ordered triangles, the roles of the two endpoints are swapped, so the product α_role(i) α_role(j) is identical and has opposite sign. This is immediate for the three edge types u,v,u−v from the displayed U,D definitions. Thus every coefficient cancels and the weighted site sum is zero. The independent audit verifies the symbolic monomial counts explicitly for all six faces at all 53 centers (954 coefficient occurrences).

At a site T, Σ_{i∈T} λ_{i,T} c_i = σ_T p_T, by the circumcenter barycentric formula. Consequently for arbitrary tangent velocity δx_T∈T_{p_T/ρ} S³ one has Σ_i λ_{i,T} c_i·δx_T=σ_T p_T·δx_T=0. Together with Σ λ=0 and Σ λ p=0 per center, this is a nonzero exact dual stress of the spherical **facial tangent residuals** for the chosen supporting planes c_i·x=ρ. The proof uses actual strict supporting incidences and no abstract geometry relaxation.

Transfer to the actual unweighted sites y_T in R³. A plane relative residual on a sphere multiplies under stereographic projection by the nonzero factors K_{i,T}=(1+|y_T|²)/γ_i to give actual sphere-power relative residual. The plane gauge is transported to the ordinary affine gauge on sphere labels: multiplying any spherical affine function by 1+|y|² gives a combination of 1,y,|y|², which restricts to an affine function because all the labels are on Q_i=0; conversely every affine function of y arises in this way. The stereographic tangent derivative is invertible on each point. Thus the explicit ordinary-sphere stress
  λ^ord_{i,T}=λ_{i,T} γ_i/(1+|y_T|²)
annihilates all local plane-sphere affine gauges and every physical unweighted site velocity. It has every contact coefficient nonzero. This is precisely the previous first-order co-spherical stress criterion for ordinary actual balls.

## 5. Exact cokernel dimension ONE for these 53 cells

Each genuine chosen six-site sphere has ordinary residual quotient dimension 6−4=2 by affine GP. Their total dimension is 106. The nonzero stress above proves physical rank≤105. The second independent prime verifier derives a rank lower bound directly on the sphere tangent residual map (the ordinary map is equivalent under stereographic projection as above). For each chosen center, it computes the two-dimensional kernel of the 5×6 homogeneous evaluation matrix of that cap's six p labels. Rank is 4, as expected from coplanarity on one 3-plane and four-point independence. At each p label, take an explicit field basis of the three-dimensional tangent nullspace of the norm gradient (the complex coordinate bilinear pairing uses exchanged conjugate components). Form the 106×318 residual matrix from the dual gauge bases and the supporting normal c_i evaluated on those tangent basis vectors. Exact modular RREF gives rank 105 in F_{p₂}. This lower bound transfers to the actual algebraic matrix: the gauge and tangent basis pivots are nonzero in the finite field and hence nonzero in K, so the modular kernel basis is the reduction of a genuine rational-in-K kernel basis (choose the same free columns). Every nonzero minor of the modular matrix lifts to a nonzero actual minor because denominators are invertible. Therefore actual rank≥105. Combined with the explicit stress this proves equality, and exactly a one-dimensional cokernel. No assertion is made about rank of a larger family including other empty cells not needed for the counterexample.

As a consequence not every independent generic weighted local height chamber can be physically resolved at first order: the selected residual image is a proper hyperplane. In each face the affine circuits of the six affine-GP labels span its dual residual space; choose a basis of their direct sum, express the nonzero annihilating functional in that basis, and choose a generic height vector whose basis signs align with the nonzero coefficients. The entire corresponding sign chamber then has strictly nonzero functional, so it misses the physical derivative image. This says nothing about a nonlinear perturbation approaching such a chamber with zero first-order term; that question is deliberately open.

## 6. Reproduction and scope

The packet contains both independent exact rational interval checks, both modular checks (canonical orbit/cofactor and redundant anchored orbit/RREF), their native JSON summaries, and the actual construction constants. All coordinates and sphere equations are specified algebraically by the above formulas rather than approximate decimal samples. No external geometry data are required. An optional numerical visualization or decimal coordinate export would be illustrative only; the certified stock is the exact cyclotomic/algebraic one. The torus graph is simply the construction of the chosen incidence pattern; physical emptiness and actual GP are separately verified above. The result is unrelated to the unresolved exact H(16,3) safe-five claim except that it clarifies a genuine obstruction to naive independent empty-ball perturbations in dimension three.
