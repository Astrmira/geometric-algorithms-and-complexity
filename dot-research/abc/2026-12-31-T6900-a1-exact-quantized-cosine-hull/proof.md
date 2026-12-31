# A1: Exact real cosine hull from a quantized projection box
2026-12-31. Standalone A-line geometric score-sidecar theorem, no product modification.

## 1. Metadata and assumption

Let `b ∈ R^D` be a nonzero stored data vector, `q ∈ R^D` a nonzero raw query, and `u=b/||b||`. Fix a coordinate projection of dimension `0≤m<D`. The metadata of b consists of a certified closed box `B=∏[l_i,h_i]` containing the projection of u. All endpoints are finite rational numbers; allow degenerate intervals. Write `q=(w,q_perp)`, `r=||q_perp||≥0`, and `Q=||q||²>0`. The same proof applies to any orthogonal projection, but the exact f32 construction below uses fixed coordinate axes.

**Theorem.** The sharp continuous-real cosine interval consistent with this metadata is
[
[-H(-w)/\sqrt Q, H(w)/\sqrt Q],\quad
H(w)=\max_{z\in B,\|z\|\le1}\{w\cdot z+r\sqrt{1-\|z\|^2}\}.
]
The attainable extremes are over all real unit directions consistent with B, not necessarily directions of finite binary32 vectors. If the data direction is genuinely contained in B, the interval is conservative also for such finite vectors. If B misses the unit ball the sidecar is invalid and cannot exclude any candidate.

For any feasible z, the remaining coordinates have norm exactly \(\sqrt{1-\|z\|^2}\). Cauchy-Schwarz gives the stated maximizer, and equality is attainable by aligning the remaining coordinates with q_perp (when r=0 choose any direction in the nonempty orthogonal complement). Compactness gives maxima. Negate w and q_perp to obtain the minimum. In particular, no assumption of low intrinsic dimension, random quantization, or distribution is needed.

## 2. Scalar exact solution

Let \(z^0_i=\operatorname{clip}(0,l_i,h_i)\). If \(\|z^0\|>1\), the problem is infeasible. If its norm is 1, z^0 is the unique feasible point: each coordinate's squared norm is minimized uniquely by clipping zero, so any distinct box point strictly increases total squared norm. Return \(w\cdot z^0\). The case m=0 gives H=||q|| directly.

Suppose henceforth \(\|z^0\|<1\). For λ>0 define
[
z_i(\lambda)=\operatorname{clip}(w_i/\lambda,l_i,h_i).
]
Each absolute coordinate is nonincreasing with λ: clipping the ray approaching zero either remains at an endpoint, or moves toward the interval's unique closest point to zero. Thus z is continuous, with norm nonincreasing and limiting value z^0 as λ→∞.

### Positive residual r>0

Set \(G(\lambda)=\lambda^2(1-\|z(\lambda)\|^2)\). It tends to zero as λ tends to zero from above because z is bounded, and to +∞ as λ tends to infinity because \(\|z^0\|<1\). On the part where G>0, it is strictly increasing: its first factor strictly increases and its second is positive and nondecreasing. There is a unique λ>0 with G(λ)=r², implying λ≥r and \(\|z(\lambda)\|<1\). 

At this point the gradient of the objective is w−λz. In a clipped lower coordinate it is ≤0, an upper coordinate ≥0, and an interior coordinate zero; at a degenerate interval no feasible coordinate motion is possible. Hence its inner product with any feasible displacement is ≤0. Concavity of \(z\mapsto\sqrt{1-\|z\|^2}\) on the closed ball (e.g. as the upper hemisphere supporting height) gives global optimality. It is strictly concave on the open ball for r>0, so the optimum is unique. This also handles boundary competitors by continuity.

### Zero residual r=0

Take the unconstrained box maximizer v_i=h_i for w_i>0, l_i for w_i<0, and z_i^0 for w_i=0. If ||v||≤1, return w·v. Otherwise the limiting z(λ) as λ↓0 equals v (including coordinates w_i=0). Continuity gives λ>0 with ||z(λ)||=1. The root may be a plateau rather than unique. Coordinate clipping yields (w−λz)·(z'−z)≤0 for every feasible z'. Because z is unit and z' lies in the ball, λz·(z'−z)≤0 as well. Therefore w·z'≤w·z for the ball-constrained linear objective. This proof does not require an artificial positive residual approximation.

