# Quantitative exact finite-palette Helly threshold at the squared axis separation scale

For the finite actual axis palette S of m distinct lines and Q_u=aI+(b-a)uu^T, let
    s = min_{i!=j} sin(angle(u_i,u_j)) > 0
(put s=1 if m=1). There is a constant c_{a,b,d}>0 **independent of m and of the palette** such that whenever 0<epsilon<=c_{a,b,d} s²,
    H_epsilon(S)=(d+1)m.
Thus the previous eventual exact finite-palette result holds uniformly whenever actual distinct axes have angular separation at least a sufficiently large shape-dependent multiple of sqrt(epsilon). This does not cover the tightly clustered sparse counterexample palettes.

The upper is the unchanged union of d+1 enclosing support witnesses for each actual metric. For the quantitative lower choose
    Delta=b-a,
    kappa=min(1/4, sqrt(a/b)/16),
    h=sin(alpha)=kappa*s,
    c_0=cos(alpha)=sqrt(1-h²),
    delta_0=Delta/(4b).

In each own Q_i Euclidean frame use the same near-antipodal simplex as before, with one vertex e0 and d others -c_0 e0+h w_j, where w_j form a regular unit (d-1)-simplex in the tangent subspace. They have pairwise dot -1/(d-1), zero weighted mean, and their convex hull contains the origin strictly. In original coordinates each base vertex is u_i/sqrt(b) or
    p=-c_0 u_i/sqrt(b)+h w_j/sqrt(a).

## Uniform cross-metric clearance

For a different axis u_l, let s_il=sin(angle(u_i,u_l))>=s, with acute projective angle. Q_i(p)=1. Since absolute u_l dot p <= c_0/sqrt(b) [cos(angle)+s_il tan(alpha)sqrt(b/a)] and tan(alpha)sqrt(b/a)<=s/8, using cos(angle)<=1-s_il²/2,
    |u_l dot p| <= (c_0/sqrt(b))(1-3 s_il²/8).
Squaring bounds the own-axis versus other-axis dot-square gap by at least (c_0²/b)(39/64)s_il²; since c_0²>=15/16 this yields Q_l(p)<=1-delta_0 s_il². For the positive axial vertex the gap is exactly Delta/b*s_il², hence the same bound. This uniform slack ensures mutual distinctness of groups: a vertex has own metric power 1 and all other metric powers strictly below 1.

## Single-deletion translations with quadratic slack

Work in Euclidean coordinates for the metric of group i. Every base vertex from another group l has axial component of magnitude <=1 (its Q_i squared norm is <=1), and tangent component of length <=sqrt(a/b) s_il + h <=2 s_il. Thus a mostly tangent translation can be of order s, rather than s², while respecting the cross-metric slack.

If deleting one of the negative vertices, indexed j, choose the separating vector q with axial component h/[2(d-1)] and tangent component -w_j. Each remaining own vertex has dot with q at least h/[2(d-1)] (the remaining negative vertices use pairwise regular-simplex dot -1/(d-1)); ||q||²<=2. For every other group vertex p transformed to the Q_i frame, |p dot q|<=3 s_il by the axial/tangent bounds. Choose
    tau = min(1, delta_0/16, kappa/[4(d-1)]),   translation t q with t=tau*s.
The remaining own vertices have squared distance at most
    1 - [tau*kappa/(d-1)-2 tau²] s²
    <=1 - [tau*kappa/(2(d-1))] s².
Every other group l has squared distance at most
    1-delta_0 s_il²+6 tau s s_il+2 tau² s²
    <=1-(delta_0/2) s_il².
The inequalities use s<=s_il and the explicit choice of tau.

If deleting the positive axial vertex, choose q=-e0 and translation t q with
    tau' = min(1/2, delta_0/6),   t=tau' s².
Remaining own negative vertices have dot with q equal c_0>=1/2, giving squared distance <=1-(tau'/2)s². Other group vertices have |p dot q|<=1 and their distance increase is at most 2 tau's²+tau'^2 s^4<=3 tau's_il²<=delta_0 s_il²/2. Therefore they too remain strict.

Set beta=min(delta_0/2,tau*kappa/[2(d-1)],tau'/2)>0. Every single-site deletion of the (d+1)m base stock fits at its actual designated metric with squared radius <=1-beta*s². This conclusion is uniform over the number of axes and all their positions. Dilate every stock point (and the deletion witness centers) by
    r=1+beta*s²/8.
Since beta<=1, r²(1-beta*s²)<1, so the deletion fits persist strictly. The full stock at each actual metric contains its own mean-zero radius-r simplex, hence its minimum enclosing radius is >=r. For any epsilon<=beta*s²/16, r>1+epsilon, so full failure and all proper-substock fits prove the exact lower. This yields an explicit c_{a,b,d}=beta/16.

## Exact quantitative control

In the supplied planar rational control, a=1,b=4, and the actual axis palettes have successively denser rational Pythagorean angles. The minimum sine separation is rational (absolute planar determinant). To make unit simplex directions rational, choose the axial sine h= kappa*s/(1+(kappa*s/2)^2), so kappa*s/2<=h<=kappa*s. Use the proof's constants with kappa/2 in the own-dot/tau margin estimates (the cross bound still uses the upper kappa*s). This gives a conservative explicit rational beta for the same squared-separation conclusion. The replay checks all centered cross-metric quadratic slack inequalities, every single-site deletion's actual translated squared distances <=1-beta*s², and the final scaled strict fit and own simplex averaged power obstruction. No optimization or floating coordinates are used.

