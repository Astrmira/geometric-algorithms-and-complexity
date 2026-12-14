# C1: arbitrary one-sheet hyperboloids and the two long confocal axes

Let N rational Cartesian labels of bit budget ≤N^C lie on one arbitrary one-sheet hyperboloid in R³. For all balls the minimum strong-net sizes obey

    Σ_{k=1}^N τ_k = O_C(N L²/J^(1/64)),   L=ceil(log₂(2N)), J=log₂(2L).

The axes, gaps, frame and center are unrestricted and may depend on N. Consequently there is a missing scale on every fixed polynomial band. Together with the [ellipsoid](../c1-uniform-triaxial-ellipsoids/README.md) and [two-sheet](../c1-uniform-two-sheet-hyperboloids/README.md) results this treats all nondegenerate central quadrics with three finite nonzero signed squared axes. This note does not treat arbitrary free 3D samples.

## 1. Confocal domain

Use the cubic of [triaxial §1](../c1-uniform-triaxial-ellipsoids/README.md) with signed squared axes a<0<b<c. Repeated positive axes give a surface of revolution covered by [algebraic separation](../c1-uniform-algebraic-separation/README.md). After division by λ its signs at a,b,c are −,−,+ on generic sites; thus the two remaining roots satisfy u≤a, b≤v≤c, allowing ties by continuity. Put

    δ²=(b−a)/(c−a),   x=(v−a)/(c−a)=s²,    y=(a−u)/(c−a)=t²,
    δ≤s≤1,   0≤t<∞.

On each octant coordinate evaluation and the squared-norm identity give the unrestricted test span F<0,

    F=A+B(x−y)+C√(xy)+D√((x−δ²)(y+δ²))+E√((1−x)(1+y)).                    (1)

The middle radical uses the opposite sign of the two factors at b. Equation F_xy=(F_x+F_y)/(2(x+y)) still holds by direct differentiation; hence the independent substitutions of triaxial (3) apply. Finite axis ties can be assigned either octant sign. By [rational §4](../c1-uniform-rational-meridians/README.md) choose one representation with bounded algebraic degrees and polynomial bit heights. This suffices for the coordinate lists below, including reciprocals, dyadic scalings and fixed algebraic cutoffs. Only the coordinates, not the query coefficients, need controlled heights.

The difficulty lies near s=t=0 when δ is small. On one side s may be arbitrarily larger than t, on the other arbitrarily smaller; a single angular template need not have uniformly simple zeros. We give an explicit split.

## 2. The two positive coordinates

For δ small use

    U=s+√(s²−δ²),   V=t+√(t²+δ²),   U,V≥δ.

Then 2s=U+δ²/U, 2t=V−δ²/V, 2√(s²−δ²)=U−δ²/U and 2√(t²+δ²)=V+δ²/V. Set w=δ⁴/(UV)². The following are exact:

    4(x−y)=(U²−V²)(1−w)+4δ²,        4(x+y)=(U²+V²)(1+w),
    2(st+√((x−δ²)(y+δ²)))=UV(1−w),
    2(√((x−δ²)(y+δ²))−st)=δ²(U/V−V/U).

The final radical in (1) has a useful remainder

    Q=128 [1−(x−y)/2−√((1−x)(1+y))]
     =(U²+V²)²(1+w)² · 2 / [1−(x−y)/2+√((1−x)(1+y))].

This follows by rationalization. Write R=max(U,V), Z=min(U,V), resolving ties once, q=Z/R. Independent coefficients can absorb the signs from swapping U,V. The span on each side is therefore

    F=a+b(R²−Z²)(1−w)+c R Z(1−w)+d(R/Z−Z/R)+e Q.                           (2)

Only the corner R≤η, with a small fixed positive dyadic η, uses (2). When δ is not small one can simply omit this region. Fix a small positive dyadic ε<1/10, then a sufficiently large fixed K. The range R≤Kδ is set aside as a single scaled chart family (§5). On R>Kδ we have w≤1/K². All cutoffs are absolute; ε,η can be taken sufficiently small for §4, then K sufficiently large for §3.

