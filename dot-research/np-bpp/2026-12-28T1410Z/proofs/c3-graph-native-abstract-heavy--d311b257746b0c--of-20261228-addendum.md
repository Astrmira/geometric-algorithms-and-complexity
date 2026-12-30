# Free bag-span support recovery and small-guard exact private message admission

2026-12-28. C3/Graph. Abstract constructive addendum to the signed active normal branchwidth threshold and conditional rank-one/two quotient-block packing proofs. It enlarges the free recovered support to the verified heavy bag spans, and can exactly admit private block messages even with LARGE heavy overlap rank when a small measured guard and a dominance proof determine each private mode. No data access, no new raw experiment. Standard Fourier difference dominance/earlier sparse absolute-Walsh elimination and exact measured cut DP credited.

## 1. Use the entire existing virtual heavy bag support, not just the heavy label list

Let T0 be the retained active heavy normal labels, U=span T0, and let a verified branch decomposition of this actual normal configuration be fixed. From the preceding median-bag theorem it provides explicit actual subspaces B_u (internal W_L+W_R, unary at leaves), of measured normal rank <=max(2w,1) where w is its measured cut-dimension width. The exact functional DP on this tree enumerates genuine evaluation profiles on B_u and interfaces. Every actual functional on U has compatible bag profiles, and every compatible choice assembles a real binary functional on U by the previously proved intersection gluing. In particular the DP optimizes ANY additive sum of local factors supported in existing bag subspaces, not merely the original heavy unary objective.

Define its existing represented character universe

    E = union_u B_u   (including 0).

Every h in E is a genuine actual derived normal in U; membership can be tested by exact span containment in some bag (or enumerate the small bag universe under measured width). It need not be an existing original heavy label. Any signed Fourier polynomial whose support lies in E can be optimized on the SAME heavy tree: assign each character term to one containing bag, add its local numeric value for each actual bag profile, use exact DP. No need to change the normal decomposition or its cut rank. Likewise a hard unary phase/evaluation constraint on a vector h in E can be assigned to one containing bag as a 0/infinity cost. Any set of such pins can be enforced simultaneously, because the DP's global assembled functional satisfies all local guards; they need not share a single bag.

Consequently every discarded actual active normal already in E is free to recover: its original signed contribution can be inserted as a unary local cost in a containing bag. This includes discarded nonzero normals in U that were not among the heavy labels. It does not add any independent coordinate or width. Subtract their actual absolute coefficient masses from the paid tail, exactly once. Normals in U but not in E are not automatically free by this argument; keep paying them or verify another tree supporting them. Normals outside U cannot lie in E.

The previous conditional private quotient block packing theorem consequently has a stronger admission criterion: the exact conditional minimized message of a private block may be supported ANYWHERE in E, not just the original T0 labels, and still cause no heavy bag rank increase. After accumulating selected messages, assign every resulting character term to a containing bag and optimize exactly by the same functional DP. The independent projected block compatibility proof and original tail-mass accounting stay unchanged. Each selected phase witness is evaluated at actual normals, no new independent virtual variables. This is a genuine improvement over requiring unchanged heavy dictionary labels, but only for already verified bag support inside U.

## 2. Exact private-mode comparison, optionally with a small guard

Use the private block setting from the preceding theorem: an explicit tail block B of actual distinct active labels with nonzero projection modulo U, quotient rank r=1 or2, intersection H_B=span B intersect U of possibly large rank k, and a fixed complement P_B of dimension r. Every a∈B decomposes uniquely as a_H+a_P in those chosen subspaces. For any private phase psi∈P_B* (at most four), its signed local score is the EXACT sparse Fourier polynomial on the heavy overlap evaluation eta:

    F_psi(eta)=sum_{a in B} q_a (-1)^(psi(a_P)) chi_(a_H)(eta).

The desired message is m(eta)=min_psi F_psi(eta). The earlier algorithm enumerates all 2^k eta to compute it, measured feasible only if overlap rank small. We can sometimes avoid this by a rigorous dominance certificate for private modes.

Fix a candidate low-rank guard subspace G⊂H_B of rank g. For each guard profile zeta∈G*, seek a private mode psi0(zeta) such that

    F_psi(eta)-F_psi0(eta) >= 0
       for every private psi and every eta with eta|G=zeta.       (1)

It is essential this comparison holds on the ENTIRE relevant guard fiber, not merely for a convenient heavy candidate or actual target sample, because we are building an exact retained objective message before the heavy solve. Every guard profile is attainable on H_B and hence extends to U, by independent basis completion.

### Simple exact signed coefficient certificate

