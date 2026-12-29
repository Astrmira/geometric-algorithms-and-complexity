# Exact enclosing Helly number for arbitrary concave opposing-axis one-scale ellipse palettes, including flat pieces

Let I be a nontrivial interval in (0,+infinity), W:I->(0,+infinity) a continuous concave function, not necessarily strictly concave. Suppose
    b(r)=sqrt(W(r)) is strictly increasing on I,
    a(r)=sqrt(W(r)/r) is strictly decreasing on I.
Thus the two semiaxes move in genuinely opposing directions. For any nonempty allowed parameter set S subset I, consider the question of enclosing ALL sites of a finite stock in one translate of one permitted fixed-shape ellipse. The same ordinary open or closed convention is fixed throughout.

**Theorem.** The exact enclosing Helly number is
    3 if S is singleton;
    4 if closure(S) is a nontrivial interval;
    6 if closure(S) has a genuine internal gap (is not an interval).
The conclusion is identical for ordinary open and ordinary closed queries, EVEN for non-strictly concave W with affine pieces, dense allowed sets with missing individual scales, and gaps with unavailable endpoints. The closure can be taken in the ordinary real parameter axis; inherited endpoints outside I do not affect a genuine internal gap. For each non-singleton connected or disconnected case the lower witnesses have all smaller subsets strictly feasible at actual allowed scales but the full witness infeasible even closed.

This extends the earlier exact Helly result for the opposing affine power-law family. It is about simultaneous enclosure by A SINGLE ellipse, not strong point-hitting or trace representation.

## 1. Convex parameter tubes, and six as the universal palette upper

Use r>0 and independent center coefficients C=-2rh,D=-2v. The normalized physical constant term is
    F(r,C,D)=C²/(4r)+D²/4-W(r).
It is convex on I times R²: the quadratic perspective C²/r is convex, D² is convex, and -W convex. Thus for each stock point (x,y) its actual enclosure constraint
    F(r,C,D)+r x²+C x+D y+y² <=0
(or <0) defines a convex tube in three real parameters within I times R². Their intersection K is convex, and its projection to r is a convex interval.

The same Helly argument as the affine opposing-law proof applies. If K empty, at most four stock tubes already have empty intersection. Otherwise its projection interval misses S if the stock is infeasible at any allowed parameter. The allowed set lies in the union of the two complementary convex parameter half-lines of this interval (taking endpoints only when they are not in the feasible projection). Intersect the stock tubes with each nonempty half-line constraint separately. By three-dimensional Helly, since the stock tubes themselves have nonempty common K, each impossible side can be certified by that half-line and at most three stock tubes. Together at most six stock points certify the failure over all S. This proof handles all open, closed, half-open projection endpoints and does not require any strict convexity or attainment.

For a singleton palette, an affine change to congruent unit disks gives the usual two-dimensional center Helly upper three, and three sites forming a suitable normalized triangle with side between sqrt(3) and 2 give the strict lower three.

## 2. A connected closure gives four even for a missing optimum at a weak-concavity piece

Assume closure(S) is an interval. Put J=conv(S), the interval with exactly the endpoint inclusions inherited from S. The set S is dense in J. Strict feasibility over J is equivalent to strict feasibility over S by continuity: any strictly feasible parameter (r,C,D) has positive finite sign margins, so using an allowed r arbitrarily near r (or r itself if it is an attained endpoint) with the same C,D preserves the signs.

If the full stock Q has no permitted open enclosing ellipse, apply 3D Helly to the open tubes plus the convex restriction r in J. Some at most four stock points already have no strict feasible parameter over J, hence none over S.

Now suppose the full stock Q has no permitted CLOSED enclosing ellipse. If its closed tubes have no feasible parameter over J, the direct same-dimensional Helly argument gives at most four witnesses. If they do have a closed feasible parameter over J, the closed parameter projection in J consists of exactly ONE value r_* not in S: otherwise its convex interval would have positive length, and a dense allowed value from S would be feasible. Also there is no strict feasible parameter over J, by density.

Apply Helly to the open tubes plus J to choose a subset Q_0 of at most four stock points having no strict feasible parameter over J. Its closed feasible intersection K_0 over J contains a closed feasible parameter of Q at r_*. If its closed projection is itself singleton r_*, Q_0 already proves the desired <=4 bound.

The NEW case is that the closed projection of K_0 has nonzero length, which is possible when W has an affine piece. Choose two distinct feasible parameters z_1,z_2 of K_0 with different r values. The midpoint parameter lies in the convex domain and all stock tubes. Since Q_0 has no strict feasible parameter over J, the convexity of the common F must be equality at this midpoint: if F at midpoint were strictly below the average of its endpoint values, EVERY Q_0 constraint, with its individual affine remainder, would be strictly negative.

The equality structure of F is explicit. Equality in the quadratic perspective C²/(4r) for two distinct parameters holds exactly when C_1/r_1=C_2/r_2; equality in D²/4 forces D_1=D_2. These are equality of both physical center coordinates. Equality of -W forces W(r)=m r+b on the entire interval between the two r values (by concavity). Strict increase of W and strict decrease of W/r imply m>0 and b>0 on this nonzero interval. Thus this whole segment of feasible parameters has one fixed center (h,v) and linear squared vertical axis W=mr+b.

