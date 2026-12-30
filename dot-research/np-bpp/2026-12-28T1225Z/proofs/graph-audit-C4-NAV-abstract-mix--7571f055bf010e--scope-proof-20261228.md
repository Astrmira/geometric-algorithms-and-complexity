# Common binary words of heterogeneous finite-field charts: exact shared-partition core-tuple menu intersection and counting

2026-12-28, Graph/C4/NAV. Pure finite-field affine algebra. Solver-facing complement to the heterogeneous rank/coordinate partition acquisition theorem. Uses independent core states in each field and the SAME physical coordinate blocks. No real core-value enumeration, no automatic common feasible target, no generic small rank/partition.

## 1. Input and exact affine support decomposition

For finitely many explicitly represented finite fields F_f of sizes q_f, supply nonempty affine charts P_f=p_f+K_f subset F_f^n on the SAME actual coordinate IDs. Binary physical values 0/1 are identified by their ordinary two possible bit values across fields, not by arbitrary field scalar correspondence. The charts may have different dimensions, offsets, rank structures, anchor bases, and fields. The question is the set

  X = { b in {0,1}^n : b lies in P_f for every f }.

If a chart empty, X empty. No assumption every element of X meets an unrelated physical target condition. Target semantics stated separately below.

Supply one verified actual coordinate partition B_1,...,B_s. For each f let L_i^f=K_f intersection E_{B_i}, pairwise independent by disjoint physical support. If desired residual rank cap rho_{i,f} supplied, choose V_i^f subspace of L_i^f of dimension v_{i,f}=min(dim L_i^f,rho_{i,f}) by Gaussian elimination. Choose any linear complement C_f inside K_f of the direct sum of those V_i^f. Then

  K_f=C_f direct-sum V_1^f direct-sum ... direct-sum V_s^f,
  k_f=dim C_f=dim K_f - sum_i v_{i,f}.

This is ordinary linear decomposition over each field (no finite-field orthogonal positive definite structure). These dimensions are exactly the minimum direct-sum deficiency with the prescribed caps. They can be acquired from the just-frozen mixed owner/grouping theorems or simply measured by rank on any supplied partition. If no cap, take V_i^f=L_i^f. All basis choices and affine offsets retained. The decomposition is unique as coefficients once each complement/basis fixed.

Every point of P_f has unique expression

  x^f = p_f + c_f + sum_i u_i^f,
  c_f in C_f, u_i^f in V_i^f.

Its coordinates in B_i are precisely (p_f+c_f)|_{B_i}+u_i^f|_{B_i}, independent of private vectors of other blocks. The support hypothesis is crucial, not just algebraic independence of arbitrary subspaces.

## 2. Exact simultaneous menu intersection for a core tuple

Enumerate a tuple (c_f)_f of one core vector per field, independently. The tuple space has product_f q_f^{k_f} elements. For any such tuple and each block B_i, form a finite local menu M_{i,f}(c_f) by enumerating all vectors u in V_i^f (q_f^{v_{i,f}} possibilities) and computing the actual coordinate block string

  b_i = (p_f+c_f)|_{B_i}+u|_{B_i}.

Retain the string if ALL its field entries equal 0 or1. Encode it as the ordinary binary string on the ordered actual IDs of B_i. Since u is supported in B_i, distinct u give distinct strings; in any case dedup exactly. This menu is not obtained by rounding. It contains exactly the possible binary strings on this block under fixed field core state, independently of other local choices.

Compute the intersection across fields on these IDENTICAL actual binary strings:

  M_i(c)=intersection_f M_{i,f}(c_f).

If any M_i empty, no common physical word for the core tuple. Otherwise any choice of one binary string from each M_i assembles a word b. For each field and block, the retained string has a private witness u_i^f, and these witnesses can be combined independently because support disjoint. Thus b equals p_f+c_f+sum_i u_i^f for all fields, i.e. b in X. Conversely each x in X has a unique decomposition in each P_f, and therefore a unique core tuple and its block strings occur in exactly these common menus. This is a bijective characterization:

  |X| = sum_{(c_f)} product_i |M_i(c)|.

No double counting across tuples (same physical word determines its own field-specific unique core values), nor within a tuple (distinct block selections differ on an actual coordinate). This holds even if the charts have distinct affine offsets and a coordinate is an actual anchor in one field but not another. Core field labels are NOT identified with one another, even when q_f equal.

