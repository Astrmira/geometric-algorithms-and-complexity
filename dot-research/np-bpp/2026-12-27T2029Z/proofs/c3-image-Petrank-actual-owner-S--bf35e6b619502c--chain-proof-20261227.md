# Actual owner policy SCC joint Fourier transfer: exact defect moments, deletion modulator, and depth-free acquisition

2026-12-27. A new complement to the correlated determinant successor-tree moment method. Actual functional owner policies factorize over the SCCs of their ordinary witness support, even with fixed actual terminal bits and correlated choices within an SCC. Joint spin marker products have a signed Fourier transfer through the condensation DAG: at a local functional policy, all actual markers coalesce modulo two on their true free phase anchors or on downstream actual root IDs. The number of surviving markers cannot grow. This gives exact global joint defect moments for small measured SCCs, regardless of total successor depth or paid weight. Further, enumerate actual complete bits and selected options at a small deletion modulator, turning their witness constraints into additional literal markers; the remainder's SCC transfer then counts the ORIGINAL whole law exactly, with no full-graph Pólya signability assumption. Strict quasipolynomial time if SCC size, modulator and polynomial degree are O(log N). Exact same-law conditional expectation yields a true verified physical near word on a positive signed threshold certificate. Scope is a genuine structural condition and true useful-tail condition, not an arbitrary source guarantee.

Credit: earlier C3 exact owner-policy SCC partition/local one-marker expectation transfer and correlated determinant joint successor trees; B4 signed defect polynomial threshold and rare-tail amplification. Here the new joint Fourier marker transfer (including actual mixed-phase constraints, small deletion modulator, and depth-free exact moments) is not a product of one-root marginals, nor the bounded path exploration of the prior note.

## 1. Actual law and local SCC factorization

Use the actual signed NAE owner chart from the previous work: a distinct actual Boolean owner root for each included real NAE factor. Each owner's finite menu consists of actual opposite-witness ordinary options, terminal options to actual nonowner roots (or prescribed constants), and optional paid options. Ordinary i->j carries x_i XOR x_j=c_e. All option weights are nonnegative rational, permitted option IDs kept distinct even if endpoints coincide. A symmetric paid option can be replaced by two phase-specific choices (same lambda each, prescribed x_i=0 or1). This leaves exactly the same joint truth/policy weights. We use that convention for simplicity. A complete policy chooses one actual option per owner; every actual truth word satisfying its selected XORs and fixed/phase constraints contributes product of its chosen option weights. Nonowner bits may be fixed or fair free. For a fixed compatible policy the unfixed component phases are independent fair; all true words compatible with it have the same weight. We assume the partition is positive when applying conditional sampling or CE. Zero mass is handled exactly.

