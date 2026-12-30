# A fixed near-circle smooth positive-curvature convex body with infinite circular-trace VC dimension

## Theorem and scope

There exists one fixed compact strictly convex planar body K with positive C-infinity curvature, containing the origin, whose rotated copies about the origin shatter circle stocks of arbitrarily large size on the **same unit circle**. In particular, for each n>=2 an explicit rational n-point circle stock P_n has every one of its 2^n subsets realized by a rotation of this one K, with strictly included or strictly excluded labels. Its exact strong heavy-trace transversal number at any threshold 1<=k<=n is

    n-k+1.

Thus for k=floor(n/2), the ratio R=n/k remains bounded but the strong net size is unbounded. One can choose K arbitrarily close to the disk in any prescribed finite collection of C^r radial-function norms, and its radial function even in **any prescribed Gevrey class of order s>1**. This complements the finite circle-component theorem for definable/analytic families: mere smoothness and strict positive curvature do not suffice for the uniform strong bound.

This is **not** a counterexample to the finite weak cap-width law. All rotations here contain the center, so their weak piercing number is one. The example rules out the unrestricted uniform circular-run/strong-net argument, even at one fixed shape and for just rotations, not the possibility of another weak-net upper. No historical priority is claimed.

## 1. True smooth radial construction with disjoint finite code banks

For n>=2 put

    M_n=n 2^n,  tau_n=4^(-n-2),
    eta_n=tau_n/[8(M_n+1)],
    A_n=2 arctan(tau_n),  delta_n=2 arctan(eta_n).

For x in [0,1] we use x<=2 arctan(x)<=2x. Place M_n center angles

    c_{n,l}=A_n+l delta_n,  1<=l<=M_n.

The open support interval about center c_{n,l} has radius delta_n/4. Adjacent supports are disjoint. The entire nth bank lies in

    [tau_n, 2 tau_n+2(M_n+1)eta_n]
      = [tau_n,(9/4)tau_n].

Because tau_(n+1)=tau_n/4, these closed bounding intervals for different banks are pairwise disjoint and accumulate only at angle 0. All lie in the small positive angular part of a single circle chart. There are no identifications modulo 2pi.

List all 2^n binary words of length n in any fixed order (lexicographic, say), assigning its ith sign sigma_{n,j,i} in {-1,+1} to the center l=jn+i, where 0<=j<2^n, 1<=i<=n.

Let the standard real smooth bump be

    beta(x)=exp(1-1/(1-x²)) if |x|<1, and 0 otherwise.

It has beta(0)=1, is supported on [-1,1], and all derivatives vanish at both endpoints. Choose c=10^(-6) and a_n=c eta_n^(n+2). Define the radial function on the circle by

    rho(theta)=1 + sum_{n>=2} sum_{j,i}
      sigma_{n,j,i} a_n beta(4(theta-c_{n,jn+i})/delta_n).

At most one summand is nonzero at any angle. At angle 0 all summands vanish, and the function continues periodically by 1 outside the small chart. Every derivative of order r on nth support differs from that of 1 by at most

    a_n (4/delta_n)^r ||beta^(r)||_infty
       <= c 4^r ||beta^(r)|| eta_n^(n+2-r).

For each fixed r, as n->infinity this is o(tau_n), since eta_n<=tau_n<1 and n+2-r grows without bound. In particular every derivative on the punctured chart tends to zero for the perturbation, and its difference quotient relative to angle 0 also tends to zero because theta>=tau_n on the support. Induction over r proves that the extension at 0 is C-infinity with all perturbation derivatives zero there. All other endpoints are smooth because the bump is flat. The construction defines one fixed rho, not a shape depending on which stock is later queried.

## 2. Strict positive curvature and convexity, quantitatively

Write psi=rho-1. With z=(1-x²)^(-1), on the bump interior z>=1 and beta=exp(1-z). We have |beta'|<=2 z² exp(1-z)<=8/e<4. Also

    |beta''| <= (4 z^4+2 z²+8 z³) exp(1-z) < 200.

The last bound follows by taking the maximum of each term at z=4,2,3 respectively, and even the crude e>2 suffices. Therefore

    |psi|<=c, |psi'|<=16c, |psi''|<=3200c.

For example on bank n the exact stronger derivative caps are 16 a_n/eta_n and 3200 a_n/eta_n². The polar boundary curve gamma(theta)=rho(theta)(cos theta,sin theta) is simple, regular, and

    det(gamma',gamma'') = rho²+2(rho')²-rho rho''
      >= (1-c)² - (1+c)3200 c > 0.

