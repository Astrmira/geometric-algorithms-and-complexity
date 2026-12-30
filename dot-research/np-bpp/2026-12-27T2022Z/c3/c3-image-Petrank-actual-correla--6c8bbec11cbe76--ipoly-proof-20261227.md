# Actual determinant-correlated policy law: joint defect moments, signed threshold CE, and soft-paid successor termination

2026-12-27. This combines the exact actual NAE-owner policy partition with the signed polynomial/moment threshold method of B4. The new ingredient is a genuine correlated, nonproduct law with exact determinant masses for every observed-owner conjunction. Its bounded joint successor trees give simultaneous signed moment intervals, preserved under arbitrary first-stage admissible policy fixes. Moreover positive symmetric paid options give an actual conditional stopping probability at every newly queried owner, despite correlations caused by cycle weights. With fixed positive stopping ratio the unresolved mass decays exponentially in depth. This makes the rare-tail threshold certificate automatically computable in strict quasipolynomial time for bounded owner arity and inverse-polynomial true deep-tail mass, rather than requiring a separately assumed small-cap uncertainty. It does not prove that this deep tail exists on arbitrary YES sources or that every source has a signable chart. All output physical rows checked exactly.

Dependencies/credit: C3 actual signed NAE owner witness policy Pólya determinant, marked-return and SCC partition proofs; C3 actual correlated policy successor-tree two-stage CE proof dated 2026-12-27 (one-row expectation certificate and strict d=2 control). B4 actual signed defect moment curve/rare-tail polynomial threshold LP proof dated 2026-12-27 supplies the signed polynomial threshold and interval LP mother for an independent orientation law. Here all first-stage masses come instead from exact correlated actual determinants, plus a new uniform soft-policy termination lemma.

## 1. The actual law and physical defect

Let actual semantic Boolean roots, included NAE owner factors and their distinct owner root IDs be verified as in the earlier determinant theorem. Each included factor i has a finite actual menu of options. An ordinary selected witness i->j is a real opposite-witness constraint x_i XOR x_j = c_e, with rational nonnegative weight w_e. A terminal option refers to an actual nonowner root with its signed XOR relation, whose bit may be fixed or free. A paid option removes this factor's imposed witness relation. It may be phase-specific with a fixed owner bit, or symmetric: an owner becomes free with weight lambda_i for each value. Split symmetric paid into two actual phase-specific choices of equal weight when building trees, without changing the law. Parallel actual witness choices remain distinct option IDs. Z>0 is the total weighted truth/policy partition.

For ordinary support require verified cycle-negative auxiliary signing tau on every directed simple cycle (Pólya signability), with actual witness parity sign sigma_e = (-1)^c_e separate. The earlier exact matrix K has diagonal total ordinary+terminal option weights plus both paid phase weights, and off-diagonal -sum_e w_e tau_e sigma_e. Row multilinearity counts functional policies: incompatible odd actual XOR cycles have total assignment mass zero, compatible even cycles have factor2, terminals and paid phase choices impose their actual readouts. Free nonowner root bits contribute one factor2 per actual free root. Thus exact determinants Z_A, by restricting each owner in an actual conjunction A to its selected option, compute true joint masses, including phase counts. Every restriction inherits ordinary support signability. Contradictory conjunctions have mass0. A positive prefix P has conditional mass Pr[A|P]=Z_(P union A)/Z_P. No independent arc-choice assumption is made.

Given a complete positive-mass policy pi, actual truth words arise from independent fair phases at its even directed cycles and free nonowner roots (and any unsplit symmetric paid anchors). Readouts are an actual anchor bit XOR accumulated witness labels, or a fixed constant. This independence is only AFTER policy conditioning. Different paths reaching the same actual anchor share its phase. Paid phase-specific choice fixes its bit.

Let m>=1 be the true unweighted physical defect denominator, counting actual objective OR row IDs; each has arity at most b (b=3 in the main source). An objective row may be constant, pinned or contain actual simplified repeated root IDs. Let D be the number false among these m rows in a reconstructed word. Every row ID is counted separately; no replacement of a physical false count by number of paid tokens. In a verified consistent alias/private-region chart include only true projected objective rows for which the exact original-row defect backfill is proved; protected constant rows can equivalently be included as constant true/false. Actual final reconstructed rows are evaluated. We work with z=D/m in [0,1]. A weighted rational objective can be handled by explicit weighted tuples and an appropriate verified finite grid of possible objective values; this note's strict integer threshold/tail theorem uses unit counts.

## 2. Joint true moment intervals from actual decision trees

