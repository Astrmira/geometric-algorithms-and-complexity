# Fixed period complexity of rotating ellipse covers: sharp two-coset thin limit, quadratic correction

Let a≥b>0, κ=a/b. A periodic planar stock is a union of at most N distinct cosets of some full-rank period lattice, not necessarily a minimal period lattice. Let ρ_N(a,b) denote the infimum physical point density of such stocks hitting every translated and rotated closed ellipse of semiaxes a,b. The same infimum statements below apply to open ellipses. Then uniformly in every N≥1, κ≥1,

    ρ_N(a,b) = Θ(1/[b² min(N,κ)]),

with absolute constants. In particular any actual full-rotation stock of normalized density C=abρ with N cosets requires

    N ≥ √3 κ/(8C).                                      (1)

More sharply, for at most two cosets,

    (1+1/(21κ²))²/6 ≤ b²ρ_2(a,b) ≤ (1+146/κ²)/6.       (2)

Thus the exact thin limit is **lim_(κ→∞) b²ρ_2=1/6**, with strictly positive sharp-order correction Θ(κ⁻²). This improves the single-Bravais thin-limit constant √3/8 for that strictly larger stock class. The limiting all-strip optimum, up to similarities preserving the unit halfwidth and Euclidean isometries, is the actual two-coset stock

    Λ={(3m,4n):m,n∈Z},     P=Λ ∪ [(1,2)+Λ],           (3)

in units b=1. Its density is 1/6 and it hits every closed infinite strip of halfwidth one. The same pattern at this uncontracted density does **not** hit all finite ellipses of any finite aspect; the upper in (2) is attained as a closed-coverage sufficient bound after the displayed scaling, or approached by slight extra contraction for open coverage. No claim is made about the sharp coefficient of κ⁻², or the unrestricted N→∞ optimum, or interchanging the local all-shear limit with full rotations.

## 1. Actual strip rows and the general lower

Normalize b=1. Write D for the period-lattice covolume and n≤N for the number of distinct cosets. For any primitive lattice vector v, the lattice rows parallel to v project to a regularly spaced one-dimensional lattice of spacing H=D/|v|: extend v to an integer basis (v,w), so det(v,w)=±D. All stock cosets give at most n row phases modulo H, and their largest phase gap Δ is at least H/n. If Δ>2, the infinite strip of halfwidth one centered midway in this gap is empty. An actual ellipse oriented with its major axis along v and centered there is consequently empty, whether its major radius is finite or not. Thus D/(n|v|)≤2. Every point stock considered here must obey this for each primitive v.

Choose a shortest vector e of the period lattice, which is primitive. A Euclidean Gauss-reduced basis e,f satisfies |e|≤|f| and 0≤e·f≤|e|²/2 (replace f by nearest integer e reduction until no improvement, swap as needed, and change sign). Hence their angle lies in [60°,90°], so D≥√3 |e|²/2. The row condition gives |e|≥D/(2n). Combining yields D≤8n²/√3, and density n/D≥√3/(8n)≥√3/(8N). In terms C=κρ and n≤N it also gives (1). With units restored density is at least √3/(8Nb²). In addition an ordinary single-orientation covering area count gives density≥1/(πab) (a fundamental period cell is covered by all coset ellipses and the averaged coverage area is πab ρ). These two bounds prove the required lower order. They make no assumption of horizontal-column commensurability.

## 2. Two coset row phases force three simultaneous constraints

First treat exactly two distinct cosets Λ and p+Λ, translated so the first has phase zero. For any primitive v, let t_v=det(v,p)/D mod1 and

    d_v=dist(t_v,Z)∈[0,1/2],    g_v=1−d_v∈[1/2,1].

The actual largest row-phase gap equals Δ_v=Dg_v/|v|, including coincident residues (then g_v=1). Thus the row condition is Dg_v≤2|v|.

Take the Gauss basis e,f of §1, and its third primitive side f−e. They form a nonobtuse triangle with side lengths X=|e|≤Y=|f|≤Z=|f−e| (the last inequality follows from 2e·f≤|e|²). Nonobtu­se at the third vertex follows from Z²≤X²+Y². Its area is D/2. The three phase distances are the circular distances between the three circular positions 0,t_e,t_f, because t_(f−e)=t_f−t_e mod1. The sum of three circular shortest-arc distances on a unit circle is at most 1: order the three positions and consider their three cyclic forward gaps, each circular distance is no larger than the corresponding forward gap. Hence g_e+g_f+g_(f−e)≥2. The three row inequalities imply

    P=(X+Y+Z)/D ≥1,   x=X/D≥1/4.                    (4)

We next optimize this necessary **geometric triangle** inequality, without making any independent-phase assumption.

## 3. Sharp nonobtuse triangle inequality

