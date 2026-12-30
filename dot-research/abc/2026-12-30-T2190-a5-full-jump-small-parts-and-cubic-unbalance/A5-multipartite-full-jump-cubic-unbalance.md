# A5 — full dimension jump for all smaller parts up to eight, and a cubic unbalance threshold generally

## Statement

In the actual shared-site equal-unit-radius Euclidean complete bipartite association, parts U,V have m,n sites, 2<=m<=n, with within-part dot <=s=1/2−gamma and cross-part dot >=c=1/2+gamma. Put A_m=s+c/m, A_n=s+c/n, and

gamma_o(m)=sqrt(m²+1/4)−m,
s_o=1/2−gamma_o(m), c_o=1/2+gamma_o(m).

The earlier A5-multipartite-unit-margin-dimension-phase.md proves the exact maximal all-dimensional slack gamma_max (positive-root formula from c²=A_m A_n), and minimum dimension m+ceil(n/2) at gamma_o when n>=2m. The earlier A5-unbalanced-multipartite-full-dimension-jump.md forces d>=m+n−1 at gamma>gamma_o under a uniform order-m^6 unbalance condition; the two-anchor refinement proves this for m=2 and all n>=4.

Here we prove the complete higher-margin rank statement under MUCH weaker conditions:

**For 2<=m<=8 and every n>=m, any realization at gamma>gamma_o(m) has d>=m+n−1.**

For m>8 the same holds whenever

n >= m + (c_o/s_o)^2 m²(m−8)/16.                          (1)

In particular n>=m+(9/64)m²(m−8) suffices for m>8 (using c_o/s_o<3/2); the sharp form of our sufficient threshold has asymptotic coefficient 1/16 in m³. Thus for n>=2m in any of these regimes, the exact maximal angular margin for EVERY integer dimension

m+ceil(n/2) <= d < m+n−1

is gamma_o(m), and at d=m+n−1 it jumps to the strictly larger gamma_max. The lower endpoint uses regular-simplex U and orthoplex V residuals, the high endpoint mutually orthogonal regular-simplex residuals, as established before. This is a geometric specified-relation dimension phase; neither an optimal cubic condition nor full jump for all remaining m,n is claimed.

More precisely at a given feasible gamma>gamma_o, put Qmax=m A_m/(4c). A sufficient condition is

n/m−1 >= max(0, Qmax²−m A_m/(2s)).                       (2)

This directly implies the two uniform regimes above.

## 1. Positive-definite adjusted block and nonnegative inverse

As in the earlier unbalanced jump proof, let U mean mu, V mean nu. Feasibility gives ||mu||²<=A_m, ||nu||²<=A_n, mu dot nu>=c. Since n>=m, A_n<=A_m and c<=A_m, so gamma<=1/(4m−2)<=1/6; hence s>=1/3>0.

Let B=G_V−s J_n for the ordinary V Gram G_V. It is a symmetric Z-matrix (all off-diagonal entries nonpositive). Put e=mu/||mu|| and t_j=v_j dot e. Define

a0=c/sqrt(A_m), delta=a0²−s>0, eta_j=t_j−a0>=0.

The strict delta follows from gamma>gamma_o, equivalently c²−s A_m>0. For every nonzero real z, entrywise absolute-value replacement gives z^T B z>=|z|^T B |z|. The latter equals ||sum_j |z_j| v_j||²−s (sum_j |z_j|)², whose e-axis square lower bound is strictly positive since all t_j>=a0>sqrt s. Thus B is positive definite. So is G_V=B+s J_n, and V spans dimension n. Its inverse projection for any vector with V dot products r is r^T G_V^{-1}r.

Put T=B^{-1}. It is entrywise nonnegative: for a nonnegative right-hand side w, the unique minimizer of z^T B z/2−w dot z can be replaced by |z| without increasing either term, so the unique minimizer T w is nonnegative. Apply to each standard basis vector. Set

p = 1^T T 1.

Positive-definite Cauchy gives p >= n²/(1^T B 1). The latter denominator is at most n c since diagonal B entries equal 1−s=c and off-diagonals nonpositive. Therefore p>=n/c.

## 2. Cross slack budget, measured in the inverse B geometry

Let S be the m by n NONNEGATIVE cross-slack matrix
S_{ij}=u_i dot v_j−c.
Write S_i for row i as a length-n column when used in dot products, and define q_i=1^T T S_i>=0.

We prove sum_i q_i<=m A_m/(2c). Indeed columnwise

sum_i S_{ij}=m(||mu|| t_j−c)<=m sqrt(A_m) eta_j.

Using T>=0 entrywise, it suffices to bound 1^T T eta<=1/(2a0). Let z=T eta>=0. If eta=0, trivial. Otherwise Q=eta dot z=z^T B z>0, and P=sum_j z_j=1^T T eta. The mean-axis lower bound gives

Q=z^T B z >= (a0 P+Q)^2−s P²
             =delta P²+2a0 P Q+Q² >=2a0 P Q.

Divide by Q to get P<=1/(2a0). Consequently

sum_i q_i <= m sqrt(A_m)/(2a0)=m A_m/(2c).              (3)

This is a weighted slack bound in inverse adjusted Gram geometry, not a uniform bound on individual cross angles. It remains valid if some eta_j vanish.

## 3. Exact Sherman–Morrison lower gap for every contrast

