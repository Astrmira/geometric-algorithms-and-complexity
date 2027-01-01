# C6: Rotating-abscissa matching palettes in actual inscribed four-polytopes

This is a genuinely different positive local geometric resource from the fixed-abscissa quadratic lower-hull palette. It represents all unordered pairs of n labels using n rotating axes in the real regular case, or 2n−3 axes with entirely rational inscribed coordinates. Each axis carries a matching, with independently chosen slope/support within that axis. In contrast, a fixed-abscissa lower-chain palette covering all pairs needs Ω(n²) distinct observation times. The currently proved macro reduction has fixed abscissae, so the rotating-axis resource is not claimed to solve C6 until a separate macro compatibility mechanism is established.

## 1. Exact real and rational spherical support construction

Take n distinct points p_b=(x_b,y_b) on the unit circle. Put r=3/5, s=4/5, and define the actual S³ points
    q_b=(r x_b,r y_b,s(x_b²−y_b²),s(2x_b y_b)).
Their norm is exactly one. For n≥5 they form a full-dimensional affine-GP four-polytope: an affine functional vanishing on five distinct such points is a trigonometric polynomial of degree≤2 with at least five distinct angular zeros. Multiplying by the square of the complex angular parameter gives a polynomial of degree at most four, so the function would have to be identically zero; the constant and four nonconstant circle modes are linearly independent. Every point is extreme by strict sphere convexity.

For a nonzero planar projection vector w=(u,v) write z_b=u x_b+v y_b. The squared projection is
    z_b²=(u²+v²)/2 + ((u²−v²)/2)(x_b²−y_b²)+uv(2x_b y_b).
For any pair b,c choose w perpendicular to p_b−p_c so z_b=z_c=z. The line with that projection value intersects the unit circle in at most two points, so no other label has that projection value. The function
    (z_a−z)²
is an affine linear function of the displayed four coordinates q_a, with explicit linear normal
    (−2zu/r,−2zv/r,(u²−v²)/(2s),uv/s).
It vanishes exactly at b,c and is strictly positive everywhere else. Thus they form a genuine strict exposed edge. At a fixed projection axis, every two-point projection fiber can be exposed independently by choosing its z and the corresponding normal. The fiber pairs are a matching, possibly with singleton fibers excluded. All formulas are rational if the p_b are rational and w is chosen as the rotated rational difference.

This is a variable-abscissa palette: the effective projected abscissa is X_b(w)=u x_b+v y_b, and the height is its square. Both vary with w, unlike a fixed-abscissa quadratic profile. A mirrored pair coincides at the same projected height/abscissa in this effective picture; it is the actual linear support in four-space that certifies the strict exposed edge. We do not pretend it is a distinct-abscissa planar lower edge. In an affine slope chart w=(1,t), the normal coefficients can equivalently be written with adjustable slope ℓ=2z as
    (−ℓ/r,−tℓ/r,(1−t²)/(2s),t/s).
This is a bilinear slope-partner representation rather than the fixed-abscissa quadratic normal (-ℓ,t²,t,1).

## 2. Sharp number of projection axes on a circle

Write p_b=e^{iθ_b}. The unoriented axis perpendicular to a chord b,c has angle (θ_b+θ_c)/2 modulo π, i.e. the set of pair-axis classes corresponds exactly to the distinct restricted pair sums θ_b+θ_c modulo 2π.

For a regular n-gon the pair sums are (2π/n)(b+c) modulo 2π. For n≥3 all n residues occur with b≠c; for each s the reflection b↦s−b mod n yields a matching. Thus n directions cover the complete pair graph. For odd n every matching has (n−1)/2 pairs; for even n half have n/2 and half have (n−2)/2 pairs. There is no missing pair.

For completeness the circular direction lower bound has an elementary proof. Fix any n≥3 distinct angular parameters in the circle group R/2πZ. For each a, the restricted sumset of just partners of a has n−1 elements. If the total restricted sumset had only n−1, then all these n sets would be the SAME set S. Its sum as elements of the circle group would satisfy
    Σ_{s∈S}s = Σ_b θ_b +(n−2)θ_a
for every a. Hence all differences θ_a−θ_c lie in the subgroup killed by n−2, which has exactly n−2 elements. This is impossible for n distinct angles. Thus at least n directions are required, and the real regular construction attains it. This lower bound is a special case of Jamison's stronger classical theorem for arbitrary planar point sets with no three collinear, and we do not claim novelty of the direction theorem. Primary reference: R. E. Jamison, *Few slopes without collinearity*, Discrete Mathematics 60 (1986), 199–206, https://doi.org/10.1016/0012-365X(86)90012-9 (also proves the affinely regular equality characterization).

## 3. Entirely rational inscribed bank with only 2n−3 axes

Let z0=(3+4i)/5 and choose p_b=z0^b for b=0,...,n−1, interpreted as rational Cartesian circle coordinates. The rational rotation z0 is not a root of unity: any root of unity is an algebraic integer; in particular z0+z0^−1=6/5 would be an algebraic integer (rational algebraic integers are integers), contradiction. All its powers are therefore distinct. The restricted pair sums on the circle give exactly the 2n−3 integer indices b+c=1,...,2n−3 because z0 has infinite order. Each index corresponds to one unoriented projection axis, and a matching b↔(index−b) on the range of labels. All edges of the actual rational inscribed polytope are realized by the exact rational support formula above. This gives O(n) distinct axes even without irrational regular-polygon coordinates. The direct rational progression has O(n) bits per coordinate (not a claimed O(log n) bit implementation).

## 4. Why this is a genuinely different palette resource

For ANY n fixed distinct abscissae, the strictly supported lower edges of any planar height profile form a subgraph of the increasing lower convex chain. Across the cut between the two middle abscissae there are floor(n²/4) possible unordered pairs, but at most ONE strict lower edge crossing that cut at any particular time. Thus complete fixed-abscissa pair exposure needs at least floor(n²/4) distinct observation times. This lower bound is independent of polynomial degree or choices of height profiles. In contrast the rotating-axes construction provides n real or 2n−3 rational matching axes covering every pair, because the effective projection order can change and the projected mirror pairs coincide while their real four-dimensional support faces stay genuine.

This is a potential way to reduce the number of macro parameter classes needed in a geometric amplification architecture. It does not automatically replace the main monograph's hierarchy levels, because at each chosen axis different pairs require different support slope values, and a separate true macro construction is needed to control the two endpoint slopes. In particular the already proved exact fixed-abscissa quadratic-partner macro theorem is not a realization theorem for the bilinear normal family above. We retain that distinction.

## 5. Exact control

check.js verifies the actual unit norm and every support equality and strictly positive outsider sign on four rational geometric progression banks, including exact direction equivalence by integer sum b+c and total 2n−3 distinct rational axis directions. It also verifies all pair supports on four generic rationally parametrized circle banks, and exact reflection-matching counts on eight regular-polygon sizes using modular angle sums (no numerical trigonometric approximations). Total 601 real rational exposed pairs and 8,670 strict outsider comparisons. The regular matching counts are modular combinatorial checks of the analytic real construction. No four-facet or global small-independent-set claim is made.

Replay: node check.js > actual.json ; cmp actual.json control.json
