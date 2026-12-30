# Exact paid price for the circular fan demand (universal apex over an induced path)

## Theorem

Let m>=1. The old sites are distinct and occur on one prescribed simple disk boundary in the cyclic order

                        Z, P_1, P_2, ..., P_m.

The demanded graph H consists of all m edges Z--P_i and the m-1 consecutive path edges P_i--P_(i+1), and no other edge between its path vertices. In the original actual signed-pole disk model, with arbitrary hidden-hidden comparisons and **no new direct old-old comparisons**, its exact minimum paid matching-pair price is

                        t_min = floor(m/2) + 1.

For m=0 the sole old root costs zero. This gives an unrestricted arbitrary-H infinite family beyond complete multipartite graphs. For m>=2 the demand has chromatic number three (unique 3-color partition), but its paid price grows linearly. The proof is analytic. It does not apply to permitted direct old comparisons: the actual fan graph itself is outerplanar and then direct edges can suffice with zero paid budget.

## 1. Signed conflict path facts

Retain productive comparisons to get a satisfiable binary sign bank with nonempty old word traces, using the established exact continuous projection bridge. A demanded distinct-old pair has a simple physical alternating conflict path, each visited paid coordinate traversed exactly once, all old vertices only at the endpoints. The two endpoint words force opposite negative requirements at every coordinate on that route. Two old words forcing opposite signs of any coordinate conflict, regardless of whether their direct requirements are at that coordinate or elsewhere. A word with nonempty trace cannot force both signs.

Consequently suppose two demanded pairs (A,B) and (C,D) have four distinct old endpoints and their actual signed routes share a paid coordinate, with negative sign requirements p and q=bar(p). By orienting the first route/name order, A forces p and B forces q. The second route has exactly two possible orientations at that coordinate: either C forces p and D forces q, in which case the cross pairs A--D and B--C must conflict, or C forces q and D forces p, in which case A--C and B--D must conflict. These are two distinct cross pairs in either case; no assertion that all four cross pairs conflict is needed. Forced opposing literals make the corresponding complete old word traces disjoint by nonempty unit consistency, irrespective of which physical contacts initially entailed those signs. Apply this to two disjoint matched edges of the induced path P_1...P_m. If they are consecutive matched edges, their four indices are 2j-1,2j,2j+1,2j+2 and the only possible cross path edge is P_(2j)--P_(2j+1); if they are separated by another matched edge there is no cross demand at all. Thus in every case at most one cross endpoint pair is a demand. Their physical routes therefore cannot share any paid coordinate.

Let r=floor(m/2), and take the r disjoint path edges e_j=(P_(2j-1),P_(2j)), 1<=j<=r. Their paths use disjoint nonempty sets of paid pairs, so t>=r. For r=0, H is the single demanded pair Z--P_1, giving t>=1. For the rest assume toward a contradiction that t=r>=1. Then every chosen path uses exactly one pair and these r pairs exhaust the budget. Name the two poles of pair j h_j,q_j so its original physical single-pair route is

                 L_j=P_(2j-1) -- h_j -- q_j -- R_j=P_(2j).

In particular L_j directly contacts h_j, R_j directly contacts q_j, with opposite negative requirements; the actual original matching edge is h_j--q_j. This conclusion does not assert these are the only direct contacts.

A path vertex can force a sign of a different chosen pair only if it has a path neighbor among that pair's two matched old vertices: forcing either sign necessarily makes it conflict with at least one matched old vertex on the opposite sign. Thus L_j can force a sign of another coordinate only on pair j-1, where its external path neighbor is R_(j-1); if it does, the sign must be h_(j-1). Analogously R_j can force another coordinate only on pair j+1, with sign q_(j+1). A nonexistent adjacent pair offers no such option. This restriction applies to every coordinate on every conflict route from that old vertex, by the signed-path fact, not merely to its direct contacts.

## 2. Even path length m=2r

