# A1 | A true common-grid quantization counterexample: exact one-dimensional PPP change rate and oscillatory bulk sensitivity

Independent quantizer model, complementary to iid scalar-dither universality. All points use **one common random grid phase**, not independent subtractive dithers per label. Already in d=1 the actual kNN adjacency change coefficient differs from the independent jitter result. In the high-degree small-relative-step limit it even has an oscillating first-order bulk coefficient. This explicitly falsifies applying the iid-mark models to a common shared rounding grid. As before the point process is homogeneous Poisson and this is adjacency overlap, not terminal ANN recall.

## 1. Model

PPP of other labelled points on the line with intensity λ>0, distinguished Palm source at 0. Independently choose one phase u uniform on [-1/2,1/2) in grid units and one common nearest-rounding grid step h>0. Quantized positions relative to the quantized source are
h round(x/h+u), 
since the source itself rounds to integer grid index 0. This is equivalent to shifting the grid by common phase and translating all quantized positions back; what matters is relative distances. Assign each other label a fixed independent continuous uniform priority mark. Original distances are distinct almost surely. Quantized equal distances use increasing priority mark as tie-break (independent of original position). Exclude the source label itself; other labels rounding to the source cell remain valid other-neighbor candidates. Priorities are not assumed correlated with spatial locations. Denote original and rebuilt directed kNN sets K,K' and D=|K\K'|.

**Fixed k, h↓0 sharp derivative.**
Pr(D>0) = (7/12) λ h + o(h), 
E D = (7/12) λ h + o(h),
uniform coefficient independent of fixed k≥1. The independent subtractive scalar error model of the previous package has coefficient (11/24)λh (uniform error in [-h/2,h/2] independently for each point and source), so common-grid rounding with random priority ties has ratio 14/11. Randomized phase across the *whole database* does not make the data-vector errors iid.

## 2. Fixed-k small-step proof and phase calculation

The original distances form a rate-2λ Poisson process on [0,∞), with independent sign directions ±1. Thus the kth radius r has Gamma(k, rate 2λ), the next gap g=r_{k+1}−r independent Exp(2λ). Individual rounding displacements are bounded by h/2, so every relative distance changes by at most h. An old inner radius <r−2h stays ahead of every outsider, and outsider radius >r+2h stays outside. Hence possible replacement requires the gap g≤2h. The probability of two outsiders within r+2h is O(h²), conditional Poisson mean 4λh. For k≥2 the conditional probability of an inner point within r−2h..r is ≤(k−1) min(1,2h/r), independent of future. Multiplying by O(h) probability of an outside point within h-scale and using E(1/r)<∞ for k≥2 gives O(h²) for both events together. For k=1 no additional inner possibility. Therefore off event O(h²), D equals 1 exactly when the kth/next original labels reverse preference after quantization (including tie rank). Since D≤k fixed, expectation and probability agree at first order. The event r<h and g≤2h is also O(h²), by Gamma lower tail and independent gap; exclude it to ensure the original directions keep their signs in rounded-unit arithmetic. 

Set g=h s with s∈[0,2]. The fractional phase of t=r/h becomes uniform on [0,1) for the continuous Gamma density as h↓0. More precisely for fixed u,s the preference probability is a bounded 1-periodic Riemann integrable function of t with only finitely many jumps per period; integrating against the fixed density tends to its period average. Proof by approximating the density in L¹ by compact step functions, partitioning into whole periods and at most two partial periods per step interval. Dominated convergence integrates independently over u uniform and s∈[0,2]. This supplies joint phase averaging even though actual radial comparisons are near a tie; one cannot just replace each rounding error by an independent uniform without this geometry calculation.

Directions agree with probability 1/2. In that case, up to reflection, the two nonnegative rounded scores have the form round(t+u) and round(t+s+u). Their ordered rounding cannot strictly reverse. They tie with period probability (1−s)_+, causing outsider preference half the time by independent priority marks. Thus mean preference = (1−s)_+/2, integral over s≥0 equals 1/4. Opposite directions also have probability 1/2; by reflecting u if necessary, their rounded absolute scores are round(t+u), round(t+s−u). Before rounding the difference is z=s−2u. With uniform t phase the integer difference equals one of floor z and ceil z with linear interpolation probabilities. The outsider wins outright when it is negative; ties give half. The resulting preference function is clip((1−z)/2,0,1). Since z is uniform on [s−1,s+1], for s≥0 its average is
(1/2)∫_{s−1}^{s+1} clip((1−z)/2,0,1) dz = ((2−s)_+)²/8.
Its integral over s≥0 equals 1/3. The weighted directions give mean preference integral (1/4+1/3)/2=7/24. The radial gap density under g=h s is h·2λ exp(−2λhs); divide by h and pass to limit to obtain 2λ·7/24=7λ/12. This accounts for common phase, position ties and shared source, rather than assuming independent uniform jitter. It is a fixed-k theorem only; the remainder has not been made uniform in k.

## 3. Exact large-k bulk limit at fixed relative step