For integer j>=1,

    E[z^j] = m^(-j) sum_(r_1,...,r_j in [m]) Pr[all r_l false].

This sum is over ORDERED actual row-ID tuples, including repetitions, by direct expansion of (sum_r 1[r false])^j. The j=0 moment is exactly1. The joint false event uses at most bj actual literal roots (repetitions harmless) and imposes actual fixed/free-anchor requirements on all those readouts.

For each ordered tuple construct one fixed deterministic joint successor-option tree, generalizing the one-row proof. Start at each of its at most bj roots, following the actual selected ordinary option with its XOR offset until a terminal/paid/known resolved route or a repeated owner closing a cycle. Branch on each actual allowed option only when a new owner choice is queried. Reuse an option if that owner was already specified on this tree branch, even if queried from another root. Preserve actual option IDs and exact paths; never infer phase independence from noncoalescence at a finite cap. For each root path test at most L owner choices (counting repeated queries conservatively); unresolved if cap reached with no established anchor. An actual fixed nonowner or actual free nonowner root needs no owner query. If a revealed cycle has odd actual XOR, its entire leaf event has determinant mass zero. A repeated owner reached on a directed simple cycle identifies one canonical actual cycle ID and exact offsets.

There are at most bjL distinct queried choices on a branch and at most H^(bjL) leaves when each owner has at most H actual allowed options. The actual deterministic leaves form an exhaustive disjoint partition of full policies. A leaf C is the conjunction of all selected actual options it specified. A resolved leaf determines the same anchored expressions for all queried root readouts under EVERY completing policy in C. Different actual even cycles are distinct independent free phases, same cycle or same actual nonowner root one phase. Its exact conditional probability of all tuple rows false is:

- zero if any fixed literal contradicts the all-false required value, or if two requirements on the same actual free phase conflict;
- otherwise 2^(-s), where s is the number of distinct required free phases.

This holds conditional on EVERY compatible full policy in C, hence also under its correlated partial policy law. For an unresolved leaf assign lower0 and upper1 (any stronger independently proved bounds also permitted). Denote leaf values ell_(T,a), u_(T,a). For a complete positive-mass policy pi and its reached leaf a(T,pi),

    ell_(T,a(T,pi)) <= Pr[all rows T false | pi] <= u_(T,a(T,pi)).

All actual phase coalescence and XOR consistency is computed, not assumed.

Set fixed functions on the full policy space

    L_j(pi) = m^(-j) sum_T ell_(T,a(T,pi)),
    U_j(pi) = m^(-j) sum_T u_(T,a(T,pi)).

For every positive-mass pi,

    L_j(pi) <= E_phase[z^j | pi] <= U_j(pi).

At j=0 set L_0=U_0=1. Under any actual positive-mass fixed owner-prefix P, their exact conditional expectations are

    l_j(P)= E[L_j|P] = m^(-j) sum_(T,a) ell_(T,a) Z_(P union C_(T,a))/Z_P,
    u_j(P)= E[U_j|P] = m^(-j) sum_(T,a) u_(T,a) Z_(P union C_(T,a))/Z_P.

Therefore l_j(P)<=E[z^j|P]<=u_j(P). The same FIXED tree/leaf values are retained after conditioning. This is important: there is no need to claim cap uncertainty shrinks or remains small after selected prefixes. Linearity of conditional expectation for these fixed lower/upper functions is exact. Rebuilding arbitrary intervals at each prefix without the fixed-function invariant would not provide the argument below.

## 3. Signed polynomial threshold LP and two-stage exact conditional expectation

Fix integer target defect r, 0<=r<m; r=m is trivial and r<0 impossible. Let degree cap d. Solve the finite rational linear program in nonnegative a_j^+, a_j^- (0<=j<=d):

    maximize   sum_j [a_j^+ l_j(empty) - a_j^- u_j(empty)]
    subject to sum_j (a_j^+ + a_j^-) <= 1,
               sum_j (a_j^+ - a_j^-) (k/m)^j <= 0
                    for every integer k=r+1,...,m.

The constant coefficient uses exact zeroth moment. This is the signed polynomial threshold LP: P(z)=sum_j (a_j^+-a_j^-)z^j is nonpositive on ALL forbidden integer defect counts. We do not require a polynomial to interpolate arbitrary truth values or remain nonpositive on all real z>r/m. The actual count lies on this finite grid. The objective is a proved lower bound on its true expectation. It uses actual determinant-derived moment intervals, not pseudomoments.

