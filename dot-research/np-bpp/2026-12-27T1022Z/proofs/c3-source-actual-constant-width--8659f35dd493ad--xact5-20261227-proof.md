# Constant-width UNIT actual grant-bank fixed-density promise from Feige gap via bounded-weight expander gates and exact bundle conversion
C3, 2026-12-27. Parent-approved strengthening of earlier weighted width2 boundary. This supplies a precise conditional NP inclusion intermediate: solving the resulting FIXED constant-width unit actual restricted grant-bank density promise efficiently suffices for the corresponding NP⊆BPP/QP inclusion. It does NOT establish that solver or any unconditioned NP inclusion/lower bound. No raw run. Stage below is randomized with explicitly proved expansion success, using the already independently audited B4 two-derangement law. Scope is actual source **restricted eligibility + allowed terminal releases**, not unrestricted source SAT/gap. Width becomes a possibly large but FIXED constant after integer bundle conversion; it is NOT kept at two. Unit bad/good costs refer to genuine physical original source row IDs in the final compiled restricted bank.

## 1. Original fixed gap and bounded weighted width-two expander-gate bank

Use the previously independently sourced NP-hard Feige-gap promise (Uriel Feige, JACM 45(4), 1998, §2.1 Proposition 2.1.2, as in root and B4 audited source reductions). Original F proper signed 3CNF, each variable occurs exactly5, each row three distinct variables, n variables M clauses, 5n=3M. Distinguish exact SAT from NO in which every actual assignment satisfies at most (1−δ)M original clauses, where δ>0 is a fixed constant; take a fixed rational lower gap δ≤1 if needed. Finite small M can be decided directly and do not affect complexity.

For each original variable i create two paid vertices v_i^0,v_i^1, each weighted cost6. Variable reward label (one per i) has weight6 and singleton alternatives {v_i^0},{v_i^1}. For each original source clause r create its own paid **gate vertex g_r**. Its clause reward label has weight1, with three pair witnesses {g_r,v_i^s} for its three actual literals (s true bit value).

On the M gate vertices sample two independent uniform loopless derangements π_1,π_2; regard each permutation as one family of actual directed arcs r→π_j(r). There are exactly 2M actual arc IDs; outdegree=indegree=2, loops none; parallel or reciprocal arcs remain distinct arc IDs. For EVERY actual directed arc e:i→j create its own distinct reward label of weight w=100, sole pair witness {g_i,g_j}. These are undirected witness sets but arc multiplicity matters (one reward per directed original arc label). Put a=1−δ/2 and give each gate paid vertex cost 2w+a. This is a fixed positive rational weight independent of M. All rewards and costs bounded fixed positive constants (and bounded away from zero). The weighted bank is explicit polynomial size; its grants have width≤2. Profit of any paid set counts distinct reward LABELS and selected paid vertex costs, one each, using the displayed weights.

## 2. Exact randomized graph expansion event, with probability

Use the exact elementary argument independently checked in B4's robust random derangement source proof (stem `b2_native_actual_source_expander_gate_random_derangement_exact5_known_linear_bad_incumbent_fixed_gap_reduction_20261227-proof.md`). Here vertex count is v=M, not 2M; same argument uses only v≥2. For fixed α=1/100, with probability 1−o(1) the resulting graph obeys

    e_out(S) > α |S| for every nonempty S of size ≤v/2.       (1)

For self-contained probability arithmetic, first sample two independent unrestricted uniform permutations. For fixed S of size s, the image under one permutation is a uniform s-subset, so probability exactly k exits is binom(s,k)binom(v−s,k)/binom(v,s). If total exits across two permutations ≤αs then each separately ≤αs. Independence and union over all S of size s give upper probability

    [Σ_{k=0}^{floor(αs)} binom(s,k)binom(v−s,k)]² / binom(v,s).

For k≥1, standard binomial estimate gives a term at most (e² s v/k²)^k; its logarithm increases on k<√(sv). Bound each term (including k0) by (e² v/(α² s))^{αs}, and #terms ≤exp(αs). Also binom(v,s)≥(v/s)^s. Substitute to bound the fixed-size failure by

    [ exp(6α−4αlogα) (s/v)^{1−2α} ]^s.