## 3. Comparable positive coordinates: ε≤q≤1

Up to errors small in C¹ in q on [ε,1], the three blocks of (2) after division by their radial powers are

    a+d(1/q−q),      b(1−q²)+c q,       e(1+q²)²,

at orders 0,2,4 respectively. More precisely the first is exact, the second has factor 1−w, and the last has factor (1+w)² times the final quotient in Q, which is 1+O_ε(η²) in C¹ for the quotient alone. Indeed w=(δ/R)^4/q², and the formulas for s,t give the asserted derivative bounds. Normalize each nonzero coefficient vector to Euclidean norm one. The first two families have no simultaneous zero of the value and derivative (the two Wronskians are −1/q²−1 and 1+q²); the last has no zero. For fixed ε the normalized families are compact and have a uniform positive lower bound on |value|+|derivative|. Equivalently the last factor needs only be uniformly positive with bounded first derivative, not close in derivative to the template. Thus K and the dominance factor can be chosen uniformly: for the middle block use its multiplier 1−w bounded away from zero, and if the last block dominates use its sign. When a different block dominates the last one's derivative error is suppressed by the dominance factor.

Apply the dominance rule of [triaxial §2](../c1-uniform-triaxial-ellipsoids/README.md) on fixed short q-sectors: at each radius where one block size dominates by the fixed factor, every negative slice on a sector is initial or terminal, empty or full. All corresponding radii are treated **together**, ordered by R. At each R the slices of the same orientation are nested; strict containment changes direction boundedly often by semialgebraicity. The cost at threshold k is O(NJ/k) by [120 §4](../../../notes/120_all_balls_on_digit_samples.md). Nondominant radii belong to boundedly many dyadic R-annuli per query because the three radial orders differ.

## 4. Long aspect: δ≤Z≤εR

Divide (2) by R. In these variables it is a sum of five terms with leading values

    a/R,   b R,   e R³,   c Z,   d/Z.                                           (3)

Each term equals its leading value times 1+error, with the error and both its logarithmic derivatives R∂_R, Z∂_Z bounded by 1/1000 for sufficiently small ε,η. Indeed w≤q², the logarithmic derivatives of q² and w have magnitude ≤2q², and x,y and their logarithmic derivatives are O(R²) by the inverse substitutions (δ≤Z≤R). The denominator in Q is near 2. These bounds hold even at Z=δ by the displayed positive-coordinate formulas.

Among the first three nonzero radial sizes require a winner M=|A_j|R^j (j=−1,1,3) exceeding each other by factor 1000. If c d≠0 require also M outside the interval [√|cd|/100,100√|cd|]. The failed requirements cost only boundedly many dyadic annuli: compare pairs of distinct radial powers, or each nonconstant radial power to the constant √|cd|. If there is no radial term, set M=0 and impose no exclusions. Write P for the signed leading radial winner (zero if absent). On the remaining radii, with H=F/R and S=|c|Z+|d|/Z,

    H=P+cZ+d/Z+E₀,    R H_R=jP+E₁,    Z H_Z=cZ−d/Z+E₂,
    |E_i|≤(M+S)/100.                                                        (4)

The jP term is taken as zero when M=0. This follows from (3) including the two suppressed radial terms with degrees at most three.

**When one-sided slices suffice.** If c,d have opposite signs, or just one is nonzero, at any zero of H we have M≤(101/99) S and |cZ−d/Z|=S. Thus all zeros in the Z interval have the same strict crossing orientation. When c=d=0 the sign is fixed at each retained R by (4), or the test vanishes identically and is empty. When c,d have the same nonzero sign all zeros require P of opposite sign and

    99/101 ≤ S/M ≤ 101/99.

