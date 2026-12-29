# A5: Near the exact shared-site spread threshold, a feasible table requires dimension N−1

## Statement
For N>=3 put m=floor(N/2), n=ceil(N/2) and R*=sqrt((1+1/m)(1+1/n)), the exact universal same-site feasibility threshold proved in A5-shared-site-exact-spread-all-orders.md. Use the same balanced two-group table: m sites at radius 1, n at radius R, both directed comparisons negative within each group, both positive across the groups.

For every 1<R<R* this table is feasible in dimension <=N−1. If it is sufficiently close to the threshold, specifically
  0<R*-R<1/(4N²),
its minimum Euclidean dimension is EXACTLY N−1. The lower and upper persist under sufficiently small independent changes of every prescribed radius, so one can require pairwise distinct radii, full general position, and rational positions with rational prescribed radii. This is a single-source shared-site table, not a full graph or arbitrary table's minimum dimension. It complements the universal feasibility threshold: a table can be just barely feasible and nevertheless require essentially all N dimensions.

## 1. Exact N−1 upper construction
For a small positive epsilon choose within-group dot s=1/2-epsilon. Put
  alpha_e=(1+(m-1)s)/m, beta_e=(1+(n-1)s)/n,
  T=sqrt(alpha_e beta_e).
For singleton m=1 its alpha is one and s is vacuous. As epsilon->0, T->R*/2; hence choose epsilon>0 sufficiently small that T>R/2. Take symmetric G with diagonal 1, same-group off-diagonals s, and cross-group entries T. Both required signs are strict.

The two within-group contrast spaces have eigenvalue 1-s>0 and total dimension N−2. On the two-dimensional span of the normalized group all-ones vectors, G has matrix
  [[m alpha_e, sqrt(mn)T],
   [sqrt(mn)T, n beta_e]],
positive diagonal and determinant zero. Thus G is positive semidefinite of rank exactly N−1, and its unit Gram factor in that dimension gives the realization. Off-diagonal g<1 (within groups and across: at least one group is nonsingleton and its mean norm cap strictly below 1), so even equal physical radii do not cause site collisions.

## 2. Quantitative rank lower close to criticality
Let delta=R*-R>0. In ANY feasible ambient dimension, write u_i for unit directions, and A,B for means of low and high groups respectively. Put alpha=(m+1)/(2m), beta=(n+1)/(2n), so R*=2 sqrt(alpha beta). Within-group dots are strictly below 1/2, hence ||A||²<=alpha, ||B||²<=beta. Across dots exceed R/2, so A dot B>R/2. Cauchy-Schwarz gives
  ||A||² > R²/(4 beta) = alpha (R/R*)²,
  ||B||² > beta (R/R*)².
(Singleton groups trivially satisfy their corresponding bound, and all formulas remain valid.)

Let G* be the limiting matrix with diagonal 1, same-group off-diagonal 1/2 and cross entries R*/2. It is PSD of rank N−1 by the computation in Section 1 at epsilon=0. Its nonzero eigenvalues are 1/2 (multiplicity N−2) and the positive mean-block trace (N+2)/2.

All within-group deviations from G* have nonpositive sign. Their summed absolute deficit over unordered pairs in the low group is
  sum_(i<j low)(1/2-g_ij)= m²(alpha-||A||²)/2
  <= m² alpha (1-(R/R*)²)/2 <= m² delta,
using alpha<=1, R*>=1. Likewise high group total<=n² delta. Across groups all g_ij-R/2 are positive and have total
  sum_(i low,j high)(g_ij-R/2)= mn(A dot B -R/2)
  <= mn delta/2
because A dot B<=sqrt(alpha beta)=R*/2. Therefore for each low row its absolute cross deviations from R*/2 sum to at most mn delta/2+n delta/2; add within-row deficit at most m² delta. The symmetric high row bound is n² delta+mn delta/2+m delta/2. Both are less than N² delta (m,n>=1). The diagonal is unchanged. By symmetry this gives
  ||G-G*||_2 <= max absolute row sum < N² delta <1/4.
On the N−1-dimensional positive-eigenvalue subspace of G*, every nonzero vector x satisfies x^T G x >= (1/2-1/4)||x||²>0. Thus G has rank >=N−1, and so must the ambient physical dimension. The upper of Section 1 attains equality.

## 3. Robust distinct lengths and general position
Now prescribe the individual low and high radii independently in a sufficiently small box about 1 and R, respectively. Within-group negative comparison thresholds are min(pair)/(2 max(pair))<=1/2 as before. Cross positive thresholds are bounded BELOW by q/2, where q=min(high radii)/max(low radii); choose the box small enough that 0<R*-q<1/(4N²). All the rank-lower estimates remain true with q in place of R, even though the two within-side radii need not coincide at all. The strict inequalities of Section 1 survive independently small changes of every threshold, so the same unit directions give the upper. In particular all prescribed radii can be pairwise distinct.

For rational prescribed lengths, independently approximate the upper directions by rational unit vectors in R^(N−1), preserving strict signs. With pairwise distinct lengths, full general position can be imposed simultaneously by choosing these independent approximations generically on each fixed-radius sphere. In the product of spheres, every distance equality not involving two constant source lengths is a nontrivial equation varying a nonshared non-origin endpoint; constant source lengths are already distinct. Affine degeneracy has no interior because a point in an open sphere patch can be chosen outside the affine span of previously chosen labels. Likewise after selecting N independent affine labels in dimension N−1, their unique sphere cannot be origin-centered because lengths differ, allowing the next label to avoid it inside any open patch. These finitely many closed bad sets have empty interior. Their complements intersect the nonempty open feasible set, and rational unit vectors are dense by stereographic retraction. This also yields no N+1 cospherical points and all unordered point distances distinct, including origin.

## 4. Independent exact controls
The companion -replay.js/-data.json builds rational prescribed radii just below the exact threshold, and a rational block Gram of rank N−1 (choose rational cross T near the radical, one rational group cap, and solve the other cap from T²=alpha_e beta_e). For N=3,4,5,6,7,8,9,12,16,24,32,48:
- each full determinant is exactly zero and each preceding leading principal minor is positive by fraction-free Bareiss, 162 total positive leading pivots in the 12 cases;
- the strict delta window is verified by exact squared inequalities before and after independently differing prescribed lengths;
- Gram factor proposals in dimension N−1 are separately rationalized to unit directions, and 4,410 strict ordered comparisons checked both by literal direction dots and original physical-position dots; 174 exact unit norms and squared prices, 2,205 distinct physical pair labels and distinct prescribed length pairs.
All these controls are exact after proposing coordinates, not numerical estimates of rank. General position beyond distinct lengths is proved analytically above, not claimed from the finite rationalized samples.

This shows a near-critical shared-site feasibility example can force essentially full ambient dimension, with robustness to near-equal but distinct prices. The minimal dimension for arbitrary feasible shared-site tables, and for this same two-group table far below the threshold, remain separate.