Let R=k/(2λ) be the usual 1D neighbor radius, and h=a R for fixed a>0 as k→∞. Rescale positions so R=1, intensity k/2, common grid step a. Write u now for the physical rescaled phase, uniform [-a/2,a/2); quantized centers integer multiples of a translated to relative-source zero. Define
b_m=(m+1/2)a, C_m(u)=[−b_m−u,b_m−u], m≥0,
b_{−1}=0, C_{−1}=empty.
Original labels whose quantized distance ≤m a are exactly the original PPP points in C_m(u), aside from null rounding endpoint conventions. Their expected count divided by k is b_m. Let m be the smallest nonnegative integer with b_m≥1:
m=max(0,ceil(1/a−1/2)).
Let b=b_{m−1} (zero if m=0), and θ=(1−b)/(b_m−b), in (0,1]. This is the asymptotic fraction of the outer shell ties needed after all lower quantized distances are taken. It includes many source-cell labels and ties, not a continuous-Poisson displacement approximation. Define deterministic interval overlap fractions
L_b(u)=|[-1,1] ∩ [−b−u,b−u]|/2, with L_0=0.
Then conditional on u, the retained fraction converges in probability and in L¹ to
H_a(u)=(1−θ)L_b(u)+θ L_{b_m}(u).
Consequently D/k converges in distribution and expectation to 1−H_a(U), U uniform [-a/2,a/2). In general the limiting random phase is still relevant (not a deterministic universal curve). This is an explicit exact one-dimensional bulk law for every fixed a>0.

Proof. The original kth list can be replaced by labels in [-1,1] with symmetric difference |Pois(k)−k|=O_p(sqrt(k)); expected normalized error ≤1/sqrt(k) by the same nesting argument as earlier. Conditional on u, all counts in the finite relevant complete quantization cells and in their intersections with [-1,1] are Poisson with means k times the corresponding lengths divided by two, so their normalized counts concentrate at those lengths (variance O(k), boundaries null). If b_m>1, with probability tending to one b_{m−1} shell is insufficient and radius m is sufficient: all inner labels selected, and precisely a fraction θ+o_p(1) of the boundary shell selected. The tie priority marks are independent of positions; conditional on boundary counts its retained sub-intersection count is a uniform random subset (hypergeometric), variance O(k), so the normalized selected overlap tends to θ(L_{b_m}−L_b). One can also compare to priority≤θ and use ordinary marked-Poisson concentration. If b_m=1, the quantized-distance cutoff includes almost all C_m up to O_p(sqrt(k)) symmetric difference: the quantized order list of size k and the full C_m labels are nested, yielding exactly |N(C_m)−k| difference irrespective of ties. Then θ=1 gives the formula. The case m=0 uses empty inner set. The quantities in [0,1] give conditional L¹ convergence; integrate over the common random u to obtain the asserted random-phase limit and mean. No approximation of the displaced point process by a continuous PPP is needed, which would be false under rounding.

## 4. Oscillatory fine relative-grid slope after the bulk limit

For a≤1 write q=(b_m−1)/a∈[0,1). Here m≥1, b_m=1+qa, b=1−(1−q)a, θ=1−q. The phase magnitude |u| is uniform on [0,a/2]. These intervals always overlap the central original ball, and elementary interval intersections give
L_b(u)=1−(1−q)a − (1/2)(|u|−(1−q)a)_+,
L_{b_m}(u)=1 − (1/2)(|u|−q a)_+.
Thus exact limiting mean loss is
E[1−H_a(U)] = a c(q),
c(q)= q(1−q)+(1/2)[q(q−1/2)_+²+(1−q)(1/2−q)_+²].
The positive-part expectation here uses E[(|U|−c a)_+]=a(1/2−c)_+². On [0,1/2], c(q)=1/8+3q/8−q³/2, increasing from 1/8 to 1/4, and the other half is its reflection. Therefore
liminf_{a↓0} (lim_{k→∞} E[D/k])/a = 1/8,
limsup_{a↓0} (lim_{k→∞} E[D/k])/a = 1/4.
Both attained along explicit shrinking steps: a=1/(m+1/2) gives b_m=1,q=0, while a=1/m gives q=1/2. There is no unique first derivative of the bulk shared-grid mean loss at zero! The oscillation is caused by whether the nominal k-neighbor ball radius lies exactly at a complete quantized shell edge or midway through a large tie shell, not finite random sampling noise. 

This is a different obstruction from the iid-dither bulk curve, which is smooth at small relative jitter. For comparison in this 1D setting:
- fixed-k common-grid infinitesimal derivative of E[D/k] with respect to a=h/R equals 7/24, since λR=k/2;
- after the common-grid bulk k→∞ limit, slope oscillates in [1/8,1/4];
- independent subtractive scalar jitter large-k mean-loss slope relative to h/R is 1/6, using earlier 1D independent displacement retention with ball radius h/2.
These are distinct, ordered limits with different dependence structures; no one scalar RMS alone identifies these coefficients.

## 5. Independent exact and synthetic controls

Companion JS verifies the two phase-preference functions by an independent exact rational area decomposition of the (t modulo period,u) rectangle into bins for the two rounded integers. Rewards are 1 for strict reversal, 1/2 for ties. 121 rational s values (0..3) for each direction case, 242 exact phase-area matches, 1,194 positive bin-polygons, every rectangle partition area one. Both small-gap integrals and their ratios are exact fractions. 

The bulk overlap mean is independently computed by exact piecewise-linear interval intersection integration over the phase. 92 rational a examples including coarse cells, and explicit paired subsequences a=2/(2m+1), 1/m down to m=500, verify the oscillating formula, 1/8 and 1/4 subsequence slopes. This is exact rational arithmetic, not derived from finite PPP experiments. Separate seeded floating PPP traces simulate the actual common grid in 1D (with independent label tie priorities) for k=1,4,16,64 and h=.02,.05,.1,.2 in rate-one radial-volume units, 3,000 per configuration (48,000 traces). Generate old radii only through r+2h by the deterministic cutoff, then sort exact rounded-distance keys with priorities. Data reports empirical probability/mean coefficients, which are noisy at tiny step and not claimed as estimates of the exact constant beyond the proved theorem. 

This result supplies a genuine shared-rounding alternative to the preceding iid dither universality and a sharp explicit counterexample to substituting one for the other. The corresponding shared grid law in high dimension, nonrandom shifts, real embeddings and downstream traversal effects are open; no PPP approximation to the quantized grid-output point process was made.
