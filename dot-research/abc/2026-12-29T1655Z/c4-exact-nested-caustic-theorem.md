# Exact full translation region of any nested two ellipse shapes; uniform cone onset

**Scope.** C4 only. This result strengthens and simplifies `c4-four-intersection-cusp-theorem.md` and complements `c4-joint-degeneration-theorem.md`. It needs neither a small slope perturbation nor a localization assumption for the exact four-intersection set, and it supplies the earlier missing simultaneous near-circular, near-cone scaling. It does not assert the unrestricted primal strong-net order for an inner affine shape law.

Normalize the smaller nested ellipse to the unit circle by common axis scaling. The larger fixed ellipse E, centered at origin, has semiaxes (A,B). Assume A>B²≥1, hence A>B≥1; the case of the other incompatible nesting cone follows by exchanging axes. The unit circle center is p=(X,Y). Let T(A,B) be the set of translations with four distinct transverse boundary crossings.

**Theorem 1 (exact full region).** Put
```
h(θ)=sqrt(A² cos²θ+B² sin²θ),
ρ(θ)=A² B²/h(θ)^3,
c0²=B²(B²−1)/(A²−B²),  θ0=acos(c0).
```
Then T(A,B) is exactly the union of the interiors of two reflected simple closed loops given by
```
p_i(θ)=((A²/h(θ)−1) cosθ, (B²/h(θ)−1) sinθ),
−θ0≤θ≤θ0
```
for the right loop, and its reflection for the left. In particular the exact total translation area is
```
area(T(A,B))=−2 integral_0^{θ0} (h(θ)−1)(ρ(θ)−1) dθ.
```
The exact horizontal base and axial tip coordinates are
```
Dmin=sqrt((B²−1)(A²/B²−1)),   D0=A−1.
```
The vertical halfwidth of each loop is exactly
```
Y_c=(k^{2/3}−1)^{3/2}/sqrt(k²−B^{-2}),  k=A/B².
```
Its rightmost abscissa is X_c=(A²/h_c−1)c_c with h_c=(A²B²)^{1/3} and c_c²=(h_c²−B²)/(A²−B²). These formulas apply for all A>B² and B≥1, not merely near a cone threshold. When B=1 the two loops attach at the origin and the exact area is still given by the same integral.

**Theorem 2 (uniform near-cone leading coefficient).** Fix a finite B_max>1. Put ε=A/B²−1 and J=1−B^{-2}. For 1<B≤B_max, as ε/J→0 through positive values (including simultaneous B→1),
```
area(T(A,B)) = [64/(105 sqrt(2))] ε^{7/2} J^{-3/2} [1+O_{B_max}(ε/J)].
```
The uniform error estimate follows from a direct C^1 expansion of the exact loop, so it supplies the simultaneous ε/(B−1)→0 regime left open by the previous joint-degeneration note.

## 1. All multiple intersections are the inner and outer offset curves

Write normal and tangent n=(cosθ,sinθ), t=(−sinθ,cosθ). The ellipse boundary point with outward normal n is r=h n+h't=(A² cosθ/h,B² sinθ/h). Its normal-angle derivative is r'=ρ t with ρ=h+h''=A²B²/h³.

A multiple circle/ellipse intersection is exactly a common tangent. If the outward normals agree, the unit circle center is p_i=r−n; if opposite, p_o=r+n. Both parametrized curves include all tangencies. Their derivatives are (ρ−1)t and (ρ+1)t. The outer curve p_o is precisely the boundary of E+unit disk, a strictly convex smooth curve since its curvature radius ρ+1 is strictly positive. The inner curve lies strictly inside the outer one: p_i=r−n lies in E+unit disk, and equality of a support functional at any other normal would require simultaneously that r have that outward normal and that −n be that same unit normal. This is impossible. Thus inner and outer curves are disjoint.

The root count, as a function of the circle center, is locally constant off both caustics. Indeed intersections of the two compact smooth curves are isolated transverse roots, persist uniquely by the implicit function theorem, and no roots can emerge away from their neighborhoods by compactness. At most four isolated intersections are possible for distinct conics; alternatively substitute the rational circle coordinate to obtain a quartic projectively.

## 2. Exact inner-loop topology

For c=cosθ≥0, h(c)=sqrt(B²+(A²−B²)c²) strictly increases with c. The right caustic has
```
x(c)=(A²/h(c)−1)c>0 for c>0.
y(c)=sqrt(1−c²)(B²/h(c)−1), for θ in [0,π/2].
```
The condition h=B² occurs at c0 above. The cusp condition ρ=1 occurs at h_c, c_c above. Since A>B² and B≥1, B≤B²<h_c<A and 0≤c0<c_c<1. Differentiating with dθ/dc=−1/sqrt(1−c²) gives the exact relations
```
dx/dc=ρ−1,
dy/dc=−c(ρ−1)/sqrt(1−c²),
dy/dx=−c/sqrt(1−c²) away from the cusp.
```

