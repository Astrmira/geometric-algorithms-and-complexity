# Sharp cubic shape palettes on every planar Minkowski chain, already for circles

Here a shape palette samples actual shapes (including their fixed scale), each allowed arbitrary translations. It is not a normalized metric palette allowing a free scale after sampling. For any family of compact planar convex bodies forming a Minkowski-summand chain, a finite stock of n points has O(n³) possible point traces. Consequently O(n³) actual shapes preserve every trace; O(min(n,1/δ)³) suffice for symmetric-difference approximation at tolerance δn. The same upper bounds apply to strict, closed, and open membership and heavy traces. They are sharp among such chains even when the chain is just Euclidean disks of all radii in any arbitrarily small fixed positive-width radius interval. The same lower orders hold for fixed α-heavy traces and clustered approximate preservation.

Together with the sandwich theorem, this shows that greedy interval stabbing gives exact minimum palette size on any finite chain, but that the optimum may really be cubic in n, even for circles. No free-radius sampling conclusion is made.

## VC dimension at most three for arbitrary planar convex chains

Assume four sites are shattered by translates of shapes from a common Minkowski chain. They must be vertices of a strict convex quadrilateral: otherwise one lies in the convex hull of the others and cannot be excluded while retaining all others under any of the three consistent membership conventions. (If all are collinear, the same argument uses an interior site of the segment.)

Take the traces of the two opposite diagonals, each retaining its two endpoints and excluding the other diagonal's two endpoints. It suffices to use strict witnesses and smooth positive-curvature shapes with a strict positive-curvature summand difference. To reduce to that case, a uniformly tiny dilation for closed tests, or shrinkage for open tests, about each shape's interior origin makes all four sites strict while preserving chain order under a common factor; then the simultaneous support convolution, tiny common disk and increasing tiny homotheties from the planar sandwich proof preserve both strict traces and strictify their pairwise summand relation. For the original strict convention the initial dilation/shrinkage is unnecessary. Equal original shapes may receive distinct increasing factors after ordering the two chosen witnesses arbitrarily.

The two resulting convex bodies have intersecting interiors because their included diagonals cross and each included segment is interior. Neither contains the other. The precise two-crossing and cap-inclusion argument of c4-minkowski-chain-planar-sandwich-theorem.md implies their exclusive portions lie in opposite open halfplanes of the line through their two boundary crossings: one upper cap contains the other, whereas the lower cap order is reversed. Thus each body's two exclusive diagonal endpoints lie strictly in one halfplane, and their connecting segment in that halfplane. The two diagonals cannot cross, contradiction.

Therefore the VC dimension is at most three, and Sauer's lemma gives at most Σ_{j=0}³ binomial(n,j)=O(n³) traces. The standard VC packing argument (the unit-distance proof is supplied in c4-affine-law-cubic-palette-theorem.md) bounds δ-separated traces by O(δ^-3); a maximal such family covers all traces within δn. Choose one allowed shape witness for each trace or separated representative. The same applies when restricting the trace set to heavy traces. This argument applies to arbitrary compact convex planar bodies, including nonsmooth polygons, not just ellipses or a finite-dimensional parameter space. The common finite strictification also removes smoothness from the earlier strong-net upper bound for families of finite Minkowski width w: choose the finitely many witness shapes, smooth separately within each of their ≤w chains, preserve every strict sign. Thus the primal O(R log(2+w)), dual O(Rw) bound of c4-general-convex-shape-width-net-theorem.md holds in the full planar convex-body model.

## Rational circle lower: many traces requiring pairwise disjoint actual radius intervals

Take m≥3 base parameters t_i∈(0,T] with distinct triple sums and pair gaps at least g, also T<1/4 and 2T³<g/2. Obtain them with polynomial-height arithmetic: choose prime m<p<2m, p>3, encode A_i=Σ_{k=1}³ (i^k mod p)(3p)^{k−1}, sort, and normalize t_i=A_i/L with L=64 max(A_i)². Newton's identities modulo p and no digit carry give distinct triple sums. Here g=1/L, T=max A_i/L. All heights are polynomial in m.

Use
    η=g⁶/2²⁰, τ=η g⁶/2²⁰, ε=τ³,
    u(t)=((1−t²)/(1+t²),2t/(1+t²)), D_i=1+t_i².
At each base put two actual rational sites with signs σ=−1,+1:
    H_i^σ=(t_i³+ση)/D_i,
    p_i^σ=(1+εH_i^σ/2)u(t_i+στ).