For j>1 draw a directed arrow j -> j-1 if L_j forces h_(j-1). For j<r draw j -> j+1 if R_j forces q_(j+1). These arrows record actual sign entailment in the same original bank. The following three properties are necessary.

**Every pair index has indegree at most one.** If both possible incoming arrows to j exist, they say R_(j-1) forces q_j and L_(j+1) forces h_j. Their old words conflict, but their indices in the original path differ by three and hence are nonadjacent. Contradiction.

**Every pair index has outdegree at least one.** The universal apex Z must conflict with both L_j and R_j. Its nonempty word cannot force both signs of pair j, so at least one of those two demands cannot have a conflict route visiting pair j (such a route would require the apex to force the opposite of that endpoint's direct sign). For that endpoint some alternative pair must be visited by its path. Its only possible alternative is its adjacent pair as just proved, forcing the outgoing arrow for its external neighbor. At an endpoint without such a neighbor this case is impossible; still the other endpoint must supply an arrow. This argument also covers a word Z that forces neither sign at pair j: then both endpoints would need alternative coordinates.

**Every adjacent gap {j,j+1} is covered by at least one arrow.** The original demanded edge R_j--L_(j+1) must have a route. From the endpoint sign restrictions the only possible pairs on this route are j and j+1. If it visits j, L_(j+1) forces h_j, supplying j+1->j; if it visits j+1, R_j forces q_(j+1), supplying j->j+1. Thus the corresponding undirected gap is used by at least one arrow.

Sum indegrees and outdegrees. The first two properties force exactly one incoming and one outgoing arrow at every index. The directed graph is a disjoint collection of directed cycles. Its underlying undirected adjacency is the ordinary line of r indices, so every directed cycle must be a two-cycle on a pair of consecutive indices. It uses exactly r/2 undirected gaps if it exists. Since all r-1 gaps must be used by the third property, r<=2. In particular r>=3 is impossible even at the level of the signs (planarity was not needed for this last part). For r=1 the first two properties already contradict absence of any neighbor; alternatively the demand is K3 and one pair cannot supply three independent color witnesses.

### The remaining r=2 case requires physical planarity

There must be a two-cycle between pair indices 1 and 2. Hence the old P_2=R_1 forces q_2, and P_3=L_2 forces h_1, in addition to their own direct contacts q_1,h_2 respectively. Apex Z must force q_1, because its conflict with the boundary endpoint P_1=L_1 must visit pair 1 (that endpoint cannot force any other coordinate). Similarly Z must force h_2 from conflict with P_4=R_2.

If P_2 did not directly contact q_2, its nonempty direct word would be exactly the singleton q_1: it must contact q_1 by the original matched-edge route, cannot use opposite h_1, and cannot contact h_2 because it forces q_2. Its forcing of q_2 would then imply q_1->q_2 in the bank. Apex Z forces q_1 and would therefore force q_2, contradicting its simultaneous h_2 requirement. Thus P_2 really has the actual direct contact q_2. Similarly P_3 must actually contact h_1: otherwise its sole direct h_2 would imply h_1, contradicting the apex's q_1 force.

Now the actual paths P_1--h_1--P_3 and P_2--q_2--P_4 are internally and endpoint disjoint, using distinct actual hidden poles. Their endpoints alternate in the prescribed disk boundary order. Jordan separation makes this impossible. This physical last step is essential: the unrestricted two-coordinate Boolean bank alone can realize the five-vertex demand, with word stock Z={q_1,h_2}, P_1={h_1}, P_2={q_1,q_2}, P_3={h_1,h_2}, P_4={q_2} and no hidden comparators. Its failure here is the physical disk crosscut, not the trace test.

Consequently t>=r+1 for every even m>=2.

## 3. Odd path length m=2r+1, r>=1

Here the additional unmatched endpoint U=P_(2r+1) has just one path neighbor, R_r=P_(2r). If U forces any sign of a chosen pair, it conflicts with an opposite-sign old endpoint of that pair. Hence it can force signs only at pair r, and there only the sign h_r opposite R_r's direct q_r. The required route between U and R_r must therefore use that coordinate, and U forces h_r. The demanded conflict Z--U must also use that coordinate (U cannot force any other), so Z forces q_r.

But R_r directly requires q_r as well. Their mutual conflict route cannot visit this coordinate because its endpoint words force the same sign there. R_r cannot force another chosen coordinate: its two path neighbors are L_r of its own matched pair and U, which belongs to none of the chosen pairs. Every other pair consists of two path vertices nonadjacent to R_r. Hence no alternative coordinate can occur on its required conflict route to Z. Contradiction. This proves t>=r+1 for all odd m, including m=1 as handled separately.

## 4. Exact physical upper for all m>=1

Use one additional pair p,q, with apex Z directly contacting p and every odd-indexed P_i directly contacting q. For each even site P_(2j), 1<=j<=r, use a paid pair a_j,b_j. The even old contacts a_j, and each of its immediate odd-indexed path neighbors contacts b_j (two neighbors except the terminal even site when m is even). Add the one actual hidden comparator q--b_j for each j. These are all comparisons. The old words are therefore

       Z: {p}
       P_(2j): {a_j}
       P_(odd): {q} union {b_j: 2j is an immediate path neighbor}.

The sign clauses for hidden comparisons are q-negative or b_j-negative. The apex p requirement makes q-positive and forces every b_j negative, so it conflicts with every even a_j requirement and every odd q requirement. Adjacent opposite-parity path vertices conflict via the a_j,b_j pair, and no other conflicts occur: all other compatible pairs can choose q-negative, after which each b_j sign is free and the opposite pair signs can be assigned to satisfy two nonadjacent words. This includes two even roots (choose both a signs), two odd roots (choose all their b signs), or an odd with a nonneighbor even. Individual words feasible. By the exact trace/continuous bridge the full continuous projected graph is exactly H.

The required physical embedding is a genuine nested fan, not just a sign graph. Put q inside the disk and draw its old spokes to the odd-ranked old sites, in their given boundary order. In each gap between consecutive odd old sites there is exactly one even old site; the q-spoke crosscut system provides a separate chamber adjacent to that gap. Within that chamber draw b_j and its two old contacts to the bounding odd roots, a new two-spoke crosscut across the chamber. Place its mate a_j on the outer side toward the even root and attach that even root to a_j. The actual matching edge a_j--b_j stays on this side. On the inner side toward q draw the comparator q--b_j. These local chamber pictures are disjoint for distinct j; all q incidence sectors are distinct except their shared central pole.

In the wraparound chamber from the last odd site back to the first odd through the old apex Z, place the matching mate p of q and its actual Z contact. If m is even, the final even site is also on this wrap gap, immediately after the last odd root and before Z; it has only the last odd neighbor. Place its b_j and contact to that last odd site, its matched a_j and contact to the final even root, and the comparator q--b_j in a small distinct wedge toward that boundary interval, leaving the q--p--Z route in the neighboring wedge. One may equivalently first draw the q--b_j--a_j--even path in that wedge and add the b_j--last-odd contact on its odd side. These edges are all noncrossing in the wrap chamber. When m=2 there is only one q spoke; the same two wedge picture is an embedded tree and one triangle at the q/b_j/odd site. When m=1 there is only the p,q pair with its two old contacts.

All actual poles and matching/comparison wires are in the disk interior except the distinct old endpoints; no direct old-old comparison is used. The construction uses one apex pair plus r even pairs. Together with Sections 2–3 this proves exact price floor(m/2)+1.

This is a separate arbitrary-H theorem. In particular the linear paid lower comes from incompatible use of matched path edges, sign-arrow counting, and (only at the four-path-vertex exception) an actual Jordan crossing. It does not follow from the earlier complete multipartite regional formulas, and makes no general statement about other old orders or arbitrary graphs.
