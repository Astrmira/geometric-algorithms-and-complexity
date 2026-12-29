# Exact universal ratio-phase sine bound and certified one-dimensional reduction

**Scope.** A geometric inequality for positive angular arcs used in C4 two-metric direction certificates. It improves the source's small-G sine correction and remains valid at arbitrary metric distortion. It is a general inequality, not by itself a no-K8 certificate.

For s>1 define
```
M(s)= inf { sin²(U−V)/(sin U sin V) : 0<V≤U<π, U/V≥s }.
```

**Theorem.** The infimum reduces exactly to a one-dimensional minimization:
```
M(s)= min_{0≤t≤π/(s+1)} F_s(t),
F_s(t)=sin²((s−1)t)/(sin(st)sin t),
F_s(0)=(s−1)²/s.
```
For 1<s≤2+sqrt(3) the exact minimum is F_s(0)=(s−1)²/s. For s>2+sqrt(3), F_s has a unique interior minimum, characterized by
```
2(s−1) cot((s−1)t)−s cot(st)−cot t=0.
```
Moreover M(s)→4 as s→∞. For every finite rational s>1 a rational lower enclosure of M(s) can be obtained by a finite partition of the single t interval using only sinc Taylor bounds. This gives much stronger exact phase-ratio branches than a uniform small-G-dependent correction.

## 1. Exact reduction for arbitrarily large actual U/V

Set Δ=U−V. For fixed Δ∈(0,π), the denominator sin(V+Δ)sin V is
```
( cos Δ−cos(2V+Δ) )/2,
0<V≤Δ/(s−1),  V<π−Δ.
```
It increases to V=(π−Δ)/2 and decreases thereafter. Its maximum on the allowed interval is attained at min(Δ/(s−1),(π−Δ)/2). For Δ≤Δcrit=π(s−1)/(s+1), the maximizing choice is V=Δ/(s−1), exactly ratio s; with t=V this gives the displayed F_s on 0<t≤π/(s+1). For larger Δ the maximum denominator is cos²(Δ/2), so the minimized ratio equals 4sin²(Δ/2), increasing in Δ. At Δcrit the two formulas meet, hence no smaller value occurs beyond it. Conversely every t in the one-dimensional interval gives allowed U=st,V=t, so the asserted infimum is exact (t=0 interpreted by a limit).

## 2. Closed threshold, uniqueness of the further minimum

For 0<x<π the Euler sine product yields
```
−log(sin x/x)= sum_{k≥1} c_k x^(2k),  c_k=ζ(2k)/(k π^(2k))>0.
```
When s≤2+sqrt(3), (s−1)²≤(s²+1)/2. Convexity of x↦x^k for k≥1 implies (s−1)^(2k)≤(s^(2k)+1)/2 for all these k. Applied termwise to the convergent series, this proves
```
sinc²((s−1)t)≥sinc(st)sinc(t),
F_s(t)≥(s−1)²/s.
```
The limit at zero attains the infimum. This proves the ratio-phase bound at this full interval of branch thresholds s, even if the actual larger arc ratio U/V is much larger than s.

For s>2+sqrt(3) the derivative of log F_s is
```
D_s(t)=2(s−1)cot((s−1)t)−s cot(st)−cot t.
```
By differentiating the same log sinc series, this has the convergent expansion Σ_{k≥1} 2k c_k [s^(2k)+1−2(s−1)^(2k)] t^(2k−1). Its initial coefficient is negative. The coefficient signs have at most one switch to positive: dividing the bracket by (s−1)^(2k), the remaining real-variable function of k is strictly convex, takes value zero at k=0, negative at k=1, and tends to infinity, so there is exactly one further zero. Thus for a sufficiently large K all coefficients are positive, with the negative ones only at smaller indices. Divide D_s(t) by t^(2K−1) with K the first strictly positive index. The negative summands become strictly increasing functions of positive t, and the nonnegative remaining summands nondecreasing. This proves at most one positive zero of D_s on the interval. At the upper endpoint t=π/(s+1), use cot(st)=−cot(t) and cot((s−1)t)=−cot(2t). Then D_s(t)=(s−1)(cot t−2cot 2t)=(s−1)tan t>0. Since the initial derivative is negative, exactly one interior zero exists, giving the unique minimum.

For s→∞ a minimizing sequence has t≤π/(s+1)→0. If Δ=(s−1)t remained bounded away from π, then F_s≥[s−1]^2/s times a positive lower sinc factor would tend to infinity, whereas the endpoint choice gives 4sin²(π(s−1)/(2(s+1)))→4. Hence Δ→π. Put d=π−Δ; then U=π−(d−t) and t,d→0. The factor sinc²(d)/(sinc(d−t)sinc t)→1 and d²/((d−t)t)≥4. This proves liminf≥4 and the endpoint upper bound gives limsup≤4.

## 3. Exact rational lower enclosure

For s>2+sqrt(3) take rational T=355/(113(s+1))>π/(s+1), ensuring s T<π for the finite thresholds used here (or choose a tighter rational π upper for very large s; verify the bound explicitly). Divide [0,T] into N equal rational intervals [a,b]. On each interval sinc decreases and is positive on all relevant arguments. Therefore
```
F_s(t)≥ (s−1)²/s * sinc²((s−1)b)/(sinc(sa)sinc(a)).
```
Use a lower alternating Taylor polynomial for the numerator sinc and upper alternating polynomial for the denominator factors. At arguments below π the Taylor tail decreases after its first terms; taking truncations through k=9 and k=8 respectively yields rigorous lower/upper bounds. Take the minimum over boxes and 1 for a certified rational coefficient times (s−1)²/s. The script `c4-phase-ratio-replay.py` implements this and gives, using 128 intervals, lower coefficients (printed decimals only for readability):
```
s=15/4: 0.9945733...
s=4:    0.9782999...
s=9/2:  0.9210291...
s=5:    0.8532140...
s=11/2: 0.7866795...
s=6:    0.7253097...
s=13/2: 0.6701457...
s=7:    0.6208867...
s=8:    0.5382023...
s=10:   0.4192325...
```
The coefficient declines for large s because (s−1)^2/s grows while M(s) tends to four. The bounds are valid independent of actual aspect ratio or point count. Exact Fraction operations and Taylor truncation are used for the certificate; decimals are not proof input.

## 4. Phase branch implication for the geometric certificate

The source's equal-transformed-arcs inequality at a switching metric of bound G is
```
sin²(α−β) ≥ sin²((U−V)/2)
             + G/(G−1)² * sin²(U−V)/(sin U sin V).
```
Set u=U/π,v=V/π,z=2(α−β)/π using lifted arcs. For any s>1 and rational lower L_s≤M(s), choose rational 0<d<1/2 such that a rigorous sine upper gives
```
sin²(π d) < G L_s/(G−1)².
```
Then every actual chart lies in either u≤s v, or u≥s v and one of the valid phase intervals 2j+2d≤z≤2j+2−2d. Since each of the four line directions is in [0,1] and the integer arc shifts are 0 or 1, the source's z-range is [−3,3]; j=−2,−1,0,1 suffices. These five closed branches cover every physical state. Taking L_s=(s−1)²/s for s≤2+sqrt(3) requires no small-distortion hypothesis and no correction factor. At greater s the exact one-dimensional rational enclosure above applies, and can be improved arbitrarily by refining its partition.

This is a rigorously strengthened nonlinear branch generator for both seven- and eight-site angle charts. It does not assert that any particular set of angle constraints is infeasible without a separate exact branch certificate. Run `python3 c4-phase-ratio-replay.py` for the rational example constants.
