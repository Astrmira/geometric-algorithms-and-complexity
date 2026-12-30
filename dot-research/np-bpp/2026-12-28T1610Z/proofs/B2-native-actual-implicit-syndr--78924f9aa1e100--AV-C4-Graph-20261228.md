# B2 native actual low-rank implicit GF(2) affine syndrome factors: full P4/P5 and wildcard tag acquisition FPT by identical-column homogenization, commutative term and sparse zero-outside fibers

**Main result.** A factor given implicitly by a rank-r affine syndrome map and an actual allowed syndrome table (arbitrary allowed set, not necessarily affine or one forbidden syndrome) admits exact acquisition of all unary, binary, ternary projections of its full mixed P4/P5 preserving tag relation in deterministic 2^{O(r²)} poly(a) time, where a is the actual label arity. The same gives the wildcard partial tag relation, common global tag acquisition over overlapping implicit factors, and local extension queries with arbitrary unary tag lists via the acquired projection bank. This avoids both the exponential actual Boolean relation table and the a^{O(r)} raw support enumeration used directly on the full label set. It includes active parity X, unlike the preceding FPT compressed prime A/O/M certificate. It does not prove that all actual B2 banks have low syndrome rank or a favorable nonprojection/low-paid solution. No new raw inventory was sampled.

Credit the C4 zero-outside closure-failure sparsification for implicit syndrome factors (28 Dec 2026) as the core reduction after truncating type classes. The new step is exact symmetrization of **unknown preserving operation tags**, via one explicit commutative idempotent tag-level term which can make all labels of an identical-column class carry a common tag even though the full tag algebra has no global lattice order. It handles arbitrary actual prescribed labels, not a supplied homogeneous tag bank. Together with our earlier verified genuine conservative NU4 on P4/P5 and wildcard partial-tag relations, this yields an actual FPT extension oracle and exact global acquisition. Graph and C4 independently reviewed the symmetrization, sparsification, bidirectional truncation, and NU4 backend.

## 1. Actual implicit factor and tag languages

Let I be the actual coordinate IDs of arity a. An implicit factor is

    R = {x in {0,1}^I : c + Lx in M},

where L has full row rank r over GF(2), c is a specified affine offset, and M subset GF(2)^r is the explicit allowed syndrome set (or a verified membership table on these 2^r syndromes). Write c_i for the column belonging to actual label i, using c for the offset separately. Remove redundant rows by exact Gaussian image coordinates if necessary, preserving the actual allowed syndrome test. If M is empty, the mandatory actual Boolean factor is infeasible (for the purely tag-preservation question every tuple vacuously preserves the empty relation, so return the full tag relation); otherwise R is nonempty by surjectivity. When r=0 the relation is empty or full and preservation trivial, so no support algorithm is needed. Zero columns and repeated actual column values are allowed. No explicit list of Boolean tuples R is required.

The domain P4 consists of the actual symmetric idempotent ternary Boolean operations

    A(x,y,z)=x AND y AND z,
    O(x,y,z)=x OR y OR z,
    M(x,y,z)=majority(x,y,z),
    X(x,y,z)=x XOR y XOR z.

Here the majority operation's tag M and the factor's allowed syndrome table M have different roles; in formulas below the latter is understood from the syndrome predicate. P5 adds P(x,y,z)=x, the first projection (NOT a wildcard). For a chosen tag alphabet D=P4 or P5, the full local tag relation T_D(R) is all tuples p in D^I such that coordinatewise application to ANY three actual allowed tuples stays in R. This is a relation on actual label **operation tags**, not on target material Boolean values.

