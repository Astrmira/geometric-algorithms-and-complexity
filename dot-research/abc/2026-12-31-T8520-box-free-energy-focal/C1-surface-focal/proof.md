# C1: On a smooth 2D patch, residual heavy true balls must concentrate on focal contacts

This gives a geometric reduction of the low-dimensional rectifiable-law conjecture. It is specifically about the geometry of **actual** ordinary spherical power on the curved sample support (not replacing a curved patch by planar disk traces). It also gives a linear theorem for no-focal-contact radius/center families, including small physical radii.

## Setup and statements

Let \(D\) be a fixed nondegenerate compact rectangle in \(\mathbb R^2\), and \(X:D\to\mathbb R^3\) an injective \(C^2\) embedded chart, extending as a regular \(C^2\) chart to a neighborhood of \(D\). Let the sampling probability be \(X_*[w(u)\,du]\), where \(0<m\le w(u)\le M_w<\infty\) almost everywhere on all \(D\), and let iid labels \(P_N\) have these parameter coordinates. Since the chart is regular on compact \(D\), this assumption is equivalent to density bounded above and below relative to its induced surface area. No algebraicity is assumed. Arbitrary measurable proper subdomains with density holes are *not* needed for this first result; that is a later extension.

For a real sphere center \(c\), radius \(r\ge0\), normalize its power by
\[
 a=(1+|c|^2)^{-1/2},\quad b=ac,\quad d=a(|c|^2-r^2),\qquad
 F(u)=a|X(u)|^2-2b\cdot X(u)+d. \tag{1}
\]
Thus \(a^2+|b|^2=1,a>0\), and \(F(u)=a(|X(u)-c|^2-r^2)\); the usual open or closed ball is exactly \(F<0\) or \(F\le0\). The normalized infinity limits have \(a=0\), not an artificial truncation to bounded centers.

For each fixed \(\lambda>0\) there exist constants \(A_\lambda,C_\lambda>0\) depending only on chart, density bounds and \(\lambda\), and a positive scale constant \(e_\lambda\), with the following property. For \(R=N/k\ge1\), put \(h=e_\lambda R^{-1/2}\). There is a set of actual selected labels \(H_{N,k,\lambda}\), of expected size at most \(A_\lambda R\), such that every \(k\)-heavy ordinary ball missed by it contains at least \(k/2\) labels \(p=X(u)\) satisfying **simultaneously**
\[
 |\nabla F(u)|_\infty\le C_\lambda h,\quad
 -C_\lambda h^2\le F(u)\le0,\quad
 \sigma_{\min}(\nabla^2 F(u))\le\lambda. \tag{2}
\]
For open balls the zero endpoint is irrelevant. Almost surely on a shared infinite sample, for all sufficiently large prefixes and every threshold \(1\le k\le N\), the chosen sets can be taken of size at most \(A_\lambda R\) (increase the constant). This is an actual partial net with a focal necessary condition; it is not a full net for all balls.

There is also a deterministic measure version. For each \(R\ge1\) a set of at most \(A_\lambda R\) actual support points hits every ball of probability mass at least \(1/R\), except possibly balls with at least \(1/(2R)\) probability mass of parameters obeying (2).

**No-focal closure corollary.** Suppose an allowed real ball family has the following property: in the closure of its normalized parameters \((a,b,d)\), on \(D\), there is no exact contact
\[
 F(u)=0,\quad \nabla F(u)=0,\quad \det\nabla^2 F(u)=0. \tag{3}
\]
The closure includes \(a=0\) halfspace limits if present. Then that family's actual strong nets have measure and expected size \(O(R)\), and almost surely size \(O(R)\) simultaneously on all thresholds of all eventual iid prefixes. In particular any fixed allowed radius upper bound strictly below the smallest absolute local radius of curvature suffices, with arbitrary centers. A radius table bounded away from the signed focal radii on the whole patch also suffices. The corollary does not assert a matching lower bound for arbitrary restricted radii.

## Actual inward-power lemmas

The Hessians of \(F\) on \(D\) are uniformly bounded in operator norm by some \(L\ge1\), for all normalized \(a,b,d\), because \(a,b\) are bounded, \(d\) disappears in derivatives, and \(X\) is fixed \(C^2\). They are also uniformly equicontinuous. Fix \(C=100 L\) (any larger constant works below). Use the half-open parameter squares of side \(h\).

Suppose \(u\) is in the ball and lies at least \(5h\) from the boundary of \(D\). If \(g=|\nabla F(u)|_\infty>20Lh\), select a coordinate of maximal absolute derivative and move by \(3h\) in its opposite direction to \(v\). Every \(x\) of the cell containing \(v\) satisfies
\[
 \nabla F(u)\cdot(x-u)\le -3hg+2hg=-hg,\qquad
 |x-u|^2\le17h^2 .
\]
Its segment from \(u\) remains in convex \(D\). Taylor's inequality gives \(F(x)\le F(u)-hg+(17/2)Lh^2<0\). The entire cell is therefore **strictly** inside the real ball, is fully contained in \(D\), and has index within 4 of the cell of \(u\). (Here index distance is sup norm.) If \(g\le20Lh\) but \(F(u)<-100Lh^2\), the cell of \(u\) itself is strictly inside by the same Taylor bound, since its linear change is at most \(40Lh^2\) and quadratic change at most \(Lh^2\). Thus, if neither inward cell can provide a grid hit, \(u\) must satisfy \(|\nabla F(u)|_\infty\le Ch\) and \(-Ch^2\le F(u)\le0\).

