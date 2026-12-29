# Metric-by-metric second-moment closure of active geometric stress

This analytic necessary condition complements the stress-face atlas and signed force-cone classification of nondegenerate local minima. It does not by itself establish a larger global bound.

Normalize the endpoint metrics to Q1=I and Q2=diag(g,g^(-1)) with g>1, as in `c4-seven-active-stress-core.md`. Group positive active row multipliers by their metric. Let mu(E,i) be the signed affine load at site i from a loaded empty quadrilateral E, as in `c4-seven-active-stress-min4-faces.md`. Each group has sum_i mu(E,i)=0 and sum_i mu(E,i) p_i=0. Define its symmetric second-moment matrix

    M_E = sum_i mu(E,i) p_i p_i^T.

For m=1,2 put M_m=sum_{E in metric m} M_E. At an active empty face Q_m(p_i)=alpha_E dot p_i + beta_E, so tr(Q_m M_E)=0 by the affine load dependencies. The vertex equilibrium condition from the nonnegative local-extremum alternative states

    sum_{E containing i} mu(E,i)(2 Q_m p_i − alpha_E)=0.

Multiply by p_i^T, sum over sites, and use the affine dependencies to eliminate the alpha_E terms. This gives the exact matrix identity

    Q1 M_1 + Q2 M_2 = 0.

Since M_1 and M_2 are symmetric, Q2 M_2 must be symmetric as well. Equivalently M_2 commutes with Q2. Its two distinct positive eigenvalues force M_2 to be diagonal in the common principal basis, and so M_1 is diagonal too. Tracing the active metric equations yields

    M_2=diag(a,−g² a),    M_1=diag(−g a,g a).

The g-derivative part of the nonnegative equilibrium-stress alternative gives tr(Q2' M_2)≥0. But Q2'=diag(1,−g^(-2)), hence tr(Q2' M_2)=2a and a≥0.

Thus **the cross moments cancel separately within each endpoint metric**, not merely in their combined sum. This is a new direct geometric coupling for the earlier incidence candidates.

## Direction form of each quadrilateral moment

At the crossing of e and f, let e be the winning diagonal in its face metric and f the losing one. The affine circuit consists, up to a positive scalar, of the barycentric weights at the crossing on f minus those on e. Consequently

    M_E = c [ beta(1−beta) f f^T − alpha(1−alpha) e e^T ],   c>0,

where alpha,beta in (0,1) are the two crossing parameters and e,f denote the chord vectors. The common-crossing-point contribution cancels. At cocircularity the two weighted metric squared lengths are equal. In the Euclidean coordinate system of this face metric, with L_m the positive diagonal transformation satisfying Q_m=L_m^T L_m, write the transformed unit direction vectors as a_e,a_f and the common positive weighted squared length as t. Then

    L_m M_E L_m^T = c t (a_f a_f^T − a_e a_e^T).

The cross-moment sign is therefore exactly the sign of sin(2 theta_f)−sin(2 theta_e), measured relative to the common metric principal axes in the endpoint's Euclidean system. Equivalently it is the sign of

    cos(theta_e+theta_f) sin(theta_f−theta_e).

Positive diagonal scaling preserves whether an off-diagonal entry is positive, negative or zero. The positive stress row weights thus imply that **within each loaded metric family there must be an active face with cross-moment ≥0 and one with cross-moment ≤0** (the same face can satisfy both if its moment is zero). If all faces of one metric have strictly same-sign cross moments, that candidate cannot be a nondegenerate local minimum.

The old chart variables can express this condition after introducing/restoring the common axis. Let the normalized mean-chart principal angle be phi, with A=2phi. In endpoint m the vertical-aligning frame differs by its recovered rotation, so its axis angle is phi minus the same endpoint rotation constant used in the displacement inequalities. If endpoint coordinates are x_e^(m),x_f^(m), the cosine test has argument π[x_e^(m)+x_f^(m)−A_m], where A_m is twice that restored endpoint axis. Relative angular order determines the sign of the sine factor. Split the cosine sign into its finite closed half-periods: the necessary "one nonnegative and one nonpositive face" condition is a finite disjunction of linear inequalities in the endpoint chart, its rotation and the common axis. Add to any existing loaded-face candidate and common-axis chart. On boundary limits all such signs must be treated weakly; an active equality in both metrics can have zero ratio or cross-moment gap, so a strict phase margin must not be assumed.

This supplies an exact additional constraint on active nondegenerate minimizers, useful alongside the circle-arc equalities for active faces and the incidence atlas. It is not a condition on arbitrary strict realizations away from an extremum, not an exclusion of collision limits, and not yet a complete certificate for any larger global ratio.