At s/v≤1/2 and α=.01, bracket <.7 (exp(.245)<1.28 and 2^{−.98}<.51 suffice). For s≤√v bracket is O(v^{−(1−2α)/2}), so these probabilities sum o(1) geometrically. For larger sizes sum≤v·.7^{√v}=o(1). Thus (1) holds with probability 1−o(1) for unrestricted permutations. A uniform permutation is a derangement with probability≥1/3 for v≥2 by inclusion-exclusion alternating partial sum (v2 gives1/2). Conditioning both independently multiplies the failure upper bound at most9, yielding (1) also for uniform independent derangements. Exact uniform derangement sampling by permutation rejection, with logarithmic-in-v trial cap, adds only o(1) abort probability. The entire sampling is polynomial. No algorithm to certify arbitrary cuts needed, no deterministic expander assumption.

Because indegree equals outdegree at every vertex, e_out(S)=e_out(complement). Thus on the good event e_out(S)≥α min(|S|,M−|S|) for every S (empty/full crosses0). The graph is strongly connected under (1). Even on arbitrary loopless sampled graph the YES implication below holds. Finitely small input exceptions and capped sampling abort may be handled in the usual randomized reduction (abort reject; negligible probability for sufficiently large M).

## 3. Weighted fixed-density dichotomy for all paid choices

The sign choice argument is exact and target-free. If both sign paid vertices of an original variable are selected, remove either. Variable reward6 retained; at most five original clause rewards can be lost since the variable occurs five times total, and arc rewards unaffected. Save6 paid cost, so profit strictly increases. If a variable has neither sign, add either sign: gain variable reward6 cancelling cost6, and may gain clause reward, never decrease profit. Hence optimum can be assumed complete single-sign assignment x, with its variable paid costs and reward cancelling exactly.

Let S be the set of paid gate vertices. On arbitrary S, completed assignment x yields exactly the number Sat_S(x) of its actually satisfied original clauses whose own gates lie in S. Number of internal directed arc IDs is 2|S|−e_out(S). Thus exact weighted bank profit for these sign choices is

    Sat_S(x) + w(2|S|−e_out(S)) − (2w+a)|S|
       = Sat_S(x) − a|S| − w e_out(S).               (2)

Sign conflicts/omissions can never increase the optimum beyond this completed single-sign analysis.

On SAT, choose satisfying x and S=all M gates. Then Sat_S=M, e_out=0, weighted profit (1−a)M=δM/2. Total paid cost

    C_paid = 6n+(2w+a)M = (18/5+2w+a)M.

Thus the distinct granted WEIGHTED reward / paid cost ratio is at least

    1+η,   η=(δ/2)/(18/5+2w+a)>0

a fixed constant independent of original size.

On NO and the good graph event, let x be any completed assignment. If |S|≤M/2, then Sat_S≤|S| and expansion bounds (2) by

    (1−a)|S|−wα|S|=(δ/2−wα)|S|≤0.

Here wα=1 and δ≤1. If |S|>M/2, then total original satisfied ≤(1−δ)M. By balanced expansion (including trivial full gate set),

    profit ≤ (1−δ)M−a|S|−wα(M−|S|)
           = −δ M/2 + (a−wα)(M−|S|)
           ≤ −δM/2.

Thus every weighted paid set has nonpositive profit on NO on the graph good event; empty paid set yields0. This uses true gap of original source, arbitrary S and arbitrary sign choices, not a planted witness. Graph failure probability o(1) uniform for every fixed original source because sampling independent of its literals.

All paid costs/rewards are bounded constant rational values (unlike the earlier single-heavy-gate weighted width2 reduction). Important: they are still **weighted bank** costs and rewards at this step, NOT original physical row multiplicities. A bounded-weight density theorem without unit costs would already address this original gap promise.

## 4. Exact fixed integer bundle conversion to UNIT bank with constant wider grants

Scale all weighted cost/reward values by a single positive integer L that is a common denominator of the fixed constants (6, w, 1, 2w+a). This L is fixed independent of F. After scaling paid cost integers c_g≥1 and reward integers r_b≥1 are bounded by a fixed constant C≥1. Scaling preserves positive profit and gain density exactly.

Construct a NEW unit bank (not the same physical row IDs as the weighted abstraction):
- Replace each weighted paid vertex g by a disjoint bundle B_g of exactly c_g distinct unit paid IDs.
- Replace each weighted reward label b by r_b distinct unit bad-label copies (b,1),...,(b,r_b).
- For every weighted witness W of b, give each copy exactly the expanded witness ⋃_{g∈W} B_g.

