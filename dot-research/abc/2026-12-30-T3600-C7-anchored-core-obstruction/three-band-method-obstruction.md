# C7: a three-band obstruction for regular common-scale two-guard well replacements

This is a scoped method obstruction, motivated by the actual 2N-8 lower construction. It does not exclude general cubic marks, variable-scale/higher-order perturbations, or mixed donor types.

Suppose at three fixed distinct macro times a<b<c an indexed family of cubic children p_i^delta has analytic (or asymptotic with enough uniform jets) expansion

    p_i^delta(t)=P_0(t)+delta P_{1,i}(t)+O(delta²),

sharing the same leading cubic P_0. Suppose old guard scores, independently in each band, are such that at t=g_b+delta s the normalized old comparison has a finite limiting positive-curvature quadratic well

    [p_i^delta(g_b+delta s)-A_b^delta(g_b+delta s)]/delta²
       -> alpha_b (s-x_{ib})² - R_{ib}²,

with alpha_b>0 independent of child i in that band. In particular the old pair profiles are bounded as delta tends to zero and distinct leading centers are meant to supply strict separated marks at that scale. A possibly different radius per child does not affect the argument.

For two children i,j, boundedness at s=0 forces P_{1,i}(g_b)=P_{1,j}(g_b) at all three macros. Their cubic difference is therefore

    P_{1,i}(t)-P_{1,j}(t)=lambda (t-a)(t-b)(t-c).

Subtract the normalized comparisons. The guard terms cancel and the coefficient of s in the limiting polynomial difference is P_{1,i}'(g_b)-P_{1,j}'(g_b), because the order-zero leading cubic is shared, the first-order values coincide at g_b, and the order-delta² constant terms contribute no local s coefficient in the limit. Therefore

    -2 alpha_b (x_{ib}-x_{jb}) = lambda * product'(g_b).

For lambda nonzero, these three center differences alternate in sign because the derivatives of the product at a,b,c have signs +,-,+. If lambda=0, all center differences vanish: no leading-scale separation of these two children at all.

Now suppose after offsets, each old guard is replaced by a new guard whose normalized difference from the old guard, including its normalized offset, converges locally to K_b+ell_b s, with ell_b>0 independent of child. Suppose each normalized child offset tends to e_i and each marked old/new child's run width has strictly positive limit, equal old/new, with the limiting comparison wells determining the actual endpoints (simple roots). In this two-guard model, completing the square gives the new center x_{ib}+ell_b/(2 alpha_b) and equal width forces

    e_i = K_b+ell_b x_{ib}+ell_b²/(4 alpha_b).

Indeed subtracting the tilt from the old comparison and adding e_i changes the constant at the new center by e_i-K_b-ell_b x_{ib}-ell_b²/(4 alpha_b); unchanged width at the same positive curvature forces this change zero. Thus for any two children having such regular equal-width forward marks in all three bands,

    e_i-e_j = ell_b (x_{ib}-x_{jb})

in each band. With all ell_b positive, this requires center differences of the same sign in all bands, contradicting their alternating signs when lambda is nonzero.

Hence no two children can have distinct leading centers with regular positive forward replacement tilts and equal-width marks in all three fixed common-scale bands. In particular a single-scale nondegenerate replication of the two-guard construction to three bands cannot add a third mark to a linearly large pool of children.

The argument does not cover centers equal at the leading scale with later separation, zero leading tilt, varying curvature between children, nonanalytic/dependent leading geometry, or a switch in donor model. These are precisely the avenues left open by the obstruction.
