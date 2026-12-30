# Three-point exact finite disk strip radius and finite-aspect correction; a four-point strict witness

Let R_n^strip be the supremal R for which at most n arbitrary plane points pierce every translate of a width-two infinite strip with center in a disk of radius R, in all real orientations, units b=1. Let R_n(κ) be the analogous supremal radius for actual finite ellipses of semiaxes κ,1 (κ≥1). Then

    R_1^strip=R_2^strip=R_1(κ)=R_2(κ)=1,
    R_3^strip=5/3,
    (5/3)/sqrt(1+9/κ²) ≤ R_3(κ) ≤ 5/3−1/(60κ²).    (1)

In particular R_3(κ) tends to 5/3 with a sharp-order deficit Θ(κ⁻²). The closed strip three-point equality stock is uniquely a centered equilateral triangle of circumradius 4/3 (up to isometry); the open strip supremum is not attained, but every smaller radius is feasible. For the finite-radius ellipse bounds both conventions use supremum and hold. There is also a strict **four-point real witness** covering disk radius 213/100=2.13 for all open infinite strips and for every finite ellipse with κ≥140. We do not claim a sharp four-point optimum. These are finite weak center-domain statements distinct from the period-coset density results. Restore units by multiplying radii by b.

## 1. One, two and three points: exact strip radius

A single point at the disk center pierces every closed finite ellipse centered within radius one; for open shapes it covers every radius<1. For any two points, a unit normal perpendicular to their difference projects both to one value, yielding just one interval of length two. It cannot cover a projected disk interval of length>2, and the open interval cannot cover a closed interval of length exactly two. This proves the first line.

Suppose three points pierce all strips for R>1. They must be noncollinear, else the normal perpendicular to their line again projects to one value. Their hull is a genuine nondegenerate triangle. Denote its altitudes h_1,h_2,h_3. For the normal of each edge, its two endpoints project to the same value and the third vertex is at projected difference exactly the altitude h_i. The two radius-one intervals must cover [-R,R] of length>2. Both must contribute and the covering interval must connect across their projections, forcing h_i≤2 in the closed case (strict in the open case). This condition follows from actual projections regardless of whether the sites are inside the target disk.

For every direction, in order to cover both ends of the target projection interval the support function of the triangle, relative to the disk center at zero, must be at least R−1. Hence the triangle contains the centered disk radius R−1 by the usual support separation argument. Its inradius r_T therefore satisfies r_T≥R−1. The area/semiperimeter identity gives

    1/r_T=1/h_1+1/h_2+1/h_3≥3/2,

so r_T≤2/3 and R≤5/3. Equality forces all altitudes exactly two, hence equilateral side lengths and unique centered incircle. The triangle vertices then have circumradius 4/3. In this stock the support distance in every direction is at least the inradius 2/3. Every consecutive projection gap is at most two: partition the three labels across such a gap, a singleton versus the opposite edge; the directional gap is no larger than the actual vertex-to-segment distance, which is the altitude two for the equilateral triangle. Thus the projection intervals cover the entire [-5/3,5/3] for every direction. This proves closed equality and uniqueness. The open equality fails because an edge-normal direction has two actual intervals separated by exactly two (touching but not overlapping), and a target interval of length>2 cannot avoid the missing contact point. Contract both disk and stock by any factor less than one to obtain all smaller radii with strict projection margin.

Every finite-ellipse cover is a strip cover, so these necessary conditions also hold for it. The next two sections sharpen the actual three-point finite-aspect approach to equality.

## 2. Finite actual lower construction for R_3(κ)

Use the exact equilateral equality strip stock and disk R=5/3. Every actual center c in that disk and minor-axis direction admits a point p with transverse displacement ≤1. Also |p−c|≤4/3+5/3=3. Thus its actual ellipse power (axes κ,1) is at most 1+9/κ². Contract disk and point stock together by factor λ=(1+9/κ²)^(-1/2). The exact finite ellipse power at any scaled center is then ≤1, so radius λ·5/3 is feasible in the closed convention. Contract slightly more for strict open cover, approaching the same supremum. This proves the lower in (1).

## 3. Matching quadratic upper for arbitrary three-point stocks

For κ≥1, consider any feasible closed finite ellipse radius R with three points. If R≤33/20 then 5/3−R≥1/60≥1/(60κ²). Otherwise write r=R−1>13/20. As in §1 the actual triangle contains the centered disk radius r and has h_i≤2. Inradius r_T≥r≥13/20 and r_T≤2/3. Therefore, for each i,

    1/h_i ≤ 1/r_T −1 ≤20/13−1=7/13,
    h_i≥13/7.

(The other two reciprocal heights are each at least 1/2.) All side length ratios are thus ≤14/13 because side lengths are inversely proportional to heights. Consequently the triangle is acute: its largest squared side is at most (14/13)² times its smallest squared side, strictly smaller than the sum of the other two squared sides.

