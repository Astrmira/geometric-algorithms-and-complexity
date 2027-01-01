# Complete all-scale 4-Čech metric topology of the chordal round sphere

## Exact theorem

Let X=S^{k−1}⊂R^k with k≥2, endowed with the Euclidean chord metric. Write h=r^4 for the energy threshold of the intrinsic p=4 Čech thickening (center constrained to X). Set N=k+k(k+1)/2−1. For all Radon probabilities, and separately for finite-support probabilities, the actual strict p=4 Čech spaces have exactly these phases:

- 0<h≤4: S^{k−1};
- 4<h≤4(1+1/k): S^{N−1}=S^{k(k+3)/2−2};
- h>4(1+1/k): contractible.

For the closed convention the phases are

- 0≤h<4: S^{k−1};
- 4≤h<4(1+1/k): S^{N−1};
- h≥4(1+1/k): contractible.

Strict h=0 is empty. During each spherical phase the natural inclusion between scales is a homotopy equivalence, with the same common deformation target within the phase. The transition between the two phases is nullhomotopic because N−1>k−1, and the final spaces contract. Finite-support inclusion is an equivalence at every level. The homotopy connectivity is nondecreasing.

This and the separately established all-scale p=4 VR theorem completely resolve both families in the p=4 Euclidean chordal sphere subcase of Adams–Mémoli–Moy–Wang's 2024 §9 Q5. No all-p or geodesic-sphere assertion is made.

## 1. Exact moment body

For μ let m=∫x dμ, C=∫xx^T dμ. Its first/second moment domain is the compact convex body
  K={(m,C): tr C=1, C≽mm^T}
in the N-dimensional affine trace space. Equivalently its augmented matrix [[1,m^T],[m,C]] is PSD. The earlier Lorentz-moment decomposition establishes that every such pair is realizable and provides a globally continuous finite-support exact section σ:K→P_fin(X), on at most 2(k+1) atoms:
  T16095
(proof §3; rank-one boundary handled there). We use that exact analytic theorem, not an arbitrary discontinuous spectral factorization. For any moment-defined probability domain, the homotopy μ→σ(m,C) by linear mixing preserves all relevant moments and therefore gives a strong deformation retraction to the corresponding section of K, in finite and all-Radon variants alike.

The interior of K consists exactly of C−mm^T strictly positive definite. Strict positivity is open in the trace affine space; conversely if the augmented matrix has a null vector, extending the segment from the positive-definite central pair c=(0,I/k) beyond that pair gives a negative value on the null vector, so it is a boundary point. This also proves full affine dimension N, since c itself is an interior point. As any compact convex body of full dimension, its boundary is homeomorphic to S^{N−1}, by the continuous radial projection from c.

For any center z∈X,
  ∫||x−z||^4 dμ =4[1 + z^T C z−2 z·m].
Put
  g(m,C)=min_{||z||=1}(z^T C z−2 z·m),
  a=h/4−1.
The Čech energy sublevel is exactly g<a or g≤a. The function g is continuous and concave as the minimum of a compact family of linear forms in the moment pair. Its maximum over K is 1/k: averaging center costs over the uniform center sphere gives tr C/k=1/k, so the minimum is at most that, and c attains equality. In fact equality forces g's center-cost function constant, so m=0 and C=I/k. Also g≥−1 from the nonnegative original distance-power cost.

## 2. Low phase: normalizing the mean

If m=0, g(m,C)=λ_min(C)≥0. Thus for strict a≤0 or closed a<0 every admitted μ has nonzero m. Define u=m/||m||; its norm normalization is continuous on the admitted domain, and ||m||≤1.

Take any actual feasible center z (minimum attained by compactness), and replace z by −z if necessary so that z·m≥0; this cannot increase its cost, as the quadratic form is even. Let b=z·u∈[0,1] and s=||m||∈(0,1]. The moment PSD bound gives z^T C z≥(z·m)^2=s²b². The scalar function F(t)=t²−2t is nonincreasing on [0,1]. Hence
  z^T(uu^T)z−2z·u = F(b)
  ≤ F(sb) ≤ z^T C z−2 z·m.
