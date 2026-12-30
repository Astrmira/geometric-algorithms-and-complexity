# Arbitrary near-clustered equal-area ellipse palettes: globally optimal weak piercing is Bravais, with a finite-dimensional exact formula

Let P be a nonempty bounded family of determinant-one positive definite 2×2 forms. The physical query family consists of every translate of {x:x^T Q x≤1}, Q∈P (or all corresponding open ellipses). Thus all actual areas are π; a common rescaling gives any other common area. The point supply may be any locally finite set, not necessarily a lattice or periodic. This theorem is a direct stronger use of the established real vertex-star Delaunay lemma at aspect cap κ_*=209/200.

For Q,S positive definite determinant one define
d(Q,S)=log λ_max(Q^{-1/2} S Q^{-1/2})=arcosh(tr(Q^{-1}S)/2).
This is the usual determinant-one SPD hyperbolic shape metric; the triangle inequality also follows elementarily from
d(Q,S)≤t iff e^{-t}Q≼S≼e^t Q.
Let
r=min_{S:det S=1} sup_{Q∈P} d(S,Q)
be the shape circumradius. Boundedness is relative to this metric; closure is compact in the positive-definite space, and we may take closure when computing suprema. Assume
`r≤log(209/200).`

Fix the three unit edge directions u_1,u_2,u_3 of one equilateral triangle (separated by 60° modulo π). Define the concrete optimization
`m(P)=min_{F∈SL(2,R)} sup_{Q∈P} ∏_{i=1}^3 (u_i^T F^T Q F u_i).`
Then the exact unrestricted lower-density infimum is
`ρ_inf=2 m(P)/(3√3).`
In particular some Bravais lattice is globally optimal for closed ellipses, and arbitrarily slightly denser Bravais lattices realize the open-ellipse infimum. This is **not** a claim that the optimizing lattice is always a circumcenter-normalized equilateral lattice, and it does not require the palette to be finite, co-axial or rotation-invariant. In fact the exact two-shape control below proves midpoint-equilateral optimality false.

For orientation/size: the common-area factor π is normalized here as ab=1. If all physical ellipses have semiaxis product J, the displayed right side equals J times the physical density. The result is about piercing every translate of every member of a specified palette; not the empirical strong-net or a variable-area query family.

## 1. Exact triangle multiplier and palette radius

Let A_0=3√3/4, the area of an equilateral triangle on a unit circle. Every nondegenerate triangle of area A is the translate of a scaled determinant-one affine image of this reference triangle, after a suitable vertex ordering, with scaling √(A/A_0). Each edge length of the reference is √3. In the metric Q its circumscribed squared radius is therefore exactly
`(A/A_0) ∏_{i}(u_i^T F^T Q F u_i),`
by the product-of-edge-lengths circumradius identity and preservation of area by determinant-one transformations.

For a determinant-one form K with eigenvalues s,s^{-1}, s≥1, the product on the three equilateral edge directions is between
`P_-(s)=(3s²+1)²/(16s³),   P_+(s)=(s²+3)²/(16s).`
Indeed write K's angular quadratic form as C|1+q e^{2iθ}|² where C=(s+1)²/(4s), q=(s−1)/(s+1). The three doubled directions are equally spaced; the product is C³|1+q³ e^{iψ}|² for a suitable phase ψ. Its minimum and maximum are precisely the displayed quantities. Both are monotone nondecreasing in s≥1, strictly so for s>1 (differentiate the displayed rational expressions). In particular P_-(s) tends to infinity. If S=(FF^T)^{-1}, the eigenvalues of F^T Q F are exp(±d(S,Q)) by polar decomposition. Thus each F's worst multiplier is ≥P_-(e^r). A shape circumcenter S_0 gives F=S_0^{-1/2} with worst multiplier≤P_+(e^r). This proves the useful bounds
`P_-(e^r)≤m(P)≤P_+(e^r).`

The circumcenter exists, since restricting to shapes with bounded radius about one fixed member bounds both eigenvalues above and away from zero in its coordinate system. The same coercivity P_-→∞ restricts the minimization defining m to a compact set of possible S=(FF^T)^{-1}. The remaining right orthogonal factor of F is compact. Replacing P by its compact closure makes the worst-multiplier function continuous; hence a minimizing F exists. No optimization-oracle assertion or computational complexity assumption is involved.

