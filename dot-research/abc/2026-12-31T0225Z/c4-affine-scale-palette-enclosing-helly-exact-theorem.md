# C4 exact enclosing Helly number for affine axis-parallel ellipse law with any allowed scale palette

Fix the physical ellipse law
    a_s=exp((1+lambda)s+c), b_s=exp((lambda-1)s+c),
arbitrary translations, and a nonempty allowed parameter set S subset R. Consider the enclosing feasibility question for a finite stock Q: can one actual ellipse at some s in S contain all Q? It is not a point-hitting epsilon-net question. Define h(S,lambda) to be the smallest positive integer such that if every subset of size at most h fits some permitted ellipse, then all Q fit some single permitted ellipse. The same boundary convention (all open or all closed) is used throughout.

**Exact theorem, for both ordinary open and ordinary closed ellipses:**

| shape motion | allowed set S | exact enclosing Helly number |
|---|---|---|
| opposing axes, abs(lambda)<1 | S singleton | 3 |
| opposing axes, abs(lambda)<1 | closure(S) a nontrivial interval | 4 |
| opposing axes, abs(lambda)<1 | closure(S) not an interval (a genuine internal gap) | 6 |
| monotone axes, abs(lambda)>=1 | allowed scales bounded in the growth direction | 3 |
| monotone axes, abs(lambda)=1 | allowed scales unbounded in the growth direction | 2 |
| both axes grow, abs(lambda)>1 | allowed scales unbounded in the growth direction | trivial: every finite set fits (Helly number 1 by the stated positive convention) |

In particular **any two different opposing-axis ratios**, however arbitrarily close, have exact enclosing Helly number six. Any finite palette of at least two such allowed scales also has six. Any dense subpalette of a nontrivial interval has four, including when a feasible closed optimum occurs at a missing individual scale. There is no special case involving palette cardinalities greater than two. These are exact ordinary physical enclosure results, with strict lower witnesses that work for both boundary conventions.

## 1. Coefficient surface, strict convexity and the parameter tubes

Normalize the residual of a physical ellipse by its vertical quadratic coefficient:
    r x^2+y^2+C x+D y+E <=0  (or <0),  r=b_s^2/a_s^2=e^(-4s)>0.
Let p0=(1-lambda)/2 and A=e^(2c). Then b_s^2=A r^p0, C=-2rh, D=-2v, and
    E=F(r,C,D)=C^2/(4r)+D^2/4-A r^p0 .
Thus (r,C,D) in (0,infinity) times R^2 are independent physical shape/center coordinates. Every such triple corresponds to a genuine actual ellipse with positive width b_s^2. For a fixed stock site (x,y), the permitted parameter tube is exactly
    K_q^<= { r>0: F(r,C,D)+r x^2+C x+D y+y^2 <=0 }
and analogously K_q^<.

For |lambda|<1 one has 0<p0<1. The common function F is strictly convex: its Hessian quadratic form on (dr,dC,dD) is exactly
    (dC-(C/r)dr)^2/(2r) + (dD)^2/2
        +A p0(1-p0) r^(p0-2) (dr)^2 .
Every nonzero direction has strictly positive value. Hence both open and closed parameter tubes are convex in R^3, and their finite intersections and scalar r projections are convex intervals (possibly empty).

For context, at p0=0 or 1 (lambda=+/-1) this Hessian has rank two and one flat direction; at p0 outside [0,1] (monotone abs(lambda)>1) its signature is (+,+,-). This gives an exact parameter-surface convexity distinction at the special fixed-axis affine slopes. For any general one-scale law b^2=f(r) with concave f>0 on its parameter interval, the same tube convexity holds; strict concavity of f gives strict convexity as above. The exact lower classification below is for the specified affine opposing-axis law.

An alternative interpretation of the tube is
    (C+2rx)^2/(4r)+(D+2y)^2/4 <= A r^p0.
It is a convex expanding cross-section tube with center ray C=-2rx, D=-2y. For 0<p0<1 as r->0 its apex is (0,0,-2y), while its recession direction as r->infinity is (1,-2x,0) (linear center drift, sublinear cross-section semiaxes). This describes the ordered two-coordinate geometry in parameter space without invoking a nonphysical lifting.

## 2. Upper bound six for every opposing-axis palette, including all endpoint conventions

