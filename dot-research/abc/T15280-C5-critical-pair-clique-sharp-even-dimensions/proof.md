# Sharp clique number d+1 in every even dimension: one three-label lifted U strand and orthogonal pairs

## Main theorem
For every d=2k≥4 there exists a single compact connected C∞ embedded closed curve X⊂R^d of reach exactly one, carrying d+1=2k+1 distinct labeled points such that every pair is the exact trace of a closed ordinary Euclidean ball of radius at most one.

Together with the all-dimensional affine-independence upper bound, the odd-dimensional construction, and the round-circle d=2 case in T15265, this determines the clique number extremum **exactly d+1 in every d≥2**. All bounds concern physical closed critical pair traces on one real thick curve; no unrestricted H(16,3), general graph coloring, independence density or higher trace claim follows.

The new issue in even ambient dimension is to realize a three-label local U group whose two outer labels are an antipodal critical pair, whose two local edges are short, and whose entire continuum is compatible with all cross-group ordinary contacts. A planar U curve with a constant center shift would not suffice. The following paraboloid lift gives exact cross-group separation, and strict mixed tangent estimates control the reach.

## 1. Weighted orthogonal group geometry

We work in an orthogonal direct sum of a center space of dimension k−1 and k axis spaces W_i, where W_0 has dimension two and W_1,...,W_{k−1} each have dimension one. Total dimension is (k−1)+2+(k−1)=2k. Take a_0=r=√(1+β²), where β>0 is sufficiently small depending on k, and a_i=1/4 for i≥1. Put s_i²=2−a_i²>0. In R^k with its orthonormal basis e_i define
    λ=(Σ_i s_i^(−2))^(−1),    o=λ Σ_i e_i/s_i,
    c_i=s_i e_i−o.
These c_i lie in the (k−1)-dimensional hyperplane o^⊥, and satisfy
    R_i²=||c_i||²=s_i²−λ>0, c_i·c_j=−λ (i≠j),
    ||c_i−c_j||²=s_i²+s_j²=4−a_i²−a_j²,
    c_i·(c_i−c_j)=s_i².
Here k≥2 is important for all R_i>0. Use this hyperplane as the center space and write n_i=c_i/R_i.

For a curve strand of group i in W_i⊕R c_i, use locations
    L_i=u_i+ f_i c_i,  u_i∈W_i,
and define its radial slack
    Q_i=||u_i||²−a_i²+2s_i²(f_i−1).
For any two distinct groups the following is an exact identity:
    ||L_i−L_j||²
       =4+Q_i+Q_j+||(f_i−1)c_i−(f_j−1)c_j||².           (1)
It follows by expansion using the orthogonal axis spaces and the displayed weighted-simplex inner products. Thus if each separate strand has Q_i≥0 everywhere, ALL points on different strands are separated by at least two. For any labels satisfying ||u_i||=a_i, f_i=1, their mutual cross distances are exactly two. Since a distance-two cross chord is a minimum of cross distance on smooth curves through those labels, it is normal to both tangent lines.

For i≥1 use the one-dimensional smooth rounded V strand of T15265 §2b, replacing its radius R by this R_i and s² by s_i²=31/16. The proof there only used R_i²≤s_i² and R_i>0. All the uniform constants remain valid: m_i=R_i a_i/s_i², m_i²≤1/31, rounding radius6/5, smoothing kernel support η=1/10000, y-coordinate radial slack Q_i≥0, and |R_i f_i''|<1. Thus each of these k−1 real smooth pair strands has two exact labels u_i=±a_i along its own axis with f_i=1, has a strict uniform curvature bound <1, satisfies the global quadratic normal inequality, and has two eventual straight outgoing rays in distinct directions. We concentrate now on the three-label group i=0.

## 2. The triple label group and the lifted U geometry

Suppress index0 and write s²=1−β², R=√(s²−λ), K=R/s², n=c/R. For every fixed k, at β=0 we have K=√(1−λ_0)<1, because λ_0=(1+(k−1)16/31)^(−1)>0. By continuity there is a fixed slack depending on k so that K<1 for all sufficiently small β>0. In the two-dimensional axis space W_0 use Cartesian coordinates (x,y). Let the scalar coordinate in direction n be g=R f. On the principal U strand set exactly
    g(x,y)=R−(K/2)(x²+y²−r²).                           (2)
This makes Q_0=0 identically, not merely approximately. Later on a remote arm extension we will increase g relative to (2), so Q_0≥0 still holds.

