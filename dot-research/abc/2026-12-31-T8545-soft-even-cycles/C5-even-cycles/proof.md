# Explicit analytic inserted family of all even repair-overlap cycles in true 3D ball geometry

**Theorem.** For every integer m≥3 and every finite n≥2m+2, there exist n actual rational 3D points in affine/cospherical general position whose generalized 4D norm-lift maximal-repair-star overlap graph contains an INDUCED cycle of length 2m. The stars are minimal noncap triangles with exactly two indispensable repair labels. This is a strict geometric construction, not an abstract graph or an optimization guess. It is stronger than the previous one-off rational six-cycle, and does not claim the whole graph must be the cycle after arbitrary generic perturbation. It neither requires nor proves a no-safe-five H16 counterexample.

## Analytic base configuration in physical chart coordinates

Put δ=π/m, h=1/5, ρ=2/5, θ_i=2πi/m (cyclic indices modulo m). In actual physical R³ use
    a=(0,0,1), e=(0,0,−1),
    A_i=(ρ cos θ_i, ρ sin θ_i, −h),
    B_i=(ρ cos(θ_i+δ), ρ sin(θ_i+δ), +h).
This is an intentionally symmetric, sometimes degenerate base, not yet the final GP stock. Work with true convex norm lifts (p,||p||²), not arbitrary free 4D points. Both leaf rings have squared norm ρ²+h²=1/5, and the two axial labels have squared norm1. The target maximal missing triangles and cores are
    S_i={a,A_i,A_{i+1}}, R_i={e,B_i};
    T_i={e,B_i,B_{i+1}}, U_i={a,A_{i+1}}.
For each target verify its five-label W=S_i∪R_i (respectively T_i∪U_i) is an affine basis and every other base point has strictly positive barycentric coordinates on the three-label S/T and strictly negative coordinates on its two-label R/U. These are exactly the sufficient maximal-star sign conditions proved in the separate six-cycle theorem: all facets omitting a positive label are true supporting facets, every proper subset of the missing triangle is a true cap, each outside x produces the actual Radon partition S versus R+x, and any actual opposite support missing a repair r would have strictly negative λ_r from its outside W contribution with no positive coefficient to cancel, hence cannot meet conv S. Thus the repair core is exactly R and every support is R+x. We repeat the exact sign computation next, before any GP perturbation.

## Exact barycentric proof for every m, all exterior points, wrap included

Rotate the physical xy plane so B_i is at angle0 and the two A endpoints of W=S_i∪R_i are at angles −δ,+δ. Write c=cos δ (c≥1/2), s=sin δ>0. In the affine (z,||p||²) layer-coordinate plane, aggregate the two A coefficients as a single λ_A. The four layer points are (1,1), (−1,1), (−h,1/5), (+h,1/5), whose unique homogeneous affine relation is proportional to (h,−h,1,−1) for labels (a,e,A,B). They affinely span the plane. In a potential affine dependence on the five W labels, the aggregate coefficients must equal τ(h,−h,1,−1). Its xy first coordinate is ρ(c−1)τ, so τ=0; the second coordinate then forces the two individual A coefficients zero since their aggregate is already zero and s>0. Thus the five lifted W labels are an affine basis (nonzero determinant), despite possible degeneracies of the whole symmetric stock.

For any other A_j, let its wrapped principal angle relative to B_i be φ∈(−π,π]. As j is neither i nor i+1, |φ|>δ. Its layer coordinates give particular aggregate solution (0,0,1,0) plus τ(h,−h,1,−1). The xy first coordinate gives
    ρ cos φ = ρ[c+(c−1)τ],
    τ=(c−cos φ)/(1−c)>0.
Thus λ_a=hτ>0, λ_e=−hτ<0, λ_B=−τ<0. The aggregate λ_A=1+τ=(1−cos φ)/(1−c), and the difference of the two A coefficients is sin φ/s up to the fixed choice of endpoint ordering. They are both strictly positive iff λ_A>|sin φ|/s. For sin φ≠0, this is the inequality |tan(φ/2)|>tan(δ/2), true since |φ|>δ; for sin φ=0 the difference is simply zero and λ_A>0. This exhausts all same-layer exterior points including wrap across the cyclic cut.

For any other B_j, j≠i, its wrapped principal angle ψ has |ψ|≥2δ>δ. Its layer coordinates give aggregate (0,0,0,1)+τ(h,−h,1,−1). The xy first coordinate solves
    ρ cos ψ = ρ[1+(c−1)τ],
    τ=(1−cos ψ)/(1−c)>1.
Then λ_a>0, λ_e<0, λ_B=1−τ<0, λ_A=τ, with A coefficient difference sin ψ/s. Both A coefficients are strictly positive by the same half-angle inequality (or zero-difference argument). This checks every opposite-layer exterior point. These two cases exhaust all other base points because a and e are already in W.

