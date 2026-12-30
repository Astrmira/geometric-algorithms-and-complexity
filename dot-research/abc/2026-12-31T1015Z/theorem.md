# C4: common transverse ordering, chain-cover collision obstruction, and double-bundle transition law

This strengthens the cluster-envelope capacity theorem through an invariant independent of the metric. In conjunction with generic linear collision-envelope equality, it constrains actual intercluster pair coverage of sufficiently small generic fixed linear collision families. It does not classify projection ties or higher-order degenerations.

## Common transverse chain
Let two distinct masters \(p,q\) have \(d=q-p\), and let \(J(x,y)=(-y,x)\). For any SPD matrix \(Q\), the old p-q bisector can be parameterized as \(c(t)=(p+q)/2+tJQd\). The identity \(QJQ=(\det Q)J\) gives
\[
Q(c(t)-p)=Qd/2+t(\det Q)Jd,\qquad
Q(c(t)-q)=-Qd/2+t(\det Q)Jd.
\]
Consequently the slope in \(t\) of every first-order support line of an offset \(u\) in either cluster is \((\det Q)(Jd\cdot u)\), independent of the metric up to the same positive factor. As \(t\) increases, the slopes of successive upper-envelope winners are nondecreasing. Thus the strict first-order pairs visible on the old facet form a chain in the **same product of transverse projection orders**, for every SPD metric, whether it is coaxial with another or not. Tied projections can be identified with a single projection value; the same chain assertion remains valid for the projected value pairs.

If \(s\) and \(t\) are the numbers of distinct \(Jd\)-projection values in the two clusters, their full projected-pair product has an antichain of size \(\min(s,t)\). Each metric contributes at most one chain, so \(M\) metrics covering all literal intercluster pairs by the strict first-order mechanism necessarily satisfy \(\min(s,t)\le M\). In generic offsets all these projections are distinct for every master pair (only finitely many linear equalities must be avoided). Applying prior generic linear collision-envelope equality, any such actual two-metric complete family has **at most one cluster of size at least 3**. This excludes generic fixed-linear 4+4, 3+5, 3+3+2, 4+3+1 at eight points, among others. Also any two non-singleton clusters must have their old master pair present in both metrics (a single chain cannot cover even a 2-by-2 product); in the 2+2+2+2 pattern all four masters' six edges must be present in each old metric, requiring the noncollinear master K4 to have one interior point in the triangle of the others.

## Double-bundle transition identity
Suppose both clusters consist of two offsets and have distinct transverse projections. Orient their difference vectors \(u,v\) so \(Jd\cdot u,Jd\cdot v>0\), with the smaller projection denoted index 1. The two upper-envelope switch parameters are
\[
t_p(Q)=-\frac{d^TQu}{2\det Q\,(Jd\cdot u)},\qquad
t_q(Q)=+\frac{d^TQv}{2\det Q\,(Jd\cdot v)}.
\]
The incomparable pairs (1,2) and (2,1) require opposite strict switch orders; to cover all four cross pairs across two metrics, the switch order must reverse (and the required open intervals must be on the old strict facets). In particular
\[
t_q-t_p=\frac{d^TQ\left(u/(Jd\cdot u)+v/(Jd\cdot v)\right)}{2\det Q}
\]
must have opposite signs in the two metrics. Its numerator is **linear in Q**. This exact extra necessary condition can test multi-double collision bundles directly. It does not assert sufficiency absent the old-facet interval conditions and the internal pair checks.

## Fixed-master contrast obstruction for four double clusters
Work in the midpoint Euclidean coordinates of two coaxial endpoints, whose forms up to positive scalar factors can be written \(\operatorname{diag}(g,1)\) and \(\operatorname{diag}(1,g)\), where \(g\) is the relative frame contrast. For projective split directions \(\omega_p,\omega_q\), write \(\phi_u=\omega_p-\arg d,\phi_v=\omega_q-\arg d\) after choosing representatives with positive transverse projections. Set \(\alpha=\cot\phi_u,\beta=\cot\phi_v\). Decompose \(u/(Jd\cdot u)=(Jd+\alpha d)/\|d\|^2\), and likewise for \(v\). Switch-order reversal therefore requires \(\alpha+\beta\) between the two values \(-2 d^TQJd/(d^TQd)\). For either diagonal endpoint their absolute values are at most \((g-1)/\sqrt g\), by the weighted AM-GM inequality \(gx^2+y^2\ge2\sqrt g|xy|\), or directly maximizing \(2(g-1)|xy|/(gx^2+y^2)\). Thus with \(\kappa=(g-1)/\sqrt g\),
\[
|\sin(\omega_p+\omega_q-2\arg d)| =
|\alpha+\beta|\,|\sin\phi_u\sin\phi_v|\le\kappa.
\]
This holds for every master pair of a 2+2+2+2 complete generic collision.

Write the four noncollinear distinct midpoint master coordinates as complex numbers \(z_i\), and form the three nonzero complex products
\[
A=(z_1-z_0)(z_3-z_2),\quad B=(z_2-z_0)(z_3-z_1),\quad C=(z_3-z_0)(z_2-z_1).
\]
Eliminating the four split-direction sums between two pairings, and using the elementary sine triangle inequality repeatedly, gives
\[
\eta:=\max_{D,E\in\{A,B,C\}}|\sin(2(\arg D-\arg E))|\le4\kappa.
\]
For rational masters, every term is exactly rational in absolute value: \(2|\operatorname{Re}(D\overline E)\operatorname{Im}(D\overline E)|/(|D|^2|E|^2)\).

The Plücker identity \(A-B+C=0\) shows that \(\eta=0\) forces all three products onto one complex line (their pairwise arguments can differ only by multiples of \(\pi/2\); a single nonzero perpendicular term cannot sum to zero with the others). Hence their cross ratios are real and the four masters are concyclic or collinear. Neither is possible for a nondegenerate planar K4 with one strictly interior master. Therefore **every fixed such midpoint master stock** has positive \(\eta\), and any complete generic four-double collision family on it requires
\[
g\ \ge\ \left(\frac{\eta/4+\sqrt{4+(\eta/4)^2}}2\right)^2>1.
\]
This is a quantitative fixed-stock necessary condition, not a universal constant: master configurations themselves may vary or degenerate, and neither this bound nor switch-order reversal alone proves an eight-point optimum. The midpoint stock is held fixed for this statement.

## Replay
The exact control reconstructs strict old-facet envelopes on 99 generic two-metric master/offset banks, verifies 834 nonempty old facet winner chains and 1,969 pairwise same-order checks, and directly checks 138 antichain exclusions when both transverse projection counts are at least three. A further 334 rational SPD tests verify the exact two-switch determinant identity. All operations are integer/rational. The proof is independent of these finite controls.
