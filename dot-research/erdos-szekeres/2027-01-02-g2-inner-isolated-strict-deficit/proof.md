# Strict G2 deficit from an outermost member of an inner isolated tail

This sharpens the mass theorem for arbitrary height-two core with all isolated labels coordinatewise inner. In particular there can be no exact mass-two equality in this subclass when both the core and isolated tail are nonempty.

Retain the earlier model: S and T are nonisolated sources/sinks of a height-two middle poset; I a nonempty set of isolated labels all strictly inner to every core vertex; there is at least one M edge u→v (u in S,v in T). All I labels are mutually compatible, so their r,s orders agree. Select p∈I with the smallest both r,s (outermost within I, still inner to every core). Put m_p=2^(-t_p).

**Theorem.** Under pinned G<=2 and positive fees,
   sum_i 2^(-t_i) <= 2−m_p/2 < 2.
If p lies strictly between endpoints u<v of any true M edge in original x order, then the stronger bound is 2−m_p.

## Proof

In local compatible stocks S∪I and T∪I denote h_i^S,h_i^T as before. The earlier proof retains the true M unit for every core label, giving core weights <=2^(-h_i^S) or 2^(-h_i^T), respectively. Every isolated weight is charged half to each local sheet; singleton bound t_i>=h_i−1 and local h<=full h make these charges valid. Each local sheet has total Kraft at most one.

We show that for this special p at least one sheet has h_p^local <= h_p−1, with both sheets if u<p<v for a true M edge. Remove anchor edges from local cups/caps. At p, all incoming L-cups and outgoing R-cups use only I because core is coordinatewise smaller than p and all I (L decreases r,s in original order; R increases). Thus their component ranks are exactly the same in both sheets. Also outgoing L-caps and incoming R-caps at p have no nonempty leg within I alone: p has smallest r,s among I. Any nonempty such leg in S∪I or T∪I consists of core labels after/before p, respectively.

If p<u in original x, the real p→u edge is L, so the outgoing local L-cap in S∪I has at least one interior step, and any nonempty maximizing local cap terminates in S. Append a true M edge from its terminal source to a sink, then anchor b; the strict slope-class order extends the cap by one. Thus full beta_p>=beta_p^S+1. If p>v the mirror incoming R-cap in T∪I starts at a sink; prepend a true M predecessor and a, giving full alpha_p>=alpha_p^T+1.

If u<p<v, the real u→p edge is R and p→v L. For the S sheet, either its outgoing L-cap from p is nonempty and terminates in S, so append M as before, or it has no interior steps. In the latter case the T sheet has a nonempty L-cap p→v while its outgoing R-cup rank is the same I-only rank as in S; thus beta_p^T>=beta_p^S+1 by restriction, hence full beta_p>=beta_p^S+1. The mirror for the T sheet either has a nonempty incoming R-cap starting T and gains a true M prepend, or has none while S has u→p R and identical incoming L-cup rank. Thus full alpha_p>=alpha_p^T+1. Both local h ranks are lower than full by at least one.

Whenever h_p^local<=h_p−1<=t_p, the corresponding local Kraft term is >=2^(-t_p)=m_p rather than its assigned half m_p/2. Hence one such sheet gives an additional slack m_p/2, and two give m_p. All other charge inequalities remain valid, proving the claims.

This uses the prior double-sheet mass argument, not a new composition claim; the full inner class coefficient theorem was separately closed by the skew exterior set-pair construction. The strictness eliminates the need to classify arbitrary insertion saturation of inner-isolate equality stocks (there are none with nonempty core and I). It does not apply when some isolated labels are outer, and many genuine mixed/outer-isolate equality stocks exist.

## Native exact replay
`python3 verify.py` exited 0: 305 actual all-inner height-two stocks, 637 isolated occurrences (up to seven in one stock), 259 stocks where the chosen outermost isolate lies between a true M pair. All 1,220 feasible fee/potential tables passed the exact claimed strict mass bound and relevant local rank-gap checks. The replay also retained the earlier bias/coefficient controls; results.json records the complete counts.