Take any interior r_mid of that segment. At the fixed center, the residual at a Q_0 site is affine in r along the segment:
    r[(x-h)²-m]+[(y-v)²-b].
It is nonpositive at both endpoints. Any site that is active (on the ellipse boundary) at r_mid must therefore have this affine residual identically zero on the segment. The active sites are among the FOUR rectangle corners
    (h +/- sqrt(m), v +/- sqrt(b)).
They are exactly four potential antipodal-in-pairs points on the actual ellipse at r_mid.

There must be an opposite pair of these rectangle corners among the active stock sites. Otherwise the active sites (at most two adjacent corners, or one, or none) admit a common center-displacement direction giving strictly negative first-order change of every active site's residual. For example displace the center towards the common side(s) of the adjacent corner signs; equivalently the origin is outside the convex hull of the active normalized unit-circle directions. The already inactive stock constraints are strictly satisfied and remain so under a sufficiently small displacement. This would give a strictly feasible ellipse AT r_mid for Q_0, contradiction. Thus choose two diametrically opposite actual Q_0 sites p,q among these corners.

Concavity of W implies the affine line mr+b, which agrees with W on a nonzero interval, is a global supporting upper line on the WHOLE I:
    W(r) <= mr+b.
The transformed squared distance between these two opposite rectangle corner points is exactly 4(mr+b). Therefore a closed actual ellipse can contain both p and q only at a parameter satisfying W(r)=mr+b, and then its physical center MUST equal their midpoint (h,v). Conversely at these parameters the midpoint ellipse contains them exactly on its boundary. Let J_0 be the full equality interval of this supporting line, a convex interval by concavity. At parameters outside J_0 the pair cannot fit even closed. It follows that the full stock's closed feasibility over J is already restricted by this two-point subset to the fixed center (h,v) and r in J intersect J_0.

On this remaining interval each additional stock site's enclosure is a single affine inequality in r as above. Their whole intersection over J intersect J_0 is exactly {r_*}, since the full closed feasible projection over J was already shown singleton. At most TWO of these affine stock inequalities suffice to restrict the interval to that singleton: one that supplies the tight lower endpoint if the ambient interval does not already supply it, and one supplying the tight upper endpoint if needed. They exist by finiteness of the stock; all constraints hold at r_*, so no open endpoint issue arises. Hence the two opposite rectangle corners plus at most two additional stock sites already have feasible projection over J contained in {r_*}, the missing allowed scale. This certifies closed infeasibility over S with at most four sites even in the weakly concave case.

This is the reason the flat-perspective degeneracy does not increase the connected-closure Helly number from four to six. It is not sufficient merely to apply the strict-convexity version of the old argument to a convex surface; the opposite-corner certificate resolves the genuinely possible affine pieces.

## 3. Strict lower four for every nontrivial connected allowed closure

Choose a point r0 in the interior of closure(S) at which W is differentiable, possible by concavity. At that point W'(r0)>0: if it were nonpositive, its concave supporting tangent would prevent strict increase at later parameters. Also W'(r0)<W(r0)/r0: if it were at least this value, the concave supporting tangent evaluated at an earlier r<r0 would give W(r)/r<=W(r0)/r0, contradicting strict decrease of that ratio. Thus a,b are differentiable there with strictly negative and strictly positive derivatives respectively. Diagonally normalize the shape at r0 to the unit disk.

The four cross stock points (+/-1,0),(0,+/-1) have the following nearby strict triple fits. Moving the parameter a little in the direction in which horizontal radius increases gives a=1+Theta(t), b=1-Theta(t), with t>0 small. For the triple consisting of the two horizontal endpoints and the upper vertical endpoint, use center (0,2(1-b)). The upper endpoint's relative distance is (2b-1)/b<1 for small t; for the horizontal pair the squared normalized distance is
    1/a²+[2(1-b)/b]² = 1-Theta(t)+O(t²)<1.
Reflect for the other vertical endpoint. Moving the parameter in the opposite direction exchanges the roles and gives the two other strict triple fits. The chosen near-reference parameters can be taken in the connected closure interval and approximated by actual allowed members of S, preserving strictness. Fix these actual witnesses.

Now enlarge all four cross extents from one to d>1 sufficiently close to one that the strict triple witnesses persist. Any enclosing ellipse at any permitted parameter would require BOTH horizontal and vertical semiaxes >=d in the reference normalization. Strict opposing monotonicity of a,b makes this impossible: on either side of the reference at least one axis is <=1. Thus no closed full-stock fit, while each proper triple fits an actual permitted ellipse strictly. This proves lower four for any nontrivial connected closure, regardless of whether W' is continuous or whether flat pieces occur elsewhere.

## 4. Strict six lower for every genuine internal gap

