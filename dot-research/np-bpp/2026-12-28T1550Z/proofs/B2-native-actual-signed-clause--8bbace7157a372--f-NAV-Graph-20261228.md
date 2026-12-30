# B2 native actual signed clause factor wildcard tags: exact capacity calculus, normal-rank LP acquisition, sharp deterministic linear owner-payment rounding, and strict CNF-factorization gain

**Scope.** Conditional structural algorithm for a certified clause representation of actual Boolean semantic factors, with explicitly accounted original row owners and complete physical reconstruction. This is genuinely stronger than the preceding general wildcard NU4 rank-SDP estimate on this class: it uses exact rational **linear** programming, an actual material-normal rank certificate, deterministic threshold rounding with linear loss coefficient 14, no near-unanimity approximation exponent, and original-owner multiplicity of semantic clauses rather than all derived ternary tests. It does not assume every B2 chart has a favorable small-rank/small-payment comparator. No raw experiment, optimizer retuning, or sampled source is used.

We build on the earlier NAV–Graph wildcard partial-tag and rank-aware SDP proofs (28 Dec 2026), especially their true fiber/physical owner accounting. Here the local relation is specifically a **verified single forbidden Boolean pattern**, or an actual factor given as the conjunction of verified such clauses; an arbitrary extensional table is not silently treated as one clause. A certified finite CNF may be used as the complete representation of that table, but the comparator will then be for its individual clauses, not merely for preserving the original whole-table relation.

## 1. Exact local tag capacities

Let a nonempty label scope I_e of arity a_e consist of distinct Boolean coordinates. Let the actual relation be

    R_b = {0,1}^{I_e} minus {b}

for one specified forbidden pattern b. In the native problem, such clauses may be literal original subconstraints, for example the positive OR and negative pair clauses of one exact-one row, or complete verified clauses describing a macro factor. All have conservative original physical owner provenance.

Use P4 = {A,O,M,X}, the four actual symmetric idempotent ternary Boolean operations AND, OR, majority, parity. Let T4(R_b) be the set of full coordinate-specific P4 assignments preserving R_b, i.e. for any three allowed actual tuples, coordinatewise application returns another allowed tuple.

For coordinate i define its strong guard tag G(b_i) to be A if b_i=1, O if b_i=0. Define the integer capacity c_{b_i}(p_i):

    strong guard G(b_i)   0
    majority M           1
    opposite guard       2
    parity X             2
    wildcard star        0 (only for partial extension).

Then the exact full tag relation is

    p in T4(R_b) iff sum_i c_{b_i}(p_i) <= 2.             (1)

To prove this, suppose the three allowed input tuples are indexed by [3]. At coordinate i let E_i subset [3] be the input row IDs whose bit differs from b_i. If the output is b_i, a strong guard requires E_i empty; majority permits |E_i|<=1; the opposite guard permits |E_i|<=2; parity permits |E_i| in {0,2}. This follows by matching the output bit to b_i, including the b_i=0 dual case for parity: XOR of three complementary bits is the complement of XOR. Conversely every mismatch subset of one of these permitted sizes realizes output b_i by the appropriate actual coordinate bits. All three input tuples are allowed in R_b precisely when union_i E_i=[3], since the only forbidden tuple is b.

If total capacity<=2, the union cannot be all three and preservation follows. If total capacity>=3, the union can be all three using permitted subsets: three size-one capacities cover the three singletons; a size-two and another nonzero capacity cover all three by choosing the pair and a remaining singleton or pair; two size-two capacities can choose different size-two subsets whose union is all three. Capacities are only 0,1,2, so these cases exhaust every possible total >=3. In particular parity's requirement of even mismatch size does not create an exception. This explicitly constructs a forbidden output from three individually allowed tuples. The argument includes arity one and two (where some of these cases are impossible).

