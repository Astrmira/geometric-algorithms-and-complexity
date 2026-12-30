# Explicit periodic density gap for incompatible finite ellipse orientation palettes

Fix aspect κ=a/b and a finite orientation palette with t≥2 directions, including the first reference direction. Normalize by the first ellipse's axial map A^(-1), A=diag(a,b). Let M_j=A^(-1) R_(-θ_j) A, M_1=I, so det M_j=1, and put s=κ≥1. Both operator norms ||M_j|| and ||M_j^(-1)|| are ≤s. Let Λ be the unit-spacing triangular lattice with positive basis matrix B having columns (1,0),(1/2,√3/2), and Aut^+(Λ) its oriented lattice automorphisms.

The previous arithmetic resonance theorem characterizes exact compatibility at single-direction disk-cover density. Here incompatibility gives an explicit density gap for arbitrary periodic stocks, not only Bravais lattices. Define either of the following (when positive) margins:

* for a nonresonant pair,
      Δ = dist(tr(M_2^T M_2), {tr(U^T U): U∈Aut^+(Λ)}).
* for an incompatible finite palette,
      Δ = min_{O∈SO(2)} max_{j} min_{U∈Aut^+(Λ)}
                         ||O^T M_j^T M_j O − U^T U||_F .

Here ||·||_F is Frobenius norm. The finite-palette margin is positive iff the exact Gram compatibility fails. For algebraic metric data it is computable by a finite exact catalogue (see §4). Put

    A0=3√3/2,   R=3s,   L=ceil(4(R+1)+9)+1,
    h=min(1/20, 1/(420 s L²), Δ/(4000 s³ L²)),
    ε=(h/20)².

Then every periodic point set simultaneously piercing all **closed** ellipses for the prescribed orientations has density

    ab·density ≥ 2/(3√3) + ε/[t A0 π(R+3)²].

The same holds for open ellipses. This conservative coefficient is explicit, not a sharp optimal incompatible-palette density. By translating a finite piercing stock periodically it also bounds finite parallelogram center domains; the finite-family mesh argument from the earlier gap theorem preserves a strict improvement. It is unrelated to strong ε-net minima.

## 1. Simultaneously find a good root and first-metric neighborhood

In each normalized metric M_j, the periodic point set is a unit-disk cover with the same normalized density ρ (since det M_j=1). From the established periodic Voronoi estimate let σ=A0−1/ρ≥0. Each metric has at most Nσ/ε bad cells in a fundamental period, where good means tangent slack at most ε, with the following actual local geometric consequences:
* good cells have six sides; all vertices are within h=20√ε of their unit-circumradius ideal regular hexagon;
* a good owner has distance ≥1 from all other sites in that normalized metric;
* adjacent ideal normals of neighboring good cells are matchable with discrepancy ≤8h, and the actual displacement to the corresponding neighbor is within 17h of its ideal √3-length normal;
* along a first-metric chain of ≤L good-cell edges, the endpoint is within 25hL² of a point of the initial ideal triangular lattice.
These are the previously proved radial-area/side distance inequalities.

Map all bad owner cosets from all t metrics back to first-metric coordinates, in which their count is at most tNσ/ε. Enlarge each by a radius-(R+3) disk, and work on that period quotient. If tσπ(R+3)²/ε < A0−σ (the period area per label), the union area is smaller than the whole period area and there is a point x farther than R+3 from all these bad owners. Choose a first-metric covering site p0 within one of x. It is good in every metric, and all actual sites in B_(R+2)(p0) are good in the first metric (indeed in every metric, but only the first is needed for the patch). Translate p0 to the origin.

As in the polynomial gap theorem, any site in B_R can be joined to the origin by a generic straight-segment path crossing only good Voronoi cells. Their mutually separated owners' radius-1/2 disks lie in a radius-3/2 tube along a segment of length ≤R+1. Area packing bounds the number of visited cells by 12(R+1)/π+9 <4(R+1)+9, hence ≤L. Thus every site in B_R lies within η0=25hL² of the initial first-metric ideal triangular lattice Γ=√3 O B Z² for one rotation O.

## 2. True good-cell neighbors recover a unimodular ideal basis

Consider any further normalized metric M_j. Its actual good root cell determines two adjacent outward ideal normals; choose corresponding positively ordered ideal vectors b'_1,b'_2 of length √3, forming the basis √3 O' B for some O'∈SO(2). Let w_1,w_2 be their actual neighboring site displacements in the M_j normalization. The verified neighbor estimates give ||w_i−b'_i||≤17h. The corresponding actual first-coordinate points v_i=M_j^(-1)w_i satisfy

    ||v_i|| ≤ s(√3+17h) < 3s = R,

so they have ideal first-lattice approximants ℓ_i∈Γ with ||v_i−ℓ_i||≤η0. Hence

    ||M_j ℓ_i−b'_i|| ≤ s η0+17h ≤ e0 := 42 s h L² ≤ 1/10.