Thus the Dirac probability δ_u has no larger cost at the same feasible center. The linear mixture μ_t=(1−t)μ+tδ_u preserves that center inequality at every t, since the center cost is linear in probabilities. It stays at the exact threshold (strict or closed). This is a genuine strong deformation retraction to Dirac S^{k−1}, because each Dirac has m=u and is fixed. It is the same formula for every low-phase scale and preserves finite support.

For closed h=0 (a=−1), only Diracs are admitted and the conclusion is immediate. Strict h=0 is empty by the given strict convention.

## 3. High spherical phase: whole moment boundary admitted

At every boundary point of K, choose a unit null vector z of C−mm^T, with sign chosen so z·m≥0. Then
  g(m,C)≤ z^T C z−2 z·m = (z·m)^2−2 z·m ≤0
because z·m∈[0,1]. Thus the entire moment boundary is admitted for strict a>0 or closed a≥0.

Take strict 0<a≤1/k or closed 0≤a<1/k. The center c=(0,I/k) is not admitted. Radial projection of any admitted point w along the ray from c through w to its unique farthest boundary point R(w) is continuous on K\{c}, fixes boundary, and its straight outward interpolation stays admitted. Indeed if a farther point w' is on that ray, w=(1−t)c+t w' for some 0<t≤1. Concavity of g gives
  g(w) ≥ (1−t)g(c)+t g(w').
Since g(c) is at least a in the strict case and strictly above a in the closed case, the admitted inequality for g(w) forces the same inequality for g(w'). This works throughout the ray, including exact thresholds. Since all boundary points are admitted, the homotopy is a strong deformation retraction onto ∂K.

First apply the moment-preserving probability mixture to the fixed finite section σ(K). Then lift the radial homotopy within K through σ. This concatenation fixes σ(∂K) and gives the same strong deformation retraction onto the embedded S^{N−1} at every high spherical scale. It preserves finite support and uses the same section in both variants. No continuity issue occurs at c because c is excluded in this phase.

## 4. Final contraction and natural scale maps

Since max_K g=1/k, all probabilities are admitted for strict a>1/k and closed a≥1/k. These full probability spaces, finite or all, are convex and contractible by linear mixing to a fixed Dirac. The translated h thresholds are exactly those in the theorem.

Within the low phase the common Dirac inclusion is a fixed homotopy equivalence to every level; within the high phase the common σ(∂K) inclusion is likewise fixed. Therefore all natural scale inclusion maps within a phase are homotopy equivalences. Across the spherical phases the induced map is homotopic to some map S^{k−1}→S^{N−1}; since N−1>k−1 for k≥2, the target is (N−2)-connected and every such map is nullhomotopic. This proves the stated connectivity progression and scale-map assertion. The finite-support inclusion is an equivalence in each phase via the respective common target (in the final phase both contractible).

For k=1 (two-point sphere) K is an interval and N=1; both spherical phases are S^0 and one may derive the elementary two-point result from the same formulas, but we exclude it from the nontrivial dimension-jump statement.

## 5. External correspondence and difference from VR

Adams, Mémoli, Moy, Wang, *The persistent topology of optimal transport based metric thickenings*, Algebraic & Geometric Topology 24:1 (2024), arXiv:2109.15061, §9 Q5 (PDF p.48) asks for p≠2 VR/Čech sphere types at all scales and connectivity. The companion p=4 VR theorem gives S^{k−1} up to the uniform energy threshold h=4(1+1/k), then contractibility (with endpoint convention). In contrast the intrinsic Čech p=4 thickening has the additional genuine high-dimensional S^{N−1} phase above the first threshold h=4 (strict), or starting exactly at h=4 (closed). This is the full p=4 chordal case, not just the previously proved terminal interval.

The proof uses the common continuous finite moment-section theorem plus concavity of the center-cost minimum on its moment body. It makes no assertion about the geodesic distance or arbitrary finite p, and no priority claim.