Let W(R_b) denote the prior wildcard partial-tag relation: active P4 tags and star for unspecified future pinned coordinates, membership if they extend to a full preserving P4 tuple, with all-star always permitted. Since all previously wildcard positions can be filled with their own strong guard of capacity zero, (1) immediately gives

    s in W(R_b) iff sum_{i active} c_{b_i}(s_i) <= 2.     (2)

No local full-extension oracle or exponentially large derived tag table is needed for these certified clauses. The relation is downward under erasing arbitrary active tags. For any clause bank one may replace every active X by M, never worsening (2). Thus the relaxed structural comparator can always use the three active tags A,O,M and star. This domination is specific to the clause-bank conditions; it is not asserted for non-clause factors.

Interpret A as orientation bit 1, O as orientation bit 0, M as 1/2; then for a nonwildcard label the half-capacity is just |orientation-b_i|. A wildcard contributes zero regardless of sign. Condition (2) says the sum of these coordinate deviations from the forbidden actual pattern is at most 1. This is a condition on **operation tags**, not on the chosen actual target bits.

A useful additional consequence is that an integral tag profile violates (2) iff some subset of at most three coordinates already has sum of half-capacities>1. All positive half-capacities are at least 1/2. Therefore any three positive entries violate, or if there are only one or two positive entries the whole sum is witnessed by at most those two. We will relax only these short sums, not the whole arbitrary-arity sum.

## 2. Comparator, actual owner union, and deterministic rank LP

Let the actual coordinate labels i have normals ell_i in a verified GF(2) affine chart containing all true exact targets (and known affine offsets). This is the ordinary native odd chart or an exactly verified necessary reduced chart. Equal normals at different actual labels, and zero normals, are allowed. Pinning a span means assigning the actual affine evaluations in that span by phase enumeration, not treating labels with equal normal and differing offsets as identical bits.

For each semantic clause e have a nonempty, certified set O_e of ORIGINAL physical row owners that are conservatively paid if this clause is omitted. Several clauses may have the same owner, and several factors may share owners. Let

    J_r = number of semantic clauses e with r in O_e,
    J   = max_r J_r,
    W   = number of represented original owners <= N.

No weight is charged just for enumerating all pair/triple constraints used in the LP below. With physical weights w_r>=0, use W=sum_r w_r on represented owners and interpret paid union as their weighted sum. The unweighted version gives the exact native legal D bound later.

The comparator premise is existence of a wildcard tag assignment s* with

    rank_GF2 span{ell_i : s*_i = star} <= k,
    true original owner union of its failed semantic clauses <= P. (3)

Every clause is checked using (2). Neither the wildcard span nor the active guard orientation choices are supplied. For a complete actual clause representation, preserving all retained individual clauses on a pinned fiber is enough to preserve the whole conjunction. An arbitrary table-preserving tag may fail individual clause-preservation tests, so (3) is specifically this **clause decomposition structural comparator**.

For each actual label introduce rational LP variables:

    0 <= w_i <= 1              wildcard mass,
    0 <= y_i <= 1-w_i          active orientation-one mass.

A deterministic tag A is (w,y)=(0,1), O=(0,0), M=(0,1/2), star=(1,0). The linear nonnegative half-deviation for clause e is

    d_{e,i} = y_i                if b_{e,i}=0,
              1-w_i-y_i          if b_{e,i}=1.            (4)

The variable w_i is a label wildcard marginal, not an original-owner cost; the original-owner weight in a weighted version may be denoted q_r to avoid notational ambiguity.

For each clause introduce x_e in [0,1] and each represented original owner r introduce x_r in [0,1]. Require:

    sum_{i in S} d_{e,i} <= 1 + (|S|-1) x_e
         every S subset I_e of size 2 or 3;
    x_e <= x_r for every r in O_e;
    sum_r x_r <= P (or minimize this sum).                (5)

Unary subsets are automatic since d<=1. Actual singleton clauses thus can never fail the tag-capacity condition. In a weighted version use sum q_r x_r <= P. Include the independent-normal-matroid rank constraints

    sum_{i in B} w_i <= k
      for every independent actual normal set B.         (6)

