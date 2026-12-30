# Polynomial acquisition of unknown mixed-operation tags for arbitrary explicit Boolean table arity

2026-12-28. NAV, exact direct acquisition strengthening of the linked-WNU and genuine NU36 tag-domain theorems. No raw sample or retuning. The previous 4^a bound for constructing a full explicit admissibility relation is unnecessary for recognition: this note avoids constructing that potentially exponential relation at all. There is no assumption of bounded original table arity or balanced columns.

## 1. Two actual witness pairs determine every varying tag

As before P={A,O,M,X} is the set of all symmetric idempotent ternary Boolean operations (AND, OR, majority, XOR). Each p is uniquely specified by its values on the two mixed Boolean layers of weights one and two. For an explicit finite Boolean relation S on distinct actual coordinate IDs J, write
\[
T(S)=\{(p_i)_{i\in J}: p(S,S,S)\subseteq S\}
\]
for the locally preserving variable-specific tag assignments, where the operation is performed coordinatewise on whole actual tuples. The earlier tag composition \Phi(p,q,r,s)=p(q,r,s) preserves every such T(S). Thus all these tables have the common linked WNU3/WNU4 and NU36 terms proved earlier.

First consider a nonempty explicit S with no constant columns. Let a list of h actual witness pairs (u_j,v_j) in S have difference supports covering J. Any admissible tag tuple p determines both output tuples
\[
y_j=p(u_j,u_j,v_j),\qquad z_j=p(v_j,v_j,u_j)
\]
in S. At every coordinate where u_j and v_j differ, the two Boolean input triples are the two mixed-weight layers, in possibly reversed order. Hence knowing y_j,z_j at that coordinate determines both tag bits, and therefore p_i, uniquely. If multiple pairs expose the same coordinate, their determinations must agree. At non-differing coordinates the repeated equal bit is unchanged by every tag; the enumerated outputs there must equal that bit.

Consequently every admissible full tag tuple occurs among at most |S|^{2h} candidates: enumerate choices of the 2h output tuples from S, check the fixed positions and consistency of all exposed tag bits, construct the uniquely determined p on the covered coordinates, and finally verify p on ALL |S|^3 original tuple triples using exact membership lookup. Remove duplicates. Conversely, every retained candidate passes precisely the definition of T(S). This proves exact enumeration; it is not only a necessary set of conditions. In fact each true tag tuple determines all its output choices uniquely.

If S has constant coordinates, they place no condition on mixed tags by idempotence. Drop them from this enumeration and retain an unconstrained tag variable if it appears in another actual factor; one must not enumerate or constrain their irrelevant tag choices in this factor. For empty S handle the original hard table as needed; the tag-admissibility relation alone is vacuously full.

A simple mechanical pair-cover acquisition is to greedily choose the pair covering the most currently uncovered nonconstant columns. If every nonconstant column's empirical one-frequency in the actual tuple inventory is between δ and 1−δ, where 0<δ<=1/2, then two independently uniform actual tuples differ in that column with probability at least 2δ(1−δ). On the remaining columns, averaging shows a pair covers at least that fraction. Exhaustive exact pair lookup finds one such pair. After h=O(log(a+1)/(δ(1−δ))) iterations, where a=|J|, all nonconstant columns are covered. This yields quasipolynomial table enumeration for fixed δ when input table size is polynomial, or polynomial when a constant covering pair count is measured. This alone has no universal h bound.

The following stronger construction removes this comparator altogether, by NOT insisting on a single explicit T(S).

## 2. Canonical triple fibers and two witness pairs for each

Let R be an arbitrary explicit Boolean table of m actual distinct tuples on a actual distinct label IDs I. For each ordered triple a_1,a_2,a_3 of its tuples, put
\[
C=\{i\in I:(a_1)_i=(a_2)_i=(a_3)_i\},
\qquad J=I\setminus C,
\qquad c=(a_1)|_C.
\]
Construct the full actual coordinate-fixed fiber
\[
S=\{u|_J:u\in R,\ u|_C=c\}.
\]
This is the ENTIRE fiber of R, not the three-tuple subset and not an arbitrary superset. It contains the projected three input tuples a'_1,a'_2,a'_3. At any coordinate i in J, some pair among the three bits differs by definition. In particular, either (a'_1)_i differs from (a'_2)_i or (a'_3)_i, or both. Thus the two actual pairs (a'_1,a'_2) and (a'_1,a'_3) cover every coordinate of J. This also proves each such fiber has no constant columns on J (unless J is empty). If J is empty, the unique empty tuple imposes no tag restriction; simply omit this constraint.

Apply Section 1 with h=2. Enumerate at most |S|^4 <= m^4 possible lists of four output tuples, reconcile both tag bits at each coordinate, verify the resulting tag tuple preserves every triple in S. The resulting EXPLICIT admissibility table T(S) has at most m^4 members, each of length <=a. This bound holds regardless of how many coordinates vary in the triple. It relies only on the two actual witness pairs and exact output determination.

