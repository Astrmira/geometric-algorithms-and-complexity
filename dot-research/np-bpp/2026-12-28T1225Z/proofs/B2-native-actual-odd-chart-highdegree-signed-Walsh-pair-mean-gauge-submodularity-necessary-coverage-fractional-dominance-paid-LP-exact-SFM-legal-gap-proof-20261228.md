# Target-safe odd chart: exact sign-gauge submodularity, high-degree dominance and fractional physical objective pay

2026-12-28 C7. A measured structural alternative to the prior signed quadratic, high-degree dense sampling, and paid support-cap backends. This uses standard submodular minimization (or the ordinary Lovász extension optimization/separation). The actual physical objective, necessary mean/coverage test, and exact fractional dominance pay are the scope. A crucial boundary is that high-degree submodular gauges cannot exist on the full odd chart with all-one origin; the high-degree result is relevant only on measured target-preserving inhomogeneous restrictions with genuinely mixed signs. No generic acquisition of them.

## 1. Actual signed physical objective and gauge

Let proper square cubic native stock have N material/row IDs, N divisible by 3. D counts actual rows of even parity, W is selected material count, legal means W≤N/3. A verified actual affine odd chart gives material bit readouts x_i=a_i+ell_i·b over GF(2). Assume target-safe chart coverage: contains all exact targets, or is one of the branches covering them. Every word of this chart is odd on every original actual row. The chart may be a proper affine restriction; no small-support or favorable restriction assumed.

As in earlier signed objective proof, group equal actual restricted normals ell among original material IDs. For each nonzero support S⊆[d] of an actual distinct normal, opposite-offset multiplicity cancels only in objective, contributing constant min(n0,n1). Remaining nonnegative residual weight w_S=|n0−n1| contributes either w_S times the evaluation bit or its complement. Drop zero residual groups only. Zero normals contribute fixed actual counts.

Using z_j=1−2b_j∈{−1,+1}, this is an exact physical weight expression

    W(b)=C0 + sum_{S≠empty} w_S(1+sigma_S prod_{j∈S} z_j)/2
        =C + sum_S c_S prod_{j∈S} z_j,                            (1)

with sigma_S∈{−1,+1}, c_S=sigma_S w_S/2≠0, C0 counts exact constants, C=C0+sum w_S/2. Absent supports c_S=w_S=0. All coefficients measured from actual physical groups after net cancellation. Original material/row IDs never discarded from chart or final verification.

