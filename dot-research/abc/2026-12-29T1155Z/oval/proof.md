# C5 — Closed affine ovals of degree at most five: a corollary of the existing cyclic certificate

This is a geometric application of the already verified T1120Z quartic-safe-five certificate in the dot branch, not a new combinatorial/SAT solve. The latest main geometry-frontiers.md and chapter 07-local-five retain earlier cubic and spherical tests; current dot T1120Z proof.md includes degree-four polynomials, certain rational curves, and continuous arcs with at most four affine sign changes, but not the following closed-loop degree-five argument.

## 1. Topologically closed affine loops buy one intersection degree

Let Γ be any embedded topological circle contained wholly in affine R^3, and suppose every affine plane not containing Γ meets Γ at at most five distinct points. Let sixteen distinct sites lie on Γ in its cyclic order. Then some five are safe (contain no exact three-site ball trace), so τ_3≤11 for these sixteen sites.

Indeed, for any six cyclically ordered sample labels, suppose their alternating triples were both exact strict ball traces. Subtract the two ball power scores; their common quadratic term cancels and the result is an affine functional strictly of opposite signs on the alternating labels. Each of the **six** successive cyclic arcs joining those six labels has opposite strict endpoint signs, including the last-to-first arc. By continuity each arc contains a zero in its interior; the interiors are disjoint because the loop is embedded. Hence their separating affine plane meets Γ in at least six distinct points, contradiction. A plane containing the entire oval cannot strictly separate them. Thus every one of the 8,008 alternating conflicts in the existing cyclic certificate holds. Apply the existing 352-variable / 8,680-clause UNSAT theorem (independently replayable RUP proof in T1120Z); no new SAT computation is needed.

The same conclusion applies to any sixteen sites on one wholly affine embedded oval of a geometrically irreducible real projective space curve of degree at most five. Indeed a projective plane not containing the complex irreducible curve cuts at most its degree distinct points (counted with multiplicity its proper section has degree d); in particular it cuts the real oval at at most five distinct points. If the plane contains the curve, or even the oval, it is not a strict separator of points on that oval. This does not require rational parametrization or nonsingularity away from the specified embedded loop. Sixteen points in a proper subarc of the same closed oval are also covered: use the unoccupied part of the oval to close the final arc.

The requirement is a topological **loop**, not an arbitrary compact interval arc with two endpoints. The loop must stay wholly in the actual affine chart; if its wrap arc passes through infinity, an affine sign comparison may change without a finite affine zero. It also matters that all sixteen points are on one such loop, not merely on the same disconnected real algebraic curve.

### Stability for generic samples

If no four of the sixteen sample sites are coplanar, this exclusion persists under sufficiently small arbitrary independent physical perturbations off the oval. Section 1 ruled out strict affine separation of the alternating triangles, so their compact convex hulls intersect. Under the no-four-coplanar assumption their planes are distinct and intersect along a line. Intersection only at a vertex would place that vertex in the other triangle's plane, making four sites coplanar. Intersection only at the meeting point of two edges would make their four endpoints coplanar. Nor can their common line coincide with an edge, which likewise places an extra vertex in the other plane. Thus there is a point in the relative interiors of both triangles, with strictly positive barycentric coefficients on both. Equivalently there is an affine dependence on all six with strict alternating signs. Hold two coefficients fixed and solve the four augmented-coordinate equations for the other four coefficients; the relevant four-column matrix is invertible, so all signs persist under sufficiently small perturbation. Finitely many six-label conflicts share a nonzero stability radius. This is compatible with the already verified T1120Z abstract argument.

## 2. An explicit geometrically irreducible degree-five closed affine oval

Take ε=1/2. In coordinates (u,v,z), consider the affine curve
```
(1+v³/2)u² + v² − 1 = 0,    z=uv.
```
For −1≤v≤1 the two graphs
```
u=±sqrt((1−v²)/(1+v³/2))
```
join at both v=±1 into a smooth embedded closed oval wholly affine. The denominator stays positive. At either endpoint u=0 the derivative of the first defining polynomial with respect to v is 2v≠0, so the joining is smooth by the implicit function theorem; away from endpoints u≠0 and the u derivative is nonzero. The graph map (u,v)↦(u,v,uv) is an embedding.

Any affine plane is (a+cv)u+bv+d=0. Eliminating u on the oval gives
```
F(v)=(1+v³/2)(bv+d)²+(v²−1)(a+cv)²=0,
```
a polynomial of degree at most five. It is not identically zero for a genuine plane: at ±1 identity would give b=d=0, and then a=c=0. For each root v with a+cv≠0 there is at most one u. If both a+cv and bv+d vanish at one v, F has a root of multiplicity at least two, accounting for at most two distinct points on the oval. If a+cv vanishes identically, the remaining plane equation directly fixes at most one v and has at most two points. Thus every plane satisfies the five-point intersection bound by direct elementary elimination.