The transformation rotating xy by δ and reflecting z sends a↔e, A_i→B_i, B_i→A_{i+1} and is an isometry of the chart preserving true norm lifts. It sends W_Si to W_Ti with positive and negative label types exchanged as desired. Thus all T_i bases are also nondegenerate and all their exterior signs strict, with no omitted cyclic-wrap case.

## One exact common insertion point

Take physical chart origin p=(0,0,0) with norm-lift (0,0,0,0). For W_Si, let L=λ_A+λ_B. Its norm-square coordinate and affine sum equation yield (λ_a+λ_e)+(1/5)L=0 and λ_a+λ_e+L=1, so L=5/4. Its rotated xy coordinates zero give λ_B=−c λ_A, λ_A=L/(1−c)>0, and both individual A coefficients are λ_A/2>0. Its z coordinate zero gives
    λ_a−λ_e = h L(1+c)/(1−c) = (1/4)(1+c)/(1−c) ≥ 3/4.
Since λ_a+λ_e=1−L=−1/4, this implies λ_a>0 and λ_e<0 strictly. λ_B<0 already. By the symmetry above the same origin belongs to every strict T_i chamber also. No pole or boundary limit is involved; this is an actual physical point in a common OPEN insertion chamber.

## Rational physical GP and induced overlap

The finite system of basis nonzero determinants and strict signs established above is open in all original physical chart coordinates (barycentric coordinates are continuous while the basis determinant stays nonzero). Generic arbitrarily small rational perturbations of every base point therefore preserve these signs, and the strict common insertion chamber still contains the fixed chart origin. Avoid the finitely many vanishing physical affine determinants (four labels) and norm-lift affine determinants (five labels). Each is a nonzero polynomial in the corresponding free physical coordinates, as witnessed, e.g., by generic moment-curve chart points or by the nontrivial linear/quadric dependence of a newly varied row; their joint complement is open dense. Rational perturbations satisfying all signs and GP exist. Additional distinct rational chart points can be chosen anywhere sufficiently close to origin, preserving the strict signs of every W. Inductively avoid the finite affine and norm-lift polynomial degeneracy sets for each insertion. This constructs genuine GP physical points for every finite n≥2m+2, without needing to assume a generic spherical-projection or visual approximation from an actual non-GP stock. If a sphere interpretation is wanted, inverse stereographic lifting is an exact positive-row-scaled projective transform of the physical norm lift and already has GP as checked.

For these actual maximal repair stars, overlap means disjoint missing triangles with mutual core containment, equivalently sharing a supporting facet. Same-type S_i,S_j share a so cannot overlap, likewise T_i,T_j share e. For S_i versus T_j, R_i⊂T_j iff i=j or i=j+1, and U_j⊂S_i iff j=i or j=i−1; these are exactly the same two cyclic choices. Thus each S_i is adjacent among the specified vertices to precisely T_{i−1} and T_i, and each T_i to S_i,S_{i+1}. This is the induced 2m-cycle. No assumption on additional maximal stars or the rest of the graph is needed.

## Independent exact physical controls

Constructed actual rational GP control stocks by a small rational perturbation of the explicit chart coordinates and optional rational insertions in the origin chamber, for m=3,4,5,6,7 with n=16 (cycles 6,8,10,12,14), and m=8,9,10 with the minimal stock sizes n=18,20,22 for this family. All constructions succeeded at first exact attempt. An independent Leibniz determinant integer kernel (discovery uses fraction-free elimination) verifies for each stock all affine/lift ranks, every star exterior barycentric determinant sign AND every origin sign, all actual generalized 6-set Radon partitions, faces, complete B true-edge missing triples, their cores, all shared-star facets and whole actual overlap graph. The designated cycle is induced exactly as proven. In these eight specific controls the whole graph's girth happens to be exactly the designated cycle length; the theorem requires only the induced cycle, not preservation of whole-graph girth under arbitrary insertion.

Controls total 24,320 physical affine determinants, 72,246 actual rank-five norm-lift determinants, 171,977 actual six-label Radon sets, 6,840 strict exterior star barycentric signs, and 520 exact strict origin chamber signs. Ordinary safe-five counts for m3..7 n16 are 368,393,301,330,719 respectively: all explicit controls are NOT no-safe-five H16 counterexamples. Larger n18,20,22 controls also have many ordinary safe fives. Raw 84,145 bytes SHA256 d4f60e0115794e3fcd181b125f9897cb9871615f59d93759b9181344dcb75040; replay 19,638 bytes SHA256 925adb56f99e7cd0779a0bdc306ccc7003a5312867b34a4c668fa638c75781d2. Reproduce with Python standard library verifier (numeric cos/sin appear only in optional construction, never certificate): python -B verify.py manifest.json.