## 3. Finite sweep and exact algebraic value

Make the sorted distinct list of positive rational numbers w_i/l_i and w_i/h_i where the relevant denominator is nonzero. There are at most 2m. On each open interval between consecutive breakpoints, including the two outer intervals, every coordinate is either free or clipped to an endpoint b_i. The same coordinate formulas hold on either closed positive finite boundary, even if that boundary admits multiple classifications.

Maintain three rational sums:
[
C=\sum_{\rm clipped} b_i^2,\quad P=\sum_{\rm free} w_i^2,\quad S=\sum_{\rm clipped} w_i b_i .
]
For a positive root in this interval, \(\|z(\lambda)\|^2=C+P/\lambda^2\). If \(C<1\) and \(P+r^2>0\), the only candidate is
[
\lambda^2=(P+r^2)/(1-C).
]
It suffices to check this rational value against squared interval endpoints (closed positive finite boundaries). If it belongs, the objective is
[
H(w)=S+\sqrt{(P+r^2)(1-C)}.
]
Indeed the free part contributes P/λ and residual part contributes r²/λ by the root equation. If P=r²=0 and C=1, every positive λ in that interval solves the zero-residual boundary equation; the objective is S. Other coefficient cases cannot contain a positive solution; the unconstrained box corner and the unique norm boundary were handled first. 

A sweep initializes the statuses in the first open interval. Each coordinate changes status at most twice; grouped coincident breakpoints update only the participating coordinates. The summed work maintaining C,P,S is O(m). Sorting takes O(m log m), hence the exact value (a rational plus one nonnegative rational radical) can be found in O(m log m) rational-arithmetic operations and O(m) arithmetic storage. Rational bit complexity and eventual outward transcendence-free numerical conversion are distinct costs. The accompanying independent control recomputes statuses throughout for easy verification, and separately enumerates all 3^m lower/free/upper active codes rather than relying on the sweep.

## 4. Strict improvement over separated box and residual bound

A simpler upper bound takes the box corner dot `S_box` independently of maximum residual norm, giving
[
\min\{\|q\|, S_{box}+r\sqrt{1-\|z^0\|^2}\}.
]
The tight hull never exceeds this. It can be strictly smaller even after clipping at ||q||. For q=(3,4), m=1, B=[4/5,9/10], the optimum is at z=4/5 and H=24/5; the normalized upper bound is 24/25. The naive value is min(5,27/10+12/5)=5, or cosine upper 1. Actual b=(4,3) attains the sharper upper value. This is a physical exact example, not only a feasible point of the algebraic relaxation.

A mixed free/clipped example uses w=(1,2), r²=4, B=[7/10,4/5]×[-1,1]. The first coordinate clips to 7/10 and the second is free, so λ²=800/51 and H=7/10+sqrt(102/25). A zero-residual plateau is w=(1,2), B=[3/5,9/10]×[0,4/5]: the optimal projected point is (3/5,4/5), λ∈[5/3,5/2] gives the same clipping, and H=11/5.

The cheap separated upper/lower can be kept as first-stage filters; the tight hull can be applied only when a candidate's interval is too wide. This is an option, not an empirical performance claim.

## 5. Certified binary32 direction sidecar

For a finite binary32 data vector decode its components exactly as \(b_i=B_i2^{-149}\), with signed integers B_i (subnormals and signed zero included), and compute \(N=\sum B_i^2\) exactly. If N=0, store a zero flag and use the pinned scorer's separate zero convention; no unit direction exists. Otherwise choose a nonnegative integer t, and for each selected coordinate take
[
k_i=\lfloor 2^t B_i/\sqrt N\rfloor,\quad
l_i=k_i/2^t,\quad h_i=\min(1,(k_i+1)/2^t).
]
The integer code can be found by exact comparisons: signs distinguish opposite-sign quantities, and for same nonzero sign compare the exact squares \(2^{2t}B_i^2\) and \(k^2N\), reversing order for negative sign. Binary search the integer range [−2^t,2^t] for the greatest lower endpoint. The code 2^t yields [1,1]. This avoids an unverifiable floating normalization on the build path. Store m codes using t+2 signed bits per code (including +2^t), plus one zero flag. The fixed dimensions/precision are global metadata. This does not include any side index, data ID, synchronization or bit-operation costs. A stale sidecar, unsupported nonfinite data or query must be handled by exact scoring/fallback rather than certified rejection.