This really also comes from a geometrically irreducible degree-five curve. Over C(v) the rational function (1−v²)/(1+v³/2) is not a square, because it has simple zeros at ±1 not canceled by the denominator. Hence the polynomial quadratic in u is irreducible over C(v), and its coefficients are primitive (numerator and denominator coprime), so irreducible over C[u,v] by Gauss. Adding z=uv is simply its affine graph; the projective closure is geometrically irreducible. For general planes with b≠0, F has degree five, and generic choices have no simultaneous linear-term zero, hence five finite roots with a unique u for every root. To verify squarefree genericity explicitly, plane u+v=0 gives 2F=v^5+4v²−2. A repeated root would be nonzero and satisfy v³=−8/5 from its derivative, and v²=5/6 from the polynomial; these imply different values of v^6 (64/25 versus 125/216), contradiction. Simple finite roots persist for an open set of planes, and generic planes avoid the finite intersection of the projective curve with the plane at infinity. The generic plane section therefore has five points, giving degree five. In particular no presumption that this example is a rational polynomial curve was used.

Plane z=0 has four actual transverse intersections with the oval: (u=±1,v=0) and (u=0,v=±1). Thus the example is not disguised as a curve meeting every plane at most three times.

An exact physical sample of sixteen algebraic points on the oval is specified by the rational v's and branch signs in audit.js. It follows the cyclic order (first eight on the positive branch with increasing v, last eight on the negative branch with decreasing v). The verifier constructs outward-rounded rational intervals for each square root using exact integer arithmetic at denominator 2^160, then intervals for all spatial four-point determinants and lifted five-point determinants, confirming every sign strictly. There is no approximate sign tolerance. It also verifies all 8,008 alternating convex triangle intersections directly by their five-point affine circuits, and independently recovers the complete strict exact pair/triple family by the signed lifted-circuit criterion and finite Helly in four score parameters. It finds 61 exact pairs, 115 exact triples and 679 safe five-sets (audit first safe mask 307). These are genuine algebraic-coordinate Euclidean point controls, not hypothetical cap traces. All 1,820 spatial four-row and 4,368 lifted five-row determinants are strict; thus this sample also satisfies the generic stability hypothesis. The theorem itself does not require this specific sample or any numerical enumeration.

## 3. Closed-loop and two-component limitations, with explicit geometry

### A standalone open quintic arc is not enough

On the compact interval t∈[0,5], let
```
X(t)=(t,t²,∏_{j∈{1,3,5,7,9}}(2t−j)).
```
At integer t=0,…,5 the z values are exactly −945,105,−45,45,−105,945. Plane z=0 strictly separates the alternating triples. Its five zeros lie in the five linear intersample gaps; there is no wrap arc to supply a sixth. This is a sharp obstruction to using only an open degree-five arc in the preceding alternating-conflict proof, not a 16-site counterexample.

### Splitting across two affine ovals

If sample labels lie on two embedded affine ovals of the same irreducible curve, order each component cyclically starting from an arbitrary cut, and concatenate the two blocks. For a six-set with k labels on the first oval and 6−k on the other, the alternating sign requirement forces at least k−(k mod 2) and (6−k)−((6−k) mod 2) distinct crossing points on the respective ovals (zero when no sample from a component). Thus even k forces six crossings and still contradicts degree≤5, while odd k forces only four. This is a scope boundary of the argument, not an assurance that the odd splits are always separable.

Indeed odd-split strict separation is realized on a geometrically irreducible **degree-four** real curve with two wholly affine ovals:
```
x²+y²+z²=1,      z²+x²/4=1/2.
```
Equivalently y²=1/2−3x²/4, z²=1/2−x²/4. Over C(x) the two radicand polynomials have distinct simple branch roots (x²=2/3 versus 2), so their classes are independent modulo squares; adjoining both square roots gives a degree-four field extension. The affine coordinate ring on generators 1,y,z,yz is free over C[x] modulo the two monic quadratic equations; localization is that field, so the ring has no zero divisors. Hence the affine curve is geometrically irreducible. The two projective quadrics have only finitely many common points at infinity; their closure has a single one-dimensional component, generically smooth from the gradients, and as a complete intersection of two quadrics has degree four.

Its real locus consists of two disjoint smooth embedded ovals:
```
x=sqrt(2/3) cos θ, y=sqrt(1/2) sin θ,
z=±sqrt(1/2−(cos² θ)/6).
```
Take upper-oval samples at θ=0,π,7π/4, with x signs +−+ in cyclic order. On the lower oval, start the cyclic order at θ=π and take θ=π,0,2π/3 in that order, with x signs −+−. In the concatenated order the six signs alternate +−+−+− and plane x=0 strictly separates the alternating triples, crossing each entire oval twice. Thus even an irreducible degree-four two-oval stock can fail the complete alternating hypothesis for the natural component-block order; no unsupported extension of the full one-oval result to two components is justified. This is only a six-point geometric separation example, not an unrestricted H16 witness. If sixteen labels are found on either one oval, the one-oval result applies on that restriction.

## 4. Replay and scope

audit.js independently checks the algebraic oval sample, the six-label cyclic-cut condition (all 8,008 six-sets at all sixteen cyclic cuts, 128,128 exact sign alternation checks), the open-quintic stress values, squarefree mismatch and the parity outcomes listed above. No new finite SAT formula was solved; the safe-five existence theorem uses exactly T1120Z's verified cyclic certificate. The interval determinant audit of the concrete sample supplies a separate actual-ball control, not a new proof dependency.

**Scope:** sixteen labels on one wholly affine embedded closed loop with at most five plane intersections, in particular an oval of a geometrically irreducible degree≤5 real projective space curve, with generic off-loop stability. Neither arbitrary open arcs nor arbitrary placement across multiple real components has been shown covered. The unrestricted H(16,3)∈{11,12} remains open.
