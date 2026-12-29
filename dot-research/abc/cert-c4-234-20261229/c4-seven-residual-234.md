# Residual mirror classes excluded through 117/50=2.34 by a signed five-variable compression

The A=L coloring is already ruled out through 19/8. This new proof excludes A=H throughout g≤117/50=2.34. It removes a physical variable algebraically rather than merely refining the former six-dimensional boxes. Crucially it allows **both signs of U**, so it does not depend on the preliminary N>0 or E/C bound (the old N-only certificate no longer closes at 2.34). A complete fixed-rational interval replay has terminated; the direct 54-case angle atlas at this G is separate and needs independent verification before claiming a global lower bound.

## 1. Normalize away t

Use the pinned source residual geometry and `c4-seven-residual-230.md` notation. Define physical slopes
```
p=(a+t)/b, x=(e−t)/f=tr, z=(c+t)/d=ts,
B=b/t, D=d/t, F6=f/t, A=a/t=Bp−1, Lc=c/t=Dz−1.
```
The actual physical inequalities give p>0, 1<x<z<t C/v<C, 0<t<1, B>1/p,D>1/z. Let K=G², m=1−1/K and let q0,M=Q_M(p,1), q6,M=Q_M(x,−1), q1,M=Q_M(z,−1). Then T0,M/t=B q0,M, T6,M/t=F6 q6,M, T1,M/t=D q1,M. The barycentric ratio ell=(p+x)/(z−x) is unchanged.

The strongest previous upper bound on T6,L divided by t is
```
T6,L/t ≤ x/t² + (C−2)x − 2C/t + 2U.
```
Holding physical slopes x, p, z fixed, the right side strictly increases in t from its physical value to 1: its derivative is 2(Ct−x)/t³>0, because x<tC already holds and remains so. Hence
```
0<F6 q6,L≤E=x(C−1)−2C+2U.
```
This is a necessary bound after a **monotone algebraic compression**, with no assertion that the compressed points themselves remain a valid realization. Drop only the nonnegative owner-04 displacement term. The physical owner-04 and owner-16 inequalities imply
```
B q0,H<F6 q6,H,
B q0,L≥(1+ell) F6 q6,L+ell D q1,L.
```
With M=(q0,L q6,H)/(q0,H q6,L)≤K, P=q1,L/z=z−2U+C/z>0, Z=E+P=x(C−1)−2C+z+C/z>0, necessarily
```
M>1+ell,
(M−1)(z−x) E−(x+p) Z>0,
B q0,L > M ell P/(M−1−ell).
```
All these are the exact same contrast/energy comparisons as before, but now t has disappeared. In particular p<(K−1)z−Kx, x< m z, C>K/(K−1), and p<(K−1)K−K. These give a bounded rectangle in independent coordinates (C, δ=C−z, x, p, U), with U in [−G,G]. The original hyperbolic shear constraint further bounds |U|. No positivity of U is assumed.

## 2. The 02/15 crossing also compresses without introducing t

From L owner-14,
```
c(z−2U+C/z)≤v+C/v−s−C/s≤1+C−s−C/s.
```
Since s=z/t, set y=1/t≥1. Dividing by t gives
```
Lc P ≤ y(1+C)−z y²−C/z.
```
The right side is a concave quadratic in y. If z≥(C+1)/2, its maximum for y≥1 is at y=1, namely (1−1/z)(C−z). Otherwise its maximum is (C−1)²/(4z). The checker uses the former whenever the whole box satisfies 2z≥C+1, and the latter universal upper bound otherwise. Thus it obtains an upper Lc bound directly from C,z,U. This explains the useful gap variable δ=C−z.

The proper crossing 02/15 gives, in at least one endpoint metric M (as shown in section 4 of the 2.3 proof),
```
(d−σ)(d−v)/c ≤ (b+σ)(b+v)/a +2(U_M/C_M)(b+d)+(a−c)/C_M.
```
Multiply by t and substitute c=tLc, a=tA, b=tB, d=tD. Because t≤1, σ=1/v>z/(Ct)≥z/C, 1<v<Ct/z≤C/z, we have on any box where D≤Dhi<min(z/C,1),
```
(d−σ)(d−v) ≥ (z/C−Dhi)(1−Dhi) = D1>0,
(b+σ)(b+v) ≤ (Bhi+1)(Bhi+C/z) = Bnum.
```
The remaining two terms after multiplication by t are bounded above by a positive common rest:
```
2(U_M/C_M)t²(B+D)+t²(A−Lc)/C_M
 ≤ 2(Bhi+Dhi) max(0,Uhi/Clo,Whi/D_Hlo)+Ahi/D_Hlo.
```
For the L term using Uhi/Clo is a valid upper when Uhi≥0, and otherwise the maximum with zero remains safe. For H the same observation holds. All metric second-diagonal lower bounds used by the replay satisfy D_Hlo≤C_H and D_Hlo≤C. Hence D1≤Lc(Bnum/A+rest). If Lc≤Lhi and D1−Lhi rest>0, then
```
A ≤ Lhi Bnum/(D1−Lhi rest),   B≤(1+Ahi)/p_lo.
```
Conversely if B has a lower bound Blo, A≥Alo=max(0,p_lo Blo−1), then Lc≥D1 Alo/(Bnum+Alo rest), since the expression is increasing in A. This implies D q1,L=(1+Lc)P ≥ (1+Lc_lower)P, further strengthens the lower B q0,L expression, and can iterate the local B→A→Lc lower bound twice.

