# Robust overlap geometry of hard actual balls: common-circle pencils and tangent penetration

This packet studies actual INTERSECTIONS within the residual hard query families of 306–308. Multiple near-boundary queries with a substantial common hit spread have a surprisingly rigid normalized coefficient structure: either all their power forms approach one actual circle/line pencil determined by three shared physical hits, or their common shallow hit set collapses to at most two small balls when three coefficient normals remain independent. A separate exact tangent-penetration estimate rules out an arbitrary combination of nearly parallel inward normals, separated tangent scales and abundant spread hits.

These are scoped overlap obstructions, not a claim that a full-log hard family must have large pairwise or triple intersections. A linear-looking geometric hypergraph might evade them; the free original C1 remains open.

## 1. Three separated physical points determine a uniformly conditioned lift kernel

In R³ put Phi(x)=(1,x,|x|²) in R⁵ for physical points |x|<=1. Let x_1,x_2,x_3 have pairwise physical distances >=s>0, with s<=2. The 3-by-5 matrix Phi with rows Phi(x_i) has smallest nonzero singular value at least

    c s²                                                           (1)

for an absolute constant c>0. In particular the rows are independent even if the physical points are collinear.

Here and below singular values are ordinary Euclidean coefficients in the indicated normalized coordinates. To prove (1), bound the distance from Phi(x_i) to the linear span of the other two. Suppose a vector y=A Phi(x_j)+B Phi(x_k) is within Euclidean distance delta of Phi(x_i). If delta is not sufficiently small compared with s, the desired c s² lower follows immediately since s<=2. Otherwise its first coordinate A+B differs from 1 by at most delta, so is nonzero; normalizing y/(A+B) gives the affine lift combination (1-lambda) Phi(x_j)+lambda Phi(x_k), lambda=B/(A+B), within C delta of Phi(x_i). Indeed the original target has bounded norm sqrt(3) and |A+B| is bounded below; the normalization estimate does NOT require A,B individually bounded. Write

    x_bar=(1-lambda)x_j+lambda x_k.

Its spatial difference from x_i is O(delta), hence its norm is bounded (even if lambda is outside [0,1]). The height component also differs from |x_i|² by O(delta). It follows from the exact Euclidean variance identity that

    |lambda(1-lambda)| |x_j-x_k|²
     = |(1-lambda)|x_j|²+lambda|x_k|²-|x_bar|²|
     <= C' delta.                                                  (2)

This equality and bound hold with either sign of lambda(1-lambda). On the other hand, by the actual physical point separation,

    |lambda| |x_j-x_k| >= s-C delta,
    |1-lambda| |x_j-x_k| >= s-C delta.

Their product bounds the left side of (2) below by c s² once delta is sufficiently small relative to s. Thus every such approximation has delta>=c' s², uniformly including collinear triples and nearly collinear triples. Finally for any coefficient vector a in R³ of Euclidean norm one, some coordinate has magnitude >=1/sqrt(3); projecting its row combination orthogonally against the span of the other two rows bounds its norm below by that coordinate magnitude times the just-proved row altitude. This proves (1).

Let W=ker(Phi), a two-dimensional linear subspace of true sphere/plane power coefficients (a,b,d) in dimension five, with evaluation q(x)=a|x|²+b dot x+d (coordinate ordering can be permuted from Phi). It has a concrete exact interpretation:
* If the three physical points are noncollinear, W consists of all sphere/plane forms vanishing on their unique physical circumcircle in their affine plane. Indeed any nonzero quadratic coefficient restricts to a planar isotropic quadratic through those three points, precisely a scalar copy of that unique circle equation; when the coefficient is zero the affine restriction to their plane vanishes identically. Conversely all such forms vanish at the three points. The nullspace dimension two remains true even when the circumcircle radius is very large.
* If the three points are collinear, the restriction of any q in W to their line is a univariate quadratic with three distinct roots, hence identically zero. Its squared-norm coefficient a must be zero. Thus W consists of affine forms vanishing on that LINE (two-dimensional plane pencil), rather than a finite-circle pencil.