For 0≤c<c0 (unless B=1, in which case this interval is empty), x increases from zero to Dmin and y decreases from B−1 to zero. Its four reflections form the central simple Jordan curve with interior containing zero. The latter is disjoint from any point with |x|>Dmin.

For c0≤c≤1, y≤0, with equality only at its two endpoints. The x-coordinate strictly increases up to the cusp c_c and then strictly decreases to D0. Thus on the common x-range (D0,X_c) the two lower branches have different c values; the later branch has the larger c and strictly smaller dy/dx. They meet at the cusp X_c, so integrating the slope difference back from X_c proves that the later branch has strictly greater y than the earlier branch throughout the overlap. There is no other self-intersection within the lower branch. Reflection gives the upper branch, which meets it only at the base (Dmin,0) and tip (D0,0). Hence their concatenation, θ∈[−θ0,θ0], is a simple closed Jordan loop despite finitely many cusp points. Its interior is wholly in x>Dmin. The left loop is the reflected copy. The central curve attaches to the two loops only at the two base points. If B=1 the central curve degenerates to the origin and the two loops meet only there; the same branch and slope argument proves their simplicity.

The bounded inner complement components are the central interior if B>1 and each of the two loop interiors. There is one remaining connected region between this attached curve union and the strictly enclosing outer convex curve, and the exterior of the latter. This follows directly by the disjoint interior Jordan regions and the fact that the attachments each lie at a single boundary point; a path in the enclosing disk outside the three closed interiors can pass around the finitely many outermost lobes. No other component is enclosed.

## 3. Identify actual crossing counts, not just tangent loci

When B>1 the central sample p=0 has no common intersections because the radial ellipse lies strictly outside the unit circle. The unbounded exterior of the outer curve has no intersection since the unit circle disk and E are disjoint. Inside the right loop, take the horizontal sample d∈(Dmin,D0), which lies in its interior by the branch description. The exact intersection quadratic from `c4-shape-poset-theorem.md` is
```
(B²−A²)x²−2B² d x+B² d²+A²(1−B²)=0
```
in coordinates where the larger ellipse has center (d,0) and the smaller is at zero; reflection changes neither count nor the center distance. Its discriminant divided by four equals A²B²(d²−Dmin²)>0. Its vertex lies inside (−1,1) and both values at ±1 are negative since d<D0 and A>B². Thus it has two distinct roots strictly in (−1,1), giving four distinct transverse crossings. Left loop is symmetric.

For the remaining connected region between inner and outer curves, choose p=(d,0) with X_c<d<A+1. This interval is nonempty because inner curve strictly lies inside the outer convex curve. The direct quadratic (or the horizontal root classification) then has exactly one root in (−1,1), giving two transverse crossings; equivalently near the outer tangent d=A+1, moving in creates two ordinary intersections and the inner curve is separated. These samples and local constancy classify every point of the complement. A point on either caustic has a tangent contact, so cannot support four transverse crossings of two conics (a multiple contact uses at least two of the four algebraic intersection multiplicities). Therefore the exact four-transverse set is precisely the two open loop interiors.

The loop endpoints and extremal coordinates follow by substitution. At h=B² the abscissa squared is (B²−1)(A²/B²−1). At θ=0 its abscissa is A−1. At h=h_c=B²k^{2/3}, the absolute ordinate is
```
sqrt((A²−h_c²)/(A²−B²)) * (1−B²/h_c)
  = (k^{2/3}−1)^{3/2}/sqrt(k²−B^{-2}).
```
No other vertical extrema occur, by the derivative relation. This gives the full finite-clearance and offset-range interpretation.

## 4. Exact area formula, optional elliptic integral expression

The right loop traverses clockwise for θ increasing −θ0→θ0. For its inner offset p_i=(h−1)n+h't and derivative (ρ−1)t, the signed planar Green area integral is −1/2 integral det(p_i,p_i')dθ. Symmetry gives the positive area
```
L(A,B)=− integral_0^{θ0}(h−1)(ρ−1)dθ.
```
The caustic is piecewise smooth with isolated zero-speed cusps; rectifiable Jordan curve area integration applies. Multiply by two to get total area. An optional closed evaluation in standard incomplete elliptic integrals of the second kind is
```
L(A,B)= A E(θ0,m)+A [E(π/2,m)−E(π/2−φ0,m)]−AB φ0−θ0,
m=1−B²/A², φ0=atan((B/A)tan θ0),
E(φ,m)=integral_0^φ sqrt(1−m sin²u) du.
```
Indeed expand −(h−1)(ρ−1)=h+ρ−hρ−1; integral h is the first displayed elliptic term, integral ρ is the ellipse arc length from its horizontal tip to ellipse-angle φ0, giving the second; hρ=A²B²/h² integrates by tanθ substitution to AB φ0. At B=1 use θ0=φ0=π/2 by continuity, obtaining L(A,1)=2A E(π/2,1−1/A²)−π(A+1)/2. This exact expression also independently recovers the π ε²/8 total area onset as A→1 with B=1.

