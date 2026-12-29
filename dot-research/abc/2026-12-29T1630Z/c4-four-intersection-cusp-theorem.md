# Four-intersection translation cusp: exact transverse domain and 7/2 area onset

**Scope.** C4, two fixed planar axis-parallel ellipses with translations varying freely. This strengthens the exact pairwise pseudodisk criterion in `c4-shape-poset-theorem.md` near the non-pseudodisk transition. Normalize the smaller ellipse to the closed unit disk by the common diagonal affine transformation. Fix B>1, let k=1+ε, A=B²k, and let ε>0 tend to zero. The larger ellipse E has center origin and semiaxes (A,B). The smaller unit circle has center p=(X,Y). Only two-dimensional center translations vary here. Boundary intersections are counted as four distinct transverse crossings. No assertion about the unrestricted primal strong-net order is implied.

**Theorem.** For every fixed B>1 and sufficiently small ε>0, the four-crossing translation set is the disjoint union of two reflected open cusp regions near (±(A−1),0). For the right one define
```
J=1−B^{-2}, L=k²−B^{-2},
Y_c=(k^{2/3}−1)^{3/2}/sqrt(L),
Ψ(y)=y−k y/sqrt(1+L y²).
```
For each |Y|<Y_c let y_-<y_0<y_+ be the three real roots of Ψ(y)=Y, and define
```
G_Y(y)=A sqrt(1−y²/B²)−sqrt(1−(y−Y)²).
```
Then the exact right region is
```
|Y|<Y_c,  max(G_Y(y_-),G_Y(y_+)) < X < G_Y(y_0).
```
In particular the vertical halfwidth is exactly Y_c, and all its X values differ from A−1 by O_B(ε²). There is a full asymptotic two-dimensional area law:
```
area(right region) ~ [32/(105 sqrt(2) J^{3/2})] ε^{7/2}.
area(all four-crossing translations) ~ [64/(105 sqrt(2) J^{3/2})] ε^{7/2}.
```
For the original smaller semiaxes a,b, multiply translation area by ab. The height and width orders are sharp: Y_c~(2/3)^{3/2} ε^{3/2}/sqrt(J), and at Y=0 the exact horizontal width is
```
A−1−sqrt((B²−1)(A²/B²−1)) ~ ε²/(2J).
```

## 1. Independent algebraic check on the central horizontal slice

For d=|X| and Y=0, substitute y²=1−x² in the two intersection equations (equivalently center smaller at origin and larger at (d,0)):
```
q(x)=(B²−A²)x²−2B² d x+B² d²+A²(1−B²)=0.
```
A>B² gives negative leading coefficient. Its discriminant divided by four is A²B²(d²−Dmin²), where Dmin²=(B²−1)(A²/B²−1). Each distinct root in (−1,1) gives two transverse crossings. At d<D0=A−1, both endpoint values q(±1) are negative and the vertex lies strictly inside (−1,1) because B²(A−1)<A²−B². Thus four crossings iff Dmin<d<D0. Conversely two distinct roots strictly inside give q(−1)<0, hence d<D0, and discriminant>0, hence d>Dmin. This independently proves the full one-axis interval, including the case crossing through the smaller circle's apex, without relying on arc-root enumeration.

## 2. Global localization, not an assumption of a local branch

At ε=0 put A0=B². The support function of E0 is h(θ)=sqrt(A0² cos²θ+B² sin²θ). Its radius of curvature in normal-angle coordinates satisfies
```
h+h'' = A0² B²/h³ ≥ B²/A0=1,
```
with equality only at the two horizontal tip normal angles θ=0,π. (This follows directly by differentiation.) To show uniqueness of any internal tangent contact of the unit circle at this threshold, set q=h−1. At a hypothetical common boundary point of same outward normal n(θ), the smaller center is p=q(θ)n(θ)+q'(θ)t(θ), where t is the unit tangent. For any other angle φ, take the representative of φ−θ in [−π,π]. The exact integral identity
```
q(φ) − q(θ)cos(φ−θ) − q'(θ)sin(φ−θ)
  = integral from θ to φ of (q+q'')(u)sin(φ−u) du
```
is strictly positive if φ≠θ: q+q''≥0 and is positive except at the two isolated tip angles, and the oriented sine kernel is nonnegative on this integration segment. Thus p·n(φ)<h(φ)−1 for every φ≠θ. The unit disk at p lies within E0 and touches it only at θ. For opposite outward normals, the separating common support line instead gives unique external tangency. These arguments apply to all center translations.