The prior NAV P4 and P5 proofs gave explicit genuine conservative four-ary near-unanimity operations U4_D on these tag alphabets, built as terms by ternary Boolean operation superposition. Consequently every full preservation tag relation T_D(R) is preserved by that same U4_D, even for an implicit R. This holds because the term is made by repeated composition/permutation/identification of actual preserving operations. The near-unanimity identity also preserves every unary tag list by conservativity. We use its established exact three-decomposability and fixed-domain CSP algorithm (standard bounded strict width / near-unanimity). For reference the primary general NU exact solver is also Theorem 1 of Dalmau et al., [Robust algorithms with polynomial loss for near-unanimity CSPs](https://arxiv.org/pdf/1607.04787v4). With explicit finite input tables, one may first replace each relation by all its at-most-three-coordinate projections and use the fixed NU consistency backend. No growing alphabet is introduced in the present theorem.

Our extension problem: given optional unary allowed tag lists on actual labels, find a full preserving tag tuple respecting them, or certify none in the requested tag alphabet. The eventual global tag CSP will use exact projections of each implicit local factor, with shared actual label IDs across factors. The query procedure in §§2–4 initially handles a special class of lists directly; §5 extends it to all unary lists by first acquiring projections.

## 2. Explicit commutative tag term, and exact identical-column/list symmetrization

For tags p,q,r,s (actual ternary operations), define operation-superposition:

    Phi(p,q,r,s)(x,y,z) = p(q(x,y,z),r(x,y,z),s(x,y,z)).
    F(p,q) = Phi(p,p,q,q).
    J(p,q)(x,y,z) = p(q(x,y,y),q(y,z,z),q(z,x,x)).
    S(p,q) = F(J(p,q),J(q,p)).

On P4, F(p,q)=q when p=M, and F(p,q)=p otherwise. In particular AND absorbs any idempotent q on its true support, OR absorbs on its false support, and the two q copies cancel in XOR. Direct evaluation on the eight Boolean input triples gives the following exact S table (rows/columns A,O,M,X):

          A  O  M  X
    A     A  M  A  A
    O     M  O  O  O
    M     A  O  M  X
    X     A  O  X  X

Thus S is commutative and idempotent, and is itself a genuine tag term preserving all T_P4. It is not claimed to be associative on the full alphabet. Its important properties are:
* pairing A and O yields M, removing both guard orientations;
* on either restricted palette {A,M,X} or {O,M,X}, S is the minimum of the total order guard < X < M.

For P5 let

    Rot(p,q)(x,y,z) = p(q(x,y,z),q(y,z,x),q(z,x,y)).
    S5(p,q) = S(Rot(q,p),Rot(p,q)).

If q is a symmetric active tag, the three inner values of Rot coincide, so Rot(p,q)=q by idempotence. If q=P, Rot(p,P)=p. Therefore if one argument is P and the other active, both arguments fed to S become the active tag; if both are P the term returns P. On all-active pairs the original table remains. The S5 table is the previous S table with P a new **top** element (S5(P,t)=t and S5(P,P)=P). On each one-guard palette it is the same total-order minimum extended by P at top. Both operations are closed in their respective tag alphabets, commutative and idempotent. The exact 8-input truth-table replay for all pairs and the two palette orders is included in companion `B2-native-actual-implicit-syndrome-P4-P5-identical-column-homogenization-S-term-exact-replay-NAV-20261228.js`; all checks pass. Every use of S or S5 remains a term in actual preserving Boolean operations, not an arbitrary imposed tag transition.

Write S_D for the appropriate term. A unary allowed list Q subset D is S_D-closed if S_D(p,q) belongs to Q whenever p,q do. The test uses the finite table. All full lists and singleton fixed-tag lists are closed; active P4 within P5 is closed; each one-guard palette is closed. The list {A,O} is not closed since S(A,O)=M, so direct symmetrization under that list alone would be unsound. Arbitrary lists are handled separately in §5.

Suppose first all specified lists are nonempty S_D-closed (unrestricted labels use D). Partition the actual labels into classes with identical syndrome column c_i **and identical unary allowed tag list Q_i**. There are at most 2^r * 2^|D| classes, including the zero column. Same-column labels are exchangeable for R: transposing their actual Boolean positions leaves Lx+c unchanged, so is an automorphism of the literal factor. Within the same list class the tag list requirements are also unchanged.

If a full preserving tag tuple p respecting the lists exists, choose two labels i,j of a common class. The swapped tuple p' is also preserving, because R is invariant under this actual coordinate swap; all tag-list restrictions still hold. Combine p and p' coordinatewise by S_D (preservation by its term). Every label outside i,j keeps its tag by idempotence. At the selected pair both new tags become the same S_D(p_i,p_j), by commutativity. Their common allowed list contains that term value. This operation changes exactly the two chosen tag positions and has no hidden changes on any other queried labels.

Apply this pair equalization repeatedly inside a class. While both A and O occur, select one of each and replace both by M, reducing the number of guard labels by two. This ends with at most one guard orientation present. On the remaining palette S_D is a total-order minimum (guard < X < M < P, omitting P for P4 and omitting an absent guard). Select a label having the current least tag and equalize it successively with every other label, keeping that least tag and converting each other to it. The final class is homogeneous. List closure guarantees every intermediate tag stays allowed, and the operation tuple remains preserving throughout. A singleton fixed list may have arbitrarily many actual labels in different classes and is never changed; even if in the same class, idempotence fixes the tag. The procedure acts independently on each class and does not change any outside class.

Thus if a preserving tuple satisfying these lists exists, one exists that is constant on each actual column-list class. Conversely a preserving homogeneous tuple obviously is a valid tuple. This is an **existence equivalence**; we do not assert all original preserving tuples are homogeneous or homogenize across unequal columns/lists. In particular, for projection queries with up to three fixed actual tag labels (or any number of fixed labels), the specified tags are retained **exactly** in their singleton-list classes. This is not a symmetry assumption about unknown solutions on the global multi-factor bank: it is a valid local extension equivalence for the one implicit factor, later used to acquire its global-interface projections.

## 3. C4 sparse zero-outside closure failure and exact class truncation

Here is the independent zero-outside failure certificate in the present notation. Any tag p in P4/P5 maps (0,0,0) to zero by idempotence. If a tuple of tags fails to preserve R, there exist three actual allowed inputs x^1,x^2,x^3 with coordinatewise output y not in R. For each actual coordinate i put its contribution vector in GF(2)^{4r}:

    v_i = (c_i x^1_i, c_i x^2_i, c_i x^3_i, c_i y_i).

If v_i=0, erase all four bits at that coordinate by setting the three input bits to zero (output then zero automatically). If a nonempty set of remaining contribution vectors sums to zero, erase all corresponding coordinates in the same way. The four total syndromes, including their unchanged affine offset, remain identical, so the three inputs remain allowed and the output remains forbidden. Operation values off erased positions do not change. Repeatedly erase until the nonzero contributions are linearly independent. At most h=4r remain. For zero columns v_i=0 always and erasure is immediate; for a nonzero column, v_i=0 implies all four associated bits were zero anyway. Thus the resulting actual closure failure is supported on at most h distinct physical coordinates. This is an actual certificate, not an approximate row-span argument.

The relation in a zero-outside support B is literally

    R_B = {x_B : c + sum_{i in B} c_i x_i in M},

with EVERY outside coordinate fixed to zero; it is not the ordinary projection of R. A full tag tuple preserves R iff it preserves all such zero-outside fibers on supports of size<=h. Necessity follows by zero-filling a violated fiber tuple to produce an actual full violation, using local ops zero on outside. Sufficiency follows by the sparse failure construction above. Empty zero-outside fibers give no violation and their tag-preservation relation is full; this does not falsely declare a nonempty global factor from an empty observed fiber.

Now use the homogeneous class equivalence of §2. From each actual column-list class C retain just

    min(|C|,h)

distinct actual representative labels. Fix one unknown shared tag variable for that class, allowed in its common list. All omitted labels will later receive exactly this tag. Let I' be the resulting representative label set. It has size at most h 2^r 2^{|D|}. The smaller implicit relation uses the same affine offset c and allowed syndrome set M and the columns of I' only.

A homogeneous-per-class tag assignment preserves the full original factor iff its representative restriction preserves the smaller relation:
* Any violation on representatives extends to a full violation by copying those distinct representative bits and setting every omitted actual label to zero. The syndrome test is identical. All omitted outputs are zero by idempotence.
* Any full violation has a sparse certificate on <=h actual coordinates, as proved above. In every class there are at most h nonzero support coordinates. Injectively match them to distinct retained representatives of that same class (there are at least that many), transferring the three input bits and the output bit. Other representative bits are zero. These coordinates have the exact same syndrome column and the exact same assigned tag as the originals; the four syndromes and coordinatewise operation evaluation are preserved. This is a violated tuple of the smaller representative relation.

Both directions are exact. The second mapping need not preserve which actual label IDs were in a fixed query, because within its singleton-list class the prescribed tag is the same; all original specified labels receive their prescribed tags during re-expansion. Alternatively retain the queried individual labels in addition to truncated unspecified classes; same argument. The class-list approach gives arbitrary number of prescribed actual tags with only constant extra list types. No bound is inferred on physical target support or kernel rank outside this local factor.

## 4. Exact FPT extension CSP after representative truncation

We need not list all tuples of even the smaller implicit R. Enumerate every support B subset I' of size at most h=4r. The number of supports is at most

    sum_{j<=h} binom(|I'|,j) <= (|I'|+1)^h = 2^{O(r²)},

using fixed tag alphabet and |I'|<=4r 2^r 2^{|D|}. Exact arithmetic in syndrome space is polynomial in r. Each zero-outside fiber R_B has at most 2^h explicit tuples, computable by enumerating those bits and checking the actual M predicate. For each such fiber, enumerate its possible tag tuples (at most |D|^h), and test preservation by all triples of its listed actual Boolean tuples (at most 2^{3h} triples). This costs 2^{O(r)} times polynomial per support. Thus an explicit small preservation-tag constraint T_D(R_B) is available on its support. If representatives of the same class occur several times in the support, impose equality of their tag variables by identifying them or expand one class tag in all its actual positions while evaluating the table. Such identification is exact; the resulting relation is still preserved by U4_D, since coordinate equality and the original tag relation are both preserved by the same idempotent operation.

Conjoin every such short-support tag constraint over the shared class tag variables and their unary allowed lists. This explicit CSP is fixed domain D, each relation (after identifications) preserved by the verified genuine NU4_D. Therefore it is solvable exactly by the prior NU tag algorithm in polynomial time in the explicit instantiated table sizes. If desired, project every local support constraint onto all unary/binary/ternary scopes; these projections determine it by NU4, and the fixed-domain bounded consistency algorithm applies even though the original support size h grows. No unknown solver for high-arity implicit constraints is being invoked. The total input size to this **ordinary explicit** tag CSP is 2^{O(r²)} poly(a) and its polynomial solution time has the same asymptotic exponent form.

By §3, a class tag assignment satisfying that CSP preserves the smaller implicit relation; re-expanding it preserves the original factor. By §2, if a preserving tuple with the prescribed S-closed lists exists, a homogeneous one exists and its restriction satisfies every enumerated small support constraint, so the tag CSP is feasible. A successful reduced solver provides the actual full original label tags by direct class lookup. An unsuccessful exact solver certifies no preserving tuple with these lists in the given alphabet. The input of the tag solver consists only of explicit tables of size <=2^{O(r)}, generated using the literal M table and the actual retained columns. It does not use the original exponential Boolean relation or a shared hidden source assignment.

We have proved a deterministic local extension oracle for arbitrary S_D-closed allowed lists, in time

    2^{O(r²)} poly(a, input bit size).

The all-unrestricted case and any collection of exact prescribed tag singletons are included. The exponent's constants depend only on the fixed tag domain and fixed ternary arity, not on actual factor arity a.

## 5. Full exact local projection bank, arbitrary unary lists, global mixed tags, and wildcard acquisition

Fix any local factor R. For each actual label scope Q of size <=3, and each tuple of tags in D^Q, impose those specified tags by singleton lists, all other labels unrestricted. Both kinds of lists are S_D-closed. The extension oracle of §4 decides EXACTLY whether the queried tuple belongs to projection_Q T_D(R). The local full T_D(R) may be enormous, but is U4_D-preserved. A relation preserved by a genuine four-ary NU is three-decomposable: for a putative target whose at-most-three coordinate projections belong, induction on arity n proves all (n-1)-coordinate projections match; choose four different omitted positions/witnesses and combine them by NU4, which returns the target in every coordinate. Base arities <=3 immediate. This remains true for empty relations by the corresponding empty projections (deal separately with empty coordinate scope). Thus the acquired unary/binary/ternary projection bank determines the local full relation **exactly**.

There are O(a³ |D|³) extension queries, each FPT as above. Moreover queries with the same multiset of (syndrome column type, prescribed tag) on their distinct queried labels are equivalent by local coordinate automorphism within identical columns and the absence of any other restrictions. One may cache these answers using counts of column types (and queried labels' distinction where needed). There are only 2^{O(r)} possible size<=3 type/tag multisets, even if a is much larger. Either the simpler polynomial per-actual-query bound or the cache gives the same FPT statement; expand the exact actual projection constraints over their actual shared label occurrences as required.

**Arbitrary unary allowed lists.** The direct homogeneous reduction of §2 required each original unary tag list to be closed under S_D (singletons always are). This restriction does not limit general local extension queries once the projection bank has been acquired. Compute the unrestricted T_D(R) projection bank as just described (only singleton query lists), then impose ANY requested additional unary allowed tag lists on the original actual label variables. U4_D is conservative, so every unary list is preserved by it. The resulting ordinary explicit CSP of arity <=3 over the actual labels is solvable exactly by the same fixed-domain NU4 algorithm in polynomial time. This two-stage method handles even non-S_D-closed lists such as {A,O}; it does not homogenize within those lists. It is still within 2^{O(r²)} poly(a, input bit size). It is essential to distinguish this indirect exact method from the direct class-list symmetrization.

**Global bank.** Given any number of implicit actual factors R_e possibly overlapping in actual label IDs, acquire each of their exact local projection banks with its own verified affine syndrome matrix (rank r_e), then conjoin all banks on the common actual tag variables and any requested unary lists. The same U4_D preserves every projection relation and every unary list, so the global tag CSP is exact and polynomial-time solvable in the total instantiated bank size. Its total time is bounded by 2^{O(r_max²)} poly(total explicit syndrome data and label occurrences), since each local factor uses at most that rank and polynomial occurrence count. A returned full global tag assignment preserves every implicit actual factor because each complete local T_D(R_e) is exactly the conjunction of its acquired projections. There is no claim a globally preserving tag assignment is homogeneous across all equal columns in different factors: local homogenization was used only to answer exact local extension queries before global gluing. This distinction is crucial for actual overlapping owners.

**Wildcard relation.** The prior W(R) uses W5=P4 union {star}: its partial active tags extend to a whole local T4 tuple, except that all-star is always valid even if T4 empty. To compute the unary/binary/ternary projections of W(R), specify the active coordinates of the queried small pattern by singleton lists, leave stars and all other coordinates unrestricted, and ask the exact P4 extension oracle. All-star queries are true directly by the definition. Any successful extension gives the partial queried pattern with other labels padded by star, and conversely non-allstar query membership yields the full extension. The prior wildcard U* operation is genuine conservative NU4, so these acquired small projection tables determine the entire W(R) exactly. This yields the earlier wildcard rank-SDP, actual owner payoff, and strong-pin local certificate machinery for implicit low-rank factors as well, without ever listing the full R or W(R). Actual backfill and robust owner accounting still require their separately stated hypotheses and measured parameters.

**Mixed semantics after tag acquisition.** The local actual membership and extension oracle for R under fixed Boolean coordinates is exact Gaussian: set the fixed contribution, compute the span of the free columns, test whether its affine coset intersects M, and solve for a witness if yes. Thus the preceding mixed guard/majority/XOR semantic solution algorithms can be used with actual local support queries: least oriented guard projection via monotone forced-value propagation and actual Gaussian supports, then the majority projection via exact unary/pair existence and affine parity projection via actual affine hull witnesses. C4 independently derived this implicit-factor version. If an independent hard chart must still be obeyed, it must be included compatibly or checked during reconstruction. The tag acquisition theorem itself is exact operation-preservation on the given literal factor bank, not a promise of unrestricted original CSP satisfiability or a low-cost physical reconstruction.

## 6. Finite tag algebra check and limits

The companion exact V8 replay evaluates all eight Boolean inputs for each pair in P4 and P5, constructs J,F,S,Rot,S5 by actual operation composition, compares both full tables to the displayed ones, verifies commutativity and idempotence for every pair, and verifies the two one-guard palette minimum orders including projection top. All checks pass. This is not an optimization search or raw sampling.

The improvement over direct zero-outside support enumeration on a labels is structural: that direct enumeration may have a^{4r} supports; the present method first obtains uniform unknown tags on at most a constant times 2^r classes, truncates each to <=4r representatives, then enumerates only 2^{O(r²)} local supports. This is FPT in the actual supplied syndrome rank, giving a quasipolynomial measured bridge when r=O(log N) and all other inputs are polynomial. It does not acquire a low-rank representation from an arbitrary factor, nor prove that all actual B2 cores admit one. Nor is there any assumption of a favorable low projection-only span or low paid-owner comparator; those are separate global structural questions.

For factors that happen to be single forbidden rank<=2 events or actual affine relations, C4's independent exact P4 classification can give simpler direct 2SAT and avoid the general FPT machinery altogether. The preceding implicit prime bank method has a different q-Horn/actual owner threshold certificate purpose: it handles only A/O/M prime-clause conditions but provides explicit compressed signed-pair structure for physical payment. We do not conflate these methods or claim an algorithmic dominance in all cases.

Independent peer review: C4 conceptual FULL PASS of local swap/S term class homogenization, preserving exact specified labels, truncated-representative converse and C4 sparse-support mapping, FPT NU4 projection queries. Graph conceptual FULL PASS of the entire sparse support and shared type-tag CSP proof, including the identical unary S-closed list strengthening, rank-zero and empty fiber cases. The table replay provides independent finite check of S/S5. No raw stock was run.
