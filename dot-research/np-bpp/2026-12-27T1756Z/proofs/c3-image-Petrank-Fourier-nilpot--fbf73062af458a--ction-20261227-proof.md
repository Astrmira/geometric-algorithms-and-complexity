# Exact physical row nilpotent cumulants: signed hypermatching partition, balanced quartic invariant, and regional moment contraction
Frozen 2026-12-27. Cross-domain algebraic geometry/statistical mechanics construction on actual source witness polynomial. The preceding Fourier even-star expansion is used exactly; this is a different compression from pairings/Pfaffian crossing. All coefficient cancellations are on identical actual row IDs, never speculative semantic support. No universal small residual hypergraph or source solver claimed.

## 1. Squarefree physical row algebra and exact evaluation
For the proper source with actual row set R, let
    
    A_R = Q[z_r : r in R]/(z_r² : r in R)

be the commutative squarefree (nilpotent) algebra over rational functions/coefficients in an additional scalar u if desired. Basis elements z_S=product_{r in S} z_r for actual subsets S of distinct row IDs. Multiplication z_S z_T is zero if S intersects T, otherwise z_(S union T). Define the LINEAR evaluation functional E(z_S)=1, extended linearly over coefficients. This is NOT a ring homomorphism (z_r²=0); we always multiply in the nilpotent algebra first, then sum squarefree coefficients.

Under uniform actual independent truth and witness laws, preceding direct Fourier identity on proper OR3 gives Z(t)=a^m H(u), a=(1+t)/2, u=(1-t)/(3(1+t)), and H is sum over actual incidence subsets F using at most one physical row incidence and even number of occurrences at every actual root, term u^|F| product of literal signs. For each root v let R(v) be its actual DISTINCT incident physical rows (properness ensures one occurrence per row), sigma_(v,r)=+/-1 actual literal sign. Define local polynomial in A_R

    P_v(z)= sum_(S subset R(v), |S| even)
                      u^|S| (product_(r in S) sigma_(v,r)) z_S.

Term empty 1. Then

    H(u)= E(product_v P_v(z)).

Proof: choose each root's actual even subset, multiply. A physical row used twice makes z_r²=0 automatically; exactly and only actual valid F terms remain. E ignores the selected physical row IDs after they guaranteed unique use and sums their signed true weights. Thus all signs, row capacity and root parity preserved; no independent probability assumption on source target.

Since P_v has constant term1 and remaining part nilpotent, the usual formal log and exp are FINITE sums in the ideal of positive-degree row monomials:
    log(1+L)=sum_(k>=1) (-1)^(k+1) L^k/k,
    exp(M)=sum_(k>=0) M^k/k!.
They satisfy exp(log P)=P and log(PQ)=log P+log Q in this commutative nilpotent algebra, by formal scalar series identities valid over characteristic zero. No analytic convergence or nonzero complex value assumption needed for these algebraic operations.

## 2. Exact maxocc5 cumulant identity (pair plus QUARTIC)
If root occurrence <=5, P_v consists of 1 plus P_v,2 plus P_v,4, with degree measured in distinct actual row variables (and u). Higher even subsets absent. Products of positive terms of total degree>=6 vanish within R(v), so

    log P_v = P_v,2 + P_v,4 - (1/2) P_v,2²
            = sum_(actual pair S in R(v)) u² prod sigma z_S
              -2 sum_(actual quartet T in R(v)) u⁴ prod sigma z_T.

Detailed quartic coefficient: for a fixed four distinct actual rows, there are THREE unordered partitions into two pairs, each appears twice in P_v,2² (ordered choice), each same product of four true signs. Subtract half gives -3 times that product; P_v,4 adds +1, net -2. Repeated-row pair combinations vanish by z_r². For d<4 quartet empty. This is exact finite local log cumulant, not a pair approximation or Pfaffian sign.

Aggregate over all actual roots. For every actual physical row pair S and quartet T define integers

    c_S = sum_(v with S subset R(v)) product_(r in S) sigma_(v,r),
    c_T = -2 sum_(v with T subset R(v)) product_(r in T) sigma_(v,r).

Then M(z)=sum_v log P_v = sum_|S|=2 c_S u² z_S + sum_|T|=4 c_T u⁴ z_T. Identical physical supports combine with genuine signed coefficients; omit exactly zero coefficients. Exponentiate and apply E:

    H(u) = E(exp M)
         = sum_(I physically disjoint family of nonzero pair/quartet supports)
                  product_(S in I) c_S u^|S|.

Indeed every term of M^k with repeated/overlapping row support vanishes, and each family of k distinct disjoint supports appears in k! orders canceling the factorial. This is EXACT weighted HYPERMATCHING partition on actual row vertices with hyperedges size2 or4. For degree<=3 all quartets absent, reduces to ordinary matching polynomial on row pairs with aggregate signed parallel coefficients. This gives a distinct algebraic route to source partition, not a claim all raw exact5 are ordinary matching. Nonzero supports O(n) for maxocc fixed, each root contributes <=binom(d,2)+binom(d,4) supports. Actual row incidence <=3 bounds the number of hyperedges incident to each row solely in d, even after aggregation. Actual signs can cancel overlapping supports fully or partially; this is mechanically computed on original row IDs.

## 3. Exact collective quartic invariant on raw proper balanced exact5
For each actual root of 5 occurrences, 3 one sign and 2 the other, let sigmas be those five true signed incidence values. Since (sum sigma)^2=1 and sum sigma²=5,

    sum_(all 10 pairs) prod sigma = (1-5)/2 = -2.