The same exact binary32 query decoding yields the raw integers A_i, w=(A_1,...,A_m), r²=Σ_{i>m} A_i² and Q=ΣA_i²; the common 2^−149 scale cancels in H/√Q. No claim is made that omitted coordinates are independently uniform or that the tight continuous hull is also optimal over all finite-f32 directions.

## 6. Actual pinned widened cosine scores: safe outward adapter, not equality

Use the separate packet `A1-pinned-cosine-f32-outward-score-adapter` for the literal TriviumDB source pinned at commit `dd2e8b4ddfb2d4762c13f75609f1b30cb918fee5`. In its supported finite nonzero dimension and IEEE arithmetic conditions (including the stated denominator guard), it proves the engine's clamped pre-cast cosine differs from real cosine by at most E64(d). Let [L,U] be a rigorous outward bracket of the real radical cosine interval above. Then output the inclusive score interval
[
[RN32(\max(-1,L-E64(d))), RN32(\min(1,U+E64(d)))].
]
Use clamp to [−1,1] on both endpoints and canonical zero exactly as in the previous adapter. Both radical endpoints can be tightly enclosed by dyadic bisection using sign-aware exact square comparisons; no reliance on unguarded floating square root is needed for constructing the sidecar's conservative bounds. RN32 is monotone, including ties-to-even; one must not discard equality at a score cutoff. If q or b is zero, use the pinned kernel's score-zero branch; unsupported values/dimensions, stale metadata and failures of the arithmetic guards require actual scoring. This interval may safely feed independent optimistic tie-aware score certification over any exact eligible set F. It is not a substitute for predicate correctness, exact score fetches of unresolved winners, or complete candidate coverage. It does not make the real normalized chord ordering equal to actual f32 score/ID ordering.

This construction stores only a subset of direction coordinates and can be used independently of a low-doubling metric index. It gives a rigorous metadata bound for every eligible row for which the metadata is fresh. No modification of TriviumDB, SIMD dispatch, comparison-count benchmark, or claim of superior production performance has been made.

## 7. Independent exact replay

`replay.js` is standalone Node JS. It computes rational/radical comparisons by BigInt and uses a simple recomputing interval sweep. Independent exhaustive active-code enumeration checks all lower/free/upper assignments, including plateau candidates. Feasible rational samples are tested directly against both extremes, including strict comparison to the independently maximized separated box bound. It checks exact projection quantization and containment of actual integer and bit-decoded binary32 data directions. The additional 53 actual finite binary32 pairs emulate the pinned widened operation sequence and test the resulting score against the exact mathematical sidecar hull widened by E64. This is a JS arithmetic model replay, not a compiled Rust kernel execution. Special fixed examples include the strict improvement, mixed free/clipped, zero-residual plateau, norm boundary and infeasible metadata.

Archived run: 900 box cases; 60 infeasible, 12 unique boundary, 68 linear-corner, and 760 positive-root active cases (including the zero-residual noncorner cases selected by a boundary root). 5,750 sweep intervals, 1,512 root candidates, one plateau candidate, 319,308 exhaustive active codes, 1,569 valid active codes. 618 strict upper and 614 strict lower improvements; 23,950 direct feasible sample checks. 240 exact integer-valued binary32 direction checks, 838 total quantized coordinate bounds (including the additional arbitrary bit-pattern bank), and 53 exact pinned score hull checks. Zero score-singleton cases in this deliberately coarse partial-projection bank; no claim that tight hull always resolves a score.

For the independent audit, run `node replay.js` and compare the complete JSON `data.json`. The assert counter is 33,809 in the archived run. Mathematical scope is the sharp continuous-real hull and safe pinned-kernel intervals under the stated guards; engineering value still requires later actual deployment and benchmarks.