Write S_r={e^(-4s):s in S}; this is a homeomorphic reparameterization, so connectedness of closure is unchanged. Let K be the intersection of all Q's parameter tubes (choose one boundary convention). If K is empty, Helly's theorem in R^3 for finite convex sets gives a witness of at most four stock points already impossible for all scales.

If K is nonempty, its r projection I is a nonempty convex interval. Suppose I misses S_r. All allowed r lie in the lower or upper complementary half-lines of I (intersected with r>0), call them J_- and J_+. Include a finite endpoint in each half-line precisely if that endpoint does not belong to I; thus the halves are convex and disjoint from I, even for open/half-open or singleton I. A half-line may be empty or unbounded.

The intersection of all tubes with the lower half-line constraint is empty. By 3D Helly, some at most four of these convex sets have empty intersection. Since all stock tubes alone have common K, any such witness must include the additional half-line, leaving at most THREE stock points whose tubes already exclude every possible parameter in J_-. The same argument gives at most three stock points excluding J_+. Empty sides require no points. Their union of at most SIX stock points excludes all of S_r. This proves h<=6 without assuming any closure or attainment property.

This is a bound on exact enclosing feasibility, not on common trace membership with exclusions, and does not imply a six-point strong-net property.

## 3. Connected closure improves six to four, even for closed missing isolated scale optima

Assume S is nonempty and closure(S) is an interval. Then S_r is dense in J=conv(S_r), where J is taken with exactly the endpoints its actual convex hull contains. If a finite stock has a strictly feasible parameter triple with r in J, its positive finite sign margins give an open parameter neighborhood. Since S_r is dense in J (and its member endpoints are allowed), a nearby permitted r with the same independent C,D remains strictly feasible. Thus strict feasibility over J equals strict feasibility over S_r.

Suppose the stock Q is not coverable by a permitted open ellipse. Apply 3D Helly to its open tubes K_q^< together with the convex r-in-J restriction. We obtain at most four stock points whose open tubes already have no common parameter over J, hence none over S_r. This proves the open h<=4.

For the closed convention, suppose Q has no permitted closed ellipse. If there is no closed feasible parameter even over J, apply 3D Helly directly to these closed tubes plus J, giving <=4 stock points. Otherwise choose a closed feasible parameter z* over J (necessarily its r is omitted from S_r). There can be no strictly feasible parameter over J, because density would provide a permitted strict and hence closed ellipse. Apply Helly to the open tubes plus J to select W of at most four stock points with no strict feasible parameter in J. Their closed feasible intersection in J contains z*. It cannot contain two distinct parameter points: their midpoint, still in the convex J restriction, makes every selected inequality STRICT by the common strict convexity of F, contradicting the construction of W. Thus this closed intersection consists of z* alone, whose r is not allowed. The same <=4 points W already witness infeasibility for closed permitted ellipses.

This handles arbitrary missing individual scales and accumulation endpoints, not just compact or closed palettes. The strict-convex midpoint argument is what eliminates a potential extra Helly cost for a missing closed singleton optimum. If S is singleton, the usual fixed-shape affine transform to unit disks reduces to the two-dimensional Helly theorem on center disks, giving h=3; a normalized equilateral triangle of side between sqrt(3) and 2 gives the matching strict lower.

## 4. Four-point strict lower for every nontrivial connected closure

Choose a scale s0 in the interior of the nontrivial interval closure(S). Diagonally rescale relative to this shape and shift parameter by s0 so its axes are 1,1 and the nearby shapes obey the same lambda law with c=0. Their invariant is
    a_s^(1-lambda) b_s^(1+lambda) = 1.
Both exponents are positive.

Start with the cross of four sites (plus/minus 1,0),(0,plus/minus 1). At a small positive parameter s, a>1, b<1. The triple of two horizontal endpoints and the upper vertical endpoint fits strictly with center (0,2(1-b)): the upper endpoint's vertical distance is 2b-1<b, and the horizontal pair's squared normalized distance is
    1/a^2 + [2(1-b)/b]^2 = 1-2(1+lambda)s+O(s^2)<1.
