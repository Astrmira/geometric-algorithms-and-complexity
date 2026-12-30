# Exact arithmetic resonance of fixed ellipse orientation palettes at unit-disk optimal density

Fix a planar ellipse semiaxes a≥b>0, aspect κ=a/b. For a finite set of allowed axial directions, ask for weak piercing of all closed translates in these directions by periodic point sets (finite unions of arbitrary lattice cosets). Each direction alone has sharp infimal density 2/(3√3 ab). This result characterizes when that density is simultaneously attainable for two orientations, when a strict positive density gap is forced, and exhibits three pairwise-compatible directions that are not jointly compatible. For open ellipses, "attainable" means their infimum, since contracting the entire piercing lattice slightly preserves strict coverage in every finite allowed orientation.

## 1. Normalization and equality rigidity

Normalize the first ellipse to the unit disk by A^(-1), A=diag(a,b), after rotating coordinates so its axes are horizontal/vertical. A different axis at angle θ has unit-disk normalization related to the first by

    M(θ)=A^(-1) R_(−θ) A,    det M=1,

with trace

    tr(M^T M)=2+(κ−κ⁻¹)² sin²θ.

The normalized optimal unit-disk cover density is 2/(3√3). The preceding Voronoi-cell equality proof shows that a periodic unit-disk cover attains this density only when it is a true translated/rotated triangular lattice of nearest distance √3. More generally the preceding near-optimal compactness argument is applicable to any fixed finite set of rotations, not only the full continuum: if a sequence of simultaneous periodic covers approaches the single-direction optimal density, normalize the first direction, root in an increasingly good Voronoi patch and take the local distance-function limit. It is a unit-radius triangular cover, and for each further specified direction closed coverage passes to the limit (choose a point in each fixed compact ellipse and take a limit). Thus **the infimum equals the single-direction optimum iff one rotated triangular lattice in the first normalization maps to a triangular lattice in every further normalization**. If this compatibility fails there is a strictly positive density gap for periodic stocks, not just nonattainment. The proof gives no quantitative sharp gap for specific palettes.

For convenience let Λ be the triangular lattice identified with the complex Eisenstein ring Z[ω], ω=e^(iπ/3). Its scale √3 for disk covering is irrelevant to linear automorphisms.

## 2. Arithmetic spectrum for a pair

There exists a rotation O with M O Λ another rotated triangular lattice iff M ∈ SO(2) Aut^+(Λ) SO(2). In two dimensions positive determinant-one matrices are SO(2)-double-equivalent iff their two singular values agree, equivalently iff tr(M^T M) agrees; this follows directly by singular value decomposition with positive oriented orthonormal bases. Here Aut^+(Λ) consists of orientation-preserving lattice automorphisms.

Write U∈Aut^+(Λ) as the real-linear complex map U(z)=u z+v conjugate(z), u,v complex. Its determinant is |u|²−|v|²=1 and tr(U^T U)=2(|u|²+|v|²)=2+4|v|². If U(1)=P∈Z[ω], U(ω)=Q∈Z[ω], solve

    u=(Q−P conjugate(ω))/(ω−conjugate(ω)),
    v=(Pω−Q)/(ω−conjugate(ω)).

Both numerators are Eisenstein integers, denominator d=2ω−1=i√3 has norm 3. Therefore N=3|v|² is a nonnegative integer representable by the Eisenstein norm n(x,y)=x²+xy+y², and N+3=3|u|² is also such a norm. Conversely if N,N+3 are Eisenstein norms, choose V,W∈Z[ω] with those respective norms. Reduction modulo d gives F3 with ω↦−1: multiplication by d on the integer basis has determinant 3, and the displayed map into F3 has kernel containing d. The norm modulo 3 is the square of this residue. Since the two norms differ by 3, residues of V,W have equal squares; if they are nonzero, change the sign of W if necessary so W+V≡0 mod d, and if they are zero this is automatic. Define P=(W+V)/d ∈Z[ω], Q=Pω−V. The real-linear map with images P,Q then has u=W/d, v=V/d, determinant 1, hence is an actual orientation-preserving lattice automorphism. This proves the exact spectrum

    {tr(U^T U): U∈Aut^+(Λ)}
      = {2+4N/3 : N≥0, N and N+3 both Eisenstein norms}.

