# The top face-space cohomology law and sharp ambient threshold for first homology torsion

## Main statements
Let K be a full-dimensional compact convex body in R^d whose dimensional closed face spaces F_k, k=0,...,d−1, are Hausdorff compact. Use all faces, not just exposed ones. For a nonempty F_k write E_k→F_k for its rank-k direction bundle, n=d−1 and m=n−k. The relative-interior face layer L_k⊂∂K is homeomorphic to its total space. For a connected component B of F_k call it **full-layer** if the union of the relative interiors of the faces in B is an open subset of the complete boundary ∂K (not just open in a facial skeleton).

Then:
1. H^q(F_k;Z)=0 for q>m.
2. There is an abstract group isomorphism
   H^m(F_k;Z) ≅ Z^a ⊕ (Z/2)^b,
   where a counts full-layer components with orientable E_k over them, and b counts full-layer components with nonorientable E_k over them. A component with no open relative-interior layer contributes zero. These counts are finite.
3. For integral homology degree j≥1, the presence of any torsion in H_j(F_k;Z) forces
   d ≥ max(j+4, j+k+2).                                               (A)
   At d=j+k+2 its whole torsion subgroup is elementary abelian 2 of rank exactly b. In particular, torsion of order >2, or odd-primary torsion, needs d≥max(j+4,j+k+3).
4. The least ambient dimension for any integral first-homology torsion is **exactly**
   d_min(1,k)=max(5,k+3) for every k≥0.
   In particular this includes k=1, where the edge space of an explicit five-dimensional centrally symmetric convex body is SO(3)/V_4 and has H_1=(Z/2)^2.

Moreover (A) is sharp at k=0 for every j (previous construction), and for every odd j≥1 at every rank k≥(j+1)(j+2)/2−1, by a projective-space face family of a real positive-semidefinite trace-one body and its products with simplices. These are actual compact face spaces, not abstract realizability or configuration spaces. The exact threshold for other j,k is not asserted.

## 1. Geometric and finiteness premises
We use the previously established compact-face theorem:
 T14725 continuous convex face Euler theorem under all face-space compactness
 §§1–5 prove the following for precisely these assumptions: the cumulative skeleton Σ_k is compact, L_k=Σ_k\Σ_{k−1} equals the disjoint union of the relative interiors of all k-faces, and the joint continuous radial homeomorphisms from their intrinsic centroid identify L_k with the open disk bundle and hence total space of E_k. Each Σ_k is an actual Euclidean neighborhood retract, including a retraction R from an open neighborhood O⊂R^d of Σ_k. The centroid image identifies F_k with a compact Euclidean neighborhood retract, with finitely generated integral singular homology. The k=0 case is included, with trivial rank-zero bundle. Such compact metrizable neighborhood retracts are locally contractible and locally path connected; hence their finitely many connected components are path components and open. Finiteness follows because the open component family covers a compact space.

In the sphere M=∂K≅S^n, restrict the retraction R to the open subset
   U = M ∩ R^{-1}(L_k).
Here R is defined on O; the inverse image is open there because L_k is open in Σ_k. It contains L_k, the restriction r:U→L_k is a retraction, and L_k is closed in U since U∩Σ_k=L_k and Σ_k closed. U is an open orientable n-manifold (not required to be connected). This uses an actual ambient retraction, not an assumed local trivialization of the entire convex boundary as a face bundle.

## 2. Twisted Thom and the open–closed exact sequence
Let Ω be the rank-one integral orientation local system of the real vector bundle E_k on F_k (monodromy ±1), and π:L_k→F_k its bundle projection under the above homeomorphism. The local system Λ=r^*π^*Ω on U extends π^*Ω on L_k. Thom cohomology with the orientation local system gives
   H^q(F_k;Z) ≅ H_c^{q+k}(L_k;π^*Ω).