We keep one derived tag constraint with scope J and relation T(S) on the original shared tag variables for i in J. Do this for every triple in R. Repeated triples or identical fibers may be deduplicated, but this is not needed for polynomial complexity. Every constructed table is an actual tag-admissibility relation and thus is preserved by the same \Phi and linked WNU terms; unlike single tuple-triple checks, these tables have full composition closure. No tag variable copies with independent choices are introduced. A fixed actual label has one tag across ALL these derived constraints and other factors.

## 3. Exact equivalence, polynomial size, and uniform recognition

For any tag tuple p on the full original scope I,
\[
 p\in T(R)
 \quad\Longleftrightarrow\quad
 p|_J\in T(S)\text{ for every canonical triple fiber in Section 2}.
\]
Necessity: a mixed coordinatewise P operation p preserving R preserves every coordinate-fixed fiber of R. Three tuples in that fiber lift to three original tuples with identical fixed-coordinate profile c. Idempotence at each fixed coordinate leaves c unchanged; preservation puts the result in R. Its projection is therefore a tuple of the full S. This proves p|_J preserves S, for each fixed fiber.

Sufficiency: take any three actual original tuples a_1,a_2,a_3. Their own triple fiber S occurs in the bank. By the assumed local tag-admissibility of p|_J, the mixed output on J belongs to S. On C the mixed output is the common fixed value by idempotence. Membership in S means this complete tuple of original values occurs in R (the fixed coordinates and remaining projection specify it uniquely). Thus p preserves the original three-tuple test. Since the input triple was arbitrary, p belongs to T(R). This is an exact equivalence for the entire tag relation, not only a recognition assertion about one guessed tag tuple. It needs no assumption that a few local projections of R already determine R.

For each m-tuple relation R of arity a there are at most m^3 triple fibers. Constructing each by scanning the actual R requires polynomial time. Enumerating each T(S) needs at most m^4 output choices; each candidate reconciliation costs O(a) and a direct exact verification against all S^3 triples costs O(a m^3) with dictionary lookup (one may use conservative extra polynomial factors for deterministic tuple lookup). Thus one very naive upper bound on all work is O(a m^10) array/lookup operations, plus ordinary polynomial exact lookup construction. The total tag table inventory is O(a m^7) entries in the simple dense listing; empty constraints and duplicate tag tuples can be removed. These are high but FIXED polynomial exponents in the explicit original relation size. There is no 4^a term. For a family of explicit original factors, sum these bounds; the total is polynomial in the actual explicitly listed Boolean factor input.

Now apply the uniform (2,3)-minimality tag-CSP algorithm from the previous theorem to this explicit derived constraint family: each relation T(S) is \Phi-preserved; the common tag WNU3/WNU4 terms and singleton unary restrictions satisfy the fixed width theorem. All tables are explicit and the post-augmentation scan deletes finitely many actual listed tuples; its running time is polynomial in the total actual listing and number of shared variables. No constant depending on a maximum original arity is hidden in this exact consistency algorithm. See Libor Barto, *The collapse of the bounded width hierarchy*, J. Logic Comput. 26(3), 2016, 923-943, doi:10.1093/logcom/exu070, author manuscript https://www1.karlin.mff.cuni.cz/~barto/Articles/CollapseBW.pdf, Theorem 8.3 and Corollaries 6.5-6.6, as previously verified. Self-reduce with singleton tag restrictions to find an actual globally consistent assignment, or certify none exists.

Consequently there is a deterministic polynomial algorithm for recognizing existence of a simultaneous unknown variable-specific mixed AND3/OR3/majority3/XOR3 polymorphism of ANY family of arbitrary-arity explicitly listed Boolean relations. The same actual shared coordinate ID always receives the same tag. This is a full uniform recognition result with no arity promise. It does not require or promise explicitly listing all globally or even locally admissible tag tuples of the original R. That listing can be exponentially large.

Combine this acquired tag assignment with the earlier self-contained mixed Boolean solver (oriented guard meet + least global guard choice, then majority/XOR Cartesian split, 2SAT and Gaussian elimination). That solver was already polynomial for explicit input tables, including arbitrary arity, since guard projection, tuple support, pair projections and affine-span checks are direct polynomial operations in those listings. Thus any instance exhibiting such a mixed polymorphism can now be recognized AND solved without a supplied certificate, in deterministic polynomial time, uniformly for explicit arbitrary-arity original tables. Recheck the final actual original mixed closures if desired. A failure to find tags excludes only this certificate, not the original CSP. The original CSP may be satisfiable without it.