The three desired labels have projected coordinates
    A=(-1,β),   B=(0,−r),   C=(1,β),
all on the circle x²+y²=r², hence g=R at all three. Their outer chord AC has length two, and its midpoint unit ball strictly excludes B because β+r>1. The other two pair distances both equal √(1+(β+r)²)<2 for sufficiently small β. Their own midpoint balls strictly exclude the third label, as will be checked for all groups at the end.

Define the U's connector radius a_* = 1+β³ and its connector interface height
    y_0=a_*−r.
For sufficiently small positive β, y_0<0 and y_0=O(β²), while a_*−1=β³. Fix a smooth monotone cutoff function equal to zero in a neighborhood of zero and one in a neighborhood of one, with finite first and second derivative bounds. On y≥y_0 take a smooth function x(y) that equals a_* near y_0, decreases to one by y=β/2, and stays one from there until a remote height Y=5. This is achieved by that cutoff scaled to the interval [y_0,β/2]. For this part of the arm, uniformly as β→0 with k and the cutoff fixed,
    1≤x(y)≤a_*,   |x'|=O(β²),   |x''|=O(β).
Indeed the amplitude is β³ and the transition interval length is Θ(β). Recall that the notations O here mean explicit fixed finite bounds for the chosen cutoff and k, so making β sufficiently small meets every strict inequality below.

The left and right arms, before any remote extension or local joint smoothing, are the lifted graphs
    P_±(y)=(±x(y),y,g(±x(y),y))    (y≥y_0).
The bottom connector has projected lower semicircle
    (x,y)=(a_* cosθ,y_0−a_* sinθ),   0≤θ≤π.
Under the lift (2) this is the ellipse
    E(θ)=(a_* cosθ, y_0−a_* sinθ, g_*+h a_* sinθ),
    g_*=R−(K/2)(a_*²+y_0²−r²),   h=K y_0.             (3)
It joins right to left arms. At bottom θ=π/2 its axis coordinates are (0,y_0−a_*)=(0,−r), retaining B exactly. The arm labels at y=β have x=±1 and retain A,C exactly. Both joins are C¹ because x(y)=a_* near the interface and g'(y_0)=−K y_0=−h, which is the exact line slope of the ellipse tangent there. The initial curve is smooth except for possible second derivative jumps at these two joins; it is proper and embedded because its planar projection is a simple U.

## 3. Strict curvature and absence of short double-critical chords for the initial lifted U

A double-critical chord means that its nonzero joining vector is perpendicular to the tangent at BOTH endpoints.