The determinant of the pair (M_j ℓ_1,M_j ℓ_2) differs from A0=det(b'_1,b'_2) by at most 2√3 e0+e0² < A0/2. But det M_j=1 and (ℓ_1,ℓ_2)=√3 O B K for an integer matrix K, so its determinant is A0 times an integer. Therefore det K=1 exactly. This is crucial: rounding to a pair of mere near-lattice points does not automatically yield a basis without the determinant argument.

## 3. Explicit spectral discrepancy and finite-palette contradiction

Write

    M_j O B K = O' B + E,     ||E||_F ≤ sqrt(2/3)e0 < e0.

Since ||ℓ_i||≤3s+η0≤4s, ||K||_F≤||(√3 O B)^(-1)||_op · ||(ℓ_1,ℓ_2)||_F <6s. For a 2×2 matrix of determinant one, ||K^(-1)||_F=||K||_F by the adjugate formula. Also ||B^(-1)||_op=√2<3/2. Solve

    M_j O − O' U = E K^(-1)B^(-1),   U=B K^(-1)B^(-1)∈Aut^+(Λ),

to obtain ||M_j O−O'U||_F ≤9s e0. The two matrix Frobenius norms sum to less than 4s, since ||M_j O||_F≤√2s and e0≤1/10. Therefore both

    |tr(M_j^T M_j)−tr(U^T U)| ≤ 36s² e0,
    ||O^T M_j^T M_j O−U^T U||_F ≤36s² e0

by the standard norm difference identities, and this bound is at most 1512 s³ h L² < Δ/2.

For a nonresonant pair the first inequality contradicts its positive trace-spectral distance. For an incompatible finite palette the same first-lattice rotation O worked for every j, so the second inequality contradicts the definition of Δ. Thus the spatial-root condition in §1 cannot occur, and

    σ ≥ A0 ε/[ε+tπ(R+3)²].

Substitute ρ=1/(A0−σ) to give the asserted normalized density gap.

## 4. Finite exact computation of the palette margin, and the pairwise-compatible triple

For any O and j the Gram discrepancy minimization can be restricted to a finite catalogue of U's: choosing U=I gives an orientation-independent bound such as 2s²+2 on the discrepancy; then the triangle inequality bounds ||U^T U||_F and hence the entries of K=B^(-1) U B. Therefore a finite catalogue suffices simultaneously over O. Its distance function is continuous on the compact orientation circle, so Δ>0 precisely when no exact compatible O exists. The square of each Gram discrepancy is a constant plus two terms proportional to cos 2φ and sin 2φ for O at angle φ: expand the squared Frobenius norm and use the rotation formula for a symmetric 2×2 matrix. Partition the circle at equalities of all these finitely many expressions (permanent ties harmless). On each resulting arc the max/min expression is one fixed sinusoid, so its minimum is at a boundary or one of its stationary directions. For algebraic input all these comparisons use algebraic numbers. This makes the margin a genuine finite calculation, not an unspecified optimization oracle.

For the exact earlier three-direction example κ=(2+√13)/3, 0,±π/3, every pair is resonant at trace 10/3. For the joint palette one may take explicitly Δ=1/2 as a lower bound on its incompatibility margin. Indeed a Gram candidate with trace different from 10/3 differs in trace by at least 4/3 (the Eisenstein spectrum), so Frobenius difference is at least 4/(3√2)>1/2. Otherwise it has eigenvalues 3,1/3 and its high eigenaxis is one of the three shortest triangular axes at mutual projective separation π/3. The two actual target high axes, after any common O, have separation δ with cos²δ=13/16 and 0<δ<π/6. If both were matched to triangular high axes with projective angular errors below δ/2, the target separation could not be δ modulo π/3. Thus at least one error is ≥δ/2. For two rank-one projectors onto lines at angle ψ the squared Frobenius difference is 2sin²ψ. With eigenvalue gap 8/3 the corresponding Gram difference squared is at least

    (8/3)²·2 sin²(δ/2)= (64/9)(1−√13/4) >4/9 >1/4

(using √13<15/4). The margin really exceeds 1/2. This gives an explicit strict joint density gap even for three directions whose every separate pair reaches the single-direction optimum.

## 5. Real exact controls

The reference replay uses a genuine four-coset perturbation of a first-normalized triangular unit-disk lattice. For κ=√3 its perpendicular second normalization is exactly resonant; a sufficiently small rational angle perturbation yields a true nonresonant second metric but still a strict disk cover after small contraction. It computes both true local Voronoi cells by exact halfplane clipping, verifies the actual two selected neighboring sites, their ideal first lattice approximants, the unimodular determinant and matrix/Gram inequalities, and exact trace distance to the Eisenstein spectrum. It also checks explicit quantitative margin parameters for the three-direction incompatibility. This illustrates the quantitative compatibility mechanism in actual stocks; it does not claim the tiny universal coefficient is close to optimum.