The local-system twist precisely cancels the orientation twist of the Thom class. The base is compact, so compact supports in the total bundle are the usual Thom relative cohomology of the disk–sphere bundle; comparison of singular and sheaf cohomology holds for these locally contractible, metrizable, locally compact spaces. One can also formulate the whole step in sheaf cohomology, whose constant-coefficient groups on the compact ENR base agree with singular groups.

For the closed subspace L_k of U with open complement V=U\L_k, the compactly supported cohomology exact sequence with local coefficients has
  ... →H_c^t(V;Λ)→H_c^t(U;Λ)→H_c^t(L_k;Λ)→H_c^{t+1}(V;Λ)→...
This follows from the exact sequence of sheaves
  0→j_!j^*Λ→Λ→i_*i^*Λ→0
for the open inclusion j and the closed inclusion i, applying compactly supported cohomology. All spaces here are locally compact Hausdorff and paracompact. Since U and V are orientable n-manifolds, Poincaré duality with the extended local coefficients gives
   H_c^t(U;Λ)≅H_{n−t}(U;Λ),  H_c^t(V;Λ)≅H_{n−t}(V;Λ).
The orientation sheaf of U is trivial; use its restriction for V. Duality is natural with respect to extension by zero for the open inclusion and ordinary homology pushforward. Thus the groups vanish for t>n, and
   H_c^n(L_k;Λ)≅coker[H_0(V;Λ)→H_0(U;Λ)].                   (1)

These are standard integral Thom, open–closed compact-support exact-sequence and local-coefficient Poincaré duality facts, not an assertion of duality for the potentially singular face space itself. For the open–closed sequence see e.g. I. Moerdijk, Sheaf Cohomology lecture notes, §3.5(b), https://ncatlab.org/nlab/files/Moerdijk-SheafCohomology.pdf (the sequence follows from its displayed short exact sequence of sheaves). We only apply manifold duality to the two open subsets of a sphere. H_0 of a path component with a rank-one signed local system is its usual coinvariant group: the fiber Z modulo all transports along loops. It equals Z for trivial monodromy and Z/2 if any loop acts by −1.

## 3. The exact top cohomology
Decompose U into its open path components U_i. For each i with V∩U_i nonempty, choose any point of that intersection. The fiber generator at that point generates H_0(U_i;Λ) (possibly of order two), so the corresponding map from the H_0 group of the V component containing it is onto H_0(U_i;Λ). This is valid also when the local system on V has trivial monodromy while that on U_i does not; the map Z→Z/2 is still onto. Thus that ambient component contributes nothing to the cokernel (1). If V∩U_i is empty, it contributes exactly H_0(U_i;Λ).

The remaining U_i are precisely the connected components of L_k which are open in the entire sphere M. Indeed U_i⊂L_k is connected and is clopen in U, hence is an entire component of L_k and is open in M. Conversely if a component L' of L_k is open in M, it is closed in L_k and L_k is closed in U, so L' is clopen and connected in U and is one of its components, disjoint from V.

As the vector fibers are connected, the path components of L_k are exactly the full bundles over the components of F_k: a path in the base can be lifted via the zero section, and each vector joins its zero. On such a remaining component, the orientation local system pulls back from the base and has trivial monodromy exactly when E_k on the base component is orientable. This can be seen from the zero section deformation retraction. Equation (1) and Thom now imply the asserted Z^a⊕(Z/2)^b formula. Above degree m=n−k, (2) vanishes. Finiteness follows from the finite number of base components. This gives the whole top integral cohomology, not only its torsion.

## 4. Ambient obstructions for integral homology torsion
The universal coefficient exact sequence contains Ext(H_j(F_k;Z),Z) as a subgroup of H^{j+1}(F_k;Z), and its quotient Hom(H_{j+1},Z) is free abelian since the homology is finitely generated. Hence the torsion of H^{j+1} is exactly the Ext subgroup, abstractly isomorphic to the torsion of H_j. The vanishing above degree m gives j+1≤d−1−k, or d≥j+k+2; at equality §3 shows the torsion is precisely an elementary 2 group with rank b. A non-elementary order forces one higher dimension.

