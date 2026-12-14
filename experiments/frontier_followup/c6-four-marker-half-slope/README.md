# Four physical markers for unbounded primes with a complete half-slope menu

For every odd prime p≥7 take all endpoint labels at x=0,2 and
the four labels 0,±1/2,1 at x=1. There is a literal rational 3D
sphere construction with exact hits and strict outsiders on

    p²−(p+3)/2 queries,

including **every query in a block of (p−3)/2 slopes** after
affine relabelling. Coordinates and squared radii use O(p) bits.
Three of the four matchings are complete; the fourth has (p−3)/2
hits. This is not four full matchings. The omitted queries really
matter: the signed-scale endpoint ceiling excludes the complete
fourth matching on these endpoints for p≥181.

## Coordinates and omissions

Write A_i for label i at x=0 and B_j for label −j at x=2.
Pair (i,j) reads (i−j)/2 at x=1 and has slope −(i+j)/2.
On X(t)=(t,t²,t³) take T_i=32^(i−p−1), parameters T_i,−T_i/2
for A_i,B_i at even i and the swapped pair at odd i.
Put the ±1/2 markers at X(±T₀/32), the central marker at
D=(0,1,0), and the new marker 1 at E=(0,1,−δ), δ=T₀/2²⁰.

Keep all pairs outside i−j=2 mod p. On this last matching keep
exactly i=3,5,…,p−2 and j=i−2. Their slopes 1−i are exactly
−2,−4,…,−(p−3). Transforming field labels by y'=(−y−2x)/2
takes these to slopes 0,…,(p−5)/2, with endpoints still complete.
Every slope outside this block retains all but one query.

## Exact sphere argument

For a monic quartic P on roots of magnitude at most M≤1/512,
denote elementary symmetric functions by e_j, and put
Q₀=1+e₁²−e₂, Q=t²+e₁t+Q₀. Then Q>0, since
e₁²−e₂ is half the sum of e₁² and the squared roots. Write

    t⁶+t⁴+t²−P Q = r₀+r₁t+r₂t²+r₃t³.

The residual at any point Z is ||Z||²−r₀−(r₁,r₂,r₃)·Z.
It equals PQ on the cubic. Two distinct zeros ensure a genuine
sphere centered at (r₁,r₂,r₃)/2. At D the residual is

    Q₀e₂−e₁e₃+(1+Q₀)e₄ = e₂ + error,  |error|≤180M⁴,

and at E it differs from that at D by δ²+δ r₃, where
r₃=e₁Q₀−e₁e₂+e₃ and |r₃−e₁|≤128M³. These bounds follow
from |e_j|≤binom(4,j)M^j. In every following use M is the
maximum root magnitude and M≥T₀/2, so the extra term at E
is smaller than M²/10⁴ in absolute value.

For completeness, the three-marker spheres work unchanged:

* For unmarked pairs double both endpoint roots. The smaller
  magnitude is ≤M/16, so e₂≥3M²/4.
* For ±1/2 use the two adjacent same-sign endpoints as simple
  roots and the marker as a double root. Then e₂≥M²/32−4M²/512.
  For wrapping pairs use the adjacent small endpoint and marker
  as simple roots, the large endpoint as a double root; then
  e₂≥M²(1−4/32−1/1024).
* For D use T=T_i and roots T,−T/2,2T,−vT for v=1/10 or 3/10.
  The two e₂ values are ±M²/16. Interpolate the two residuals
  by a convex combination zero at D. Both r₃ are positive
  (e₁≥2T), hence E stays strictly outside.

For the new E matching put M=T_i/2; the two endpoints are
−M and M/512. Take roots

    −M, M/512, −M/24, βM,      β=1/32 or 1/18.

The next smaller negative magnitude is M/32 and the next larger
positive after M/512 is M/16. Thus both added roots stop strictly
in the respective gaps and P is strictly positive on every other
sampled curve point. We have

    e₂/M² = 1/24 + β/512 − (25/24)(β+1/512).

The first value exceeds 1/200 and the second is below −1/200.
Hence E residuals straddle zero, while both r₃<−M/2 since
e₁<−0.9M. Interpolate to zero at E; the residual at D is
strictly larger. Convex interpolation preserves the monic
quadratic norm, endpoint zeros and every strict outsider.
All choices involve boundedly many rational operations per sphere.
Increasing squared radii by half the smallest positive residual
gives strict balls.

Run python3 check.py for direct rational checks, including every
slope in the relabelled block and all remaining designated queries.
