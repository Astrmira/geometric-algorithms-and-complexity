# A1 — the three-component gate phase, sharp angular footprint, and exact small-k plateau

Ordinary strict finite planar site navigation, with an actual k-site separator and component count in query-centered open or closed radius R<L as in A1-multi-gate-separator-component-capacity. Put λ=L/R. The previous exact finite-k packet A1-planar-fixed-gate-capacity-two-phase settles λ≥2/√3. Here we prove new statements on 1<λ<2/√3: a sharp single triple angular footprint, general necessary and sufficient budgets (not identical), and an exact small-k plateau immediately below the two-component threshold. No external greedy routing, graph sparsity, or wall-clock claim.

## 1. Main statements

Throughout this packet write

    λ0 = 2/√3,        θ0 = 2asin((λ−1)/2),
    g = 2asin(λ/2)−π/3,
    T = 2asin(√3λ/2)−2π/3,
    r0= λ/2−√(1−3λ²/4),   E0=2asin(r0/2).

For any true near component representatives, choose moved equal-radius nearest gates as in the preceding theorem. Every nonempty class contains at most three representatives. Every paired class with internal angular gap on the shorter arc has gap >g. Every triple class has query-centered angular footprint at least T in the sense detailed below, with strict >T for a containing arc within a gate Voronoi sector; the sharp infimum of the smallest arc containing an actual single-gate triple is T. In particular, the one-gate capacity is exactly 3. The first-order triple angular cost as λ↓1 is T~2√3(λ−1); as λ↑λ0, T→π/3 even though g remains only about 10.53 degrees.

There is an independent bound on the **number of triple classes**. Define

    β=asin(1/λ),       u=2π/3−β,
    a=λ sin u,         r=λ cos u−√(1−a²),
    E=2asin(√max(0,r²−(1−a)²)/2).

If at least two triple classes occur, their number t satisfies

    t(T+E)<2π.                                               (B)

In particular for the explicit rational interval

    5773/5000 ≤ λ < 2/√3

there can be at most three triple classes, independent of k. Hence the overall capacity is at most min(3k,2k+3,M₂(λ)). This is genuinely stronger than the product bound 3k. The exact component capacity in this whole interval is **3,6,9,11,13** for k=1,2,3,4,5 respectively. For k≤3 the same exact 3k holds throughout 1<λ<λ0.

A general constructive lower is as follows. For t≥2 with t(T+E0)<2π, one can realize t triple classes in an actual stock (t gates and 3t near components). For t≥1 and p≥1, the strict angular inequality

    t T+(t+1)E0+(2p−1)g <2π                                (C)

is sufficient for actual t triple groups and p pair groups, total 3t+2p near components with t+p gates. For a single triple no angle budget is needed. These are sharp constructions in their stated sufficient range; we do NOT equate (B) and (C) or give the exact global fixed-k law in all the lower phase.

For completeness, if the actual nearest class counts are n1,n2,n3 and there are at least two nonempty classes, another necessary budget is

    n2 g+n3 T+(n1+n2+n3)θ0<2π.                              (D)

This follows by adding internal class spans and all external circular gaps. Together (B),(D) and the prior arbitrary-gate code are independent restrictions.

## 2. The all-λ pair angular lower by a lens extremum

The following proof of pair internal angle >g does not rely on any radial push of representative points, and works even when the earlier restricted small-gap push is not available.

For two representatives x=aU,y=bV (positive radii at most one) let θ∈[0,π] be their smaller angular separation and d=|x−y|. If one moved gate serves both, it lies strictly inside the intersection of the two radius-d disks centered x and y. We show that the largest radius from the query origin in the closed intersection is at most

    sqrt(max(1, 2−cosθ+√3sinθ)).                            (1)