The sum of the five quartet sign products is (product_all sigma)(sum sigma), because omitting position i multiplies full product by sigma_i. If majority positive, total sign sum=+1, product=+1; if majority negative, sum=-1, product=-1. Either way quartet sum=1. Hence irrespective of actual sign gauge or overlapping row supports,

    sum_(all distinct physical pair supports) c_S = -2n,
    sum_(all distinct physical quartet supports) c_T = -2n.

This is a global signed cumulant invariant and exact obstruction to eliminating ALL quartets by aggregate cancellation on the RAW balanced exact5 chart. Absolute pair and quartet coefficient sums both >=2n. Any fixed quartet support can occur in at most three roots (already a single row has just three physical variables), so |c_T|<=6, and at least n/3 distinct supports have nonzero quartic coefficients. No generic all-matching simplification from simple sign cancellation alone. On a linear source (no two physical rows share two roots), every pair occurs at most once and quartets unique, so even local cancellation unavailable. This is not a runtime lower bound or a limitation after actual nonlinear region contraction; the next section is precisely a mechanism that may have different effective degrees.

## 4. Actual disjoint-region conditional moment contraction
A more general positive algebraic operation, which can expose high-order cancellations unavailable at raw roots. Let actual truth roots be partitioned into disjoint regions R_j. Own a physical row internally only if ALL its roots belong to that region, and assign each such row exactly once. The remaining external physical rows stay genuine OR rows. For fixed real t in [0,1], define the internal weight of actual local word x on region j

    W_j(x;t) = product_(internally owned r) [k_r(x)+(l_r-k_r(x))t]/l_r,

where l_r is actual row width, k_r true literal count. Let zeta_j(t)=2^(-|R_j|) sum_x W_j(x;t). For positive t, zeta positive; at t=0 zeta0 iff no local internal true word. In that case original source SAT impossible (this is a genuine owned-row constraint, not an invented domain). Otherwise normalize the ACTUAL local law nu_j(x)=2^(-|R_j|) W_j(x;t)/zeta_j. All are positive/nonnegative rational and exactly normalized, not pseudo-moments. They can be computed by exhaustive actual region enumeration when region size bounded or a verified exact local backend. Independence across disjoint regions follows by integrating independent original truth roots against disjoint internal row factors.

For external proper OR3 rows, use a=(1+t)/2 and external scalar u=(1-t)/(3(1+t)). If widths vary, use u_r actual respective value; for analytic work below all external rows width3 and we treat u as a formal independent variable with fixed real t in the actual region law. Let E_j be all actual root-to-external-row occurrence ports of region j. Multiple distinct ports may occur on one external row (proper rows still different roots). Define in the NILPOTENT EXTERNAL row algebra

    P_j(z;u)= E_(x~nu_j) product_(e=(v,r) in E_j)
                            (1+u sigma_e s_v(x) z_r).

The coefficient of z_S is the sum over choosing one actual port from each r in S lying in that region, of the signed ACTUAL spin moment on those chosen roots times u^|S|. If two ports same physical row chosen, z_r²=0 kills the term. This formula allows repeated occurrences of a root at different physical rows; its spin product defined in the genuine local distribution (same root bit reused). Then exact physical partition is

    Z(t) = (product_j zeta_j(t)) · a^(#external rows) · H_ext(u;t),
    H_ext(u;t)= E(product_j P_j(z;u)).

Proof: integrate internal row factors root-region-wise, expand each external Fourier row linearly. For each physical external row, at most one actual incidence selected; group selected ports by root region and evaluate its exact moment. The nilpotent product enforces the same true disjoint-row choice. This also proves exact cancellation of low-order moments where a local actual distribution has pairwise/multiwise independence; no unverified covariance implies vanishing higher moment.

For each region, compute exact finite log(P_j) in its actual distinct external row support; if it has h boundary row IDs, degree h nilpotent ideal so finite enumeration and arithmetic (constant h or verified exact local response algorithm). Aggregate equal row monomials across regions, get M_ext=sum log(P_j). Exponentiating as in §2 yields an exact signed hypermatching model on ACTUAL external row IDs, one coefficient per nonzero aggregated support. Log can create signed cumulants of size beyond the physical root pair/quartet, and may CANCEL entire interactions or reduce support. Every coefficient of z_S homogeneous in u^|S| (each selected physical row contributes exactly one factor u, log preserves additive degrees). If h and number of occurrence ports per region bounded, effective hyperedge count and degrees bounded by source physical row capacity: each external row touches at most3 regions, each region contributes at most2^h supported row subsets. For arbitrary large regions no such bound or polynomial enumeration assumed.

This is a genuine information-theoretic local law -> algebraic cumulant -> combinatorial hypermatching transform. At fixed real t, analytic disk in the external activity u may be proved using actual computed coefficients without claiming analyticity of the conditioned internal law for complex t. For approximation/decision at the target t0, only u variation with internal law fixed is needed. It captures the relevant actual parity-block case in the next analytic proof: internal parity-soft law has exactly zero proper nonempty spin moments and one triple moment, so a whole exact5 block collapses to a single external triple hyperedge with smaller activity. This is a true nonlinear physical rechart beyond raw quartet invariant, not a claim every exact5 source has such a region partition.

No general hypermatching polynomial algorithm or zero-free radius claimed just from exact algebra. The preceding connected-log coefficient algorithm and subsequent measured cavity sufficient test apply when effective support/degree/radius conditions are verified. Exact structural identity and signed global cumulant constraints are independently useful.
