# Hit-diameter inner-depth guard and actual own-boundary carrier inverse

This strengthens packets 301–304 using an independent uniform inner-depth guard. For ordinary three-dimensional balls, the circle carriers of the finite quantitative inverse can be chosen ON THE BOUNDARY OF THE ACTUAL MISSED QUERY, rather than arbitrary nearby circles.

## 1. Universal hit-relative inner-depth guard

Let P be a finite stock of N distinct points in R^d, k>=2, R=N/k, and 0<alpha,beta<=1. For either ordinary balls or affine halfspaces (open or closed), there is a strong guard of size

    O_d(R/(alpha beta^d))                                             (1)

catching every query whose trace H has |H|>=k and for which at least alpha |H| of its hits have physical inner distance to the query boundary at least beta D, where D=diam(H)>0. It is the HIT diameter, not the query radius or diameter of the stock, that appears here.

Use a single fixed ordinary nested dyadic grid of half-open cubes. For a given heavy H, choose a dyadic side L with beta D/(4 sqrt(d)) < L <= beta D/(2 sqrt(d)). In each coordinate its projection has length at most D, and hence meets at most D/L+2 grid intervals; the total number of occupied cubes is at most C_d beta^(-d), for example C_d=(4 sqrt(d)+3)^d. Some cube contains at least alpha beta^d |H|/C_d deep hits. Its entire cube lies strictly inside the query: any point in the cube is at distance at most sqrt(d)L <= beta D/2 from a deep hit. For a ball, triangle inequality gives strict containment, and for a halfspace the signed distance to its boundary is 1-Lipschitz.

Set T=ceil(alpha beta^d k/C_d). If T=1, choose the whole stock; N <= C_d R/(alpha beta^d). Otherwise choose one actual stock label in each inclusion-minimal dyadic cell containing at least T stock labels. Every heavy cell has a minimal heavy descendant: because the finite stock points are distinct, all sufficiently small cells contain at most one label. Any two distinct minimal heavy cells are disjoint, so there are at most N/T. Infinite ancestor chains cause no charge. The deep-hit cube from the preceding paragraph contains at least T actual stock labels, hence contains some selected label. This proves (1). No query-radius restriction, general position, bit-height or lower margin for its remaining hits is needed.

## 2. Normalized physical query boundary and limiting consequence

Normalize a particular missed heavy ball by translating one of its hits to the origin and scaling its hit diameter to 1. Thus every normalized hit x has |x|<=1. The actual normalized ball has center c, radius r>=0, and square power

    F(x)=|x|^2-2 c dot x+d0,     d0=|c|^2-r^2.
    A=sqrt(1+4|c|^2+d0^2),       q(x)=F(x)/A.                          (2)

Here A>=1 and the coefficient vector of q is a unit vector in R^(d+2). For every normalized hit, its nonnegative inner depth t=r-|x-c| satisfies

    r+|x-c| <= 2|c|+sqrt(|d0|)+1 <= 3A,
    -3t <= q(x) = -t(r+|x-c|)/A <= 0.                               (3)

The first bound follows from r^2=|c|^2-d0 and |x|<=1; each of 2|c|, sqrt(|d0|), and 1 is at most A. Consequently any heavy query missed by the guard (1) has at least 1-alpha of its normalized hit mass in the strip -3 beta <= q(x) <= 0, irrespective of its radius or center. Open queries have the strict upper inequality; the closed case is included.

Combining this guard with 303 gives a stronger version of that packet's limiting inverse. Suppose stocks and thresholds satisfy tau_k(P)/R tending to infinity. Choose any sequence of positive alpha_j,beta_j decreasing to zero and finite families of the 303 tolerance guards whose widths tend to zero for every prescribed fixed mass loss, sufficiently slowly that the sum of the linear guard constants and the depth guard constant from (1) is smaller than tau_k(P)/R. More explicitly, use stages j with widths tending to zero, fixed dyadic mass losses through level j, plus alpha_j,beta_j, then use the largest stage among the first finitely many stages whose total fixed constant is smaller than the available ratio; a slowly increasing stage is always possible. Some true heavy query misses every guard in that stage. Normalize its hit law to probability supported in the unit ball. Along a subsequence the hit laws converge weakly to a probability mu there, and the unit coefficient vectors of (2) converge to a unit vector of the same form with nonnegative quadratic coefficient. If q_* is the limiting nonzero polynomial, uniform convergence on the unit ball and (3) imply mu(q_*<0)=mu(q_*>0)=0. Indeed for every positive t, strict sign sets q_*<-t and q_*>t are open; their empirical masses tend to zero by the shallow-hit estimate and the fact that every hit satisfies q<=0. The weak-limit mass on their union is zero.

