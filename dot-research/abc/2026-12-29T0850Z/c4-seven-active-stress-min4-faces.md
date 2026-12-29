# Stronger stress-core obstruction: at least four distinct empty faces, not merely four active rows

This strengthens `c4-seven-active-stress-core.md` and the small-support observation in `c4-seven-active-stress-min4.md`. Any nondegenerate local minimizer of the strict two-metric full-pair ratio with g>1 must support a nonnegative equilibrium stress involving at least four **distinct active empty circumellipses** across its two metrics. An arbitrary number of different crossing constraints on one, two, or three faces cannot suffice. No new numerical global lower bound is claimed.

Group the nonnegative active-row stress multipliers by geometric empty circumellipse E and its metric Q. At a site i on E, set

    mu(E,i)= sum of lambda_j sigma_j c_(j,i) over the group's rows containing i.

The signed affine cofactors in a four-point circuit always satisfy sum_i c_i=0 and sum_i c_i p_i=0, regardless of determinant sign convention. Consequently each group's resultant mu is an affine dependence on its face sites. The combined radial force from that group at i is mu(E,i)(2Q p_i−alpha_E), with alpha_E fixed for its common ellipse.

If a group has any positive row multiplier, its resultant mu is nonzero: otherwise the explicit convex hinge lifting from `c4-seven-active-stress-min4.md` (extend its selected noncrossing chords to a polygon triangulation) realizes all of its weighted active constraints strictly to first order via radial height displacements, contradicting their proposed zero resultant. Since no three sites are collinear, any nonzero affine dependence has at least four nonzero coefficients. Thus each stress-loaded ellipse has a **load support of at least four sites**. At a loaded site, radial gradients are nonzero, so equilibrium requires that the site belongs to at least two distinct face load supports. A site loaded by exactly two faces requires their normals to be parallel, i.e. the two conics tangent at that site.

For two distinct same-metric faces, at most two shared physical sites are possible and tangency at a shared point forbids any other intersection (common affine metric normalization yields circles). For two different-metric faces, if they share k distinct physical sites and are tangent at t of them, then k+t≤4: restrict one ellipse equation to the other normalized unit circle, producing a nonzero real trigonometric polynomial of degree at most two; ordinary intersections are distinct roots, tangencies repeated roots, hence at most four counting multiplicity. It is enough below to count *loaded* shared sites; uncounted intersections can only strengthen the restrictions.

## Exclude up to three distinct faces

One loaded face is impossible because every nonzero loaded site would have load degree one.

For two faces, their nonzero load supports must be identical (every loaded site must occur in both), with at least four shared sites. At each of these sites the two faces would have to be tangent, contradicting the intersection restriction.

Suppose exactly three distinct faces A,B,C are stress-loaded. By pigeonhole let A and B use the same metric. Denote x the number of sites in all three load supports, and y_AB,y_AC,y_BC the numbers in exactly those two supports. These exhaust the loaded sites (no degree one). Each face support has size at least four, in particular

    x+y_AB+y_AC ≥ 4,
    x+y_AB+y_BC ≥ 4.

Since A,B are distinct same-metric circles, their shared loaded sites satisfy x+y_AB≤2. If y_AB>0, every such degree-two site must be a tangency, so in fact x=0 and y_AB=1. The other two metric-pair intersection bounds give

    x+2 y_AC ≤ 4,   x+2 y_BC ≤ 4.

These remain valid even if all three faces have the same metric, since a same-metric circle pair obeys the weaker general conic multiplicity bound as well. Now if y_AB=0, x≤2 and

    |support(A)|=x+y_AC ≤ x+(4−x)/2=(4+x)/2≤3,

contradiction. If y_AB>0, x=0,y_AB=1, so |support(A)|≤1+2=3, contradiction again. Hence at least four distinct active empty ellipses are necessary.

This is strictly stronger than the earlier minimum of four active determinant rows: many rows on one Delaunay cocircular face still count as just one face, and the proof works even with affine-load cancellations between those rows. In seven-site general position, each empty face with a nontrivial active convex quartet needs at least two triangles in any triangulation of its polygon. Each metric has at most nine triangles total (seven points and at least three hull vertices), hence at most four such faces. The search for a nondegenerate global minimum can restrict attention to incidence patterns with four to eight distinct loaded empty faces and the additional shared-site/tangency and equilibrium constraints. The next combinatorial classification is still genuinely open; a collision limit can bypass this entire nondegenerate stress argument.
