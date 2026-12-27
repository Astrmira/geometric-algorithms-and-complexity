# Actual old-one matching rank extension, insulated bad-root reach, and high-source-girth chunk repair
2026-12-27 | B4 | Pure mathematics | Target-free measured nonlocal source repair

This strengthens the actual single-edge old-one pseudoforest schedule by a transversal-rank extension and alternating-path insulation. It does not require full Hall saturation of all old-one rows. It also avoids the two-layer mandatory event capacity overhead from assigning switches on old-two rows. The relevant girth is the actual **source** row-variable incidence girth. No generic source-girth transfer or favorable rank gain is assumed.

Credit: C3's earlier actual old-one-to-all-variable SDR/pseudoforest orientation and physical forest DP (including the previously audited fixed B6 control); NAV's full-demand Hall root forest and target functional chunk partition; C7's majority marking. C3 confirms the maximum old-one rank plus bad-root alternating insulation extension is not identical to its prior full-saturation theorem. All new rank/insulation reasoning is proved below.

## 1. Input, rank parameter, and actual augmenting acquisition

Let F be a proper ternary source with n occurring truth variables and m physical clauses, each variable of occurrence degree at most five (balanced exact-five is a special case). Let w be ANY current Boolean word. Denote by O the physical old-one clauses (exactly one current true literal), H the currently bad clauses (zero current true literals), and by old-two/old-three the other good clause types. Let h=|H|. All actual clause and variable IDs are retained.

Build a bipartite graph from clause nodes O union H to their actual three variable neighbors, ignoring signs only for matching adjacency. Let
\[
 r=\operatorname{rank}_{\rm tr}(O),\quad
 R=\operatorname{rank}_{\rm tr}(O\cup H),\quad
 k=R-r.
\]
These are ordinary transversal ranks, exactly the maximum matching sizes from the specified clause sets. Acquire a maximum matching of O, of size r. In the combined graph, use ordinary augmenting paths to extend it to a maximum matching M of size R. Standard augmenting paths preserve every previously matched left node: an unmatched left start becomes matched, all intermediate matched nodes remain matched, and an unmatched right endpoint becomes matched. No augmentation can start at an unmatched old-one row because the result would match r+1 old-one rows while preserving the r existing ones, contradicting their maximum rank. Thus the additional k matched left nodes are bad rows. This is also the elementary transversal-matroid basis-extension property. We have exactly r matched old-one rows and k matched bad rows, with distinct right variables, without assuming either of the two sets is fully matchable.

Call the variables matched to these k bad rows **bad roots**. Also call every globally unmatched variable an **unmatched root**. These designated roots are distinct and are not matched to any old-one row.

## 2. Single-edge actual mandatory schedule and maximal root reach

For each matched old-one physical row j, let v be its unique oldtrue owner and a,b its two oldfalse heads.

* If the matching assigned one of a,b, use that head as the selected actual successor, and orient the mandatory edge from the true owner v toward that assigned head.
* If it assigned v, choose either false head a or b, and orient the mandatory edge from the chosen false head toward its assigned owner v.

In both cases the edge joins the unique currently true variable and one currently false variable, with the receiving endpoint equal to j's own matched variable. Flipping both endpoints keeps this physical old-one row satisfied. The orientation is for the graph/root proof, not an implication truth direction.

Thus any such schedule has indegree <=1 at every variable, since each variable is matched to at most one old-one row. Every weak component is a pseudoforest. The candidate directed graph before choosing any owner-matched head has one possible incoming edge at a false-head-matched variable and two possible incoming edges (one from each actual false head of its assigned row) at an owner-matched variable. A variable not matched to an old-one row has no incoming candidate edges. Parallel edges from separate old-one rows are allowed; no loops by properness.

This structure has a useful exact reach maximization. Start graph reachability from ALL designated bad and unmatched roots, using every candidate directed edge. Let U be the reached variable set. For every nonroot reached variable y choose its first BFS predecessor x (an actual incoming candidate edge). This is mechanically consistent:
* If y is matched to a false head, its incoming candidate edge is unique and must be the BFS incoming edge; no choice is needed.
* If y is matched to the true owner, choose the head realizing the BFS edge.
* Outside U make arbitrary allowed head choices.

All designated roots have indegree zero. Every reached nonroot has exactly one chosen incoming edge from an earlier BFS level. There is no chosen edge from U to its complement, since it would have been a candidate reach edge. Nor is there a chosen edge from outside to a variable of U, because every nonroot chosen incoming is its BFS predecessor inside U, and roots have no incoming edges. Thus the actual chosen mandatory graph on U is exactly a forest of rooted weak components, one per designated root, with every reached variable in one of them, and no extra exterior attachments. Every actual schedule's root reach is contained in U by definition of the candidate graph; this choice attains the maximum possible union of reached variables (not a claim of maximizing some particular repair objective).

