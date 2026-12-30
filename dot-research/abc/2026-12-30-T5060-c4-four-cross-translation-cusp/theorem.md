# C4 — Exact near-curvature-threshold measure of four-crossing relative translations

Normalize the larger ellipse by an affine similarity of its two principal coordinates to the unit disk. Keep p∈(0,1) fixed and let the smaller aligned ellipse have semiaxes (p,q), where q²=p+η and η>0 tends to zero. This is the curvature/Minkowski-summand threshold for two aligned ellipses increasing in both sizes: at η=0 its maximum curvature radius equals the unit circle's curvature radius exactly at the horizontal normals. Let W_η be the set of all planar relative translations h=(x,y) for which the ordinary two ellipse boundaries intersect in four distinct points. Then
```
area(W_η) ~ 32 sqrt(2) / [105 p² (1−p)^(3/2)] · η^(7/2).
```
The two equal lobes lie at translations near ±(1−p,0). The anisotropic scaling is exact in order: x displacement from that tip is O(η²), y displacement O(η^(3/2)), and the four intersection angles on the smaller ellipse are within O(sqrt η) of its corresponding tip. All constants in this statement can be chosen uniform on a compact subinterval of 0<p<1.

Along the positive horizontal translation axis, the four-intersection interval is exactly
sqrt((1−q²)(q²−p²))/q < x < 1−p,
whose width equals η² / [q²(1−p + sqrt((1−q²)(q²−p²))/q)].
This is a result about actual translation geometry and Lebesgue area, not the strong epsilon-net for the shape law. In the original physical coordinates multiply area by the larger ellipse's semiaxis product. For affine size law with fixed positive log-scale separation Δ and 1<λ<3, p=e^{−(λ+1)Δ}, q=e^{−(λ−1)Δ}, so q²/p=e^{(3−λ)Δ}; as λ↗3 these formulas give the precise (3−λ)^(7/2) shrinking of the four-crossing translation domain for fixed Δ, with p approaching e^(−4Δ). The compact-p qualification covers this use. This collapse does not itself bound an adversarial stock net.

## 1. Actual four-root equation and horizontal interval

Parametrize the translated smaller ellipse by (x+p cosθ, y+q sinθ). Its unit-circle power is
D(θ)=(x+p cosθ)²+(y+q sinθ)²−1.
It is a nonzero real trigonometric polynomial of degree at most two, so has at most four zeros on the circle, counting multiplicity. Four distinct zeros are automatically simple/transverse.

For y=0 use u=cosθ∈[-1,1]. Then
D=(p²−q²)u²+2xp u+x²+q²−1.
This concave quadratic has endpoints negative for 0≤x<1−p. Its maximum occurs at u*=xp/(q²−p²), less than 1 for all x≤1−p since q²>p. The maximum is x² q²/(q²−p²)−(1−q²). Thus there are exactly two distinct roots in (-1,1) (four θ roots) iff its maximum is positive and both endpoints negative. For x≥1−p at least the right endpoint is nonnegative (or no overlap), so four roots cannot occur. This gives the stated true interval. Its width identity follows by subtracting the two endpoint squares:
(1−p)²−(1−q²)(q²−p²)/q²=(q²−p)²/q².
In particular horizontal width is of exact quadratic order in η.

## 2. Limiting threshold has only two exceptional osculation translations

At η=0 fix the centered smaller ellipse B with support h_B(α) and curvature radius
ρ_B(α)=p² q²/h_B(α)^3, q²=p.
Its maximum is 1, attained precisely at the two horizontal normals; elsewhere ρ_B<1. The inner translation curve is
n(α)−p_B(α)=(1−h_B)n−h_B' τ,
where p_B=h_B n+h_B' τ is the smaller ellipse's unique support point, and outer translation curve is n+p_B. The first is the boundary of the convex body of h for which B+h⊂unit disk. Indeed h·n≤1−h_B(n) is exactly the support containment criterion. The difference h_C=1−h_B has h_C+h_C''=1−ρ_B≥0, strictly positive except those two isolated normals. The usual explicit support curve construction is particularly simple here: its candidate point h_C n+h_C' τ has all other support inequalities strict, since solving g''+g=1−ρ_B with zero initial g,g' at α gives the integral against sin(β−t) for the shortest angular interval from α to β. Its integrand has strict positive contribution for every separation 0<|β−α|≤π. The candidate therefore lies on the convex difference body's boundary and is its unique point with that normal (differentiability of the support function determines both normal and tangent coordinates). This also proves injectivity of the inner normal curve. The outer curve similarly parametrizes the strictly convex Minkowski sum of unit disk and B, each of its normals having one support contact. These two simple curves are disjoint, the inner body lies within radius 1−p and the outer boundary is outside or at radius 1+p.