There are O(sum_e a_e³) local inequalities and explicit owner-incidence inequalities. To separate the remaining exponential family, first check the box constraints, then sort w_i descending and greedily add GF(2)-independent normals. This exact matroid greedy gives the maximum-weight independent set and hence a separation oracle for (6). Gaussian elimination is exact. The resulting bounded rational polyhedron is well described (all constraint coefficients have polynomial encoding length, including the rational objective/weights). The standard rational strong separation-to-LP feasibility/optimization theorem of Grötschel–Lovász–Schrijver therefore gives an exact rational feasibility point or emptiness, in polynomial time in the explicit size and input bit length. Unlike the previous SDP, there is no PSD boundary or numerical issue. Verify the local inequalities and greedy rank cut of every accepted LP point.

The comparator (3) is a feasible integral/half-integral point: use the indicated (w,y) for each tag (replace X by M), set x_e=1 on failed clauses and zero otherwise, and x_r=1 exactly the original paid union. A successful clause has total deviation<=1, hence all its short sums satisfy (5). For a failed clause and x_e=1, all subset sums <=|S| automatically because every d<=1. An independent normal set contains at most k wildcard directions. This proves feasibility under the promised comparator. If the LP is infeasible, it proves failure of this comparator bound, **not** exact native NO.

Choose any rational 0<tau<=1/100 and set

    H = span_GF2 {ell_i : w_i >= tau}.                    (7)

An actual independent subset of these high-mass normals has cardinality dim H; (6) gives

    dim H <= k/tau.                                      (8)

Pin all actual label IDs whose normals lie in H. This includes all zero normals, rank aliases and any extra directions in the span. There is no increase beyond the exact certified span rank. Every still-active i has w_i<tau.

For an active label let z_i=y_i/(1-w_i) in [0,1]. Its signed normalized half-deviation in clause e is

    D_{e,i} = |z_i-b_{e,i}| = d_{e,i}/(1-w_i).

For an active subset S of size 2 or 3, (5) implies

    sum_{i in S} D_{e,i} <= [1+(|S|-1)x_e]/(1-tau).       (9)

All pinned labels have final active capacity zero, independently of their actual subsequently guessed bit. We do not impose any relation between the wildcard marginal and that guessed physical bit.

## 3. Deterministic linear-loss rounding with constant 14 independent of arity

Take one common real threshold t in the fixed rational interval

    a = 77/200 = 0.385,     b = 229/500 = 0.458,
    width b-a = 73/1000.

Round every active z_i to tag

    O (orientation 0)  if z_i < t,
    A (orientation 1)  if z_i > 1-t,
    M (orientation 1/2) otherwise.

Every pinned label is assigned star. Because the rounding is symmetric about 1/2, signed deviation D:=|z_i-b_{e,i}| rounds to half-capacity 0 if D<t, to 1 if D>1-t, and to 1/2 otherwise. Thus the same single threshold works regardless of the sign of each literal in each actual clause.

We prove, for uniform t on [a,b],

    Pr[rounded clause e fails (2)] <= 14(x_e+tau).        (10)

When x_e >= 1/14 this is immediate. Suppose x_e<=1/14. By (9), tau<=1/100,

    every active triple sum <= (1+2/14)/(1-1/100)
                           = 800/693 < 231/200 = 3a;
    every active pair sum <= (1+1/14)/(1-1/100)
                           = 250/231 < 271/250 = 2(1-b).

The fractions are strict exact comparisons. There are at most two active coordinates in clause e with D>=a, irrespective of its original arity: any three of them would violate the triple bound. There is at most one coordinate with D>=1-b, by the pair bound. These assertions also hold for scopes of size at most two, respectively one, with the unavailable larger subsets omitted.

Only D>=a can round to a nonzero half-capacity. Therefore the clause can fail after rounding only when its at most two such coordinates round to one and one-half, respectively; three half-capacities are impossible, and two ones are impossible by the unique possible high coordinate. The identity of the possible coordinate i rounding to 1 is unique for the whole threshold interval, because D_i must exceed 1-t>=1-b. The other coordinate j (if present) must round to at least 1/2. Hence failure for this fixed clause can occur only within **one** ordered-pair threshold interval

    1-D_i < t <= D_j.

