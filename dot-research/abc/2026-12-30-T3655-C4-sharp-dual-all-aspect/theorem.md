# Uniform polynomial-aspect local geometry, and sharp dual strong nets for truly congruent ellipses

## 1. Theorem

There are absolute constants c,C>0 such that for every K>=2, all pairs of geometrically distinct congruent planar ellipses with semiaxes (kappa,1), 1<kappa<=K, obey the following local exclusion at physical arclength delta_K=c K^(-C). Three distinct boundary intersection points in an arc of length at most delta_K on the first ellipse, enumerated in either arc direction, cannot have the first two in one closed principal-normal quadrant sign on the first ellipse and the last two in the same quadrant sign on the second ellipse. The sign is sign(sin 2phi) for outward normal angle phi in the ellipse's own principal frame; endpoints are admitted in either adjacent sign. The signs are invariant under flipping both axes. This stronger quantitative statement controls kappa approaching one as well as kappa growing.

Consequently a generic finite family of n genuinely congruent ellipses of common axis ratio kappa has hereditary union complexity at most O((2+kappa)^C n) with absolute constants. Combining this with the established shallow-cell packing and repair theorem and the independent HS transpose lower (../c4_dual_congruent_ellipse_HS) gives the SHARP **dual strong net** order
    Theta(R log(2+min{kappa,R})),    R=1/epsilon>=1,
with absolute constants, for the worst finite ground family of congruent ellipses at any prescribed common aspect kappa>=1. This is not a weak-net theorem. The prior primal reweighting result also has a uniform linear constant for all common kappa in [1,K] at each fixed K, but the matching logarithmic dependence of the primal upper when kappa grows is not asserted here.

## 2. Polynomial bookkeeping convention and curvature normalization

The proof below writes P=P(K) for an absolute polynomial in K with nonnegative coefficients, allowed to enlarge finitely many times. Every P bound is obtained by explicit additions/products, inequalities with polynomially bounded inverses, or derivatives of the displayed formulas on bounded-slope charts. No P depends on the particular kappa, root spacings or delta. We select delta<=1/P(K) or delta_P<=1/P(K)^2 for finitely many such polynomials. This is equivalent to delta<=c K^(-C) for some absolute c,C, since K>=2. In the integrating-factor step below, first enforce P delta<=1 so the exponential factor is at most e, not exponential in K.

For semiaxes (kappa,1) the physical curvature as a function of outward body normal phi is
    k(phi) = (1+t cos² phi)^(3/2)/(1+t),  t=kappa²-1>0.
Define H(phi)=(k(phi)-1)/t; this normalized shape deviation stays smooth even as t tends to zero. The exact formula
    H'(phi) = -3/(2 kappa²) sqrt(1+t cos² phi) sin(2phi)
gives |H'| >= (3/(2K²)) |sin 2phi| and, at each axis phi0=j pi/2,
    H'(phi0)=0,  |H''(phi0)|=3 sqrt(1+t cos² phi0)/kappa² >=3/K².
The functions H,H',H'',H''' have absolute polynomial bounds in K uniformly in t>0: for H itself use the t-integral of the derivative of (1+t cos² phi)^(3/2)/(1+t), whose denominator stays >=1; for the derivatives use the displayed H' formula and 1<=sqrt(1+t cos² phi)<=K. The curvature k and its first three derivatives are polynomially bounded, and 1/K²<=k<=K, directly from the formula. At kappa=1 separate disk geometry applies (distinct disks at most two intersections), so we never divide by t=0.

Strict monotonicity of H on each closed normal quadrant is quantitative. For alpha,beta in the same quadrant modulo pi,
    |H(alpha)-H(beta)| >= c0 K^(-2) |alpha-beta|²    (lifts in the same quadrant).
