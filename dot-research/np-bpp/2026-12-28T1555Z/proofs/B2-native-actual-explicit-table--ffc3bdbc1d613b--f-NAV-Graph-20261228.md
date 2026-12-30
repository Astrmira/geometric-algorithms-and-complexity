# B2 native actual explicit-table compressed prime-implicate signed pair/triple bank and exact mixed guard/majority (q-Horn) acquisition without materializing the prime CNF

**Scope and novelty.** Exact polynomial-time acquisition theorem for an arbitrary **explicit** finite Boolean relation bank. It recognizes and constructs a common variable-specific active tag assignment from AND/OR/majority (not parity) by short signed support LP and one deterministic threshold, without listing the prime implicates or enumerating all tag assignments. It also gives an exact compressed certificate for the wildcard prime-clause relation after any chosen pin span, and a useful comparison to the prior general wildcard full-extension comparator. This note deliberately treats exact zero slack; a robust simultaneous unknown rank/payment rounding needs separately accounted original-owner interval multiplicity. No universal small-rank comparator or NP complexity inclusion is asserted. No raw inventory or new sampled source is used.

The local clause-capacity and threshold proof is from the preceding NAV–Graph signed-clause rank-LP theorem (28 Dec 2026). For a supplied CNF, the classical q-Horn recognition methods are prior art; see Boros, Hammer and Sun, [Recognition of q-Horn formulae in linear time](https://www.sciencedirect.com/science/article/pii/0166218X94900337), Discrete Applied Mathematics 55 (1994), and the preceding Boros–Crama–Hammer work on q-Horn. Our new input is an **arbitrary explicit extensional relation**, potentially with exponentially many prime implicates, and the exact mechanical acquisition of just its signed short prime-support bank. The proof is self-contained, using actual input witnesses. General mixed P4/P5 tag acquisition and the earlier implicit DNF/q-Horn clause-oracle routes are adjacent but do not enumerate this exact prime support relation by deletion witnesses; B4 independently confirmed this distinction.

## 1. Actual prime forbidden patterns and compressed signed support acquisition

Let R be a nonempty explicit subset of {0,1}^I, with distinct actual labels I, arity a=|I|, and m=|R|. A partial pattern is a pair (S,b_S), S subset I. It is forbidden if no row of R agrees with it on S. It is prime if it is forbidden, but removing any one coordinate gives a realizable partial pattern. Equivalently it is inclusion-minimal forbidden. The clause which excludes tuples agreeing with a prime pattern is a logical prime implicate of the actual table. We use forbidden-pattern signs rather than literal notation to keep polarity unambiguous.

Every full tuple outside R extends a prime forbidden pattern (successively delete coordinates from its full forbidden assignment until minimal), so R is exactly the conjunction of all its prime clauses. This is a mathematical characterization, **not** an enumeration algorithm. The empty-table case is directly infeasible for its actual factor (empty forbidden pattern); the full-table case has no prime patterns and all following small support banks empty. Constants, duplicate actual rows, and arity one can be handled directly. Prime clauses of arity one always satisfy the later active tag-capacity bound.

For k=2,3 define the **signed prime co-support bank C_k(R)** to consist of every k-element signed scope (S,b_S) that is contained, with the same signs, in at least one prime forbidden pattern of R. This is weaker than forbidding b_S itself; indeed a small pattern in C_k may be realizable and can belong to many much longer prime clauses. The following acquisition does not confuse them.

**Exact short-support oracle.** A specified signed S of size k belongs to C_k(R) if and only if there exist k actual rows r^i in R, one for every i in S, with

    r^i_j = b_j   for every j in S except i,
    r^i_i = 1-b_i,

such that the following larger partial pattern is forbidden. Define Z outside S to be all coordinates on which the rows r^i ALL agree, and c_Z their common bit vector. Check whether any row of R matches b_S on S and c_Z on Z. The larger partial pattern is forbidden precisely when no such actual row exists.

**Necessity.** Suppose a prime forbidden pattern (T,b_T) contains (S,b_S). By minimality, for each i in S choose an actual witness r^i matching b_T on T except i (it must disagree on i, or the forbidden pattern would be realized). Thus these rows have the prescribed restrictions on S. They all agree on every added coordinate in T minus S, which is therefore contained in Z with the same common values. The larger pattern b_S,c_Z extends the forbidden prime pattern, so is forbidden. This uses only actual table rows, not arbitrary satisfiability oracle answers.

**Sufficiency.** Suppose such actual witnesses are found and the larger pattern is forbidden. Successively delete coordinates from Z whenever the resulting pattern remains forbidden. Retain all specified S coordinates. At termination the remaining added coordinates are all essential: deleting one which once gave a realizable pattern cannot become forbidden after removing still other coordinates, by monotonicity of realization. Each specified i in S is also essential, because its original r^i matches every other S coordinate and all retained common Z coordinates. Hence the remaining pattern is prime, contains the specified signed S, and has a direct deletion-witness certificate. This construction can return the prime extension itself, although the later LP needs only the short signed scope.

Enumerate all signed S of size 2 or 3; their number is at most 4 binom(a,2)+8 binom(a,3). For each, enumerate the m^k witness choices satisfying the restrictions on S, compute Z by literal comparison of the actual witnesses, and test all m actual rows for matching the larger pattern. This uses O(a m^{k+1}) elementary work per candidate (with k<=3 fixed), plus the optional polynomial greedy shrink. It acquires C_2 and C_3 exactly in polynomial time in a,m and input bit complexity, even if the full prime implicate set is exponentially large. The inverse assertion (not present in bank) is a complete finite enumeration, not a heuristic failed witness search.

## 2. Capacity of actual signed clauses and exact compressed wildcard condition

The active types are A (AND), O (OR), M (majority); we may initially discuss parity X, as in the previous clause capacity theorem, but the mixed whole-table necessity theorem below excludes X from the active labels. A wildcard star indicates a future pinned actual label, not an unconditioned projection operation.

At a forbidden bit b_i, let the **strong guard** be A if b_i=1, O if b_i=0. Its capacity is 0. The opposite guard has capacity 2, majority capacity 1, parity capacity 2. A star has capacity zero for the partial extension condition.

For a true clause excluding a single pattern b_T, its full coordinatewise P4 tag tuple preserves the clause iff total capacities <=2. Indeed, for output b_T from three input rows, each coordinate's mismatch set of row IDs may have size zero for the strong guard, at most one for majority, at most two for the opposite guard, and zero or two for parity. All three inputs are allowed iff these mismatch sets cover all three row IDs. Such a cover is possible exactly when total capacity >=3 (three singletons, or a pair plus another nonzero set, or two distinct pairs). In particular the parity even-size restriction creates no exception. Filling every wildcard with its own strong guard of capacity zero proves the exact partial-extension criterion for that clause:

    W_clause(s) holds iff sum of active capacities <=2.

It follows that the partial tag assignment s passes W on **every prime clause of R** if and only if the following polynomial bank of exact tests holds:

    sum_{i in S} c_{b_i}(s_i) <=2
       for every (S,b_S) in C_2(R) union C_3(R).         (1)

For the forward implication, every bank scope has a certified prime extension and capacities are nonnegative. For the reverse, if one prime clause has total active capacity>2, select positive-capacity coordinates from it until the sum exceeds two; at most three suffice, since the minimum positive capacity is one and a single capacity is at most two. Their signed scope lies in the acquired bank and violates (1). Unary prime clauses never violate the cap. This proves exact equivalence without constructing an exponential CNF.

In a fixed certified actual pin phase for wildcard positions, passing (1) is enough for all remaining active tags to preserve the actual R fiber. For each prime clause, fill its wildcard tag positions with locally chosen strong guards (their choices may differ for different prime clauses). Its full tuple preserves that clause by the capacity proof. On three tuples in the fixed actual fiber, idempotence keeps each wildcard's BIT fixed, and the active coordinates use the same global tags independent of the prime clause. Thus the coordinatewise active operation preserves the intersection of all prime clauses, exactly R, and hence its fixed fiber. This direction needs no unconditioned full-tag extension preserving R. It is an assertion about every observed actual fixed fiber, not projection after an arbitrary unknown completion.

This certificate is useful even when some R has no full active tag tuple, as the actual exact-one CNF gain in the preceding theorem illustrates. It is not assumed that an arbitrary relation-preserving parity tag passes all prime clause conditions.

## 3. Converse: original mixed A/O/M preservation implies the compressed prime conditions

We now show that with **no active parity**, the compressed bank loses no original full preservation comparator.

Let p be a full coordinatewise operation tuple preserving R. Split coordinates into wildcards P (their p_i may be any of the permitted symmetric idempotent P4 operations) and active labels I minus P (their p_i must be A,O,or M). Denote the resulting partial tag assignment by s. Then s satisfies (1).

Fix any prime forbidden pattern (T,b_T). Projection preserves coordinatewise polymorphism: for three tuples of R_T=projection_T R, lift each to an actual tuple of R, apply p, and project; so R_T is preserved by p_T. The pattern b_T is forbidden in R_T, and deleting any coordinate is realizable by prime minimality.

Partition T:
* fixed zero-capacity set Z_0 = wildcard coordinates in T plus active strong guard coordinates (their forbidden bit agrees with their strong orientation),
* G_1 = the active opposite guard coordinates (capacity 2),
* M_1 = the active majority coordinates (capacity 1).

Assume toward contradiction that total active capacity on T exceeds two. Any specified pattern matching b_T on Z_0 plus one coordinate of G_1 is then specified on a proper subset of T, so has an actual witness in R_T. Likewise for Z_0 plus any pair or singleton of M_1, and for Z_0 alone. Prime minimality ensures every proper subset of T is realizable, since it is contained in some one-coordinate deletion. We have all these witnesses without assuming them compatible outside their specified coordinates.

Within the R_T fiber fixing Z_0 to b, let

    t(x,y) = p(x,x,p(x,y,y))                             (2)

coordinatewise, using the actual operations p. This is a derived operation preserving the fiber by closure and idempotence. On A-guards it is binary AND, on O-guards binary OR, and on majority coordinates it is the first projection. The fixed wildcard and strong guard bits remain fixed (whatever idempotent p_i was used there). On every G_1 guard the desired bit b_i is absorbing for the oriented meet: A's opposite bit 0 is absorbing under AND, O's opposite bit 1 under OR.

Take a witness matching any chosen pair/singleton of M_1 (or just Z_0 if none). Apply t to it as first argument and successively the witness matching each individual G_1 desired bit as second argument. Previously correct opposite guard bits remain correct, and the newly addressed opposite guard bit becomes correct. All majority coordinates preserve their first-argument values throughout. At the end ALL guard bits and wildcard bits equal b, and the chosen M_1 pair/singleton still matches b. Repeating for every pair/singleton of M_1 proves that the resulting nonempty fiber with all other bits fixed has every desired majority pair/singleton projection. If M_1 is empty this already realizes the forbidden b.

If majority coordinates remain, that fiber on M_1 is closed under ordinary coordinatewise majority (all other coordinates are fixed, so p preserves them). Every majority-closed Boolean relation is two-decomposable. For completeness, use induction on the number n of coordinates: n<=2 immediate; for n>=3, the projected relations on n-1 coordinates are majority-closed, hence any target with all its pair projections realized belongs to each such projection. Choose three different omitted coordinates and corresponding witnesses; their coordinatewise majority equals the target, since at least two witnesses match every coordinate. This proves membership in the full relation. Applying this to the desired b on M_1 realizes b_T, contradiction.

Therefore every prime forbidden pattern has total active capacity<=2, proving (1). This handles projection to the actual prime scope and arbitrary wildcard full-extension tags explicitly; there is no assumption that an arbitrary strong-fiber polymorphism descends through a projection that might remove some fixed coordinates.

In particular:
1. With no wildcards, a coordinate-specific A/O/M tuple preserves R **iff** it satisfies the compressed signed prime tests (1): necessity above, sufficiency from the exact prime-clause conjunction and full capacity.
2. If an original wildcard tag assignment has a full preserving P4 extension and no active X, it passes the compressed prime tests, hence is a valid comparator for the prime-clause certificate. A clause-wise extension can be strictly more permissive than the whole-table extension, since its wildcard tag choices need not agree between clauses.
3. A common active operation preserving all fixed wildcard fibers may exist without a full preserving extension; we have not asserted all original prime tests necessary for such a general strong-fiber certificate when some wildcard positions are omitted by the prime scope. Likewise, no necessity statement here covers an active parity coordinate of an arbitrary affine/XOR relation.

## 4. Exact zero-slack LP recognition for an arbitrary explicit relation bank

Consider any collection of actual nonempty explicit Boolean factors R_e, with shared actual label IDs. For each acquire C_2(R_e), C_3(R_e) by §1. We wish to decide whether ONE common variable-specific active A/O/M operation tuple preserves every full actual factor. This is a fixed-coordinate-tag problem, not a choice of separate tags per factor.

Introduce a rational orientation variable z_i in [0,1] for each actual label. Interpret A=1, O=0, M=1/2. For a signed bank scope (S,b_S), define continuous deviation

    d_i = z_i if b_i=0,  1-z_i if b_i=1.

This is the continuous extension of half the tag capacity. Impose the LP

    sum_{i in S} d_i <= 1
      for every acquired signed S (size 2 or 3),       (3)
    0 <= z_i <= 1.

All constraints are explicit and rational, polynomially many in the total explicit input sizes. An actual preserving A/O/M assignment gives feasible half-integral z by §3. Conversely take any exact rational feasible solution of (3), choose one common rational threshold t strictly between 1/3 and 1/2, and round

    z_i < t       -> O (0);
    z_i > 1-t     -> A (1);
    otherwise     -> M (1/2).

For every signed b, the rounded deviation is 0 if d_i<t, is 1 if d_i>1-t, and is 1/2 otherwise. If a signed pair/triple has rounded sum>1, it has one of the following:
* two rounded ones, giving original pair sum >2(1-t)>1;
* one rounded one and one rounded half, giving original pair sum >(1-t)+t=1;
* three rounded halves, giving original triple sum >=3t>1.

All other combinations sum<=1. Each contradicts its LP row (3), because original deviations are nonnegative. Equality endpoints are covered by the specified strict extreme-rounding rules. Thus every acquired short test passes after rounding, and §3 proves that the resulting common actual A/O/M tuple preserves every original factor. Verify by the compressed tests (or directly by enumerating actual input triples) before acceptance.

This is an **exact deterministic polynomial recognition/construction of mixed oriented semilattice/majority preservation** on arbitrary explicit Boolean factors via their compressed prime co-support, not the generic P4/P5 tag relation or an implicit exponential prime CNF enumeration. If (3) infeasible then no common active A/O/M preserving tuple exists. It does NOT say the original Boolean CSP is infeasible, nor rule out parity or other coordinatewise operations. For the original Boolean solver, once such a tuple is found, the prior mixed guard/majority exact semantic algorithm applies; that requires the same complete actual-factor/backfill semantics as before.

A chosen wildcard actual label set P can instead omit its contributions in (3), setting their deviations zero. The same deterministic threshold on the remaining active z gives a prime-clause partial tag certificate iff this compressed LP is feasible, by §§2 and 4. This is exact recognition of this specific certificate class, proving every fixed actual P-fiber preserved when accepted, but not necessity for arbitrary strong-fiber backdoors. Choosing a normal span H and wildcard set P={i:ell_i in H} remains a separate measured acquisition problem. Previously approved rank-aware LP threshold results can use compressed short prime support tests, with robust original-owner loss tracked separately; no arity-independent factor payment constant follows automatically merely because the compressed test bank is polynomial.

## 5. Strict input-size control: exponentially many actual prime clauses in a quadratic-size table

For integer h>=2 take 2h distinct Boolean coordinate labels (x_j,y_j), j=1,...,h, and the explicit table

    R_h = {r^j : r^j sets precisely x_j=y_j=1,
                  all other coordinates 0}.

Its actual explicit input has h rows of length 2h (O(h²) bit entries). For each of the 2^h choices taking exactly one coordinate from each of the h pairs, specify all chosen coordinates to zero. No actual row realizes this pattern, because row r^j has its j-th chosen coordinate equal to one. Deleting the chosen coordinate of pair j makes the rest of the pattern realized by r^j. Hence each choice is a distinct **prime forbidden pattern** of width h, so R_h has at least 2^h prime clauses. This is not an enumeration upper bound or an assertion of exponentially many target solutions. The compressed signed bank acquisition in §1 is polynomial on this same table, and exact operation recognition is still polynomial, whether its answer is YES or NO. No full prime CNF must be materialized. This strict finite relation-family control isolates the new acquisition advantage; no additional physical lift or empirical source-hardness claim is made.

The original actual table may of course describe a complete verified macro menu in the native solver rather than standalone material bits. It then inherits the established witness/owner conditions of that macro. Our oracle uses the actual complete table entries only; no heuristic projection completion or unverified CNF is needed.

## 6. Boundaries and independent checks

The method is about **explicit** relation tables. Its dependence on m is polynomial but not necessarily attractive for very large extensional banks; it is not a polynomial algorithm for arbitrary succinct membership or arbitrary implicit witnesses. It derives the exact prime short-support bank without listing the potentially exponential prime CNF. It certifies the important non-parity mixed-tag subclass and fixed wildcard clause certificates, not a universal claim all native inputs admit them. In particular, even if a table is recognized as not admitting this active operation, its exact Boolean CSP may be easy by another mechanism or may admit parity/mixed projection tags.

The preceding clause-rank LP theorem gives robust paid owner control for **explicit semantic clause factors** with measured owner overlap J. When all primes of a macro factor are only implicitly represented by our short bank, union of possibly many threatened pair threshold intervals must be handled at that actual original owner level. It is not justified to import the clause factor's constant 14 without a corresponding measured multiplier or certified interval-union bound. This exact zero-slack note makes no such import.

Graph independent conceptual peer PASS: short signed witness necessity/sufficiency including monotonic greedy shrinking; capacity violation always witnessed by pair/triple; projection-fiber necessity with every proper subpattern, meet-on-guards and first-on-majority plus two-decomposability; exact common threshold proof and active-X/full-extension scopes. B4 independent short-support witness PASS and no identical prior extensional acquisition (classical q-Horn CNF/oracle work credited). No raw or new sampled control.
