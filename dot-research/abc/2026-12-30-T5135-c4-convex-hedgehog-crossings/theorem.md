# Physical boundary crossings of two smooth convex bodies and the signed Minkowski-difference envelope

**Scope.** This is ordinary planar convex geometry, independent of the previously paused C4 contrast search. The bodies are compact, full-dimensional, strictly convex, with smooth positive curvature; C² support functions with strictly positive radius of curvature suffice. Translation z is the variable. The signed envelope and its area are classical (Martinez-Maure, *Geometric Study of Minkowski Differences of Plane Convex Bodies*, Canadian Journal of Mathematics 58 (2006), DOI 10.4153/CJM-2006-025-x). The contribution here is the explicit physical-boundary counting bridge, its integrated crossing identity, and controls. No historical priority claim about hedgehogs or mixed area is made.

## 1. The pointwise identity

Write n(θ)=(cosθ,sinθ), τ=n′, h_A,h_B for support functions and p_A=h_A n+h_A′τ for the corresponding boundary points, p_B likewise. Define the oriented inner-tangency envelope E(θ)=p_A(θ)−p_B(θ). For z not on the envelope let f=h_A−h_B−z·n. Then in complex notation
E−z=e^{iθ}(f+i f′).
Every zero of f is simple, since f=f′=0 implies E=z. The zero set is therefore finite on the circle. Along the ray of positive imaginary values, f+i f′ crosses only when f=0,f′>0, and at each such point its horizontal derivative f′ is positive, i.e. the crossing is clockwise. Exactly half the zeros are upward real crossings. Consequently
wind(E,z)=1−Z(f)/2.

Suppose A and B+z have overlapping interiors, and translate their common interior point to 0. Their radial distances along rays are continuous, positive, C¹, and each transverse physical boundary intersection is exactly a simple root of their difference. Exclude boundary tangencies in this section. The connected components of the angular sets where A is radially outside B+z, or vice versa, alternate when boundary crossings occur. These are the physical outside arcs.

There is a bijection between physical outside arcs and strict support-dominance intervals. Here are both directions.

* If h_A(n)>h_{B+z}(n), the unique A support point lies on the boundary of conv(A∪(B+z)), and lies strictly outside B+z. As n traverses a connected dominance interval, this point stays in one outside arc.
* Conversely take any point x on a physical A-outside-B+z arc. Strictly separate x from B+z by a line with unit normal n: n·x>h_{B+z}(n). The A cap cut by n·y>h_{B+z}(n) is convex, contains x and p_A(n), and is disjoint from B+z. A connected cap disjoint from B+z projects radially from the common interior origin into a single radial outside interval: every point in the cap lies farther than the B+z boundary on its ray, and consequently the A boundary on that ray is also outside B+z. Hence every physical outside arc has a support-dominance interval mapping to it.
* The correspondence is injective. The support points of the union's convex hull, parameterized by the normal, run monotonically in radial angle around the interior origin. At a simple support tie, the support face is the segment joining the distinct support points of the two bodies; it fills any intervening radial angle gap in that monotone walk. Distinct A-dominance intervals are separated by B+z dominance. If two distinct A intervals mapped to the same radial A-outside interval, that interval would have to contain an intervening hull point from a B+z dominance interval, impossible since such a point is B+z-radially outside A. Formally choose the walk on the cyclic arc between the two normal values corresponding to the radial outside interval (which is proper when there is any physical crossing); the interposed opposite-dominance interval is strict and its hull point must be on that same cyclic radial arc. Identical reasoning for B. In the containment case both boundaries have no transverse crossings and the support difference has no zeros, because a support tie for containment would be an internal tangency.

Thus Z(f)=N(z), the number of true physical transverse boundary crossings, and
`wind(E,z)=1−N(z)/2`
throughout overlapping interiors, away from tangencies. This assertion is not made for disjoint bodies: then there are no physical crossings, but their support difference can have two zeros.

The overlap domain is O=A+(−B). Indeed interiors overlap iff z∈int O, and E⊂O. Since O is convex, the winding is zero outside O. The exceptional translations of tangencies form the two compact C¹ curve images p_A(θ)−p_B(θ) and p_A(θ)−p_B(θ+π), of area zero. Infinite/nontransverse intersection configurations therefore do not contaminate the area identity.