Indeed a maximizing point, on the boundary, is either at one of the two equilateral-triangle vertices (the circle intersections), or at the farthest-from-origin point of one of the two circles lying in the other disk. The equilateral vertex radius squared is a²+b²−ab cosθ±√3ab sinθ. This quadratic is convex in each of a and b separately; its maximum on [0,1]² is attained at a corner, proving its bound by max(1,2−cosθ+√3sinθ).

Consider the extremal circle point x+dU. Feasibility in the y-disk requires bcosθ−a≥d/2. For fixed b,θ the function

    H(a)=bcosθ−a−sqrt(a²+b²−2abcosθ)/2

is strictly decreasing (Lipschitz reverse triangle: −1 plus at most 1/2), hence its nonnegative set is an interval beginning at zero if nonempty. On that interval the candidate radius a+d is convex. At a=0 it equals b≤1. At its other endpoint either H=0 (an equilateral vertex with the preceding bound) or a=1. The latter cannot satisfy H≥0 for a genuine pair because bcosθ≤1 and d>0. If the endpoint is the coincident degenerate pair d=0, its radius is ≤1 directly. The same reasoning applies to y+dV. This proves (1). A gate strictly inside the lens at norm λ>1 has λ strictly smaller than the bound (move the gate slightly outward inside both disks). For θ≤g the expression 2−cosθ+√3sinθ is increasing and has value λ² at g, contradiction. Thus the shared-gate pair has θ>g for every 1<λ<2. This strengthens the small-angle comparison method, without establishing the aggregate mixed-gap formula below the previously proved threshold.

## 3. Triple geometry and sharp angular footprint

Normalize q=0,R=1, move gates radially to norm λ and assign nearest gates; all strict service comparisons survive. The moved gates' equal-radius Voronoi sectors order the classes circularly. The gate's rays to its near assigned representatives lie in a sector of half-angle β=asin(1/λ)<π/2 about the inward radial direction. Their pairwise angular distances at that gate exceed π/3, so four cannot fit. Three require gate-ray extreme separation >2π/3, with extreme rays on opposite sides of the inward axis. Write the positive angles of these extremes as ψ1,ψ2∈[0,β], so ψ1+ψ2>2π/3 and each ψj>u=2π/3−β.

For a ray of angle ψ∈(0,β] from a gate z=(λ,0), a point on that ray has form (λ−s cosψ,s sinψ). The interval of admissible radial parameters for the closed unit disk is

    s∈[λ cosψ−√(1−λ²sin²ψ), λ cosψ+√(1−λ²sin²ψ)].

