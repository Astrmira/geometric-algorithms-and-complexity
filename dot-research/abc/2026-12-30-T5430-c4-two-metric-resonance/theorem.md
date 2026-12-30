# True two-metric Bravais weak piercing at every aspect: resonance-distance bounds and return to baseline at large contrast

For two actual equal-area determinant-one planar ellipse metrics Q_1,Q_2, let k=exp(d(Q_1,Q_2)/2)≥1 be their contrast, and let R be the arithmetic resonance spectrum of triangular-lattice automorphism singular values established previously. Put
`Δ(k)=min_{λ∈R}|log(k/λ)|,qquad ρ_0=2/(3√3),)
and P_-(s)=(3s²+1)²/(16s³), P_+(s)=(s²+3)²/(16s).

**Theorem.** The genuine optimal Bravais lattice weak-piercing density infimum for this pair (allowing different primitive/Delaunay triangles in the two metrics) is globally bracketed, for **every** k≥1, by
`ρ_0 P_-(e^Δ) ≤ ρ_Bravais(k) ≤ ρ_0 P_+(e^Δ).`
This differs fundamentally from the single-triangle minimax m_pair(k), which may be much larger because it does not allow different metric triangles of the same lattice. The two bounding functions are equal to one at resonance. At any small resonance distance Δ they yield the uniform precise expansion
`ρ_Bravais(k)=ρ_0[1+3Δ²/4+O(Δ³)].`
The constant of the O term is absolute for Δ in a fixed small interval, independent of k or the selected resonance.

A particularly striking consequence holds also for **arbitrary** locally finite supplies:
`ρ_0≤ρ_arbitrary(k)≤ρ_Bravais(k)=ρ_0[1+O(k^{-2})]quad(k→∞).`
Thus the weak-piercing density for two actual equal-area orientations returns to the single-orientation optimum at extremely large contrast, even though every nonresonant finite contrast has a genuine strict gap by the previous arbitrary-stock classification. This does not concern the *full continuum* of orientations, for which previous work gives a strictly positive uniform gap. Common semiaxis product J multiplies physical densities by J in these formulas. The upper construction works at the stated density for closed ellipses and arbitrarily slightly above for open ellipses; the lower bounds apply to both.

## 1. Genuine metric-dependence of the primitive triangles and the lower bracket

Normalize Q_1 to the unit circle by a determinant-one affine map, with the other relative metric Q=M^T M where M is the positive square root and has singular values k,1/k. Let A_0=3√3/4, the area of an equilateral triangle of side √3 and circumradius one; its triangular lattice Λ has covolume 2A_0.

Take any actual Bravais site lattice L_phys. Every Delaunay triangle in either metric is a primitive lattice triangle: its actual metric circumscribed open disk is empty and hence its triangle interior and relative edge interiors have no lattice sites. In a lattice, if a triangle's two vectors from one vertex generate a proper sublattice (index≥2), their half-open fundamental parallelogram contains an additional lattice point. That point or its reflection in the parallelogram center lies in the original triangle, other than its three vertices (including a possible edge point), contradiction. Co-circular cells may be triangulated; the same argument holds because all chords' interiors lie in the empty open disk. Therefore each metric's chosen Delaunay triangle has area A equal to half the physical lattice covolume.

After ordering vertices and translating, represent a first primitive triangle as scaled F applied to the reference equilateral triangle, F∈SL(2,R), scaling √(A/A_0). Then the physical site lattice is that scaled F Λ, so any second primitive triangle, translated to one vertex and given consistent orientation, has basis the same scale F A^{-1} times the reference basis for some A∈Aut^+(Λ). In the second metric it therefore has actual linear part B=M F A^{-1}. It is crucial that these are allowed to be different primitive triangles. Put
 t_F=cond(F), t_B=cond(B), quad λ=largest singular value of A.
Since all determinants are one, cond(A)=λ², cond(M)=k². The factorizations M=B A F^{-1} and A=B^{-1} M F imply
 t_F t_B≥max(k²/λ²,λ²/k²),
so max(t_F,t_B)≥max(k/λ,λ/k)≥e^Δ because λ is an actual resonance value.

For each transformed reference triangle the exact multiplier of A/A_0 in its squared circumradius is the product of the three unit edge metric factors. If the affine map has condition number t (its Gram form has eigen t,t^{-1}), this product is at least P_-(t) by the three doubled-angle factorization from the previous palette theorem. Both actual metric Delaunay circumradii are ≤1 under the ellipse covering hypothesis. Therefore
 1≥(A/A_0) max(P_-(t_F),P_-(t_B))≥(A/A_0) P_-(e^Δ),
and density 1/(2A) obeys the lower bracket. This proof chooses a true Delaunay triangle in each metric of the actual lattice, not an arbitrarily fixed triangle assumed universal.

## 2. Matching quantitative upper by SVD interpolation through a resonance

Choose a nearest resonance λ attaining Δ (local finiteness and unboundedness of the spectrum suffice for existence), and an actual lattice automorphism A∈Aut^+(Λ) with singular values λ,1/λ. Its existence was proved by the Eisenstein norm construction. Write real oriented singular decompositions
 M=U diag(k,k^{-1}) V^T, quad A=L diag(λ,λ^{-1}) R^T
with U,V,L,R rotations (positive determinants allow this). Set the actual affine lattice shape
`F=V diag(sqrt(λ/k),sqrt(k/λ)) R^T.`
Then
`M F A^{-1}=U diag(sqrt(k/λ),sqrt(λ/k)) L^T.`
The two maps F and M F A^{-1} have determinant one and both have condition number exactly max(k/λ,λ/k)=e^Δ. Thus the **two actual primitive triangle shapes**, F of the reference and F A^{-1} of the reference in the same physical lattice, have their respective first/second squared circumference multipliers at most P_+(e^Δ), by the exact all-angle upper bound for three equilateral edge directions.

Choose physical lattice (s_0 F Λ) with s_0²=1/P_+(e^Δ). For the first metric, parallelogram cells generated by F's reference basis are tessellated by that primitive triangle and its point-reflection; their circumradiuses≤1. For the second metric, use the different basis F A^{-1} of precisely the same lattice (because A permutes Λ), tessellate by its primitive triangle and its point-reflection; after applying M their radii≤1. Each triangle with circumradius≤1 is covered by the three unit disks about its vertices (the barycentric squared-distance identity). Thus this actual single Bravais lattice covers both metric palettes, using potentially different elementary triangles and no unproved simultaneous Delaunay assumption. Its density is ρ_0 P_+(e^Δ), proving the upper bracket. Uniformly shrink slightly to hit all open ellipses as well.

The paired expressions P_±(e^Δ)=1+(3/4)Δ²±(1/4)Δ³+O(Δ⁴) prove the uniform expansion. At exact resonances Δ=0 both lower and upper equal the indivisible baseline, consistent with the earlier arithmetic classification. Away from resonances there is no claim of a closed formula between these bounds; the estimate is sharp to second order as Δ→0.

## 3. Unrestricted two-metric density as contrast tends to infinity

Resonance includes all actual triangular-lattice basis shears [[1,n],[0,1]], yielding
 λ_n=(n+sqrt(n²+3))/sqrt3=e^{arsinh(n/sqrt3)}, n=0,1,2,...
with λ_0=1. If λ_n≤k≤λ_{n+1}, then
 Δ(k)≤(1/2)(logλ_{n+1}−logλ_n)≤1/(2sqrt(n²+3))
by the monotone derivative of arsinh. Also n=floor[(sqrt3/2)(k−k^{-1})], which is Θ(k) for large k. Therefore Δ(k)=O(1/k) arithmetically, independent of any favorable additional norm resonances. The upper bracket from its actual Bravais construction is ρ_0[1+O(1/k²)]. The ordinary covering lower bound ρ_0 for even one metric holds for all locally finite supplies, and an arbitrary supplier can use this Bravais construction. Hence the same sandwich gives the announced asymptotic limit for arbitrary sites. It does not require assuming the Bravais lattice is generally globally optimal.

As a physical example, two fixed perpendicular ellipses of the same semiaxes product and aspect κ have midpoint contrast k=κ. They therefore admit one actual tuned lattice whose density approaches the affine-circle baseline as κ→∞, despite the same-primitive triangle multiplier growing linearly. This limiting fact is specific to the **two prescribed forms**; it does not conflict with uniform strict gap for an entire continuum of physical orientations. The two-metric finite contrast baseline equality is still iff arithmetic resonance by the earlier arbitrary-stock theorem.

## 4. Exact independent real lattice controls

The replay constructs actual triangular-lattice shear automorphisms for n=1,3,10,50,100,1000, with sqrt-eigen directions computed explicitly from the true physical shear: for A=[[1,2n/sqrt3],[0,1]], its largest singular value is λ_n, right high singular vector proportional to (1,λ_n), left high singular vector proportional to (λ_n,1). Thus the SVD interpolation formula is checked by exact algebraic matrix identities rather than numerical SVD. For k=λ_n(10n+1)/(10n), the actual same-lattice two primitive triangles are F applied to the reference basis and F A^{-1} applied to it. Twelve independent exact physical metric radius-product calculations for those triangles agree with their actual affine Gram matrices and lie between the relevant P_- and P_+ exact bounds. The selected basis matrices differ, are related by the actual integer automorphism of Λ, and are not two different stocks.

Separately, for declared physical contrasts k=2,3,4,10,50,100,1000 the replay finds the adjacent true resonance norms bracketing N_*=(3/4)(k−k^{-1})². It uses the standard Eisenstein norm criterion (inert primes p≡2 mod3 have even exponents, from the same prime factorization proof used earlier) and exact rational square-root intervals to bound e^Δ with uncertainty <10^−37, hence to give certified Bravais density intervals. At k=1000 the adjacent resonance norms are 749968 and 750001, and the dimensionless multiplicative density excess interval is approximately [2.0833239815·10^−12,2.0833262963·10^−12]. At k=2 the excess interval is [0.01487352,0.01637704]; near each resonance the bracket tightens to second order. These numerical displays are backed by exact rational bounds; the asymptotic theorem is proved using the explicit resonance shear sequence and does not need empirical distribution estimates for the norm pairs.

The overall optimal nonresonant density for unrestricted supplies at each fixed large k is still unknown; the present result supplies asymptotically tight baseline behavior and sharp second-order behavior within the Bravais class, with exact equality at the arithmetic resonances already resolved.