## 2. The integrated mixed-area identity

Let K be the Lebesgue area of translations for which either body contains the other. Let W_{2m} denote the area of translations with exactly 2m transverse physical crossings. Transverse crossings in overlapping interiors occur in even number; except for tangencies, overlapping interiors with none is precisely containment. A smooth finite-length curve satisfies the Green/winding integral formula
∫_R² wind(E,z) dz = (1/2)∫ det(E,E′) dθ.
The winding is integrable here independently: the area formula for the map (θ,ψ)↦p_A(θ)−p_B(ψ) on the compact torus gives finite ∫N(z) dz (bounded Jacobian). This also permits summing over arbitrarily many crossing classes, without assuming a global uniform finite bound per pair of translates. Since E=(h_A−h_B)n+(h_A′−h_B′)τ and its derivative is (ρ_A−ρ_B)τ where ρ=h+h″, the signed area equals
(1/2)∫(h_A−h_B)(ρ_A−ρ_B)=|A|+|B|−2V(A,B),
where V is the ordinary mixed area, |A+tB|=|A|+2tV(A,B)+t²|B|. Integration by parts shows ∫h_Aρ_B=∫h_Bρ_A=2V(A,B). Therefore
`Σ_{m≥2}(m−1) W_{2m}=K−|A|−|B|+2V(A,B).`

As a consistency identity, |O|=|A|+|B|+2V(A,−B)=K+Σ W_{2m} gives
`∫N(z) dz = Σ_{m≥1}2m W_{2m}=4[V(A,B)+V(A,−B)].`
The weighting m−1 is essential for bodies with six or more crossings. For ellipses max N=4, reducing to the exact four-crossing area relation in the aligned/rotated ellipse packets.

## 3. Exact controlled family with true six and ten crossings

Take B the unit circle, and A with support
h_A(θ)=1+Σ_{k≥2}[a_k cos(kθ)+b_k sin(kθ)]
under the strict finite coefficient condition Σ(k²−1)(|a_k|+|b_k|)<1. Then h_A>0 and ρ_A>0, giving an actual smooth convex oval. The equal mean supports preclude either containing the other after any translation: a pointwise support inequality of equal means would be equality everywhere, impossible for a nonzero higher harmonic. Hence K=0 and the mixed-area deficit identity yields
`Σ_{m≥2}(m−1)W_{2m}=(π/2)Σ(k²−1)(a_k²+b_k²).`
In particular a k-harmonic oval has exactly 2k actual transverse crossings with the centered circle: by the physical-support bijection, its support difference is the single kth harmonic, with 2k simple roots.

For integration support, put H=h_A−1 and choose R=2 max(sup|H|,sup|H′|). If |z|>R, every zero of H−z·n lies in one of two opposite arcs (|cos(θ−arg z)|<1/2). Throughout each arc, |z sin(θ−arg z)|>√3 |z|/2 while |H′|≤R/2, so the derivative has a fixed strict sign; at most two zeros. Thus multicross translations lie within the radius R disk. The replay uses an explicit rational upper bound on R and a square around it, with both bodies sharing the origin in each grid control.

Independent replay: parameterize p_A using the rational tan-half-angle coordinates and solve the true boundary equation |p_A−z|²=1 by integer-polynomial Sturm root counting. Independently solve h_A−1−z·n=0 by Sturm root counting. Denominator factors t²+1 are removed, and the projective t=∞ multiplicity is checked separately. No samples are declared transverse when a repeated real root is detected. For three harmonic stocks (modes 3, 5, and mixed 4+7), all 1452 actual rational translations agree exactly, including 44 controls with at least six physical crossings. The grid integral of m−1 is a numerical quadrature only; the displayed analytic area is from the proof, not inferred from the grid. Python3 + sympy + mpmath, no external inputs.

The smooth/positive-curvature assumptions have not here been relaxed to arbitrary nonsmooth bodies. This is a new C4 geometric viewpoint, not a solution of the full zero-margin strong-net problem.