Independently, the centroid image embeds F_k into the sphere S^{d−1}, as in §1. If d−1≤j+2, embed this compact subset into S^{j+2} by an equatorial inclusion if necessary. Integral Alexander duality identifies ordinary H^{j+1}(F_k;Z) in this positive degree with reduced H_0 of the complementary open set, hence with a torsion-free group. Here Čech and singular cohomology agree by local contractibility of the compact ENR. Thus H_j cannot have torsion. This requires d≥j+4, proving the combined bound (A).

## 5. Existence at d=5 for ranks 0 and 2
For n≥2 consider the real positive-semidefinite trace-one body
   K_n = {A∈Sym_n(R): A⪰0, tr A=1}.
It has nonempty relative interior in the affine trace-one space of dimension n(n+1)/2−1 because I/n is positive definite. For a nonzero subspace W⊂R^n define the face
   F(W)={A∈K_n: range(A)⊂W}.
It is an exposed face for W proper, since tr(P_{W^⊥}A)≥0 with equality exactly when A is supported on W. For the equality statement write A=B^TB, then the trace of the indicated restriction is the sum of nonnegative squared norms on an orthonormal basis of W^⊥; equality means A vanishes on W^⊥. For W=R^n it is the full body.

Every face is of this form: any A of rank r is positive definite on its range W and lies in the relative interior of F(W), since positive definiteness is relatively open in the trace-one Sym(W) space. The unique minimal face property then applies to any relative interior point of any face. Different W's give different faces (they can be recovered as spans of the ranges of their matrices). The face dimension is r(r+1)/2−1. The map Gr_r(R^n)→F_{r(r+1)/2−1} is continuous: for nearby subspaces choose continuously varying orthonormal frames, and realize F(W) as the image of the same compact trace-one PSD body on R^r under the corresponding frame. It is then a homeomorphism by compactness and injectivity. All dimensional face spaces are therefore compact, the nonlisted dimensions empty.

For n=3, K_3 is a convex body in dimension five, its F_0 is Gr_1(R³)=RP² and its F_2 is Gr_2(R³)=RP² via orthogonal complements. Both have H_1=Z/2. This establishes the dimension-five upper for ranks zero and two.

## 6. Existence at d=5 for rank 1: the central spectral sandwich
In the five-dimensional trace-zero space Sym_3^0 take
   Q_u=uuᵀ−I/3,  for unit u∈R³,
   K=conv{+Q_u,−Q_u : ||u||=1}.
The generating set is compact, and the convex hull compact in finite dimension. It is centrally symmetric and spans the whole trace-zero space: if a traceless symmetric A is orthogonal to every Q_u under the trace inner product, then uᵀAu=0 for every unit u, so A=0. Hence it is full-dimensional with origin interior.

For any nonzero traceless symmetric exposing matrix A, with eigenvalues λ_1≥λ_2≥λ_3, the support value is max(λ_1,−λ_3). λ_1>0 and λ_3<0.
- If λ_1>−λ_3, its top eigenspace is simple: otherwise λ_2=λ_1 and trace zero gives −λ_3=2λ_1, contradiction. The face is the single Q_u for its top eigenline.
- If λ_1<−λ_3, its bottom eigenspace is simple by the symmetric argument, and the face is the single −Q_v for its bottom eigenline.
- If λ_1=−λ_3=a>0, λ_2=0 and all eigenvalues are distinct. Maximizing the linear form over the positive and negative generating copies gives precisely the two maximizers Q_u and −Q_v, with u⊥v. Over their convex hull, the exposed face is their entire segment. Conversely every pair of orthogonal lines produces exactly such an edge by taking A=uuᵀ−vvᵀ.