Let r_-<r_+ be distinct finite endpoints of a complementary open gap of closure(S), both in the allowed closure with no allowed parameter between. They lie in I or its closure; since there are allowed scales on both sides, a genuine bounded internal gap has both endpoints in the interior of I. Their axes satisfy a_->a_+, b_-<b_+. Choose a middle parameter r_m. All three shapes are genuinely distinct in both coordinate axes.

Use the flat three-point unit-disk obstruction from the companion affine Helly theorem, recalled here. With tiny 0<h<1/16, put
    L=1-h²/64, d=h²/(4L),
    A_1=(-L,0), A_2=(L,0), A_3=(L-d,h).
Every pair distance is <2, but the circumcenter (0,h/4+d²/(2h)) has circumradius >1 and lies strictly inside the triangle. Its positive barycentric weights certify that no closed unit disk contains all three. Deleting any one vertex leaves two points strictly fitting a unit disk with center norm <=h: use center zero for the base pair, midpoint (-d/2,h/2) for A_1,A_3, and (h²,0) for A_2,A_3. The latter case's squared normalized distance is bounded by (1-h²)²+h²<1. The circumcenter squared radius is at least (1-h²/64)²+h²/16>1. Thus both infeasibility and pair fits have physical margins.

Make stock A by transporting this thin horizontal-spread triangle through the metric of the SMALLER horizontal shape a_+ (parameter r_+), and stock B by transporting its 90-degree rotated version through the metric of the SMALLER vertical shape b_- (parameter r_-). Use arbitrarily tiny, independently selected h values. Because the opposing cross-axis gaps are strictly positive, as h tends to zero the A coordinates normalized in the r_- metric lie strictly within the unit disk centered at zero (their limiting horizontal sizes are a_+/a_-<1), and the B coordinates in the r_+ metric do the symmetric thing. At the middle r_m all six similarly lie strictly within its origin-centered ellipse. Fix both h values sufficiently small to have these strict cross-fit and middle-fit margins and ensure that all pair-deletion center motions with norm <=h preserve the opposite cluster's strict fit.

At r_+ the A triangle cannot fit even closed; at r_- the B triangle cannot fit even closed. The full stock's feasible projection for the continuous parameter tubes is a convex interval that contains r_m but excludes both endpoints. It therefore lies wholly inside the forbidden open gap (r_-,r_+): no actual allowed scale can enclose the full stock, even closed. Deleting any A point leaves its two partners and the entire B cluster fitting strictly at r_+; deleting any B point does so at r_-. Since each endpoint belongs to closure(S), sufficiently near actual allowed parameters preserve the corresponding strict five-point witness. Thus all five-point subsets fit a permitted open ellipse, but all six fail even closed. This proves exact six in every disconnected-closure case, with no lower bound on the gap width.

Combining §§1–4 establishes the whole theorem.

## 5. Exact independent weak-concavity controls

A transparent explicit closed missing-scale four-point example shows the exceptional flat-piece phenomenon physically, including its exact resolution. Take W(r)=r+1 and S=(0,+infinity) minus {9/16}. The two fixed stock corners A_+=(1,1), A_-=(-1,-1) are antipodal on every centered permitted ellipse; together they force center zero and only boundary contact, never strict enclosure at ANY parameter. Now add C=(5/3,0), D=(0,-5/4). The exact residual constraints of C,D at center zero are
    (16/9) r-1 <=0,
    -r+9/16 <=0.
Thus the full stock has closed feasible scale exactly 9/16, unavailable, despite the weakly concave flat corridor left by the two antipodal sites. Every three-point subset containing the antipodal pair fits at an allowed parameter on the corresponding side of 9/16, since it imposes only one of these constraints (boundary contact for the pair is necessary). The remaining two triples admit a strict center displacement at the missing reference shape, and therefore a strict actual witness at a neighboring allowed scale; the replay tests them using rational vectors chosen to have positive Q-weighted dot products against all the corresponding boundary corner directions. This example is a minimal four-point CLOSED failure in a dense allowed palette with truly affine W. It also explicitly shows why the strict-convex proof alone cannot address it.

The replay additionally constructs six-point strict gap witnesses for multiple concave opposing laws, including linear W=r+1 with arbitrarily close rational opposing axes and a genuine non-affine piecewise linear concave law. It checks actual rational midpoint parameter fits (no free scale), all six five-point strict endpoint witnesses, and the positive weighted circumcenter certificate against arbitrary centers for the endpoint-obstructing triangle. The gap endpoints themselves are allowed in these finite controls, which suffices for the strict lower independently of the endpoint approximation argument.

Replay exit 0: four strictly opposing gap witnesses, including piecewise-affine concave W and linear W with relative endpoint changes down to 2^-40. There are 144 strict actual five-point/middle-ellipse incidences, 48 normalized triangle barycentric/circumradius/pair-witness controls, and the explicit weak-affine omitted-scale closed four-site obstruction with both other three-site subsets verified strictly at actual neighboring scales and the antipodal-pair triples verified closed at allowed scales. The narrowest gap's triangle height denominator exponent is 41.