Any nonobtuse triangle with sorted side lengths x≤y≤z, perimeter P≥1, x≥1/4, has area A≥1/24. Equality occurs only at sides (1/4,1/3,5/12), right-angled. To prove it, z²≤x²+y² gives z−y≤x²/(P−x). Heron's formula then implies

    A² = P(P−2x)[x²−(z−y)²]/16
       ≥ x² P²(P−2x)²/[16(P−x)²].

Write r=x/P∈(0,1/3]. Thus A≥P² r(1−2r)/[4(1−r)]. If r≥1/4, P≥1 and

    6r(1−2r)−(1−r)= (1−3r)(4r−1) ≥0

prove A≥1/24. Equality in this branch requires P=1, r=1/4 or 1/3, and a right triangle; r=1/3 means an equilateral triangle and cannot be right. If r<1/4, P≥1/(4r) and

    A≥(1−2r)/[64r(1−r)]>1/24,

as 3−14r+8r²=(1−4r)(3−2r)>0. The equality side lengths follow from x=1/4, y+z=3/4 and z²−y²=x². Apply this to the triangle of §2 divided by D: its area is 1/(2D), so D≤12 and physical density of two distinct cosets is at least 1/6. The single-coset lower √3/8 from §1 is strictly larger.

## 4. Actual all-strip equality and its unique shape

Equality D=12 forces the period basis e,f perpendicular with lengths 3,4 and third side length 5. The three row sum and individual inequalities must all be equalities. In the basis e=(3,0),f=(0,4), this forces phase g_e=1/2, g_f=2/3 and g_(f−e)=5/6. Consequently p_y mod4=2 and p_x mod3 is 1 or 2. A reflection exchanges the latter two; (3) is the equality pattern. This identifies the actual stock, not only the side lengths of a relaxed triangle. The conclusion permits representing the stock by any supplied period lattice, because the proof applied to any such two-coset presentation; the displayed stock itself has no additional phase-swapping lattice period since 2p=(2,4)∉Λ.

For v=e,f,e±f the largest actual row gaps equal exactly 2: their phase gaps g are 1/2,2/3,5/6,5/6 respectively. Every other primitive (3m,4n) has length>6 (axis multiples are not primitive; if both coefficients are nonzero but not both ±1, its length squared is at least 52). Its entire row period D/|v| is <2, so all gaps are <2. This proves the all-strip row condition for **every** primitive rational lattice direction. Any direction not parallel to a period vector has dense normal projection of the lattice, since the two projected basis lengths have irrational ratio; the elementary irrational subgroup density follows by pigeonhole approximations to a nonzero length approaching zero. Thus every infinite strip in every direction hits the actual stock (closed). The next section in fact gives a uniform distance bound and avoids reliance on an irrational-direction limiting witness.

At the physical center (2,1) with major axis horizontal, only the rows y=0,2 can meet a halfwidth-one body. Their nearest axial displacements have absolute value ≥1. The minimum actual finite ellipse power is precisely 1+1/κ², attained at (3,0) and (1,2), while all other rows have transverse distance ≥3. Hence the exact all-strip equality stock fails every finite κ even in the closed model.

## 5. Uniform bounded witnesses turn strip covers into actual ellipse covers

A useful general fact: for a periodic stock of covolume D in units b=1, assume every primitive lattice direction has actual maximum row-phase gap ≤2. Then for **every** real unit direction u and center c there is an actual stock point p with

    |det(u,p−c)|≤1,    |p−c|²≤D²+2.                  (5)

Indeed the closed rectangle {v: |u·v|≤D, |det(u,v)|≤1} has area 4D, so it contains a nonzero lattice vector. For completeness, enlarge by 1+ε; the half rectangle has area>D. Two distinct points of this half rectangle have the same period residue, by partition into a fundamental cell and positive overlap, so their difference is a nonzero lattice vector in the enlarged rectangle. Let ε↓0 and use finiteness in a bounded region. Dividing its integer basis coefficients by their gcd yields a primitive v still in the rectangle.

By the actual row gap condition for v choose a stock row whose signed v-normal displacement from c is z with |z|≤1. The selected row contains a full arithmetic progression of period v. Varying its integer progression point allows its signed v-axis displacement s to be chosen from either [0,|v|] or [−|v|,0]. Write θ for the angle from u to v, with either orientation. In the expression for the u-normal displacement of this point, the two terms have magnitudes |z cosθ| and |s sinθ|; select the sign of s so they oppose (if a term is zero use either choice). The first magnitude is ≤1, the second is ≤|det(u,v)|≤1. Therefore the absolute difference is ≤1. The orthogonal norm square equals s²+z²≤|v|²+1≤D²+2, proving (5). This is a genuine stock point in the chosen actual row, not an arbitrary continuous point of it.