At an ordinary common tangent of the boundaries, their support normals agree (inner tangency) or are opposite (outer tangency), so its translation belongs to one of these two curves. In the connected annular region between the two convex boundaries, crossings are transverse and their number is locally constant; at translation (1,0) the quadratic computation in Section 1 gives exactly two. Inside the inner body or outside the outer body there are none. On a tangency wall there is just one contact, by the support curve injectivity; these are contained or exterior contacts. All these unique contacts have multiplicity two in D unless inner curvature radii agree: differentiating power twice at tangency gives 2|p_B'(θ)|²(1−1/ρ_B) for an inner contact (outer has the plus sign). Thus the only higher-order contact translations are ±(1−p,0); the expansion below shows their zero order is exactly four.

All translating centers having a boundary intersection are bounded. If η tends to zero along any sequence of four-crossing translations, take a convergent subsequence of translations and of their four roots on the circle. Any group of r distinct roots collapsing to the same limit forces vanishing derivatives of D of orders zero through r−1 by repeated Rolle. The limiting threshold boundary geometry just proved permits total root multiplicity at least four only at those two exceptional translations, where the four roots all converge to their appropriate tip. Thus ALL four-crossing translations for sufficiently small η lie near these two points and their roots lie near the corresponding two tip angles. This compactness argument does not yet claim a rate.

## 3. Uniform rates from the four-root constraint

Near the positive tip write x=1−p+X, y=Y, and θ close to zero. At the reference η=X=Y=0 the θ⁴ coefficient of D is
−C, C=p(1−p)/4>0,
and the first three derivatives except the zeroth vanish. Hence throughout a sufficiently small fixed neighborhood D'''' is strictly negative and bounded away from zero, with all its derivatives bounded as needed.

A score with four distinct nearby zeros has three distinct zeros of D', two of D'', and one of D''' by Rolle. Since D''''<0, D''' is strictly decreasing and has its unique zero θ_c between them; D'' is maximized there. By D'''(0)=−2qY and the fourth-derivative bound, θ_c=O(Y). Set
A=D''(θ_c)>0, B=D'(θ_c), H=D(θ_c).
The two D'' roots lie at distances comparable to sqrt A on the two sides of θ_c: Taylor D''=A+(D''''(ξ)/2)(θ−θ_c)² and the uniform negative derivative bounds give both estimates. The three D' roots imply its values at those local minimum/maximum points straddle zero. Moving from θ_c to either of these points changes D' by at most O(A^(3/2)), by integrating the second-derivative bound on that interval, so |B|=O(A^(3/2)). The three D' roots themselves lie within O(sqrt A): Taylor D'=B+A u+(D''''(ξ)/6)u³, u=θ−θ_c, with the cubic coefficient negative bounded away from zero, excludes roots beyond a sufficiently large constant multiple of sqrt A. The two maxima of D are above zero and its intervening minimum below zero because there are four distinct zeros, so, evaluating D at these three stationary points, |H|=O(A²) follows from
D=H+B u+(A/2)u²+(D''''(ξ)/24)u⁴.
The same expansion, with negative bounded quartic coefficient, also localizes all four D roots to O(sqrt A) of θ_c.

Now the actual center parameter dependence gives
D''(0)=2(η−pX), D'(0)=2qY, D(0)=2X+X²+Y², D'''(0)=−2qY.
Since θ_c=O(Y) and its neighborhood is small,
A=2(η−p X)+O(Y²),
B=2qY+O((|η|+|X|)|Y|+|Y|³),
H=2X+X²+O(Y²).
Here q stays bounded away from zero. Therefore |Y|=O(|B|)=O(A^(3/2)), then |X|=O(|H|+Y²)=O(A²), and finally A=2η+O(A²), so A=Θ(η). These implications are uniform for all four-crossing inputs once sufficiently close to the exceptional tip, as already proved by compactness. Thus
X=O(η²), Y=O(η^(3/2)), θ=O(sqrt η).
The negative-x tip follows by reflection.

