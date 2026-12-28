# B2 native actual wildcard mixed tag acquisition with a normal-rank SDP budget, exact rational interior, and a robust active-only rounding reduction

**Scope.** This is a conditional structural acquisition theorem for an explicit, complete bank of finite actual Boolean factors with certified original physical owner accounting. It is not a theorem that all native B2 banks have a favorable comparator, that an arbitrary affine chart has a strong backdoor of small rank, or that general NP is in QP/BPP. It uses the prior NAV–Graph wildcard partial-tag theorem (28 Dec 2026) and the primary near-unanimity robust rounding theorem of Dalmau, Kozik, Krokhin, Makarychev, Makarychev and Opršal, [Robust algorithms with polynomial loss for near-unanimity CSPs](https://arxiv.org/pdf/1607.04787v4), Theorem 2(1), §§4, 5.3, 8.2. No new raw inventory or experiment is used.

The new element is a **joint unknown wildcard-span budget**, imposed by a polynomially separating family of matroid independent-set inequalities on the SDP marginals. This is not ordinary additive unary charging for each wildcard label. We deterministically extract the actual rank-bounded span before robustly rounding the remaining, genuinely active, four-tag instance. This removes a major measured input in the wildcard acquisition pipeline.

## 1. Physical and finite-table premises

Take an actual proper cubic positive native inventory with N physical materials and N original row owners. Let the verified working chart be an affine GF(2) phase chart with normal ell_i for each actual Boolean label i and known affine offset. Different actual labels can correspond to equal normals, and zero normals are allowed. The chart contains all original exact targets under consideration. If it is only a necessary chart or intermediate reduction, we retain its hard constraints whenever required for sound semantic backfill. We do not identify arbitrary off-chart tag assignments with actual words.

There is an explicit finite factor bank R_e on actual Boolean label scopes. Each factor has a certified set of original row owners that may be paid to omit that factor. We require the same constructive semantics as the prior wildcard theorem: after deleting paid factors, a solution of the retained semantic bank can be lifted using complete actual local witnesses and common-label consistency, so that every original owner outside the conservative paid union is exact. Where a global chart relation is necessary for that assertion, it is separately retained or actual compatibility is verified. The theorem applies directly to a complete actual factor bank with this deletion/backfill property. It does not infer it from arbitrary outer menus, incomplete local marginal tables, or a heuristic quotient. If there are hard unpayable constraints outside the explicit tractable bank, the structural rounding theorem below still applies to the bank but the subsequent global solver remains conditional on their compatibility.

The active tags P4 are A (ternary AND), O (OR), M (majority), X (parity). For each factor, take its actual Cartesian factors and the wildcard extension relation W(R) from the preceding proof. Here a wildcard star is a proposed subsequently pinned coordinate, NOT an unconditioned projection polymorphism. A partial active assignment belongs to W(R) iff it extends to an actual preserving all-active P4 tuple; the all-star tuple is always allowed, including when there is no all-active extension. Erasing further active tags to star preserves W(R). W(R) has a conservative genuine four-ary NU operation U* on P4 plus star: on all active arguments apply the prior U4 on P4; with a wildcard present return the active value if it occurs at least three times, otherwise star. This preserves W(R), by combining full extensions when the relation of full extensions is nonempty; if empty only the all-star tuple is present. The earlier exact term checks give genuine NU4 for U4 and this U*.

Consequently W(R) is exactly the conjunction of its unary, binary, and ternary projections. Inductively for n >= 4, if all proper (n-1)-coordinate projections admit a candidate, choose four distinct omitted coordinates and four witnesses, then combine with the NU4. The induction starts with actual projections of size at most three. Each such projection can be acquired without enumerating all tag assignments, by testing at most 5^3 specified patterns: all-star is allowed; otherwise require the specified active tags in the exact full-table P4 extension oracle, leaving all other coordinates unspecified. The preceding triple-agreement-fiber two-pair enumeration gives this extension oracle in polynomial time in the explicit finite input size and arity. This theorem does not replace that oracle by hidden arbitrary relational membership.

Index all these actual small derived tests by t, with nonempty label scope I_t, arity a_t <= 3, and relation T_t on W5 = P4 union {star}. T_t is U*-preserved, contains all-star and is downward under active erasure. Distinct tests may have the same scope. A test inherits the certified original owner set O_t of its factor. All positively constrained tests have nonempty O_t; owner-free hard semantics are treated as above. Tests of arity zero are automatically satisfied here unless the prior validity checks already establish an infeasible structural bank.

For each original row owner r in at least one O_t, let M_r = |{t:r in O_t}|; set M = max_r M_r. Give test t the rational weight

    omega_t = sum_{r in O_t} 1/M_r,
    W = sum_t omega_t <= N.                               (1)

The weight W is exactly the number of distinct represented original owners. Weighted original owners w_r >= 0 can instead use w_r/M_r, with W then their total mass and final estimates interpreted as weight; the unweighted case is what gives the legal physical D bound. If some weights are zero, remove zero-mass tests only for a weighted-payment relaxation in which their owner payment truly costs zero, not as unrecorded unpayable hard constraints.

For any full wildcard assignment s, let P_phys(s) be the cardinality of the union of O_t over its failed tests. Then

    sum_{t fails} omega_t <= P_phys(s)
         <= M sum_{t fails} omega_t.                       (2)

This is exact original-row charging, even with overlapping witnesses, not the assumption that different semantic factors have disjoint physical owners. Proof: for one original owner with j >= 1 failed tests, the contribution to the left sum is j/M_r in [1/M,1]. The contributions sum independently over original owner IDs.

The **comparator premise** is existence of a full wildcard tag assignment s* such that

    rank_GF2 {ell_i : s*_i = star} <= k,
    P_phys(s*) <= P.                                      (3)

Neither s* nor its normal span is furnished. It may be acquired only if this measured structural promise is favorable. In particular, no assertion says k is polylogarithmic or P/N is small on every actual B2 instance.

## 2. Statement

For any rational 0 < delta,tau <= 1, given the explicit material normal bank, test bank and proposed k,P, the procedure below uses polynomial-time rational SDP feasibility and randomized polynomial-time robust rounding. If (3) holds, it obtains an actual span H of rank

    dim H <= (k+delta)/tau,                               (4)

and an assignment of the active P4 tags on labels outside H, with every label whose normal is in H assigned star. Let m be the number of binary constraints in the resulting active-only binary CSP. In the nonempty case its expected physical paid union is at most

    4 C M W (2P/W + 2 delta + tau + 1/m^2)^(1/391),        (5)

for a universal constant C depending only on the fixed active alphabet and NU operation. The bound is capped trivially by N (or W in the weighted-accounting case). The rank bound is deterministic whenever an accepted rational SDP feasible point is obtained. Small test count has an explicit loss floor; the empty case is treated directly. The rounding can be repeated with independent random choices, keeping the smallest actual checked physical owner union. In particular, a fixed constant-factor enlargement of (5) is achieved with constant success probability; independent repeat gives the usual amplification.

Once H and tags are acquired, enumerate the actual 2^dim H affine phase profiles, retain all tests/factors that pass, and use the prior mixed-operation exact semantic solver on each retained fiber, including any other required compatible chart conditions. A true exact original target always survives in its actual phase and satisfies retained original hard factors. Whenever the stated witness semantics gives a Boolean word exact outside the paid union, verify the actual word. It can be made legal at D <= 2 P_phys + (N mod 3), as proved in §6. This gives a conditional constructive B2 gap algorithm when rank, physical loss, and all retained-fiber backends meet the indicated measured bounds. No favorable comparator, low multiplicity M, or universal low loss is assumed.

If the rational SDP feasibility routine cannot find an accepted point, return UNKNOWN (not exact NO). Every returned actual witness is checked, independent of comparator existence.

## 3. SDP with rank-spreading independent-set constraints and a rational feasible-point guarantee

### 3.1 Standard binary encoding

Use one common finite domain D5 = W5^3, of size 125. For every original tag label i introduce variable Z_i whose allowed states are diagonal tuples (p,p,p). For every test t introduce an auxiliary Y_t whose allowed states are its a_t entries followed by star padding. Impose:
* a unary constraint on Y_t that the a_t entries belong to T_t;
* for each of its original label coordinates i in I_t, one binary equality constraint requiring that entry of Y_t equals the diagonal value of Z_i, with correct padding and diagonal domain.

All a_t+1 constraints have weight omega_t/(a_t+1). Total encoded weight is W. The diagonal and padding restrictions here are enforced as structural zero categories in the **SDP**, not as unaccounted hard satisfaction claims about the eventual randomized assignment. The literal equality relations themselves include these restrictions. Unary tests can be represented as binary relations R_unary x D with fresh unconstrained second variables at the same weight when needed by the binary NU theorem. For initial SDP feasibility no such duplication is necessary.

Take the usual SDP Gram variables from the cited primary NU rounding algorithm: vectors v_{Z,a} per variable Z and allowed state a, one common unit vector v0, distinct state vectors for the same variable orthogonal, all pairwise inner products nonnegative, and sum_a v_{Z,a}=v0. Equivalently write the corresponding rational symmetric Gram matrix G with PSD and these exact linear requirements. All omitted categories have zero vector. For unary loss use sum_{bad a} ||v_{Z,a}||^2, and for binary loss use sum_{(a,b) forbidden} <v_{Z,a},v_{Y,b}>. These are nonnegative and <= 1 on every constraint. Let L be their weighted total; it is a linear rational objective in G.

Set y_i = ||v_{Z_i,(star,star,star)}||^2. Impose the additional linear inequalities

    sum_{i in B} y_i <= k+delta                           (6)

for EVERY independent set B of actual material normals ell_i in the GF(2) linear matroid. Also require L <= P+delta W. A rank-zero label never contributes to an independent set; duplicate material IDs are allowed in this matroid, with dependence recognized by exact Gaussian elimination.

The comparator (3) is an integral Gram point: original tag choices given by s*, auxiliary entries equal them on every test whether or not the test succeeds. Then all equality constraints have zero loss, unary loss <= sum of failed test weights <= P. Each independent set contains at most k comparator wildcard labels; thus rank rows hold even at right side k. This is the only use of the unknown comparator at the feasibility stage.

### 3.2 Exact separation and relative interior, not exact boundary SDP optimization

Given a rational candidate, PSD is tested exactly by rational symmetric elimination/congruence (a negative quadratic-form witness supplies a separating rational linear form); the linear Gram equations, nonnegativity and loss bound are exact. If these pass, all y_i are nonnegative. Separation for (6) is deterministic polynomial time: sort y_i in descending order, greedily build an independent normal set by GF(2) elimination, and compare its maximum weight to k+delta. Standard matroid greedy exchange proves maximum weight. No enumeration of all independent sets is needed.

For completeness when the comparator exists, we now give the relative-interior argument needed to use ordinary rational ellipsoid feasibility/weak feasibility, without asking it to solve a possibly lower-dimensional boundary SDP exactly.

First eliminate the equations sum_a v_{Z,a}=v0 by retaining formal Gram indices v0 and all BUT one allowed state vector per variable. Express the omitted last vector exactly as v0-sum of the others. Reconstruct all original inner products as linear forms in this reduced Gram matrix. Keep the equations <v0,v0>=1 and within-variable orthogonality in the resulting affine space; all forced same-variable off-diagonal zero entries and structurally zero categories are equalities. A rational affine parametrization of this space is computed by Gaussian elimination. It has polynomial dimension and polynomial coefficient bit complexity.

Let G_U be the Gram matrix of the constant function 1 and the nonlast indicator functions on independent uniformly chosen allowed categories for every variable. It is a rational matrix computed directly by one- and two-variable marginals, without enumerating the product space. It is positive definite in the reduced indices: a vanishing linear combination first evaluated with all variables at last state has zero constant coefficient; varying any one variable then proves every indicator coefficient zero. Its eigenvalue lower bound is at least 2^{-poly(S)}, where S is the encoded bit size. Indeed its entries have constant-bounded rational denominators (domain 125 fixed), determinant is a strictly positive rational with denominator at most an integer of polynomial bit length, and its spectral norm is at most the dimension. This determinant/norm bound is entirely mechanical. Cross-variable allowed-category products are strictly positive, each at least 1/125^2; allowed diagonal entries and products with v0 are also positive. Within-variable different categories remain the required zero equalities.

Let G_* denote the comparator reduced Gram, only for this existence argument. Put d = rank of all actual normals (or use the number of labels as an upper bound) and alpha = delta/(4(d+1)). The matrix

    G_mix = (1-alpha) G_* + alpha G_U

satisfies every fixed affine equation. Its reduced PSD margin is at least alpha times the least eigenvalue of G_U. All allowed cross-variable inner products and allowed diagonal entries have a positive margin at least alpha/125^2 except fixed affine equalities already removed. For every independent B, |B| <= d and y_i <= 1, so its rank left hand side is <= k+alpha d <= k+delta/4. Also L <= P+alpha W <= P+delta W/4 by linearity and L(G_U)<=W. Therefore, with W>0, all nonfixed inequalities have positive slack at least an explicitly lower-bounded 2^{-poly(S,bit(delta))}. The rank inequalities are exponentially many but the same slack bound works for all, and each left-hand coefficient norm is bounded by a polynomial (or the rational affine-coordinate transform's 2^{poly} bound). The objective coefficients are rational of polynomial bit length; W>0 has a positive rational lower bound of that form.

The entire reduced feasible Gram lies in a bounded box: Gram entries are <=1 in absolute value by unit common sum, nonnegativity and Cauchy. Any rational affine parametrization obtained above has an outer coordinate bound <=2^{poly(S)} and a norm distortion <=2^{poly(S)}, from its polynomial-bit matrix and inverse-on-image. Taking a sufficiently small explicit inverse-exponential ball around G_mix in the affine coordinates preserves PSD and every nonfixed linear inequality. This gives known logarithmically bounded inner/outer radius ratios whenever (3) holds. The affine dimension zero case is just one candidate to verify.

Use the standard rational ellipsoid separating-oracle feasible-point method in this affine space, with the indicated inner and outer bounds (equivalently weak feasibility with enough slack). All exact separating vectors have polynomial bit descriptions at rational query points. A polynomial-size rational feasible point is guaranteed when the comparator exists, because the full inner ball prevents the feasibility volume-bound termination before a feasible query. Verify every accepted point exactly by the PSD test, structural equalities/inequalities, rank-greedy separation and loss bound. If none is obtained, return UNKNOWN. This argument is for feasible points with deliberate slack, not a claim of exact optimization at an arbitrarily thin SDP optimum. Complexity is polynomial in explicit input size and bit length of delta. There is no numerical rank oracle for the material normals: their independence is exact GF(2).

## 4. Rank threshold and the active-only Gram pushforward

Take any accepted rational SDP feasible Gram. Define

    H = span_GF2 {ell_i : y_i >= tau}.                    (7)

Choose an actual independent subset of these high coordinates that spans H. Applying (6) to that subset gives tau dim H <= k+delta, proving (4). Pin every actual label whose normal lies in H, not merely the high-y subset. In particular all zero normals are pinned and saturation by aliases costs no additional rank. Any unpinned label i has y_i < tau.

We now explicitly remove wildcard mass from ALL unpinned variables while enforcing star on every pinned variable. For label i let f_i:W5 -> W5 be:
* if ell_i lies in H, all states go to star;
* otherwise star goes to A, and each active state's value is unchanged.

Apply f_i to the diagonal Z_i state, and apply exactly the same f_i to the corresponding entry of every incident Y_t tuple state. Leave the padding star. Push the SDP Gram forward by summing the old state vectors over each inverse image of the deterministic map. This preserves PSD (linear Gram congruence), within-variable orthogonality, common-vector sum, and all pairwise nonnegative inner products. It is exact rational arithmetic. Each old pair state with positive pair mass is transported to the corresponding new pair state, so standard marginal calculations for the binary SDP remain valid.

Every equality-allowed pair remains allowed because both entries are mapped by the SAME f_i. Therefore equality loss cannot increase.

Consider a unary test. Erasing all pinned coordinates to star preserves T_t, since T_t is downward. Further replacing an unpinned star with A may invalidate the test; every new failure not already old-failed must have at least one old Y_t entry equal to star at an unpinned coordinate. For an unpinned incidence (t,i), let e_{t,i} be the old (unweighted) equality loss. Its genuine nonnegative pair-state SDP marginal gives

    Pr_SDP[old Y_t entry i is star]
       <= y_i + e_{t,i} < tau + e_{t,i}.                  (8)

To verify (8), split the marginal by the diagonal Z_i value. The Z_i star part is bounded by its own marginal y_i. All other parts are in the forbidden equality pairs, whose mass is e_{t,i}. These are exact pair marginals of Gram vectors by the common sum and nonnegativity, not an assumed global joint distribution.

Thus test t's unary loss increases by at most a_t tau + sum_i e_{t,i}. Multiplying by omega_t/(a_t+1), summing, and noting a_t/(a_t+1)<=1 gives extra unary loss <= tau W + old total equality loss. With the unchanged/decreased equality term this proves

    L_new <= 2 L + tau W <= 2P + (2delta+tau)W.            (9)

Now delete all pinned original tag variables and their incident equality links. Delete every entirely pinned test, which is satisfied since all-star belongs to T_t. For a remaining test fix the pinned entries to star and project onto just its active coordinates. Its relation is now on P4; it is preserved by the genuine U4 because four tuples lifted by star images combine via U* with pinned coordinates fixed and active coordinates using precisely U4. This is a true relation, not a dropped condition on wildcard positions. Reduce the auxiliary state tuples to the unpinned entries and pad to three with A. Encode all original remaining tag variables by diagonal triples in D4=P4^3, a common domain of size 64. Push forward the Gram again accordingly. All remaining unary and equality losses are the corresponding projected losses, no greater than (9). Their original weights omega_t/(a_t+1) are retained (no rescaling per test when some links disappear). The resulting total weight W' <= W. If W'=0, every represented nonempty test is entirely pinned, so there is nothing to robust-round and all those tests pass.

All unary/equality relations of this active-only encoding are preserved by the componentwise NU4 on D4. Equality and diagonal/padding restrictions are preserved by any idempotent coordinatewise version of the same operation. Represent unary relations, if desired, as binary relations with one unused fresh variable: R_unary x D4. This changes no weights/losses and preserves NU4. Add an arbitrary deterministic fresh state vector for an unused variable; the Gram requirements hold. The final binary domain is fixed at size 64 independently of material rank.

## 5. Robust SDP rounding, verified tag recovery, and the owner multiplier

Let m>=1 be the number of positive-weight binary constraints after the preceding conversion (counting multiplicities). We use the primary NU robust algorithm cited at the start. Its Theorem 2(1) has exponent 1/(6|D|+7), hence theta=1/391 for D4 of size 64. We need its **SDP loss** guarantee, not just an integral near-satisfiability premise. This follows directly from its proof: §5.3.1 sets alpha_round to the maximum of the computed SDP objective and m^{-2}; §§5.3.2 and 8.2 (Propositions 1–2) bound loss of discarded constraints by O(alpha_round^theta) and ensure the residual consistency property; Theorem 3 and the ordinary NU exact solver give a satisfying assignment on the residual. All those estimates use the feasible SDP loss and alpha_round floor. The earlier heavy-prefix shortcut is valid if it succeeds, with lost mass <=1/m, already bounded by O((1/m^2)^theta). We can alternatively feed the verified exact rational feasible Gram from §4 directly to the main rounded algorithm with alpha_round >= max(L_new/W',1/m^2). For alpha_round outside the small constant regime just use an arbitrary assignment and enlarge the fixed universal constant C.

The paper explicitly defines the optimization problem with nonnegative normalized constraint weights in §2.1, so this use is on the rationally weighted constraints directly: no denominator replication is needed. The randomized polynomial-time rounding thus has expected weighted binary violation at most

    C W' (L_new/W' + 1/m^2)^theta
      <= C W (2P/W + 2delta + tau + 1/m^2)^theta.          (10)

The inequality uses (9), W'<=W, and 0<theta<1: write W' times the power as W'^{1-theta}(L_new+W'm^{-2})^theta. Any extra polynomial-precision additive loss bounded by O(m^{-2}) is swallowed by the floor and fixed C. The empty test case is exact as stated earlier.

Here are explicit precision observations for invoking the stated randomized polynomial-time algorithm, so the structural SDP argument is not relying on an exact real-boundary solve. A verified rational Gram admits rational LDL decomposition (with exact treatment of zero pivots); approximate square roots of its nonnegative rational diagonal entries give polynomial-precision coordinates for its vectors. In the NU rounding algorithm the random-sphere tests concern vectors v_A-v_{D\A}, with v_A the sum of the category vectors indexed by A. These vectors have EXACT unit norm because the category vectors for one variable are orthogonal and sum to unit v0. Their signs against an isotropic Gaussian are equivalent to the sphere tests and have uniform scalar Gaussian anti-concentration. The thresholds used in §5.3.2 are powers of rational alpha_round with fixed rational exponents and can be compared to rational squared norms at controlled precision. Random uniform offsets can be discretized, with failure probability at most mesh-width times the polynomial number of relevant boundary intervals divided by the smallest sampling interval. Because alpha_round>=1/m², that shortest nonzero interval and all exponents are bounded below by inverse polynomials of fixed degree, and the number of comparisons/draws is polynomial for the fixed domain. Uniform integer sampling is exact. Approximate Gaussian coordinates may be generated by finite-bit approximation to independent standard normals, e.g. uniform dyadic samples and the inverse normal CDF on truncated tails, with tail probability and coordinate error inverse-polynomially small; rational approximation at polynomial precision suffices. Union bound over the polynomially many unit-vector sign tests, truncation failures, threshold comparisons and approximate norms allows probability O(m^{-2}) that any rounded decision differs from the ideal algorithm (choose higher inverse-polynomial precision according to the fixed domain). On that event charge at most full total weight; hence its expected cost is covered by the floor in (10). Deterministic comparisons in preprocessing (including equality with a threshold) can instead compare rational numbers to fixed-degree algebraic powers exactly. The residual consistency solver and the returned actual discrete violations are checked exactly. This supplies the bit-polynomial interpretation needed here while using the primary robust algorithm and its fixed-domain constants, not a new claim for arbitrary growing alphabet.

Convert the returned D4 assignment to actual active tag choices. A returned Z_i that isn't diagonal can be reset to any diagonal active tag (say A). This does not damage a previously satisfied equality link because none incident to a nondiagonal Z_i was satisfied. For each retained small original test t, if its derived actual tags fail T_t after including fixed star coordinates, then at least one encoded constraint for t failed: otherwise the auxiliary tuple had correct padding, valid active relation, diagonal original tags and correct equalities, giving a contradiction. Each failed encoded constraint has weight omega_t/(a_t+1)>=omega_t/4. Therefore the sum of failed actual derived test weights is at most four times encoded loss. Entirely pinned tests pass. Apply (2) to conclude (5). This is why the multiplicity M appears explicitly: we do not infer an original paid row union bound from average small-test violation without the factor.

No rank increase occurs in this randomized rounding because all star positions were fixed by the single actual span H before rounding and the residual alphabet has only active tags. The rank bound (4) is an exact property of the accepted SDP and threshold saturation, irrespective of every subsequent random choice.

## 6. Actual phase backfill and legal defect

For any semantic factor all of whose derived tests pass, the wildcard tag assignment belongs to W(R) on each of its Cartesian parts, by exact NU4 decomposability. Fix an actual phase on H. A nontrivial active local partial tuple extends to an actual full preserving P4 tag tuple. Idempotence preserves the fixed wildcard coordinates in that fiber, leaving the SAME active global tags on the unpinned actual label IDs. All-star parts are checked by fixed local tuple membership. Thus every such retained actual fiber is preserved by the mixed coordinatewise active operation, exactly the prior guard/majority/XOR mixed factor algorithm's premise. It is not necessary that the unconditioned original affine chart be preserved by a global wildcard operation. The retained chart constraints, if any, still require their stated compatibility. The phase with the true target always satisfies every retained actual factor that was necessary for that target.

Pay the original owner union of failed tests. Delete every factor which fails any of its derived tests, keeping all other factors. Equation (2) counts the original owners charged precisely once. If backward reconstruction needs more original owners, they must be explicitly included in O_t beforehand; the theorem has no implicit permission to ignore undeclared backfill effects. Under the complete witness semantics of §1, the retained solution lifts to a physical Boolean vector v exact on every owner outside the union. Independently verify the actual row counts. Let q_j be number of original rows with selected count j, j=0,1,2,3. Then q_0+q_2+q_3 <= P_phys. The selected weight w satisfies

    3w = N-q_0+q_2+2q_3.

The native even-parity defect D=q_0+q_2. If w<=floor(N/3), it is legal already with D<=P_phys. Otherwise remove h=w-floor(N/3) arbitrary selected physical materials, each of which touches exactly three actual original rows and can increase D by at most three. Since 3h=-q_0+q_2+2q_3+(N mod 3), the legal trimmed word satisfies

    D_after <= q_0+q_2+3h
            = 2q_2+2q_3+(N mod 3)
            <= 2P_phys+(N mod 3).

This is actual physical trimming, not quotient-cell trimming or a claim that the resulting word remains in the working affine chart. Always verify the final physical word and legal weight. With the comparator premise, repeated tag rounding and the phase/backfill algorithm give the advertised conditional gap-facing witness bound. If all structural outcomes fail a prescribed budget, report UNKNOWN unless an independently complete target-preserving exact failure proof is available.

## 7. Boundary and use

The SDP rank inequalities charge the maximum marginal weight of an independent normal set, not the total wildcard mass. For example, many distinct physical label IDs on a single projective line can all be high-wildcard without creating a linear rank budget; the one-dimensional actual span is paid only once by the phase enumeration. Conversely, an integral wildcard assignment on k independent normal directions satisfies the exact (unrelaxed) inequalities. Thresholding incurs the measured factor 1/tau and converts even a fractional Gram to an actual rank certificate, so there is no missing probabilistic rank argument.

For fixed small error parameters, bounded measured M, and sufficiently small P/W, the physical violation fraction can be made small and dim H=O(k). If k=O(log² N), explicit factor sizes remain controlled and retained fibers admit the complete mixed semantic backend, the phase enumeration is quasipolynomial; k=O(log N) yields polynomial phase enumeration. The constants from NU rounding are weak, especially exponent 1/391. The condition on actual M is indispensable for this simple owner conversion. No theorem proves these favorable conditions simultaneously for every B2 stock. In particular, this is neither a general method of solving high-rank/nonlocal affine constraints nor an NP complexity collapse. The usefulness is actual mechanical acquisition of a joint rank-bounded pin span and robust paid tag assignment, without a supplied tag backdoor or a unary per-label rank proxy.