Choose a complement H_B=G direct-sum Cg. For each sparse character of the difference F_psi−F_psi0, write its normal h=g_h+c_h in these coordinates and replace chi_h by the fixed sign (-1)^(zeta(g_h)) times character of c_h. Aggregate EXACTLY identical residual labels and constants with their actual signs. The restricted polynomial has form

    D0 + sum_nonzero d_c chi_c,

so if D0 >= sum_nonzero |d_c| it is everywhere nonnegative on this fiber. This is the familiar absolute coefficient-dominance certificate, applied to the exact signed difference after guard restriction (not to unsigned label counts). If all alternative modes pass, (1) is proved for that profile. Repeat all 2^g profiles and at most 2^r candidate modes, allowing arbitrary tie choice. This test is sufficient, not necessary for true dominance; if no mode passes in some profile abandon that guard or use another verified certificate. No claim that a small successful guard always exists.

The case G=0 tests one uniform private mode on the whole heavy span. The earlier rank-one dominant signed coefficient absolute-Walsh elimination is a special case: one coefficient's absolute value dominating the sum of others fixes the sign of the private coefficient polynomial and thus its minimizing private bit.

### Stronger certificate using exact DP on the existing heavy bag support

When a guard basis can be chosen with every basis normal lying in E from §1, enforce its profile by hard unary pins assigned to respective containing bags. These conditions do not require changing or enlarging any bag span, and the previous exact functional DP already optimizes over ALL heavy functionals satisfying them; global phase compatibility is part of that DP. Each guard profile is attainable, so this conditional phase domain is nonempty.

For a private mode comparison difference, partition its EXACT original signed coefficient positions into the supported set E (including its constant), and outside nonzero positions. Denote the two parts D_E and D_out. Compute m_E(zeta), the true minimum of D_E over heavy functionals on U satisfying the guard profile, using the existing measured cut DP with the appended local pin predicates. If

    m_E(zeta) >= sum_{h outside E} |coefficient_h(D_out)|,

then for every such heavy phase, D_E+D_out >= m_E - sum_abs >=0, proving (1). Since all heavy evaluations extend their indicated eta and vice versa, this suffices for all eta in that guard fiber. This test can be strictly more powerful than the constant-minus-absolute-sum estimate because it optimizes supported correlations exactly. It does not assume the unsupported character values are jointly attainable at their worst lower bounds, merely uses a valid uniform lower bound. The supported DP costs 2^{O(w)} poly in the retained branchwidth regime for each comparison, with exact rational table values. If the guard basis is not bag-supported, use the simple coefficient certificate instead, or separately verify another decomposition; no unsupported local pins are silently introduced.

Optional implementation can first aggregate exact cancellations modulo the guard, if the surviving representatives' support membership is verified, then partition; the unaggregated-support version above already proves the dominance. No LP positivity approximation is used.

## 3. Exact sparse message expansion and mechanical acquisition

If a guard succeeds at every profile with selected mode psi0(zeta), then the true minimized conditional block message is identically

    m(eta)=sum_{zeta∈G*} I_(G,zeta)(eta) F_(psi0(zeta))(eta),       (2)

where each I is the ordinary full rank-g phase indicator. Exactly one indicator is one at any eta, and (1) proves its selected score minimizes among all private modes. Expand I as its exact finite character sum, multiply using chi_a chi_b=chi_(a+b), and aggregate coefficients over actual normal labels. Each F has at most |B| terms prior to aggregation; across all guard profiles the expanded list has at most 4^g |B| terms, i.e. 2^{O(g)} polynomial in block size, independent of overlap rank k. Coefficients exact rational signs and powers of two. Test whether the final nonzero character support lies in E (or the conservative original heavy-label set). If so, (2) is an EXACT admissible message under the previous quotient independent-block packing theorem, and is solved within the existing heavy bags. Store the private backfill mode psi0(zeta), which depends only on the true solved heavy guard profile. No full 2^k overlap table is needed. If message support test fails, skip that candidate or use a separately measured containing geometry; small guard rank alone does not justify new bag support.

A mechanical finite guard list is obtained by enumerating independent tuples of at most g nonzero actual derived offset vectors a_H of this block and deduplicating their spans (include G=0). This list has |B|^{O(g)} candidates. One can additionally test any supplied verified guard subspaces. Evaluate each guard's profile comparisons and support condition by the above certificates. For fixed g this is polynomial per candidate block (times 2^{O(w)} for the DP-assisted comparisons). Enumerating all generated guards with g=O(log N) gives N^{O(log N)} time, not automatically polynomial; if a polynomial-size guard bank is supplied, the evaluated guard factor 2^{O(g)} is polynomial for g=O(log N) or QP for g=O(log^2 N). Be explicit about this distinction. The original full overlap table method may also be tried for blocks of small k; either successful exact certificate admits a block.