If an arbitrary normalized power coefficient vector v has |v dot Phi(x_i)|<=epsilon for all three points, the singular-value bound yields

    dist(v,W) <= C epsilon/s².                                     (3)

This is just orthogonal projection to the kernel of Phi. Thus APPROXIMATE zeros at three physically separated actual points force the entire coefficient vector near one genuine circle/line pencil, with no inverse power of spatial noncollinearity angle. The paraboloid's strict variance identity is essential here.

## 2. A rank-three group restricts actual common shallow hits to two points

Consider a finite collection of actual ordinary balls or halfspaces Q_i with a nonempty common stock hit, write their hit diameters D_i>0, and let L=max_i D_i. Choose one actual common hit as origin and divide all physical lengths by L. All common hits, in fact every hit of every Q_i, now lies in the closed unit ball, since each Q_i contains the chosen origin hit. Normalize the actual coefficients of each Q_i in these new coordinates to a Euclidean unit vector q_i in R⁵ (the actual positive squared-norm coefficient for balls, and zero for halfspaces, are kept with the admitted nonpositive sign).

Let H_shallow consist of actual common hits whose original physical inward depth in EVERY Q_i is at most beta D_i, for 0<beta<=1. The uniform normalized power estimate of 305 gives

    |q_i dot Phi(x)| <= 3 beta                                      (4)

for each normalized x in this common shallow set. For an affine halfspace the bound is no larger, by its normal normalization. This holds even if the query's physical radius tends to infinity; it is exactly why hit-scale normalization was used.

If H_shallow contains three points pairwise physically separated by at least s L before normalization, apply (3) with epsilon=3 beta. Then for EVERY query in the collection, simultaneously,

    dist(q_i, W) <= C beta/s²,                                    (5)

where W is the exact power pencil through THOSE three actual shared points. Thus all normalized query parameters lie close to the same physical circle/line pencil, not just near some arbitrary two-dimensional vector subspace chosen with no geometric meaning. The coefficient subspace may include forms of nonpositive quadratic coefficient, and nearest projection is not asserted to be an admissible physical ball; only the distance to the actual pencil is claimed.

Conversely suppose three query rows q_1,q_2,q_3 of the collection have smallest singular value at least theta>0 as a 3-by-5 matrix. Their common linear kernel V has dimension two. By (4) every Phi(x) of the simultaneous shallow hits has distance <=C beta/theta to V. If this error bound exceeds a fixed small constant the following cover is trivial by increasing its constant, since the normalized stock is in the unit ball. Otherwise orthogonally project Phi(x) to V; its first coordinate is within C beta/theta of 1. Divide by that first coordinate as in section 1, obtaining a vector in V intersect {first coordinate=1} within O(beta/theta) of Phi(x). This intersection is an affine LINE (when V is dimension two and some first coordinate is nonzero), or a smaller affine set in a redundant parametrization. Hence the ordinary square-norm lifts (x,|x|²) lie within delta'=O(beta/theta) of a fixed affine line A in R⁴.