In particular M>100√|cd| by the exclusion and S≥2√|cd|. At a zero the smaller angular size is ≤√|cd|<M/100. Thus all zeros on each side of Z₀=√|d/c| have the strict derivative sign of the winning angular term in (4), and Z₀ is not a zero. If Z₀ is outside the allowed interval there is again at most one crossing. If c,d<0 and P>0, H is positive at Z₀ when it lies inside, so the negative slices consist of at most an initial and a terminal interval. In every case just listed use global radial-order charging as in §3: the allowed domain [δ,εR] at each R is common to every query in this family. Empty slices are used at omitted radii. The decision to retain a slice, its orientation and its endpoints have bounded semialgebraic format, irrespective of the number of dyadic annuli. In particular no query-dependent clipping at Z₀ is used for this charge.

**Interior slices.** The only remaining case has c,d>0, P<0, M>100√(cd) and Z₀ in [δ,εR]. Then H(Z₀)<0. Split at Z₀. On the upper arm use Y=Z≥Z₀ and on the lower arm Y=1/Z≥1/Z₀. Their upper limits from the allowed domain are respectively εR and 1/δ. Each arm is a true subgraph from its constant lower level up to either the allowed limit or a unique crossing. The line at the split and any included limit line may be kept; a sloped limit Y=εR may instead be handled separately by intervals in the order of the labels lying on this **fixed** line. At a crossing put κ=c on the upper arm and κ=d on the lower. Equations (4) imply

    0.9 M < κY < 1.1 M,      0.9 M < Y H_Y < 1.1 M,
    |R H_R + j M| < 0.04 M.

Thus on any crossing graph Y=f(R),

    f(R) ≍ |A_j| R^j/κ,    sign f'=sign j,    |f'(R)| ≍ |A_j| R^(j−1)/κ.

Use X=R for j>0 and X=1/R for j<0. Then f increases and df/dX≍(|A_j|/κ) X^(|j|−1). The allowed-limit graph is instead a constant or a linear graph in R; use X=R for that graph. The radial clips, winner choices and actual graph switches give boundedly many intervals and singleton slices by semialgebraicity; do not cut at all dyadic annuli. Clip each interval to its sampled hull if necessary. The singular endpoints where a graph meets the domain limit can be included by continuity or treated as slices.

For each oriented subarc starting at o>0 of horizontal length h, the height increment is comparable to (|A_j|/κ) h(o+h)^(|j|−1), by integration on the first or last half. Hence it obeys the finite positive-power menu (split at h=o), with half-length retention and small-fraction decay. The reversed inverse graph has the same properties: invert the derivative estimate using f(X)≍(|A_j|/κ)X^|j| to obtain a derivative comparable to a constant times Y^(1/|j|−1), and integrate as in [algebraic §2](../c1-uniform-algebraic-separation/README.md). After removing bottom rectangles this is precisely the monotone-piece transfer of [principal §4](../c1-principal-curvature-missing-scale/README.md). Use the fixed lists (R or 1/R,Z or 1/Z), one per orientation, with polynomial log spread. The lower level is query-dependent but constant along the piece. Horizontal suffix thresholds and the true graphs and inverses change order boundedly often by semialgebraicity.

## 5. Uniform boxes on exceptional annuli

Use the small-box and pole-choice rules of [two-sheet §2](../c1-uniform-two-sheet-hyperboloids/README.md) and [triaxial §2](../c1-uniform-triaxial-ellipsoids/README.md). We spell out why the constants and hypotheses do not depend on the scale.

For R≤Kδ in the corner, write x=δ²(1+z²), y=δ²v². Both z,v are bounded in terms of K. Then √((x−δ²)(y+δ²))=δ² z√(1+v²), √(xy)=δ² v√(1+z²), and the last radical is regular since x,y≤η². The mixed coefficients y_v/[2(x+y)], x_z/[2(x+y)] reduce to v/(1+z²+v²), z/(1+z²+v²). All extend to the compact parameter closure.

For each occupied dyadic annulus ρ/2<R≤ρ≤η with R>Kδ use

    x=ρ²(z²+λ²),    y=ρ² v²,      λ=δ/ρ.