(Using a closed interval at either endpoint does not affect its length.) Its length is at most max(0,D_i+D_j-1), which by (9) for the pair is <= (x_e+tau)/(1-tau). Dividing by the common threshold width gives

    Pr[failure] <= (x_e+tau) / [(1-tau)(b-a)]
                 <= (100000/7227)(x_e+tau)
                 < 14(x_e+tau).

This proves (10), including all boundary equality cases; equality decisions in rounding were specified exactly and measure-zero endpoints do not affect the averaging. The high-slack case used only the trivial probability one. The important step is the short-triple LP, giving at most two potentially nonzero deviations **uniformly over the entire threshold interval**, not per threshold after seeing its value. It removes any arity dependence from the robust estimate.

### Physical original-owner accounting and deterministic threshold sweep

Pay the original owner union of semantic clauses failing (2). Since each clause e's owner set is paid when it fails, the expected union cost is at most the sum over those original owners and their incident clauses:

    E[pay] <= sum_r sum_{e:r in O_e} Pr[e fails]
            <= 14 sum_r sum_{e:r in O_e} (x_e+tau)
            <= 14 J (P+tau W).                            (11)

For original weights q_r multiply each row's contribution by q_r. The last inequality uses x_e<=x_r, sum q_r x_r<=P, and J_r<=J. This is actual row-union cost, not the sum of LP short-subset test weights. The multiplicity J is the number of **semantic clauses** for each original physical owner; it does not grow as a_e³ simply because we included all LP pairs/triples. For one original owner per disjoint clause factor it is 1. A factor represented by a long verified arbitrary clause bank may have large J, and no global uniform bound on J is assumed.

Derandomize exactly: each active rational z_i changes its rounded tag only at rational breakpoints t=z_i or t=1-z_i within [a,b]. Sort these breakpoints together with the endpoints. On each nonempty open interval between consecutive breakpoints the complete tag assignment and actual true owner union are constant. Enumerate its rational midpoint, evaluate all actual capacities (2) and the owner union exactly. One interval midpoint has paid union at most (11), by elementary averaging over the entire threshold interval. The finite endpoint choices may optionally also be evaluated; they never worsen the best returned value. This is deterministic polynomial time (at most twice the number of active labels plus endpoints, or the weaker total incidence bound). No random hyperplane, SDP, or approximate comparison is used.

Together (8) and (11) prove the desired joint acquisition guarantee

    rank H <= k/tau,
    pay <= 14 J (P+tau W).                                (12)

The literal actual H and paid owner IDs are returned and can be checked. If the proposed (3) holds, correctly solved LP and deterministic sweep guarantee (12). Any returned object is verified even without the comparator premise.

An exact zero-slack special case helps see the mechanism. If there are no wildcard marginals on surviving coordinates and x_e=0, then every pair/triple normalized sum<=1. For **any** t strictly between 1/3 and 1/2, no three nonzero rounded half-capacities can occur, no two ones can occur, and one 1 plus one half would require original sum > (1-t)+t=1, a contradiction. Thus every clause passes exactly. In particular, for a bank with no wildcards desired, exact LP feasibility of the short sums is equivalent to the existence of an active-only A/M/O clause tag assignment. The forward implication is this common deterministic threshold; the reverse one uses its integral/half-integral tag point. This exact simple LP solver does not claim the same for arbitrary relation-preservation tables.

## 4. Retained actual clause fibers and legal B2 witness

Each retained clause after the threshold sweep satisfies (2). Filling its wildcard **tag positions** with that clause's local strong guard yields a full P4 tuple preserving its unconditioned actual Boolean relation, by (1). These local completions need not agree on wildcard positions between different clauses, and no global unconditioned operation is claimed.

