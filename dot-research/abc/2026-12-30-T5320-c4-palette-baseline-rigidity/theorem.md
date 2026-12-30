# Equality at the ordinary circle-cover density for arbitrary equal-area metric palettes; a pairwise-resonant but jointly incompatible three-metric stock

This strengthens the two-metric Eisenstein resonance/gap theorem to any nonempty palette P of determinant-one positive definite planar forms. Consider weak piercing of all translates of every actual ellipse {x:x^T Q x≤1}, Q∈P (or their open versions). All have area π, and a common physical area rescaling is allowed. Point supplies are arbitrary locally finite sets.

**Theorem (complete equality classification).** The unrestricted lower-density infimum is the single-orientation optimum ρ_0=2/(3√3) **if and only if** there is one Bravais lattice which is individually optimal for every metric Q∈P. Equivalently, after choosing Q_0∈P and mapping it to the circle, there is one rotation of the reference triangular lattice whose image under every relative metric square root is again a triangular lattice of the same covolume. If this common lattice does not exist there is a strictly positive density gap, witnessed by a finite subpalette, regardless of the size of P and without assuming supplies periodic. The proof is quantitative for a fixed finite obstruction and uses actual primitive triangles and the finite-window area argument. It does not claim the exact density value in incompatible cases.

In particular pairwise common-optimal compatibility is **not** sufficient. The concrete three actual forms below all have pairwise resonance at k=√3, so each two-form weak piercing density equals ρ_0. Nevertheless the three-form family has strictly larger unrestricted density, with an explicit certified primitive triangle margin.

## 1. Closed feasible orientation sets and a uniform primitive triangle margin

Choose Q_0∈P and normalize it to I via the determinant-one coordinate transform Q_0^{1/2}. Replace every other form by its corresponding relative form Q. The reference triangular lattice Λ has side √3, area A_0=3√3/4 per elementary triangle, covolume 2A_0. As proved in the resonance theorem, a single individually optimal lattice for Q_0 must be a rotation of Λ (up to translation), because equality in the circle Delaunay area bound forces every triangle equilateral.

Let F range over the determinant-one linear automorphisms of Λ. Every primitive triangle of its point stock, after choosing ordering and translating one vertex to 0, is F applied to a fixed equilateral triangle of area A_0. With the three reference unit edges u_i, its actual squared circumradius after a lattice orientation θ and metric Q is
 R²(Q,θ,F)=∏_i (u_i^T F^T R_θ^T Q R_θ F u_i).
The area is A_0 in every determinant-one physical normalization, so product = radius², exactly as in the earlier triangle theorem. For each metric define
 γ_Q(θ)=min_{F∈Aut^+(Λ)} R²(Q,θ,F)−1.
This is nonnegative by the Euclidean triangle area bound.

The minimum is over a finite sufficient set, uniformly in θ for a fixed Q. Put K_Q≥1 its square root's largest singular value. The candidate F=I has all-orientation multiplier≤P_+(K_Q²) by the equilateral angular product formula. On the other hand if F has largest singular λ, then cond(Q^{1/2} R_θ F)≥(λ/K_Q)² by submultiplicativity, so as λ grows, its multiplier≥P_-(max{1,(λ/K_Q)²}) tends uniformly to infinity. There are only finitely many triangular-lattice automorphisms of bounded norm (integer basis matrices with bounded entries). Thus after a finite cutoff the best primitive triangle multiplier is the minimum of finitely many continuous functions on the orientation circle, and γ_Q is continuous.

Its zero set C_Q consists exactly of the lattice orientations compatible with individual optimal covering in Q. Indeed a radius-one primitive image triangle of area A_0 must be equilateral and its edges generate the entire transformed lattice, which is then triangular with the correct covolume and covers optimally. Conversely an individually optimal transformed Bravais covering must be equilateral triangular, hence has such a primitive triangle. This equivalence is about actual physical lattices and all translations, not an abstract shape-product criterion without realization.

C_Q is closed in the compact orientation circle. A common lattice exists exactly if ∩_{Q∈P} C_Q is nonempty. If that intersection is empty, compactness gives a finite subfamily Q_1,...,Q_m (with the base Q_0 still included for the covering argument) whose orientation sets already have empty intersection. Continuity yields the strictly positive uniform margin
`η=min_θ max_{1≤j≤m} γ_{Q_j}(θ)>0.`
For every lattice orientation θ, some j (depending on θ) has **every** actual primitive triangle of that oriented ideal lattice of metric radius squared≥1+η. This is stronger than finding a single incompatible triangle, and it is the precise margin required for nonperiodic stocks. Neither finiteness nor boundedness of the entire palette is required; the finite obstruction is enough.

A common lattice, if it exists, covers every metric at exact ρ_0, or arbitrarily close above ρ_0 for open queries by uniform lattice shrink. One chosen metric already enforces ρ≥ρ_0 by the ordinary planar Delaunay area bound. We next prove the strict density lower in the other case.

## 2. Explicit gap by first-metric good patches and all finite obstruction metrics