Consider any sequence ε_j↓0 of actual four-transverse-intersection translations. Their centers are bounded since their unit circles intersect ellipses of bounded diameter. Pass to a convergent subsequence of centers and boundary points. At threshold ε=0, there are at most two distinct common points by the exact pseudodisk criterion. If they are transverse, each has at most one nearby intersection by the implicit function theorem; compactness excludes additional intersections away from these neighborhoods. If any is tangent, its uniqueness follows above. External tangency, and ordinary internal tangency with radius of curvature >1, have a nonzero second derivative in a common local graph representation (sum of curvatures externally, difference internally). On a sufficiently small neighborhood this derivative remains bounded away from zero under nearby translations and shapes. Rolle's theorem then allows at most two intersections near that contact. Therefore a limiting center of four crossings can only be one of the two tip tangency centers (±(A0−1),0), where the curvature radius equals one.

This compactness argument proves that for all sufficiently small ε, every four-crossing translation and all four crossing points lie in arbitrarily small fixed charts about one of the two tips. Near the right tip both compared boundaries are their right graphs. In any sufficiently small fixed interval |y|<η, both radicals of G_Y(y) are positive for all parameters under consideration. At ε=0,Y=0,X=A0−1 the arc difference G_0(y)−X is positive at y=±η, by the unique internal tangent contact. Consequently fixed chart endpoint signs remain strictly positive for all sufficiently close centers and axes.

## 3. Exact stationary geometry in the chart

The arc difference is F(y)=G_Y(y)−X. Its derivative is
```
F'(y) = (y−Y)/sqrt(1−(y−Y)²) − k y/sqrt(1−y²/B²).
```
The map s→s/sqrt(1−s²) is strictly increasing on (−1,1). Solving F'=0 using matching signs gives, exactly and without introducing extraneous squared roots,
```
y−Y = k y/sqrt(1+L y²),  or  Y=Ψ(y).
```
Moreover the sign of F'(y) is the sign of Ψ(y)−Y on the chart. The derivative
```
Ψ'(y)=1−k/(1+L y²)^{3/2}
```
is positive on the two tails and negative between the stationary heights ±sqrt((k^{2/3}−1)/L). At those heights its extreme values are ±Y_c with opposite signs. Hence there are precisely three distinct roots of F'=0 only if |Y|<Y_c; for equality there are only two distinct roots, and outside there is one. Four distinct intersection roots force at least three distinct derivative zeros by Rolle.

For |Y|<Y_c all three Ψ roots lie in the small chart and satisfy y=O_B(sqrt ε), uniformly. To see this, Y_c=O_B(ε^{3/2}), the two extrema occur at O_B(sqrt ε), and for y beyond a sufficiently large constant multiple of sqrt ε within the fixed chart,
```
Ψ(y)=y [L y²−(k²−1)]/[sqrt(1+L y²)(sqrt(1+L y²)+k)]
```
has |Ψ(y)|≥c_B |y|³. At the fixed chart endpoints its absolute values have fixed positive limits, so the monotone tails reach every relevant Y strictly inside. These estimates confine all three root locations as claimed. They also ensure y−Y stays in (−1,1), so the exact stationary equation is valid for all of them.