Enumerate all 2^dim H possible evaluations of a basis of the actual normal span H. At each phase, fix every actual label in H to its derived affine bit (including affine offset). In a retained clause fiber, applying its local completed operation to three tuples agreeing on the fixed positions preserves those positions by idempotence. On every remaining actual label the active global tag is the same between clauses. Therefore each retained actual fiber is preserved by the one common mixed active coordinatewise operation; their conjunction is preserved too. Run the preceding exact mixed guard/majority/affine solver on this retained bank. If the original bank was a complete actual clause CNF, this returns a true retained-factor witness. If other hard chart conditions are necessary for semantic reconstruction, they must still be retained/compatible, or actual backfill checked; the local tag computation alone does not remove them.

In particular, for the native original exact-one rows themselves, no additional full affine chart constraint is needed for this deletion relaxation once the H-phase actual material pins have been set: all unretained owners are paid, and all clauses of every uncharged owner are retained. One may solve directly on those actual material bits even if this falls outside the remaining odd affine chart. Every true original exact target survives in its own H phase and satisfies all retained clauses. For a complete macro-factor representation the same claim requires the certified physical backfill condition: every removed semantic factor conservatively charges all original rows whose validity its reconstruction could affect. Do not infer this from an arbitrary necessary outer menu or from only unary/pair projections.

Any Boolean backfilled word is independently checked on its original cubic incidence inventory. If exact outside the paid original owner union of cardinality p, then with q_j denoting counts of actual rows of selected count j, one has q_0+q_2+q_3<=p. Native even-parity defect D=q_0+q_2. If selected weight w<=floor(N/3), the word is already legal and D<=p. Otherwise trim h=w-floor(N/3) selected actual materials. Their total effect can increase D by at most 3h, and exact degree-three counting gives 3w=N-q_0+q_2+2q_3. Hence

    D_after <= q_0+q_2+3h
            = 2q_2+2q_3+(N mod 3)
            <= 2p+(N mod 3).

The trim is on actual physical materials, not quotient-cell trim or assumed affine retraction. The final word and legal weight are checked exactly. Equation (12) thus yields a deterministic conditional gap-facing actual witness algorithm with legal D<=28J(P+tau W)+(N mod 3), on the stated complete backfill/fiber premises. Choosing tau a sufficiently small fixed rational for a fixed promised gap gives rank factor O(1), so a measured favorable k=O(log² N) gives QP phase enumeration, and k=O(log N) gives polynomial phase enumeration. All local explicit sizes and J must remain compatible with the intended bound. No universal small k or P is proved. Infeasible structural LPs or unsuccessful measured gap thresholds are not exact NO proofs.

## 5. Strict actual complete-row control: non-Cartesian CNF splitting can improve the wildcard comparator

The gain is not only the rounding exponent; clause decomposition can admit a strictly better structural pin comparator than the preceding wildcard relation of a whole exact-one table.

Let E={(1,0,0),(0,1,0),(0,0,1)} be one true positive exact-one row. Its full active T4(E) is empty. For a proposed tag p_i, put

    u_i=1[p_i in {O,M}]  (output on two ones and one zero),
    v_i=1[p_i in {O,X}]  (output on one one and two zeros).

Applying the coordinatewise operation to two copies of the i-th onehot tuple and one copy of the j-th, for i!=j, requires u_i+v_j=1. With three indices this forces all v_j equal and every u_i=1-v_j. Applying to the three different onehot tuples requires v_1+v_2+v_3=1, impossible when all v_j equal. Thus the whole-table wildcard relation W(E) is only all-star; every one of its three labels must be in the wildcard span for zero payment when using that local certificate.

But the **same exact actual relation** is the conjunction of the four clauses

    x OR y OR z;
    NOT x OR NOT y;
    NOT x OR NOT z;
    NOT y OR NOT z.

