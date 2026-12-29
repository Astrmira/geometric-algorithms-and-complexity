# Residual mirror classes 21 and 30 excluded through G=23/10

The residual physical type is now excluded through 2.3 in both possible colorings. The A=L coloring was already excluded through 19/8>2.3 (`c4-seven-residual-A-L-2375.md`). This note proves the other A=H coloring by new geometric inequalities and a six-variable exact interval cover. It is not a global seven-point statement until the separate 54-case/78-coloring direction atlas is independently checked at G=23/10.

Use the pinned source residual geometry and notation of `c4-seven-color-split.md` and `c4-seven-residual-2275.md`. Throughout set G=23/10, K=G², m=1−1/K, h=t², J=hr, κ=p/t, C=C_L>1, U=U_L, and H=[[1,W],[W,D_H]] with 0<D_H<1. The old κ=0 preliminary N polynomial at this G is strictly positive by exact Bernstein subdivision (three leaves, depth two, minimum 2279397586642891/640000000000000). This proves U>0 for any physical realization. The exact quartic E/C bound for B=25/16 gives five leaves, depth four, positive minimum 196157342081771/2323875840000000; hence E<(25/16)C and κ>C/(K E)>3/25, exact scalar gap 13/13225. These small preliminary certificates use the original formulas and exactly the same derivations as the 2.275 residual proof.

## 1. Energy relations and local domain

The physical A=H owner inequalities give
```
F=(K−1)(s−r)E−(r+κ)Z>0,
E=E0+2tU, E0=r+J(C−2)−2C, E>0,
Z=E+P_s+(1−h)(s−r)=J(C−1)−2C+s+C/s>0,
P_s=h s−2tU+C/s>0.
```
Moreover r>J>v>1, v<r<s<C/v<C≤K, and κ<(K−1)s−Kr. This bounds the independent variables C,s,r,J,κ,U in the initial six-dimensional rectangle used in the replay; t=√(J/r). The upper U bound is the actual hyperbolic constraint U²≤C−K(C−1)²/(K−1)². F>0 supplies both an upper bound on κ and a lower bound on U locally, using E upper and Z lower. We carry both interval endpoints for κ and U instead of only the single global κ lower bound of the former proof.

## 2. A sharper lower bound on the actual H shear W

The normalized forms obey λH≤L≤KλH for some λ∈[C/K,1], with λD_H≥C/K. Consequently
```
|U−λW|²≤(1−λ)(C−λD_H)≤m C(1−λ).
```
The older coarse bound replaces 1−λ by 1−C/K. We retain a refinement when U has local lower bound ul. The function
```
f(λ)=[ul−sqrt(m C(1−λ))]/λ
```
is nondecreasing on (0,1] if ul≤√(m C): its derivative numerator is
```
sqrt(m C) (2−λ)/(2 sqrt(1−λ))−ul≥0.
```
Thus W≥f(C/K) in that case. Uniformly over a box we can bound the numerator by ul−upper(sqrt(m C(1−C/K))) and choose the correct endpoint divisor according to its sign. Without the monotonicity test, the previous PSD lower bound remains valid.

There is a second, independent exact geometric restriction. Normalize L and H via their upper-half-plane coordinates (U,V), (W,Y), where V²=C−U², Y²=D_H−W². The relative quadratic eigenratio bound means hyperbolic distance at most log G. Put γ=(G+1/G)/2 and ρ=(G−1/G)/2. In the Euclidean upper-half-plane coordinates this means
```
(W−U)²+(Y−γV)² ≤ ρ² V²,
W²+Y² = D_H < 1.
```
When γV>1, the leftmost point of the first disk has Y>1 and is outside the unit disk. The leftmost unit-disk point (-1,0) is also outside the first disk, since C>1,U>0. A minimum W over the intersection of the two closed disks must therefore lie on both boundary circles (if only one boundary is active, its unique leftmost point would minimize). Let d²=U²+γ²V²=C+ρ²V² and a=(C+1)/2. Subtracting the two circle equations gives UW+γVY=a, so the smaller W coordinate of their two intersections is
```
W_min=(a U−γV sqrt(d²−a²))/d²,
d²−a²=ρ²(C−U²)−(C−1)²/4.
```
Use this stronger lower W bound only when γ²(Clo−Uhi²)>1 certifies the stated case. The quadratic slack upper bound is evaluated at its interval maximum C=clamp(1+2ρ²); all roots are outward rational. This exact disk intersection is independent of the preceding PSD derivative bound, and both are enforced.