As y increases through the three derivative roots, the derivative sign alternates −,+,−,+. Thus y_-,y_+ are local minima, y_0 is the intervening local maximum. The chart endpoints have positive F values. Four transverse roots exist precisely when both minima have negative F and the maximum has positive F, which is the stated strict X interval. For necessity apply Rolle and monotonicity; for sufficiency use the four sign-change intervals, each giving a simple crossing. Two conics cannot have more than four isolated crossings; alternatively the localization argument excludes other points once small ε and centers close are established. To verify the centers in this sufficiency direction are indeed close, Taylor expansion at y=Y=0 with the bounds just proved gives G_Y(y_j)=A−1+O_B(ε²) uniformly. The asserted X window automatically forces X near A−1 and y near the tip. Hence no circular locality assumption is used. Reflection about the origin gives the left chart, and the two centers stay a fixed positive distance apart since B>1.

## 4. Scaled quartic and exact leading area

Use the normalized coordinates
```
y=sqrt(2ε/J) t,
Y=ε^{3/2} v/sqrt(2J),
X=A−1−ε² u/J.
```
For bounded t,v,u, Taylor expansion of the two explicitly positive radicals, uniformly on the chart, yields
```
(J/ε²) F(y) = u + t⁴/2 − t² − v t + O_B(ε).
```
Indeed quadratic terms contribute −ε y²/2−Yy+Y²/2, the quartic term is J y⁴/8 plus O_B(ε y⁴+|Y||y|³), and the remaining terms are O_B(y⁶+Y²). Dividing by ε² gives the claimed error. The scaled stationary equation similarly has v=2(t³−t)+O_B(ε), uniformly for bounded t, from the exact Ψ formula. The normalized vertical halfwidth tends to v_c=4/(3sqrt 3). For every fixed |v|<v_c the three real critical points converge to the three distinct real roots of 2(t³−t)=v, by monotone critical branches and uniform convergence. The limiting scaled horizontal width is the difference between the intermediate local maximum and the higher local minimum of the polynomial H_v(t)=t⁴/2−t²−v t. Outside the limiting vertical interval the width vanishes. The estimates in section 3 bound scaled width and scaled vertical support uniformly. Therefore bounded dominated convergence applies to the area integral; behavior at the two endpoints is irrelevant.

For v≥0 the higher minimum is the left one (reflection strictly lowers the right-side values when v>0). The left minimum moves from t_-=-1 to −1/sqrt 3 while the intermediate maximum moves from t_0=0 to −1/sqrt 3. At any critical point the relation v=2(t³−t) gives H_v(t)=t²−(3/2)t⁴. Thus half the scaled area's integral is
```
I = integral_0^{v_c} (H_v(t_0(v))−H_v(t_-(v))) dv
  = integral_0^{-1} (t²−3t⁴/2) * 2(3t²−1) dt
  = integral_0^{-1} (9t⁴−2t²−9t⁶) dt
  = −9/5+2/3+9/7 = 16/105.
```
The other half is equal by reflection, giving 32/105. The physical area Jacobian is ε^{7/2}/(sqrt(2) J^{3/2}), proving the sharp leading coefficient. Both regions have equal area. The formulas for Y_c and the horizontal Y=0 slice follow directly from sections 1 and 3. This proof is analytic; it does not infer a universal law from a finite numerical experiment.

## 5. Exact independent controls

`c4-four-intersection-cusp-replay.py` checks the direct conic intersection quadratic independently of the arc derivation on 136 exact rational one-axis controls, including eight cases with the crossing root switching through the smaller apex.

For the two-dimensional scaled form it selects 221 rational (u,v) profiles of the quartic with five ordered alternating-sign samples and margin at least 1/100. To avoid floating roots in constructing data it sets ε=J δ²/2, y=δt, Y=Jδ³v/4 and X=A−1−Jδ⁴u/4, for B in {5/3,13/5,1001/1000}, δ in {1/1000,1/10000}. Every one of 1,326 actual rational translations has all five exact alternating signs by integer square-root enclosures (6,630 arc checks), with normalized clearance >1/200. The script also independently encloses k^{2/3} by integer cube-root bisection, checks 24 impossible vertical offsets and six controls on scaled critical halfwidth squared converging to 16/27. The area antiderivative evaluates in exact rational arithmetic to 32/105. These are finite controls of the analytic theorem, not a replacement for it.

Run `python3 c4-four-intersection-cusp-replay.py`; recorded exact output is in `c4-four-intersection-cusp-replay.txt`.
