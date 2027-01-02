# Explicit local vacancy SDR from the weighted incidence-tree repair theorem

This is a constructive strengthening of the previous weighted count theorem, not the original literal two-deletion Hall conjecture.

Keep all hypotheses of that theorem: ordinary no-convex-(p+q) geometry, full column bank, connected actual same-cut incidence graph, globally distinct hole cuts, and an admissible double root with each nonroot parent cut at distance at least three from its other incident cuts. The incidence graph is the proved bipartite tree, and holes may have arbitrary degrees.

Let H be the row holes. Let M_D be the genuine missing middle words differing from double D in exactly two distinct incident row coordinates. (Here M_D denotes only the genuinely absent pairs, rather than all possible mixed types.) These sets are pairwise disjoint across actual doubles by the distinct-cut tree lemma. Then there is an INJECTION assigning every actual double D to either a hole incident to it or one of the true missing middle words in M_D.

## Actual matching induction

Root the same bipartite tree. For each subtree rooted at a nonroot double D, recursively construct one of exactly two states:

* all double vertices in its subtree are matched to distinct resources in their subtrees;
* all are matched except the root D of that subtree, which is left unmatched and has the actual partial cap path of the weighted theorem, with just its parent-hole layer unresolved, all other canonical missing layers repaired, the original occupied layers unchanged and every present edge rank in its original slot interval.

No RESOURCE at the parent hole is used within either subtree state. It belongs to the caller's hole node. Missing words may be used only by their associated central double, so no other subtree can consume them.

At a leaf, if a word in M_D exists, use one to fully match D; otherwise leave D unmatched with the canonical partial path, since all nonparent labels are present.

For a child hole A of a double D, recursively process all its child-double subtrees. If two children are left unmatched, they both have actual partial cap paths with exactly the same parent hole A at the same cut. The parent buffer leaves their original neighboring row labels actual. The exact same-cut two-step exchange must resolve at least one of these two actual gaps, preserving its slot intervals, and thus gives a full q-cap using its already repaired path; its canonical column p-cup is forbidden. Consequently there is AT MOST ONE unmatched child at this hole. If there is one, assign that child to A (which has not been used by any subtree); if there is none, retain A as a free resource.

After processing all D's child holes, its descendants are now all matched to distinct resources. If D has any word in M_D or any free child hole, assign D to one such resource. This uses no parent resource and yields the first state.

If neither is available, every child hole was occupied by a unique unmatched child, whose actual partial path is available as the selected helper. No genuinely missing word in M_D exists. Exactly the local star repair induction of the weighted theorem applies to these selected helpers (same-cut, actual parent buffers, mixed-coordinate spine availability and real endpoint preimage forcing for M_D). It repairs all D's child missing layers, leaving only its parent gap; none of the previously chosen matchings is altered. Leave D unmatched with that partial path, yielding the second state.

At the root the second state would have NO parent gap: it would be a complete q-cap with its full p-cup, forbidden. Hence at the root the first state MUST occur. It matches every double to a distinct allowed resource. This proves the asserted local SDR and thus d≤h+m.

## Distinction from raw word Hall

A genuine missing word in M_D is a geometric mixed-coordinate vacancy, and need not be a literal two-deletion subsequence of either input word of D. The matching here matches *doubles* to canonical row holes or their own genuine mixed vacancies. It is stronger than a numerical count, but does not assert the literal word deletion matching, nor a global SDR under arbitrary incidence. All preimage occupancy used in the partial-path step remains the actual occupancy condition from the weighted theorem.

## Control

Exact combinatorial control on 1,500 generated distinct-cut buffered incidence hypertrees and 7,500 synthetic assignments of unique mixed-vacancy tokens checks the recursion: 3,175 local conflicts (would demand the actual two-child cap repair), 427 unmatched-root states (would demand a complete root cap), and 3,898 complete distinct-resource matchings, including 19,351 assigned incident holes and 7,672 assigned actual-owner tokens in their respective synthetic instances. These synthetic token assignments are NOT claims of physical no-convex realizability; actual contradictions and geometric partial paths are inherited from the independent weighted-tree proofs and verified literal stock controls.