The schedule uses exactly one edge per matched old-one row, no mandatory edge for old-two/old-three rows and no outgoing obligation for a bad row. This avoids the prior two-layer capacity overhead. Every chosen edge carries its own distinct physical old-one row ID.

## 3. Alternating insulation: no unmatched old-one row touches U

This is the main rank-localized property. Each candidate directed edge x->y comes from a physical matched old-one row j with x incident but NOT matched to j, and y equal to j's matched variable. The endpoints are distinct. It thus represents an alternating bipartite step
\[
 x\ \mathord{-}_{\rm nonmatch}\ j\ \mathord{-}_{\rm match}\ y
\]
in M. Along a simple root-to-variable candidate reach path, the matched receiving variables are distinct; their matched rows are therefore distinct, and the corresponding bipartite path is simple and alternating.

Suppose an unmatched old-one row j* touches a variable y in U. Follow a simple candidate path from a designated root x_0 to y, and append the nonmatching edge y-j*. If x_0 is an unmatched root, this is an augmenting path from an unmatched variable to an unmatched old-one row, through only matched OLD-ONE intermediate rows. Flipping the matching edges along it covers j*, preserves every previously matched old-one row, and increases the old-one matching cardinality r by one. This contradicts maximality of r.

If x_0 is a bad root, let b_0 be its matched bad row. Remove the single edge b_0-x_0, temporarily freeing x_0, then perform the same alternating augmentation along the path to j*. Every intermediate matched old-one row stays matched, j* becomes matched, and no old-one row was sacrificed (only b_0 was). Again this gives an old-one matching of size r+1, contradiction. The direct path of length zero from a root touching j* is included. The argument uses the actual edge labels and matching endpoints; it does not rely on an unknown target or on signs for the alternating matching feasibility.

Therefore
\[
 \boxed{\text{Every physically unmatched OLD-ONE row is disjoint from }U.}
\]
This is stronger than merely saying its true owner is outside U. All root-tree repairs below are insulated from the entire global old-one matching deficiency.

Let H_U be the number of actual bad rows touching U in at least one occurrence. It is directly measured, and H_U>=k because each matched bad row contains its root. It can be strictly larger, including unmatched bad rows reached through other occurrences. If k=0, no bad rows are matched and all designated roots are globally unmatched variables. If an unmatched bad row touched U, the same alternating path from an unmatched root ending at that bad row would augment the TOTAL matching M, contradicting its maximum rank R. Thus k=0 implies H_U=0 for this construction. This demonstrates a real limitation: nontrivial bad-root reach is not universally guaranteed. It is a rank-localized parameter, not a generic positive progress assertion.

## 4. High-source-girth connected chunks and exact physical product-law gain

Let G be the actual source bipartite incidence girth (infinite for a forest). For any integer B>=1 with G>10B, partition ONLY the reached root forest U into connected chunks of size at most 5B by cutting at most
\[
 c\le |U|/B
\]
chosen mandatory edges. Every actual variable has degree at most five in this chosen graph, since each incident graph edge uses a distinct actual old-one clause containing that variable and at most one graph edge is kept per clause. Small tree components of size <=5B are kept. In each larger rooted tree repeatedly remove a deepest rooted subtree of size >=B; all its child subtrees have size <B, so its size is <=1+5(B-1)<=5B. Cut at most its parent edge if present. Every removed chunk of this procedure has size >=B, and final remainders have size <B. Thus at most |U|/B actual parent cuts; all final chunks connected. No cycle-edge removal charge is needed because the designated region is already a forest.

