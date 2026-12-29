# Logarithmic-bit strengthening of the quartic and rotated quintic trace-palette lower bounds

Both near-isotropic palette lower bounds admit O(log n)-bit rational sites and polynomial strict power clearance. This is a finite-precision result for complete/heavy trace preservation, not a lower bound on the size of a point epsilon-net.

## Polynomial-height unique subset sums

Fix h=4 or 5 and m≥h. By Bertrand's postulate choose a prime m<p<2m (in particular p>h). Let B=hp and, for 1≤i≤m, form the positive integer
    A_i=Σ_{j=1}^h (i^j mod p) B^{j−1}.
It is less than B^h=O_h(m^h). The A_i are distinct because of their units digits. Every two distinct h-element subsets have unequal sums of A_i: no digit carries occur since h(p−1)<B. Therefore equality would give equality of power sums through h modulo p. Newton's identities in F_p recover all h elementary symmetric functions (each of 1,...,h is invertible), hence the same monic polynomial of degree h with those roots. The selected residues are distinct and 1,...,m inject into F_p, so the subsets would be identical. This is an elementary deterministic construction using integer powers modulo p, not exponential superincreasing coordinates.

Sort A_i physically and denote A=max A_i. All gaps and all unequal h-element sum differences of x_i=A_i/L are at least g=1/L. Here L is polynomial in m, so g≥m^(-C_h). Sorting does not change the sum property or the availability of heavy root windows.

## Coaxial h=4

In c4-quartic-complete-trace-palette-theorem.md replace the binary bases by x_i=A_i/(4A), g=(4A)^-1. Thus x_i≤1/4. Use η=g⁸, τ=g¹², and E=g²⁰ (or smaller), Δ=E⁶. Every step of that proof depends only on the gaps, distinct four-element sums and x_i≤1/2. Specifically the four-site inverse norm bound becomes K=16g^-3, error bounds e0≤τ and e1≤7τ, and confinement radius ≤64g⁵<g/8. The full-trace strict witness margins in feature scores are at least η−15τ>η/2 and the physical power margin (normalized X²+ρY²+AX+BY+C) is strictly greater than 2Δη=2g^128. The metric windows have separation at least (E³/2)(g−128g⁵)=Ω(g^61). These are inverse powers of m.

All q positions have denominator at most 2L^64: the local rational circle argument is E(x_i±τ) with denominator L^32. The radial multiplier 1+Δ(x_i⁴±η) has denominator ≤L^128. Thus each coordinate of the rational similarity image W has numerator and denominator ≤4L^192; the bit length is O(log m). Every witness coefficient and exact completed-square center and radius-squared likewise uses a bounded number of rational operations on O(log m)-bit numbers. Fixed prescribed nonzero-width metric intervals are handled by decreasing E by a fixed rational factor, then the fixed rational vertical scaling of the earlier theorem; this adds only interval-dependent constants. All actual site triples remain strictly convex, by the original determinant proof with minimum local spacing 2τ and E²≪τ³.

## Rotated h=5

For c4-rotated-five-dimensional-palette-theorem.md take x_i=A_i/L, L=64 A², g=1/L, T=A/L. Keep η=g⁸/2²⁰, τ=ηg⁸/2²⁰, ε=τ³. All bounds in that proof remain valid with g replacing μ, including K=10g^-4, localization radius 4Kη<g/100, and strict radial exposure. The horizontal anisotropy center is (−e1+e3−e5)/8; the first sums differ by at least g while 2(10T³+T⁵)<g/2 by L=64A². The projection separation remains ≥g/16 before confinement. The normalized metric windows are separated by Ω(εg), and actual strict physical power clearance is ≥εη/4. Both are inverse-polynomial in m.

Rational circle parameters t_i±τ have denominators dividing 2^40 L^16, so circle positions have numerator/denominator ≤2^81 L^32. The radial height (t_i⁵±η)/(1+t_i²)^2 has denominator ≤2^22 L^8; its radial multiplier therefore has numerator/denominator ≤2^143 L^56. Each actual coordinate is represented by at most O(log L)=O(log m) bits, e.g. denominator ≤2^224 L^88. The metric coefficients and translated center and radius-squared are again bounded rational expressions. Decrease ε if a smaller fixed SPD neighborhood is required. The clustered approximate lower construction takes rational angular shifts with denominators further multiplied by the cluster size and fixed parameter denominators; the bit length remains O(log n).

The earlier heavy-window arguments are combinatorial in sorted index order only, so hold unchanged. Symmetric-difference approximation lower arguments also hold with clusters: each matching sign representative still obeys the same uniform polynomial-height feature control. In particular the palette exponent does not arise from exponential coordinate bit length. Clearance is also genuinely nonzero and at least an inverse polynomial; Euclidean clearance follows locally from the uniform boundedness of the normalized quadratics and their gradients in these near-circle constructions. All assertions concern witnessed strict traces, while confinement applies to arbitrary replacement metric parameters.

Companion exact scripts replace the base generation in both frozen verifiers with this finite-field construction, explicitly enumerate the h-subset sums in the finite controls, recalculate the actual rational sites, full strict sign profiles, confinement, actual metric positivity and margins, and report coordinate bit lengths. No numerical geometry. The original proofs provide the uniform asymptotic claims.