Suppose the LP objective is strictly positive, and fix a rational feasible certificate with value eta>0. Define one fixed signed lower function on complete policies

    V(pi)=sum_j [a_j^+ L_j(pi)-a_j^- U_j(pi)].

By §2, V(pi)<=E_phase[P(z)|pi]. This holds for every positive-mass policy even though V can be negative. Compute its exact expectation under each positive prefix using the same fixed leaf tables and conditional determinant ratios. Process actual owners in predetermined order. For the next owner, every actual positive-mass option o has conditional probability Z_(P union o)/Z_P; the conditional expectations of V over these options average exactly to its current conditional expectation. Pick one option maximizing it (deterministic tie), preserving positive mass and lower expectation >=eta. All zero-mass choices are skipped. At a completed policy pi obtain V(pi)>=eta and hence E_phase[P(z)|pi]>=eta. Note that for negative coefficients one uses upper, not lower, moment functions; this prevents the common incorrect signed CE reversal.

Second stage: on this fixed actual complete positive-mass policy compute every actual root's exact anchor/XOR expression without depth cap by functional graph traversal. Every remaining free phase independent fair conditional on this fixed policy. For each tuple T, conditional on any chosen phase prefix, its joint false probability is zero for contradictory fixed/required anchor values, otherwise 2^(-remaining distinct required phases). Therefore the conditional expectation of the SAME signed polynomial P(z) is exactly computable using the ordered tuple expansion. Choose each free phase bit by maximum exact conditional expectation. At end P(D/m)>=eta>0, so the actual grid constraint implies D<=r. Reconstruct and directly verify every original physical row.

If the LP optimum is zero (zero polynomial is feasible), no NO inference follows. Even a true attainable tail can be too rare, the fixed law can lack a useful concentration, or the cap can be too loose. This is an exact certificate of acquisition, not a generic decision proof.

Arithmetic and running time. The total leaf table size is at most

    sum_(j=1)^d m^j H^(bjL)

times polynomial graph/index overhead. Determinants of rational matrices have polynomial-bit exact values in input size and weight bit length: multiply each actual row by a fixed common denominator of its original option weights, SAME for every restriction, restoring one common global scaling. Use exact integer/rational Gaussian/Bareiss arithmetic. All conditional masses share numerator/denominator scaling per prefix; phase probabilities have denominator at most 2^(bj), normalization m^j. Thus moment interval sums have bit length bounded by polynomial in input bit length plus d log m, bj, log number of generated leaves, and exact LP coefficients. Coefficients (k/m)^j have O(d log m) bits. Rational LP has polynomially many grid constraints and degree variables, so standard exact LP yields a rational feasible certificate of polynomial bit length when positive. First-stage testing at most pH actual options (p owner count), each recomputing at most the full leaf table determinant weights, is still polynomial factor times leaf table size. Second-stage exact tuple sums use at most m^d terms per moment per phase trial. Consequently for b,H bounded by constants, d,L=O(log m) and chart size polynomial in original N, this is deterministic N^{O(log N)} with exact rational arithmetic. If H is merely polynomial and d,L=O(log N), the straightforward bound is N^{O(log^2 N)}, not the stricter target. No claim on arbitrarily deep or arbitrarily large-menu trees.

## 4. Actual soft-paid conditional stopping probability (new)

Suppose EVERY owner i has its two symmetric paid choices of weight lambda_i>0 each (equivalently an unsplit free-phase paid option). Let W_i be sum of weights of all its ordinary and nonpaid terminal choices, and define

    alpha_i = lambda_i/(lambda_i+W_i),
    alpha = min_i alpha_i > 0.

Weights may be arbitrary nonnegative rational and actual graph correlations arbitrary. For a single owner i in the TRUE joint policy/word law, condition on all other owners' selected options, whenever this event has positive mass. Delete i's outgoing choice temporarily. In the resulting actual functional graph:

- the reverse component of owners whose path reaches i is an in-tree rooted at i (possibly only i). No internal directed cycle can reach i when i's outgoing edge removed. All their actual XOR readouts are determined by x_i.
- every other component has its usual terminal or directed cycle. None of those cycles can be odd, because that would give zero conditioned mass for every i-choice.
- let C be the number of compatible assignments of all these other components and actual nonowner roots, with their fixed bits and independent free phases as specified by the chart. C>0. For every such assignment, x_i is a free bit at this temporary deletion.

If i takes symmetric paid, both choices together yield compatible assignment count 2C at weight lambda_i per choice. For any other actual ordinary choice:

1. If its successor is in the i-rooted reverse tree, a directed cycle is formed. If its accumulated actual XOR is even, both root phases work (2C); if odd, none (0).
2. If successor is elsewhere, its value is determined for any assignment of all other components; the actual XOR relation fixes exactly one x_i (C).
3. A nonpaid terminal similarly determines one x_i from its actual nonowner bit/known constant (C).

All existing other option weights are the same across i's alternatives and cancel in conditional ratios. Thus the unsplit paid conditional mass at owner i satisfies

    Pr[i paid | all other selected options] >=
      2 lambda_i C / (2 lambda_i C + 2 W_i C)
      = alpha_i.

This conservative inequality also covers arbitrary parallel option IDs. It does NOT say owner choices independent. Nor does it require that the paid choice makes its actual NAE false. A single paid PHASE choice of either desired bit has conditional probability at least alpha_i/2 by the same count, since its count is C and symmetric total paid count2C. This latter fact applies before conditioning on any owner phase bits that are not represented as fixed selected phase options.

By averaging over all still-unobserved other owner choices, this stopping probability lower bound holds conditional on ANY positive-mass history of specified options OTHER than i's own, provided both its paid choices remain allowed. The second-phase sampling has not occurred. For prefixes that explicitly fix/restrict i itself and disallow paid there, do not assert the bound. The initial full law and arbitrary revealed choices at other distinct owners suffice for the following cap estimate. Constant-type terminal choices or free nonowner anchors already stop the walk.

Consider a successor walk from one actual root. If unresolved after L owner tests, every tested owner was distinct and took a nonpaid ordinary choice, without hitting a terminal or repeated owner. At each new distinct owner, the adaptive preceding walk history only specifies choices at other owners and its current identity is known from that history (if history positive). Thus conditional probability to continue without payment is at most 1-alpha_i <=1-alpha. By repeated total probability,

    Pr[a given root unresolved after L tests] <= (1-alpha)^L.

If a repeat or terminal occurs earlier the walk is resolved, not an error. The proof equally applies when the deterministic query order reveals other root paths first, but no delicate adaptivity is needed: for each starting root run its own conceptual walk in the complete random policy, and the joint tree can only resolve earlier by sharing choices/routes. Hence any ordered j-row tuple has unresolved leaf probability at most

    min(1, b j (1-alpha)^L)

by union bound on its at most bj actual starting roots. This uses actual constructed paths under the correlated law, not a product approximation. The moment intervals in §2 therefore satisfy at the INITIAL law

    0 <= u_j(empty)-l_j(empty) <= b j (1-alpha)^L   (j>=1).

Averaging over ordered tuples does not introduce an additional m^j factor because of normalization m^-j. At j=0 width0.

For fixed alpha>0, choosing L=O(log m) makes all d=O(log m) moment widths simultaneously any specified inverse-polynomial tolerance. At alpha=1 every fresh owner stops surely; use L=1. If alpha decreases with m, e.g. lambda_i inverse-polynomial while W_i bounded, then L may be polynomial and this complexity guarantee need not be quasipolynomial. Zero-paid witness law has alpha=0; no stopping bound asserted there. Under later CE prefixes the same small width need not persist (unresolved histories may be forced), but §3 requires only fixed lower functions and the initial positive certificate, so this causes no gap.

## 5. A true deep lower tail implies a computable positive moment certificate

This is a quantitative B4 rare-tail threshold amplifier transferred to the genuine determinant-correlated law. Let a true probability bound under that law satisfy

    Pr[D <= r-Delta] >= q > 0,
    Delta >= epsilon m,
    0 < epsilon <= 1,

with 0<=r-Delta, r<m. One may use any proved rational lower bound q_0<=q and rational epsilon; write q for the supplied lower bound. This is an assumption/certificate about the TRUE law, not a conclusion from source YES. Define

    A = (m+1-r+Delta)/m >= epsilon,
    B = (m-r)/m >0,
    A/B >= 1+epsilon.

Use polynomial

    P_t(z) = ((r+1/2)/m-z) * ((m+1)/m-z)^t

with integer t>=0 chosen so that (1+epsilon)^t >= 2/(q epsilon). Such t can be determined exactly by rational repeated multiplication, no floating log threshold needed. On every forbidden grid k>=r+1, the first factor is strictly negative and the second positive, so P_t(k/m)<=0. On all other allowed grid counts it is nonnegative. On the deep good event it is at least epsilon A^t. On the entire bad event its magnitude is at most B^t (magnitude first factor <=1, second <=B). Therefore

    E[P_t(z)] >= q epsilon A^t - B^t
                >= (q epsilon/2) A^t
                >= (q epsilon/2) epsilon^t.