Reflect vertically for the other triple of this orientation. At a small negative parameter s, a<1,b>1, reflect the above argument across the diagonal and use center (2(1-a),0) (or its negation) to fit the two vertical endpoints and one horizontal endpoint strictly; the corresponding vertical slack is 1-2(1-lambda)|s|+O(s^2). Choose the tiny positive/negative perturbations still inside the connected closure. By density one may choose actual allowed nearby parameters; the strict signs persist.

Now enlarge all four stock coordinate extents to d>1, sufficiently close to one that all these strict triple witnesses persist. Any ellipse containing all four cross points must have a>=d from the horizontal pair's width, and b>=d from the vertical pair, regardless of center. This contradicts the invariant because d^(1-lambda)*d^(1+lambda)=d^2>1. Thus every triple fits an allowed ellipse strictly while all four fit none even closed. Restore original axes. This proves h=4 in the connected nontrivial case.

## 5. A flat minimally infeasible triangle with all pair witnesses near the origin

The key strictly physical six-point construction works even for arbitrarily close distinct shapes, so it is not dependent on a large ratio gap.

For any tiny 0<h<1/16, define
    L=1-h^2/64,  d=h^2/(4L),
    A_1=(-L,0), A_2=(L,0), A_3=(L-d,h).
All three pair distances are strictly less than 2: the base is 2L<2, the longer other squared distance is (2L-d)^2+h^2=4L^2+d^2<4 (the deficit 4-4L^2 exceeds d^2 for h<1/16), and the third is d^2+h^2<4.

Nevertheless this triangle fits no closed unit disk. Its circumcenter is (0,y0) with
    y0=h/4+d^2/(2h),    radius^2=L^2+y0^2>1
(the latter at least (1-h^2/64)^2+h^2/16>1). Its circumcenter is a strict convex combination of the three sites: w3=y0/h<1/2 and positive, w1=(1-(d/L)w3)/2, w2=1-w1-w3, all strictly positive. Their weighted squared distances to any disk center c equal radius^2+|c-(0,y0)|^2>1. Thus at least one site necessarily lies outside any closed unit disk. This supplies a direct rational infeasibility certificate independent of an enclosing-circle optimization algorithm.

Deleting any one vertex, the remaining pair fits strictly in a unit disk whose center has length <=h:
* keep A_1,A_2: center 0;
* keep A_1,A_3: use their midpoint (-d/2,h/2);
* keep A_2,A_3: center (h^2,0), since both x offsets lie in [0,1-h^2] and the only nonzero vertical offset is h, with (1-h^2)^2+h^2<1.
Consequently every remaining pair can be fitted even with an additional small stock cluster well inside the origin-centered unit disk. The entire minimally infeasible triangle has arbitrarily tiny vertical spread h, and its pair centers tend to 0. Rotation by 90 degrees gives the corresponding arbitrarily thin horizontal-spread triangle.

## 6. Six-point strict lower in every genuine allowed-scale gap

If closure(S) is not an interval, some bounded complementary open interval separating two allowed closure components has distinct finite endpoints s_-<s_+ in closure(S) with no allowed scale between them. They need not themselves be in S. In the opposing-axis law denote endpoint shapes (a_-,b_-),(a_+,b_+). Then a_-<a_+ and b_+<b_-. Pick a middle scale s_m between them, with a_-<a_m<a_+, b_+<b_m<b_-.

Use the flat triangle above in the normalized metric of shape minus, and its 90-degree rotated copy in the normalized metric of shape plus. The two height parameters h_-,h_+ can be independently as tiny as necessary. Physical stock A consists of (a_- x,b_- y) for the first triangle; physical stock B consists of (a_+ x,b_+ y) for the rotated one. We get six distinct sites: A has a horizontal base at y=0 and a tiny positive-height third, B has a vertical base at x=0 and a third near one of its vertical extreme heights with tiny horizontal displacement.

Because both opposing ratios a_-/a_+ and b_+/b_- are strictly below one, choose a positive eta much smaller than their deficits and than 1-a_-/a_m, 1-b_+/b_m. Then choose h_-,h_+<=eta with their enlarged cross-coordinate values at the opposite and middle metrics also <=eta. As h->0 this is always possible even for an arbitrarily narrow gap. For example take eta <= one sixteenth of all four deficits, h_-<=eta min(b_+/b_-,b_m/b_-,1), h_+<=eta min(a_-/a_+,a_m/a_+,1). Then every A site has normalized norm <=1-15 eta in the plus metric and strictly below one in the middle metric, by bounding norm by sum of its absolute coordinates; every B site has the symmetric property in the minus and middle metrics.

