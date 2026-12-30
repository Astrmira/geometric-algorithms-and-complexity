# C4 — Complete near-equal-scale four-crossing translation area phase for the affine ellipse law

Take a unit-circle reference ellipse, and another coaxial ellipse of axes
p=e^(−(λ+1)ε), q=e^(−(λ−1)ε),
with fixed λ≥0 and ε↓0; this is the affine axis law after normalizing the reference and orienting the parameter (the sign-symmetric slopes can be exchanged by the usual axis/time symmetry). Let W_ε(λ) consist of all relative translations for which their boundaries have four distinct intersections. Then the actual physical translation area has the exact leading law
area(W_ε(λ)) ~ ε² A(λ) whenever A(λ)>0,
with
```
A(λ)=π(3/2−λ²),                                      0≤λ≤1;
A(λ)=2{(7λ−6)/4 · sqrt((3−λ)(λ−1))
       −(λ²−3/2) · acos(λ−2)/2},                     1<λ<3;
A(λ)=0,                                             λ≥3.
```
In the outer range λ≥3 the area is actually zero (no four crossings at any positive ε). At λ=1 the two formulas agree at π/2. At the inner-to-outer curvature threshold λ↗3,
A(λ) ~ (4 sqrt(2)/105)(3−λ)^(7/2).
This is an actual area asymptotic for relative translations, with λ fixed in the ε→0 limit; convergence need not be uniform close to the threshold. Multiplying by the two reference axes' product restores original physical area. It is not the open strong-net bound for λ≠1.

This result is complementary to the separately frozen fixed-p curvature-threshold cusp theorem `c4_four_cross_translation_cusp` (theorem SHA 608c2bfa69c6e51e92247f95fe34cb9a71e310c335a1fb769afc260aacb9d425). The present result takes the two sizes to equality; that theorem lets q² approach p with p fixed away from 0,1. Their threshold exponents and constants agree after the appropriate regime expansions, but no interchange of unproven limits is needed.

## 1. All four-cross translations have order ε, and the exact limit score

Write the true circle power along the translated ellipse as
D(θ)=(x+p cosθ)²+(y+q sinθ)²−1.
It is a degree-two trigonometric polynomial, hence at most four zeros counting multiplicities unless identically zero (the two different axes here ensure nonzero for ε>0).

If ε→0 and four distinct roots persist, the relative centers (x,y) are bounded by intersection existence. Any nonzero limiting center gives two unit circles with either two transverse intersections, one double tangency, or none. None can support four limiting zeros counting multiplicity. In detail, along a convergent root subsequence, m coalescing distinct roots force vanishing derivatives through order m−1 in the limit by repeated Rolle; the limiting unit-circle power at nonzero center has at most two zeros counting multiplicity. Thus h=(x,y) must tend to zero. Moreover ||h||/ε stays bounded for all four-cross translations: otherwise divide D by 2||h|| and take a subsequence of the unit direction h/||h||. Since p,q differ from 1 by O_λ(ε), these normalized trigonometric polynomials and their derivatives converge to a unit direction dot (cosθ,sinθ), which has just two simple roots on the circle. This again contradicts four roots by the same multiplicity argument. This is a uniform localization O_λ(ε) proved by compactness, not a prior restriction of the translation domain.

Set x=ε X,y=ε Y. Uniformly with derivatives on bounded scaled sets,
D(θ)/(2ε)→F(θ)=X cosθ+Y sinθ−h(θ),   h(θ)=λ+cos2θ.
Thus the desired area coefficient is exactly the area of the four-real-distinct-root locus for the limit trigonometric polynomial. To justify the area passage after its geometric description below: a four-simple-root limit gives alternating strict sign tests and hence four physical roots for small ε. Conversely if a limit with only simple roots had fewer than four, convergence of four physical roots on the compact angle circle and Rolle would be impossible. The repeated-root parameter set of this limit polynomial is the image of the smooth compact envelope curve from Section 2 and has plane measure zero. The normalized translation support is bounded by the localization proof, and the envelope image and its four-root regions are bounded. Dominated convergence therefore gives precisely their Lebesgue area as A(λ). No finite-angle sampling is used for this continuous-area argument.

## 2. The exact envelope and its possible self-intersections

