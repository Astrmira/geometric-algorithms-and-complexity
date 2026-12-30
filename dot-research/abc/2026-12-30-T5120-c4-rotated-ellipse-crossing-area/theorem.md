# C4 — Generalized eigenvalue normalization of arbitrary oriented ellipse pairs; exact rotation phase for equal actual semiaxes

This direct corollary strengthens the aligned-pair finite translation theorem `c4_aligned_ellipse_four_cross_exact_area`, theorem SHA 4e5fb8573016e416d7cf8dceb5cfecd0b80dbccf127ea3158f128267e2025985. In fact that theorem's normalized formulas apply to any two fixed actual planar ellipses, even with arbitrary DIFFERENT principal directions, because a common invertible affine map first makes one ellipse a circle and a subsequent orthogonal change diagonalizes the second.

In particular let two congruent actual ellipses with semiaxes A≥B>0 have relative rotation angle φ. Permit arbitrary relative translations but keep their physical axes and relative rotation fixed. Let κ=A/B, δ=κ−κ^(-1), and define s≥0 by
```
sinh s = δ |sinφ|/2.
```
The exact area of all relative translations producing four distinct boundary crossings is
```
W₄(φ) = A B [ perimeter of ellipse(e^s,e^(−s)) − 2π ].
```
It is zero for circular or identical-axis-direction shapes, strictly increases with |sinφ| if κ>1, and is maximal at orthogonal axes. As δ|sinφ|→0, the exact leading area is
```
W₄ = (3π/8) A B (κ−κ^(-1))² sin²φ
     + O(A B (κ−κ^(-1))⁴ sin⁴φ).
```
For fixed eccentricity this gives the ordinary small relative angle behavior with φ². This is continuous physical translation measure, not a fixed-angle trace repertoire or strong epsilon-net count.

## 1. Exact normalization of any oriented ellipse pair

Represent centered physical ellipses as S_A^(1/2) U and S_B^(1/2) U, for the Euclidean unit disk U and positive-definite symmetric covariance matrices S_A,S_B (eigenvalues equal squared actual semiaxis lengths). Apply T=S_A^(-1/2) to both shapes and their relative translations; the first becomes U and the second has covariance M=T S_B T^T. Orthogonally diagonalize M, preserving U; its two eigenvalue square roots p≤q are the generalized normalized physical semiaxes. This is exactly the setting of the finite theorem cited above. Every boundary crossing, containment, tangent and relative translation is mapped bijectively by this common invertible map. Physical translation areas are recovered by dividing by |det T|, namely multiplying by sqrt(det S_A)=the product of the first ellipse's physical semiaxes. This gives the full arbitrary-relative-orientation extension of every finite phase formula in that packet, without redoing its coaxial support-envelope proof.

Equal-area arbitrary nonidentical shapes have det M=1, so p<1<q and pq=1. Their exact four-cross area in normalized coordinates is therefore perimeter(p,q)−2π by the crossed-axes case of the finite theorem. If M=I they are identical shape up to translation and the area is zero. In this equal-area setting the two possible containment domains have zero area (indeed neither distinct equal-area convex shape can properly contain the other).

## 2. Congruent rotated ellipses: explicit generalized spectrum

Choose first ellipse axes A,B and S_A=diag(A²,B²). The second covariance is R_φ S_A R_φ^T. Then M=diag(1/A,1/B) R_φ diag(A²,B²) R_φ^T diag(1/A,1/B). A direct computation gives
det M=1,
tr M=2+(κ−κ^(-1))² sin²φ.
Write its eigenvalues as e^(2s), e^(−2s), s≥0. Then
tr M=2 cosh(2s)=2+4 sinh²s.
This gives precisely the stated formula for the generalized semiaxes and, by Section 1, the exact physical area formula.

For each fixed normal angle α the normalized ellipse support is sqrt(e^(2s) cos²α+e^(−2s) sin²α). This function of s has strictly positive second derivative (differentiate the square root of the positive two-exponential sum), including the endpoint directions where one term vanishes. Its integral over the angle circle is the perimeter P(s), hence strictly convex in s. By swapping cos and sin in the integral P is even, and P strictly increases for s>0. Thus the four-cross area is strictly increasing in |sinφ| for nonround shapes, not merely on a small-angle branch.

The local expansion is uniform in α as s→0:
sqrt(cosh(2s)+sinh(2s)cos(2α))
 = 1+s cos(2α)+s²[1−cos²(2α)/2]+O(s³).
Averaging and using evenness gives P(s)=2π+(3π/2)s²+O(s⁴). Since s=asinh(δ|sinφ|/2), its square equals δ² sin²φ/4+O(δ⁴ sin⁴φ). Multiplying by physical AB gives the asserted coefficient and uniform small-anisotropy-angle-product expansion. This recovers the λ=0 near-equal-scale phase coefficient 3π/2 for the normalized reciprocal semiaxes.

## 3. Independent exact off-axis physical controls

Run `python3 replay.py` (Fraction; mpmath is used only for printing an approximate perimeter ratio). It uses three true congruent axis pairs (2,1), (7/3,3/2), (101/100,1) and three small rational half-angle rotations for each. The exact physical normalization matrices and their determinant/trace identity are verified. For actual rational translations in each control the circle intersections are counted using the true rotated ellipse boundary parameter L(cosθ,sinθ)+h and its physical tangential quartic, with exact rational Sturm root counts. Independently the equality of common outer supports of the circle and normalized ellipse is squared (the left side 1−h·n positive since these selected translation controls lie in the unit disk), giving a different support quartic; its exact root count matches the physical intersection count in the full control bank. The orientation at zero is additionally verified to yield four distinct real intersections in each of the nine nonround rotated cases. All 2601 off-axis physical-vs-support quartic comparisons and nine zero-translation four-root controls pass natively.

The printed numeric area ratios W₄/[AB δ² sin²φ] tend to 3π/8 across these actual parameter choices. They illustrate the proved exact analytic expansion and are not used as evidence for exact membership, which is rational throughout, or as a replacement for the complete continuous area proof in the companion theorem.