There is also a uniform inverse-gradient localization at nonfocal points. Partition \(D\) into finitely many rectangles of diameter at most \(\delta_\lambda\), so that within each, every normalized Hessian varies by at most \(\lambda/2\) in operator norm. This uses uniform continuity, and the partition is fixed before \(R\) and the query. Consider each macrocell containing a point \(u_0\) with \(|\nabla F(u_0)|_\infty\le Ch\) and \(\sigma_{\min}(\nabla^2F(u_0))>\lambda\). For any \(u\) in the same macrocell,
\[
 |\nabla F(u)-\nabla F(u_0)|\ge
 |\nabla^2 F(u_0)(u-u_0)|-\tfrac12\lambda|u-u_0|
 \ge \tfrac12\lambda|u-u_0|.
\]
This is the integral derivative along a segment, not a claim that indefinite Hessians are positive. If \(u\) is also a low-gradient point, \(|u-u_0|\le4\sqrt2 Ch/\lambda\). Hence all nonfocal low-gradient points lie in a union of at most \(Q_\lambda\) ordinary grid cells of side \(h\), with fixed finite \(Q_\lambda\) independent of query and \(R\); simply cover the \(O_\lambda(h)\)-diameter disk per macrocell. No critical-point count of the chart itself is assumed.

## Measure net and sampled partial net

Choose \(e_\lambda>0\) so small that \(M_w h^2\le1/(32Q_\lambda R)\) (decrease it if needed to make the preceding grid construction convenient). For measure nets, put one support point in every full grid cell in \(D\), costing \(O_\lambda(R)\) since \(D\) is compact. Its density is bounded below on \(D\), so every full cell has positive probability. Add a fixed-VC ball net of the restricted boundary strip \({\rm dist}(u,\partial D)<5h\), at absolute probability threshold \(1/(4R)\). Its mass is \(O(h)\), and its generic cost \(O(Rh\ln(2+R))=O_\lambda(R)\). A missed heavy ball has boundary-strip mass \(<1/(4R)\), and all other hits obey the low-gradient/near-boundary conditions by the inward-power lemma. The nonfocal portion of these hits lies in at most \(Q_\lambda\) grid cells, of total probability at most \(1/(32R)<1/(4R)\). Therefore at least \(1/(2R)\) mass is focal as claimed.

For sampled labels choose one actual representative from each occupied full grid cell. Let \(t=\lceil k/(4Q_\lambda)\rceil\). Declare a grid cell crowded when its total sampled occupancy is at least \(t\). A label with parameter at distance at least \(5h\) from \(\partial D\) is exceptional when its own cell is crowded or a full grid cell within index-distance 4 is empty. Buy **every** such exceptional label. For each fixed label conditional on its parameter, the count of other labels in its cell is binomial of mean at most \(k/(32Q_\lambda)\). For \(k\ge8Q_\lambda\), its crowd condition requires at least \(t-1\ge k/(8Q_\lambda)\) other labels. Each tested neighboring full cell has mass at least \(m h^2=c_\lambda/R\), and hence conditional emptiness probability at most \(e^{-c_\lambda k/2}\) for \(N\ge2\). At most \(9^2\) neighbors are tested. Chernoff and union, enlarging constants for small \(k,N\), yield an exceptional probability at most \(B_\lambda e^{-b_\lambda k}\) for any actual label; the expected total \(T\) is therefore at most \(B_\lambda N e^{-b_\lambda k}=O_\lambda(R)\).

Also add a strong net at absolute threshold \(\lceil k/4\rceil\) on the sampled boundary-strip substock of size \(m_B\), with cost \(O((m_B/k)\ln(2+R))\), zero if the threshold exceeds its size. Its expected size is \(O(Rh\ln(2+R))=O_\lambda(R)\). This chooses only actual labels. Every missed heavy ball contains fewer than \(k/4\) labels from the strip (integer rounding causes no problem), and none of the exceptions. All remaining hits therefore have low gradient, near-zero power, and uncrowded own cell. Their nonfocal portion can occupy at most \(Q_\lambda\) cells; its count is \(\le Q_\lambda(t-1)<k/4\). This proves (2) for at least half the heavy labels.

