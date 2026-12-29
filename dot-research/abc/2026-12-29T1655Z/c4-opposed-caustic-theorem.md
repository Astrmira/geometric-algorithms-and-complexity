# Opposing-axis ellipse pair: single four-intersection caustic and exact area

**Scope.** C4, fixed pairs of axis-parallel ellipse shapes, arbitrary planar translations. This completes the pair-level four-transverse-intersection translation classification together with `c4-shape-poset-theorem.md` and `c4-exact-nested-caustic-theorem.md`. It does not claim the open unrestricted strong-net cost characterization.

Normalize one shape to the unit circle. Assume the other ellipse has semiaxes A>1>B>0 (strictly opposing axis orders; if needed exchange axes). Let E be centered at origin, and T(A,B) the set of centers of a unit circle having exactly four transverse intersections with E. Define
```
h(θ)=sqrt(A² cos²θ+B² sin²θ),
ρ(θ)=A² B²/h(θ)^3,
p_i(θ)=((A²/h(θ)−1)cosθ,(B²/h(θ)−1)sinθ).
```

**Theorem.** The inner offset caustic p_i over the full normal-angle circle is a simple closed Jordan curve with four cusps, winding clockwise once around the origin. Its open interior is precisely T(A,B). Consequently its exact area is
```
area(T(A,B)) = perimeter(E)−π(AB+1)
             = 4A E(π/2,1−B²/A²)−π(AB+1),
```
where E(φ,m) is the standard incomplete elliptic integral of the second kind. The formula also agrees with the total area of the two nested loops at the boundary B=1, A>1, though the topology becomes two separate open loops touching at the origin there.

In particular the area has two simple quantitative bounds, valid at all A>1>B:
```
π(A−1)(1−B)+π(A−B)²/(8A)
 ≤ area(T)
 ≤ π(A−1)(1−B)+4(A−B)²/(3A).
```
If A=1+aδ+o(δ), B=1−bδ+o(δ) for fixed a,b>0, δ↓0, then
```
area(T) ~ [π (a²+10ab+b²)/8] δ².
```
For the original shape pair multiply the normalized translation area by the product of the semiaxes of the ellipse used as the normalization.

## 1. Exact topology and identification of region

As in the nested exact caustic theorem, all multiple circle/ellipse intersections occur on the two offset caustics p_i=r−n and p_o=r+n, where r=h n+h't is the ellipse point with outward normal n. The outer caustic p_o is the strictly convex boundary of E+unit disk. Each point of p_i lies strictly inside that outer convex curve, by the support-normal equality argument given there. Root counts are locally constant on the complement of these caustics, and at most four isolated intersections can occur for the two distinct conics.

For opposing axes, A²/h−1>0 and B²/h−1<0 at every normal angle. Thus p_i has coordinate signs (sign cosθ, −sign sinθ), with only the four natural axis intersections. As before use c=cosθ in the lower right quadrant:
```
x(c)=(A²/h(c)−1)c,    y(c)=sqrt(1−c²)(B²/h(c)−1), 0≤c≤1,
dx/dc=ρ−1,  dy/dx=−c/sqrt(1−c²).
```
Here the unique cusp c_c∈(0,1) is h(c_c)=(A²B²)^{1/3}, since ρ at c=0 is A²/B>1 and at c=1 is B²/A<1, and h increases strictly. The arc starts at (0,B−1), strictly increases in x until its cusp, thereafter decreases in x to (A−1,0). Its y is strictly negative except the last endpoint. On the overlapping x-range (A−1,x(c_c)), the two lower-right branches have different c; the later branch has larger c, hence more negative slope dy/dx. Integrating this strict slope difference back from their common cusp shows distinct ordinates (the later one higher), hence no self-crossing. The four reflected arcs lie in disjoint open quadrants and join only at their axis endpoints. The whole inner curve is therefore a simple closed Jordan curve, with one cusp per quadrant.

Its winding number about the origin is −1: replace the positive factor of cosθ and the negative factor of sinθ in p_i continuously by +1 and −1, respectively; the interpolated curves never pass through zero, and the resulting (cosθ,−sinθ) has winding −1. Thus the origin belongs to the bounded interior. At p=0 the ellipses have exactly four transverse concentric intersections, as proved by the rational squared-coordinate test in the shape-pair theorem. Therefore this whole inner curve interior has four crossings by local constancy. The connected region between inner and outer Jordan curves has exactly two crossings, sampled by a center just inside the outer tangent on the horizontal axis. The unbounded exterior has none. Centers on either caustic have at least one tangent contact and cannot have four transverse crossings of two conics. This gives the exact region classification.

