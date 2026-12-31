# A1 — Exact lazy ranked-ID and scored-readiness maintenance from sparse metric bounds

## Purpose and model

Combine A1-sparse-incremental-interval-metric-closure (sparse upper graph, sparse special lower edges, complete default positive separation a0) and A1-interval-stock-metric-ranked-certificates. At every stage we possess exact coordinate envelopes for every metric completion consistent with current metadata and observed genuine distances. Their form is
 U_i stored directly,
 L_i=max(L_i^s, a0−min_{j≠i} U_j, 0),
where L_i^s is the sparse lower envelope. Sparse interval closure updates exactly the affected U and L^s vertices; the common baseline term may change for many vertices at once. This packet gives **exact online readiness certification of ordered top-k output without scanning all eligible rows after each probe**. It does not select an optimal probe policy, establish actual sublinear worst-case search, or assert necessity beyond the metadata-only possible-metrics model.

Every stock distance is to a distinct point (positive lower bounds); all rank IDs are unique and have a fixed total order. Rank keys are increasing (distance, ID). The initial eligible set F is given; its construction, e.g. scalar filter index, is a separate cost. Query metadata remains applicable to every stock point, including ineligible labels and earlier emitted winners.

## 1. A global floor with one exception

Choose one least U label a from all stock labels, breaking equal values by ID for definiteness. Let m_1=U_a and m_2=min_{j≠a}U_j (the second entry counting distinct labels, not distinct distance values). Set b_0=max(0,a0−m_1), b_1=max(0,a0−m_2). Then exactly
 L_i=max(L_i^s,b_0) for i≠a,
 L_a=max(L_a^s,b_1).
Ties are allowed: if m_1=m_2 both floors coincide. A stock-level ordered tree on (U_i,id_i) gives these two minimum entries in O(log n) time, or a tournament gives them directly. It is independent of eligibility. The n=1 case has no baseline term and is trivial.

For currently eligible and not-yet-emitted labels maintain two balanced ordered search trees:
 - T_U keyed by (U_i,id_i);
 - T_L keyed by (L_i^s,id_i), with each subtree augmented by its three smallest IDs.
As these IDs are distinct and the number stored is constant, merging augmented summaries under a rotation costs constant time. Use an AVL tree or any ordinary deterministic balanced comparison tree.

## 2. Obtain the least true lower key, excluding a candidate

To check a candidate w, we need the smallest (L_i,id_i) among every other remaining eligible label. The baseline formula allows this without updating lower keys throughout the stock when a global minimum changes.

First remove the exceptional a and w conceptually (if they coincide, only one exclusion). Query the prefix of T_L with L_i^s≤b_0. Its augmented summary provides the three smallest IDs within that prefix by the usual balanced-tree prefix traversal in O(log n) comparisons. If any remains after the at most two exclusions, its smallest ID is precisely the smallest true lower key among all nonexception labels, with distance component b_0: every prefix key is at the common floor, and all later rows have strictly greater distance component. At most two exclusions cannot hide a surviving prefix label beyond the three stored minima. If no such prefix label survives, take the ordinary least key of T_L excluding the same up-to-two labels. At most two skipped successor steps suffice; that label's L_i^s is then above b_0, so its stored key equals its actual lower key. An empty remaining set yields no candidate.

Second, if exceptional a is still eligible and not w, compare its actual key (max(L_a^s,b_1),id_a) to the preceding nonexception minimum. Take the lesser. This is the exact requested least lower key. All comparisons include deterministic ID tie-breaking.

The floor b_0 or chosen exceptional label may change at any probe; this procedure substitutes the new scalar values and exceptional label without updating all eligible L keys. Only actual changes to L_i^s cause T_L updates.

## 3. Forced rank-prefix theorem and online maintenance

By the exact pair theorem, for distinct eligible i,j, i precedes j in every compatible metric/query completion if and only if (U_i,id_i)<(L_j,id_j). Consequently if any label is forced to be first, its upper key must be strictly below every other lower key, hence below every other upper key. It is therefore necessarily w, the minimum of T_U. Conversely w is forced first if and only if its upper key is smaller than the least actual lower key among the rest (or there is no other eligible label). This is exactly the query in Section 2.

Thus at any state, take the minimum upper row and perform that check. If it succeeds, append the label to the certified prefix and delete it from the two remaining-eligibility trees **only**. Its stock distance metadata and stock-level U tree remain active for future probes and global-baseline bounds. Repeat until k labels have been certified or the comparison fails. If it fails, no next label is forced across all feasible completions, by the necessity just proved. Additional legitimate reads shrink the feasible set, so previously certified rank labels and order cannot be invalidated.