At the minus scale, A alone cannot fit any closed ellipse by its normalized triangle certificate. At the plus scale, B alone cannot fit. At the middle scale, all six fit strictly in the ellipse centered at zero. Their continuous feasible scale projection is a convex interval by Section 1, contains the middle scale, and excludes the two endpoint scales. Hence it lies wholly in the open gap: no allowed ellipse contains all six, even closed, even if there are many other allowed ratios elsewhere.

Delete any A site. In the minus normalized metric its two remaining partners fit strictly in a unit disk with center length <=h_-<=eta, which also strictly contains all B because B was within norm <=1-15 eta. Symmetrically deleting any B site leaves all five fitting strictly at scale plus. Endpoint scales belong to closure(S), so even when omitted, a nearby allowed scale with the same physical center preserves each of these strict finite five-point incidences. Thus each five-point subset fits an actually allowed open ellipse but all six fit none even closed. This proves exact h=6 for EVERY opposing-axis allowed set whose closure has a true gap.

## 7. Monotone-axis cases

Normalize by swapping axes and reflecting s if necessary so lambda>=1. The shape semiaxes both nondecrease with s; if lambda>1 they strictly increase.

For any finite stock whose every triple has a permitted fitting ellipse, choose one permitted scale per triple and take the maximum of these finitely many allowed scales. Keeping the centers, each triple fits at this single scale since both axes only enlarged. The 2D fixed-shape center Helly theorem gives a single ellipse at this allowed scale containing all stock. Thus h<=3 for any palette, without needing the largest scale to be attained.

If sup S is finite, use the limiting outermost shape at that supremum and a normalized equilateral triangle with side length strictly between sqrt(3) and 2. Its full three sites cannot fit at the limiting scale (hence none smaller), but every pair fits that shape strictly and thus fits a permitted sufficiently near-supremum scale by continuity. Thus h=3 for any such nonempty palette.

If sup S=+infinity and lambda>1, both axes become arbitrarily large, so every finite stock fits an allowed ellipse; the feasibility problem has no obstruction. By our convention the Helly number is 1 (or call it trivial).

If sup S=+infinity and lambda=1, b is one fixed positive constant and a arbitrarily large. Open enclosure is possible exactly when the stock y-span is <2b: choose vertical center at the span midpoint and a sufficiently large allowed horizontal axis. Closed enclosure is possible when the span is <2b, or when it equals 2b and all sites on its two extreme horizontal rows share one x coordinate. In the equality case the vertical center is fixed and the extreme sites have normalized ordinate plus/minus 1, thus must share the ellipse's horizontal center coordinate; the other sites with strict vertical slack fit for sufficiently large allowed a. If every pair is coverable, all opposite extreme-row pairs must have coinciding x coordinates, hence this condition is forced. A pair whose y-span exceeds 2b is infeasible even closed. Thus both conventions have exact h=2 in the unbounded fixed-axis case. Reflection/exchange proves the stated negative-slope cases as well.

## 8. Independent exact controls and scope

The Fraction replay constructs the six-point witnesses for five rational opposing slopes (0,1/4,3/4,9/10,99/100), each at three endpoint scale separations, including rational bases 1025/1024 and 65537/65536 for extremely narrow relative gaps. It independently evaluates positive circumcircle barycentric certificates, all six five-point strict endpoint fits, the full strict fit at a middle scale, and exact minimal enclosing circles obtained by exhaustive pair/triple candidate centers at both endpoints and several farther outside scales. It separately constructs legal rational-scale strict four-point cross witnesses for the same slopes, and verifies exact Hessian Schur quadratic forms across inner, degenerate and outer slopes. The analytic result covers irrational fixed slopes and arbitrary allowed sets, no finite precision assumption.

This is an exact structural Helly characterization of the original affine-law ellipse **enclosing feasibility**. It is related to the original C4 strong-net problem through convexity of the independent parameter tubes, but neither proves nor claims a matching primal epsilon-net asymptotic for the unrestricted original inner slopes. The six-point gap witnesses, despite arbitrarily narrow ratios, do not assert a large hitting number; they are minimal non-coverability obstructions for containing an entire stock in one permitted ellipse.