A Boolean coordinate gauge means replacing z_j by epsilon_j z'_j with epsilon_j∈{−1,+1}, equivalently complementing some binary parameter coordinates. This is a bijection of the same actual affine chart, not dropping constraints. A gauge makes W submodular if the resulting set function of gauge bits b'_j=(1−z'_j)/2 has diminishing returns, equivalently all distinct-coordinate second differences

    Delta_ij = W'(1_i,1_j)−W'(1_i,0_j)−W'(0_i,1_j)+W'(0_i,0_j)

are ≤0 at every fixed context of other gauge bits. This criterion is valid for arbitrary arity (derive diminishing returns by successively applying the pair inequality). Terms not containing both i,j cancel. On translating the remaining context back to original signs z, the second difference is exactly

    Delta_ij = 4 epsilon_i epsilon_j P_ij(z),
    P_ij(z) = c_{ij} + sum_{S⊃{i,j}, |S|≥3} c_S prod_{k∈S\{i,j}} z_k.       (2)

Because context signs range over all of {±1}^{d−2}, no restriction on them is silently introduced by the gauge.

## 2. Exact necessary gauge and coverage, and sufficient dominance

For pair ij, average P_ij over independent uniform context signs. Nonconstant squarefree products have mean 0, so average exactly c_ij. If c_ij≠0 and all Delta_ij≤0, necessarily

    epsilon_i epsilon_j = −sign(c_ij).                            (3)

If c_ij=0 and the derivative in (2) is nonzero at any context, its uniform mean is zero, hence the finite table attains both positive and negative values, so NO sign gauge can make all second differences nonpositive. Moreover derivative identically zero iff every higher coefficient containing ij vanishes: the products over distinct S\{i,j} are distinct Walsh characters and orthogonal under the uniform cube law. Thus an exact necessary condition is

    every pair of every retained nonzero high support has a nonzero pair coefficient.    (4)

Pair support means a nonzero NET quadratic coefficient, not an occurrence of some physical row. This is a real Fourier independence argument on the actual parameter cube, not an assertion of additional physical constraints.

Equation (3) is a signed graph consistency system; BFS/sign DSU either constructs a gauge on every connected component or detects a contradictory sign cycle. For exact submodularity, inconsistent gauge or uncovered high support pair is a certificate that this METHOD cannot apply; NOT a certificate of native NO.

Once (3) is consistent and (4) holds, the exact remaining condition is

    sign(c_ij) P_ij(z) ≥0 for ALL contexts z, for every nonzero c_ij.           (5)

This condition does not depend on the choice among the valid gauge solutions, since all context signs are ranged independently and the pair products epsilon_i epsilon_j are fixed. If (4) holds, all high supports lie entirely within one pair-support connected component. Independent flips of gauge components are harmless in the criterion. One may check (5) exactly by enumerating only the distinct active context coordinates appearing in P_ij, or any other verified exact polynomial-extremum backend; no generic small context count.

A polynomially measured sufficient criterion avoiding all context enumeration is pair absolute dominance:

    |c_ij| ≥ sum_{S⊃{i,j}, |S|≥3} |c_S|                           (6)

for every pair, with zero capacity for absent quadratic coefficients. Indeed abs(high derivative tail)≤right hand side, hence sign(c_ij) P_ij≥0 when c_ij≠0, and if absent the constraint forces all high terms zero. Therefore consistent gauge (3) and (6) suffice for exact submodularity of (1), even with high-degree terms.

(6) is sufficient, not necessary: high-term signs can cancel in the actual derivative table. Exact condition (5) is the correct unrelaxed test. As a simple abstract algebra calibration, not claimed an actual native chart, c_12=c_13=c_23=−1 and c_123=+1 has gauge all epsilon=1, dominance equalities and a genuine nonzero cubic term, so the test is not just quadratic truncation on arbitrary signed data.

## 3. Exact weighted fractional objective pay for a fixed gauge

Choose ANY actual coordinate gauge epsilon (e.g. supplied, or one acquired by a consistent retained signed pair graph). A quadratic residual term with c_ij epsilon_i epsilon_j>0 is incompatible with that fixed gauge and MUST be absent from any submodular surrogate that only scales existing coefficients down and preserves their signs, by the mean argument. Pay its FULL actual nonnegative residual weight w_ij, and drop only that residual objective term. Keep every compatible nonzero quadratic residual at full weight, and keep all unary/fixed contributions. Denote incompatible pair total pay H_pair, and define capacity

    cap_ij = w_ij if compatible (c_ij epsilon_i epsilon_j<0), else 0.

For higher supports choose rational retained fractions theta_S∈[0,1] and minimize the paid mass (equivalently maximize retained):

    maximize sum_{|S|≥3} w_S theta_S
    subject to 0≤theta_S≤1,
               sum_{S⊃{i,j}, |S|≥3} w_S theta_S ≤ cap_ij for every pair ij.     (7)

This is an explicit rational LP (≤number of actual net high supports variables, ≤d(d−1)/2 pair inequalities, coefficients actual integer multiplicities). Always feasible by theta=0. Obtain exact rational optimum by standard rational linear programming, including polynomial bit-size solution. It minimizes total fractional high pay

    H_high = sum_{|S|≥3} w_S(1−theta_S)

among THESE dominance-feasible surrogate choices for the fixed gauge. No claim optimum pay among arbitrary gauges, all exact submodular derivatives, or arbitrary objective modifications. Keeping compatible pair terms at full weight is without loss for this particular dominance problem, since reducing them would both reduce capacities and increase pay. Missing pair or incompatible pair has cap=0, correctly forces every containing high term's retained fraction0.

Crucially apply scaling/dropping to each nonnegative individual residual term w_S(1+sigma_S prod z)/2 in the FIRST expression (1), not merely to its signed monomial c_S prod z without adjusting constant. Keep C0, keep original fixed contributions. Define W_sur with incompatible pair residuals removed, compatible pair/unary residuals retained, high residual terms multiplied by theta_S. Then each discarded residual portion is pointwise in [0, discarded weight], so for EVERY binary parameter

    W_sur(b)≤W(b)≤W_sur(b)+H,     H=H_pair+H_high.                 (8)

This is exact actual objective comparison even though surrogate coefficients and paid mass may be fractional. No actual physical material removed from the chart, no physical constraints dropped, all original rows remain odd for every output. Fractional pay is analytical objective mass; final physical material decisions still Boolean.

The surrogate Walsh pair coefficient signs match the fixed gauge. High coefficients become theta_S c_S, so dividing constraints (7) by2 gives precisely (6) for all pairs; absent/incompatible pair capacity0. Thus W_sur is genuinely submodular after the gauge. In particular (7) is a constructive always-possible certificate (may pay all high terms), and if H small achieves a useful actual near guarantee. No generic small H, no generic good gauge optimization. Other exact (5) verified surrogates can improve over this conservative LP.

## 4. Exact rational submodular optimization and physical output

Standard exact polynomial rational submodular minimization applies to W or W_sur whenever the preceding verified conditions hold. Value oracle is the actual rational sum of explicitly supplied monomials, at most one coefficient per distinct actual support. For clarity, one may use standard rational optimization/separation of its Lovász extension (GLS) instead of any numerical heuristic. Brief proof of reduction: for a permutation pi of variables, prefix sets A_k, define affine form

    L_pi(y)=f(empty)+sum_k y_{pi_k}[f(A_k)−f(A_{k−1})].

For y∈[0,1]^d, maximum over permutations attained by sorting y decreasing. An adjacent out-of-order pair a,b after fixed prefix A changes L by

    (y_b−y_a)[f(A+b)−f(A)−(f(A+a+b)−f(A+a))] ≥0

on swapping to larger y first, by submodularity. Therefore separation for epigraph constraints t≥L_pi(y) is exact polynomial by sorting/evaluating only d+1 oracle values. All coefficients rational of polynomial bit lengths in exact LP (7) output and original counts; a uniform finite bound on f provides a bounded epigraph optimum range. Standard exact rational optimization via separation gives minimum t of this convex piecewise linear extension in polynomial time. At sorted y, expression is a convex combination of f of its chain prefix sets (telescoping, coefficients consecutive differences plus empty weight 1−y_max, full weight y_min), so its minimum on cube equals min binary f, and some chain vertex attains optimum. Recover exact actual gauge bits, undo gauge to original b. This is standard submodular minimization, not novel general SFM.

For exact gauge condition §2 on true W, optimum W directly decides whether chart contains actual exact target (W=N/3). For paid surrogate, let b_hat minimize W_sur. From (8),

    W(b_hat) ≤ min_chart W + H.                                  (9)

If actual exact YES survives chart, min_chart W=N/3 (all chart rows odd gives 3W=N+2Q3). Output before trim still all original rows odd. Delete exactly W(b_hat)−N/3 actual selected materials; each toggles at most three actual original row parities, so true final legal defect

    D_legal ≤ 3(W(b_hat)−N/3) ≤ 3H.                              (10)

This bound uses actual parity-defect D, not absolute sum residual. All final physical row counts and legal W rechecked independently. If 3H<epsilon N, verified target coverage and polynomial gauge/LP/SFM give true exact-YES vs legal-D≥epsilon N promise distinction on this measured class: near output below gap excludes NO; failure below threshold under these guarantees rules out YES. Outside promise near not exact. Any selected branch can be considered among actual target-covering union, with actual costs/coverage proved separately. Gauge consistency failure or large pay by itself is not native NO.

## 5. Important full-chart obstruction

On the full odd affine chart use origin all-one word (always odd). Thus x_i=1+ell_i·b over GF2 and contribution (1+prod z_j)/2, so every nonzero net coefficient c_S is POSITIVE. Any other choice of odd origin in the SAME full chart changes signs only by a coordinate sign gauge (origin shift in its parameter coordinates), not a genuinely new sign structure.

Suppose the full chart has a nonzero term of support≥3. By (4), for submodular gauge all pairs within this support would have to have nonzero quadratic coefficients. Because all are positive in the all-one origin, (3) requires epsilon_i epsilon_j=−1 on every pair of any chosen three of those coordinates. Product of these three signs is −1, but product of the three epsilon_i epsilon_j is always +1. Contradiction. If instead any pair absent, already violates (4). Thus no coordinate gauge can make the full-chart W submodular when a high-degree term exists. The same reasoning applies to a fractional positive scaling retaining any nonzero high term in this all-one reference: all its pairs would need compatible positive pair terms, impossible on a triangle. In the fixed-gauge LP (7), at least one pair of each high support has cap0, so EVERY high coefficient is dropped.

Therefore the genuinely high-degree advantage here is ONLY for actual necessary inhomogeneous restrictions/branches with mixed net coefficient signs, where all-one may be excluded and offset cancellation changes signs/net frequencies. Pure homogeneous subcharts containing all-one share the obstruction. No assertion every such restriction gives mixed signs, any high retained mass, or a favorable chart found generically. In the full-chart positive-sign case this is a sharp METHOD boundary, not a complexity lower bound or native infeasibility. The prior paid graphic/quadratic/dense degree-r and other measured backends remain complementary.

No new raw stock, no synthetic native control claimed; the abstract cubic calibration merely shows the signed algebraic criterion is not vacuous. Standard SFM and signed gauge ideas credited.