Expanding at r→0 gives the uniform exact second-order density:
P_+(e^r)=1+(3/4)r²+(1/4)r³+O(r⁴),
P_-(e^r)=1+(3/4)r²−(1/4)r³+O(r⁴).
Thus **arbitrary shrinking shape palettes**, even varying with r and of unbounded cardinality, have globally optimal density
`ρ_inf=(2/(3√3))[1+3r²/4+O(r³)]`
with uniform error in the normalized geometry. The dependence is on the enclosing radius of the actual metric palette, not merely the number of axes choices.

## 2. Global lower and matching lattice realization

Choose any Q_0∈P and map S's supplied sites by Q_0^{1/2}, so the Q_0 covering condition becomes ordinary unit-circle covering. The established vertex-star lemma gives a fixed Delaunay triangulation with good threshold ε=7/200, and star-good triangles (all triangles incident to their three vertices good) remain Delaunay under any determinant-one metric in this normalized plane whose square-root singular values lie in [1/κ_*,κ_*]. This statement follows from the strict physical clearance proof in sections 2–4 of the preceding packet; it requires only this operator bound, not a full circle of original orientations.

For every Q∈P, d(Q_0,Q)≤2r by the metric triangle inequality. Therefore, relative to Q_0, its form's eigenvalues lie between κ_*^{-2},κ_*² and its square-root singular values lie in the required interval. Each star-good triangle is Delaunay for the entire actual palette. By actual covering all metric circumradii are ≤1. The formula of Section 1 implies its area A≤A_0/m(P). Every bad triangle can be charged by at most 21 non-star-good good triangles exactly as in the preceding packet; their average area is ≤(1−ε/22)A_0. The charge pays for this new upper because
m(P)≤P_+(e^r)≤P_+(κ_*), and P_+(κ_*)−1≤(3/4)(κ_*−1)²<ε/22.
Thus the same finite-window counting proof applies, now yielding
`|Ω⊖B(4)|≤[2 A_0/m(P)] # sites in Ω`
in the fixed Q_0-normalized coordinates for any bounded compact convex window, with no period assumption or error involving boundary site counts. Dividing by area in expanding windows proves density≥m(P)/(2A_0)=2m(P)/(3√3).

Conversely take a minimizing F, and form the actual affine reference triangle scaled to area A_0/m(P). Its two edges from one vertex generate a Bravais lattice parallelogram; triangulate every cell using this triangle and its point-reflection/translate. For each Q∈P both triangles have transformed circumradius≤1 by the exact multiplier formula. Every point of a triangle of circumradius≤1 is within a unit circle of one of its vertices (the barycentric squared-distance argument from the preceding theorem). Thus this *single* lattice covers every prescribed ellipse shape. It has density m(P)/(2A_0), proving equality and existence. Arbitrarily small uniform lattice shrink makes all these radii strictly smaller than 1, giving the open infimum. For a nonclosed palette the same lower/infimum statements use suprema and continuity; it is unnecessary to assume a worst metric belongs to the palette itself.

This proves that general nonperiodic weak piercing cannot beat the best Bravais lattice for any metric palette contained in the specified small enclosing shape radius, not just for circular orientation orbits.

## 3. Explicit exact three-direction noncontinuous palette

Let the three actual metric forms be rotations of diag(k,k^{-1}) by 0,π/3,2π/3, with 1≤k≤κ_*. Their mean is cosh(log k) I. For any shape S det1,
 max_j cosh d(S,Q_j)≥(1/3)Σ_j tr(S^{-1}Q_j)/2
 =cosh(log k) tr(S^{-1})/2≥cosh(log k),
where the last inequality is the eigenvalue AM–GM. Shape center I attains equality in the maximum distance, so r=log k. Choose an ordinary equilateral reference with its three edge directions π/6,π/2,5π/6. For every one of the three metrics the product of its edge multipliers is exactly P_-(k), since its doubled directions relatively are π/3,π,5π/3 (up to permutation). It simultaneously attains the lower bound from Section 1. Hence the exact arbitrary-stock density is
`ρ_inf=(3k²+1)²/(24√3 k³).`
With common physical semiaxis product J, multiply density by J on the left. For comparison the full continuum of physical orientations has multiplier P_+(k) by the prior near-round theorem. Their difference is exactly
`P_+(k)−P_-(k)=(k−k^{-1})³/16.`
This is an actual strict cubic palette-direction effect, with both density infima established over arbitrary supplies.