Consequently for any angle θ modulo π, simultaneous optimal density for the two ellipse directions holds if and only if

    N=(3/4)(κ−κ⁻¹)² sin²θ

is an integer and both N,N+3 are values of x²+xy+y². In the resonant case choose the SO(2) double equivalence above to obtain a true physical lattice attaining the density for closed ellipses; contraction of lattice spacing gives the open-ellipse infimum. In other cases the positive periodic gap follows from §1. When κ<√3, every two distinct projective directions are nonresonant, since 0<N<1. For κ=√3, orthogonal directions resonate at N=1, besides duplicate directions N=0. In particular this spectrum is genuinely discrete even though ellipse rotations are continuous.

## 3. Exact finite catalogue for an arbitrary finite palette

In a fixed Euclidean basis let B have columns (1,0),(1/2,√3/2). Every triangular lattice automorphism is U=B K B^(-1), K∈SL₂(Z). For any further normalization M_j, if T_j=tr(M_j^T M_j) then only integer matrices K with |Kᵢⱼ|≤sqrt(3 T_j) need be enumerated (condition number of B is √3 and Frobenius norm of U is sqrt(T_j)). Retain their Gram matrices U^T U of trace T_j. If M_j is orthogonal it imposes no condition; otherwise the two eigenvalues are distinct. One must have a **single** orientation O satisfying

    O^T M_j^T M_j O ∈ {U^T U : tr(U^T U)=T_j}

for every j. This criterion is necessary and sufficient: equality of Gram matrices implies M_j O U^(-1) orthogonal with positive determinant. For any one nonorthogonal M_j and every retained Gram matrix, matching its oriented eigenbasis gives at most two choices O (differing by sign, which is a lattice symmetry). Check this finite list against all other Gram catalogues. Thus for algebraic aspect/rotation data this is a finite exact comparison procedure; if all M_j are orthogonal the answer is automatically yes. It does not assert that an optimum above this density is computable by the same catalogue.

## 4. A genuine pairwise-compatible but jointly-incompatible three-direction family

Take

    κ=(2+√13)/3,    directions {0, +π/3, −π/3}.

Then κ−κ⁻¹=4/3 and every pair of distinct projective axes has sin²(angle difference)=3/4. Therefore N=1 for every pair. Both 1 and 4 are Eisenstein norms, so each pair attains optimal density separately.

To see incompatibility of the full palette without relying on an enumeration guess, take any U with tr(U^T U)=10/3. The three original shortest axial unit vectors are e_1,e_2,e_1−e_2, where e_1=(1,0), e_2=(1/2,√3/2). Their squared transformed lengths k,l,m are positive Eisenstein norms. From the Gram matrix of this basis, tr(U^T U)=2(k+l+m)/3; hence k+l+m=5. A positive Eisenstein norm cannot equal 2 (modulo 3 its residue is 0 or 1), so the only side-square multiset is {1,1,3}. The eigenvalues of U^T U are 3,1/3; the original shortest vector of square length 3 is therefore precisely a high-eigenvalue axis. Thus in every N=1 compatibility the high singular line of the normalization must align with one of the three shortest lattice axes, which are separated by π/3 modulo π.

For the actual M(±π/3) in the first normalization their Gram matrices have diagonal difference 2√13/3 and off-diagonals ∓√3/3. The high eigendirections have angles ±φ with respect to the initial horizontal axis, where 0<2|φ|<π/4 because tan(2|φ|)=√(3/13)<1. Their difference is nonzero and less than π/3, so cannot align both with axes of any single rotated triangular lattice. Thus the triple has a strict positive periodic density gap by §1, although every pair attains the original value. All directions and semiaxes here are explicit algebraic geometric parameters. This is a compatibility failure, not a claim about every family of three directions.

## 5. Actual independent controls

The exact replay enumerates all bounded integer automorphisms in a nontrivial trace window, computes their real Gram matrices and compares the traces against independent Eisenstein norm pairs with explicit norm-to-automorphism reconstruction. It physically constructs the resonant two-axis triangular lattices for actual κ and all three pairs of the counterexample using algebraic right eigenvectors of the normalization matrix; both normalized metric triangles have actual unit circumradius and empty interior (unit disk exact tiling cover), and actual coordinates and translated lattice-point distances are verified. The joint incompatibility is checked by the explicit exact high-eigenline projectors, not floating principal-angle comparison. No protected historical novelty is asserted.