## 5. Uniform simultaneous cone expansion, via the exact closed loop

Fix B≤B_max and write k=1+ε, q=k²−1, L0=J+q=k²−B^{-2}, J=1−B^{-2}>0. On the entire right closed loop set
```
s=sinθ=s0 z, s0²=q/L0,   −1≤z≤1,
H=sqrt(k²−q z²)=sqrt(1+q(1−z²)).
h=B² H.
```
This parametrizes the loop exactly, from base (z=−1) to tip (z=0) to base (z=1). Its coordinates are
```
X=(B² k²/H−1) sqrt(1−q z²/L0),
Y=sqrt(q/L0) z (1/H−1).
```
Define normalized loop coordinates U=J(X−D0)/ε² and V=sqrt(2J)Y/ε^(3/2). Then as ε/J→0 the following expansions are uniform in C^1[z∈−1,1], with constants depending only on B_max:
```
U=z²−3z⁴/2+O_{B_max,C¹}(ε/J),
V=2(z³−z)+O_{B_max,C¹}(ε/J).
```
Here is the cancellation needed for the uniform first expression. Taylor expansions of (1+q(1−z²))^{-1/2} and sqrt(1−q z²/L0) hold with C^1 errors O(q³) and O((q/L0)^3). Since D0=B²(J+ε)=O_{B_max}(J), multiplication and subtraction give
```
X−D0 =
 (B² q k ε/(2L0)) z²
 + B² q²(−z²/4+3z⁴/8)
 − B² q² z⁴/(4L0)
 − D0 q² z⁴/(8L0²)
 + O_{B_max,C¹}(ε³/J²).
```
Replace q by 2ε and L0 by J in the leading second-order contributions, using q=2ε+O(ε²), L0/J=1+O(ε/J), and D0=B²J+O_{B_max}(ε). After multiplying by J/ε², the z² coefficient is B²(1−J)=1 and the z⁴ coefficient is −3B²(1−J)/2=−3/2; all errors are O_{B_max,C¹}(ε/J). This also proves uniformity even when J→0. The second expansion follows directly from H^{-1}=1−q(1−z²)/2+O_{C¹}(q²), with q/L0 and q/ε approximated uniformly in the same way.

For the limiting polynomial loop (U,V)=(z²−3z⁴/2,2(z³−z)), determinant U V'−V U' is 2z²−7z⁴+3z⁶. Its signed area is
```
(1/2) integral_{−1}^1 (2z²−7z⁴+3z⁶) dz
 = 2/3−7/5+3/7 = −32/105.
```
The uniform C^1 error bounds give an O_{B_max}(ε/J) error in this line integral. The exact physical Jacobian for the two scaled coordinates is ε^{7/2}/(sqrt(2) J^{3/2}). Therefore one positive loop area is the coefficient 32/105 times this Jacobian times [1+O(ε/J)], and total area is twice that. This proves Theorem 2, including simultaneous near-circle degeneration. Combining it with the earlier proven finite-positive ε/(B−1) joint law and the equal-axis endpoint now covers all asymptotic ratio regimes as B→1,ε→0 (using subsequences if that ratio has no limit).

## 6. Independent exact controls

`c4-exact-nested-caustic-replay.py` validates the arbitrary-A,B topological criterion independently against true transformed-conic Sturm counts. It uses eight rational strictly incompatible nested shape pairs, including B=1, large axis changes, and the near-cone pair (A,B)=(401/100,2). Exact rational bisection of the monotone caustic branches uses the sign of A⁴ c²−(X+c)² h(c)², with integer square/cube-root enclosures for the cusp and ordinate. The separate Sturm computation substitutes the rational half-angle unit-circle parametrization directly into the full ellipse equation. All 16,400 grid translations agree with the loop membership rule (9,923 have 0 simple roots, 6,338 have 2, and 139 have 4), no unresolved boundary. A further 24 rational horizontal witnesses in the narrow exact intervals have four actual roots. The uniform normalized determinant area is independently computed exactly as 32/105, and 42 rational interval coordinate tests check the uniform scaled loop limit on B in {2,101/100,10000001/10000000} and ε/J in {10^-4,10^-6}. The latter include very small simultaneous degeneracies and fixed outward errors; all tests pass. The universal proof is sections 1–5.

Run `python3 c4-exact-nested-caustic-replay.py`; exact output in `c4-exact-nested-caustic-replay.txt`.
