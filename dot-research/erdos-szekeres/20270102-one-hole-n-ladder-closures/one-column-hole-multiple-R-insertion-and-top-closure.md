# A missing one-column N ideal: multiple actual R insertions, and the top-hole delta=3 closure

This is a physical ladder argument, separate from the full-ladder one-positive-hole detours. It handles the top one-column H=(B,0) completely in the high-W delta=3 subfamily, and gives a new obstruction for general missing one-column types.

Use B=b-1, actual low nonrow N with its sole absent ordinary outgoing type H=(a,0), and original R of cardinality c=b+1. Thus T_a is absent while all positive-second-column outgoing types are present. Every remaining T_d has actual maximal incoming cap B in N and original c=b by the endpoint-localization theorem. Their genuine decreasing-height T ladder skipping the absent index a is a **positive cap of B-1 edges**. Indeed all existing Q_i=(i,1) are available to force each positive T_i->T_j edge, and every emitting T_i has no outgoing ordinary cup2 in N.

For each existing d>=1, its canonical maximum N cap from A_d is present (the absent type is one-column at a different index). Its actual incoming N source rank is at least B-d: the source row A_B,...,A_d is complete over those indices (even if the missing type is A0=T_B, it is not in this preceding source chain). For d=0, if T0 exists, its maximum N cap from the alternate A1 path is present and gives actual source rank at least B-1, using the diagonal (1,1)->(0,0) and missing no one-column type other than the intended terminal. These are physical N paths, not abstract slot counts.

## 1. Simultaneous genuine insertions into the defective ladder

Consider actual original R points p of complete ordinary high heights h. Work in the presence of a high W, so a real bcap to any of these points from original incoming source rank >=B-h qualifies after appending its true complete high column.

For a p that follows at least one existing T label, let T_d be the last existing T preceding p. Suppose h>=1 and d<=h. The above true maximal N cap C into T_d has original source incoming rank at least B-h: use canonical if d>=1, alternate if d=0. If it appends to p, it immediately gives a qualifying true bcap ending p, and the high W anchor yields contradiction. Hence in a viable stock the append must fail and the actual edge T_d->p supports an incomingcup2 witness. (The edge is necessarily positive in this failure case because C edges universally append.)

This allows p to be inserted into its actual gap of the genuine shortened T ladder. At the turn into p, the preceding ladder edge into T_d, if any, is an edge of two original equal-c good T labels and therefore not R: it supports an actual incomingcup2, forcing a cap turn into p. At p, if a next existing T_e follows, the incomingcup2 witness on T_d->p forces a cap turn into the true edge p->T_e. That latter edge is necessarily positive L from the nonwide R point p (the reverse original incoming rank precludes C). At the next T vertex its incoming edge now from R likewise cannot R because it reverses original c, and supports incomingcup2.

This yields **simultaneous** insertions, not merely isolated ones. If several such original R points lie in the same genuine ladder gap, use their actual increasing x-order. The first join is as above; subsequent R-row edges are positive L and force every following turn after their own edge, while the first added T_d->p edge supplies the needed incomingcup2 at the first inserted vertex. If insertions lie in adjacent gaps sharing a ladder T label, its preceding edge, formerly equal-c T->T, may now instead be reverse-c R->T; either has an incomingcup2 witness and hence forces the following turn into the next insertion. All untouched turns remain the actual N cap turns. Thus inserting any collection of such certified R labels preserves a strict ordinary cap.

Two further safe insertion possibilities are:

* A complete matched R point preceding the first existing T label can be inserted at the beginning: its edge to that first low N point is reverse-rank positive L, and no preceding turn is needed.
* A complete matched R0 can always be inserted at the end. It follows every N label, since a reverse R0->N edge could be neither C (decreasing original rank) nor B (actual height zero). The preceding edge into the last T label, in a ladder with previous labels, is either an equal-c T->T or a reverse-c R->T edge if other R insertions occurred, each supplying incomingcup2. If other inserted R points appear after the last T, the actual last R-row edge is L and appends R0 as well. This makes no assumption about the source rank of a maximal cap into the last T. In the present delta=3 application B>=3, so the original shortened ladder has preceding edges.

All inserted points are original actual R labels of distinct x and actual same-row ordering, disjoint from the N ladder. Each insertion adds one edge.

## 2. At most one such complete matched R label can be inserted

The genuine shortened ladder has B-1 edges. With two of the above certified complete matched R insertions it has B+1=b edges. If its final label remains in N, this already contradicts its original incoming caprank at most b vertices. If its final label is R, it is a complete matched inserted label. Its source is either the original first ladder N label (incoming ordinary rank B, since it is a good T), or a preceding inserted original R (incoming rank b). In either case the true source rank is >=B and qualifies at every nonnegative final ordinary height. Append the actual terminal's complete negative high column; this gives a W-avoiding true Kcap contradicted by the high W lowercup. This uses actual full high column nodes in W's row to ensure the terminal follows W.

Any larger number of certified insertions is already stronger; choosing two suffices. Hence a viable original stock cannot have two such distinct complete matched insertion labels.

## 3. Full top one-column closure

Now take H=(B,0), so the missing one-column label is the top T_B=A0. For every complete matched R_h of h>=1, high W's highest-column strict-later-gap theorem excludes h=B. Thus 1<=h<B and T_h exists. Because the missing index lies strictly above h, the real N positive ladder suffix from T_h down to T0 has exactly h edges. Nonwide R_h cannot precede T_h: a reverse-c edge R_h->T_h would have to be positive and universally prepend that actual h-edge Bcap, exceeding R_h's own height. Hence R_h follows T_h and its last earlier ladder label T_d satisfies d<=h. Every such complete matched R_h is therefore automatically one of the insertion labels of §1 in a viable stock.

A matched complete R0 is also automatically insertable at the end. Consequently **every** matched complete ordinary R height is certified insertable, and by §2 there is at most one.

In high W original delta=3, the full-ordinary-R and d2=0 branches were independently excluded; the remaining one-positive-hole branch has only one missing ordinary R height. An overage requires at least three complete ordinary high columns, hence at least two matched complete heights. Contradiction.

This fully excludes the high-W delta=3 top one-column missing N type H=(B,0), for arbitrary b,K and arbitrary high vacancy positions. The first high row need not be full. It gives no complete closure for non-top one-column holes: if h>a, a true R_h can sometimes precede T_h because the actual positive ladder below T_h lost one label; its immediately preceding T_(h+1) may give only a one-short source. The missing T_a gap also has special placements. These are precisely the cases not covered by the certified insertion budget above. No inference about lowering true convex cardinality by deletion or external lacing theorem has been used.