The limiting zero locus is an actual generalized sphere: a sphere, a point or an affine hyperplane; a constant nonzero form and an empty sphere are ruled out by its probability mass 1. The independent finite-cover and subsequence argument in 303 shows that mu also assigns mass 1 to a countable union of codimension-two spherical/affine carriers and points. In R^3, any circle or line not contained in the limiting generalized sphere meets it in at most two points. Therefore the nonatomic part of mu is carried by countably many actual circles or lines CONTAINED in that SAME generalized sphere. Atoms are allowed. For halfspaces the normalized power is replaced by the signed affine form with unit spatial coefficient, scaled to unit full-coefficient norm; its inner-depth estimate is no weaker. Its limiting zero locus is a plane, and the nonatomic carriers there are lines in dimension three.

This is an existence result for a missed normalized true-query witness along hard sequences, not a claim concerning every heavy query, all stock mass or the topological support of the limiting law.

## 3. Quantitative circle alignment on the actual finite query sphere

Let d=3 and use the same notation as 304. For 0<lambda<=lambda0 with lambda0 a fixed sufficiently small absolute constant, and 0<delta<=1/2, there is a guard of at most

    O(delta^(-1) R lambda^(-8) log^2(2/lambda))                        (4)

actual stock labels. Every missed ordinary ball B with |H|>=k has at least 1-delta of its hit mass covered by:
* O(log(2/delta)) tubes of width C lambda D about true circles each contained in the actual sphere boundary of B;
* O(log(2/delta)) exceptional balls of radius C lambda D (possible degenerate focal-circle carriers);
* O(lambda^(-2) log(2/delta)) small exceptional balls of radius C lambda^2 D.

The centers of these covering regions are arbitrary physical points; only the guard is strong. The constants are universal. The larger exceptional balls may be counted as degenerate circles if convenient. A genuinely finite ordinary ball has no actual line subset of its boundary, so the circle carriers here are stronger than the unconstrained circles/lines of 304.

Use the quantitative guard construction of 304(II) with q=2 and mass-loss parameter delta/2, but apply the weighted cover of 302 directly to the affine two-flat tubes in square-norm lift supplied by 301, BEFORE projecting these tubes to physical circles/lines. The class of affine two-flat tubes in R^4 has bounded VC dimension: for example the squared distance is a sum of squares of two orthonormal affine-normal residuals, a polynomial sign condition of bounded degree in a fixed number of real parameters. Thus the hereditary weighted argument of 302 applies without change. All constants remain fixed. The actual local lifted hits, not only parent lifts, lie within O(lambda^2) of these affine two-flats, because the fine cloud scale of 304 is O(lambda^2) and the squared-norm lift is Lipschitz on the local bounded unit region.

If the majority descent terminates without an early selected cube, all its retained mass already fits in one small exceptional ball and no carrier proof is needed. Otherwise 304's selected cube Q' contains at least 1-delta/4 of original hit mass and its local weighted cover loses at most delta/4 of the remaining mass. All except delta/2 of original hit mass is thus covered by O(log(2/delta)) local lift-plane tubes of width O(lambda^2) and O(lambda^(-2)log(2/delta)) physical exceptional parent cells of the prescribed small scale. The case of fewer than the local parent threshold uses only those cells.

Pass from local cube-normalized physical coordinates p to whole-query coordinates x, where an original hit is the origin and D is the physical unit. Write x=s p+b. Since Q' is contained in the original covering cube of side <=12 D, the similarity parameters satisfy 0<s<=6 sqrt(3) and |b|<=12 sqrt(3). Its corresponding affine map on lifts is

    (p,h) -> (s p+b, s^2 h+2s b dot p+|b|^2).                         (5)

It is invertible for s>0, sends exact affine two-flats to exact affine two-flats, and has universally bounded linear operator norm. Hence the O(lambda^2) lift-tube tolerance is preserved up to a fixed factor in the normalized query coordinates. The small physical parent balls retain radius O(lambda^2).