Strong common tag acquisition after supplied actual separator labels follows without bounded arity as well: construct the observed nonempty fixed-label fibers of every ORIGINAL factor, and apply the present triple-fiber construction within each. Keep common tag variables on the shared unfixed IDs across ALL observed fibers, including different profiles. There are at most m distinct observed fibers in an m-row original table, with total tuple count m. Thus this enlargement is polynomial in the original explicit listing. The same equivalence as above proves exactly the strong observed-fiber test; no universal small safe separator is proved. The previous N^{O(k)} scan of actual normal spans of rank k remains a conditional search; this new result removes its maximum original table arity requirement. For data represented only implicitly (e.g. an enormous nonlinear menu without a complete explicit tuple list), no generic polynomial construction of that original menu is asserted.

## 4. Strict output-size distinction and actual semantics

Take the explicit at-most-one relation on a Boolean labels
\[
R_a=\{0^a,e_1,\ldots,e_a\}.
\]
It has only a+1 original tuples, an O(a^2)-bit dense listing. Every coordinate is nonconstant. Every variable-specific choice of just A or M at each coordinate preserves R_a: for a mixed output bit to be one, at least two of the three original input tuples must have one in that coordinate. Two distinct output coordinates equal one would require at least four original ones across the three inputs, impossible in R_a. Therefore |T(R_a)|>=2^a. No algorithm can explicitly list all full tag tuples of R_a using resources polynomial in its original dense listing. The pair-cover construction on the WHOLE R_a also requires h>=ceil(a/2), since any pair differs in at most two coordinates. There is no universal small pair-cover premise.

Yet our triple-fiber constraints have J of size at most three for this R_a, because the three input tuples contain at most three actual nonzero positions, all other coordinates agree at zero. Each T(S) is small, and the full derived tag CSP recognizes the same exponentially large original admissibility table implicitly and exactly. This is a strict representation-size improvement rather than a lower bound on the original Boolean CSP. In particular R_a is itself easy. It demonstrates why enumerating T(R) globally is unnecessary even when it is enormous.

For actual native semantic factors, a factor's explicit table must be the complete checked hard relation in its stated scope or the corresponding actual target-only necessary menu, as in prior proofs. Original local backfill coverage still matters. The triple-fiber construction is purely within such a given explicit table, preserves the actual coordinate IDs and exact conditioning, and introduces no new hidden witness assumptions. A recognized and solved complete hard-table instance can be backfilled by its verified original tuple witnesses. If the original tables are only outer necessary menus, satisfiability of the mixed CSP still requires actual full-row verification to yield a native witness. Infeasibility of a necessary outer table system is a valid target obstruction under the original coverage premise, but lack of tags is not.

## 5. Optional robust acquisition with explicit measured multiplicity

The previous NU36 robust paid-factor theorem also composes with this implicit tag representation, with a caveat. Each original semantic factor e corresponds to a conjunction of T(S) tests from its actual triple fibers. Let m_e be the number of retained tests in this conjunction (deduplicate and omit vacuous ones). By Section 3 its original tag condition fails exactly when one or more of these tests fail. If using the robust tag CSP theorem on an arbitrary-arity factor bank, each individual T(S) is explicitly available and NU36-preserved, so further split into its <=35-coordinate projection tests as in the NU addendum. Count the total number M_e of nonvacuous final tests representing original factor e. If M_e=0 the factor has no tag restriction.

For distinct actual physical owner sets with assigned row weights w_e, give each final test of a nonempty conjunction weight w_e/M_e; retain its actual shared tag variables. A comparator violating original owner weight P* violates weighted tests of total at most P*. The primary near-unanimity robust theorem on the fixed 4-element, fixed-arity <=35 language yields expected violated test weight at most C W(P*/W)^{1/(6·4^35+7)}, W=sum weights. But a failed original factor may have only one failed test, so actual paid owner mass is bounded by M_max times this weight; M_max=max M_e is measured and may itself grow as a polynomial in original size. No assertion that this penalty is harmless for arbitrary high-arity tables. If a smaller verified triple-fiber cover is available (every original tuple triple lies in at least one selected actual fixed fiber with a sufficiently small witness pair cover), the same exact necessity and sufficiency show the smaller conjunction is valid, reducing measured M_e. One can mechanically verify coverage by direct actual triple scans. For arbitrary overlapping owner sets the earlier summed-load/union caution applies unchanged. Always test exact original closures on returned tags before paying factors. This optional robust extension does not weaken the exact recognition theorem, which pays no such multiplicity loss.

# Conclusion

Actual canonical tuple-triple fibers turn arbitrary-arity unknown mixed Boolean polymorphism recognition into a polynomial-size explicit common bounded-width tag CSP without ever enumerating an enormous whole-table admissibility relation. The crucial fact is TWO actual input pairs expose both tag bits at every varying coordinate in the triple's own full fixed-coordinate fiber. This is an unconditional algorithm for detecting this particular structural certificate, not an unconditional algorithm for arbitrary Boolean CSPs. There remains no guarantee that general native high-girth YES instances or all SAT-derived sources exhibit this mixed certificate or an affordable backdoor, and the universal NP/QP/BPP inclusion objective is not proved.
