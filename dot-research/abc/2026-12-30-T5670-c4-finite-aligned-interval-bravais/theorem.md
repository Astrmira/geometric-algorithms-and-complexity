# Exact finite continuous aspect-interval Bravais density: two-metric minimax until the first saturation, then 1/2

Let E_t={x:||D_t x||≤1}, D_t=diag(e^t,e^(−t)), and include all translations of these ellipses for **every real parameter** t in one interval of length L≥0. Physical ellipse area is π and the principal axes are fixed. A common determinant-one diagonal change makes the interval [−L/2,L/2], so its absolute position on the parameter line does not affect optimal Bravais density. Put k=e^L≥1, A0=3sqrt3/4 and ρ0=1/(2A0)=2/(3sqrt3).

The exact Bravais weak piercing density infimum is
       ρ_B(L) = ρ0 m(k)                  for 1≤k≤k_c,
                1/2                      for k≥k_c,        (1)
where m(k) is the previously proved same-primitive two-metric exact triangle minimax:
 c=(k+k^(−1))/2, d=(k−k^(−1))/2, h=d²/c²,
 z=sqrt((2−4h+sqrt((2−4h)²+12))/6),
 m(k)= (c³/8)(9z−z^(−3)).
The critical contrast is explicit algebraic:
   let w_c∈(1/3,1) be the unique root
              81 w^4+216 w³+18 w²−96 w−43=0;
   C_c²=4w_c/[(3w_c−1)(w_c+1)],
   k_c=C_c+sqrt(C_c²−1).
Numerically k_c≈1.86428959982941 and L_c=ln k_c≈0.622880068910903. The closed optimum is attained. Open queries give the same infimum by uniform shrinking. This gives the exact full finite-span Bravais law; it is NOT the already studied two actual endpoint metrics alone (which may use different primitives at the two ends). It is also not an arbitrary-stock density theorem, except where the previous separate near-shape argument applies.

For dimensions here, normalized lattice area 2A0 means squared metric covering radius multiplier m; scaling to radius≤1 changes density to ρ0 m. In the symmetric interval the largest physical axis ratio in either direction is k. In a one-direction interval starting at t=0, the maximum axis ratio is k². These parameter conventions distinguish the same precise interval length.

## 1. Why any supra-acute primitive change costs the fixed rectangular threshold

Normalize the lattice's fundamental area to 2A0. Let M be its maximum squared covering radius across the full metric interval. The actual radius is continuous in t, since the metric family is compact and the physical lattice distances need only finitely many relevant lattice vectors on this interval and a compact fundamental domain, as in the prior metric continuity proof.

Suppose M<A0. At the initial endpoint choose a primitive nonobtuse triangle of the actual metric lattice (e.g. a reduced shortest-vector basis). As proved in the companion golden-orbit packet, any such triangle has empty actual circumcircle and its radius equals the lattice covering radius. If its angles cease to be strictly acute anywhere along the interval, by continuity it first becomes right. At that point the perpendicular side vectors form an actual rectangular lattice basis, whose rectangle has area 2A0 and squared covering radius (sum of squared sides)/4≥A0. This contradicts M<A0. Hence the same primitive triangle remains strictly acute and truly Delaunay throughout the interval. In particular its two endpoint squared radii are bounded by M.

After midpoint normalization the endpoint determinant-one metrics are diag(k,k^(−1)) and diag(k^(−1),k). The reference equilateral triangle of area A0 has unit radius. Therefore the exact same-primitive minimax m(k) calculated in our earlier packet c4_two_metric_exact_minimax bounds the maximum endpoint radius of every such same-primitive triangle. We have proved:
                M<A0 ⇒ M≥m(k).
This implication is all that is needed for the lower bound; no assumption is made that different primitives cannot be used in the range M≥A0. In particular one cannot replace this proof by an unrestricted lattice two-endpoint minimax, whose answer can be much smaller.

## 2. Optimal same-primitive endpoint shape covers the whole interval

Conversely, any determinant-one triangle chosen for the two endpoint metrics can be used to generate a lattice. At each intermediate parameter its two primitive triangle copies tile the actual metric lattice. Its squared circumradius is the product of its three squared metric edge lengths divided by the same constant area factor. Every edge vector (x_i,y_i) has squared length
                     x_i² e^(2t)+y_i² e^(−2t).