Add the depth guard (1) with alpha=delta/2 and beta=lambda^2 to this guard. Its cost O(delta^(-1) R lambda^(-6)) is absorbed by (4). For a query missed by the union, take the intersection of the local weighted covered hits and the shallow hits supplied by section 2. Their total mass is at least 1-delta, and each shallow hit satisfies |q(x)|<=3 lambda^2.

In query-normalized R^4 write z=(x,|x|^2). The exact boundary form is

    ell(z)=n dot z+a0,     n=(-2c,1)/A, a0=d0/A.
    |n|^2+a0^2=1.                                                    (6)

If there is even one shallow hit, then |n|>=1/4 for sufficiently small universal lambda0. Otherwise |a0|>sqrt(15)/4 and |z|<=sqrt(2), so |ell(z)|>sqrt(15)/4-sqrt(2)/4>1/2, contrary to |ell(z)|<=3 lambda^2. Therefore orthogonal projection onto the exact boundary hyperplane ell=0 is well-defined with each shallow z moving by at most 12 lambda^2.

For any one of the O(log(2/delta)) lift two-flats A' having associated retained shallow hits, orthogonally project the ENTIRE affine flat A' to ell=0. Its image has dimension at most two. If the image has smaller dimension, extend it to any affine two-flat A'' contained in ell=0 (a three-dimensional hyperplane). For each associated shallow z, let z' be its nearest point in A'. The distance to A'' is at most

    |z-proj_ell(z)| + |proj_ell(z)-proj_ell(z')|
      <= 12 lambda^2 + dist(z,A') = O(lambda^2),                      (7)

using orthogonal nonexpansion. This is an actual affine plane aligned to the precise query, even if the original flat was tilted or nearly vertical.

Now apply the physical carrier reconstruction of 301 section 6 to A'', whose orthonormal normals may be written (u,0) and (a,b_h), a perpendicular to u. Here b_h cannot be zero: if both normals were purely spatial, their span could not contain the exact boundary hyperplane normal n of (6), whose height component is positive. Completion of the square gives the physical plane u dot x=c1 and an algebraic circle in that plane, with signed radius-squared R_c^2. If R_c^2>0 it is a genuine circle lying IN the actual query sphere, because every lift on that simultaneous exact system lies in ell=0. Its radius can be arbitrarily large. The same uniform estimate of 301 shows the associated shallow hits lie within O(lambda) of it, even when the height component b_h is very small: then the radial distance has its large-radius cancellation and is O(lambda^2). If R_c^2 is zero or negative, the very-small-|b_h| case is impossible by the nonempty near-lift condition (see equation (5) of 301), and all associated hits lie in one physical ball of radius O(lambda) about the planar completed-square center. Rescale by D. Empty associated groups are discarded. This proves all parts of the cover asserted above.

As in 304, if tau_k(P)>=c R log R along a sequence with R tending to infinity, one can choose lambda=(log R)^(-gamma) for every fixed 0<gamma<1/8, and either fixed delta or delta=(log R)^(-xi) with xi>0 and 8gamma+xi<1. The guard (4) is o(R log R), so a true missed heavy query exists. Its finite relative mass cover has widths as stated, now with actual boundary alignment. Eg. for every fixed s>1, in normalized unit coordinates the retained s-dimensional cover content is
    O_s(log(2/delta) [lambda^(s-1)+lambda^(2s-2)+lambda^s]),
which tends to zero under the shrinking delta regime; only the usual uniformly bounded length portion of large circles inside a fixed enlarged unit region is used. This is a finite-resolution structural necessity, not an exact trace restriction to the circles, nor a solution of unrestricted C1/C2/C3.

For halfspaces one may use the analogous local robust flat guard of 303 and project directly in physical space onto the exact query plane, obtaining aligned codimension-two flats when that local concentration conclusion applies. The explicit three-dimensional ball exponent here is inherited from 304 and is not automatically a halfspace exponent.

## 4. Scope and independent controls

The new guard (1) needs solely nested heavy-cell leaves; the coefficient normalization and exact boundary projection add genuinely query-aligned structure. All figures concern actual Euclidean balls or halfspaces, not pseudoballs or proxy traces. The earlier finite unaligned circles and weak limits alone would not imply finite own-sphere alignment. The exact independent control checks heavy-leaf selection on rational stocks, actual inner-distance constraints, normalized query power estimates including growing radius, exact projection of arbitrary affine lift flats onto real ball boundaries, a projected-dimension collapse, and both positive and negative squared-radius physical carriers. No outside priority or empirical speed claim is made.
