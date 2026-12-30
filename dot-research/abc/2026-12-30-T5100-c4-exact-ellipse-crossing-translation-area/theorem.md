# C4 — Exact finite translation phase geometry and area for two arbitrary coaxial ellipses

This theorem closes a natural independent geometric question: for any two positive nondegenerate axis-aligned ellipse shapes, consider every relative translation and classify strict boundary crossings. Normalize the first ellipse to the unit disk by its principal axis scale, and swap the principal axes if necessary so that the second ellipse B has semiaxes p≤q. The formulas below give the exact Lebesgue area W₄ of translations yielding four distinct transverse boundary intersections, as well as the areas W₂ of two transverse intersections and K of proper containment (interiors with one wholly contained); boundary tangencies have measure zero. They also give the geometry of the four-crossing domain, not just its measure.

For p=q (homothetic shapes) W₄=0. For p≥1 use the reciprocal/swapped normalization (p',q')=(1/q,1/p) and multiply the resulting translation areas by pq; thus the nontrivial principal formulas can assume p<1 and p<q. Let H(α)=(p² cos²α+q² sin²α)^(1/2) be B's support function, and P its perimeter.

* If q<1 and q²≤p (Minkowski-summand case), W₄=0.
* If q<1 and q²>p, the four-cross translation domain consists of exactly two small opposite open lobes of the internal-tangency envelope. Put
  α*=asin sqrt((q⁴−p²)/(q²−p²)),
  x0=sqrt((1−q²)(q²−p²))/q.
  They attach to the convex containment core at the two nodes (±x0,0), and the right horizontal lobe interval is x0<x<1−p. The exact total area is
  ```
  W₄ = −2 ∫₀^{α*} (1−H)(1−p²q²/H³) dα
      = 4 ∫₀^{α*} H dα + 2 H'(α*) − 2α* 
        − 2pq arctan((q/p)tan α*).
  ```
  This is an ordinary one-dimensional elliptic integral (plus elementary pieces).
* If p<1<q, the internal-tangency envelope is a simple clockwise Jordan curve; its entire interior is the four-cross translation domain. Its exact area is
  ```
  W₄ = P − π(1+pq).
  ```
  The case p<q=1 has two opposite lobes meeting at the origin, with the SAME area formula (equivalently take α*=π/2 in the preceding integral).

For all p≤q with p<1 after the stated normalization, the entire positive-overlap translation domain has area W_overlap=π(1+pq)+P. Proper-containment area and exactly-two-cross area are
```
K   = π(1+pq) − P + W₄,
W₂  = 2P − 2W₄.
```
Thus the integrated number of transverse boundary intersections is 2W₂+4W₄=4P. For a homothetic pair these formulas extend directly with W₄=0 (for equal concentric circle case at zero translation there is coincident boundary, a measure-zero exception). In original unnormalized coordinates multiply translation area by the product of the first ellipse's principal semiaxes. A normalization after swapping multiplies additionally by pq as stated. These are arbitrary actual fixed shapes and translations, not hypothetical curve arrangements. No analogous formula for noncoaxial rotated pairs is asserted. Translation measure is also not by itself an epsilon-net bound.

## 1. The two true tangent envelopes

Write n(α)=(c,s)=(cosα,sinα), τ=(-s,c). The support point of B is p_B(α)=(p²c,q²s)/H=Hn+H'τ. Its curvature radius is ρ_B=p²q²/H³. Every common tangent of the two ellipse boundaries comes from equal or opposite outward normals at a contact of the unit circle. Thus its translation must be in one of the two explicit envelopes:
```
E(α)=n−p_B(α)=(c(1−p²/H), s(1−q²/H)),   internal tangent;
O(α)=n+p_B(α),                          external tangent.
```
The outer envelope is the strictly convex Minkowski sum boundary of the unit disk and centered B, hence a simple closed curve. Its boundary translations have disjoint interiors and only one external contact, by the unique convex support points. Every point of E represents an actual common point with equal outward normals, so E is entirely inside the outer sum and cannot meet its boundary (which would require an external contact and no other contact). In particular it is legitimate to classify the four-cross domains relative to E within the full overlapping translation domain.

Away from these two compact tangent curves every intersection is transverse and their number is locally constant. To see the finite maximal count, write for translation (x,y) and boundary of B with parameter θ its circle power
D(θ)=(x+p cosθ)²+(y+q sinθ)²−1.
It is a nonzero degree-two trigonometric polynomial if p≠q, with at most four roots counting multiplicities. A non-tangency translation gives 0,2, or 4 simple roots. The derivative test and implicit continuity of transverse roots show constancy on each connected component of the complement of the tangent envelopes. On either envelope at least one zero has multiplicity ≥2, so there cannot be four distinct transverse zeros there. Such parametrized smooth curves have plane area zero.