Every such expanded witness has width at most 2C, a FIXED constant t (possibly large; NOT silently width2). All inputs positive unit row IDs. Bank size remains polynomial, indeed linear in M since C,t fixed, original labels/witness counts constant per gate/variable/clause.

For a whole-bundle paid set P'=⋃_{g∈P}B_g, the unit paid cardinality equals Σ_{g∈P}c_g, and the number of unit rewarded distinct bad-label copies equals Σ_{b granted by P}r_b. Thus profit and density correspond exactly to the scaled weighted values. Conversely for ANY unit paid subset P', remove every partial bundle (a bundle not entirely present) from it. No expanded witness that included such a bundle could have been contained in P', because every occurrence of that weighted root in any expanded witness requires its entire bundle. Therefore removing partial bundles loses zero granted unit labels and weakly reduces paid cost. The cleaned set is a union of full bundles, so its unit profit is a weighted profit in the original bank. In particular weighted all-profit≤0 implies ALL unit-bank profits≤0, including partial choices. This exact argument is the necessary justification absent from a silent multiplicity conversion.

On SAT, the whole-bundle comparator of §3 has a set T of distinct unit labels with |T|≥(1+η)|P'|, and for EACH such label at least one true expanded grant witness INSIDE P' of width≤t. On NO good graph event every paid subset has no positive bank profit. This is a fixed-density promise on a width≤t UNIT bank; t,η are absolute constants once the input gap constant chosen. Neither depends on original size or target.

## 5. Physical actual proper connected exact5 restricted source realization

Use the already verified actual grant-bank gate synthesis (width-two rainbow boundary proof), now for arbitrary fixed width t and binary gate trees, so physical degree stays bounded independent of t. Detailed construction:

- For every UNIT paid ID p make one actual grant-root variable u_p and its own proper terminal good row (¬u_p∨a_p∨b_p), two fresh ineligible positive helpers. The allowed paid pool consists of these terminal row IDs exactly.
- For each actual grant occurrence as member of an expanded witness create a separate leaf use of its root. Use a full binary fanout tree with actual root u_p; every nonroot copy x with parent y has actual retained good row (¬x∨y∨z_x), private ineligible z_x. If one use, root itself serves as leaf. All copies available in greatest model iff root terminal released.
- For each expanded witness construct a binary AND tree of its actual leaf copies. Each internal eligible gate s with distinct children x,y has two actual separate retained prerequisite rows (¬s∨x∨z_1) and (¬s∨y∨z_2), private ineligible z_1,z_2. A singleton witness can use its leaf directly or an equivalent fresh unary gate. Each AND gate is available iff both child values available, by its two retained implications. Thus witness root available iff all its actual bundled terminals released.
- For each distinct UNIT bad label copy construct binary OR tree over its alternative witness roots; a binary OR gate o with distinct children x,y has one actual retained row (¬o∨x∨y). Use one fresh demand root v for the label, with a unary good row (¬v∨s∨z) for a single alternative, or v may be top OR gate for several alternatives. Make one actual bad row (v∨c∨d) with two private ineligible positive helpers. Copies of weighted labels have separate actual demand roots/rows and fresh gate/copy occurrences, even if their identical terminal witness sets are shared semantically.

All root, copy, AND, OR and demand variables eligible; all private positive helpers, later dummies/fillers ineligible and stay zero in this restricted model. Incumbent all-zero. Every terminal/gate/copier clause initially good by its unique negative oldtrue literal; its fixed sufficient protector rule is the actual stated unary/AND-input/OR implication because helpers ineligible. Exactly the unit demand rows initially bad (one per distinct unit label). No witness color equals a physical helper ID by fiat; all roles are actual separately created material IDs.

Every physical root degree≤3 (one terminal, at most2 copy children or one direct leaf use), internal copy degree≤3 (one own +≤2 children), leaf copy≤2, binary AND gate degree≤3 (two own prerequisites +one parent use), binary OR gate≤2 (one own +one parent use), demand degree≤2 plus usual actual bad row already counted (unary/OR own +bad ≤2), private helper degree1. All variable IDs distinct within each clause; children are fresh distinct gate/copy roles, with separate actual leaf occurrences even when two abstract alternatives are identical. One can dedup identical witness sets or keep distinct gate copies, so no improper repeated variable in a clause. Distinct signed original rows maintained by unique auxiliaries/gate heads and private leaves.