Its angular displacement from the positive query axis increases strictly with s (derivative λ sinψ divided by the point's squared norm). Hence that displacement is at least

    F(ψ)=asin(λ sinψ)−ψ

by the first unit-circle intersection, and at most π−asin(λsinψ)−ψ by the second intersection. The same holds with opposite sign for the opposite ray. Since λ>1, F is strictly increasing and strictly convex on the interior domain: derivative λcosψ/√(1−λ²sin²ψ)−1>0 and second derivative λ(λ²−1)sinψ/(1−λ²sin²ψ)^(3/2)>0. The formulas extend continuously to the tangent endpoint. Therefore the two query angular displacements have sum strictly greater than

    2F(π/3)=T

by Jensen and their strict total gate-ray separation. Their sum is also less than π: the upper angular formula for the two extremes sums to ≤2π−2(ψ1+ψ2)<2π/3. Consequently their ordinary smaller angular separation equals their sum and is >T. This proves the required footprint even for one gate or before knowing whether the third point lies between the designated two extreme directions. With at least two moved gates, their shared nearest angular sector has length at most π; its actual three-direction span is therefore ≥ the designated two-direction span >T.

Sharpness: for the limiting configuration take rays of angles −π/3,0,+π/3 about the inward direction of gate (λ,0), all with common gate radius r0. Its two extreme leaves have query radius exactly one at angles ±T/2, its middle leaf is at query radius b0=λ−r0>0 and angle zero. The three pair distances are respectively r0,r0,√3r0. For a genuine strict interior triple, choose a slightly larger gate-ray angle ψ>π/3 but ψ<β and take a common gate radius a little above its first-entry radius and below its last-entry radius. The two extremes then lie strictly inside the query ball, as does the middle for a sufficiently small perturbation (b0<1 for λ>1). Gate-ray separations >π/3 imply all pair distances > the common gate radius, and the true gate/leaf navigation graph realizes three components. It approaches the limiting angular footprint T. This is possible for every λ<λ0, and impossible at λ0 by the strict angular separation at the gate.

## 4. Global number of triple classes

Every designated extreme ray has ψ>u as above. Its actual query radius is at least the ray-line distance from q, λ sinψ≥a=λsin u. Its gate distance is at least r_−(ψ)≥r_−(u)=r. The first-entry distance r_−(ψ)=λcosψ−√(1−λ²sin²ψ) increases in ψ∈[0,β], since λcosψ>√(1−λ²sin²ψ) and its derivative has the corresponding nonnegative sign (strict inside except at ψ=0). Both designated leaf directions belong to the corresponding nearest-gate angular block.

Take any two designated outer endpoints from distinct triple classes. Their own nearest moved-gate distances are at least r, so their actual mutual distance is >r. Both their query radii belong to [a,1]. The squared mutual distance is at most (1−a)²+c² where c is their query unit-direction chord. Therefore c²>r²−(1−a)². The shorter angle is strictly >E whenever E>0, and if E=0 it is still positive by the prior distinct-direction chord bound.

Suppose t≥2 triple classes occur. Discard all other representatives for the following circular sum; use only the two designated outer endpoints per triple class. Each class contributes a non-overlapping circular interval of length >T joining those endpoints within that nearest sector. The gaps joining the final outer endpoint of one class to the first of the next triple class cyclically are >E, even if they span other removed class directions; if one such gap is ≥π the inequality holds automatically. Contiguity of nearest gate classes ensures these intervals and gaps partition a full angle 2π. This proves (B).

For the explicit numerical threshold no floating inference is needed. The functions u,a,r,T are increasing with λ∈(1,λ0): u increases, a=λsin u increases, and the first-entry radius increases both with λ and ψ (partial λ derivative cosψ+λsin²ψ/√(1−λ²sin²ψ)>0). Thus E is nondecreasing. At λ=5773/5000 one has T>58 degrees and E>32 degrees, exactly certified by the companion rational interval script: T>58 iff √3λ/2>cos(1 degree), and E>32 iff r²−(1−a)²>2−2cos(32 degrees). It evaluates the radical expressions

    a=1/2+(√3/2)√(λ²−1),
    r=√3/2−√(λ²−1)/2−√(1−a²)

by outward rational square-root bounds, and π and cosine by rational series bounds. Hence T+E>π/2 uniformly above this threshold and t≤3. All other classes have size ≤2, proving m≤2k+3 (and of course ≤3k). Adding internal class spans >g or >T and every external gap >θ0 proves (D), with actual spans lying in respective Voronoi sectors.

## 5. Real mixed-group construction

At the limiting triple configuration of §3, the outer leaves are on the unit circle, their query angles relative to the center are ±T/2, and the middle leaf has radius b0=λ/2+√(1−3λ²/4) at the central angle. Its own gate distance r0 matches the outer leaves' gate distances. We have b0≥1/√3 over the whole phase: b0 decreases from 1 to 1/√3 (differentiate, or solve the explicit quadratic). Also 2sin(T/2)=√3 r0 because the two outer leaves have mutual distance √3r0.

Place t such triple groups around the query circle, and if required p paired groups with a common gate at their internal angular midpoint. For each pair group use two unit-radius leaves with internal gap slightly bigger than g. Its gate distance at the limiting pair gap g is 2sin(g/2)<r0 throughout the phase. Indeed both c_p=2sin(g/2)=√3λ/2−√(1−λ²/4) and r0 vanish at λ=1; c_p'≤√3/2+1/(2√2)<2 while r0'≥2 throughout. The strict inequality persists for a sufficiently small gap increase.

Reserve external gaps slightly greater than E0=2asin(r0/2) whenever touching a triple group, other external gaps slightly greater than g. Because E0>g, this is enough to make every unit outer/pair leaf of a distinct group strictly farther than its own gate distance: the smallest cross-group angular separation of the two unit leaves is greater than E0 if one is a triple outer leaf; for two pair groups it exceeds g by the internally and externally strict gaps. Every triple middle leaf is farther than r0 from any unit leaf in another group, since its smaller angular separation from that leaf exceeds its own associated angle T/2, whose actual distance is r0. Every two triple middle leaves have angular separation exceeding T when t≥2, so their mutual distance exceeds 2b0sin(T/2)=√3 b0 r0≥r0. These angle comparisons apply cyclically: either direction from one such leaf to the foreign group must pass a designated group boundary and its strictly reserved external gap before reaching the other leaf. If all arc spacings are chosen from a strict budget, these inequalities persist uniformly for a sufficiently small change of all pair gaps above g and for a common inward perturbation of the pair leaves, together with the strict triple perturbation of §3.

For only t≥2 triples the required angular allocation is t(T+E0). With p>0,t>0, place the t triples in consecutive groups, then p pairs; there are exactly t+1 external gaps touching triples, p−1 other external gaps, p internal pair gaps, and t triple internal spans. This gives (C). Distribute any extra angular budget among the external gaps; the strict cross-group inequalities follow from positive reserved gaps along either arc as above. A single triple is constructed directly in §3. The intended nearest classes really are the constructed groups. For λ<λ0, E0>T/2 follows from sin(E0)=r0√(1−r0²/4)>√3 r0/2=sin(T/2), with both angles in (0,π/2). The exterior gap adjoining any triple outer endpoint therefore exceeds its own center angle T/2; every other gate direction is farther in angular distance. A pair leaf's own center offset tends to g/2 and every exterior gap touching its group exceeds g, so likewise it is assigned to its own gate. All these are strict at the reserved gaps and survive the same small perturbations; with equal gate radius, nearest is equivalent to least angular distance also for the interior radii. The actual graph has a clique of all the gates, all gate-leaf joins, and no leaf-leaf edges; these inequalities verify strict navigation for every ordered pair and exactly 3t+2p components after removing the gates. This graph need not be planar.

Finally T<60 degrees, E0<34 degrees, g<11 degrees for the entire lower phase. They increase toward their limits at λ0, and the latter two strict bounds on the limiting values are checked by the rational script using r0→1/√3 and asin(λ0/2)=asin(1/√3). Thus t=3 pure triples always satisfy 3(T+E0)<282 degrees<360; t=1 and 2 likewise exist. For three triples and two pairs the budget is 3T+4E0+3g<180+136+33=349 degrees<360. The case of three triples and one pair is weaker. These actual stocks, combined with the universal upper m≤3k and the near-upper-phase m≤2k+3, prove the exact announced small-k values. Adding extra distant gates is harmless; this does not claim large-k sharpness.

## 6. Controls and boundary

The companion verifier uses rational stereographic approximation only to *propose* actual stocks, then exact Fraction squared comparisons to certify all ordered navigation rows. It verifies the explicit numerical threshold by rational outward square-root/cosine bounds, constructs 35 physical stocks of 3,6,9,11,13 components across seven λ values including 115469/100000 just below λ0, and independently checks 900 varied actual triples for the pair-lens and triple angular bounds by exact quadratic-surd signs. The analytic arguments, not finite empirical tests, establish the universal results. λ0 itself is excluded here and included in the earlier two-component theorem. The exact general large-k count below λ0, including possible asymmetric triple footprint interactions with pair/single blocks, remains open.