## 2. Complete self-intersection test for the internal envelope

If E(α)=E(β) for two distinct normal directions, the smaller translated ellipse has two distinct tangent contacts with the unit circle. Thus its parameter-circle power has two double roots and no other root. The real trigonometric polynomial is proportional to the product of the two squared half-angle sine factors at those roots; multiplication by the second power of the unit complex parameter gives the simple degree-four factor argument. In particular its sign is constant away from them. If D≤0 then the entire translated B lies in the unit disk (convexity). If D≥0 then its boundary lies outside the interior of the unit disk. In that case either its interior is disjoint from the unit disk's interior, or the unit disk lies inside B: the latter follows from the connectedness of the open unit disk, since no B boundary point lies in it. Disjoint interiors cannot have two distinct common boundary points for strictly convex bodies, as the open segment joining them would be interior to both. When p<1, B cannot contain the unit disk (it has smaller physical x-width). Therefore the D≥0 two-tangency sign is impossible in the normalization of interest.

If p<1<q, B cannot lie in the unit disk either, by its larger y-width. Thus E has NO distinct-parameter self-intersection in this crossed-axes case.

If p<q≤1, any self-intersection therefore comes from D≤0. Its second harmonic coefficient is (p²−q²)/2<0 times cos(2θ), with no sine term. Comparing the highest harmonic of the product of two squared half-angle factors, with its negative scalar forced by D≤0, shows the two parameter-angles satisfy θ1+θ2≡0 mod 2π. The two actual contact positions thus have the same x and opposite vertical shifts relative to the B center. Subtracting their equal unit-circle power equations gives 4 y q sinθ1=0, whence y=0 since the roots are distinct. At y=0 the power in u=cosθ is the concave quadratic
D=(p²−q²)u²+2xp u+x²+q²−1.
The two tangent contacts are symmetric with common double value of u at its interior maximum, so D_max=0 gives
x²=(1−q²)(q²−p²)/q².
This produces the two nodes ±x0 if q²>p and q<1; at q=1 they coincide at the origin. When q²=p the u contact is a single endpoint θ (not two distinct), and when q²<p no such interior maximum tangent produces two distinct contacts. This argument excludes all other self-intersections in the physical plane. Conversely the stated nodes genuinely have the two interior symmetric contacts (the quadratic maximum is zero and both endpoint powers nonpositive), including the two vertical contacts at the origin when q=1.

## 3. The contained-axes case p<q<1

When q²≤p, the radius ρ_B≤1 in every direction. Then 1−H is a genuine support function, with curvature radius 1−ρ_B≥0. Its support curve is E, the boundary of the convex containment body {translations h:B+h⊂unit disk}, since the support inequalities are h·n≤1−H(n). It is simple (at equality q²=p its only isolated zero-curvature normals do not affect injectivity). For example, solving the support gap equation g''+g=1−ρ_B with zero initial gap and derivative at a support normal gives the standard positive sine-kernel integral along a shortest arc, strictly positive for other normals except coincident ones. The containment and outer convex boundaries are disjoint. Between them root number is two (test positive x=1), inside containment or outside outer there are none. Thus no four-cross area.

When q²>p, the actual E coordinates in the first quadrant show y<0 for 0<α<α* and y>0 for α*<α<π/2, since H increases from p to q and y has the sign of 1−q²/H. The threshold H=q² gives α* and E_x=x0 as stated. At α=0 the tip is x=1−p>x0, with difference of squares (q²−p)²/q². The derivative E'=(1−ρ_B)τ has exactly one cusp between this tip and the node (where H=(p² q²)^(1/3)), and the x coordinate first increases then decreases along that branch. Hence E on [−α*,α*] makes one right loop, lying strictly beyond x0 except its node; reflected E makes the left loop. By Section 2 they are simple except the closing node and there are no other self-intersections.

The remaining envelope arcs form precisely the convex containment boundary, with only the two nodes as corners. To verify rather than assume it, put G=1−H and replace it by x0 cosα in the right normal sector |α|≤α* and by the reflected expression in the left sector, leaving G unchanged elsewhere. The replacement and first derivative agree at both joins because x0 is the actual support-curve value at H=q². The replacement is below G: actual translation (x0,0) contains B in the circle by the preceding exact quadratic tangent criterion. The new curvature radius is zero inside the replaced sectors (corner normal cones), nonnegative on the remaining arcs since α* is beyond the cusp. Thus the new function is a true convex support function, and its support body is a subset of the containment intersection of all the G inequalities. Conversely for a normal within the right sector express that unit normal as a positive linear combination of the two endpoint normals ±α*. Their exact two original support inequalities already entail the new support inequality x·n≤x0 cosα. Reflection does the left. Hence this support body is exactly the convex containment core K.