Make the ordinary directed graph on actual owner IDs, with one arc for each positive-weight ordinary option whose successor is an owner; fixed terminal and paid options do not create ordinary edges. Take its strongly connected components C, with condensation DAG, and a topological order from predecessor to successor. In C a LOCAL policy chooses one option per owner of C; an ordinary option may go inside C or to a later component. Paths within C either form an internal directed simple cycle, terminate at a paid/fixed terminal/free nonowner, or leave at a downstream actual root. Every selected internal cycle is entirely inside one ordinary support SCC, and must have even actual XOR for compatibility. If an internal cycle is odd, the local policy gives no compatible local assignments for ANY assigned downstream word. Otherwise, conditional on ANY values of downstream actual roots and all actual nonowner roots, each local tree ending at such a root or fixed paid bit has exactly one assignment, and each even local cycle contributes precisely two phases. These components have disjoint owner variables. Multiple trees ending at the same downstream root do not impose a constraint on that downstream bit; each readout simply depends on it. Thus the number of compatible local assignments is

    n_C(pi_C) = 0 if an odd internal cycle, otherwise 2^(#even internal cycles).

This number is completely independent of downstream actual bit values. In particular it remains true after arbitrary fixed nonowner bit choices, or restrictions of the allowed local option sets. (An unsplit free paid anchor would contribute another factor2; with split tokens it is already fixed.)

Define

    Z_C = sum_(local policies pi_C) n_C(pi_C) * product_(i in C) w_i(pi_C(i)).

For every full selected policy, conditional on the actual nonowner word, its total true assignment count is product_C n_C(pi_C), by backsolving from sinks. Therefore the global partition is

    Z = 2^f product_C Z_C

where f is the number of actual free nonowner root bits. This formula is valid even if full ordinary support is not Pólya signable, since here local policies may be explicitly enumerated. In particular the marginal policy law across SCCs is INDEPENDENT with exactly local weights

    Pr[pi_C] = n_C(pi_C) product_i w_i(pi_C(i)) / Z_C.

Choices WITHIN C need not be independent. Given the policy, local even-cycle phases and actual free nonowner bits independent fair. This establishes the exact factorization of the true joint law: independently draw local policies according to these probabilities, draw free nonowner bits and local cycle phases, reconstruct actual owners in reverse condensation order. If any Z_C=0, the whole law has zero mass. Importantly, no independence of actual owner truth bits of different SCCs is claimed; upstream bits depend on downstream assignments.

When some actual owner options are fixed as a prefix A, restrict those owners' menus to the actual specified option (same weight). All other menus unchanged. One may keep the ORIGINAL SCCs even if support edges disappear; local cycles still lie within their original SCC and paths still go only downstream across them. The same formula applies to the restricted law with updated Z_C(A). This is exact conditioning on actual selected option IDs, not a fictitious product of vertex choices.

## 2. Local joint marker Fourier response

Write actual spin s_v=(-1)^x_v. An ordinary witness XOR label multiplies spin by sigma_e=(-1)^c_e along its direction. Given a positive-mass local policy of C and downstream bits, each actual owner spin is a sign times either its local even-cycle phase, an actual downstream (or nonowner) spin, or a fixed sign. Different local roots that reach the SAME actual local cycle share its phase; canonical cycle ID and XOR offsets obtained by exact functional traversal. Paid phase-specific owner choices are fixed. Multiple routes to the same later actual root use the same downstream spin. These are actual readout identities, never independent copies of a shared literal.

For a set S of actual marked owner IDs inside C, form its marker monomial s^S=product_(v in S) s_v. Evaluate using those local readout identities. Every independent internal free cycle phase averages to zero if its total marker multiplicity is odd, otherwise contributes 1. Actual fixed readouts multiply signs. The remaining downstream spins cancel in pairs by s_v^2=1. Thus the conditional expectation for this ONE local policy is either zero or

    sign * s^U,

where sign in {+1,-1} and U is a subset of actual downstream owner IDs or actual free nonowner IDs, with |U|<=|S|. A fixed actual nonowner spin is absorbed into sign. In every cancellation use actual root IDs; repeated markers on the same root are not separately treated as independent.

Average these local responses over the exact local policy weights of §1. This gives rational coefficients K_C(S,U), and the exact conditional Fourier identity

    E[s^S | all downstream and nonowner bits] = sum_U K_C(S,U) s^U.

To justify the conditioning statement, in the generative law of §1 every downstream bit is a function only of downstream local policies/cycle phases and nonowner bits. The independent local policy and internal free phases of C are therefore unaffected by conditioning on downstream/nonowner values. The coefficient table is valid simultaneously for all such bit profiles. It also remains valid after any actual selected-owner restriction, recomputing local tables under that restricted policy law. The triangle bound sum_U |K_C(S,U)|<=1 follows because each local policy mass contributes at most one unit-sign monomial and total local probability is1. At S=empty the transfer is K_C(empty,empty)=1.

Mechanical table generation. If each actual owner has at most H allowed option IDs and |C|<=s, enumerate at most H^s local policies, find their internal cycles and all root readout endpoints/offsets by polynomial graph traversal, skip odd cycles, multiply actual rational weights. For every actual marked set S⊂C of size <=h (h marker cap), compute its sign/U or zero by parity readout and accumulate its mass, divide by exactly computed positive Z_C. No signability test or black-box exact count needed. Maximum number of input marked sets is N^{O(h)}, output sets likewise. Table size and time <= H^s N^{O(h)} times polynomial in input weight bit lengths and chart size. A more economical explicitly provided complete actual local response table may replace enumeration if independently verified; no assumption of its existence.

## 3. Exact joint expectation through the whole SCC condensation

Consider any actual spin monomial s^T, T a subset of owner/nonowner root IDs with |T|<=h. Substitute known fixed nonowner bits first. Keep a sparse rational sum of monomials, initially just that one. Process owner SCCs in topological order (from predecessors/source toward successors/sink). At a current monomial index T', split S=T' intersection C. For every U with K_C(S,U) nonzero, replace its local part by that transfer term, obtaining new monomial index

    (T' setminus C) symmetric_difference U

and multiply coefficient by K_C(S,U). Gather equal index coefficients exactly. Since |U|<=|S|, the marker count NEVER increases. No processed SCC receives new markers, because all transfer endpoints lie downstream. Empty S leaves index unchanged.

Why exact: in a current monomial, every owner outside C whose mark remains lies in a not-yet-processed other SCC and hence does not depend on C's independent local policies/phases; topological order ensures no downstream-to-upstream dependency. Conditional on all remaining relevant outside bits, apply the exact identity of §2 to its C part. Linearity of expectation then replaces the whole monomial by the new rational sum. Repeating eliminates every owner bit. The final sum contains only actual free nonowner spin monomials, whose expectations are zero unless empty, by independent fair bits. Thus its final constant coefficient is exactly E[s^T] under the whole original policy law. This works across arbitrarily long DAG paths and with arbitrary cross-row coalescence, not just individual owner means.

At every step there are at most sum_(l<=h) binom(N,l)=N^{O(h)} possible monomial indices. Each local transition has at most that many possible outputs, so total one-monomial propagation time polynomial in chart size times N^{O(h)}. Computing all initial monomials of size<=h still N^{O(h)} (constant factor in exponent). Local table enumeration contributes H^s. This exact procedure may exploit sparse reachable subsets but no such savings claimed.

Exact rational arithmetic. For each fixed SCC each local policy weight can be given a common denominator product of original per-owner option denominators (same under all actual restrictions); n_C is integer at most 2^s. Sum numerator bit length polynomial in original input weight length, s log H and s. Every local K_C(S,U) then has a common exact denominator Z_C after scaling, with polynomial bits. Across each condensation traversal, all coefficients can share product of the already processed denominators, whose bit length is polynomial in total input size and chart size. Monomial coefficient numerator growth is bounded by exact sum-product arithmetic and triangle bound, or by polynomial bit length of product denominators and number of terms. Hence no numerical cancellation/unverified signs. All bit operations within claimed bounds.

## 4. Exact physical defect moments and signed threshold acquisition

Let m actual unit-cost objective OR rows of arity at most b, each on actual exposed roots with verified physical backfill from this chart. Constant and fixed rows allowed. Count actual false rows D, z=D/m. For a literal on actual root v, its false indicator is (1+epsilon s_v)/2 with epsilon=+1 for positive literal, -1 for negative. For an ordered tuple of j row IDs the simultaneous false event indicator is product of at most bj such factors; expanding gives rational sum of actual spin monomials of degree <=bj, with repeated root indices canceled by s_v²=1. Thus §3 with marker cap h=b d computes all exact joint false probabilities for every tuple of j<=d rows. By expansion of D^j,

    M_j = E[z^j] = m^(-j) sum_(ordered actual j-row tuples) Pr[all false],

and M_0=1. Directly use these tuple sums or equivalently group equal spin monomials in the algebra s_v²=1. Actual row repetitions in powers correct. This uses exact real objective row defects, not selected paid option counts. Runtime H^s N^{O(bd)} for bounded b, polynomial chart size N (absorbing tuple counts m^d and up to 2^(bd) terms). In particular with d,s=O(log N), H at most polynomial in N, b bounded, strict N^{O(log N)} exact moment computation INDEPENDENT of successor path length and paid weights (zero paid allowed). Even full graph not signable is permitted when SCC enumeration condition holds.

Use the finite rational signed polynomial LP of the prior moment proof but now with exact moments M_j (no uncertainty/cap):

    maximize sum_j a_j M_j
    subject to sum_j |a_j|<=1,
               sum_j a_j (k/m)^j<=0 for every integer k=r+1,...,m.

Linearize coefficients into positive/negative parts. Positive feasible value means a fixed polynomial P has true E[P(z)]>0 and can be positive only at defect D<=r on actual integer grid. Compute exact expectations of this SAME signed polynomial after any selected owner-prefix restriction by §§1–4. Their exact conditional values average to the parent conditional expectation. Choose each actual owner option maximizing positive-mass conditional expectation (mass given by Z formula §1). No need for signable determinant queries at all in this small-SCC version. At completed positive-mass policy, exact root readouts from true functional traversal; free phase CE using exact tuple expansions and common anchor requirements as in prior proof, attaining P(z)>0. Hence actual physical D<=r after verified backfill. This adds only polynomially many repeated exact moment calls.

The true rare-tail amplifier in the previous soft-paid note now applies WITH NO CAP APPROXIMATION: if the true law has Pr[D<=r-Delta]>=q>=N^-c for fixed c and Delta>=epsilon m fixed epsilon>0, then degree O(log N) suffices for a strictly positive signed threshold certificate. No positive lambda/depth assumption required; zero-paid law works. It is still necessary to prove/measure genuine tail mass on the law of the chart, which arbitrary source YES does not automatically give. Failure of polynomial certificate is UNKNOWN, not NO.

## 5. Small actual deletion modulator: exact original law without full signability

Stronger structural parameter. Suppose an actual set B of k owner roots can be deleted from the ordinary support graph so that every remaining SCC has size <=s. This is a condition on the actual witness option graph, not a deletion of source rows in the actual optimization. We restore ALL selected choices and enforce all their actual XORs by exact branch accounting.

Enumerate every actual bit assignment b_B on B (2^k) and every joint selection of one allowed option at each owner in B (at most H^k). Respect any previously fixed selected option choices and any original fixed root values. Denote the selected options' product weight w_B. A zero option weight contributes zero. Remove these B owners' option factors temporarily from the residual policy model and treat their bits as fixed actual nonowner terminal bits equal to b_B. All other owners and actual nonowner roots keep their original choices/weights. Ordinary arcs to B now terminal at their prescribed bits; the remaining ordinary graph has SCC size <=s by assumption, and under further option restrictions remains so.

For each selected B option:
- paid phase-specific option requires its prescribed phase equal b_B(i), otherwise branch impossible. An unsplit free paid option of weight lambda would be compatible with either b_B(i) at that same weight; splitting equivalent.
- an ordinary or terminal option to an already prescribed actual root imposes its true XOR equation with b_B(i); reject if false.
- an ordinary or terminal option to any still-unfixed actual root v imposes one actual unary bit requirement x_v=b_B(i) XOR c_e.

Thus there are at most k extra actual unary requirements R_B on the remaining truth word. Merge equal requirements and reject contradictory duplicates. They are NOT discarded: let I_R be the product of their actual literal indicators, which is one exactly when all hold. Fixed terminal choices counted equally whether arising inside or outside B.

For each nonrejected branch compute residual positive partition Z_rem by §1 and its exact Fourier expectations by §§2–3. If Z_rem=0, contribute zero. Every complete original compatible (truth word, selected policy) belongs to exactly one of these branches by its actual B bits/options. Conversely every compatible residual truth/policy word meeting I_R=1 extends with the chosen B bits/options to a full actual compatible truth/policy word. All selected XORs restored, no hidden multiplicity, product option weights multiply by w_B exactly. Therefore the original partition is exactly

    Z = sum_(branches) w_B Z_rem E_rem[I_R].

For any actual spin monomial s^T, substitute its B bits (fixed signs) in each branch and use the identity

    Z E[s^T] = sum_(branches) w_B Z_rem E_rem[s^T I_R],

where the branch spin product uses actual B prescribed bits as constants. Each I_R expands into at most 2^k spin monomials of degree<=k, with repeated roots canceled and any contradictory requirements already removed. Thus to compute global moments degree d we need residual marker cap h<=bd+k, not a factor multiplying all global path lengths. Numerators and denominators exactly rational, all branches added without a sign or positivity assumption on an approximate expectation; the mass itself nonnegative by true counting.

The same branch decomposition is exact after any actual selected-option prefix A: enumerate only allowed options in B, restrict all other actual menus accordingly, compute updated local responses. Hence exact conditioning/moment CE as §4 also applies to this ORIGINAL full law even if its full graph is not Pólya signable. In particular it does not substitute some simpler residual law for the original one (branch requirement event I_R is explicitly included). At final policy selection, actual compatibility/phase readouts checked on the full original graph, not on the B-deleted graph.

Time <= (2H)^k H^s N^{O(bd+k)} times polynomial exact arithmetic, including branch moment sums. This is strict N^{O(log N)} if b bounded, H polynomial, k,s,d=O(log N). The actual deletion set can be supplied and SCC bound verified, OR selected mechanically by exhaustive enumeration of every actual owner subset of size at most k and actual SCC computation. That adds at most N^{O(k)}; still strict quasipolynomial for k=O(log N). No guarantee of such a small deletion set in a general owner graph. If none under bound, honest UNKNOWN for this backend. One can use any proved faster graph modulator algorithm instead, unnecessary here.

This is a global exact low-degree moment/counting theorem for the owner-law structural class, not a generic SAT proof. The chart itself may be hard to find, its useful low-defect tail may be exponentially rare, and no assertion small SCC/modulator holds on arbitrary Petersen/Petrank or ordinary source instances. In contrast to the determinant path-tree backend, there is no requirement of entire graph signability, positive paid tokens, or short paths.

## 6. Strict actual arbitrary-depth nonproduct-law chain control

Construct h>=2 two-owner SCC modules with distinct actual roots u_i,v_i for i=1,...,h and two actual nonowner roots a,b. Put actual downstream pair (u_(h+1),v_(h+1))=(a,b). For each module i use two actual signed NAE3 factors

    NAE(u_i,v_i,u_(i+1)),
    NAE(v_i,u_i,v_(i+1)),

all literal signs positive, each represented by its two true complementary OR3 rows. The owners are u_i and v_i respectively. All actual scopes proper and physical semantic rows distinct (in particular downstream roots of the two NAE factors differ). Every owner has exactly two ordinary/terminal opposite-witness choices, unit weights, no paid option. Actual SCCs are the bidirected pairs {u_i,v_i}; outgoing arcs point to next module (last to actual nonowners). Choose fixed actual external pins a=1,b=0 via the provider chart; e.g. include the two actual external clauses E_a=(a OR u_1 OR v_1), E_b=(NOT b OR u_1 OR v_1) with providers a,b. These clauses genuinely true under those provider pins.

For convenience denote downstream spins U=s_(u_(i+1)), V=s_(v_(i+1)). The four local option policies have exact phase multiplicity:
- both owners choose each other: actual even length2 cycle (two opposite XOR labels), local weight2 and fair complementary phases;
- u_i chooses partner, v_i chooses downstream: weight1, spins (V,-V);
- v_i chooses partner, u_i chooses downstream: weight1, spins (-U,U);
- both choose respective downstream: weight1, spins (-U,-V).

Thus Z_i=5 for every actual downstream profile, local policies correlated (probabilities 2/5,1/5,1/5,1/5), and direct exact Fourier response

    E[s_(u_i)|U,V] = (V-2U)/5,
    E[s_(v_i)|U,V] = (U-2V)/5,
    E[s_(u_i)s_(v_i)|U,V] = (UV-4)/5.

These formulas are verified by the four actual options with phase count; in particular the last one is NOT a product of the first two. At a=1,b=0, fixed spins U=-1,V=+1 so terminal product -1. By induction,

    E[s_(u_i)s_(v_i)] = -1,
    E[s_(u_i)] = -(-3/5)^(h-i+1),
    E[s_(v_i)] = -E[s_(u_i)].

The constant product expectation -1 of a ±1 variable implies u_i and v_i opposite in EVERY positive-mass true chart word. This can also be checked directly by all four local policies when U,V opposite. Exact global partition with fixed a,b is 5^h. All actual root combinations evaluated by these local Fourier maps, not pretending downstream spins independent.

Add actual proper objective rows

    R_1 = (u_1 OR v_1 OR NOT a),
    R_2 = (u_1 OR NOT a OR b).

With a1,b0, row R1 false iff both u1,v1 zero; exact joint probability

    (1+E[s_u1]+E[s_v1]+E[s_u1 s_v1])/4 = 0.

Row R2 false iff u1=0, probability

    (1-(-3/5)^h)/2.

Consequently the true full semantic false expectation on these two rows alone is (1-(-3/5)^h)/2 strictly <1 for all h>=2. All matched NAE factors and external providers stay true by zero-paid law. Exact moment CE (degree1 suffices here) obtains actual D0. R1's zero follows from joint phase cancellation, not independent per-root false marginals. The law has positive mass (indeed (1/5)^h) on the actual policy choosing both downstream options at EVERY module; on it the successor path from u_1 has h actual owner choices before terminal a. Therefore for L<h any path-cap proof treating an unresolved path as interval [0,1] has positive unresolved mass on R2 and cannot compute its exact expectation by full resolution. SCC transfer computes the exact rational expectation regardless of h. This is a strict depth-free exactness contrast, NOT a claim that the previous conservative cap could never find D0 on this easy family.

Optional exact-five physical chart. The semantic source now has n_0=2h+2 active roots and M=4h+4 proper actual rows (4h complementary NAE rows, 2 matching-provider rows, 2 test rows). All distinct for h>=2. Apply the previously independently audited occurrence clone/equality/false-guard/filler compiler: create 3M occurrence clones, connect each actual root's clones by a path, total equality links L_e=3M-n_0=10(h+1). Each link uses two guarded binary ORs and two private force-false guards with 4 variables and 5 rows per guard. Before balanced completion, n_core=3M+8L_e=92(h+1) roots, m_core=M+12L_e=124(h+1) rows, each actual root signed occurrence counts fit 2/3 budgets as in that compiler. Restrict h+1 divisible by3 (h=3t−1,t>=1) so no dummy needed for divisibility. Missing signed positions q=5n_core−3m_core=88(h+1) divisible3. Add q padding rows each with its two unique fresh negative filler roots, and partition 2q fresh roots into audited four-row filler triples. Fresh all0 leaves every pad and filler row true irrespective old literal, private guard/equality witness copied consistently. Final physical

    n=268(h+1), m=1340(h+1)/3

actual balanced exact-five proper rows/roots. For every chart word, consistent backfill makes all added rows true. In particular actual D0 from the CE certificate, and the semantic true-law joint defect moments equal the original row defects on this backfilled chart. No claim about arbitrary raw cheating partition counts or high source girth: gadget cycles short and structural chain deliberately simple. This is an analytic controlled growing family, independently checkable by four-policy transfer and earlier actual compiler; no seed selection.

## 7. Interpretation

The marked local Fourier response effectively integrates correlated phase variables using exact actual functional policies and transports only the remaining actual parity markers through SCC condensation. Its degree never increases, allowing exact global joint expectations at bounded marker order despite arbitrarily long witness dependence. Small deletion modulator branches restore their original owner constraints as additional actual unary marker products, making the exact low-moment algorithm work even on full support not Pólya signable. It is a new parameterized true partition/moment and acquisition backend, not merely independent single-marginal DP. Strict quasipolynomial complexity needs measured small SCC/modulator and degree; usefulness of the law's tail for an original promised YES remains separate. No general NP inclusion proved.