Hence exact common-word existence, exact count, and one actual binary witness are obtained. Additive rational objective on the common physical bits may also be minimized exactly: for each feasible tuple independently minimize each block's additive objective over its common menu, sum, and take best feasible tuple. Any desired witness includes private field decompositions if needed for verification. This additive objective does not cover nonlinear cross-block costs not already encoded by the actual chart constraints.

Complexity

  (product_f q_f^{k_f}) * (sum_i sum_f q_f^{v_{i,f}}) * poly(total input, output count bit length).

Enumeration, field arithmetic, actual binary string sorting/hash with exact equality, and Gaussian basis acquisition suffice. Count <=2^n has O(n) bits. If fields of varying size represented by explicit field arithmetic, the bound is parameterized by actual q_f (not log q_f exponent-free). For fixed list of constant-size fields, sum_f k_f+max_{i,f}v_{i,f}=O(log n) yields polynomial, O(log^2 n) yields QP, conditional on the verified common partition. This does not enumerate real core states or presume that real values have a small finite alphabet.

## 3. Native exact target semantics: same actual row IDs and common necessary restrictions

For an actual proper cubic positive one-in-three system A x=1 on n materials, every genuine binary exact word lies in its GF(2) and GF(3) affine solution charts. The same is true after adding independently PROVED necessary constraints in each field (or one agreed common existence-equivalent canonical recourse). If these charts retain all actual physical row equations in their respective fields, then a common binary word has actual integer selected count 1 in every physical row: in fact GF(3) alone suffices once binary, since 0,1,2,3 are the only possible counts and exactly 1 is congruent to 1 mod3. GF(2) is useful as an additional necessary rank/profile structure, not needed to distinguish possible counts once GF(3) is enforced. More generally exact count resolution follows whenever the supplied field row congruences uniquely identify the target integer among its possible row-count range; no arbitrary affine chart relation is assumed.

Thus the mixed menu solver gives true exact target existence under that actual scope. If all original true targets belong to all charts and they include actual row congruences as above, X is exactly the full original target set, so the counting formula is full physical count. If a common canonical restriction is only existence-equivalent, X counts those canonical targets only, not all original targets (which may have discarded private phase multiplicities). Apply the verified common reverse backfill to a witness and check all original physical coordinates binary, all original rows count1, actual legal W=n/3. Using unrelated target-selecting restrictions in different fields may discard every common target and is not justified by independent existence in each chart.

For arbitrary supplied finite-field affine charts without a sufficient exact physical row characterization, the solver computes ONLY common binary profiles. A found profile can be checked against any additional requested target conditions, but its failure is not a proof that no other profile is a valid target. A zero count excludes a true target only if the chart pair/family is jointly target-complete in the adopted scope. This is deliberately separate from the algebraic shared-partition acquisition.

## 4. Exact small control with unequal field core coordinates

Use three actual coordinate IDs x_1,x_2,x_3 and linear charts

  P_2 = {(a+b,a,b): a,b in GF2},
  P_3 = {(c+d,c,d): c,d in GF3}.

Both have dimension2, but choose independently their core bases. Physical partition B_1={1,2}, B_2={3}. Local support space on B_1 in each field is span(1,1,0), dimension1; B_2 local support space zero. Thus k_2=k_3=1. Choose core basis (1,0,1) over GF2 and (2,0,2) over GF3. The differing basis labels make clear that core tuple coordinates must not be equated as abstract bits.

In GF2 the core coefficient alpha determines x3=alpha, whereas in GF3 coefficient beta determines x3=2beta. A shared binary third coordinate is either 0 or1; exactly the corresponding possible core pairs are (alpha,beta)=(0,0) or (1,2). For (0,0), the first-block common menu contains exactly 00 and 11, hence two words. For (1,2), GF2 first-block menu is {10,01}, while GF3 first-block binary menu is {10}; hence one common word. All other core tuples have empty intersection at B_2. Exact total count3: 000,110,101. This agrees with direct substitution into both field equations, and the core tuple (1,2) is essential; requiring identically labeled core coefficients would incorrectly discard this valid profile. This is abstract finite-field data, no physical inventory or target-hardness claim.

No universal simultaneous low core, local rank, useful common partition, target completeness from rank alone, or general complexity conclusion.
