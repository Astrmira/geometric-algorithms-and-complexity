# Common-position tag theorem: full heterogeneous coefficient profile beyond inner isolates

This is an extension of the skew exterior set-pair mechanism of g2-height-two-inner-skew-set-pairs. Same anchored one-sided GP model and actual two-phase rank words W1,W2. Middle poset height at most two, nonisolated sources S, sinks T, isolated I, with no compatibility assumptions on their coordinatewise placement beyond the stated tag condition.

**Theorem.** Choose a positive integer position k in phase 1 at which every S word W1 has bit V, and a positive integer position l in phase 2 at which every T word W2 has bit H. (The first positions k=l=1 always satisfy the core requirements.) For each isolated label choose one of the following options:
* tag V if W1 has bit V at position k;
* tag H if W2 has bit H at position l;
* leave untagged if it is coordinatewise inner to every tagged label (or, more generally, its actual directed bit conflicts with tagged labels persist in the stripped words below).

If these choices cover all isolated labels, then every heterogeneous anchored A/B budget table has the full, undelayed coefficient inequality (1) of the skew-set-pair theorem and a literal prefix code respecting exact separate budgets. In particular this holds for every height-two stock in which each isolated label has W1 starting V or W2 starting H, regardless of outer/inner geometry. No extra budget unit or connector inequality is needed.

## Proof

Every source is tagged V, every sink H; above options apply to isolates. From each V-tagged label's W1 word delete the bit at the common position k and reindex its later bits; from each H-tagged label's W2 word delete the bit at common position l and reindex. No other changes. Give each V-tagged calB_i set the new independent common tag symbol z; each H-tagged calA_i receives z; untagged labels receive none. As before calA_i consists of H positions and calB_i V positions in the two stripped streams (plus assigned z). Their internal disjointness and exact alpha_i,beta_i totals are preserved.

For i<j an M pair has i source, j sink, so z covers it. For a compatible pair use its actual oriented incomparable prefix vertices X_i<X_j,Y_i>Y_j in separating phase 1 (L) or phase 2 (R). If i V-tagged and j H-tagged, z covers it regardless of deletion. If i H-tagged and j V-tagged, the only deletion possible in phase 1 lowers Y_j (later) by one, strengthening comparison, and the only deletion possible in phase 2 lowers X_i (earlier), likewise strengthening. Deletions outside the particular event prefixes have no effect.

If both labels V-tagged, phase 2 is unchanged. In phase 1 both delete at the *same* position k. If it belongs to both or neither event prefixes, strict comparison persists. If it belongs only to later j's prefix, Y_j decreases and comparison strengthens. In the remaining case its position belongs to earlier i's prefix but not later j's. Their original prefix lengths then satisfy L_i>L_j. Since L_t=X_t+Y_t and X_i<X_j, we have
  Y_i−Y_j = (L_i−L_j)+(X_j−X_i) >=2.
Hence decreasing Y_i by one still leaves strict. The new event prefixes are genuine prefixes of the stripped words at their appropriately shortened lengths. This handles all cases even with different prefix depths.

For two H-tagged labels the mirror argument applies in phase 2: the possibly harmful deletion of only later j's H requires L_j>L_i, so
  X_j−X_i = (L_j−L_i)+(Y_i−Y_j) >=2.
Decreasing X_j by one leaves strict. Phase 1 is untouched.

For an untagged isolated p and a tagged label q of which p is coordinatewise inner, the edge is L if p before q, R if q before p. In L separation (phase 1), only a possible later V-tag deletion lowers Y_q, strengthening comparison. In R (phase 2), only a possible earlier H-tag deletion lowers X_q, strengthening. Two untagged isolates are unchanged. The alternate more general certificate directly checks the desired directed bit conflicts for these pairs if inner geometry is absent.

As in the previous theorem, unequal-length incomparable count prefixes imply a shared bit position V_i,H_j. Thus all ordered set pairs satisfy calB_i∩calA_j nonempty for i<j. The classical exterior set-pair dimension proof and the same heterogeneous dummy-bank padding give every exact coefficient. Pascal free-slot construction produces the literal prefix code.

## Scope

The common positions may be beyond the first heads, which is useful because a deletion included in only one event prefix is harmless by the two-unit length-gap argument. We do not claim that every height-two stock admits such common positions or untagged placement. In particular an isolated label with neither standard tag available and outer to the core can obstruct this restricted assignment.

The result is about a finite set-pair certificate using actual scan words, not about a new physical edge-coloring or all unrestricted G2 instances.

## Native exact replay
`python3 verify.py` exited 0: 672 genuine height-two stocks containing isolates, 278 certified under explicit geometric tag condition (16 with outer isolates), 950 genuine tag assignments, 10,206 ordered set intersections and 12,422 exact composition comparisons. This random bank used only first-position certificates; it does not independently exercise common later indices (whose event-prefix length-gap proof is analytic). The stronger direct retained-bit certificate was not counted unless the stated geometric condition held. See results.json.