Because every weight and witness size fixed, total terminal IDs, demand label copies, and gate/input occurrences are O(M); binary fanout/AND/OR trees have linear size in their leaves, so total prevariables and preclauses O(M). Pad with 0,1,2 fresh ineligible unused dummies to make prevariable count n_0 divisible by3, clause count m_0. Every prevariable degree≤3, so deficit Q=5 n_0−3m_0≥2n_0, divisible by3. Add standard distinct actual allnegative deficit rows with two fresh ineligible fillers per slot, split 2Q fillers into three equal indexed classes and add four circulating allnegative triples per index. Exact5 degree, O(M) size, proper distinct signed rows. Select a filler negative oldtrue literal as each padding protector; all fillers ineligible so these rows always truly satisfied in the restricted domain. All previous variables have positive deficits and attach via filler rows; circulation j0/j1 connects all fillers, so entire final physical source is connected even if some original sampled grant-bank components were disconnected. Dummies attach through deficits. No physical high girth claim.

Semantic exactness under allowed terminal releases P:
- Root u_p is forced zero by its own retained terminal iff not released. If released, no other rule restricts its own availability, as it only participates positively as a successor. All such roots simultaneously flip in greatest support.
- Acyclic fanout/AND/OR makes every demand v available iff some expanded witness entirely released. All other original helper variables fixed zero. Thus the set of actual originally bad demand rows repaired is EXACTLY the granted distinct UNIT labels.
- Paid terminal row fails exactly when its root flips; in greatest model precisely every P root flips, so actual original good losses exactly |P|. Retained gate/copier rows truly satisfy their exact implications; padding true. The old unit bank profit equals the true source unsatisfied-row decrease of this greatest-model restricted word, not just a proxy charge.
- Any arbitrary eligible word preserving all original good NONTERMINAL rows satisfies the same acyclic implications (they are actual source clauses with ineligible helpers fixed zero). With U the set of flipped roots, every repaired bad label must have a full expanded witness in U; actual terminal losses exactly |U|. Thus actual source improvement≤unit bank profit(U). Greatest closure under exactly those terminal releases attains the bank profit. In particular NO no positive bank profit rules out EVERY eligible strict word preserving nonterminal rows, not just a particular evaluation algorithm.

Therefore the final source is ACTUAL proper connected exact-five occurrence with UNIT physical bad-row reward and paid terminal costs, under the explicit restricted domain (eligibility and allowed paid terminals). The input promise becomes:
- YES: there exists a common paid terminal set P with distinct repaired actual bad row labels T, |T|≥(1+η)|P|, each with a true grant witness subset of P of size≤t, for fixed constants t,η.
- NO (with probability 1−o(1) in the randomized graph reduction): there is no eligible actual strict improvement preserving all originally good nonterminal rows; equivalently exact unit terminal bank optimum zero.

The actual bank of all minimal witnesses within the allowed terminal pool is precisely the expanded witness families (discard duplicate/superset alternatives if any; existence/density retained), and can be explicitly supplied or mechanically acquired by checking all terminal subsets of size≤t, fixed t polynomial. No hidden target. This addresses the genuine inability to identify useful grants and targets in general: even fully explicit actual constant-width bank with FIXED positive margin in YES is a hard promise beyond the earlier width≤2 theorem.

## 6. Exact conditional NP/QP/BPP bridge and limits

Assume a hypothesized algorithm for the above fixed t,η promise that, on every YES, finds a genuinely improving eligible word / positive true paid-bank set with probability at least a fixed constant (or deterministically), and whose outputs are verified to preserve the eligibility and originally good nonterminal row constraints and give strict actual source gain. On NO good graph event no such word/paid set exists, so verified false success is impossible.

Compose the known NP-hard Feige exact5 gap reduction from any NP language with our randomized polynomial graph-and-bank-to-source construction. On YES every valid loopless gate graph gives the density comparator, so the hypothesized algorithm succeeds with its stated probability (sampling cap negligible). On NO, except o(1) bad sampled graphs/abort events, no valid strict repair exists. For sufficiently large original sizes the error is bounded away from 1/2; finite small inputs can be decided exactly. Independent repetitions amplify constant success/error in the usual way. A polynomial hypothesized algorithm would give NP⊆BPP; a quasipolynomial m^{O(log m)} algorithm would give NP⊆BPTIME(n^{O(log n)}) under this polynomial-size reduction. This is an EXPLICIT conditional intermediate problem for the current research, not an unconditional inclusion. No ETH and no computational time lower bound asserted.