Here 0≤z,v≤1, 0<λ<1/K and z²+λ²+v²≥1/16 since U≤2s and V≤2t+δ with t≤√(t²+δ²) and V≤2√(t²+δ²). Thus either z or v is bounded below by an absolute constant for K large. The mixed coefficients are v/(z²+λ²+v²), z/(z²+λ²+v²). The only possibly nonregular basis terms are

    ρ² v√(z²+λ²),     ρ² z√(v²+λ²).

When z is small, v is bounded below. For z≥λ use √(z²+λ²)=z+λ²/(√(z²+λ²)+z). Its pole coefficient is C ρ² v λ² of magnitude comparable to |C|ρ²λ², uniformly over the other axis. For z≤λ put z=λξ; the radical becomes λ√(1+ξ²), and all coefficients remain regular. When v is small interchange z,v and use D instead of C. On the complement use ordinary compact analytic charts. The substitutions keep bounded mixed coefficients with their required partial derivatives, since the independent axis derivatives are uniformly bounded. The sign of an extracted radical at zero is handled by the signed coordinate on the nonnegative side.

All boxes may be assigned uniformly on the original annulus before the query. When a particular annulus is charged use actual F hits from the whole assigned group, even if the failed dominance affected only one angular sector. The three axes R,Z,ρ used for assigning labels do not restrict the actual test on the box: use (1) throughout with only the assigned labels. The total number of exceptional annuli per query in §§3–4 is bounded by absolute constants.

## 6. Outside the small corner

For δ≥η/4 the following ordinary choices suffice. Use x=δ²+(1−δ²)sin²θ on 0≤θ≤π/2, so √(x−δ²) and √(1−x) are constant multiples of sin θ and cos θ. For precision take the rational half-angle parameter tan(θ/2) instead of θ; all derivatives needed in the mixed equation are uniformly bounded, even for δ→1. For δ<η/4 use z=√(x−δ²) on x≤1/2 and z=√(1−x) on x≥1/2. Only √x in the first chart may then require the split √(z²+δ²)=z+δ²/(√(z²+δ²)+z) for z≥δ, or z=δξ for z≤δ.

When y≤1 and outside the corner, x+y is bounded below in terms of η: if R>η use U≤2√x and V≤2√(y+δ²), x≥δ²; if δ≥η/4 this is automatic. Thus the mixed coefficients are uniformly bounded for t=√y and the indicated x substitutions. If δ is small and x near zero, t is bounded below and the pole coefficient of √x is C δ²t, as required. If t is near zero and δ small, x−δ² is bounded below (use δ<η/4 and x+y>η²/4). Use the same split for √(t²+δ²) with pole coefficient D δ²√(x−δ²). If δ≥η/4, both radicals are uniformly regular in the respective variables. Compact neighborhoods here and above may be covered by finitely many smaller boxes to maintain the stated lower bounds.

When y≥1 put h=1/√y. The function G=hF equals

    Ah+B(xh−1/h)+C√x +D√(x−δ²)√(1+δ²h²)+E√(1−x)√(1+h²),

and satisfies G_xh=(xh G_x+(h²/2)G_h−(h/2)G)/(1+xh²). The h pole has constant coefficient; the possible √x pole has coefficient C δ². The simultaneous pole argument of two-sheet §2 applies. All other one-axis regular parts on these boxes are analytic families with compact parameters; coefficients depending on the transverse coordinate are allowed to be unbounded.

Finally use the translated group argument of [umbilic §3](../c1-umbilic-and-regular-quadrics/README.md) for all assigned chart groups, affinely normalizing each occupied coordinate list first if necessary. Both the angular charges O(NJ/k) and the integrated charges of [127](../../../notes/127_axis_ellipse_scales.md)–[128](../../../notes/128_separated_polynomial_scales.md) use original labels only. Each full test needs boundedly many included pieces, so threshold rescaling costs a constant. This proves the claim.
