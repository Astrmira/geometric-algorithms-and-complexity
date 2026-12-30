# A5 — for sufficiently unbalanced complete bipartite unit-site relations the entire intermediate dimension band is sharp

## 1. Stronger phase theorem

Use the actual same-radius shared-site Euclidean model from A5-multipartite-unit-margin-dimension-phase.md. Unit vectors in U (m sites) and V (n sites), m,n>=2, satisfy within-part distinct inner products <=s=1/2−gamma and cross-part products >=c=1/2+gamma. Set

A_m=s+c/m,   A_n=s+c/n,
gamma_o(m)=sqrt(m²+1/4)−m.

The previous theorem proved exact minimal dimension m+ceil(n/2) at gamma_o when n>=2m, and d>=n at higher gamma. We strengthen the higher-margin lower bound dramatically for sufficiently unbalanced parts:

**For n>=2m and sqrt(n−1)>27m³/8, every realization at any feasible gamma>gamma_o(m) has d>=n+m−1.**

In particular the sufficient integer condition n>=12m^6+2 implies it. Let gamma_max(m,n) be the exact unconstrained maximal slack
defined in the prior theorem by c²=A_m A_n. For finite n this is strictly greater than gamma_o. Hence under the displayed unbalance condition, for EVERY ambient dimension

m+ceil(n/2) <= d < n+m−1

the exact maximal angular margin is gamma_o(m), while at d=n+m−1 it jumps to the strictly greater gamma_max(m,n) (and stays there at larger dimensions). The low endpoint is attained by the earlier regular simplex plus orthoplex construction, and the high endpoint by two orthogonal simplex residuals with a common axis. This resolves the entire intermediate dimension band for these highly unbalanced complete-bipartite actual-site associations, not merely the first jump from an orthoplex segment. It is not a statement for every balanced or mildly unbalanced graph, and the polynomial unbalance sufficient condition is not asserted optimal.

We also prove a more precise sufficient condition for any fixed feasible gamma>gamma_o and n>=2m:

sqrt(n−1) > m² A_m/[8 s (c²/A_n−s)]                    (1)

already implies d>=n+m−1. The coarse n bound is a gamma-independent consequence.

## 2. Both adjusted principal Gram blocks positive definite

Write G_U,G_V for the two ordinary Gram matrices. Let

M_U = G_U−s J_m,    M_V = G_V−s J_n.

These are symmetric Z-matrices (off-diagonal nonpositive) by the within-part bounds. For a real vector l, the sign property gives
l^T M_V l >= |l|^T M_V |l|, and similarly in U.

Let mu_U be the U mean; ||mu_U||²<=A_m by summation of within-part inequalities. It is nonzero since every cross inner product is positive. Let e=mu_U/||mu_U|| and t_j=v_j dot e for j in V. The cross bounds give

t_j >= c/||mu_U|| >= c/sqrt(A_m).

As gamma>gamma_o, the identity
c²−s A_m=(gamma²+2m gamma−1/4)/m
is strictly positive, hence t_j>sqrt s. The assumption of feasibility ensures s>0: as n>=m, c²<=A_m A_n<=A_m² by mean Cauchy, so gamma<=1/(4m−2)<=1/6, thus s>=1/3.

For every nonzero l, put P=sum |l_j|. The mean-axis projection of sum |l_j| v_j is strictly greater than sqrt(s) P. Therefore

l^T M_V l >= ||sum |l_j| v_j||²−s P² >0.

Thus M_V is positive definite and G_V=M_V+s J_n is positive definite too, of rank n. In particular the actual V vectors span an n-dimensional linear subspace. We will show that all m−1 independent U contrasts have an injective projection to its orthogonal complement.

Symmetrically, mu_V has norm squared <=A_n and every u_i has projection onto its unit mean direction at least c/sqrt(A_n). Since A_n<=A_m, also L=c²/A_n−s>0. The same sign-replacement argument now gives for every real alpha

