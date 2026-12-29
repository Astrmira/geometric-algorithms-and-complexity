# Joint near-equal shape degeneration: explicit two-loop caustic and crossover area law

**Scope.** C4 only. This extends the fixed-B near-cone cusp result `c4-four-intersection-cusp-theorem.md` to a distinct joint degeneracy where both ellipse shapes approach circles. It gives an unconditional leading translation-area law for positive limiting slopes inside the incompatible cone, including the equal-vertical-axis endpoint. It does not claim a strong-net tight order for the full affine law.

Normalize the smaller of the two nested axis-parallel shapes to the unit circle. The larger E has semiaxes
```
A=1+(β+γ)δ+o(δ),  B=1+βδ+o(δ),   δ↓0,
β≥0, γ>β,
```
with A,B≥1. Translate the smaller unit circle by p=(X,Y) while the larger center stays at origin. Let T_δ be the set of translations for which there are four distinct transverse boundary intersections.

**Theorem.** Define the positive number
```
θ0=acos(sqrt(β/γ)),
L(β,γ)=−(β²+βγ−γ²/8)θ0
       +γ(γ+2β)sin(2θ0)/4+3γ²sin(4θ0)/32.
```
Then
```
area(T_δ) ~ 2 L(β,γ) δ².
```
For β>0, put t=sqrt(γ/β−1); equivalently the exact coefficient per loop is
```
L(β,γ)=β²/8 [t(15+t²)−(15+6t²−t⁴) atan(t)].
```
At β=0 the continuous limit is L(0,γ)=πγ²/16.

In particular, if B=1+δ and A=B²(1+ε) with ε/δ→ℓ∈(0,∞), use β=1, γ=1+ℓ to obtain the full joint crossover coefficient. If A=B²(1+ε), B−1=o(ε), set δ=ε, β=0, γ=1; the total four-crossing translation area is asymptotic to π ε²/8. This includes the exactly equal vertical semiaxis case. For ℓ↓0 the coefficient of one limiting loop has the explicit expansion
```
L(β,β(1+ℓ)) ~ (8/105) β² ℓ^{7/2}.
```
This independently matches the coefficient from the earlier fixed-B cusp under the corresponding iterated limits. A *uniform* two-variable estimate in the finer degeneracy ε/(B−1)→0 simultaneously with B→1 is a separate statement, not asserted here.

## 1. Scaled intersection equation and bounded translation support

Write n(θ)=(cosθ,sinθ), m(θ)=(−sinθ,cosθ). The ellipse's radial function is
```
r_δ(θ)=(cos²θ/A²+sin²θ/B²)^{-1/2}
      =1+δ h(θ)+o(δ),    h(θ)=β+γ cos²θ,
```
uniformly in C^k on the angle circle for each fixed k, by differentiating the explicit positive denominator. A point r_δ n on the ellipse is on the translated circle exactly when
```
F_δ(θ)=[r_δ²−1+|p|²]/(2r_δ)−p·n=0.
```
A simple root is exactly a transverse intersection. For p=δ z the function F_δ/δ converges uniformly in C^1 on bounded z to
```
H_z(θ)=h(θ)−z·n(θ).
```

Every actual four-crossing translation satisfies |p|=O(δ), with constant depending on the fixed limiting coefficients. To prove this, suppose otherwise along a sequence. Common intersections bound |p| by A+1. Pass to a converging subsequence p→p0. If |p0|>0, the limiting two equal circles have at most two simple crossings when 0<|p0|<2, or a unique ordinary external tangency when |p0|=2; besides their neighborhoods no intersections survive compactness. The ordinary tangency gives nonzero second derivative in the angle equation and hence at most two local roots by Rolle. If |p0|>2 no intersections survive. Thus p→0. If |p|/δ→∞, divide instead by |p| and pass to the limiting unit direction p/|p|→u. Then F_δ/|p|→−u·n uniformly in C^1 because (r_δ²−1)/|p|=O(δ/|p|)=o(1) and |p|→0. This has exactly two simple roots, so all nearby functions have exactly two roots, contradiction. This proves the required bounded support of scaled translation sets.

