# Dominating exterior-demand banks instead of exact force-profile enumeration

Independent abstract mathematics. We give an exact local existential/monotone-cost compression for hard 2CNF regions with affine parity labels. Unlike a separator DP that records every distinct exact exterior force profile, this kernel keeps a small bank of actual local witnesses whose demands DOMINATE (weaken) all others of the same syndrome. The parameters are local parity rank and a measured exceptional exterior-variable count after a feasible local rebase. We give exact minimum-exception rebase acquisition via a vertex-cover graph, hereditary ordinary pin queries, composition with any exact exterior solver, and a strict exponential-profile/linear-bank separation even at nonzero parity target. This is not a generic profile-width theorem or a general algorithm claim.

Credit and scope: earlier minimal-removable-SCC syndrome arguments supply the local rank lemma; Graph's comparator boundary work is adjacent but Graph confirmed no identical one-sided dominance bank under frozen exceptional signs, and independently checked the minimal SCC argument (removing individual minimal SCCs avoids any incorrect assumption about overlapping principal-upset sums). The previous exact force-profile separator DP is a different representation; we change its interface semantics to preserving existential feasibility or specified monotone objectives, not representing all profiles exactly.

## 1. Actual local region and exterior demand semantics

Split actual Boolean variables into a local region A and exterior B. The hard formula is 2CNF, with internal clauses of A, internal clauses of B, and crossing clauses each involving one literal of an A variable and one literal of a B variable. Simplify tautologies/repeated variables and units as usual. We allow additional actual coordinate pins, and simultaneous original affine GF2 equations on the full word, with actual columns a_v∈GF2^r and target b. A local-only syndrome will be the XOR of the appropriate selected local labels after a reference change.

Given a local assignment x_A satisfying its internal hard clauses, define its exterior demand set to be ALL actual B literals whose crossing clause has its A literal false. For any exterior word x_B, all original crossing clauses hold iff x_B satisfies every literal in this demand set. This is exact, including multiple requirements of the same literal and possibly contradictory required signs. A conflicting demand set has no compatible x_B and may be discarded as a candidate. No condition on internal exterior feasibility is needed for this equivalence.

The original exact-profile representation stores different demand sets along with syndrome. We instead seek a bank that for each local syndrome and any outside word contains at least one compatible witness iff the full local relation contains such a witness. That is an existential response relation, not equality of the list of all exact force profiles. We will sometimes replace a local word by a different local word of the SAME syndrome with a subset of its exterior demands.

## 2. Feasible reference and monotone exterior side with measured exceptions

Check the local internal hard 2CNF F_A for feasibility and choose an actual satisfying local reference x_A^0. If no such reference exists, the whole hard instance cannot be satisfied. Rebase local variables by

    y_v = x_v XOR x_v^0  (v∈A).

The local zero word now satisfies F_A. After rebasing and simplifying, every nontrivial internal hard clause is one of:

* an implication y_u→y_v;
* a conflict ¬y_u∨¬y_v (forbid both selected);
* a negative unary ¬y_v.

A positive-positive clause or positive unit would fail at zero, so cannot remain. This exact rebase preserves the original local word via the inverse substitution.

A crossing clause's local literal becomes either ¬y_u or y_u. If it is ¬y_u, its outside requirement occurs only when y_u=1 (selected). If it is y_u, the requirement occurs when y_u=0 (unselected). Define the actual exceptional set

    E = {local variables u appearing with positive local literal y_u
         in at least one crossing clause after this rebase}.

Count distinct local variables, not occurrences. Let e=|E|. Every variable outside E has only monotone exterior clauses: selected y_u may generate demands, unselected y_u never generates them. Variables in E may have either or both polarities. We will enumerate their actual values and hold those values fixed during subset removal.