These are exact necessary cross-pair relations, including U≤0. The signed formulas use full interval endpoints for products containing U or W.

## 3. Joint metric-ball bounds rather than independent D_H and W estimates

The metric sandwich and relative ray contrast from `c4-seven-residual-230.md` still apply, with the actual L dot product px+U(x−p)−C. They hold for signed U. Retain the stronger PSD factor m and the monotone λ refinement whenever ul≤√(m C) (always if ul≤0); note the slope parameter p has not been restricted to a positive sign of U.

Write V²=C−U², γ=(G+1/G)/2, ρ=(G−1/G)/2. The physical H point (W,Y) lies in the Euclidean disk with center (U,γV) and radius ρV and the unit disk W²+Y²=D_H≤1. Two simple distance-to-disk estimates give **joint** lower bounds, not independently incompatible endpoints:
```
D_H ≥ [sqrt(C+ρ² V²)−ρV]²,
q0,H=(W+p)²+Y² ≥ [sqrt(q0,L+ρ² V²)−ρV]².
```
Both follow by the triangle inequality from the origin and from (−p,0), respectively. Their lower bounds use a lower C or q0,L and an upper ρV: the function sqrt(q+R²)−R = q/(sqrt(q+R²)+R) is increasing q>0 and decreasing R≥0. Combine with D_H≥C/K and the independent polynomial q0,H lower bound. This also bounds C_M from below in the 02/15 relation.

There is an exact signed lower-and-upper W interval from the two-disk intersection when γV>1. Their leftmost and rightmost points are outside the other disk: the H-ball extreme points have ordinate γV>1; the unit-disk points ±1 have distance-squared minus radius-squared equal to C+1∓2U>0 (by positive definiteness, allowing either sign U). Thus a W extremum is on both boundary circles. The intersection formulas from the 2.3 proof give both signs:
```
W extrema = ((C+1) U/2 ± γ V sqrt(ρ²(C−U²)−(C−1)²/4)) /(C+ρ² V²).
```
Use these only under the corresponding validated interval hypothesis. For signed U, the numerator endpoints and denominator choice follow the sign. All bounds are outward.

In particular Hmax bounds T6,H/t from the actual q6,H/q6,L and E. Then
```
B < min(Hmax/q0,H_lower, M0 E/q0,L_lower),
p > max(q0,L_lower/(M0 E), q0,H_lower/Hmax)
```
are immediate from B>1/p and actual owner-04. This sharper B upper feeds the normalized 02/15 inequalities.

## 4. Complete fixed-rational replay

The new checker `c4-seven-residual-234-H5-replay.py` implements directed interval arithmetic on the rational grid 10^−12. Every addition, subtraction, multiplication and division uses exact integers with floor/ceil (including signed products); square roots use isqrt of the scaled integer and outward upper endpoint. All variables and every derived local endpoint remain on the same grid. The hyperbolic quadratic maximum, PSD bound quadratic maximum, and circle-intersection slack quadratic maximum are computed by endpoint or exact vertex enclosure, avoiding unsafe approximate critical points. Here G=117/50 is exactly represented. No floating operations or external packages.

The algorithm clips by all of the necessary inequalities proved above, propagates at most five rounds, then bisects the widest normalized coordinate interval at its rational midpoint. Every rectangle removed by a clip is physically impossible; the children cover the remaining rectangle. No depth cutoff or ignored leaf occurs in the successful replay.

Exact result:
* 271,119 nodes, 135,560 leaves, maximum depth 38;
* 4 E nonpositive upper energy leaves;
* 2,022 H-owner p/B contradictions;
* 1,360 F coarse energy contradictions;
* 49,810 M actual ray contrast contradictions;
* 82,253 X crossing-02/15 contradictions;
* 111 U hyperbolic shear contradictions.

The tree is recorded as eight independent zlib+base64 chunks with lengths and SHA256 in `c4-seven-residual-234-H5-result.json`; concatenating decoded chunks gives the exact emitted treePrefix. Replay `python3 c4-seven-residual-234-H5-replay.py 117/50`. Every leaf is regenerated, no numerical optimization involved. This proof also establishes the sign-independent compressed necessary-domain method, regardless of the particular ratio.

The separate exact direct candidate `c4-seven-wave-234-manifest.json` uses the established wave-ratio checker for 54 cases and 78 colorings (541 leaves, 176 splits, 16,114 weights). Together with the A=L theorem through 19/8 and this new residual proof, 2.34 is a complete **candidate** global lower bound awaiting the root independent full replay.
