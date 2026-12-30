# Full rotations with multiple short axes: lower bound by a fixed section

Fix two squared eigenvalues 0<a<b in dimension d, with b-eigenspace dimension k, 1<=k<d, and all orientation subspaces allowed. The form is Q_L=aI+(b-a)Proj_L. Put W a fixed (d-k+1)-dimensional linear subspace. Run the arbitrary-dimensional rank-one guard construction of theorem-combined.md using all projective directions of W, and use the same antipodal site stock inside W.

For any allowed k-subspace L, dim(L intersect W)>=1 by the dimension formula. Choose a unit direction u in that intersection. For any unit ray v in W, v^T Q_L v = a+(b-a)||Proj_L v||^2 >= a+(b-a)|u dot v|^2. The guard stock has a ray near u with robust own antipodal squared average > (1+epsilon)^2, even after arbitrary translation: symmetric pair averaging adds z^T Q_L z. Hence no allowed L encloses the whole stock at enlarged scale.

If a substock omits an anchor pair u_i, take the allowed k-subspace W^perp plus span(u_i). Its form on W is exactly the rank-one form from the original deletion argument, so every remaining site fits strictly by translation zero. Thus H_epsilon >= Omega_{a,b,d,k}(epsilon^{-(d-k)/2}). This is only a lower bound when k>1, not a matching upper for arbitrary eigenvalue multiplicities.

The accompanying independent exact coordinate-axis guard control checks effective dimensions 3–6, all 701,828 integer cells, and strict finite margins for a=1,b=2, squared scale 13/20, epsilon=.01: own failure >=26/25>(1.01)^2 and omitted anchor success <=39/40<1. Continuous directions are covered by the cell inequalities; the asymptotic rate is from the analytic guard theorem. No priority claim is made beyond this explicit derivation.