With n(θ)=(c,s)=(cosθ,sinθ) and τ(θ)=(-s,c), the repeated-root equations F=F'=0 give the envelope
E(θ)=h n+h' τ
    =( c(λ+3−2c²), s(λ−3+2s²) ).
Its derivative is (h+h'')τ=(λ−3 cos2θ)τ. Outside this envelope the number of simple zeros of F is locally constant by continuity/implicit tracking of nondegenerate roots.

There is a useful complete self-intersection test. If E(α)=E(β) for distinct angles, F at that parameter has double zeros at both angles. A degree-two nonzero trigonometric polynomial cannot have more than these four zeros with multiplicity. It must be proportional to
sin²((θ−α)/2) sin²((θ−β)/2),
as follows by multiplying the Laurent polynomial by e^(2iθ) and using the four roots. Accordingly its sign is constant away from the roots. Its mean over the angle circle is −λ. For λ>0 the factor coefficient is therefore negative; for λ=0 constant nonzero sign is impossible. Comparing its highest harmonic to F's −cos2θ forces α+β≡0 modulo 2π: the product's highest harmonic is (C/8) cos(2θ−α−β) with C<0. Thus every distinct-parameter self-intersection is on the x-axis, with symmetric angles, and can be read exactly from E's displayed y coordinate. No other crossing of the envelope is possible.

## 3. The phase below, at, and above one