The logarithm is convex in t (log of a sum of positive exponentials, including the case one coefficient vanishes). The logarithm of the radius product is consequently convex, hence its maximum across the whole interval lies at an endpoint. Regardless of whether that triangle is truly Delaunay at all interior points, its primitive tiling supplies the genuine covering-radius upper at every t. Using an optimal endpoint same-primitive triangle therefore gives a lattice with M≤m(k) wherever that exact formula is established.

The companion theorem c4_aligned_unbounded_ellipse_golden_bravais gives a golden lattice covering all real t with normalized M=A0. Hence M≤A0 is always available. Combining the two constructions with the previous implication proves min(m(k),A0) on every contrast range where the endpoint same-triangle formula is valid. For larger k, monotone increase of the interval length means one always contains a critical-length subinterval; saturation at A0 then persists because the golden orbit still gives the upper. This makes the proof independent of any extrapolation of the two-metric closed form beyond its original proven k<sqrt2+sqrt3 interval.

## 3. Exact algebraic saturation point

Let w=z². The previous minimax critical equation is
       3w²−(2−4h)w−1=0,   h=d²/c²=1−1/c².
As k increases from one, h strictly increases and the positive root w strictly decreases from one. Solving for c² gives
       c²=4w/[(3w−1)(w+1)].
The true multiplier simplifies algebraically to
       m²=(3w+1)²/[(3w−1)(w+1)³].
As a function of w∈(1/3,1], this is strictly decreasing, since the derivative of its logarithm is
       −6(3w²+1)/[(3w−1)(3w+1)(w+1)]<0.
At w=1 it equals one and as w decreases to1/3 it tends to infinity. The unique equation m²=A0²=27/16 is the displayed quartic. Its root is within (0.7210,0.7211), yielding 1<k_c<2<sqrt2+sqrt3, strictly inside the already rigorous original same-primitive proof range. The companion exact rational root certificate isolates k_c much more sharply. Therefore saturation and the density law (1) hold for every interval L≥0, with no gap. At k=k_c either the same-primitive witness or the golden orbit gives the threshold A0. The all-interval result does not claim uniqueness of the minimizing lattice once saturation occurs; the earlier uniqueness is for an unbounded interval.

For short spans k≤209/200, our previous simultaneous-vertex-star arbitrary-stock theorem for the whole compact shape interval can also be applied with circumradius log k. Its same-triangle minimax over the interval equals its two endpoints by the log-convex argument. Thus in that near-shaped regime the exact same formula is also the unrestricted locally finite weak piercing density. No such unrestricted optimum claim is made beyond the verified near-shape range.

## 4. Physical countercontrast and independent exact controls

The distinction between two endpoints and the whole interval is substantive. Consider k=2>k_c. In area-normalized equilateral reference coordinates, the prescribed metric path on one actual lattice can be taken diagonal with high horizontal ratio varying from q0=sqrt3/k to q1=sqrt3 k; its relative endpoints have contrast k. At the two ends the actual metric covering radius squared is P_-(k/sqrt3)<A0, by the first-resonance two-primitive construction (verified directly by true Voronoi cell replay here). But at the logarithmic midpoint q=sqrt3 this lattice becomes square, so its actual radius squared is A0. Thus the endpoint-only test misses the very bottleneck that forces the full interval answer.

The replay verifies the algebraic quartic and its unique narrow rational root bracket, exact signs for contrasts on both sides, and actual lattice shapes from rational approximations to the unique same-primitive optimum in the preceding packet. It independently constructs their actual metric Gram matrices in the Q(sqrt3) field and clips their real Voronoi cells at endpoint and interior contrasts, rather than substituting the symbolic triangle formula alone. For subcritical cases the primitive is indeed nonobtuse and physical radii equal the formula; the physical interpolation sample radii remain below their two endpoints. It also checks the above actual two-primitive endpoint/midpoint countercontrast. The replay gives 70 actual clipped interval cells, 420 vertices, 964 cuts, 56 subcritical exact acute primitive controls plus three independent true endpoint/midpoint cells. In the latter witness the two endpoints have actual radii² 75sqrt3/128, whereas the midpoint is 3sqrt3/4. It certifies 1.86428959982940<k_c<1.86428959982942 by exact rational bisection and square-root enclosures. The global theorem depends on the rigorous first-event and log-convex arguments, not a sampled assertion about all intermediate angles.