## 2. Exact limiting caustic and classification of root-count regions

For any regular z, H_z has at most four zeros: it is a trigonometric polynomial of degree two (or substitute tan(θ/2) and obtain a quartic, with the possible point at infinity counted projectively). Its roots change count only when one is multiple. Simultaneously H_z=H'_z=0 is equivalent to
```
z=p(θ)=h(θ)n(θ)+h'(θ)m(θ).
```
Thus the full caustic (multiple-root set) is parametrized exactly by c=cosθ, s=sinθ:
```
p_x=c(β+2γ−γ c²),   p_y=s(β−γ c²).
p'(θ)=(h+h'')(θ)m(θ),   h+h''=β+2γ−3γ c².
```

Put c0=sqrt(β/γ), c_c=sqrt((β+2γ)/(3γ)), where 0≤c0<c_c<1. In the right half (c≥0) the caustic portion 0≤c<c0, if β>0, has strictly increasing x from 0 to X_base=2sqrt(βγ) and decreasing |y| from β to 0. This follows by differentiation of `x(c)=c(β+2γ−γc²)` and `y(c)=sqrt(1−c²)(β−γc²)`: their derivative ratio is −c/sqrt(1−c²), and x'>0 here. Its reflections in both axes form a central simple closed curve, with each side restricted to one quadrant. Its interior contains the origin and |x|<X_base.

The remaining right portion c∈[c0,1] is a closed loop parametrized by θ∈[−θ0,θ0], where θ0=acos c0. It starts and ends at (X_base,0), crosses the horizontal axis at (D0,0), D0=β+γ>X_base, and has its two cusps at ±acos c_c. To verify it is a simple Jordan loop despite the two cusps, consider the lower branch s≥0, y≤0. As c increases from c0 to c_c, x strictly increases until X_top=x(c_c), and then strictly decreases to D0. On the common x-range (D0,X_top) two possible c values give strictly different y values: their slopes dy/dx=−c/sqrt(1−c²), with the larger c giving the strictly more negative slope. Integrating from their shared cusp at X_top shows that the later branch has the strictly higher y throughout the overlap. On (X_base,D0) there is only the earlier lower branch. The two reflected upper branches have positive y; upper and lower meet only at the base and tip. Hence no additional self-crossings. This proves a simple closed loop in x≥X_base with interior disjoint from the central curve. The left loop is its reflection. At β=0 the central curve degenerates to the origin, and the two simple loops meet only there; the same branch proof applies with c0=0. The curve has finite length and area zero.

The complement consists of the interior of the central Jordan curve (if β>0), the interior of each of the two loops, and the connected unbounded exterior (the loops meet the central curve only at the two attachment points; no other bounded component is introduced). The number of simple roots of H_z is locally constant on this complement, by compactness of the angle circle and the implicit function theorem at each root. At z=0 with β>0, H_z>0, so the central interior has zero roots. At z=(X,0) with X> X_top large, solving β+γ c²−Xc=0 gives one c root strictly inside (−1,1), hence two angle roots; this sample lies in the exterior. In the right loop, take X_base<X<D0 on the axis: the same quadratic has two distinct roots in [0,1), both in (0,1) if β>0 (its discriminant positive, vertex inside, endpoints positive). If β=0 one root is c=0 and the other X/γ∈(0,1). In both cases each gives two simple angle roots, so the loop interior has four. Reflection handles left. This proves the exact limiting four-root region is the union of the two loop interiors; no assumption of small chart size is needed for this joint degeneration.

For reference the loop's extremal horizontal projection and vertical semiheight are
```
X_top=2(β+2γ)^{3/2}/(3 sqrt(3γ)),
Y_top=2(γ−β)^{3/2}/(3 sqrt(3γ)).
```
At x between X_base and D0 the loop is the full interval between the early lower/upper branches. At x beyond D0 and below X_top it has two disjoint vertical intervals between early and late branches, which is the indentation at the tip, not additional loops. This exact description is used in the rational controls.