For (3) D=12, so D²+2=146. Ellipse power in the prescribed direction and units (κ,1) of this point relative to c is at most 1+146/κ². Contract the entire periodic point stock about the origin by λ=(1+146/κ²)^(-1/2). For every physical center c apply the preceding bound to c/λ, then multiply its displacement by λ; every actual closed ellipse of semiaxes κ,1 is hit. Its density is 1/(6λ²), yielding the upper in (2). A slightly smaller λ gives a strict open witness for every c,u, approaching the same density. This proof is uniform over all orientations, including directions with very poor rational approximation; no angle mesh or unproved asymptotic compactness is needed.

## 6. Matching quadratic gap for finite aspect

Let an actual two-coset cover of finite aspect κ≥1 have D≥10 (otherwise density 2/D>1/5 exceeds the desired lower). Its shortest primitive e obeys |e|≥D/4 and D≥√3|e|²/2, so the true row period H=D/|e|≥sqrt(√3D/2)>2. The two coset residues in this direction must be distinct, else the gap H>2 is empty. Write Δ for their maximum consecutive row gap. At a center whose v-normal displacement is midway between these adjacent rows, the two boundary rows are at distance Δ/2. Every other row lies at distance at least H−Δ/2≥H/2>1. The two boundary rows each contain exactly one progression modulo e; their two axial phases on a circle of length |e| have a gap of at least |e|/2. Choose the axial center at its midpoint. Then every actual point of either row has axial displacement at least |e|/4. All other rows already fail transversely. Consequently actual ellipse covering oriented along e requires

    (Δ/2)² + |e|²/(16κ²) ≤1.

Using Δ=Dg_e/|e| and sqrt(1−s)≤1−s/2 on [0,1], this strengthens the shortest-side and perimeter inequalities of (4). With x=|e|/D and P=(|e|+|f|+|f−e|)/D, we have

    1/2 ≤ g_e ≤ 2x(1−|e|²/(32κ²)),
    2 ≤ sum g ≤ 2P−2x|e|²/(32κ²).

Since |e|≥D/4 and x≥1/4, these imply x≥1/4+τ and P≥1+τ for τ=D²/(2048κ²): for x use 1/(1−s)≥1+s with s=|e|²/(32κ²), and for P rearrange. The nonobtuse triangle of §2 divided by D(1+τ) still obeys the assumptions of §3, since (1/4+τ)/(1+τ)≥1/4. Its area is 1/[2D(1+τ)²], so D≤12/(1+τ)². For D≥10, τ≥100/(2048κ²)≥1/(21κ²). Hence 2/D≥(1+1/(21κ²))²/6. If D≤10, 2/D≥1/5 > (22/21)²/6; and the single-coset lower √3/8 is also strictly larger than that expression. This proves the lower in (2) for all κ≥1 and both closed/open cover. The quadratic error order is a theorem, not just strict nonattainment at each κ.

## 7. General N: explicit physical matching-order upper

For arbitrary positive integer k, tile the plane by actual squares of side 2k. Put points at spacing 2 along every horizontal/vertical tiling edge, endpoints included. The stock is periodic with k horizontal classes and k vertical classes, the common vertex counted once: exactly 2k−1 distinct cosets of period lattice (2k Z)², density (2k−1)/(4k²). For any center c in a square and any major-axis line through it, the nearer actual boundary exit q satisfies |q−c|≤√2 k (choose the coordinate axis of larger direction component and the nearer opposite support), including boundary-center cases. On the actual exit edge choose a nearest sampled point p, so |p−q|≤1. Its transverse displacement from the given axis is ≤1 and total distance ≤√2 k+1≤2k+1. Thus by contraction λ=(1+(2k+1)²/κ²)^(-1/2) exactly as in §5, the actual square-boundary stock hits all ellipses with density at most

    (2k−1)/(4k²) [1+(2k+1)²/κ²].

Choose k=min(floor((N+1)/2),floor(κ))≥min(N,κ)/2, with 2k−1≤N. This is ≤10/min(N,κ), establishing the upper matching-order law in physical units b⁻². Fixed N need not grow for a strip-width-scaled density, but universal normalized density O(1) requires N=Ω(κ) by (1), and this construction is sufficient with O(κ) cosets. The coefficient 1/6 for N=2 is sharper than this coarse general upper.

## 8. Independent controls

`replay.py` is exact rational arithmetic only. It checks exhaustive genuine rational nonobtuse side banks and the underlying inequality, actual row projections for the two-coset rectangle across primitive integer directions, genuine lower-bound gap midpoint in actual finite ellipses and exact finite stock enumeration, bounded Minkowski witness choices and the signed row-point mechanism on actual rational-direction/center banks, and actual square edge sample witnesses for varying k and aspect. It never uses a floating drawing, independent surrogate phases, or a discretization as the universal theorem.