All generators are exposed singleton faces: for A=Q_u eigenvalues are 2/3,−1/3,−1/3, giving a unique positive maximum, and negative symmetry handles −Q_u. The two sets of generators are disjoint because Q_u=−Q_v would give uuᵀ+vvᵀ=2I/3, impossible by rank. Every proper face is contained in a proper exposed face: choose a relative interior point, expose that boundary point by some nonzero supporting linear form; the unique minimal face property includes the whole given face in this exposed face. Here the only proper exposed faces are the singletons and the above segments, whose only nonempty proper subfaces are their endpoints. Therefore there are no additional faces of dimensions 0 or 1, nor any proper higher-dimensional faces.

The extreme space is two disjoint copies of RP². The one-face space is precisely the space of ordered pairs of orthogonal unoriented lines in R³: the first corresponds to Q_u, the second to −Q_v. The segment parameterization is continuous and injective since its two endpoints are distinct and in distinct generator families. The compact ordered-pair space thus maps homeomorphically onto F_1.

Extend an ordered pair of line representatives u,v to the oriented frame (u,v,u×v). Changing the independent signs of u,v corresponds to the subgroup V_4 of diagonal sign matrices of determinant +1 in SO(3). Hence F_1≅SO(3)/V_4. The universal double covering SU(2)≅S³→SO(3) is given by unit quaternions acting by conjugation on imaginary quaternions. The preimage of V_4 is exactly {±1,±i,±j,±k}=Q_8, because its nonidentity rotations are the three π-rotations about the coordinate axes. Thus F_1≅S³/Q_8, with free finite action and simply connected universal cover, so π_1=Q_8. The commutator subgroup is {±1} (the commutator of i,j is −1 and quotient by {±1} is abelian). H_1 is its abelianization, hence (Z/2)^2.

Every dimensional face space is now compact: F_0 and F_1 have the compact models just described, F_2,F_3,F_4 are empty and the full body is the lone five-face. This explicit genuine convex body establishes the ambient-five upper at rank one.

## 7. Arbitrary rank and additional sharp families
For any compact convex bodies K,Q, every nonempty face of K×Q is a product of two faces. To check this without assuming exposedness, take a relative interior point (x,y); each coordinate lies in the relative interior of its minimal face, so (x,y) lies in that of their product, which is a face. Uniqueness gives the claimed representation. For fixed rank t, the face space is the finite disjoint union over i+j=t of the continuous injective images of F_i(K)×F_j(Q) under the face product. Each is compact when the factors' face spaces are compact, and hence clopen in that finite union. Dimensions add.

For t=k≥2 use K_3×Q where Q is a (k−2)-dimensional simplex, including a singleton at k=2. Its ambient dimension is 5+(k−2)=k+3 and the relevant face-space clopen summand is F_2(K_3)×{Q}=RP². Its H_1 contains Z/2. Along with the k=0 and k=1 dimension-five examples and (A), this proves exact d_min(1,k)=max(5,k+3) for every rank.

For arbitrary odd j≥1 put r=j+1 (even), n=r+1 and k_0=r(r+1)/2−1. In K_n from §5 the k_0-face space is Gr_r(R^{r+1})≅RP^r. Its integral H_j=Z/2 by the standard cellular chain complex of real projective space (j odd < r). The ambient dimension equals
   n(n+1)/2−1 = k_0+r+1 = k_0+j+2.
The bound (A) is attained since k_0≥2. For every k≥k_0, product with a (k−k_0)-simplex gives the same clopen summand RP^r in F_k at dimension d=k+j+2, again sharp. This also verifies actual attainment of elementary-two torsion at the equality layer in infinitely many homological degrees/ranks.

At k=0, the previous compact-face universality theorem constructs a suitable convex body in ambient j+4 with F_0 containing an embedded suspension of an RP² homotopy type as a clopen component. See T14850 compact convex face-space topology universality §5. Product with k-simplex always gives a (not necessarily sharp) upper d≤j+k+4 for some H_j torsion. No claim is made that the lower bound is always attainable.

## Scope
All statements address actual compact face-space topology, including nonexposed faces, for convex bodies in their affine ambient dimension. The top cohomology law restricts actual geometry and reveals why order-two torsion is special at the limiting ambient dimension. No claim of an unrestricted finite three-dimensional ball-trace solution is made.