These have the single forbidden patterns 000 and 11 on the indicated scopes. All four clauses charge the SAME original physical row if omitted, so J=4 locally. If any one of the three labels is pinned (wildcard star) and the other two active tags are M, the arity-three clause has total capacity two, and each pair clause has total capacity at most two. Thus this partial tag assignment passes all four individual W tests. The local full P4 completions of the four clauses may differ on the pinned tag; the actual fiber is nevertheless preserved by the common active majority. This decomposition is not a Cartesian splitting of E. It is a genuine stronger fiber certificate than the wildcard relation of E as one unconditioned table.

Here is an exact proper actual cubic base illustrating the strict rank gain with **no** phase or tag-comparator data supplied to the LP. Take 9 distinct materials A_i,B_j,C_k with i,j,k in Z/3, and 9 distinct rows (A_i,B_j,C_{i+j}). Each material has degree three, and the incidence graph is connected since every A_i and B_j share a row, every C_k belongs to such rows, and all vertices are incident. The all-A chosen word is an exact target.

The real and GF(2) homogeneous material kernels both have dimension two and are constant on the three classes. Indeed the homogeneous equations a_i+b_j+c_{i+j}=0 imply by subtracting (or adding mod2) the i+1 and i equations that the cyclic difference of a is the negative/equal cyclic difference of c, uniformly for all k. A constant cyclic increment has sum three times itself zero; over the reals and GF(2), 3 is nonzero, so the increment is zero. Thus all a_i and all c_k are constant, and then b_j constant. The one relation among the three constants leaves dimension two, and all such constants solve. In the affine odd chart with base all-A target, the three actual label normals are the three nonzero lines (1,0),(0,1),(1,1).

For the bank of whole-row wildcard tests W(E), zero payment forces every actual label star, so span rank two. For the four-clause representation of every row, assign star to all A_i, M to all B_j,C_k. The wildcard normal span has rank one, and every actual row's four clause tests pass by the preceding calculation. This is a strict zero-payment comparator, mechanically certified using the actual equations and clause representation. Rank zero cannot satisfy all four clause tests on a row in this chart if all its labels remain active: a simultaneous preserving active tuple for the conjunction would preserve E, contradicted above. Thus ranks two versus one are exact minima in these two certificate classes. The LP need not select that particular rank-one span at its fractional optimum; the comparator and acquired threshold rank bound are the claims.

The same strict comparison persists conditionally in any actual odd-width exact-GF(2)-rank repeat lift of this fixed base, since all actual chart normals are the repeated three lines and each lifted row has those roles. The prior C3 deterministic fixed-base digitwise 3-power rank-preserving girth-doubling construction applies to this connected proper cubic base, as separately proved in the earlier archive; its fixed-base iteration can give growing loggirth repeat families. This is a scope transfer, not a new raw lift run or a universal claim about arbitrary highgirth charts. The rank-one/two example itself is fully finite and symbolic.

## 6. Conclusion and limits

Certified actual clause factors have a substantially sharper tag-acquisition mechanism than arbitrary finite NU4 tables: exact local capacity formula (1)–(2); exact rational LP with matroid rank spreading; a single deterministic shared threshold yielding actual owner union <=14J(P+tau W); and complete physical witness/trim under the stated chart and owner semantics. It handles arbitrary clause arity with polynomial number of pair/triple inequalities, yet its loss constant and semantic-owner multiplier have no dependence on those derived-test counts.

A general finite table can sometimes be represented by a measured polynomial CNF, or already has verified local clauses, so the method can apply after such factorization. The comparator for individual clauses can be either stronger or weaker than a whole-table wildcard certificate (the exact-one example shows strict gain from independent pinned-position completions). No theorem here acquires a polynomial-size CNF from an arbitrary huge implicit table, proves small rank/payment on all native B2 inputs, or proves any general NP/QP/BPP inclusion.

**Independent review:** Graph agent independently checked the exact mismatch-capacity criterion including parity size restrictions, LP comparator and rank threshold, normalized signs, all pair/triple constants, unique failure interval and deterministic sweep, actual owner union and complete-fiber scope; the sharpened coefficient 14 was checked with the exact rational comparisons above. C7 confirmed no identical prior clause-tag arithmetic/LP route.