## 3. Area coefficient and convergence from actual ellipses

Orient the right loop along θ from −θ0 to θ0; it starts at the leftmost point, traverses the upper branch and then the lower branch, hence clockwise. The signed line-integral area formula and p'= (h+h'')m give
```
L(β,γ)=−1/2 integral_{−θ0}^{θ0} det(p,p') dθ
      =− integral_0^{θ0} h(θ)(h+h'')(θ)dθ.
```
Simple Jordan curves with finitely many cusp points are rectifiable, so the standard Green area formula applies by piecewise smooth approximation, with the cusp parameters giving zero derivatives. The integrand expands to
```
β²+2βγ+(2γ²−2βγ)cos²θ−3γ²cos⁴θ.
```
Integrating gives the displayed closed formula. For β>0 write t=sqrt(γ/β−1), θ0=atan t, sin2θ0=2t/(1+t²), sin4θ0=4t(1−t²)/(1+t²)^2; substitution gives the arctangent expression directly. Its power series at t=0 starts with β²(8/105)t^7 (all lower powers cancel). At β=0, θ0=π/2 and both sine terms vanish, giving exactly πγ²/16.

Away from the caustic, the scaled limit H_z has only simple roots. Uniform C^1 convergence of F_δ/δ implies its actual number of transverse roots agrees for all sufficiently small δ for each such z (one per disjoint simple-root interval, none elsewhere). The caustic is contained in a finite-length curve, so has planar measure zero. The scaled actual four-crossing regions have uniformly bounded support by section 1. Dominated convergence now gives area(δ^{-1}T_δ)→2L(β,γ)>0. Undoing dilation gives the theorem for actual ellipses rather than only a formal trigonometric approximation.

## 4. Precision interpretation

Each limiting loop contains a rectangle of positive widths and is bounded by a finite rectangle. For any fixed β,γ with γ>β≥0, uniform function convergence implies a compact rectangle inside the loop remains within the actual scaled four-crossing translations for small δ: the simple-crossing property persists uniformly on compact subsets disjoint from the caustic. All actual scaled four-crossing translations are bounded. Thus a rectangular translation grid with independent uniform random phase and spacings h_x,h_y has hitting probability of order
```
min(1,δ/h_x) min(1,δ/h_y)
```
with constants depending on β,γ. This follows by exact grid phase probabilities for the inner/outer rectangles. In the earlier fixed-B cusp the same argument, using the explicit quartic interior rectangle and bounded scaled region, gives
```
min(1,ε²/h_x) min(1,ε^(3/2)/h_y).
```
Both are random-phase geometric opportunities, not lower bounds for every fixed aligned lattice nor a statement about all possible range incidences.

## 5. Exact rational independent controls

`c4-joint-degeneration-replay.py` uses exact Fraction arithmetic and Sturm sequences with the half-angle variable t=tan(θ/2). The limiting equation's numerator is
```
(β+γ+X)t⁴ −2Yt³ +2(β−γ)t² −2Yt +(β+γ−X).
```
For 8,200 rational translations on five shape coefficient pairs (β,γ)=(1,11/10),(1,2),(1,4),(1,10),(0,1), it independently counts real roots (404 zero, 7,726 two, 70 four). The predicted Jordan-loop membership is computed without a Sturm solver, instead by the monotonic caustic branches in c and certified rational bisection of x(c)=|X|, followed by directed squaring bounds on y(c). There were zero ambiguous boundary cases and all memberships agreed.

For each profile two actual rational ellipse pairs (δ=10^-5,10^-6) use A=1+(β+γ)δ, B=1+βδ, except β=0 uses B=1+δ² to make both semiaxes strictly increasing. Substituting the exact translated circle half-angle parametrization into the ellipse equation gives a separate rational quartic. All 16,400 Sturm checks agreed with the limiting root counts on this finite grid. This is an independent finite validation, not the asymptotic proof. Finally the arctangent series coefficient is checked exactly as 8/105.

Run `python3 c4-joint-degeneration-replay.py`; recorded output is `c4-joint-degeneration-replay.txt`.