For two local selections U',U⊂A (the 1-positions of y) with U'⊂U and the SAME values on E, the corresponding exterior demands satisfy exactly

    Demand(U') ⊂ Demand(U).

All crossing requirements from E are unchanged. For every other local variable, removing its selection can only turn a false ¬y literal into true and thus remove an outside requirement; it cannot add one. This is the central monotonicity. The demands are sets of actual outside literals, not a scalar estimate. A strict subset of requirements is therefore at least as compatible with every possible outside word.

The global affine equations shift by the actual reference contribution: if A's original coordinate contribution is σ(x_A), then after rebasing it is σ(x_A^0)+σ_y(U), all over GF2. Write σ_y(U)=XOR_{v∈U}a_v. Any substitution below preserves σ_y, hence preserves the original local syndrome contribution exactly. No unknown exterior values are used in this rebase.

## 3. Mechanical minimum exceptional rebase via exact desired-pin incompatibility

The preceding e can be measured for any feasible local reference. We can in fact acquire a minimum-exception reference in a precise conditional algorithm.

Consider the ORIGINAL crossing local literal signs, before rebasing. Partition local variables as follows:

* A variable with both local literal polarities among its crossing clauses is necessarily exceptional under every reference: at least one such literal is false at zero. Let M be this mandatory mixed set.
* A variable with no crossing clause never contributes an exception.
* Each remaining (pure) crossing variable has a unique desired original bit making ALL its crossing local literals true at the reference. Write its desired literal ℓ_v. If chosen, no exterior clause at v is positive after rebase and v is not exceptional; if missed, it is exceptional.

Therefore minimizing e is exactly the problem of satisfying as many of these one-per-pure-variable desired literals as possible subject to the actual internal hard F_A, plus fixed |M|. Because F_A is satisfiable hard 2CNF, every desired literal ℓ_v that is infeasible even by itself is another mandatory exception. Let I be this set of individually impossible pure desires, detected by ordinary pinned 2SAT. Omit them from the remaining desire graph (they need not be enforced).

Build an actual undirected graph H on the remaining pure desired literals (one per variable). Put an edge between ℓ_u,ℓ_v iff there is NO actual satisfying local word of F_A with both literals true (test the two simultaneous actual pins by 2SAT). Every remaining literal is individually feasible. By the exact partial-assignment compatibility property of hard 2CNF, a set of desired literals is extendible iff it is an independent set in this incompatibility graph. For completeness, a collection of pins with all pairs and singles admitted extends by the three-witness majority induction: for a larger pin set remove three different pins in turn, choose witnesses for the smaller sets and take their majority, satisfying every pin. Hard 2CNF is majority-closed. Thus pairwise compatibility is sufficient, not merely necessary.

For any actual feasible reference, the remaining desired literals it fails form a vertex cover of H: two jointly desired endpoints of an incompatibility edge cannot both hold. Conversely the complement of any vertex cover is independent, and its desired literals have an actual common satisfying reference, reconstructed by solving the original F_A with those unit pins. This reference fails at most the cover size among these remaining desires. Combining both bounds gives the EXACT minimum exception count

    e_min = |M| + |I| + τ(H),

where τ(H) is minimum vertex cover size. M and I are disjoint by construction. A minimum cover's complement reconstructs an actual reference attaining this bound; if it satisfied any extra desired pins in a way that lowered exception count, the resulting smaller failure set would be a smaller vertex cover, contradiction.

We do not claim polynomial-time minimum vertex cover in general. With a supplied exception budget e₀, subtract mandatory |M|+|I|; if this exceeds budget, no reference meets it. Otherwise the remaining cover budget k=e₀−|M|−|I| can be tested by the elementary FPT branching: choose an uncovered actual edge, include either endpoint in the cover, recurse with budget decreased, success when no edge remains. Time 2^{O(k)} poly(input) after the O(|A|²) actual 2SAT pin tests. Reconstruct the actual satisfying reference upon success. If all branches within the budget fail, no such low-exception rebase exists (NOT original hard infeasibility). One may simply use any actual measured feasible reference rather than optimize e, and the rest of the kernel remains valid.

The acquisition is for the original local F_A. Future menu-query coordinate pins need not be satisfied by this same reference: they will be handled explicitly in the rebased chart while retaining the measured exterior set E. This is essential to uniform reuse under ordinary pins.

## 4. Same-syndrome minimal SCC removal with fixed exceptional values

Collapse the directed implication graph of the rebased F_A into strongly connected components (SCCs). Every actual feasible selection is constant on each SCC, and corresponds to an upset in the resulting reachability order on the component DAG. Internal negative pair clauses become conflicts forbidding simultaneous selected components; a self-conflict or unary forbidden member forbids the corresponding component. These are exact constraints. Removing selected components from an upset cannot create a negative conflict; the only issue is preserving upward closure and required pins.

Label each SCC C by

    a_C = XOR_{v∈C} a_v.

Let r_A be the GF2 rank of these ACTUAL local component labels (at most the rank of the entire parity equation system; it may be much smaller). We use the actual component vectors, not the syndromes of their possibly overlapping principal upsets.

First fix one assignment of the exceptional variables E (there are at most 2^e choices), together with any additional specified local ordinary coordinate pins. Convert these actual original pins to y signs. If two pin values contradict, discard the case; likewise if their SCC equalities are inconsistent. Let K be the upward closure of all components pinned 1. Every feasible local selection under these pins contains K, and avoids any pinned-0 component. If K itself forces a pinned zero or internal conflict, there is no feasible choice; direct complete checks will catch this.

Now take ANY feasible local selection U under these fixed pins, having actual local syndrome z. Choose an inclusion-minimal feasible upset Y among subsets of U that still contain K, still respect the pins and all negative conflicts/forbidden components, and have exactly syndrome z. There is at least U so minimal Y exists (finite set). Its actual minimal selected components outside K are mutually incomparable. Removing ANY subset of these minimal components individually from Y preserves upward closure (an included predecessor of such a minimum could not exist), preserves K and all pins (selected pins lie in K; unselected stay unselected), and cannot create a negative conflict or forbidden component.

If there were more than r_A such removable minima, their actual SCC label vectors would be linearly dependent over GF2. A nonempty subset has XOR zero. Remove exactly those actual SCCs, not their successors or principal upsets: the syndrome stays z, every stated feasibility condition stays valid, contradicting inclusion minimality. Thus the number of these minima is at most r_A.

Let S be the set of those minimal SCCs of Y not in K. Since Y is a finite upset and K itself is an upset,

    Y = K ∪ upward_closure(S),     |S|≤r_A.

Indeed every element of Y is above some minimal element; minima belonging to K have their entire upward closure in K, all others are in S. Conversely K and the upward closures of S are contained in Y. This proves the exact rank bound. Principal upsets can overlap arbitrarily; NO claim is made that their individual syndrome vectors sum to the syndrome of their union. The dependence proof removes the actual minimal SCCs only and uses their true disjoint SCC-label contributions, which is why it is valid.

All exceptional variables have unchanged fixed values in Y. Therefore by Section 2

    syndrome(Y)=syndrome(U)=z,
    Y⊂U with identical E values,
    Demand(Y) ⊂ Demand(U).

This is a genuine dominance relation for every outside word, preserving the local syndrome exactly. It is not exact equality of every original force profile; some profiles can be discarded as strictly weaker witnesses suffice.

## 5. Exact implicit demand bank and compositional meaning

For each fixed exceptional assignment, plus any requested extra local pins, form K as above. Enumerate every subset S of at most r_A actual SCCs, take Y=K∪up(S), and verify against ALL original internal hard constraints, pinned actual bits and SCC consistency. Compute its exact local syndrome and its actual outside demand set by the original crossing clauses after undoing reference. Discard contradictory exterior requirements if desired. Store the actual local word (or direct closure backfill) together with syndrome and demands. The number of entries before deduplication is at most

    2^e · sum_{j=0}^{r_A} binom(m_A,j),

where m_A is the number of actual local implication SCCs, and polynomial work per entry. This is NP-free structural enumeration, polynomial for fixed local rank and exception count, not a generic FPT-in-r_A assertion (the rank exponent is XP). One may use a measured/capped candidate count and return UNKNOWN upon incomplete enumeration, not infeasibility.

For every outside word x_B, every requested local syndrome z and all specified local pins, we have the EXACT equivalence:

    Some actual local word U of syndrome z respects its local constraints/pins
      and all crossings with x_B
    iff
    Some enumerated bank word Y of syndrome z has all its actual demands
      satisfied by x_B.

Right→left follows from actual stored witnesses. For left→right, choose U's actual exceptional values as that branch; shrink by Section 4. The resulting enumerated Y has the same syndrome, unchanged E/pins, and demands contained in U's, so is compatible with x_B. No need to enumerate all original exact profiles. The bank can be viewed as a compact symbolic DNF response for a fixed syndrome z: OR over its actual demand conjunctions, each with constructive local backfill. Such a predicate need not itself be 2CNF, and we do not assert hard fiber bijunctivity from local bank compression.

Within a fixed syndrome list one may discard a candidate whose exterior requirements contain another candidate's requirements, because the latter is compatible with every outside word that admitted the former. All such comparisons use actual literal sets; synthetic lower bounds without feasible witnesses are not enough. This additional dedup/dominance pruning is optional and not used to prove the rank bound.

**Monotone-cost extension.** Suppose local original cost, written as a function of rebased selections, is nondecreasing under taking a superset (or more generally for every pair of feasible words U'⊂U with the same frozen exceptional signs/pins, the cost of U' is no greater). A sufficient simple condition is a sum of nonnegative unary weights on selected y bits. More abstractly allow actual cross costs if for EVERY FIXED exterior word the local+cross cost is also nonincreasing under those same feasible subset removals. This monotonicity must be separately verified; arbitrary soft 2CNF or convex costs are not automatically monotone in a rebase.

Under this condition the same shrink Y has cost no greater than U for the fixed outside word, so the bank preserves the exact MINIMUM achievable local cost at any exterior word and prescribed syndrome, not merely feasibility. If comparing candidates for dominance in optimization, require both demand inclusion and appropriate no-larger cost (or its pointwise-outside version), not just inclusion. Without this cost condition use the theorem only for existential parity feasibility/fiber recognition. There is a strict trivial counterexample to unrestricted cost preservation: A is one free y bit, no crossings, zero label, feasible reference zero; minimal bank contains y=0, but local cost 1−y is optimized by y=1. No monotonicity, no exact cost guarantee.

## 6. Composition with actual exterior solvers and hereditary pinned queries

To solve simultaneous original parity equations on A∪B with this bank, enumerate candidates. For a candidate Y of local rebased syndrome z, impose its ACTUAL demand literals as pins in the hard exterior formula F_B, and ask the exterior feasibility solver for target

    b_B = b + σ(x_A^0) + z

in GF2, with the original exterior labels. If consistent and feasible, backfill actual exterior word, glue to Y via inverse rebase, and verify all internal/cross clauses and original parity equations. Conversely any actual global word can shrink its local part as in Section 4, preserving full syndrome and exterior compatibility. Hence some candidate branch admits a solution iff original does.

The exterior solver can be ANY exact verified backend for that problem: general rank-XP hard2CNF, measured implication-poset/module/near-SP/separator-profile methods, or other valid oracle. Its global label rank may be large; this local enumeration depends only on r_A and e. Exterior pins are actual units, so previously proved hereditary poset/decomposition bounds apply when that exterior chart supports them. Runtime is polynomial factor times bank size times the actual exterior solver cost. This is a compositional conditional theorem, not an assumption that the remaining exterior optimization is easy. Cap failures in an exterior branch are UNKNOWN, not infeasibility; for feasibility one genuine witness suffices, while exact negative results require all branches completed or safely excluded.

For an actual optimization objective with the monotone local/cross condition above and an exact exterior optimizer at each branch (including any candidate-dependent valid costs), the minimum branch result equals the full optimum. Indeed every global optimal word has a bank replacement of no larger cost, while every bank branch backfill is an actual original word. For a generic nonmonotone objective no such equality is asserted.

All ordinary coordinate pin queries in original A or B are handled exactly: an A pin becomes its actual y sign, added to the fixed pins in Section 4 (pinned1 closure K or pinned0 exclusions); B pins simply join the exterior constraints. The SAME actual reference and exceptional set E work, and the rank of local component labels does not increase. We need not find a new low-exception reference for every query, nor require the old reference itself obey those pins. Thus the construction supplies a uniform conditional joint-parity feasibility oracle under the at-most-two pins required for exact 2CNF fiber acquisition. Use the previous actual unary/pair-menu hull procedure and affine row-constancy test on its hard2CNF hull; feasibility, exact bijunctivity recognition, and objective optimization are separate. A nonbijunctive fiber is not a failed feasibility query.

For multiple disjoint local regions with only their own A—B crossing clauses, one may apply the bank independently to each (provided regions have no direct hidden interactions), then choose one actual region candidate per region and impose all their demand literals, shifting b by all contributions. The product of actual bank sizes is an explicit complexity bound, potentially large. More global use may require additional structured coordination; this note does not claim independent banks automatically solve an unbounded many-region coupling. The core theorem is exact for each local region's existential/monotone-cost response.

## 7. Strict profile compression separation and necessity of exception handling

The earlier separator theorem gives a bounded-degree bipartite graph family with uniform balanced-cut expansion (elementary random perfect-matching proof). Consider its actual height-two poset on lower vertices A and upper vertices B, with hard implication selected lower→selected adjacent upper. The local internal A domain is the full cube, reference all-zero, E=0, and each crossing clause is exactly ¬y_a∨x_b. This is the pure one-sided case. A cut between the two shores has Ω(N) actual edges and hence an induced matching of Ω(N) lower/upper endpoint pairs (bounded degree greedy argument from preceding proof).

For rank0 labels, every subset of these matched lower endpoints gives a distinct exact exterior demand profile on the matched outside upper endpoints, all at syndrome0 and all extendible against exterior all-one word. There are exponentially many exact profiles. Our representative bank keeps ONE local empty word, whose demand set is empty and whose syndrome0 dominates all of them. Every outside word can use this empty local choice, so the existential response is exactly represented with one candidate. This does not contradict the earlier exponential lower bound for representations that retain every exact exterior profile.

More strongly give every local lower vertex the same nonzero GF2 label1, and choose local target syndrome1. Every odd subset of the induced matching's lower endpoints has syndrome1 and a distinct actual demand profile; there are 2^{k−1} such profiles for induced matching size k=Ω(N), all extendible by outside all-one. The dominating bank has at most |A| singleton local words of syndrome1, each demanding its actual upper neighbors. Indeed ANY odd selected subset contains one selected lower vertex; its singleton has the same syndrome1, satisfies all local constraints and only weakens demands. The local response at target1 is precisely: some actual lower vertex has ALL its required neighboring upper bits selected. This is a compact DNF of actual neighbor conjunctions, and the bank has explicit backfill. At target0 the empty local word suffices. Thus the compression separation persists at a nonzero target, not just vacuous syndrome0.

For a simple finite identity-neighbor control A_i→B_i the exact rank1 profile count is 2^{m−1} PER parity on m matched pairs, while the bank has one empty word for parity0 and m singleton words for parity1; the response target1 exists iff the exterior B word has at least one selected bit. This counts actual profiles (each demanded subset of B distinct), and the same representational separation appears in the bounded-degree expansion family on the balanced shore cut. It is an obstruction to explicit profile enumeration, not a lower bound for arbitrary solving.

Exception handling is genuinely necessary. Let one local x and one outside b have the two crossing clauses x∨b and ¬x∨¬b (so x≠b), and no internal local constraints, label zero. Every reference has mixed local crossing polarity at x, hence e=1. If one incorrectly ignores E and uses only the zero-label minimal empty deviation relative to that reference, it returns only its reference word and one outside compatible bit, losing the other feasible outside bit. Correctly enumerating the exceptional bit retains both and exactly represents the relation. Even a minimum-exception reference cannot remove this mixed obstruction. Ordinary unidirectional positive clauses can also fail subset monotonicity for a poorly chosen reference; the theorem measures/verifies E rather than silently dropping them.

## 8. Fixed finite controls

Predeclared exact controls, no tuning. For n_A≤2, B one bit: ALL exact hard2CNF domains on local variables, ALL subsets of original crossing clauses between local and outside bits, ALL GF2² local label assignments; for each compute min-exception reference using the actual desired-pin incompatibility graph and compare to exhaustive minimum among local hard words. Then for every ordinary local ≤2 pin pattern and every outside bit and syndrome, compare direct actual local feasible MINIMUM popcount(y) (a genuinely monotone objective in the selected rebase) to the bank's minimum with satisfied actual demands. Also verify the stronger actual dominance witness for every compatible original local word: same syndrome and E values, subset selection, weaker demand set.

For n_A=3, B two bits, all165 exact hard2CNF local domains, fixed eight crossing patterns and fixed eight GF2² label arrays (specified in replay), repeat all local ≤2 pin patterns and all exterior words/syndromes. These include inconsistent fixed pins, implication SCC overlaps, mixed exterior signs, and locally impossible desired literals.

Results:
* 5,208 exact reference minimum comparisons, using actual desired-literal incompatibility vertex-cover value; no mismatch.
* 72,192 local label/cross cases; 754,176 pin-conditioned banks.
* 7,638,528 exact exterior/syndrome monotone-cost response comparisons and 450,512 actual dominance-witness comparisons, zero discrepancies.
* Identity-neighbor compression for m=1,...,12: all 8,190 exterior word checks agree with direct subset feasibility; exact counts 2^m profiles total, rank0 bank1, rank1 bank per parity1 and m versus exact 2^(m−1) each.

Frozen exact replay/result:
`b4-dominating-exterior-profile-rebase-control-20261228-replay.js`
`b4-dominating-exterior-profile-rebase-control-20261228-result.json`

## 9. Scope

The interface compression is genuine pointwise existential/monotone-cost dominance, not equality of every exact profile. It uses a verified actual zero rebase, exceptional-variable assignments, and removal of actual minimal implication SCCs under a GF2 syndrome. Reference optimization reduces exactly to a vertex-cover problem on actual desired-pin incompatibilities, with only a measured bounded-budget acquisition guarantee. No generic small e or r_A is asserted. No profile compression is claimed for arbitrary bidirectional/nonmonotone regions without these exceptions/conditions. Exterior computation remains a separate conditional backend, and fiber recognition remains distinct from feasibility and arbitrary objective optimization. All results are confined to this finite abstract model.
