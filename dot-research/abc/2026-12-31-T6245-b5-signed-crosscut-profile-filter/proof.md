# Pairwise crossing of same-sign forced chords yields an inclusion-constrained implication between profiles

## New necessary condition

Use the actual B5 common-rim physical matched-pole model, individually feasible old roots and no original-old direct comparisons. Fix two feasible hidden literal signs s,t with opposite mates bar(s),bar(t), and assume each of these four signs is forced by some old word (productive). Write their old force sets F_s,F_bar(s),F_t,F_bar(t). The two signs may belong to distinct or the same logical SCC pair.

Suppose u,v are distinct old roots in F_s, and x,y are distinct old roots in F_t, and these four endpoints alternate around the prescribed circle. In EVERY actual realization at least one of the following holds:

(I) At least one of {u,v} also belongs to F_t, AND at least one of {x,y} also belongs to F_s.
(II) There are actual implications bar(s)⇒t and bar(t)⇒s. In particular the following two old force-set inclusions are necessary in this alternative:
     F_bar(s) subset F_t,   F_bar(t) subset F_s.

Thus two proposed productive force profiles cannot coexist if there are alternating same-sign chords in the two profiles with failure of (I) and failure of either inclusion in (II). Test this for all four choices of a sign from each profile. The statement is on actual logical force sets, not the placement of an artificial macro vertex. It is a pairwise compatibility restriction complementary to the prior T3250 individual sign-cut condition and prior two-coordinate nonshattering. The full implication alternative (II) holds even if only its necessary inclusion consequence is used in an abstract profile-cover lower.

## Proof

Each old word forcing s has some direct old literal contact implying s, by the unit-pair consistency lemma with extra unit bar(s) (both signs feasible). Choose physical simple forcing prefixes from u,v to s, ending at the entry pole s before its own matching traversal. Their union is connected and contains a simple physical crosscut between u,v, with no other old root in its interior. Every visited matching coordinate has a sign supplied by one of the constituent prefix paths, forced by that path's old root and implying s via its remainder. Similarly choose forcing prefixes from x,y to t and a simple crosscut between them. Their chosen chord endpoints alternate, so the two actual crosscuts physically intersect in the disk Jordan sense. This gives a common matched coordinate, since crossing at an open physical wire cannot occur without a shared edge, and endpoints distinct/no old internal transit. At the shared coordinate one contributing prefix from u or v has sign h implying s, and a contributing prefix from x or y has sign k implying t. The signs belong to the same real matching pair.

If h=k, the old root of the first contributing prefix forces t by the second prefix remainder, and the old root of the second contributing prefix forces s by the first remainder. Thus (I). No global hypothesis of pairwise compatibility within either same-sign bank was used.

Otherwise k=bar(h). We have actual logical implications h⇒s and bar(h)⇒t. Complement and reverse the first implication to obtain bar(s)⇒bar(h)⇒t; complement and reverse the other to obtain bar(t)⇒h⇒s. This proves (II) and the two asserted inclusions by applying the implications to each forcing old root. This also covers s,t from the same coordinate or same SCC, and the choice of paths is arbitrary; existence of one actual shared matching coordinate suffices.

The criterion is inherently disjunctive. It is not valid to demand (II) when both endpoint-membership conditions in (I) already hold. Conversely, for abstract relaxation a pair satisfying the two inclusions need NOT necessarily have such an actual implication or a physical embedding; the inclusions are necessary only. No sufficiency of this compatibility condition is claimed.

## Strict at the level of proposed profiles (not a graph infeasibility claim)

On six circular roots 0,1,2,3,4,5 take demanded edges
  02,03,04,05,12,13,14,15,24,34
(mask 5630 in the usual lexicographic edge indexing). Consider two proposed profiles
  P=( {0,1}, {3,4,5} ),
  Q=( {2,3}, {0,1,4} ).
Each is a complete signed biclique, satisfies the prior individual's disjunctive sign-cut condition for all demanded chords, and the two coordinates are not shattered jointly (not all four intersections of their two banks are nonempty). Each can witness an alternating demanded pair: in P use demands 03 and 14; in Q use 02 and 13. Nevertheless they cannot coexist in an actual inventory. Take the signs with forced sets F_s={3,4,5}, F_t={0,1,4}; the same-sign chords 35 and 04 alternate. Neither endpoint of 35 lies in F_t, so (I) fails. The inclusion F_bar(s)={0,1} subset F_t holds but F_bar(t)={2,3} subset F_s fails (root2 is missing), so (II) is impossible. Thus the pair is genuinely excluded by the new rule even though both individually meet the older necessary conditions and do not violate two-coordinate nonshattering.

A smaller five-root example has demand mask63 (edges 01,02,03,04,12,13) and profiles ({0},{2,3,4}), ({1},{0,3}), incompatible through chords 24 and 03 on their larger banks: neither endpoint of 24 belongs to the other larger bank, and required inclusion {1} subset {2,3,4} fails. This example has singleton-bank profiles; the six-root example above demonstrates strictness even when both profiles serve crossing obligations.

These are not claims that the graph H itself is infeasible: an actual inventory may choose OTHER profiles for its crossing demands. The result is a strict pair-profile compatibility filter, not so far a separating graph-level obstruction.

## Exact and exploratory controls; current limit

The first standalone deterministic replay enumerates all small n=5,6 masks and a deterministic collection of n=7 masks, filters the previously used fourpoint/pentagon/alternating-multipartite local conditions, enumerates every signed biclique satisfying the full prior individual sign-cut test, and verifies whether two profiles that do not shatter fail this pair-rule. These are abstract necessary-condition banks (not physical network constructions). Across 7,763 passing small stocks it finds 9,476 incompatible pairs meeting the prior separate tests. Restricting both profiles to actively witness at least one crossing pair still yields 150 incompatible pairs; the first six-root example is exactly the one displayed above. Both finite scans completed and their exact records are included.

Separately we searched for a graph-level strict obstruction by exact finite profile-cover feasibility with pairwise nonshattering plus the NEW compatibility rule, covering all demand edges and all crossing-pair obligations. Sampled n8..12 passing stocks: respectively 1,387,1,465,1,604,1,733,1,894 feasible profile covers with NO caps and no graph-level negative, out of respective 3,664,3,851,4,047,4,196,4,379 distinct tried masks. A subsequently attempted n13 round was stopped; no exclusion or positive count for that incomplete round is claimed. A second independent sampled scan adding all-k common-crossing independent-source obligations from the new all-k theorem included n8..12 respectively 687,692,809,854,870 passing graphs; every one has a compatible profile cover under the tested constraints, with no caps or new graph-level infeasibility. Additional weighted price tests with/without the new pairwise constraint found no strict improvement on 287,157,85,66 completed sample stocks at n6,7,8,9 respectively (one n9 cap). These are honest limitations. In particular we do not claim the new profile-cover problem is sufficient for physical realizability, or an improved global price lower demonstrated on these samples.

The theorem itself is analytic and independent of all searches. It refines the geometry of productive profiles in the fixed rim original signed model and provides an extra pairwise filter for relaxation. No arbitrary-demand price or feasibility closure is inferred.