### 3a. Arm and ellipse controls
For an arm in its y parameter, the second derivative vector has norm
    √(x''²+K²(1+x'^2+x x'')²)<1
for β sufficiently small, using the fixed K<1 slack at β=0 and the preceding uniform estimates. Since its speed is at least one, its curvature is strictly <1. Also Taylor's remainder gives the strict global normal guard on each arm separately:
    |n_p·(q−p)| ≤ M |y_q−y_p|²/2 ≤ M||q−p||²/2,   M<1,    (4)
where n_p is any unit normal to the arm tangent. In particular an arm cannot contain a normal chord of length≤2 between distinct points of that same arm. The two different arms have horizontal x separation at least two, so no chord of length<2 joins them.

Write S=√(1+h²). The ellipse has perpendicular semiaxis lengths a_* and a_* S (use unit axis (e_y−h n)/S for its vertical axis). As β→0, h=O(β²), so S−1=O(β^4), while a_*−1=β³. Thus for sufficiently small β the following two strict inequalities hold:
    a_*/S>1,   (1+a_*)/S>2.                            (5)
The full ellipse has curvature ≤S/a_*<1. It also satisfies a strict quadratic normal guard on all its pairs: if its linear semiaxis map is T=diag(a_*,a_* S) after an isometry, unit circle points v,w map to the ellipse, and n_p is normal to its tangent at T v, then Tᵀ n_p in the ellipse plane is a scalar multiple of v of magnitude at most a_* S (ambient orthogonal components give zero). Therefore
    |n_p·T(w−v)| ≤ a_* S ||w−v||²/2
                     ≤ (S/a_*)||T(w−v)||²/2.
The constant is <1 by (5), proving no length≤2 normal chord within the ellipse arc.

### 3b. Exact mixed arm–ellipse criterion
It suffices by symmetry to compare a right-arm point P=P_+(y) with an ellipse point E(θ). Write
    X=x(y)≥1, Y_1=y−y_0≥0, D=g(P)−g_*,
    Ŷ=(Y_1−h D)/S.
If ||P−E(θ)||≤2, their y-coordinate difference Y_1+a_* sinθ is nonnegative and at most two; in particular 0≤Y_1≤2. On this bounded arm interval the x-function is the original bounded transition or constant one, so
    |D| = (K/2)|x(y)²−a_*²+y²−y_0²| ≤ C Y_1
for a constant C independent of sufficiently small β: use the bound on derivative of x² along the interval and |y²−y_0²|≤Y_1(2|y_0|+2). As h=O(β²), choose β so |h| C<1/2. Then Ŷ≥Y_1/(2S)≥0, strictly positive if Y_1>0.

Project onto the ellipse plane with orthonormal coordinates (e_x,(e_y−h n)/S), centered at (0,y_0,g_*). The respective projected points are (X,Ŷ) and (a_* cosθ,−S a_* sinθ). Their chord dot the ellipse tangent E'(θ) equals
    −a_* X sinθ − S a_* Ŷ cosθ − h² a_*² sinθ cosθ.    (6)
For 0≤θ≤π/2 this is strictly negative except θ=0,Y_1=0, which is the common joint point (not a chord). Thus no chord of length≤2 from that arm to that half-ellipse is normal even at the ellipse endpoint.

For π/2<θ≤π, put c_θ=−cosθ>0. If the chord is normal at the ellipse endpoint, (6) is zero, giving
    S Ŷ = (X/c_θ) sinθ − h² a_* sinθ.
The projected chord then has coordinates
    (X/c_θ+a_*) ( c_θ, sinθ/S ).
Its length is at least (X/c_θ+a_*)/S≥(1+a_*)/S>2 by (5). The full chord is at least as long as its projection. Therefore such a normal chord cannot have length≤2, either. This proves the strict mixed criterion in every case, including θ=π where c_θ=1 and sinθ=0. The left arm is identical by reflection.

Together §§3a–b show that the initial curve has no double-critical chord of length<2, and moreover no double-critical chord of length≤2 involving a small neighborhood of either ellipse join, except the zero-length diagonal. For the latter assertion note that the only pairs not already ruled out at length≤2 are opposite-arm pairs, where a sufficiently small join neighborhood has |x|>1 because a_*>1, giving strict distance>2 from the opposite arm. All other cases have just been ruled out by strict inequalities on their endpoints.

## 4. Remote linearization, actual smooth joins and preservation of the strict controls

### 4a. Remote straight ends compatible with Q≥0
The original arm lift is quadratic for large y; modify it smoothly beyond y=Y=5 to obtain eventual distinct straight rays. At first keep x(y)=1. Replace its scalar lift g''(y)=−K for y≥Y by −K χ(y), where χ is a smooth nonnegative cutoff equal to one near Y and zero for y≥Y+1. Integrate twice matching the old value and slope at Y. The new g is everywhere at least the original quadratic polynomial (their difference is convex with initial zero value and derivative), so Q_0≥0. Its second derivative magnitude stays ≤K<1. It is eventually linear. After y≥Y+2, keep this new g linear and smoothly increase x(y) from one to an eventual affine function with fixed positive slope, say 1/100. Use a sufficiently long smooth slope transition so |x''|<1/2 throughout, and choose x≥1. This further increases the radial slack Q_0 by the increment of x². The arm's second derivative norm stays strictly <1, and both arms remain separated by at least two by x separation. The same-arm Taylor bound (4) remains valid with a possibly enlarged M<1. No modified remote point can have distance≤2 from the bottom connector by its y-coordinate gap. These modifications create two distinct eventual outgoing straight ray directions with nonzero x and y components in W_0. All cross-group distance bounds (1) persist.

### 4b. Smooth the two C¹ joins without losing any condition
Work near the right join in the scalar parameter y. On its connector side y<y_0 and near y_0, the x-coordinate function is
    x_−(y)=√(a_*²−(y−y_0)²),
and on the arm side near y≥y_0 it is the constant a_*. These have matching first derivatives and value. The lift is (2) throughout that neighborhood. Their second derivative limits at the join are finite (−1/a_* and zero for x); the corresponding spatial curvatures at the join from both sides are strictly less than one as proved in §3a.

We describe a standard controlled scalar smoothing to leave the lift identity exact. Fix a sufficiently small neighborhood of y_0, away from all three labels, where x>1+(a_*−1)/2 on both sides. Convolve this C¹ piecewise-smooth x-function locally with a nonnegative smooth even kernel supported at scale δ→0, and blend it back to the unchanged smooth functions using a fixed smooth cutoff supported inside that neighborhood and equal to one nearer the join. This produces smooth scalar graphs converging in C¹ to the original join, and C² on any subinterval avoiding the jump. Define their g values anew by (2), so Q_0 remains exactly zero and no label moves. For δ sufficiently small they keep x>1 on the modified neighborhood.

Here is why strict curvature is preserved, beyond merely C¹ convergence. For the parametrized lift (x(y),y,R−K(x(y)²+y²−r²)/2), its derivative is determined by x,x',y, and its second derivative is affine in x'' for fixed x,x',y. Thus the curvature norm, the norm of the orthogonal projection of that second derivative off the derivative line divided by squared speed, is a convex function of x'' at fixed x,x',y. Near the join the mollified x'' is a convex average of values close to one of the two finite side limits; the other parameters converge uniformly to their join values as the neighborhood shrinks. Both limiting curvatures are strictly <1, so by convexity and continuity a fixed sufficiently small neighborhood and then all sufficiently small δ keep curvature strictly <1 there. On cutoff transition portions away from the join the smoothing converges in C² and preserves the already strict curvature bound. The left join is treated by reflection. The whole curve is now C∞, retains its U embeddedness under sufficiently small local graph smoothing, and has curvature strictly <1.

To check that this smoothing does not create any length<2 double-critical chord, suppose otherwise for a sequence δ→0 of the described smoothings. At least one endpoint must lie in a fixed compact smoothing neighborhood of a join; any other endpoint at physical distance≤2 then lies in a bounded parameter region by its y coordinate. Pass to convergent original parameter subsequences. If their two limits are distinct, the C¹ convergence gives a double-critical chord of length≤2 in the original curve with at least one endpoint in that join neighborhood, impossible by the strict conclusion of §3b and opposite-arm horizontal separation there. If the two parameter limits coincide, the original and smoothed curves have uniformly regular local charts and uniformly bounded speed there, so the smoothed endpoints have connecting subarc length ℓ→0. A unit-speed arc of curvature≤1 and length 0<ℓ<π has its forward chord tangent projection at its first endpoint at least sinℓ>0: the unit tangent travels spherical distance at most its traveled arclength, hence its projection onto the starting tangent is at least cos t up to t=ℓ; integrate. Such a chord is not normal even at the first endpoint, contradiction. This compactness argument shows that a sufficiently small fixed smoothing has no short double-critical chord. No new failure can occur outside the smoothing neighborhoods because the points and tangents are identical there. All cross-group separations remain exactly controlled by (1).

We have now constructed a real smooth proper triple strand with Q_0≥0 everywhere, three exact retained labels, strict curvature<1, no double-critical chord of length<2, and two eventual straight rays.

## 5. Closure of all the strands and rigorous reach

The k strands have different axis spaces. Their entire continuum cross distances are ≥2 by (1). Within each pair strand there is the full quadratic normal guard with strict curvature margin; within the triple strand the preceding sections prove absence of double-critical chords of length<2 and strict curvature margin. These two properties therefore hold for the complete infinite strand union, with the natural tangent at every point.

Its eventual 2k straight directions are all distinct: pair-strand directions have nonzero components in their respective distinct one-dimensional W_i; triple-strand directions have nonzero components in W_0 with opposite x and common y components. Apply the outgoing-ray closing construction from T15190 §3b, extended to finitely many directions as in the odd-dimensional clique proof. Pair successive strand ends in a cycle to obtain one connected closed curve, preserving all original labels. The construction consists of normalized disjoint smooth far-out arcs with radial starters, small supported translations of the normalized endpoint offsets by a diffeomorphism, and a common arbitrarily large dilation. The normalized original compact-and-truncated-ray union is close to its unit truncated star. Hence each actual nonstarter connector is separated by at least two from all truncated original points; each actual starter is an exactly unchanged outgoing ray extension of the original infinite union. Original-original pairs have the already proved absence of short double-critical chords. New-New pairs obey a quadratic normal guard with constant≤1/2 by the uniform compact smooth union bound followed by dilation, so cannot form short double-critical chords. Mixed nonstarter-original pairs have distance≥2; mixed starter-original pairs are geometrically the same points with tangents from the infinite original union and therefore also cannot be short double-critical. The closure is embedded and smooth by these separations and exact straight starters. Its curvature everywhere is <1: the connector curvature is made small by large dilation and the original curvature already has strict margin; exact straight portions match at joins.

For clarity, here is a self-contained any-dimensional reach criterion completing this argument, rather than relying on noncompact extension of the ropelength thickness formula. This is the usual curvature / doubly critical characterization (cf. Cantarella–Kusner–Sullivan, *On the Minimum Ropelength of Knots and Links*, arXiv:math/0103224, Lemmas 1–2, stated there in R³); the following direct proof applies in R^d.

**Lemma.** A compact C² embedded closed curve of curvature norm ≤1 with no double-critical chord of length<2 has reach≥1.
For p≠q on the curve put Δ=q−p, let T be a unit oriented tangent at p, a=Δ·T, b=||Δ−aT||, and set point-tangent radius t(p,q)=||Δ||²/(2b) if b>0, or infinity if b=0. If the global infimum of t is less than one, it is attained at a distinct pair with b>0: compactness and Taylor expansion of an arclength parametrization as q→p give uniform liminf≥1 from the curvature bound, and for separated pairs t is continuous except that it tends to infinity when b→0. Let t<1 be this minimum, n=(Δ−aT)/b, and center z=p+t n. Its tangent sphere passes through q. It contains no curve point in its OPEN interior, because for any such point w, ||w−p||²<2t n·(w−p)≤2t||proj_{T^⊥}(w−p)|| would give t(p,w)<t (and w≠p). Thus at q the displacement z−q is also normal by first variation of squared distance.

Differentiate t(p,q) in the arclength parameter at p with q fixed. If κ is the curvature vector, Δ'=−T, a'=−1+b n·κ, b'=−a n·κ, and hence
    t' = a(t n·κ−1)/b.
At a global minimum t'=0. Since t<1 and ||κ||≤1, this forces a=0. Then Δ is normal at p, t=||Δ||/2, and z is the midpoint of p,q. The normal displacement at q now shows Δ normal there too, so there is a double-critical chord of length2t<2, contradiction. Therefore t(p,q)≥1 for all pairs. Equivalently the point-normal inequality |n_p·(q−p)|≤||q−p||²/2 holds for every normal unit n_p. The usual nearest-point squared-distance expansion proves unique projection for every point of distance<1 from the compact curve. This is reach≥1 and proves the lemma.

The final curve satisfies the lemma. Its reach is exactly one because, for instance, any cross-group label chord of length two is normal at both endpoints before closure and remains so; its midpoint then has two nearest points by the normal inequality at distance one. All k groups are present because k≥2 including at least one pair and the triple. Thus the final curve has actual reach precisely one.

## 6. All d+1 pair traces are exact

For a cross-group pair use its unique midpoint unit ball. A third label in a different group from both endpoints has squared distances four to both. A third label in an endpoint's group has squared distance four to the other endpoint and positive squared distance to that group's endpoint. Hence in both cases the sum of its two squared distances to the endpoints is strictly greater than four, so it lies strictly outside the midpoint unit ball. This covers triple-group labels just as pair-group labels, independently of the unequal within-group lengths.

For each pair group, the midpoint ball of its two labels has radius a_i=1/4 and excludes all other labels by their cross distance two. For the triple group, labels A,C are exactly distance two and the midpoint unit ball excludes B strictly because ||B−(A+C)/2||=r+β>1; other groups are excluded by cross distances. Each of the two remaining triple edges has length ℓ=√(1+(r+β)²)<2, so its midpoint ball has radius ℓ/2<1. For its third triple label the sum of squared distances to the two endpoints is 4+ℓ²>ℓ², precisely the strict exclusion test for their midpoint ball. Other groups have distance two to both endpoints and are also excluded.

Thus every pair of the 2k+1 labels has a real closed ordinary ball of radius at most reach with exactly those two labels. This proves K_{d+1} sharp in every even d≥4. No finite metric candidate, numerical optimization or abstract graph completion substitutes for the construction of the real curve and the complete reach proof.

## Parameter and scope note
The sufficiently small fixed β exists for each fixed k, since all conditions above follow from strict inequalities at β=0 where applicable (K<1) and the displayed uniform order comparisons a_*−1=β³ vs S−1=O(β^4), x'=O(β²), x''=O(β), |D|≤CY_1. The chosen cutoff has finite constants fixed before β is taken small, and the smoothing scale is then chosen after β, not the other way around. No uniform-in-k geometric scale is claimed or needed. The two local triple edges may be close to length√2 and the U's outer critical edge is closed critical only. The all-dimensional extremum concerns clique number rather than chromatic/fractional parameters; in particular the new spatial conjecture α≥n/4 remains a separate unproved global statement.