Take any nonzero real coefficient alpha on U with sum alpha_i=0, and write w=|alpha|, P=sum_i w_i>0. Each w_i<=P/2 by balanced positive/negative sums. Define

x=sum_i alpha_i u_i,   y=sum_i w_i u_i,
H=S^T w>=0,           ell=S^T alpha.

Every component of |ell| is <=H. Since T is entrywise nonnegative, with

q=1^T T H>=0,   r=H^T T H,

we have ell^T T ell<=r. Also G_V=B+s J_n >= B as positive definite matrices, so ell^T G_V^{-1}ell<=ell^T T ell (by inverse order or the variational formula for inverse quadratic forms). Because alpha sums to zero, ell is exactly the vector of x dot products with V. Thus

||proj_span(V) x||² <= r.                              (4)

From (3) and w_i<=P/2,

q=sum_i w_i q_i <= P m A_m/(4c) = P Qmax.             (5)

Now the adjusted U Gram A=G_U−s J_m is also a Z-matrix. We do NOT need to assume it is positive definite for the following sign calculation:

||x||²=alpha^T A alpha>=w^T A w=||y||²−s P².

The dot vector of y with V is exactly cP 1+H. Consequently

||x||² >= (cP 1+H)^T G_V^{-1}(cP 1+H)−s P².

Use the exact rank-one inverse formula
G_V^{-1}=T−s T1 1^T T/(1+s p).
Expansion gives the key expression

||x||² >= r + [ P²(2gamma p−s) + q(2cP−s q) ]/(1+s p),   (6)

since c²−s²=2gamma. This single identity is the strengthening: the total norm is compared with the inverse-B projection bound r through a signed-slack gap, rather than bounding projection with the largest individual residual angle.

The first part of the numerator in (6) is strictly positive. Indeed gamma>gamma_o means 2gamma m>sc (because sc=1/4−gamma² and 2m gamma+gamma²>1/4), and p>=n/c with n>=m. Thus 2gamma p>=2gamma n/c>s.

Write Q=q/P in [0,Qmax]. Dividing the numerator by s P², it is strictly greater than

n/m−1 + (2c/s) Q−Q².

The concave expression in Q has its minimum on the closed interval at Q=0 or Q=Qmax. At the latter endpoint it equals
n/m−1 + m A_m/(2s)−m² A_m²/(16c²).
Thus condition (2) ensures a STRICTLY positive gap in (6). This proves ||x||²>r>=||proj_span(V) x||² for EVERY nonzero zero-sum coefficient alpha. In particular the U contrast map is itself injective, and its projection to the orthogonal complement of span(V) is injective. There are m−1 independent coefficient contrasts and span(V) has dimension n, so ambient dimension is at least n+m−1.

## 4. Uniform regimes from the threshold endpoint

If m<=8, at gamma>gamma_o, A_m s<c², so Qmax=m A_m/(4c)<m c/(4s)<=2c/s. Thus z*(2cP−s z) in (6) is nonnegative for q in the whole allowed range, requiring only n>=m. This proves the first theorem directly.

For arbitrary m, note A_m/c=s/c+1/m strictly decreases with gamma, while A_m/s=1+c/(ms) strictly increases. Hence the endpoint value

m A_m/(2s)−m² A_m²/(16c²)

is increasing with gamma. At gamma_o, A_m s_o=c_o², so its value there is
(c_o/s_o)^2 * m(8−m)/16.
Therefore for m>8 condition (1) guarantees (2) at every larger feasible gamma. Since gamma_o(m)<=gamma_o(2)<1/10, c_o/s_o<3/2, giving the simpler cubic bound. Combining with the proven low and high endpoint constructions yields the exact intermediate dimension band stated at the start.

No perturbation hypothesis, constant within-part latitude, convex support, equal part sizes, or generic position enters this stronger argument.

## 5. Independent exact controls

The replay certifies 12 scalar regimes m=2,...,8 and m=9,10,16,32,128, with n=2m for the small cases and the conservative cubic threshold for the large cases. It brackets gamma_o and gamma_max by exact rational bisection, chooses an actual positive intermediate margin, and verifies the exact endpoint algebra, strict sign inequalities, and condition (1) or m<=8 logic. It then checks eight actual unit-coordinate rational geometric banks m,n=(2,4),(3,6),(4,8),(5,10),(6,12),(7,14),(8,16),(9,18), at slack strictly above gamma_o and below gamma_max. The sites are constructed from two simplex residual systems with a tiny transverse rotation into the other contrast span, then exact rational stereographic coordinates; all actual unit norms and 1,212 unordered margin comparisons pass.

For those banks the verifier forms the true Gram blocks B,G_V, inverts them by exact rational elimination checking positive pivots, and directly tests all 1,136 inverse-B entries are nonnegative. It checks p>=n/c and the q_i sum inequality (3). On 36 explicit nonzero U contrasts it verifies (5), the exact Sherman–Morrison scalar identity (6) for y's projected norm (before the sign-replacement lower bound), positivity of the bonus term, both projection upper comparisons (4), and strict full norm greater than projection. These are independent exact rational arithmetic controls, not numerical eigenvalue or dimension search. The earlier exact algebraic margin endpoint constructions remain the attainment proof.

Files: A5-multipartite-full-jump-cubic-unbalance-replay.js and compact deterministic -data.json (parse for semantic comparison). This supersedes the preceding coarse m^6 sufficient regime but does not assert cubic optimality, or a full jump for every remaining m>8 smaller n.