For 0≤λ<1 the x coordinate of E has the sign of c, and the y coordinate has the opposite sign of s (except the zeros corresponding to the axes); they cannot vanish simultaneously. The preceding double-root test shows no distinct-parameter self-intersection: the only possible y=0 angles are 0 and π, and these are not the symmetric distinct pair required. Thus E is a simple closed Jordan curve, with possibly cusp points, and winds clockwise around the origin. One may see its winding directly by the nonvanishing same-quadrant linear homotopy to (cosθ,−sinθ). The origin is therefore inside. At the origin F=−(λ+cos2θ) has exactly four simple roots if λ<1. Outside, a sufficiently large horizontal translation gives exactly two roots (the quadratic in cosθ has only one root in [-1,1]). Since root count is constant off the simple curve, the whole interior is exactly the four-root region. The signed Green area of E is
(1/2)∫_0^(2π) det(E,E') dθ
 = (1/2)∫ h(λ−3cos2θ) dθ
 = π(λ²−3/2).
It is clockwise, so the ordinary area is π(3/2−λ²).

At λ=1 the same envelope has only one distinct-parameter self-intersection, the origin represented by θ=π/2 and 3π/2. E splits into two simple lobes in the positive and negative x halfplanes attached at that point (y changes sign oppositely to s except there and at the tips). At an x-axis point with 0<X<2, F=X cosθ−2 cos²θ gives four distinct simple roots, placing the first lobe in the four-root region; reflection gives the second. Their exterior is connected and has two roots. The signed integral over both clockwise lobes gives total area π/2, as required. The origin itself is a repeated-root boundary point, not a four-distinct-root case.

## 4. The two-cusp lobe phase for 1<λ<3

Define θ*=acos(λ−2)/2∈(0,π/2), c*=cosθ*=sqrt((λ−1)/2). The envelope at ±θ* goes through the same right node (x0,0), x0=4c*=2sqrt(2(λ−1)); the rightmost horizontal-normal tip is (λ+1,0), with λ+1>x0 since the difference of their squares is (3−λ)². The right loop is E on [-θ*,θ*], closed at that node; its reflection is the left loop. On (0,θ*) the y coordinate is negative, and on (-θ*,0) it is positive. There are no other distinct-angle self intersections by Section 2. Each such loop is simple, with a cusp on each side where λ−3cos2θ=0. Its x coordinate lies at least x0 with strict inequality except the two endpoints: E'_x=−(λ−3cos2θ)sinθ first positive then negative, so the two endpoint x values give its minimum. The two lobes are consequently disjoint.

For completeness the other envelope arcs form the boundary of the convex Wulff core
K={z: z·n(θ)≤h(θ) for all θ}.
Here h≥λ−1>0, so K has an interior. Its true convex support function is h on all normals outside the right/left sectors of angular half-width θ*, and x0 cosθ on the right sector (with corresponding reflected expression on the left). The piecewise function and its first derivative match at the sector joins; its curvature radius h_K+h_K'' is zero inside those corner sectors and positive on the remaining arcs. It is a convex support function by the ordinary support-curve integral criterion (same argument as the companion cusp theorem). In the sector, h−x0 cosθ=2(c−c*)²≥0. Thus the specified support body is inside K. Conversely the two actual normal inequalities at ±θ* imply every intermediate sector inequality of that corner support by writing its normal as a positive combination of the two endpoint normals. Reflection handles the left sector. Hence K equals that body, and its boundary is the non-loop envelope arcs joined at ±node. Each loop is attached only to its corresponding node and lies otherwise beyond the vertical support line of K.

There are now four kinds of complementary components of the envelope graph: interior K, the two lobe interiors, and the connected outer region. This follows from the Jordan curve theorem, since the two simple lobe discs are each attached to the convex core in just one distinct boundary point and lie in disjoint exterior halfplanes. Within K there are no zeros of F (all its support inequalities strict for interior points). In the right lobe a sample x-axis translation x0<X<λ+1 has four roots, as its quadratic in c=cosθ is
X c−(λ−1+2c²).
The two roots c_±=(X±sqrt(X²−8(λ−1)))/4 are distinct and between zero and one. This sample lies in the right lobe between its two x-axis boundary points (node and tip). The left lobe follows by reflection. A far-exterior horizontal point gives two roots, so the connected outer region has exactly two. It follows that the two lobe interiors are precisely the four-root region.

The right lobe is clockwise: at the tip θ=0 its boundary velocity is downward and the interior lies left of the tip. Its area is the negative of its signed Green integral
L=−∫_0^(θ*) h(θ)(λ−3cos2θ) dθ.
Since h(λ−3cos2θ)=λ²−3/2−2λ cos2θ−(3/2)cos4θ, substitute sin2θ*=sqrt((3−λ)(λ−1)), cos2θ*=λ−2, to obtain
L=(7λ−6)/4 sqrt((3−λ)(λ−1))−(λ²−3/2)θ*.
Both tips contribute 2L. The threshold series as λ↗3 is explicit. Set u=sqrt((3−λ)/2), θ*=arcsin u, λ=3−2u². Substitution and the elementary sine expansion yield
L=(32/105) u^7+(16/105) u^9+O(u^11).
In particular the total area has the stated 7/2 power and coefficient. The first three odd terms vanish exactly, not as a numerical fit.

## 5. Outer slopes

For λ≥3 the smaller ellipse's two axes both shrink and q²≤p, so its curvature radius is everywhere at most that of the reference unit circle. The difference support 1−h_B is a true convex support function (curvature radius nonnegative), and the inner and outer tangency curves give no four intersections, exactly as in the companion fixed-p threshold proof. Thus the actual area is zero for all positive ε, including λ=3. Equivalently the limit h=λ+cos2θ has nonnegative curvature radius, so its support curve has no loop.

## 6. Exact finite controls

Run `python3 replay.py` and the additional `python3 fine-replay.py` (standard library Fraction only). They use exact rational slopes 0,1/2,1,2,11/4,47/16,3. To keep the actual shape law EXACT choose λ=m/n and r=1−t_h rational with t_h dyadic; set p=r^(m+n), q=r^(m−n). These are precisely the physical shape-law axes at ε=−n log r. The actual translations use n t_h·(X,Y), asymptotically the same as ε(X,Y). Both actual circle intersection quartics and the limit trigonometric quartic are counted by rational Sturm remainders with projective root at infinity included when the top coefficient vanishes. Actual crossing signs are not floating-point approximations. For suitable fixed grids in each phase the tests compare complete four-root masks, not just total counts; the two very near-3 slopes have an additional much-finer scale refinement. The first nonzero cusp series coefficients 32/105,16/105 are independently computed from rational binomial and arcsine Taylor formulas.

Native exit 0 in both runs: 37,344+12,096 exact finite actual ellipse-circle root counts, 12,448+4,032 exact limit trig quartic counts, and 10+4 explicit horizontal phase controls. The fine run reaches exact finite-grid four-root mask agreement for λ=11/4 and λ=47/16 once its step is sufficiently small, while its coarser λ-near-3 grids earlier differed substantially. This illustrates the nonuniformity of the ε→0 limit near the threshold, not a quantitative uniform convergence assertion. The grid quadratures are finite diagnostics, not substitutes for the proven analytic Green area or the dominated-convergence argument.