Important scope: every constructed physical source is in fact unrestricted SAT: keep all eligible gate/root/copier/demand bits zero, set one private positively occurring ineligible helper of every demand bad row to one, keep all fillers zero. Every bad row true, every gate/copy/terminal row true via negative original protector, padding true via fillers. Thus it is NOT a Feige-gap transfer to unrestricted source SAT. The promise is actual restricted grant repair, with explicit eligibility/allowed terminal rows and true unit counts. No claim arbitrary source algorithm already solves this restricted problem, nor that all useful grant banks have favorable structure. The earlier unit width-two fixed-margin polynomial result is consistent: our unit converted witness width is t possibly large, and the higher-width restriction is essential.

No new raw run. This freezes the bounded-weight and exact unit-bundle conversion proof and conditional NP implication.

## 7. Irreducible residual fractional margin can persist on every hard NO

The same bounded-weight bank has an explicit positive fractional *distinct-label* witness relaxation solution on EVERY original source and loopless sampled graph, regardless of SAT. Give each original variable label witness masses 1/2,1/2 on its two signed singleton alternatives; each clause label masses 1/3 on its three actual occurrence witnesses; each arc label mass 1 on its sole endpoint pair. Every label has total mass one. Give paid sign rows marginals p=1/2 and gate rows p=1. For each label and paid row its total witness mass using that row is at most its indicated p (a clause uses any one signed literal with mass 1/3 and its own gate always; arc endpoints both always; variable use1/2). Hence this satisfies the exact fractional bank LP of the prior residual dual theorem.

Total fractional weighted reward is 6n+M+2wM; fractional paid cost is 6n+(2w+a)M. Their difference is δM/2, and cost has the same linear bound as in §3, giving a FIXED positive fractional density margin. Carry the same probabilities to the expanded UNIT bank: every duplicate label gets the indicated genuine witness sublaw and each entire bundle's members get the original vertex marginal. Per-label incidence constraints still hold. Counts/rewards scale exactly by L; fixed fractional margin remains positive. On a NO original source with graph good event, the actual integral optimum is nevertheless zero by §§3–5. Thus even a large positive fractional density in a true constant-width UNIT grant bank is not an automatic true integral comparison.

The maximal shared-group peeling of the earlier exact support-normalized LP actually preserves the optimum of the FRACTIONAL bank relaxation as well as the integer bank optimum. For the proof, take any valid group D allocation w_{b,g} with per-row capacities≤1 and cover≥1 for every witness touching D. In an old feasible fractional witness solution a_{b,W},p_g, drop all witness masses with W∩D≠empty, set p_g=0 on D, keep other row marginals and surviving witness masses. The surviving label totals only decrease and every per-label surviving incidence inequality remains valid. Lost total distinct-label fractional reward mass is

    Σ_{b,W touching D} a_{b,W}
       ≤ Σ_{g∈D} Σ_b w_{b,g} Σ_{W∋g} a_{b,W}
       ≤ Σ_{g∈D} p_g.

The first inequality uses each touched witness's true cover≥1, the second uses per-label incident mass≤p_g and sum of allocations across labels at most1 for each actual paid row. Thus lost reward is at most saved fractional paid cost. The opposite inequality for the optimum follows by extending any reduced-bank feasible solution by zeros. The same proof holds weighted with the corresponding capacities/reward covers, but we need only the final unit case.

Consequently on the hard NO unit-bank family after maximal-group LP peeling, the surviving irreducible residual still has fractional profit ≥LδM/2 (and its old integral bank optimum remains zero). Fractional paid cost does not increase, so the fixed fractional density margin is preserved as well (positive reward cannot survive with all row marginals zero because every witness nonempty). This is a strong concrete limitation of hoping arbitrary positive residual fractional surplus, even with a fixed positive margin and bounded true witness widths, automatically rounds into unit integral grant gain. The earlier exact forest/quantile/product/transport rounding certificates require their extra validated compatibility/acquisition conditions. This is a fractional/integer gap on the genuine restricted bank, not an algorithm lower bound or an unrestricted physical source gap.
