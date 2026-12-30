# Improved palette lower constant using one guarded core per target subset

This is a direct analytic refinement of the companion Theta(N^k) worst-case metric-palette theorem. It leaves the exponent unchanged and does not alter the original physical exact bank. Fix 2<=k<=d. Start with n_g+n_u integer cores satisfying all the d-forest chord determinant and affine general-position conditions of the original theorem. Surround only n_g of them by d+1 sufficiently tiny generic simplex guards; leave n_u unguarded. The stock size is N=(d+2)n_g+n_u. All k-subsets remain strict exact traces of some SPD ellipsoid by the earlier thin-flat witness. We now target all core-only k-subsets with at least one guarded core. Any palette covering every actual k-trace must use at least

    [binom(n_g+n_u,k)-binom(n_u,k)] / binom(d,k)

shapes, with integer ceiling understood.

## A single guarded hit controls all chord projections from that hit

Normalize the witnessing SPD form to lambda_max(Q)=1. Suppose a guarded core p is strictly inside an ellipsoid and all its guards are strict misses. Let b=grad F(p), and choose one of its simplex guard vectors g with b dot g<=-c||b||, c=1/[2(d+1)]. The original argument gives ||b||<C delta, C=2(d+1)^3. It also gives, directly from the same positive guard power,

    -F(p) < delta b dot g + delta^2 g^TQg <= delta^2(d+1)^2.

Now if a distinct core q (guarded or not) is a hit of the same ellipsoid, put w=q-p. Since F(q)=F(p)+b dot w+w^TQw<0, we have

    w^TQw < delta^2(d+1)^2 + C delta||w||.

For a unit maximum-eigenvector v of Q this bounds |v dot w|^2, without any assumption on q's neighbors. Bound all core chord coordinates by integer M>=1, so ||w||<=dM. Set K=d d! M^(d-1) and B=(d+1)^2+C dM. Choose rational delta=1/[16 K^2 B]. In particular delta<=1. Then the right side is <=delta B=1/(16 K^2), and |v dot w|<1/(4K). For any pair of cores in the same target k-set, use a chosen included guarded p: their chord is either incident to p or a difference of two such chords. Thus every chord between target members obeys |v dot w|<1/(2K). This bound is shape-only, so holds on the full union graph for one Q across different strict witnesses.

If this graph contains d forest chords, their integer chord matrix has determinant magnitude>=1 and cofactors bounded by (d-1)! M^(d-1). As before, from v^T=(v^T W)W^-1 the norm of the unit v is strictly less than d*d! M^(d-1)/(2K)=1/2, contradiction. The forest rank is <=d-1; the same shared-anchor injection bounds the number of core k-subsets realized by one shape by binom(d,k). Counting all core k-sets containing at least one guarded core proves the result. Delta is still inverse polynomial for fixed d and generic guard perturbations still require only O_d(log N) bits.

## Asymptotic constant

Write n_g≈alpha N, n_u≈(1-(d+2)alpha)N; the normalized lower coefficient is

    [(1-(d+1)alpha)^k-(1-(d+2)alpha)^k] / [k! binom(d,k)].

Its maximum on 0<=alpha<=1/(d+2) is at

    q=((d+1)/(d+2))^(1/(k-1)),
    alpha=(1-q)/(d+2-(d+1)q),

as follows by differentiation (derivative changes positive to negative because the ratio of the two linear factors decreases monotonically from one to zero). For d=2,k=2 this is alpha=1/7, n_u≈3N/7, giving lower coefficient 1/14 (versus 1/32 in the all-guarded construction). For arbitrary fixed d,k the exponent and all previous scope/physical feasibility controls are unchanged. This is not asserted to be the exact optimal leading coefficient of the worst-case palette problem.
