# Simultaneous hit-diameter clearance tail for balls AND halfspaces

This sharpens the independent polynomial hit-diameter guard of 305 section 1 by a logarithmic cost, using a simple physical inscribed-ball comparison and the already published simultaneous radial-clearance theorem 238.

## 1. Exact statement

Let P be any finite stock of N physical labels in R^d, d fixed. Coincident labels are allowed, but consider only queries whose actual trace H has positive physical diameter D=diam(H). Every query is an ordinary open/closed ball with positive finite radius or an affine halfspace. For x in H define inner depth t_Q(x) as its nonnegative Euclidean distance to the actual query boundary. Put

    m_Q^H(x)=t_Q(x)/D,
    n_Q^H(beta)=#{x in H : t_Q(x)>=beta D},   0<beta<=1.

The inner-depth ratio can be larger than one. There exists a single strong guard S of O_d(pN) labels (capped by N) for any 0<p<=1, such that EVERY query Q missed by S satisfies SIMULTANEOUSLY for all 0<beta<=1

    n_Q^H(beta) < C_d p^(-1) [1+ln(1/beta)].                           (1)

The same S handles both range classes and all hit-diameter scales and thresholds. In particular all k-heavy queries with at least alpha of their hits having depth >=beta D, for 0<alpha,beta<=1 and D>0, admit a guard of

    O_d(min{N, (N/(alpha k))[1+ln(1/beta)]})                           (2)

actual labels. There is no condition on the ratio of query radius to D. This is a genuine strengthening of 305's earlier polynomial O(R/(alpha beta^d)) bound, not a dependence on bit height or overall stock aspect ratio.

Input theorem: packet 238, already archived (root fork dot branch) in

    dot-research/abc/T12825-c1-c2-global-relative-radial-clearance-envelope/proof.md

at blob fe6e8df51e6d45814cd7cbe1f2efeeae80ca18f3f7a98b84b83a15e4777ea769, states that for every 0<p<=1 there is one S of O_d(pN) labels such that every missed ordinary ball B(c,r), r>0, satisfies simultaneously for every 0<eta<=1

    #{x in B intersect P : (r-|x-c|)/r >= eta}
        < C_d^0 p^(-1) [1+ln(1/eta)].                                 (3)

This is a true strong-net theorem with greedy cluster partition and one multilevel alteration; it does not assert that selected labels lie in the concentric core. We use precisely its original all-level and all-ordinary-ball quantifiers. The following argument is independent of its proof.

## 2. Physical comparison ball

For any Q with H of positive diameter D, and beta in (0,1], write H_beta for its beta-deep hit labels. We construct a real open ball B' strictly contained in the open version of Q (hence also contained in Q if Q is closed), except that for an original small-radius ball its own open version will suffice, with

    H_beta inside B',
    every x in H_beta has relative radial clearance in B' >= beta^2/20.   (4)

If H_beta is empty there is no condition to verify; (1) is immediate. Otherwise choose any reference hit x0 in H.

First suppose Q=B(c,r) has r<=10D/beta. Choose B' to have the same center/radius and be open. Every x in H_beta is strictly inside this ball because beta D>0. Its radial clearance is t_Q(x)/r >= beta^2/10. The equality r=10D/beta is harmless.

Next suppose Q is a ball of radius r>10D/beta, or is a halfspace. If the reference hit x0 has inner depth at least 2D, choose the open ball B' centered at x0 of radius 2D. It is contained in the open interior of Q even in the boundary-tangent equality case: every point of B' is less than 2D from x0, whereas the distance from x0 to the query boundary is at least 2D. All H fit within D of x0, and thus each H_beta has radial clearance at least 1/2.

In the remaining case x0 has depth t0<2D. For the large-radius original ball x0 cannot equal c. Let u be its nearest sphere boundary point and e=(x0-c)/|x0-c| the outward normal there. For a halfspace, use the orthogonal projection u onto its boundary and its unit outward normal e. In either case x0=u-t0 e and every hit satisfies

    |x-u| <= |x-x0|+|x0-u| <= D+t0 < 3D.                              (5)

The original ball is contained in the halfspace with boundary tangent at u and outward normal e. For every x inside the original ball, if t=-(x-u) dot e is its signed inward distance to this supporting plane, then t>=t_Q(x): indeed
    t=r-(x-c) dot e >= r-|x-c|=t_Q(x).
For an original halfspace equality holds.

Set r'=10D/beta and c'=u-r'e. The open ball B'=B(c',r') is internally tangent to and contained in the open original ball because r'<r and |c-c'|=r-r'. For a halfspace, it is an open tangent ball contained in the open halfspace. The new squared power of x is exactly

    |x-c'|^2-r'^2 = |x-u|^2-2r't.                                    (6)