After the entire sorted prefix of k labels is forced, an **ID-only** exact top-k output is ready. In contrast, a **scored** output additionally needs every one of its k score intervals to be a singleton; a forced ID alone does not specify the true distance. This condition is necessary by endpoint attainment, as any nonsingleton winner can have a different returned score in some completion holding the read results fixed. It is sufficient because the IDs and order are already forced.

## 4. Lazy readiness of pending scored winners

When a label is appended to the forced prefix, regard it as a pending winner if scored output is requested. One may check all k scores once at final materialization (O(k)), but repeated readiness checks after every observation need not scan them.

Maintain a third ordered tree T_P of (U_i,id_i) for pending winners with L_i^s<U_i, i.e. not singleton from sparse lower information alone. The strict inequality is equivalent to being a candidate for needing the baseline floor to fix the score; L_i^s≤U_i always by feasibility. For a nonexception pending winner in T_P, its full interval is a singleton exactly when U_i=b_0, because L_i=max(L_i^s,b_0)≤U_i and L_i^s<U_i. Feasibility also ensures every such U_i≥b_0. Therefore ALL nonexception pending scores are singleton exactly when the maximum U among T_P excluding a is equal to b_0 (or that remaining set is empty). Read this maximum by at most one skipped predecessor if the exceptional label is last. Separately, if a is pending, check its actual condition U_a=max(L_a^s,b_1) directly. Pending winners outside T_P already have L_i^s=U_i and are automatically fixed. This gives the exact scored-readiness flag in O(log n) per check, even when the global floor changes.

Update T_P membership/key only when a pending winner's U or L_i^s changes, or a new forced winner is appended; no global floor update to every pending key is necessary. At final scored materialization read each known exact endpoint in O(k) and give the predetermined ordered IDs. This uses real exact distances in the metadata model, not a floating approximate score contract.

## 5. Complexity

Include one ordinary balanced-tree pointer per stock label for global U minima, O(|F|) keys for the two eligibility trees, and O(k) pending keys. Initial construction may take O(n log(2+n)) time (or build from sorted arrays). After a probe, the interval closure algorithm reports genuinely changed U and L_i^s labels. Updating the relevant trees costs O(log(2+n)) per changed label; if both change at one pending winner, remove its old pending membership and insert new membership only according to the current pair of endpoint values. A noneligible nonpending vertex needs only the stock-level U update if U changed. Global minima and base-floor changes create no extra bulk updates. Removing each newly forced ID uses O(log n) time and space remains linear in stock size plus sparse metadata. Testing readiness after each probe takes O(log n), and emitting k certified IDs costs O(k log n) overall, plus any final score materialization.

These bounds are additional metadata costs on top of the affected-vertex graph propagation in the existing sparse closure. If many vertices change, linear processing remains possible, and the number of probes can itself be linear. No claim of universal sublinear exact search or a best online probe choice follows. Query predicate evaluation and creation of the eligible F are not hidden inside these costs.

## 6. Replay

The independent native replay implements an actual AVL with subtree-three-minimum-ID augmentation, stock-level upper tree, upper/lower eligible trees and pending-score tree. It derives endpoint updates from independent all-pairs sparse-envelope and complete metadata closure formulas for 146 actual metric banks, including 130 small jointly feasible mixed-distance interval banks whose full score completion sets (6,329 vectors) are exhaustively enumerated. After each exact observation and each candidate emission it checks lazy lower minima against the true explicit eligible minimum, force flags against complete compatible score vectors where enumerated, pending score readiness against exact coordinate intervals (and full completions where available), and maintains/verifies AVL balance and augment summaries. Sixteen larger actual line-stock banks check the same exact endpoint and key logic. The control also verifies 51 update states where only global-baseline effects changed without sparse lower changes.

Counts: 833 reads, 907 lower/upper first-label checks each, 475 forced ranked labels (406 before all stock reads), 366 exhaustive forced-prefix comparisons, 1,125 exact scored-readiness checks, 172 states with complete ready scored output before all stock reads, and 6,503 AVL insert/delete updates. This is a demonstration of exact query-state and ranking certificates, not a speed benchmark.

No product code was changed, and the method's necessity concerns all metric completions allowed by sparse interval metadata. Actual fixed-coordinate geometry may give stronger stopping certificates. A floating cosine or other nonmetric score kernel needs its own proven conservative metric adapter and rounding conventions before any application; no silent equivalence is assumed.