alpha^T M_U alpha >= L ||alpha||_1².                    (2)

For any contrast with sum alpha_i=0 and x=sum alpha_i u_i, its Euclidean squared norm equals alpha^T M_U alpha because alpha^T J alpha=0. Thus each nonzero contrast coefficient yields nonzero x, and the contrast space has dimension m−1.

## 3. Bound all V excess projections by O(n^−1/2)

Set epsilon_j=t_j−sqrt(s)>0, epsilon_max=max_j epsilon_j. All residuals w_j=(v_j−t_j e)/sqrt(1−t_j²) are defined: if t_j=1 then v_j=e, whose inner product with any other V site exceeds sqrt s > s, contradicting noncoverage (n>=2). These are unit vectors; for j≠k their product satisfies

w_j dot w_k <= [ s−t_j t_k ] / sqrt((1−t_j²)(1−t_k²))
              <= −sqrt(s) epsilon_j.

The second inequality follows from t_k>=sqrt s, and from dividing a negative numerator by denominator <=1. In particular all residual products are strictly negative. For fixed j the sum of other residuals has squared norm at most n−1, since all mutual products among them are nonpositive. Taking its inner product with w_j and applying Cauchy gives

−sqrt(n−1) <= w_j dot sum_{k≠j} w_k
             <= −(n−1) sqrt(s) epsilon_j.

Consequently

epsilon_max <= 1/sqrt(s(n−1)).                           (3)

This is pointwise across all V, not an assumption of equal latitude, equal residual angles, or uniform weights.

## 4. Projection of U contrasts onto span V is too small

Fix a nonzero contrast coefficient alpha with sum zero, and x as in (2). Put ell_j=x dot v_j. By nonnegative cross slacks,

sum_{i=1}^m (u_i dot v_j−c) = m(mu_U dot v_j−c) >=0.

The mean slack is at most sqrt(A_m) t_j−c <sqrt(A_m) epsilon_j, since c>sqrt(A_m s). Using sum alpha_i=0, we have ell_j=sum_i alpha_i(u_i dot v_j−c). Since ||alpha||_infty<=||alpha||_1/2 for a zero-sum vector, this gives

|ell_j| <= C_alpha epsilon_j,
C_alpha = (m/2) sqrt(A_m) ||alpha||_1.                   (4)

For any real coefficient z over V, put P=sum |z_j| and Q=sum epsilon_j |z_j|. By the same Z-matrix sign replacement, and the e-axis projection of the corresponding nonnegative combination,

z^T M_V z >= ||sum |z_j| v_j||²−s P²
             >= (sqrt(s) P+Q)²−s P²
             >= 2 sqrt(s) P Q.

Also Q<=epsilon_max P. Thus from (4),

(ell dot z)² <= C_alpha² Q²
              <= [C_alpha² epsilon_max/(2 sqrt(s))] z^T M_V z.

Apply this at z=M_V^{-1} ell (or trivial if ell=0), divide the positive quadratic, and get

ell^T M_V^{-1} ell <= C_alpha² epsilon_max/(2 sqrt(s)).

The squared norm of orthogonal projection of x onto span(V) is ell^T G_V^{-1} ell: G_V is positive definite, so the projection coefficients solve G_V beta=ell. Since G_V=M_V+s J_n with s positive, either the inverse order or the elementary variational formula for a positive definite quadratic gives
ell^T G_V^{-1} ell <= ell^T M_V^{-1} ell
(the supremum over z of 2 ell dot z−z^T G_V z is no larger than with M_V).
Using (3) and (4) yields

||proj_span(V) x||²
 <= [m² A_m/(8 s sqrt(n−1))] ||alpha||_1².               (6)

By (2), ||x||² >= L ||alpha||_1². Under condition (1) the upper (6) is strictly smaller than the lower (2) for every nonzero contrast. Therefore no such x belongs to span(V), and the orthogonal projection of the entire m−1-dimensional U-contrast space to span(V)^perp is injective. As V spans dimension n, we must have d>=n+(m−1). This is the central mechanism: dimension is forced by transverse contrast directions, even when the two parts' individual means, residual lengths and all within-part angles are nonuniform.