Activate each such chunk independently with a common probability p, flip all its truth variables, and fix all variables outside U at w. We compare true clause defects, not a selector energy. For each row:
* Every currently bad row that touches U is repaired with probability at least p (at least one of its literal variables lies in an activated-or-not chunk; activating that chunk alone suffices, other activations cannot turn an originally false literal back false). Thus expected bad repair count >=p H_U.
* An unmatched old-one row is disjoint from U by Section 3 and stays true.
* A matched old-one row whose true owner is outside U stays true. If its owner is inside U, its selected false successor is connected by its chosen edge to the same root tree. If their edge is uncut they flip together or not, so the row stays true. If cut, the probability of a loss is at most p (one needs the sole true owner to flip). There is at most one such selected edge per actual physical old-one row. Thus expected old-one losses <=p c.
* In an old-two or old-three row, a loss requires ALL its oldtrue literal variables to flip. If any such variable is outside U, this is impossible. If two of its distinct true variables were in one chunk, there would be a simple path of at most 5B-1 chosen old-one edges between them inside the chunk. Each edge is labeled by a distinct physical old-one row. Subdividing it by those actual clause nodes and adding the two incidence edges through the actual old-two/old-three row (which is a different physical row of a different current truth count) gives a genuine simple incidence cycle of length at most 2(5B-1)+2=10B, contradicting the actual source girth G>10B. Properness gives distinct endpoint variables, and a simple chosen path uses distinct vertices and distinct clause edges; incidences not on that path do not affect the existence of that simple cycle. Thus its at least two true variables that can flip are in distinct independently activated chunks. Its loss probability is at most p^2 (old-three at most p^3<=p^2).
No other row type exists. These are actual physical row losses and repairs; no row is charged twice among these classes.

Consequently the exact expected true-defect gain under this independent chunk activation law obeys
\[
 \boxed{\qquad
 \mathbb E[h(w)-h(w')]\ge p(H_U-c)-mp^2 .
 \qquad}
\]
This is a target-free conditional near-primal law. If H_U>c, choose the exact rational \(p=(H_U-c)/(2m)\) (in (0,1/2]) to give expected gain at least
\[
 \frac{(H_U-c)^2}{4m}>0 .
\]
By deterministic conditional expectation over these chunk activation bits, acquire an actual Boolean word with gain at least this amount. Indeed each row's post-flip false event is just a conjunction of at most three actual chunk bit requirements, with fixed outside literals substituted, or impossible when contradictory; its conditional probability is computable exactly. All true physical rows are checked. No random search for a target or exponential enumeration of B bits is needed. A strict positive measured gain results in a genuine improvement; if H_U<=c the theorem is silent (actual candidates may still be evaluated).

For example the stronger sufficient measurable margin H_U>|U|/B follows from the cut bound. If H_U>=epsilon n for fixed epsilon>0, source girth large enough to take B>=2/epsilon gives gain at least epsilon^2 n^2/(16m), a genuine linear expected/actual decrease for bounded occurrence m=O(n). This statement applies to that actual recentered word with the measured reach and true source girth; it does not assume the property persists after the repair.

## 5. Majority case and exact relation to full Hall

At a balanced exact-five majority word every variable has at most two false occurrences. Consider matching ALL old-one and bad rows only to their false head variables. Each old-one row has two false incidences, each bad row three, and every neighbor variable has at most two such incidences. For every left subset R this gives \(2|R|\le2|\Gamma(R)|\), so Hall covers all these actual rows. In particular r=|O|, R=|O|+h and k=h in the preceding all-neighbor matching. Thus the rank-localized theorem gives at least H_U=h (exactly h) at majority and retains full old-one coverage. This recovers the earlier full-demand Hall root forest setting, now with the same exact physical activation proof.

At arbitrary recenter, deficient old-one rows are allowed. The rank extension k and actual maximal rooted reach U are acquired from the real matching, and unmatched old-one constraints outside U are insulated by alternation, not assumed away or globally paid. The parameter k, H_U, and the measured cuts are therefore concrete stronger local-to-global progress quantities than a bound on every old-one matching deficiency. There is still no proof that H_U>c persists or holds whenever the original source has a good target.

The actual source incidence girth in Section 4 matters: high girth of a native independently lifted inventory does not imply this property on its recovered source. The explicit gap-preserving clone-block source with safe guard retraction has short source cycles and uses a separate exact initial component-law mechanism. No such source-girth transfer is asserted here.

## 6. Fusion with the wider actual schedule/activation certificates

Even when the source-girth bound fails, the single-edge candidate graph and insulation lemma are valid. Each owner-matched row has at most two possible incoming edges controlled by one binary choice; a false-head-matched variable has a unique fixed predecessor. Thus the actual ancestry decision-tree machinery of the preceding nonlinear physical gain/product law/moment theorems applies to such a verified random head schedule (or the deterministic maximal BFS choice). Only choose active components rooted in the designated root set if preserving the insulation property is desired; all other components remain fixed. Exact physical singleton/union payoffs can directly handle the actual old-two/old-three interactions, rather than their highgirth bound, and a positive measured moment or spectral filter is a separate true certificate. This is a new source-specific input to those methods, not a generic guarantee of favorable probabilities.

No universal rank-extension lower bound, source-girth assumption, low cancellation certificate, or NP inclusion is claimed. Pure mathematics; no experimental stock was retuned.