Indeed the integral of |sin2phi| on a length d interval inside the quadrant is at least sin² d >= (2d/pi)². After the appropriate reflection in the axes this follows from integral_x^(x+d) sin2phi dphi=sin d sin(2x+d)>=sin² d for 0<=x<=x+d<=pi/2. Thus small curvature differences in the same intrinsic sign distinguish relative orientations even arbitrarily close to circles.

## 3. Quantitative local graph and exact ODE, before aligning the frames

Suppose three distinct intersections p1,p2,p3 have arclength span <=delta on A, with the forbidden same-sign condition. The physical point distances are <=delta. The second ellipse's affine inverse normalization to its eccentric unit circle has operator norm <=1, so all three preimages there have chord distances <=delta. For delta<1/10 they lie in one eccentric circular arc of angular span <=4delta, hence on a B arc of physical arclength <=4K delta. Along the A and B arcs all normal directions vary by at most K delta and 4K² delta respectively, using max curvature K.

Take the first curve's tangent at its middle crossing as horizontal, upward normal pointing outside A. The line chord through the extreme A points is within K delta (as an unoriented line) of that tangent, by integrating the unit tangent along the A arc. All tangents on the short B arc are within 4K² delta of the same chord line: the chord joining those two points is the integral of tangents along the corresponding B subarc, and the small angular span confines that integral to the same cone, after choosing a direction. Thus for delta<=1/P(K) both arcs are graphs on the common interval I=[x1,x3] of the extreme x coordinates. They contain the three crossings in the same x order, reversed together if necessary. Their slopes have absolute value <=P delta<=1. If B's normal points down there, its graph is strictly convex and A's strictly concave, so their difference has strictly negative second derivative, impossible for three distinct zeros. Otherwise both are upper graphs, written f_A,f_B. Put g=f_A-f_B, p=f_A', h=x3-x1<=delta. Their curvature graph equations give
    phi_A(x)=phi(p(x)),   phi_B(x)=phi(p(x)-g'(x)),
where phi(z) is the physical outward normal angle relative to A's body's principal axis computed from slope z (a fixed angular offset plus atan z), and B's relative body normal angle is phi_B(x)-Delta, Delta the relative principal rotation modulo pi. Then
    g''=A(x) g'+t B(x),
    A(x)=-integral_0^1 dF_Delta/dz(p-u g') du,
    F_Delta(z)=(1+z²)^(3/2) k(phi(z)-Delta),
    B(x)=(1+p²)^(3/2)[H(phi_A(x)-Delta)-H(phi_A(x))].
This follows by subtracting f_i''=-(1+f_i'^2)^(3/2)k(relative normal_i) and using the fundamental theorem of calculus. The functions A,B,B' are bounded by P(K), uniformly in Delta; for B' use |p'|<=2sqrt(2)K and |phi_A'|<=sqrt(2)K, from the graph equations. The normal derivative satisfies
    1/K² <= |phi_A'| = sqrt(1+p²) k(phi_A) <=sqrt(2)K,
and the same two bounds hold in B; both are negative derivatives. Also |phi_A''|,|phi_B''|<=P by differentiating this exact formula. All bounds hold on I, without a lower bound on individual root gaps.

By Rolle, g' vanishes somewhere in I; solve its first-order linear ODE using an integrating factor over distance <=h. With P h<=1,
    sup_I |g'| <= e t h sup_I |B| <= P t h.
Rolle again gives g''(x*)=0 for some x* in I. The ODE yields |B(x*)|<=P h, and the Lipschitz bound on B gives |B(x2)|<=P h at the middle crossing x2. Divide by (1+p²)^(3/2)>=1. Since phi_B(x2)-phi_A(x2)=O(|g'(x2)|) with derivative of atan <=1, t<=K², and the H derivative is polynomially bounded, we have
    |H(phi_A(x2))-H(phi_B(x2)-Delta)|<=P delta.
At this middle crossing both body-relative normals are in the same closed quadrant sign. Reduce both modulo pi into the same closed quadrant. Section 2's inverse bound implies their chosen lifts differ by <=P sqrt(delta). Their physical normals differ by <=|g'(x2)|<=P delta. Therefore we may lift the relative rotation Delta modulo pi with
    |Delta|<=P sqrt(delta).
This is the quantitative alignment step; it does not infer orientation alignment from absolute closeness of matrices near a repeated eigenvalue. Taking Delta modulo pi leaves all formulas unchanged. If Delta=0, the distinct congruent ellipses are translates, and subtracting their equally oriented defining quadratics gives a line containing all intersections, at most two, impossible. Thus Delta !=0.

## 4. Refined ODE, critical axis, and uniform quadratic error

Rewrite B by the fundamental theorem of calculus:
    g''=A g'+t Delta B1,
    B1=-(1+p²)^(3/2) integral_0^1 H'(phi_A-u Delta) du.
Again |B1|<=P. Rolle and the integrating-factor argument now give sup|g'|<=P t |Delta| h sup|B1| and |B1(x*)|<=P h at a zero of g''. Comparing the integral at x* to H'(phi_A(x2)) via the uniform derivative bounds, |phi_A'|<=P and |Delta|<=P sqrt(delta), yields
    |H'(phi_A(x2))|<=P sqrt(delta).
The explicit lower bound from Section 2 gives a nearest critical axis phi0=j pi/2 with |phi_A(x2)-phi0|<=P sqrt(delta), because the absolute sine bounds the distance to its nearby zero linearly over a half-quadrant. On I the same is true by the normal derivative bound. Define
    W=|Delta|+max_I |phi_A-phi0|<=P sqrt(delta).
Both body-relative normal functions are within P sqrt(delta) of phi0, choosing compatible lifts; this also follows from the slope comparison and the alignment bound. Their common quadrant sign at the specified roots therefore corresponds to the same side of phi0 in both body frames, for sufficiently small polynomial delta. Both relative normal functions are strictly monotone in the same x direction. The first-two/last-two hypothesis implies all three roots in at least one frame lie on the chosen side (if the side points in the enumeration direction the first A root suffices, otherwise the last B root suffices). If needed exchange the bodies now, retain the physical chart, change Delta's sign and angular offset accordingly, and use this all-three frame as A. The same P bounds, W<=P sqrt(delta), ODE and derivative comparisons hold after exchange; on I both slopes remain <=1. In particular h<=2K²W by the lower bound on |phi_A'|.

Since H'(phi0)=0, sup|B1|<=P W and hence
    sup|g'|<=P t |Delta| h W.
Write a0=(1+p(x2)²)^(3/2) and b0=H''(phi0), with |b0|>=3/K². By the H''' bound, for every x in I and 0<=u<=1,
    H'(phi_A(x)-u Delta) = b0(phi_A(x)-phi0-u Delta) + error,  |error|<=P W².
The curvature prefactor (1+p²)^(3/2) differs from a0 by <=P h; its product with the linear term costs <=P h W<=P W². The term A g'/(t Delta) is also <=P h W<=P W². Consequently
    | g''/(t Delta) - c1(phi_A-phi0-Delta/2) | <=P W²,
    c1=-a0 b0,  |c1|>=3/K².                        (*)

Let xbar=(x1+x2+x3)/3 and phibar=(phi_A(x1)+phi_A(x2)+phi_A(x3))/3. By the polynomial second derivative bound and h<=2K²W,
    |phi_A(x)-phibar-phi_A'(xbar)(x-xbar)|<=P W².
For the cubic polynomial whose second derivative is the corresponding linear approximation to the right of (*), the second divided difference at the three roots equals c1 (phibar-phi0-Delta/2)/2, since the divided difference of x² is 1 and that of x³ is x1+x2+x3. The difference between this cubic and g/(t Delta) has second derivative bounded by P W². By the generalized mean-value inequality for the second divided difference, its error at these three distinct nodes is <=P W²/2, even for arbitrarily unequal root gaps. Since g vanishes at the three nodes, divide by |c1|>=3/K² to conclude
    |phibar-phi0-Delta/2|<=P W².                     (**)

## 5. Quantitative ordered-normal contradiction

Let e=+1 or -1 be the sign into the chosen common quadrant side. In the all-three frame put x_i^*=e(phi_A(x_i)-phi0)>=0 and m=(sum x_i^*)/3. By monotonicity max_I |phi_A-phi0|<=3m, so W<=|Delta|+3m. Shrink the polynomial delta until P W<=1/100, permissible from W<=P sqrt(delta) and finitely many polynomial estimates. With d=e Delta!=0, (**) implies
    |m-d/2| <= (|d|+3m)/100.
If d<0 this is impossible. If d>0 it gives
    (49/103)d <= m <= (51/97)d,
in particular m>0 and d>1.9m.

In the second frame y_i^*=e(phi_B(x_i)-Delta-phi0) has mean
    m-d+O(P t |Delta| h W).
Here the angular difference phi_B-phi_A is bounded by |g'| via atan, so the stated error follows from the refined ODE. Shrink delta again until the error in that mean is <=d/100, using t<=K² and h,W<=P sqrt(delta). Hence its mean is at most m-.99d < -.88m. At least two y_i^* are nonnegative from the initial pattern. Sort the all-three signed distances in increasing order; the other-frame signed distances are in the same order since both normal-angle derivatives are negative. Thus y_1^*<=-2.64m and
    sum_i(y_i^*-y_1^*) >=5.28m.
On the other hand the ratio of the magnitudes of the two normal derivatives is <=1+P(|Delta|+sup|g'|)<=1+P sqrt(delta). This follows explicitly from |phi_i'|=sqrt(1+f_i'^2) k(relative normal_i), polynomial curvature derivative and |phi_A'|>=1/K². Shrink delta so the ratio is <=3/2. Integration along the ordered roots then gives
    sum_i(y_i^*-y_1^*) <= 1.5 sum_i(x_i^*-x_1^*) <= 4.5m.
Contradiction. All shrinkages in Sections 2–5 are finitely many inequalities of the form P(K)delta<=constant or P(K)sqrt(delta)<=constant with positive absolute constants. This proves the claimed polynomial threshold for all kappa in (1,K], even near circular degeneracy. A pair of identical ellipses is excluded from the local lemma, as it cannot have any exclusive sign alternation and makes no distinct boundary contribution.

## 6. Polynomial hereditary union and resulting sharp dual order

For generic congruent ellipses normalizing minor radius to 1 and taking K=max(2,kappa), every irregular pair (four proper boundary intersections) contains a common disk of radius r/4, r=1/K. Indeed at any boundary point p each ellipse has an interior tangent disk of radius r: in its own centered principal coordinates, Q=diag(kappa^-2,1), maximum eigenvalue 1 and ||Qp||>=1/kappa. Any displacement v inside the disk tangent at p satisfies n·v<=-||v||²/(2r) for outward normal n=Qp/||Qp||. Expanding the quadratic gives 2(Qp)·v+v^TQv <= (1-||Qp||/r)||v||²<=0. At least one of the four convex-intersection corners has angle between the two outward normals <=pi/2 by total exterior turn 2pi. The two tangent disk centers at that corner therefore have distance <=sqrt(2)r and the disk at their midpoint with radius r(1-1/sqrt(2))>r/4 is contained in both bodies.

Use a square grid of pitch r/16; for each grid point q group the ellipses containing the ball B(q,r/8) strictly. Every irregular pair belongs to at least one such group (choose q near the above common-disk center). Each ellipse belongs to O(K^4) groups, by its radius K and pitch. In a group all ellipses contain the same fixed-radius ball around q; polar angular derivative along boundary arclength equals the distance from q to tangent line divided by squared distance from q to boundary point, so lies between (r/8)/(4K²)=1/(32K³) and 8K. The group's normal-color arcs split by the principal quadrants, by a common polar cut and into pieces of arclength <=delta_K/(1024K^4), yielding only O(poly(K)) labels per member. If the compressed radial winner projection onto one sign contained ABAB, there are three distinct sign-changing intersections between the four strict winners of the actual full radial functions; first two lie in A's selected short arc, last two in B's. Their total polar span is bounded by the sum of the two arc spans. The derivative ratio <=256K^4 puts all three into a single A arc of length <=delta_K. Sections 2–5 forbid this. Thus the same-sign projection is order-two DS, linear in its number of labels; same-body separate arc labels have disjoint polar interiors and cannot alternate. The full word is order four (distinct conics intersect at at most four distinct points). The run-state scan with two colors splits the full word into as many segments as the sum of the two compressed projection lengths; each segment uses only two active labels, hence at most five letters. The full group's envelope is O(poly(K) times group members).

Every globally exposed irregular vertex is exposed in a group containing its two defining members, so summing over O(K^4) memberships per member bounds these vertices by O(poly(K)n). The standard Pach–Sharir regular-vertex estimate, already used in ../c4_exact_congruent_linear, bounds regular exposed crossings by twice the irregular plus O(n). This yields the claimed hereditary generic union bound, sufficient for all finite strict incidence tables. Degenerate finite open/closed query traces are represented by one query per trace, then strictified by arbitrarily small common radius scaling of every ground ellipse (shrink for open, expand for closed) followed by tiny generic translations of the ellipses; all finite prescribed incidences survive, both axes remain common and aspect unchanged. Thus the generic union estimate indeed controls the finite trace problem with boundary ties.

Apply the exact shallow trace count, VC packing projection and sampling/repair theorem in ../c4_equal_area_rotating_ellipses/theorem.md §3: with hereditary union n Phi(n), dual strong size O(R[1+log Phi(C'R)]), constants absolute here because pairwise intersection bound 4 and dual quadratic-coefficient VC dimension are absolute. Our Phi is constant in n and at most poly(K), so the dual upper is O(R log(2+kappa)); the ordinary finite VC net independently gives O(R log(2+R)). Taking their minimum proves the uniform logarithmic upper asserted in Section 1. The transposed HS construction in ../c4_dual_congruent_ellipse_HS supplies its matching lower for all large min(kappa,R). For bounded min, disjoint ellipses provide floor(R) singleton-heavy ranges and the linear lower, covering all remaining parameters up to absolute constants.

For the primal uniform-linear statement at fixed K use the existing congruent-body primal marking/reweighting proof in ../c4_exact_congruent_linear §4 or ../c4_smooth_congruent_nondegenerate_curvature_linear §4. Center-bin geometry, slopes, common radii and chart count can all use K, and the short strip length now uses delta_K independent of kappa. Its full-counted-exclusivity same-color ABAB exclusion is precisely the new polynomial lemma. Thus every dependence of its guard/reweighting constants is uniformly bounded for common kappa in [1,K]. This does NOT claim polynomial-aspect dependence for that much larger primal constant, and does not claim a uniform O(R log kappa) primal upper from linear union complexity alone.

## 7. Exact controls

replay.py includes independent rational normalized-curvature derivative and secant tests for near-circle gaps to 10^-20 and aspects 2,20,1000. It also uses exact rational physical congruent conic pairs, exact Sturm real root isolation and real sign classifications in both frames, including asymmetrical triples. These controls are not the proof of the positive polynomial threshold; Sections 2–5 give the actual uniform quantitative argument. There are 40 true clustered triples from 80 stocks, including six mixed-sign cases, 210 exact normalized derivative values and 4,305 exact radical secants and quadrant inverse checks. The exact transposed lower control is separate in ../c4_dual_congruent_ellipse_HS.