Let the positive distances from the origin to the three actual supporting edges be d_i. Their side-length-weighted mean is r_T: add the areas of the three triangles with apex at the origin to get ∑l_i d_i=2 area, and divide by perimeter. Hence choose an edge with d≤r_T≤2/3. In local coordinates with that edge from left to right, the origin is at inward normal distance d. At either endpoint, the acute interior angle θ and foot-to-endpoint signed tangent displacement t obey that the true distance of the origin to the neighboring supporting line is t sinθ−d cosθ≥r≥13/20, with the tangent coordinate directed inward along the chosen edge. Since cosθ≥0 and sinθ≤1, this implies t≥r. Applying at both endpoints proves that the perpendicular foot lies inside the edge and its absolute axial distance to **each** endpoint is at least 13/20. In particular the two actual edge endpoints cannot be mistaken for arbitrary continuum points of that edge.

Now take the real ellipse whose center is R times the edge outward unit normal, a legitimate boundary point of the target disk, and whose major axis is parallel to the chosen edge. The opposite vertex has transverse displacement R−d+h_i≥R−2/3+13/7>1, so cannot hit. Each edge endpoint has transverse displacement R−d≥R−2/3 and axial displacement at least 13/20. A closed hit therefore requires

    (R−2/3)² + (13/20)²/κ² ≤1.

Thus R≤2/3+sqrt(1−169/(400κ²))≤5/3−169/(800κ²), using sqrt(1−s)≤1−s/2. Combining with the R≤33/20 branch yields the stated global upper R≤5/3−1/(60κ²). Stocks of at most two points satisfy it immediately from §1. It applies a fortiori to open ellipses. This is a sharp-order finite-aspect loss, not a claim of an exact finite-aspect optimizer.

## 4. Genuine four-point rational kite covering disk radius 2.13

Fix

    A=(1999/1000,0), B=(0,93/50),
    C=(−93/100,0),  D=(0,−93/50),
    center c0=(337/1000,0),  R=213/100.

All four actual points are inside the closed disk of radius R about c0. Set a=1999/1000,h=93/50,c=93/100 and q=a/2=1999/2000<1. The two distinct inward edge-support distances of this symmetric kite from c0 are h(a−c0_x)/sqrt(a²+h²) and h(c+c0_x)/sqrt(c²+h²). Each is >R−q=2261/2000; this is checked by rational squaring. Thus its convex hull contains the centered disk of radius R−q, and the target disk endpoint error in every projection is at most q.

For any consecutive projection gap, partition the four labels across it. The actual gap is no larger than the distance between the two convex hulls, because every difference vector between their convex combinations has at least that normal component. All possible partitions of this kite have hull distance ≤a:

* For each singleton, use its distance to the diagonal segment joining the two other symmetric labels. The respective lengths are a,c,h,h, each≤a.
* The opposite-diagonal partition AC vs BD intersects (both contain the origin), distance zero.
* The adjacent-side partition AB vs CD has distance at most the distance from C to AB. The perpendicular foot of C on segment AB is interior because its edge parameter a(a+c)/(a²+h²) is in (0,1). Its squared distance is h²(a+c)²/(a²+h²) < a² by direct rational comparison. The remaining adjacent-side partition is its reflection.

Since all four points lie in the actual target disk, every internal projection midpoint is in the target projection interval; endpoint error and half of every consecutive gap therefore bound the maximum nearest projected point distance by q<1. Thus this is a genuine strict open strip-cover inventory for continuous center disk radius 2.13. Its actual maximum point-center distance is ≤2R=213/50. For every finite aspect κ≥140, the corresponding chosen point has literal ellipse power ≤

    q²+(2R/κ)² ≤ (1999/2000)²+(213/7000)² <1.

Hence the same four actual points cover every finite translated-and-rotated open ellipse of minor radius one, major radius κ≥140, centered in this disk. In particular adding a fourth point makes a radius strictly larger than two possible, contrasting with the one/two-point thresholds and the exact three-point result. We do not claim that 2.13 is the sharp radius for four points.

## 5. Independent controls

The exact replay uses arithmetic in Q(√3) for the true equilateral stock, rational centers and unit angles, and exact physical finite ellipse powers after inverse-scaling the axes. It verifies the real finite misses of the uncontracted strip equality. Separate actual near-equilateral triangle banks verify altitude/inradius-derived side ratio, acute law, outward-normal endpoint/counterpoint geometry and finite-aspect failure inequalities. The four-point kite supporting-distance and partition hull inequalities are rational squared controls; actual finite ellipse powers are independently checked on direction/center banks. No visual or finite-angle approximation is used for the theorem.