A site may instead be a cluster with distinct circle parameters in the extra interval of width ετ and same radial factor. All are strictly exposed: across clusters the angular separation exceeds τ, and the inter-direction support loss 1−u(t)·u(v)=2(t−v)²/((1+t²)(1+v²)) exceeds τ² within constants, much larger than the radial change O(ε). Within a cluster the radius is the same.

Write any circle score in normalized three-variable coordinates y=(y0,y1,y2):
    S(p;y)=(||p||²−1)/ε+y0+y1 p_x+y2 p_y.
Its actual center is −ε(y1,y2)/2, and its squared radius is
    R²=1−εy0+ε²(y1²+y2²)/4.
At the exact base, the three features multiplied by D=1+t² span the polynomials of degree at most two:
    c0=y0+y1, c1=2y2, c2=y0−y1,
    y0=(c0+c2)/2, y1=(c0−c2)/2, y2=c1/2.
The actual normalized site equation obeys
    |D_i S(p_i^σ;y) − [t_i³+c0+c1 t_i+c2 t_i²+ση]|
        ≤τ+32τ||y||∞.
Indeed the radial term has error D_i ε(H_i^σ)²/4<τ, and the movement of the unit circle argument is less than 2τ, with bounded derivative norm 2. The two feature errors multiplied by D_i<2 have total below 32τ. The estimate covers all actual cluster perturbations.

For each selected triple I, use the polynomial W_I(t)=Π_{i∈I}(t−t_i), and let y^I be its coefficient map above. Its coefficients satisfy ||y^I||∞≤1. At selected bases its two actual sites have strict minus-in, plus-out signs; at unselected bases both signs follow W_I(t_j), whose absolute value is at least g³. All strict power margins in D_i S exceed η/2. The mapped actual circle is positive-radius and realizes this request.

For any circle candidate satisfying one correct representative of each selected sign at its three bases, the uniform error estimate implies a band of width η+τ+32τ||y||∞ on the three selected polynomial values. The inverse Vandermonde norm followed by the inverse feature map is ≤K=6g^-2 (Lagrange numerator coefficient sum <2, denominator product ≥g²). Thus
    ||y−y^I||∞≤K(η+33τ+32τ||y−y^I||∞)≤4Kη=:r<g/100.
This is a global band over all feasible circle candidates, not an assumption that the witness has small center movement. The radius formula and ||y||∞≤2 give
    |R²−(1−ε y0^I)| ≤ εr+2ε².
For this triple y0^I=−(e1(I)+e3(I))/2. Distinct triple sums differ by at least g, while two e3 terms differ by at most 2T³<g/2. The centers y0^I are thus separated by ≥g/4, whereas r+2ε<g/50. Hence all required radius windows are pairwise disjoint, including over arbitrary replacement disks outside the sampled interval. There are binomial(m,3)=Ω(n³) distinct traces on n=2m sites, with strictly exposed rational stock and rational squared-radius/center witnesses. Their coordinates and power margins have O(log n) bit lengths and inverse-polynomial sizes respectively by this polynomial-height construction. Shrink ε by a fixed rational constant if necessary; all radii can be arbitrarily close to 1, and similarity at a chosen rational interior radius handles any fixed positive-width radius interval. Actual rational radii may also approximate the square roots closely enough to preserve the strict signs and radius-window disjointness.

## Heavy and approximate lower versions

For fixed α<1 choose three root index windows, two immediately around rank m/4 and the third at the end, each of size floor((1−α)m/40) and distinct. The sign of a monic cubic is negative before its first root and between the second and third, so at most 3 window-width nonselected bases are positive. Only one point at each root base is excluded. Thus Ω_α(m³) traces are α-heavy, with the same order under balanced cluster sizes L,L+1. The preceding radius-band argument remains true for any candidate matching at least one representative from each required root-sign cluster.

For δ-approximation choose m of order min(n,1/δ) with a sufficiently small fixed constant (e.g. floor(min(n,1/δ)/8)) and distribute n distinct sites equally among the 2m clusters. Each cluster contains strictly more than δn sites. Any approximate sign trace must agree with at least one point per required cluster, or would exceed the allowed error budget. Thus it lies in the same candidate radius window as its target, so no radius can approximate two distinct requests. This gives Ω(min(n,1/δ)³), including the fixed α-heavy case. The bounded m regime gives the constant lower baseline.

## Exact independent controls

The Fraction script checks finite-field sums, independent actual circle-distance scores and their affine equivalents, strict exposure of every point, actual site feature and radial-error bounds, all sign profiles at every chosen triple, and pairwise disjoint proven uniform radius intervals. Stocks of 10,16,26 sites give 10,56,286 disjoint radius windows respectively, plus a separate 42-point clustered control with 35 windows. No optimizer or free-scale metric substitution.