Take the obstructive finite subfamily as above, and set K=max_j K_{Q_j} and G_D=1+3(2^D−1), using
 R_*=2K+3,quad D=ceil(6(R_*+4)),quad C_D=2D²+11D+9,
 E_* = min(1/(100K),η/(100K)),quad ε=(E_*/(2 C_D))².
These are the same conservative parameters as the preceding nonresonant-pair finite-window theorem; η here is the positive uniform primitive margin of Section 1. They give E=C_D sqrt ε=E_*/2, small enough for all its patch/primitive perturbation bounds.

Work in the fixed Q_0-normalized physical plane, so all areas and site counts in this proof are in the same coordinates. Form its Delaunay triangulation T_0, and for each Q_j form the separate true Delaunay triangulation in that metric's circle normalization, pulling it back to the same physical coordinate plane as T_j. All are locally finite simplicial tessellations using the actual supplied sites (triangulate degenerate empty co-circular cells); every physical triangle has area≤A_0 by metric covering and determinant one. T_0's physical edges have length≤2, and T_j's physical edges have length≤2K_Qj≤2K. Declare good the triangles of area≥(1−ε)A_0.

Consider a T_0 root triangle whose entire dual radius-D ball is good. The exact quantitative development proof of the preceding packet supplies an actual patch corresponding to the ideal side-√3 triangular patch, with vertices within E of ideal lattice vertices and actual outer boundary outside the disk of radius R_*−E about the ideal circumcenter, in the local alignment coordinates. Its path consistency follows from disjoint actual face interiors, ideal incenter separation, and adjacency correspondence; it is a genuine simplicial patch with no extra sites. The alignment specifies a physical lattice orientation θ.

Choose a metric j satisfying γ_Qj(θ)≥η from Section 1. Any T_j triangle touching that root has all vertices within physical distance 2K+1+E of the ideal circumcenter, hence in the represented first-metric patch. They correspond to ideal lattice vertices within E. **If that T_j triangle is good**, then the ideal lattice triangle's area differs by at most 4KE+2E²<A_0/4, hence must be the positive integer multiple A_0 of the reference lattice triangle area, so it is primitive. Under the Q_j square-root transform its ideal edge lengths differ from those of the actual T_j triangle by ≤2KE. Since the actual circumradius is ≤1 in its own metric, its actual edge lengths ≤2 and area≤A_0, the multiplier product in the ideal primitive triangle is ≤27+675KE (the squared-length product bound from the preceding packet). Its ideal metric radius² is thus ≤1+25KE<1+η, contradicting γ_Qj(θ)≥η. No Delaunay assertion about ideal triangles is assumed. Consequently every T_j triangle touching this wholly good first root must be bad for at least this one metric j; all other metrics may have good triangles there. The obstructing metric can vary with the root orientation.

Now let Ω be a compact convex physical window in the fixed Q_0 coordinates, N its number of sites, Ω_in=Ω⊖B(C) with C=max{2(D+1),2K}. For each of the m+1 physical triangulations consider all its triangles having all vertices within Ω, at most 2N faces by planar incidence. They cover Ω_in. Let B_j count bad triangles in these collections. In every case
 ε A_0 B_j ≤2 A_0 N−|Ω_in| = L,
because all faces have area≤A_0, bad faces lose at least εA_0, and summed face area covers Ω_in. This bound makes no assumption about the counts near the window's boundary.

Every point x∈Ω_in away from tessellation edges has a containing first-metric triangle. If its D-ball meets a bad first triangle, that bad triangle is among the Ω-vertex collection (diameter≤2 along a chain). There are ≤G_D B_0 such first triangles. Otherwise one of the obstructing metric triangulations T_j has a bad triangle containing x, by the local margin argument. Its vertices are in Ω since its physical diameter≤2K. Therefore
 |Ω_in|≤ A_0(G_D B_0+Σ_{j=1}^m B_j) ≤ (G_D+m)L/ε.
This gives the finite physical lower inequality
`2 A_0 # sites(Ω)≥|Ω⊖B(C)|·(1+ε/(G_D+m)).`
Taking growing convex windows proves the strict density gap ρ≥ρ_0(1+ε/(G_D+m)). For the original physical dimensions with common semiaxis product J, multiply physical density by J. All affine normalizations apart from the initial common scale have determinant one, and the erosion loss is an area loss in bounded-aspect expanding windows. This proves the stated iff classification, including infinite palettes by the finite obstruction argument.

In particular a nonconstant continuous path of distinct actual shape metrics cannot share a common optimal triangular lattice with its base shape: at one fixed orientation the compatible relative metric forms A^T A of bounded norm are discrete (integer automorphisms on a fixed lattice), while a nontrivial continuous image is not discrete. Alternatively if the image contains a nonresonant pair the preceding pair theorem already gives a gap. The general theorem also captures compatibility obstructions when all pairs are individually resonant.

## 3. Explicit three actual forms: all pairs optimal, triple incompatible

Set
 Q_0=I,quad Q_1=diag(3,1/3),quad Q_2=R_φ Q_1 R_φ^T,
where sinφ=√3/4, cosφ=√13/4, so 0<φ<π/6. Equivalently
 Q_2=[[5/2,√39/6],[√39/6,5/6]].