## 4. Two metric counterexample: the midpoint-equilateral rule fails

Take the two metrics Q_+=diag(k,k^{-1}), Q_−=Q_+^{-1}, 1<k≤κ_*. Their shape midpoint is I and circumradius r=log k (pairwise distance 2log k). Write a=(k+k^{-1})/2 and b=(k−k^{-1})/2. For a midpoint-equilateral triangle the two edge products have opposite cubic terms (rotating the two eigendirections by π/2 changes the sign of cos6θ), with common baseline a³−3ab²/4. Hence the smallest possible maximum among all midpoint-equilateral orientations is
`G=a(a²−3b²/4),`
attained by edge angles π/12,5π/12,3π/4 (the cubic term zero).

Now take that specific reference orientation and apply a physical determinant-one symmetric shear/stretch with eigenvalues w,1/w along the ±45° axes:
F=[[u,v],[v,u]], u=(w+1/w)/2, v=(w−1/w)/2.
It commutes with reflection swapping coordinate axes, which also preserves the three unoriented reference edge directions and exchanges Q_+,Q_−. Thus both metric products are equal. Put z=w². Direct evaluation in F^T Q_+ F gives
`H(z)= (a/16)[a²(9z+6/z+1/z³)−12b²/z].`
For example the two directions with sin(2θ)=1/2 have quadratic factors a′+c′/2±√3 b/2, and the third has a′−c′, where a′=a(z+1/z)/2, c′=a(z−1/z)/2. Their product gives H. At z=1, H=G, and H′(1)=3ab²/4>0. Hence real z<1 sufficiently close to 1 gives a strict improvement over **every** equilateral-in-shape-midpoint lattice, not just one reference phase. These sheared triangles produce actual full-plane Bravais lattices as in Section 2. In particular the optimizer in the exact density formula need not use the palette's circumcenter as its triangular metric. This is a genuine shape effect; the one-variable shear witness is not claimed itself to globally minimize m(P) over all F.

For k sufficiently near 1 the improvement is small (higher-order than the exact second-order law), but strict. The replay chooses the rational w=1−(b/a)²/4 for four declared k and verifies H(w²)<G exactly; independent actual triangle metric circumcenter solves agree with that rational multiplier.

## 5. Uniform positive gap for all full orientation aspect ratios, without claiming large-aspect optimum

Although the exact arbitrary-palette theorem requires a small shape circumradius, a full physical rotation orbit of any aspect κ≥κ_* contains a small two-metric subpalette with shape circumradius logκ_* exactly. Indeed relative to one Q_0, the trace of an angularly rotated form is
tr(Q_0^{-1}Q_φ)=2+(κ−κ^{-1})² sin²φ.
Choose sinφ=(κ_*−κ_*^{-1})/(κ−κ^{-1}), making relative eigenvalues κ_*²,κ_*^{-2}, shape distance 2logκ_*. The two-form midpoint exists directly by diagonalizing the relative form and taking its positive square root. Its circumradius is half the metric distance by the triangle inequality and this midpoint construction. Since any supply for the full family must pierce that subpalette, Section 1 and the exact lattice theorem give
`ab ρ_inf(full rotation aspect κ) ≥ [2/(3√3)] P_-(κ_*) > 2/(3√3)`
for every κ≥κ_*. This is a genuine uniform strictly positive density gap above the ordinary fixed-orientation affine disk covering density, not a sharp large-aspect asymptotic.

## 6. Exact replay and scope

Native Python/Sympy replay checks the opposite signs of the cubic expansions, four actual two-metric stocks k=1001/1000,101/100,41/40,209/200 with exact rational shear improvements, eight independent actual physical metric circumcenter solves for these two-metric triangle witnesses, and 24 exact product-bound checks (including differently rotated real SPD metrics). It also checks the three-direction mean identity and 12 independent exact physical metric circumcenter solves for the explicitly matched lower-bound equilateral triangles; the positive difference to full rotation is exact. All geometric density conclusions come from the analytic proof and the previously established real vertex-star clearance theorem, not from those finitely many controls.

The exact Bravais optimality theorem is proved only when the shape circumradius is ≤log(209/200); the large-κ lower uses a small actual subpalette and does not extrapolate Bravais optimality to the full larger palette. Unequal-area ellipses likewise are not covered by the stated result.