## 3. An exact relative contrast for the two actual directions

Write q0,L=Q_L(tκ,1), q6,L=Q_L(tr,−1) and similarly q0,H,q6,H. Define
```
M=(q0,L q6,H)/(q0,H q6,L).
```
The owner-04 inequality T0,H<T6,H implies T0,L/T6,L<M. By owner-16,
```
T0,L≥(1+ell)T6,L+ell T1,L,
ell=(r+κ)/(s−r), T1,L>P_s.
```
It follows that M>1+ell, (M−1)(s−r)E>(r+κ)(E+P_s), and also
```
T0,L > M ell P_s/(M−1−ell).
```
These necessary inequalities use the **actual contrast**, not K. If M≤M0, the last right side decreases when M is replaced by M0, and increases with ell. We may bound it from below locally using M0, ell lower and P_s lower.

Here is a universal sharp bound for the relative contrast of two rays at L-angle β. After L-orthonormalization let their unit representatives be x,y. Scale the H-form so I≤H'≤K I. For R=x^T H'x/(y^T H'y)≥1, the symmetric rank-two matrix B=xx^T−R yy^T has eigenvalues
```
b±=(1−R ± sqrt((R−1)²+4R sin²β))/2.
```
Since tr(H'B)=0 and tr(H'B)≤K b_+ + b_−, elementary rearrangement yields
```
(R−1)²≤[(K−1)²/K] R sin²β,
R ≤ [sqrt(1+ρ² sin²β)+ρ sqrt(sin²β)]².
```
In our physical rays the exact L dot product is Jκ+Ut(r−κ)−C. The checker bounds its absolute value below (if its interval has one sign), bounds q0,L q6,L above, and hence bounds sin²β above by 1−dot_lower²/(q0,L_upper q6,L_upper). A second independent bound for M uses the actual lower W, D_H≥C/K and exact q_H polynomials: bound q6,H by q6hbase+D_H and q0,H below by q0hbase+D_H. When the latter lower bound is positive, their ratio upper bound is the larger linear-fractional endpoint value for D_H in [Clo/K,1]. Multiply by q0,L upper/q6,L lower if positive. Take the minimum of these two contrast bounds and K. Both strengthen the necessary positive inequality
```
(M0−1)(s−r)E−(r+κ)(E+P_s)>0.
```
Here E+P_s=Z−(1−h)(s−r)>0. This yields additional upper κ and lower U, locally.

## 4. Use the separate crossing 02/15 to control the two left-side sites

This new step exploits a crossing not used in the previous residual scalar bounds. Source coordinates p0=(-a,-b), p1=(-c,d), p2=(0,σ), p5=(0,v), σv=1, a,b,c,d>0. Define the vertical-axis ellipse power parameter for either metric M (normalized horizontal coefficient one) by
```
I'_X=C_M (y−σ)(y−v)/x + 2U_M y+x.
```
Power of Y in the conic through 2,5,X is x_Y(I'_Y−I'_X), by subtracting their linear circle equations. Because the proper crossing 02/15 switches the winning diagonal between the two endpoint metrics, the two metrics cannot have the same strict relative sign of I'_0−I'_1. In particular one of them must satisfy I'_0≤I'_1. In that metric,
```
(d−σ)(d−v)/c ≤ (b+σ)(b+v)/a + 2(U_M/C_M)(b+d)+(a−c)/C_M.
```
All constants here are actual physical variables. Since C_M≥C/K, positive definiteness gives |U_M/C_M|<sqrt(K/C). Thus any upper bounds for b,d,a yield a common upper bound rest on the last two terms, valid irrespective of which metric supplies 02.

The L owner-14 inequality gives
```
c(ts−2U+C/(ts)) ≤ v+C/v−s−C/s ≤ 1+C−s−C/s
                  =(1−1/s)(C−s).
```
The last bound uses 1<v<C/v, so v+C/v≤1+C. This provides an upper c bound chi, especially strong as s approaches C. Because d=(c+t)/(ts), d≤dhi follows. We also know σ=1/v>s/C and v>1. Whenever σ_lo>dhi and dhi<1, obtain a positive lower bound D1=(σ_lo−dhi)(1−dhi)≤(d−σ)(d−v). Let B be an upper bound on (b+σ)(b+v). The crossing inequality then gives
```
D1 ≤ chi [B/a+rest].
```
If D1−chi*rest>0, this forces a≤chi B/(D1−chi*rest). Furthermore a=t(κb−1), giving improved b upper bound b≤(1+a_upper/tlo)/κlo. Initial b upper comes from T0,H=b q0,H<T6,H≤Hmax whenever a positive q0,H lower is available; initial a upper follows from the same relation and κ upper. This new cross-pair relation thus restricts T0,L=b q0,L from above, and it can directly contradict the lower T0,L bound in section 3. It is particularly effective in the near-collinear layer s≈C where c is forced small.

Finally retain the positive hκ term in the actual T0,H>hκ+2tW+D_H/κ. With Hmax an upper T6,H bound from the physical L-energy comparison and same-site ratio, the denominator Hmax−lower(2tW)−hloκlo must be positive. It gives another local κ lower bound. This is the improved four-variable condition in the 2.29 proof.

## 5. Exact exhaustive interval replay

The standard-library Fraction script uses six enclosed variables C,s,r,J,κ,U; no optimizer is involved in verification. It clips by the initial exact domain and each derived necessary inequality, propagates up to five rounds of local bounds before subdividing, and uses only rational arithmetic and integer isqrt. Newly propagated κ,U lower bounds round downward (upper bounds upward) to multiples of 10^−10. All quantities divided by are checked positive or used only under a positivity condition. For E0 use bilinear corner extrema; for Z minimum use C endpoints and the minimum of s+C/s at interval endpoints or √C. Every undecided clipped box is bisected at the midpoint of its largest normalized width. Hence children cover every surviving physical point.

The complete exact replay terminates: 68,709 nodes, 34,355 leaves, maximum depth 37. Leaf taxonomy follows the actual check order:
* E: 59, nonpositive E upper bound;
* H: 2,121, H-owner positive denominator/κ contradiction;
* F: 7,323, original energy F or κ/U range contradiction;
* U: 773, hyperbolic shear bound contradiction;
* X: 7,737, the new 02/15 bound on T0,L contradicts owner-16;
* M: 16,340, actual ray contrast inequality or resulting κ/U bounds;
* L: 2, impossible ell≥M0−1.

The result stores the entire deterministic split tree in two independently zlib-compressed base64 chunks, with decoded lengths and SHA256. Concatenating their decoded ASCII gives the replay's treePrefix exactly (digits 0–5 are split axes; letters encode the listed leaf reasons). Run:
```
python3 c4-seven-residual-230-E-replay.py
node c4-seven-residual-230-N-replay.js
python3 c4-seven-residual-230-H6-replay.py
```
All three completed exit 0. Together with the separate A=L exclusion to 19/8, the residual mirror classes 21 and 30 are excluded at G=23/10. The new full angle candidate uses `c4-seven-wave-230-manifest.json` and the same exact wave-ratio checker as 2.275. That direct atlas requires independent replay before calling 2.3 a global lower bound.
