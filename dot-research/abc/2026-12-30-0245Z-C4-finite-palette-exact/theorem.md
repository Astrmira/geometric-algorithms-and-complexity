# Exact approximate enclosing Helly number for any fixed finite orientation palette at sufficiently small enlargement

Fix d>=2, eccentricity 0<a<b, and a nonempty finite set S of m *distinct actual axis lines* in RP^(d-1). Bodies are translates of Q_u=aI+(b-a)uu^T unit ellipsoids. Then there exists epsilon_0>0 depending on S,a,b,d such that for every 0<epsilon<epsilon_0,

    H_epsilon(S) = (d+1)m.

This is an exact leading integer value for a fixed finite palette, refining the preceding packing-order results. It does not extend the same uniform threshold epsilon_0 to palettes with arbitrarily close axes, nor claim this value for infinite palettes.

## Upper

If the full stock fails every actual allowed body enlarged by 1+epsilon, for each of the m metrics its minimum enclosing squared radius exceeds (1+epsilon)^2. In that metric, a subset of at most d+1 active sites has exactly the same minimum enclosing radius (the minimal center lies in their convex hull; Caratheodory). The union of all these supports has at most (d+1)m sites and cannot fit any unexpanded actual ellipse/ellipsoid. This is the contrapositive upper, for all epsilon>=0.

## Lower: separated near-antipodal simplices, one for each actual axis

For axis i, in its own Euclidean frame (isometry under Q_i^{1/2}), choose a unit axial vector e0 corresponding to its b-eigenline. Pick d unit vectors w_1,...,w_d in e0^perp forming a nondegenerate simplex with origin strictly inside their convex hull. For a small positive alpha, form d+1 unit points

    z_0=e0,
    z_j=-cos(alpha)e0+sin(alpha)w_j  (j=1,...,d).

They are affinely independent and origin is strictly inside their convex hull: take positive weights of the w_j with zero mean, then assign weight cos(alpha)/(1+cos(alpha)) to z_0 and their normalized weights divided by 1+cos(alpha) to the other vertices. Their minimum enclosing Euclidean radius is exactly 1, since weighted average squared distance from any center equals 1+||center||². Transform each group back to original coordinates by Q_i^{-1/2} (with the chosen axial basis).

As alpha->0 every point of group i approaches one of the two original points +/-u_i/sqrt(b). At any other actual axis u_j, its squared norm is

    u_i^T Q_j u_i / b
      = [a+(b-a)(u_i dot u_j)^2]/b < 1,

strictly because the axis lines are distinct. There are finitely many groups and metrics, so choose alpha small enough that every point of each group i, at every other metric j, lies strictly inside its centered unexpanded body. We can also ensure all groups are mutually disjoint by separate neighborhoods of their distinct antipodal unit-axis point pairs.

Now delete any one vertex from group i. Origin is not in the convex hull of the remaining d vertices (it was in the strict interior of the full simplex). Thus a strict separating vector v in group i's Euclidean frame has positive dot product with every remaining vertex. Moving the center by t v for arbitrarily small positive t strictly reduces each of their squared distances below 1, since ||z-t v||²=1-2t dot(z,v)+t²||v||². The finitely many points belonging to other groups already have strict centered clearance in metric i, so choose t sufficiently small that the corresponding translated ellipsoid still strictly contains all of them. For every choice of deleted group and vertex there is such a translation, and the full remaining stock has strict clearance in that actual metric. Because there are finitely many choices, their minimum strict clearance is positive.

Finally dilate the entire stock by a common r>1 sufficiently close to 1 (and dilate each of those deletion-witness centers by the same r) so every deletion witness continues to fit the unexpanded actual ellipsoid. Choose epsilon_0=r-1>0. For any 0<epsilon<epsilon_0 the full stock fails at every actual axis i even after (1+epsilon) enlargement, because its group i alone has minimum radius exactly r in metric i. But deleting any one of the (d+1)m sites strictly fits one actual allowed ellipsoid, hence any proper substock fits. This proves the matching lower and exact integer value.

No unallowed orientation is used in any small-stock witness. The strict finite clearances also allow rational perturbation of the stock if required. When m=1 the other-group condition is vacuous and the same proof reduces to the ordinary simplex obstruction.

## Independent exact physical controls

The replay uses five distinct rational axes in a coordinate plane, a=1,b=4 so inverse Euclidean scaling on the axial coordinate is rational, in each dimension d=2..6. It constructs rational tangent simplex unit vertices with positive rational origin weights (coordinate unit tangent basis plus a rational all-negative unit tangent direction), and rational near-antipodal axial angles via Pythagorean parameters. It verifies centered cross-metric strict inequalities, exact zero weighted means and unit own powers for all groups; for every possible single deletion it chooses a rational separating translation with strict fit of the entire remaining stock, and then selects a rational dilation r>1 retaining all these deletion fits. The full obstruction is certified by weighted-average power at every actual axis. The resulting actual stock sizes 15,20,25,30,35 attain (d+1)m exactly for the displayed positive rational epsilon. All operations on coordinates and power/clearance certificates are exact rational.

