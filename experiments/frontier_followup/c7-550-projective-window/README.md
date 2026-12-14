# A macroscopic non-affine projective deformation class cannot add a C7 trace

On the pinned exact 135-site, 550-trace C7 layout, there is an explicit three-dimensional **projective**, not affine or Möbius, parameter box in which all 71 missing triples remain impossible regardless of how their ball centers and radii are chosen. The result remains true after any further Möbius recharting defined at the transformed sites. This is not a global bound for arbitrary 3D placements or a constructive 551 result.

Take the tetrahedron on labeled sites 0,26,108,134, with centroid o. Let λ_j(p) be its affine barycentric functions. For parameters b_0,b_1,b_2 in [−11/64,11/64], set d_j=1+b_j for j<3 and d_3=1−b_0−b_1−b_2. For any site p write d(p)=Σλ_j(p)d_j and transform

    p ↦ o + (p−o)/d(p).

The verified maximum of Σ_{j<3}|λ_j(p)−λ_3(p)| is 3 across all 135 sites, so all denominators are at least 31/64. The projectivity is nonsingular on its positive chart. Taking all three b_j=11/64 moves site 134 in y by exactly 4851/124 >39 carrier units, so this obstruction does much more than control microscopic pointwise motions.

## Exact degree-four separator certificates

For each old signed affine dependence c_i on a five-site support, orient it with positive coefficients on the desired inside vertices. Write x_i=p_i−o and d_i=d(p_i). After the projective map, the correct signed affine weights are c_i d_i: their sum is zero by affinity of d, and their vector-weighted sum is zero after dividing coordinates by d_i. Their signs are unchanged. The lifted gap therefore becomes Σ c_i ||x_i||²/d_i. Multiplying by the positive product of all five denominators produces the exact degree-at-most-four polynomial

    F(b)=Σ_i c_i ||x_i||² ∏_{j≠i} d_j.

For each target choose a support whose control |F(b)−F(0)|/F(0), bounded by the sum of the individual nonconstant coefficient magnitudes times (11/64)^degree, is below one. The worst selected exact control is <0.928. Each positive gap contradicts strictly separating this support with a Euclidean ball, after summing the signed strict inequalities. No precision or bounding assumption about the reassigned centers is used.

The same check separately treats the sole nonconvex exterior certificate, for the triple (53,80,107) with reversed signed support on (53,80,107,8,68). The other 70 exterior obstructions are the sparse convex-combination certificates: a relation λ_i≥0, Σλ_i=1 transforms to the relation with nonnegative weights λ_i d_i/d(p), with the same sum and barycenter. Strict halfspace traces on a finite site list can be approximated by sufficiently large finite balls and are already blocked. Hence any subsequent Möbius map preserves impossibility: its generalized-ball preimages are inside, outside, or halfspace selections.

Replay with the exact predecessor paths (affine packet supplying the 550 coordinates and signed-support roster; inversion packet supplying the sparse exterior controls):

    python -B verify.py ../c7-550-affine-anisotropy ../c7-550-full-both/FAST.jsonl ../c7-550-no-inversion/OUTSIDE.json | diff - CHECK.txt

Only exact rational arithmetic and the independently checked combinatorial incidences enter the proof. No sampled projective search is used as evidence for the continuum result.
