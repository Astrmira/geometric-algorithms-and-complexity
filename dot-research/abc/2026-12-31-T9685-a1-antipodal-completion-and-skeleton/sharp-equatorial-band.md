# Sharp equatorial latitude for convexification failures under equal antipodal guards

## Statement
In the same equal antipodal guard setup, let k=1/λ∈(0,1), δ=1−k², guard norms D. Define
    c_*=(k+sqrt(k²+8))/4,
    R_*=2D(c_*−k)/δ,
    z_*=R_* c_*,
    r_*=R_* sqrt(1−c_*²).
For every inverted query x that is bad for some completion target from K=conv({0}∪W) but not covered by either of the two actual original guards,
    |x·e| < δ z_*,
    |(x/||x||)·e| < sqrt(δ z_*/(2D)).
The second bound is the exact supremum over all eligible stocks and failed queries (approachable with a stock of only four original neighbors). In particular z_*/D→2/3 as k↑1, so the sharp asymptotic band half-width in radial latitude is √(δ/3)(1+o(1)). This refines the earlier O(√δ) band; it is not by itself the desired higher-dimensional cover-count upper bound.

## Exact Cartesian-oval extremal cross-section
Let A_+={w:||w−De||+k||w||≤D}; A_- is its reflection. The original target stock is in A_+∪A_- (connected small ball in disjoint open guard balls), so completion K⊂conv(A_+∪A_-). For nonzero w∈A_+, with R=||w||, c=(w·e)/R, the squared containment inequality with its nonnegative right-hand side gives
    c≥k+δ R/(2D),    hence k<c≤1,   R≤2D(c−k)/δ .
Conversely this bound gives containment: the proposed R also satisfies kR<D, so squaring the distance inequality is equivalent; indeed R≤2D/(1+k), kR<D. Thus maximal horizontal radius at c is 2D(c−k)sqrt(1−c²)/δ. The unique maximum occurs at c_*, since the positive derivative before the maximum is proportional to 1−2c²+kc, a strictly decreasing expression for c≥k whose signs at k and 1 are + and − respectively. Hence r_* is the largest horizontal radius, at height z_*; by rotational invariance all horizontal points of norm ≤r_* at height z_* belong to A_+ (section is a centered disk by convexity, and the rim attains r_*). The reflected section is at −z_*.

The convex hull of the two ovals adds no points outside their middle axial zone: if a point w∈conv(A_+∪A_-) has height z≥z_*, then w∈A_+. To see it, write w=ta+(1−t)b, a∈A_+, b∈A_-, so a_e≥z≥z_*, b_e≤0 (cases t=1 or equality trivial). Let f_+(z) be horizontal radius of the A_+ section at height z; it is concave in z by convexity/rotational symmetry, maximum r_* at z_*. Set t'=(z−z_*)/(a_e−z_*)≤t. Then
    ||w_horizontal|| ≤ t f_+(a_e)+(1−t)r_*
                       ≤ t' f_+(a_e)+(1−t')r_* ≤ f_+(z),
using f_+(a_e)≤r_* and concavity. Thus w∈A_+. The degenerate a_e=z_* case forces z=z_* and is already in the disk. Analogous for z≤−z_*. All points in the convex hull have horizontal norm ≤r_*; the middle cylinder of that radius between ±z_* is indeed in the hull by the two attaining sections.

## Risk-height and direction bound
For actual query x outside the two guard large open balls and a target w, define f_x(w)=δ||w||²−2x·w+||x||²; bad iff f_x(w)<0. Every point of A_± satisfies f_x≥0 since its small ball is guard-contained. Suppose x_e≥δ z_*. Any potential completion target with w_e≥z_* already lies in A_+. For one with w_e<z_*, raise its height to z_* keeping its horizontal component (which has norm≤r_*). The raised point belongs to A_+, and the function of height in f_x has derivative 2δ w_e−2x_e≤0 throughout heights ≤z_*. Thus the original value is at least the raised value ≥0, contradiction. Reflect to get |x_e|<δ z_*. Outside both guard balls means ||x||²≥2D|x_e|. For |x_e|>0 therefore |x_e|/||x||≤sqrt(|x_e|/(2D))<sqrt(δ z_*/(2D)); zero case trivial.

The small-δ limit follows directly from c_* or its equation 2c_*²−kc_*=1: as k↑1, c_*→1, (c_*−k)/δ→1/3 (e.g. differentiate c_* at k=1 obtaining c_*'=1/3), hence z_*/D→2/3.

## Sharp supremum via four actual original sites
Work in a plane containing e. In addition to the two guards ±De retain w_±=(r_*,±z_*) whose small balls are exactly contained and tangent in their corresponding guard balls. This is a valid finite original stock covered by two guards. Let b_*=δ z_*. For b>0 close below b_*, choose query on the positive guard boundary
    x_b=(sqrt(2Db−b²), b).
It is not inside either open guard ball. The completion target v_b=(r_*,b/δ) lies on the segment w_-w_+ (strictly between for b<b_*). The exact bad expression is
    F(b)=f_{x_b}(v_b)=δ r_*²−2r_* sqrt(2Db−b²)+2Db−b²/δ .
We show F(b)<0 for b sufficiently close below b_*.

Write c=c_*, R=R_*, z=z_*, r=r_*, and s=D−k R>0, the distance between w_+ and g_+ by tangency. From 2c²−kc=1 we have k=2c−1/c and 1+k²−2kc=(c−k)/c, hence
    s/D=(c−k)/(cδ),
    D−δ z=D k c,
    D−z=s k c .
The unique tangent point of the small ball of w_+ and big guard is
    g_+ + (D/s)(w_+−g_+) = (D r/s, δ z).
The second coordinate follows by substitution of s/D=(c−k)/(cδ). It is precisely x_{b_*}, so F(b_*)=0 and sqrt(2Db_*−b_*²)=D r/s.
Differentiate:
    F'(b)=−2r(D−b)/sqrt(2Db−b²)+2D−2b/δ .
At b_* the identities D−z=s k c and D−δ z=D k c give F'(b_*)=0.
    F''(b_*)=2 r D²/(D r/s)^3−2/δ
             =(2/δ)[ δ s³/(r² D)−1 ].
Using 1−c²=c(c−k), r²/D²=4c(c−k)^3/δ² and s/D=(c−k)/(cδ), obtains
    δ s³/(r² D)=1/(4c⁴)<1
since c>1/√2 for k>0. Therefore F''(b_*)<0, and by a strict local Taylor inequality F(b)<0 just below b_*. For this actual bad completion query still outside guards,
    |(x_b/||x_b||)·e| = sqrt(b/(2D))
tends to sqrt(δ z_*/(2D)) from below. This proves the upper bound's sharp supremum, not a claimed attained equality (all bad disks are open).

The sharp example uses actual real algebraic inverted neighbors; for rational near-boundary variants, all strict below-tangent failures persist under sufficiently small rational perturbations with guard containment made strict. No limiting nonphysical query is asserted as actual at b=b_*.
