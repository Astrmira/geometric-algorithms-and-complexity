# Four sites are the exact witness size for failure of universal strict singleton trace implication between two ellipses

Recall c4-singleton-shape-order-phase-theorem.md: for two convex bodies K,L, every finite-stock strict singleton trace available in a translate of L is also available in a translate of K if and only if K is a Minkowski summand of L. For axis-parallel ellipses this is equivalent to
    a_L/b_L² <= a_K/b_K² and b_L/a_L² <= b_K/a_K².
The general compactness proof gives a finite but unbounded obstruction. For ellipses there is a sharp, uniform four-site witness: if either inequality fails, a strict singleton available to L can be blocked for K on just four distinct general-position points, and on at most three points every ellipse shape can always realize every singleton.

## Construction and strict L witness

Common invertible affine transformation normalizes K to the unit disk. Failure of the summand comparison is invariant under the transformation, so the normalized ellipse L has curvature radius below 1 in some outward normal direction; for axis-parallel L one of its two principal radii already fails, and we can exchange axes. Translate the failing boundary point to the origin, with outward normal up, local interior below. Its boundary graph is f(x)=−κ x²/2+O(x³), κ>1.

Choose constants κ'∈(1,κ), γ>0 so β=κ'/2−γ>1/2. For sufficiently small t>0 take
    p=(0,−γ t²),
    q0=(0,+γ t²), q+=(t,−κ' t²/2), q−=(−t,−κ' t²/2).
Then p is strictly inside L and all three q strictly outside: q0 is above the tangent, and for nonzero ±t the boundary satisfies f(±t)<−κ' t²/2. The four points are distinct and no three collinear: q+,q− share the lower level, p is strictly above it and below q0, the latter two lie on x=0. Equivalently p is strictly interior to the outsider triangle. The inverse affine map retains general position and signs. Any rational approximation fine enough preserves the strict L witness and the strict blocking cover below. For rational axis-aligned ellipses the principal-curvature construction already permits exact rational coefficients throughout.

## Three outsiders block every K translation containing p

Shift p to the origin. The three outsider coordinates become Q0=(0,h), Q±=(±t,−β t²), where h=2γt². A unit-circle translate containing the origin has center C in the closed unit disk. To block it suffices that an outsider is strictly within distance 1 of C. On its boundary C=(x,y), x²+y²=1, the inequality ||C−Q||²<1 is exactly C·Q>||Q||²/2.

If y≤0, use Q+ or Q− with matching horizontal sign. Then
    C·Q=t|x|+β t²|y| >= min(t,βt²)=βt²
for sufficiently small t, because |x|+|y|>=1. By β>1/2 and t small, βt²>(t²+β²t⁴)/2, giving a strict hit. If y>h/2, Q0 has C·Q0>h²/2. Finally for 0≤y≤h/2, including its endpoint, the matching-sign Q± has
    C·Q>=t sqrt(1−h²/4)−βt² h/2 > (t²+β²t⁴)/2
for sufficiently small t (the left is asymptotic to t). Thus every point of the unit circle of candidate centers is strictly covered by at least one of the three outsider unit disks. Moreover their centers Q have norm <1, so each outside disk contains the origin strictly. Every radial segment from the origin to a covered boundary point lies strictly in the same outsider disk by convexity. All possible centers of a K translate containing p, even including its boundary, are therefore blocked. Compactness gives a positive cover margin, useful after perturbation.

## Two outsiders never suffice

Normalize an arbitrary ellipse K by a common affine map to a unit disk and designated p to 0. For every other distinct site Q, its unit disk of centers meets the target unit circle in an arc of angular length strictly less than π (or no arc), because cos angle>|Q|/2 is the condition for strict membership. With only two outsiders, these two arcs, even with endpoints added, cannot cover the target circle. Choose an uncovered circular point away from their finitely many contact endpoints; both outsider distances are then >1. Move the center a sufficiently small distance toward the origin so that the target is strictly inside while both outsiders remain strictly outside. With zero or one outsider the conclusion is immediate. This proves the lower on witness size: exactly four points are necessary and sufficient to distinguish any failed directed shape comparison by strict singleton traces.

The same local construction works for any smooth strictly convex L with curvature radius <1 at a contact point and K the disk. No claim about four-site certificates for arbitrary nonsmooth bodies is made.

## Exact replay controls

For axis-aligned normalized L of semiaxes A,B and top contact, κ=B/A². Its boundary f(x)=−B+B sqrt(1−(x/A)²) ≤−κ x²/2 for |x|≤A. Hence the above inequalities are verified without transcendental approximation. Set κ'=(κ+1)/2, γ=(κ'−1)/4, β=κ'/2−γ=(κ'+1)/4; search decreasing rational t until the explicit covering inequalities hold. The upper-half condition can use the rational lower bound sqrt(1−h²/4)≥1−h²/4. The companion Fraction replay checks the actual L ellipse powers, all triple orientations, and those uniform circular-cover inequalities for five rational pairs of shapes, including near equality κ=1+1/16000 and a case requiring axis exchange. It therefore verifies the finite witnesses exactly. The universal proof is local and not contingent on these examples.