Such lifts can have no three physical points pairwise separated by more than C sqrt(delta'). Here is a direct proof. If three candidate lifts project orthogonally to A, order their scalar projection coordinates t_1<=t_2<=t_3. Equal projection coordinates would already make the corresponding lift distance <=2 delta', impossible for separated physical locations if delta' is small. Otherwise the middle projected point is the convex combination of the two extremes with some lambda in (0,1). Their unprojected lift relation has error <=2 delta'. Its spatial part gives |x_2-[(1-lambda)x_1+lambda x_3]|<=2 delta', and its height part gives the corresponding squared-norm mixture error <=2 delta'. All three physical locations and their convex mixture have norms at most 1. The exact variance identity therefore yields

    lambda(1-lambda)|x_1-x_3|² <=6 delta'.

If both physical distances from x_2 to the extremes were >=s, the spatial approximation gives lambda|x_1-x_3|>=s-2delta' and (1-lambda)|x_1-x_3|>=s-2delta'; hence (s-2delta')²<=6delta'. For s large relative to sqrt(delta') this is impossible. Greedily choose a maximal physically s-separated subset of H_shallow for s=C sqrt(delta'); it has at most two centers and its radius-s balls cover the whole set. This proves the true physical two-point inverse

    H_shallow covered by at most two physical balls of radius
          O(sqrt(beta/theta) L)                                    (6)

in original lengths. The cover centers can be actual common shallow hit labels when nonempty. All estimates are independent of query center/radius magnitudes. They concern the shared SHALLOW points, not all common labels if deep exceptions are unaccounted.

## 3. Application to residual full-log-hard query collections

Suppose an actual family of k-heavy true balls (or halfspaces) on distinct stocks has transversal number >=c_0 R ln R. Use p=ell ln R/k with fixed sufficiently small ell, and the simultaneous depth guard of 306 (or the combined guard 308). Its size is a sufficiently small fixed fraction of c_0 R ln R, so all missed queries still form an Omega(R ln R)-hard residual family. Fix a constant collection size J>=3, and alpha>0. For any fixed desired small delta>0, choose beta=R^(-kappa) with a sufficiently small positive kappa depending on ell,d,delta. The all-level tail in 306 bounds the NUMBER, not just the fraction, of labels deeper than beta D_i in every remaining query by delta k for large R. Indeed Cp^(-1)(1+ln(1/beta))<=delta k when kappa is chosen small and R large. Take delta<=alpha/(2J).

Therefore any J of the remaining true queries with at least alpha k actual common hit labels have at least alpha k/2 simultaneously shallow common labels, by simply deleting their J sets of deep exceptions. Choose one actual common origin and L=max D_i as above. Either that shared shallow stock is physically concentrated in the two small regions from (6) whenever some three normalized query rows have conditioning theta; or whenever the shared shallow points include three separated locations, the whole collection obeys the common exact pencil proximity (5). In particular at fixed nonzero physical separation relative to L and beta=R^(-kappa), all query power coefficients approach a common coaxial circle/line pencil at an explicit polynomial rate. The statements retain meaningful dependence on s,theta and beta if those parameters themselves vary.

This is NOT an assertion that all hard residual queries have high common intersections, nor that all their actual hits lie exactly on the pencil's circle. Exact pencil query families do have simple strong linear nets in their two-dimensional coefficient coordinates (they are homogeneous halfspace angular traces on two feature coordinates), but an approximate coefficient pencil with arbitrarily small physical sign margins cannot be replaced by that exact family without further work. No such replacement is made here.

## 4. Exact tangent-penetration estimate for two actual spheres

The preceding rank argument concerns shared shallow labels. There is also a useful obstruction to two query balls with nearly parallel normals at a shared hit but appreciably different tangent scales.

Let B_i=B(c_i,r_i) be actual balls containing an actual common label x. Write

    d_i=|c_i-x|>0,   t_i=r_i-d_i>=0,   n_i=(c_i-x)/d_i.

Assume t_1<=d_1 and t_2<=d_2 (both centers are not too close to x relative to radii). Suppose d_2>=(1+sigma)d_1 with sigma>0, and let s0=sigma/(1+sigma) in (0,1). Let K be any subset of B_1's actual hit labels at physical distances >=rho>0 from x. Assume

    t_1 <= s0 rho²/(16 d_1),     |n_2-n_1| <= s0 rho/(8d_1).         (7)

Then EVERY label y in K is strictly inside B_2, with true inward depth at least

    t_{B_2}(y) >= s0 |y-x|²/(8 d_1) >= s0 rho²/(8d_1).               (8)

Proof by exact power. Write Delta=y-x; because y in the actual first ball,

    n_1 dot Delta >= |Delta|²/(2d_1) - t_1 - t_1²/(2d_1).

Subtract the possible angular error |n_2-n_1||Delta| and |Delta|²/(2d_2). The result is

    n_2 dot Delta - |Delta|²/(2d_2)
       >= (1/(2d_1)-1/(2d_2))|Delta|²
                           - (t_1+t_1²/(2d_1))
                           - |n_2-n_1| |Delta|
       >= s0 |Delta|²/(4d_1).                                      (9)

The last inequality uses d_2>=(1+sigma)d_1, t_1<=d_1, (7) and |Delta|>=rho; bounding the t_1 term by 2t_1 costs at most s0|Delta|²/(8d_1), and the angular term at most the same. The actual B_2 signed power at x is <=0, so the physical power at y satisfies

    -F_2(y) >= 2d_2 (n_2 dot Delta-|Delta|²/(2d_2)) >0.

Therefore y is strictly inside B_2. Its actual inward depth is -F_2(y)/(r_2+|y-c_2|), at least (d_2/r_2) times the left side of (9). Because t_2<=d_2 we have d_2/r_2>=1/2. This proves (8). No claim that the entire first ball is contained in the second is needed, and absolute normal differences are measured in actual physical unit directions.

As a special exact case, if two distinct globally empty balls have a shared admitted boundary label x and each has another boundary label, they cannot have the same physical inward normal at x. For equal inward directions and zero depths, their centers lie on the same inward ray. Unequal radii make the smaller sphere lie strictly inside the larger except at the tangent x, by (8) or elementary internal tangency, contradicting its other contact being outside the larger's OPEN interior. Equal radii make the balls identical. This exact fact is familiar tangent geometry; (8) is its quantitative approximate analogue for finite stock hits.

## 5. Consequence for hard family radii and normals on shared spread portions

Return to a residual family missed by the guard 308 with p=ell ln R/k as above. Suppose two of its actual balls admit the shared-hit configuration (7) and let D_1 be the diameter of the first ball's whole actual hit set. If K has at least two labels its diameter is at most D_1. Every label in K lies deep inside B_2 by (8), so apply 308's arbitrary-subset depth tail from 306 to the now-common hit subset K, at relative local depth min{1,s0 rho²/(8d_1 D_1)}. This gives

    |K| < (C/p)[1+ln^+(8d_1 D_1/(s0 rho²))],                       (10)

where ln^+ means max{0,ln}. A zero- or one-label K is harmless by increasing the constant. This bound is on actual B_2 labels, because the penetration (8) explicitly forced them to be inside.

In particular if at least alpha k labels of B_1 lie at distance >=rho from the shared x with some fixed alpha>0, then on a full-log residual family its configuration (7) must obey, for a suitable fixed c>0,

    s0 rho²/(d_1 D_1) <= C' R^(-c alpha).                            (11)

Indeed (10) implies its logarithm term is at least (p alpha k/C)-1, growing as a fixed multiple of alpha ln R. If the ratio in (11) were >= a fixed constant the tail would instead be O(1/p)=o(k). Thus for bounded relative radius d_1/D_1, a shared shallow point from which a fixed positive fraction of the first hit stock is a fixed relative distance away, nearly parallel inward normals and a fixed separated tangent radius ratio cannot coexist in the prescribed residual family. If the first hit stock is nearly atomic around the shared point, or its query radius greatly exceeds hit diameter, or the radii/normals are at finer scales than (7), this conclusion may not apply. We keep those possibilities open.

Equations (5)–(6) and (8)–(11) are complementary geometry: widely shared, spread shallow labels force near-circle/line query pencils; nearly nested tangent directions with distinct radial scales would instead force too many shared labels deep INSIDE one query, which the universal clearance guard rules out. Neither argument assumes a global palette, a fixed curve/surface support, nor a minimum determinant of the whole stock.

## 6. Independent controls and scope

The exact rational replay checks the lift altitude estimate on arbitrarily near-collinear and exactly collinear physical triples, actual physical circumcircle/line coefficient kernels, the approximate rank/pencil inference on rational controls, and the actual sphere tangent-penetration sign/depth inequality with shared physical labels and small angular tilt. The approximate linear algebra proof and actual depth tail arguments above establish the uniform results; the replay is not an empirical substitute.

No general C1/C2/C3 closure, external priority claim, or assumption that hard trace families have large common overlap is made. These are actual conditional overlap restrictions within the residual hard family.