## 5. Uniform sufficient bound and sharp margin band

We verify the coarse promised unbalance constant without assuming gamma is near either endpoint. Feasibility and n>=m gave s in [1/3,1/2], whence s(1−s)>=2/9 and A_m,A_n<=1. From gamma>gamma_o,

L=c²/A_n−s > s (A_m−A_n)/A_n
 = [s(1−s)/A_n](1/m−1/n)
 >= 1/(9m),

using n>=2m. The projection coefficient in (6) is at most 3m²/[8 sqrt(n−1)]. Hence sqrt(n−1)>27m³/8 makes it strictly smaller than L. This proves the theorem for all feasible gamma>gamma_o. Squaring shows n>=12m^6+2 suffices (27²/8²=729/64<12).

At gamma_o the earlier exact phase theorem (n>=2m) gives minimum dimension d0=m+ceil(n/2) via U regular simplex and V orthoplex residuals. Every larger d by embedding realizes that gamma. For d< n+m−1 the present theorem excludes ALL higher gamma, hence exact maximum is gamma_o for every d>=d0 below the high endpoint. At gamma_max(m,n), the earlier mean-bound formula with two orthogonal simplex residual spaces attains margin in dimension n+m−1. It is larger than gamma_o because at gamma_o c²=A_m s<A_m A_n. Thus the whole intervening dimension range is a rigorously flat margin plateau followed by a jump, for the sufficient unbalance regime. Below d0 and outside this size regime no extra exact dimension claim is made. Distinct actual unit sites follow from the two explicit constructions; the phase endpoints may have algebraic coordinates. For rational unit sites, any strictly lower slack is obtained by sufficiently close rational stereographic approximation, so the corresponding supremum statements persist; exact rational attainment at algebraic endpoints is not asserted.

## 6. Exact independent checks

The replay first checks six highly unbalanced scalar regimes m=2,3,4,5,8,12 with n=12m^6+2, i.e. 770,8,750,49,154,187,502,3,145,730,35,831,810. It brackets gamma_o and gamma_max by 110 exact rational bisections of their defining quadratics, chooses a rational slack strictly between them, and checks the strict sign regimes, L>1/(9m), coarse n threshold, and exact squared form of sharper condition (1). No giant numerical matrix is claimed or needed for these symbolic-size margin thresholds.

Five further genuine rational unit-coordinate embedding banks with m,n=(2,6),(3,9),(4,12),(5,16),(6,20) take slack strictly between their algebraic phase levels, build the two simplex residual blocks and slightly rotate U into V's residual subspace, then stereographically rationalize with exact unit normalization. A floating proposal is used only to choose concrete coordinates; all actual geometric margins (749 unordered pairs) are validated exactly. On these banks the cross-contrast products are deliberately nonzero. The verifier independently forms the actual rational G_V,M_V,M_U matrices, certifies positive-definite elimination pivots, and for 20 contrast coefficient vectors solves the two exact linear systems for projection norm and its M_V-inverse upper bound. It tests the inequality chain 0<=ell^T G_V^{-1}ell<=ell^T M_V^{-1}ell, the rigorous lower norm (2), and the square of the coarse projection upper (6) using rational arithmetic. All 20 cross contrast projection tests are nonzero and pass. The finite small banks need not satisfy the much larger coarse size condition; they test its underlying inequalities independently. Exact algebraic phase attainment was separately established/replayed in the earlier multipartite package, no giant brute force data substituted for this proof.

Files: A5-unbalanced-multipartite-full-dimension-jump-replay.js and compact -data-meta.json and -data-1.json / -data-2.json; replace the metadata geometric count with the concatenated geometric arrays for semantic equality to deterministic Node output. The theorem is a same-site unit-radius geometric incidence realization dimension result, distinct from any general problem complexity or arbitrary graph class.