All three determinants equal one, and for each of the three distinct pairs tr(Q_i^{-1}Q_j)=10/3, corresponding to pair contrast k=√3, hence Eisenstein resonance N=1 (norms 1,4 both represented). Each of the three two-form weak-piercing optimizations therefore has density exactly ρ_0, realized by a genuine lattice, not merely by pairwise feasibility of labels.

However a common optimum is impossible. For the resonant contrast k=√3, any lattice automorphism from the preceding classification has complex integer numerators U,V with norms 4 and 1, respectively. In the Eisenstein ring all norm-one elements are the six units, and the norm-four elements are precisely twice those six units (this also follows directly by solving a²+ab+b²=4). Thus U=2ε,V=ζ for units ε,ζ, and U+V≡0 modδ implies ζ/ε≡1 modδ, since the residue field is F_3 and 2≡−1. The units congruent to 1 have arguments 0,2π/3,4π/3. For the complex linear map A(z)=u z+v conjugate(z), its squared norm on angle θ is |u|²+|v|²+2 Re(u conjugate(v) e^{2iθ}); the high metric direction is θ=(arg v−arg u)/2. We have just proved that it lies along one of the three unoriented axes of a triangular lattice (0,π/3,2π/3). The converse directions are all possible by the lattice rotations. Hence an optimal common triangular lattice with Q_0 and Q_1 must have one edge direction exactly 0 mod π/3; with Q_0 and Q_2 it must have one edge direction exactly φ mod π/3. Since φ is not a multiple of π/3, these conditions are incompatible.

We can even give the explicit η used in Section 2 for this triple. For any oriented triangular lattice, at least one of the two prescribed high directions 0,φ has distance ≥φ/2 from its nearest lattice edge direction modulo π/3 (triangle inequality on this orientation circle, whose period is π/3). Choose that Q_j. For a primitive triangle's affine matrix F, let S=(FF^T)^{-1}. Its eigen shape parameter λ is one of the resonance values. If λ=√3 then S, being the Gram of the inverse lattice automorphism, has high direction along some lattice edge. Its angular discrepancy with the chosen Q_j is thus at least φ/2 modulo π. The relative SPD trace for those two same-eigenvalue forms is
 tr(S^{-1}Q_j)=2+(3−1/3)² sin²(angular discrepancy)
 ≥2+(64/9) sin²(φ/2)>7/3,
because sin²(φ/2)=(4−√13)/8>3/64 (using √13<29/8). Its large eigenvalue is therefore > (7+√13)/6>7/4. Consequently the actual primitive triangle multiplier is ≥P_-(7/4).

If the primitive map has λ≠√3, the next resonance N is either 0 or at least 4: N=2 cannot be an Eisenstein norm (mod 3), and N=3 would require norm 6, which is not represented (finite check |a|,|b|≤4 suffices by Norm≥(a²+b²)/2). At N=0 (λ=1), the relative transformed shape parameter is at least 3. At N≥4 it is at least λ²/3≥(11+4√7)/9>7/4 by the condition-number inequality. Thus for the chosen metric j the primitive radius² is ≥P_-(7/4) in every case. We obtain the explicit uniform margin
`η=P_-(7/4)−1=4617/21952>0.`
With K=√3 in Section 2, this gives a fully certified strict quantitative density gap for the actual triple, despite every pair having density exactly ρ_0. It is an explicit higher-order metric compatibility phenomenon, independent of the eight-point pair-trace problems.

## 4. Independent exact real controls

The replay first establishes the exact algebraic input forms, verifies all three pairwise relative traces 10/3, and constructs a separate actual lattice basis for each pair. For the first pair it uses the triangular basis L and its actual automorphism [[1,1],[-2,-1]] (whose real Euclidean matrix is [[0,1/√3],[-√3,0]], Gram Q_1). For the second it rotates L by φ. For the third, normalize by Q_1^{1/2} and rotate the triangular lattice with cosθ=√3/4,sinθ=√13/4 so that the relative high direction aligns. In each pair, six independent actual physical metric circumcenter solves (two per pair, using the respective primitive triangles) give radius²=1 exactly. The lattice covolumes are each 2A_0 (all transformations have determinant one).

Then the replay enumerates the six norm-one and six norm-four elements and all congruent pairs, yielding 18 actual automorphisms and exactly the three declared physical Gram directions, with Q_2 incompatible with Q_1's edge-orientation class. It finally evaluates the explicit η margin using exact arithmetic in Q(√3,√13). For ten distinct rational tan-half-angle lattice orientations, an obstructing metric is selected by exact high-direction relative trace tests. In that actual chosen metric, the replay evaluates true physical squared circumradii for all 308 primitive triangles generated by determinant-one integer matrices with entries in [−5,5], for 3080 exact controls. Every one is at least 1+4617/21952. These finite real geometry checks corroborate the uniform orientation and arbitrary-primitive analytic proof above; they are not used to assume that a finite collection represents all orientations or all primitive triangles.

The unrestricted baseline classification is exact for arbitrary palettes. This theorem does not compute the optimal value in the noncompatible cases and does not extend the prior near-palette overall exact Bravais optimum to arbitrary large palettes.