For almost-sure simultaneous size control, the exceptional-count statistic changes by \(O_\lambda(k)\) per replacement. Indeed in a cell its contribution is its interior-label count \(n_I\) times the indicator of crowding by the total count \(n\), or a neighboring full empty cell. A single replacement changes at most two count cells directly. Crossing the crowd threshold changes contribution by at most \(t\), since \(n_I\le n\), and an emptiness flag change affects at most \(9^2\) neighbor cells, only when their own crowd flag is false, so each change has at most \(t-1\) contributing interior labels. The same bounded-count argument applies if the two affected counts and flags are updated together. McDiarmid at deviation \(R=N/k\) gives upper-tail probability at most \(\exp[-c_\lambda N/k^4]\). Union over all \(k\le D_\lambda\ln N\) is summable across prefixes, for any fixed \(D_\lambda\). For larger thresholds, directly union the conditional per-label exponential tails above, over \(N\) labels and \(N\) thresholds, choosing \(D_\lambda\) sufficiently large. Hence \(T=O_\lambda(R)\) eventually almost surely across all thresholds. For the boundary labels, \(m_B\) is binomial of mean \(O(Nh)\); for all large \(R\) the mean is at most \(N/(4\ln(2+R))\). Chernoff at \(N/\ln(2+R)\), union and Borel–Cantelli yield \(m_B=O(N/\ln(2+R))\) simultaneously for all \(N,k\) sufficiently large. For bounded \(R\) use the universal strong net and conclude directly after increasing \(A_\lambda\). This proves the almost-sure claim. The sample proof does not require a common purchased order across thresholds.

## Physical focal interpretation and closure away from focal radii

Suppose at a parameter \(u\), \(G=(X_i\cdot X_j)_{ij}\) is the positive definite metric matrix, \(n\) a local unit normal, \(II=(n\cdot X_{ij})_{ij}\), and \(\kappa_1,\kappa_2\) the eigenvalues of the shape operator \(G^{-1}II\). At an exact stationary contact, \(b-aX(u)=t'n\). The genuine normalized Hessian is then
\[
 H=2(aG-t'II),\qquad
 \det H=4\det G\,(a-t'\kappa_1)(a-t'\kappa_2). \tag{4}
\]
For \(a>0\), \(t'=a t\), where the center is \(X(u)+t n\), \(|t|=r\). Thus loss of Hessian rank is exactly at a **signed focal radius** \(1/\kappa_i\). At \(a=0\), exact tangent halfspace contact has \(|t'|=1\), and degeneracy is zero principal curvature. The sign of \(n\) changes both \(t'\) and the principal curvatures and not their products.

For an actual residual focal hit in (2), the tangential component \(v_T\) of \(b-aX(u)\) has length \(O(h)\) by regularity of \(G\) and the small gradient, so set \(t'=(b-aX)\cdot n\). The actual Hessian differs from \(2(aG-t'II)\) by \(O(h)\) in operator norm. Since congruence by \(G^{-1/2}\) is uniformly well-conditioned on the compact chart,
\[
 \min_i |a-t'\kappa_i(u)|\le C_{\rm chart}(\lambda+h).
 \tag{5}
\]
Moreover multiplying the power \(F=a(|X-c|^2-r^2)\) by \(a\), and using \(|v_T|=O(h)\), gives \(|(ar)^2-t'^2|=O(h^2)\); hence \(|ar-|t'||=O(h)\). This is properly normalized even if radii are unbounded; it does not divide by arbitrarily small \(a\) to claim absolute radius closeness. Thus (2) concentrates actual heavy labels near a genuinely spherical focal contact, or a normalized near-flat infinity contact, with quantitative direction and power information.

Under the no-focal hypothesis (3), compactness gives \(\lambda>0,\gamma>0\) such that any allowed query with \(|F|\le\gamma\) and \(|\nabla F|\le\gamma\) on \(D\) has \(\sigma_{\min}H>2\lambda\). For otherwise extract \(u,a,b\) using compactness; \(d\) is then also bounded from the small power condition, and one obtains a normalized-closure counterexample to (3). For sufficiently large \(R\), the two small conditions in (2) are inside the \(\gamma\) window and contradict that Hessian bound. For remaining bounded \(R\) use universal ball nets. This proves the corollary. In particular, if \(r\le r_0\) and \(r_0\sup_{u,i}|\kappa_i(u)|<1\), center positions of near contacts are bounded by compactness and finite radius; exact contacts have \(a>0\) and each factor in (4) nonzero. The same argument applies to any fixed compact positive radius table with uniform separation from focal values across \(D\). Very large physical radii require careful inclusion of the \(a=0\) limits and are not generally covered.

This filtration is meaningful for unrestricted balls: after \(O_\lambda(R)\) purchases the only heavy residual families have most actual hits near focal contacts and near their true sphere boundary. It leaves those families open. In particular, principal directions can vary and a near-focal trace can be very thin; no approximation by fixed planar rectangles has been assumed.

## Exact local controls

check.js uses actual quadratic graph charts and true sphere centers/radii on rational parameter grids. It verifies the inward-power rule with exact integer squared-distance comparisons on the chosen cell's subpoints, and a conservative exact algebraic Hessian entry/operator bound valid throughout the rectangle. It also evaluates the exact stationary tangent-center Hessian identity, including positive and negative signed offsets and degenerate cases. These are independent local arithmetic checks, not proof of the statistical tail or of the unrestricted focal concentration sufficiency.