## 4. Universal limiting quartic and exact area constant

Within the positive tip lobe use scaled variables X=η² ξ, Y=η^(3/2) ζ, θ=sqrt η u. Taylor expansion with the actual coefficients above gives, uniformly with derivatives on bounded scaled sets,
D(sqrt η u)/η² → −C u⁴+u²+2 sqrt(p) ζ u+2ξ.
The previous localization shows all contributing translations/roots lie in fixed bounded scaled sets. Off the discriminant of the limiting quartic, this convergence preserves the four-root classification: four distinct simple real roots give nearby strict alternating signs and hence four physical roots; if a sequence of four physical roots persisted at a point with fewer simple limit roots, boundedness and derivative convergence would force a repeated limiting root by the same Rolle argument, contradiction. The discriminant set has area zero, being parametrized by the equations f(u)=f'(u)=0 in the two parameter plane. Thus by dominated convergence the scaled area tends exactly the parameter-plane measure of the four distinct real-root region of this quartic.

Set w=sqrt C u and use normalized parameters
a=2C ξ, b=2 sqrt(p C) ζ.
After multiplying by C the quartic becomes
f(w)=−w⁴+w²+bw+a.
It has four distinct real roots iff its two maxima are positive and its intervening minimum negative. The three distinct stationary points exist for |b|<b_c=4/(3 sqrt 6). For 0≤b<b_c let w1<w2<w3 be their roots of b=4w³−2w. Write g(w)=−w⁴+w²+bw. At a stationary point g=3w⁴−w². The right maximum is at least the left for b≥0 (their difference is zero at b=0 and derivative w3−w1>0). Hence the allowed a interval has length g(w1)−g(w2). The four-root area in (a,b) is twice its integral over b∈[0,b_c]. On substitution of b=4w³−2w the antiderivative of g db is
F(w)=36 w⁷/7−18 w⁵/5+2 w³/3.
As b increases from 0 to b_c, w1 goes from −1/sqrt2 to −1/sqrt6 and w2 from zero to −1/sqrt6. Their integrated difference is F(1/sqrt2)=8/(105 sqrt2). The area is therefore 8 sqrt2/105.

The Jacobian of (ξ,ζ)↦(a,b) is 4 sqrt(p) C^(3/2). The actual translations contribute η^(7/2) from the two scaled coordinates. Multiplying by two identical reflected tips, total constant is
2 · (8 sqrt2/105)/(4 sqrt(p) C^(3/2))
=32 sqrt2/[105 p²(1−p)^(3/2)].
This proves the claimed asymptotic rather than just a lower bound on one cross-section.

## 5. Independent exact finite controls

Run `python3 replay.py` (standard library Fraction only). The controls use p=1/5,1/2,4/5, which make sqrt C rational; eta=2^(−2k), k=3,…,7, and actual translations x=1−p+eta² ξ, y=eta^(3/2) z/q with z rational. Although q itself can be irrational, q² and qy and y² are exact rationals, so the actual boundary intersection polynomial is rational. Substituting tan(θ/2)=sqrt(eta) w/(2 sqrt C) yields the exact degree-four polynomial in w scaled by C/eta²; the top harmonic and all root counts are physical. The code independently counts real roots by rational Sturm remainders, not approximate angles. It checks the exact horizontal interval algebra and computes the stationary integral coefficient 8/105 using rational arithmetic. It uses a fixed normalized 1/40-spacing grid in the (a,b) quartic parameter plane to compare actual finite-eta masks with the limit masks. These grid observations are only reproducible finite checks; the analytic root localization, dominated convergence and integral above prove the area limit.

Native exit 0: 18,000 actual exact quartic root counts, 45 exact horizontal phase controls. The normalized reference grid has 174 four-root cells and grid area 87/800, close to the true area 8 sqrt2/105; for all three tested p the four-root grid mask agrees exactly with the limiting mask once eta≤1/1024. This is not a claim that the actual continuous regions agree exactly at finite eta, nor that the grid area is the true area. The proofs above account for all continuous translations.
