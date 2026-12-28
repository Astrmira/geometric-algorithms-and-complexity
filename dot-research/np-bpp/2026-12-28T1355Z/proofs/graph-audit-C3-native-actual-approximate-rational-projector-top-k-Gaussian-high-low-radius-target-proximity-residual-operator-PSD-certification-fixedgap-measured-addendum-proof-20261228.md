# Robust projected-hypersimplex sorting with approximate kernel subspaces: measured target proximity and residual operator certificates

2026-12-28. Graph, C3 Gaussian support high/low tail theorem. Extends direct top-k legal seed theorem to any rational subspace with verified small actual row residual operator plus separate target-proximity premise. No general approximate kernel or favorable target containment.

## 1. Geometry and sufficient target proximity tests

Original square cubic A, N divisible3, H={h=y-(1/3)1: 0<=y<=1, sum y=N/3}, radius R=sqrt(2N/9). Choose any rational real subspace S of physical coordinates, exact orthogonal projector P, not necessarily S subset ker A and not necessarily perpendicular to ones. Impose measured operator bound
  ||A P||op <= sigma
with nonnegative rational upper sigma. Test exactly using an independent rational basis B for S: sigma² B^T B - B^T A^T A B positive semidefinite is equivalent to ||A v||²<=sigma²||v||² for all v in S. Since P contraction and every projected vector in S (each v in S attained by projecting itself), this is equivalent to desired operator inequality. Exact rational symmetric PSD check by fraction-free symmetric elimination/Schur complement: if a diagonal negative reject; if diagonal zero PSD requires its entire row/column zero (otherwise 2×2 principal form indefinite); positive pivot reduce Schur complement preserving PSD, continue. Rational bit complexity polynomial per standard exact Gaussian basis operations. A rational outward Frobenius bound is also a safe, potentially weaker alternative. No numerical-only sigma claim.

On true YES require at least one true centered binary target h* with
  ||P h*||² >= (1-kappa) R²
for fixed rational 0<=kappa<gamma<=1/2. Equivalently true target squared distance to S <=kappa R², because ||h*||=R. This is a distinct YES comparator premise, NOT implied merely by small residual operator sigma. S=0 has sigma0 but fails target proximity. Several sufficient actual target-safe certificates:
* If a verified target-existence-preserving real affine chart has centered points in known rational linear space T, check ||(I-P) P_T||op²<=kappa by same exact PSD basis test on T. Then every retained centered target projects within desired distance.
* More flexibly take any verified target-covering rational affine-box polytope Q' of centered physical coordinates. For each actual coordinate compute exact min/max of [(I-P)h]_i over Q' by linear optimization, and bound maximum absolute value a_i. If sum a_i²<=kappa R² this certifies every target in Q' meets distance bound. No optimizer of squared norm needed. Can use any verified sharper frame bound.
* Or state directly as conditional class requiring a target contained in a measured branch with this property. Auxiliary pins chosen safely or enumerate actual independent bit profiles as prior. No generic such chart/branch exists asserted.
These tests separate true-target coverage from numerical subspace residual quality. A candidate floating subspace must be converted to rational basis and checked; do not infer exact projector or target coverage from approximate eigenscores.

## 2. High and low radii with a strict approximate-target gap

Let Q=P H, compact convex radius <=R. Favorable true target yields some q*=P h* of norm at least R_H=R sqrt(1-kappa). Low projected-radius subset Q_low={q∈Q: ||q||<=R_L=R sqrt(1-gamma)} is compact (or empty). Define eta=(gamma-kappa)/(1-kappa)>0; then R_L²=(1-eta) R_H², eta<=1/2. Measured Gaussian support width w(Q)<=(eta/4) R_H sqrt(L), L>=ln N. This width premise only on YES for one-sided soundness.

Run C3 high/low support tail argument with comparison radius R_H instead of old full target norm R. Fixed q* gives scalar Gaussian variance >=R_H², so for T_+=(1+eta/64) R_H sqrt(L) the same lower tail exponent <=1/2+eta/32 applies. Low subset support is R_L-Lipschitz with mean <=w, so T_-=(1-eta/64)R_H sqrt(L) has concentration exponent >=1/2+eta/8 as before. With M≈exp((1/2+eta/16)L) independent Gaussian directions and explicit exponent gap, a high full-support direction exists and no sampled low-subset support reaches lower threshold with probability tending to one for fixed eta>0 and L growing. The FULL Q support Lipschitz constant for perturbation remains R, not R_H, but their ratio <=sqrt2, so same fine rational sample coupling easily preserves threshold separation (choose direction norm error <(eta/128)(R_H/R)sqrt(L)). No exact norm of q* required; high lower bound suffices. Every optimizer on favorable sample projects above R_L.

As in exact projector theorem, q=P h maximizing g dot q can be chosen from a binary y by top-k sorting exactly rational z=P g scores, k=N/3. The centered constant term -(1/3)sum z_i exists when S not perpendicular to ones, but is independent of y and does not affect maximizer. Binary h has norm R, so high projection means ||h-P h||²<gamma R². Original residual decomposition gives
  ||A h|| <= ||A P h|| + ||A(h-P h)||
          <= sigma R + 3 ||h-P h||
          < (sigma+3 sqrt(gamma))R.
Thus native D<=||Ay-1||²=||A h||² < (2/9)(sigma+3 sqrt(gamma))² N.
Require this coefficient <= promet delta (conservative rational outward sqrt/comparison available), then actual legal binary word has D<delta N. No assumption output respects auxiliary pins, since original physical verification is the target. Nor any approximate affine LP point is needed.

## 3. Exact measured width/time and scope

Even when P1 !=0, z=P G has coordinate mean0, variance p_i=P_ii, and
  f(G)=max_{sum y=N/3, box} z dot y - sum z_i/3
       <= sum_i max(z_i,0) - sum z_i/3.
Taking expectation of the last linear term zero gives same leverage upper w<=sum_i sqrt(p_i)/sqrt(2pi). Compute exact rational diagonal and outward rational sqrt bounds to produce verified W. Choose L=j ln2 with j>=ceil(log2N), j/2 >= (4W/(eta R_H))²; fixed positive eta permits asymptotic success, amplify as previous. Approximate Gaussian direction table, exact rational projection and top-k tie rules as audited exact theorem. Runtime exp(O(log N+(W/R_H)²/eta²)) times polynomial bit work for fixed eta>0, so measured W/R_H=O(sqrt(logN)) polynomial, O(logN) QP for fixed margin. If eta allowed shrink with N, use explicit eta-dependent concentration slack and sampling L; do not infer fixed-gap polynomial merely from width scaling without a uniform margin. No generic efficient subspace selection.

For standard exact S subset K and exact target inside S, sigma=0,kappa=0, reduces to earlier direct sorting theorem. New robustness allows approximate numerical kernel directions after exact rational certification, and target projection missing a measured small component, under strict high-low radius separation. On promised NO no verified legal below-gap output exists whatever sigma/cap/comparator; on YES in conditional class the proof gives success. Outside measured class failures UNKNOWN. No generic NP inclusion.