The nested limit B=1 has p_i passing through the origin at the two vertical normals. Its opposite quadrant arcs then form the two attached loops, as in `c4-exact-nested-caustic-theorem.md`; the signed area integral below sums both loops and is continuous at this limit.

## 2. Exact area identity

The orientation is clockwise, as also proved by winding −1. Since p_i=(h−1)n+h't and its derivative is (ρ−1)t, the signed Green line integral gives
```
area(T) = −1/2 integral_0^{2π}(h−1)(ρ−1) dθ.
```
The area formula applies to the rectifiable Jordan curve with four isolated zero-speed cusp points. Expanding the product yields terms hρ, h, ρ, and 1. The ellipse area identity (ordinary support-parametrized Green formula) gives ∫hρ/2=area(E)=πAB. Also ∫ρ is perimeter(E) because d arclength=ρ dθ; ∫h=∫(h+h'')=∫ρ by periodicity. Consequently the area is exactly perimeter(E)−πAB−π. The standard elliptic integral formula for the perimeter follows by parametrizing (A cosφ,B sinφ), giving the stated expression. This is the negative signed area of the inner parallel curve, not an assertion that a nonconvex erosion has that signed area.

## 3. Quantitative bounds and opposed near-equal regime

By integrating support h, the perimeter difference from π(A+B) has the exact identity
```
P(E)−π(A+B)
  = (A−B)^2 integral_0^{2π}
       cos²θ sin²θ/[h(θ)+A cos²θ+B sin²θ] dθ.
```
This follows by rationalizing the difference h−(A c²+B s²). The denominator is at most 2A and at least A|cosθ|. Since ∫ cos²θ sin²θ=π/4 and ∫|cosθ| sin²θ=4/3, the excess lies between π(A−B)²/(8A) and 4(A−B)²/(3A). Add the identity π(A+B−AB−1)=π(A−1)(1−B) to obtain the two area bounds. A second upper bound, useful when B is bounded away from zero, is π(A−B)²/(8B) in place of 4(A−B)²/(3A) because the denominator is at least 2B.

In the near-equal opposed regime A=1+aδ+oδ, B=1−bδ+oδ, the denominator converges uniformly to 2; equivalently sandwich its integral between the two bounds π/(8A) and π/(8B). Thus perimeter excess relative to π(A+B) is asymptotic to π(a+b)^2 δ²/8. Add π(A−1)(1−B)~πab δ². This proves the stated coefficient. No inference from finite samples is needed.

## 4. Full arbitrary pair classification after normalization

For any two positive axis vectors, normalize one ellipse to the unit circle and, if both normalized axes are small, interchange which ellipse is normalized. If the axes order oppositely strictly, exchange axes to obtain A>1>B and use the single-loop theorem above. Otherwise arrange A≥B≥1 (possibly after exchanging axes):
- if A≤B² the pair is compatible and there is no four-crossing translation, by the exact log-cone criterion;
- if A>B², the four-crossing set is the union of two reflected open caustic loops, with exact area and dimensions in the nested theorem.
Equal shapes give no four crossings; one equal semiaxis is covered by B=1 in the nested theorem if the other is strictly greater. Thus the geometric four-crossing translation classification is complete for all pairs of positive semiaxes. This is stronger than merely detecting pseudodisk compatibility.

## 5. Independent exact controls

`c4-opposed-caustic-replay.py` independently tests the opposed Jordan membership rule by exact rational bisection of x(c), outward square/cube-root enclosures for the cusp, and rational y² comparisons. A separate exact Sturm sequence counts intersections from the translated circle's rational half-angle parametrization substituted into the full ellipse equation. Across seven opposing rational shape pairs, it verifies 14,350 translated ellipses with no uncertain boundary (9,543 have two transverse crossings, 1,825 four, 2,982 zero), and 35 explicit concentric or near-axis four-crossing witnesses. Eight exact rational bound controls validate the normalized opposed near-circle area coefficient by the stated denominator bounds. The proof is analytic; these controls independently corroborate it without numerical root finding.

Run `python3 c4-opposed-caustic-replay.py`; exact recorded output in `c4-opposed-caustic-replay.txt`.