After admission, the same explicit finite rank-one/two block bank and exact weighted matroid parity selection over independent quotient spans apply. Message evaluation/backfill is now via guard lookup rather than a full overlap truth table. The actual assembly of all chosen private complements with the heavy phase is unchanged (direct sum modulo U, so independent of guard overlap). All recovered original absolute coefficient mass, including any zero-quotient bag-supported labels from §1, is counted once, and the same exact retained optimization + legal odd trim gives D<=4tau on true YES. No original material bits or parity relations are dropped. This is a more flexible measured admission procedure, not a new generic matroid parity theorem.

## 4. Strict abstract large-overlap small-guard control

Here is a self-contained algebraic example where a low-width heavy bank admits an exact rank-one private message with arbitrarily large overlap rank, using only a rank-two guard. No actual physical stock or lower-bound claim.

Take independent normals a,b,e_1,...,e_k,p, k>=1. Let G0=span(a,b). The heavy dictionary contains the three nonzero vectors of G0 and, for every i, all four distinct normals e_i+g, g∈G0. Give these heavy labels any nonzero signed objective coefficients if needed to make them active. This heavy matroid has a branch decomposition of cut dimension at most three: organize each four-label fiber e_i+G0 as its own small subtree, along with a subtree for the three G0 labels, and connect those subtrees by a binary backbone. Any backbone cut separates whole fibers and possibly the G0 block. Spans on the two sides can share only G0, because the private e_i directions are independent and their fiber indices disjoint across that cut, so overlap rank <=2. Any cut inside one four-label fiber has one side contained in that fiber span, rank at most3; cuts inside G0 rank<=2. Thus explicit favorable width exists for all k.

The tail block consists of p, p+a, p+b and each p+e_i. Mod the heavy span U its rank is one with independent private complement <p>. Its heavy overlap is exactly span(a,b,e_1,...,e_k), rank k+2, because differences from representative p include all these vectors. Set the coefficients on p,p+a,p+b to the positive integer M0=k+1 and on p+e_i to 1. Then, writing the two private evaluations as the sign chi_p, the local score is

    chi_p * F,   F=M0(1+chi_a+chi_b)+sum_i chi_(e_i).

On the four profiles of the rank-two guard G0, the expression 1+chi_a+chi_b takes values 3,1,1,-1. The residual sum of k other characters has absolute value at most k<M0. Hence the sign of F is EXACTLY the sign of the first guard term, independently of ALL k other overlap directions (strict coefficient dominance margin). The best private sign is the opposite of that sign, requiring no enumeration of 2^(k+2) overlap phases.

Define s(eta)=(1+chi_a+chi_b-chi_(a+b))/2; on the four guard profiles this is 1,1,1,-1, precisely that sign. It is not a constant times any linear character, so merely changing the representative of the rank-one complement by a fixed heavy vector cannot make the optimal private mode globally constant: that would multiply its sign pattern by a single character. Explicitly |1+chi_a+chi_b|=(3+chi_a+chi_b+chi_(a+b))/2. Therefore the exact message is

    m=-|F|
      = -(M0/2)(3+chi_a+chi_b+chi_(a+b))
        -(1/2) sum_i [chi_(e_i)+chi_(e_i+a)+chi_(e_i+b)-chi_(e_i+a+b)].

Every nonconstant support vector is ALREADY in the displayed heavy dictionary. Thus it passes even the older, more restrictive heavy-label admission criterion; private backfill mode is the rank-two guard sign lookup. This proves exact low-width message assembly despite unbounded overlap k, with a genuinely nonconstant phase mode even allowing affine complement shifts. The control shows strictly more admission capability than a bounded-full-intersection-rank table, not a lower bound on other solvers (the entire example may have another convenient small-width view). No actual physical row source is asserted for this abstract signed vector example.

## Scope and provenance

Earlier signed Fourier absolute dominance and rank-one private elimination, Graph/C3 exact matroid bag polytope, and C7/C3 weighted independent quotient-block message packing are credited. New integration: free actual bag-character support rather than only heavy label list, exact dominance on finite measured guard profiles (using existing heavy DP where guards supported), and exact sparse message recovery without a small full overlap rank. All conditions are measured and verified; no claim of generic low guards, candidate coverage or useful weight mass. Actual physical gap witness requires a genuine target-covering odd chart and final legal trim/verification as in the mother theorem. Abstract proof only, no supplied data or raw experiment, no NP inclusion.