The internal curve is therefore the boundary of K plus two outward-attached disjoint simple lobes, each meeting K only at its own node. The loops lie inside the outer sum body. Within the outer boundary the remaining region outside K and the two closed lobes is connected (Jordan curve theorem for two disjoint simple discs attached at distinct single boundary points in opposite open halfplanes). It has two crossings: sample x=1,y=0, which lies beyond E's x coordinates (<1) but inside outer overlap, and D at u=-1 is negative, D at u=1 positive, giving exactly one simple u root. Inside K there are no crossings. Inside the right lobe, sample x0<x<1−p,y=0. The true D endpoints are both negative, its concave interior u-maximum positive: four distinct crossings. This point is between the two x-axis intersections of the right simple loop, so inside it. Reflection gives the other lobe. These are exactly the four-cross translations.

The right loop is clockwise (at horizontal tip E velocity is downward, with its interior on the left of its x coordinate). Green's formula for its signed area is
(1/2)∫_{-α*}^{α*} det(E,E') dα = ∫_0^{α*} (1−H)(1−ρ_B) dα.
Negating the sign and multiplying by two for both lobes yields the first area formula. For the elementary simplification use ∫ρ_B=∫H+H'(α*) since ρ_B=H+H'' and H'(0)=0, and
∫_0^{α*} Hρ_B = p² q² ∫_0^{α*} dα/H²
               = pq arctan((q/p)tanα*).
This proves the stated finite elliptic-integral formula.

## 4. Crossed axes and equal long axis

For p<1<q, the first coordinate E_x has the sign of cosα, since p²/H≤p<1. The y coordinate has the opposite sign of sinα, since q²/H≥q>1. E is simple by Section 2, and winds clockwise around the origin (homotopy to (cosα,−sinα) through same quadrants never hits zero). Its entire interior is a four-crossing region: the origin itself yields four genuine crossings of two differently sized coaxial ellipses with p<1<q, and the root count is constant inside this Jordan curve. It lies inside the outer sum, which is simple and has no common point with E. The connected annular region between the curves has two crossings (again test (1,0)); outside outer there is no overlap. Thus W₄ is exactly the E interior. Its signed area over the full angle circle is
(1/2)∫ (1−H)(1−ρ_B) dα
 = π(1+pq)−P,
using ∫H=∫ρ_B=P and ∫Hρ_B=2π p q as above. Its orientation is clockwise, so W₄=P−π(1+pq).

For p<q=1, the y coordinate of E vanishes also at the two vertical normals, both at the origin. It has just the two simple loops attached there and otherwise opposite quadrant sign as above. The containment core is only the origin: equal vertical semiaxis forces translation y=0 for containment, and any nonzero x fails containment by the near-vertical support constraints (or the contained-axes formula with α*=π/2,x0=0). The horizontal interval 0<x<1−p gives four crossings by the same maximum test. Exterior overlap has two. Thus the two lobe areas are given by the same full signed integral, agreeing with the preceding formula. These boundary transitions are handled directly, not only by continuity in q.

## 5. Remaining normalizations and area partition

Both shapes with p=q are homothetic circles after the original affine normalization and therefore never have four transverse crossings. If p≥1, transform into the second ellipse's normalized axes and swap them: the first ellipse now has axes (1/q,1/p) in increasing order and relative translation transforms to (−y/q,−x/p). The absolute determinant of this map is 1/(p q), and crossing numbers are unchanged by the invertible affine map. All areas in that normalized case must be multiplied by p q. This includes equal-short-axis boundary cases.

For p<1, the outer positive-overlap translation set is the Minkowski sum B+unit disk; its area is π p q+P+π by Steiner's parallel-body formula (also obtained immediately from its smooth support curve H+1 and curvature ρ_B+1). In every case the signed inner tangent curve integral equals π(1+pq)−P. It decomposes into the CCW containment boundary, if nonempty full-dimensional, plus the clockwise four-crossing lobes; in the crossed-axes case it consists solely of one clockwise loop and K absent. The equal-long-axis case has two such loops and the point core of zero area. Hence the exact containment area =π(1+pq)−P+W₄. Subtract that and W₄ from the entire overlap area to get W₂=2P−2W₄. Boundary tangencies have measure zero and no other proper overlap class exists. This also agrees independently with the ordinary translative intersection kinematic identity: integrate over translations the number of transverse crossing points of two smooth closed curves by parameter pairs and the Jacobian |t_A×t_B|; for a unit circle, integrating |sin| of tangent-angle difference over one turn gives 4, so the weighted total is 4 times the other perimeter.

## 6. Two independent asymptotic expansions of the finite formula

The earlier frozen fixed-p near-threshold theorem `c4_four_cross_translation_cusp` (608c2bfa69c6e51e92247f95fe34cb9a71e310c335a1fb769afc260aacb9d425) proved the η^(7/2) area from local quartic normal form and global compactness/Rolle rates. The present finite expression gives an independent analytic confirmation. Set q²=p+η, t=η/p and s*=sinα*, v=sinα/s*. Then
s*²=p(2t+t²)/(1−p+t),
H=p sqrt(1+(2t+t²)v²),
ρ=(1+t)(1+(2t+t²)v²)^(−3/2),
dα=s* dv/sqrt(1−s*² v²).
The finite signed loop area is minus twice s* times the integral over v∈[0,1] of
(1−H)(1−ρ) / sqrt(1−s*² v²).
All expansions are analytic in t uniformly on that compact v interval for fixed p. Its integrated Taylor coefficients at orders 1,2 vanish exactly, and at order 3 equal −16p/[105(1−p)] (direct binomial expansion and elementary monomial integration; verified symbolically by the replay). Since s*~sqrt(2p/(1−p)) sqrt(t), this yields exactly
W₄~32 sqrt(2)/(105 p²(1−p)^(3/2)) · η^(7/2)
from the complete finite expression, matching the distinct quartic-cusp geometry proof.

Likewise the separately frozen near-equal-scale phase `c4_near_equal_scale_four_cross_phase` (6c9b0e3a118daf423d439aa8c0ef159d88616d900b985b3c2bc9d70003a859cb) follows independently from this finite formula. Put p=e^{−(λ+1)ε}, q=e^{−(λ−1)ε}, λ≥0 fixed. Uniform expansions give
1−H=ε(λ+cos2α)+O(ε²),
1−ρ_B=ε(λ−3cos2α)+O(ε²).
If 0≤λ≤1 the crossed/equal-long-axis formula is the full-quadrant integral −2∫_0^{π/2}(1−H)(1−ρ_B), producing W₄/ε²→π(3/2−λ²). If 1<λ<3 the contained-case α* limit satisfies cos2α*=λ−2, and the exact integral on [0,α*] gives the earlier closed trigonometric Green formula immediately. λ≥3 has no four-cross by the threshold. This is an independent finite-geometry derivation of both asymptotic results, without any limiting mask/count transfer.

## 7. Exact independent winding and physical-root controls

Run `python3 replay.py` (Fraction plus SymPy exact univariate intervals/polynomials; mpmath only for a clearly labelled approximate numerical area value). Native exit 0 on six genuine normalized shape pairs covering no-loop contained, two contained loop cases, equal-long-axis two lobes, and two crossed-axis cases.

The replay computes the actual circle/translated-ellipse intersections by exact physical tangent-half-angle quartic Sturm counts. Independently it computes the winding of the internal tangency curve around each rational translation sample, without using the actual intersection polynomial. For fixed sample y=Y>0, set z=sinα and solve the algebraic ray-envelope quartic
(z−Y)²[p²+(q²−p²)z²]−q⁴z²=0.
Exact rational root intervals filter the sign branch of the unsquared equation (z−Y)H=q² z. In the normalized charts p<1, the positive-x ray can meet only the cosα>0 branch. At such a root its horizontal crossing lies to the right of the given x=X>0 iff the exact sign of
(1−z²)[(q²−p²)z+p²Y]²−X² q⁴ z²
is positive. Its direction of traversal is the exact sign of H^6−p⁴ q⁴ (curvature radius test). Summing the signed ray intersections gives winding number, and the analytic theorem says precisely that winding −1 corresponds to four physical intersections. Signs are certified on rational isolating intervals by derivative bounds. The replay compared the two independent classifications for 7,433 actual rational translations using 71 relevant algebraic ray-envelope roots, with zero skipped boundary controls. It also verified 3,675 reciprocal/swapped-normalization physical intersection identities and 1,323 homothetic controls. In addition the exact symbolic finite-integral cusp cancellation coefficients are checked. Approximate area values from the formula and coarse grid areas are printed for orientation only; neither is used to prove exact signs or the continuous area formula.

In conjunction with the two prior asymptotic independent proofs, these are true finite geometric controls, not a numerical area fit, and the area statement itself follows from the exact envelope and Green integral derivation above.