For x in H_beta, t>=beta D and by (5), the right side is at most 9D^2-20D^2<0. Thus x is strictly inside B', and

    r'-|x-c'|
       = (2r't-|x-u|^2)/(r'+|x-c'|)
       >= t-|x-u|^2/(2r')
       >= beta D-9D^2/(2r')
       >= beta D/2.                                                   (7)

Dividing by r'=10D/beta gives (4). This treats arbitrarily huge radius without any large-coordinate approximation or additive error; all bounds are on actual Euclidean distances.

## 3. A single guard works at all hit-relative clearance levels

Take the SAME strong guard S supplied by the already proved (3). If S misses a ball or halfspace Q, it misses any contained open comparison ball B' above. By (4) and (3),

    n_Q^H(beta) <= n_{B'}(beta^2/20)
       < C_d^0 p^(-1) [1+ln(20/beta^2)]
       <= C_d p^(-1) [1+ln(1/beta)].

The comparison ball may depend on Q and beta, but the guard does not: its input theorem is simultaneous for every ordinary ball and relative radius level. This proves (1) for BOTH range classes at once. For any prescribed alpha,beta,k, choose

    p=min{1,2 C_d [1+ln(1/beta)]/(alpha k)}.

If p=1, select all labels. Otherwise a missed k-heavy query has fewer than alpha k, and hence fewer than alpha |H|, deep labels at level beta. This proves (2).

With coincident labels or closed-query ties the proof still uses actual point locations and label counts, and the comparison open balls never admit a boundary label outside the original trace. The positive D premise is necessary for this formulation; if D=0 and admitted labels lie on the query boundary, the condition t_Q>=beta D is automatic even when every hit has depth zero.

## 4. Full-log hard residual families, not just individual witnesses

Let F be ANY family of actual k-heavy balls with D>0 and hitting number at least c R ln R, R=N/k tending to infinity, c>0 fixed. The same statements also apply to a mixed family of balls and halfspaces when only the depth tail is at issue.

For any positive L_R tending to infinity with L_R=o(ln R), use p=L_R/k, which is eventually <=1 because k>=c ln R (all N labels are a net). Delete from F every query hit by S. The residual family F' has hitting number at least

    tau(F') >= tau(F)-|S| >= c R ln R-O_d(R L_R) = Omega(R ln R).      (8)

Indeed a hitting set for F' together with S hits F. EVERY remaining query Q satisfies simultaneously at all beta

    n_Q^H(beta)/|H| < C_d [1+ln(1/beta)]/L_R.                         (9)

For example take fixed 0<a<b<1, L_R=(ln R)^b, beta_R=exp(-(ln R)^a). Then every remaining query has all but O_d((ln R)^(a-b)) of its actual hit mass within inward physical distance beta_R D of its own boundary. This is a stronger geometric normalization than 238's original query-radius shell: the relative scale is its own actual hit diameter, even for query radii tending to infinity.

Alternatively, let delta in (0,1/2] be fixed. Choose L_R=ell ln R with ell>0 sufficiently small (depending on c,d) so the guard cost O_d(R L_R) is less than c R ln R/4 and p<=1. Put beta_R=R^(-kappa) for sufficiently small positive kappa depending on ell,d,delta, for example kappa=ell delta/(4 C_d). For large R the right side of (9) is at most delta/2. Thus the residual family still requires Omega(R ln R) labels and EVERY member places all but delta/2 of its hits in a boundary shell of thickness R^(-kappa) D.

For d=3, combine this same guard with the quantitative majority-descent/local lift-flat guard of 304 used in 305 section 3. Fix gamma in (0,1/8), let lambda=(ln R)^(-gamma), and use local mass-loss delta/2. Its cost O(delta^(-1) R lambda^(-8) log^2(2/lambda)) is o(R ln R). Delete its hit queries as well. For every residual heavy ball the preceding polynomial-width boundary shell is much thinner than lambda^2 D. Hence the exact own-boundary projection proof of 305 applies with at least 1-delta total retained hit mass. In particular the residual family itself still has hitting number Omega(R ln R), and EVERY one of its queries has the own-sphere circle cover of 305:
* O(log(2/delta)) actual circles contained in its actual sphere boundary, with tube widths O(lambda D);
* O(log(2/delta)) point balls of radius O(lambda D);
* O(lambda^(-2) log(2/delta)) small point balls of radius O(lambda^2 D).

The cover applies to the intersected shallow and local-covered portion of each query. Circles need not be shared by different queries; their own-boundary containment is exact. If desired shrink delta=(ln R)^(-xi), with xi>0 satisfying both xi<b-a and 8gamma+xi<1, using the subpower L_R and beta_R of the first regime. For large R the depth loss in (9) is then less than delta/2, the combined guard cost is still o(R ln R), and this residual full-log family has all but delta mass in its own-boundary carrier cover and in its own superpolylogarithmically thin normalized depth shell. As in 304, its retained normalized s-cover content tends to zero for each s>1.

No assertion is made that these finite approximate circle tubes have the identical range traces of points actually lying on a circle. Nor does this prove that such residual hard families exist at the unrestricted C1 polynomial window or short-bit C2 precision scale; their existence remains the hypothesis of this inverse.

## 5. Scope and replay

The new mechanism is exact containment of one smaller physical comparison ball, with controlled radius relative to the actual HIT diameter and controlled inward clearance of all deep hits. It strengthens both (305) polynomial guard and (238) query-radius depth tail without altering the 238 construction. The independent control tests actual rational-coordinate containment via center distances, physical square powers and exact radical-eliminated relative clearance inequalities, including arbitrarily large original radii, halfspaces, open/closed boundary ties, deep reference and near-boundary cases. No external priority claim or runtime benchmark is made.