This is the strictly positive curvature numerator. For completeness the tangent-angle lift equals theta+arg(rho'+i rho), with the latter continuous and in (0,pi). Its derivative is positive by that determinant and its total turn is exactly 2pi. Along each linear-functional direction the boundary projection has precisely one maximum and one minimum; each point's outward normal uniquely supports the curve. Consequently the curve bounds a strictly convex body (the closed radial interior agrees with its convex hull, since these supporting points and the center determine each radial outermost point). The origin lies in its interior. Its smooth boundary curvature is strictly positive everywhere.

Reducing c preserves all signs below and can make any prescribed finite set of C^r radial seminorms arbitrarily small. Indeed for fixed r only finitely many small n require separate estimates, while the bounds for large n tend to zero. This is a genuine near-circle smooth example.

## 3. Exact rotations, actual rational stocks and all strict traces

For rational t let

    z(t)=((1-t²)/(1+t²), 2t/(1+t²))

regarded also as a unit complex number; its argument is 2 arctan(t) for our positive t. The actual rational stock is

    P_n={z(eta_n)^i : 1<=i<=n}.

All labels are distinct on the unit circle, since their angles i delta_n span strictly less than the n-bank arc, in turn less than 2pi. For each word j consider the rotation

    R_(n,j) = [ z(tau_n) z(eta_n)^(j n) ]^(-1).

These rotations are rational orthogonal transformations (complex multiplication by a rational unit point). In the unrotated K coordinates, the stock point indexed i becomes

    R_(n,j)^(-1) z(eta_n)^i
       = z(tau_n) z(eta_n)^(jn+i),

whose angle is exactly c_{n,jn+i} and radial distance exactly 1. At that angle precisely its own bump contributes, with beta(0)=1. The radial boundary is 1+sigma_{n,j,i} a_n. Thus that point is in the **strict interior** of R_(n,j)K if sigma=+1, and strictly outside if sigma=-1. All words are realized, with no use of boundary ties or approximated membership. This proves infinite VC dimension for the rotation family of this fixed K, despite the strict convexity and curvature.

All k-subsets occur, so any strong set missing k stock points fails on their actual trace. Conversely every n-k+1-label subset must hit every trace with at least k labels, including every rotation outside the chosen codewords. This proves the exact strong number for every threshold k. A common weak piercing point is origin, so no weak-net lower follows from this construction.

## 4. Optional sharper regularity distinction: every nonanalytic Gevrey order s>1

The proof can take rho Gevrey-s for any fixed s>1, meaning uniform circle derivative bounds C^(r+1)(r!)^s. Here is a self-contained modification. Set s0=(1+s)/2, t=s-s0>0, alpha=1/(s0-1). Use instead the bump

    beta_alpha(x)=exp(1-(1-x²)^(-alpha)) for |x|<1, otherwise 0.

Its derivatives satisfy ||beta_alpha^(r)|| <= C_alpha^(r+1)(r!)^(1+1/alpha). To see this on the interior, at real x with d=1-|x| use a complex disk of radius c_alpha d about x. For c_alpha sufficiently small, 1-z² throughout that disk has magnitude comparable to d and argument so small that Re((1-z²)^(-alpha)) >= c'_alpha d^(-alpha), using the branch positive on the real segment. Cauchy's derivative bound gives

    |beta_alpha^(r)(x)| <= C r! (c_alpha d)^(-r) exp(-c'_alpha d^(-alpha)).

Optimizing over d>0 gives at most C_alpha^(r+1)(r!)^(1+1/alpha): use the maximum of u^(r/alpha)e^(-c'_alpha u) at u=r/(alpha c'_alpha) and r!>=(r/e)^r. For each fixed r the unoptimized expression also tends to zero at endpoints faster than any power of d, establishing smooth flat extension there. The order is s0 by definition of alpha.

Take amplitudes

    a_n=c exp(-eta_n^(-1/t))

instead of powers; the center signs remain strict. For every r,

    sup_{eta>0} eta^(-r) exp(-eta^(-1/t)) <= C_t^r (r!)^t,

by the same one-variable maximization. Thus the kth derivative of the overall perturbation (with delta_n>=eta_n and disjoint supports) has uniform bound c C^(r+1)(r!)^(s0+t)=c C^(r+1)(r!)^s. Exponential decay also makes the difference quotients at the accumulating angle 0 vanish for each fixed derivative, as before. Choose c sufficiently small for positive curvature. The curve theta -> rho(theta)(cos theta,sin theta) is then a Gevrey-s regular parametrization (Leibniz and the derivative bounds for trigonometric functions suffice). This establishes the nonanalytic Gevrey extension; the actual finite replay below uses the simpler rational amplitudes of sections 1–3. The boundary remains nonanalytic: the perturbation is flat at 0 but not identically zero in any neighborhood there.

## 5. Independent controls

The exact replay constructs rational directions via a tangent-half-angle addition recurrence, independently of complex multiplication used for the tested rotation and stock. At every actual inverse-rotated label it verifies equality to the assigned direction; radius is then exactly 1+/-a_n, with rational a_n. It checks pairwise disjoint angular window bounds and rational curvature lower bounds through n=64. For all words on stocks n=2,...,6 it verifies every strict real incidence, unit norm, adjacent angular ordering, and enumerates all heavy-family strong transversals at every integer threshold. These finite banks all belong to the same infinitely banked body above. They are independent actual controls, not substitutes for the infinite-scale proof.