Its coefficient L1 norm is at most

    (1+(r+1/2)/m) * (1+(m+1)/m)^t <= 2*3^t.

(The product coefficient L1 bound follows triangle inequality; here alternating coefficient signs also hold.) Thus normalize by 2*3^t, obtaining a feasible signed-polynomial coefficient budget <=1 and true normalized expectation at least

    eta_0 = (q epsilon/4) (epsilon/3)^t >0.

At degree d=t+1, if every initially computed moment interval width <=eta_0/2, then the LP's signed lower expectation for this normalized certificate is >=eta_0/2: for each coefficient its correct-signed bound underestimates its true expected contribution by at most absolute coefficient times interval width, and sum absolute coefficients <=1. Hence the rational LP finds a strictly positive certificate even though the actual good-event definition and witness need not be enumerated.

If psi is a fixed positive constant lower bound on alpha in §4, choose L by exact rational comparison

    b d (1-alpha)^L <= eta_0/2

(or use psi in place of alpha). For fixed epsilon>0, fixed psi>0, q>=N^-c for fixed c and polynomial chart size, t=O(log N), eta_0=N^-O(1), L=O(log N). Exact bit lengths and settings require only polynomially many bits. Together with bounded b,H, §3 now gives strict deterministic N^{O(log N)} physical near-word ACQUISITION on these measured/proved law conditions. There is no separately assumed favorable cap width: soft-paid stopping proves it from actual positive weights and structure of the functional policy measure.

If r is a fixed relative-gap threshold and Delta a fixed positive fraction of actual rows, this can distinguish a true law deep-tail YES certificate from physical fixed-gap NO: on NO no output physical word of defect<=r exists, so strict positivity could not occur (backfill verified). To obtain a decision procedure for a whole NP-hard promise class one must still prove the chart/signability, bounded choices, fixed stopping ratio, and inverse-polynomial true deep-tail property on EVERY YES image, with correct promise decoding. None is asserted generally. For a single source with a tiny exact optimum but exponentially rare law mass, this theorem supplies no such complexity claim.

## 6. Exact small actual unmatched goal events (optional zero-paid use)

Under a positive exact protected owner policy law (zero-paid or with certified fixed paid sink terminals), let d_u actual unmatched objective OR rows be required all true. To evaluate the joint goal on a complete policy, trace their at most b d_u actual roots together. Each fully resolved leaf gives actual anchor XOR readouts, and the exact conditional probability that ALL these goal rows are satisfied can be found by enumerating at most 2^(b d_u) relevant free phases. The goal is not a product of goal-row marginals. A positive-mass resolved leaf with any satisfying relevant phase profile gives a true complete compatible owner policy by sequential determinant-positive choice selection; its specified resolved readouts remain fixed under any completing policy. Set relevant phases accordingly, others arbitrarily. This directly acquires an actual full word meeting the protected goals (and exact when all protected rows are truly satisfied).

At cap L use lower0/upper1 for unresolved leaves. Summing exact determinant masses yields true joint success probability bounds. If every needed actual leaf resolves, this determines exact existence WITHIN this provider/witness chart, not necessarily unrestricted source SAT. If unresolved positive mass remains and no positive resolved goal event, UNKNOWN. For bounded b,H and d_u,L=O(log N) these explicit joint goal trees also have N^{O(log N)} size. Positive soft paid options guarantee rapid cap resolution, but under a soft law protected factors can fail, so the small unmatched goal alone is not an exact whole-objective certificate. One must then include all physical defects in the moment LP or separately verify protected truth.

## 7. Scope and cross-domain contribution

This gives exact higher-order actual defect moments and threshold pessimistic estimators under a determinant-weighted CORRELATED functional policy law, with actual joint phase coalescence, not an independent choice law. The new soft-paid counting comparison supplies a uniform exponential exploration tail from an exact conditional law even though ordinary successor choices correlate globally via cycle feasibility. It combines Pólya-signed partition counts, true conditional probabilistic exploration and signed polynomial separation into a strict quasipolynomial acquisition conditional on inverse-polynomial deep-tail mass. Positive paid weights can alter the law's useful lower tail; no claim that softening preserves enough exact target mass. In particular known mere source satisfiability does not imply a q>=N^-c event under this law. Arbitrary high-girth source or true B2 lift need not admit the required semantic chart. The earlier actual d=2 one-row correlated law control verifies this family of exact row-restriction and phase operations; the present tail theorem is mathematical, no new retuned stock or unverified numerical experiment. Independent review requested. No NP inclusion proved.
