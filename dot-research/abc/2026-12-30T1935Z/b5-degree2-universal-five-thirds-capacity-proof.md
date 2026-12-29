# Universal 5/3 coefficient for old cliques of contact degree at most two

## Theorem

In the original actual-plane signed polar old-clique model with arbitrary hidden comparison wires, no direct old-old wires, and every actual old word of size at most two, for every integer t>=1,

    c_2(t) <= floor((5t+2)/3).

The known exact small values c_2(1..5)=2,4,5,6,7 and the general non-tight degree-two bounds may be stronger at small t. The new leading coefficient 5/3 strictly improves every earlier all-budget 2t minus constant upper, and leaves an explicit gap to the general constructive t+2 lower. This is an analytic consequence of the full local Jordan corner theorem and a finite structural reduction, not an asymptotic extrapolation from small cases.

## 1. Minimal violation has only irredundant two-contact words; double-fibre mates isolated

Use the original plane signed continuous-to-Boolean clique equivalence, keeping all actual matching edges and deleting unproductive/fixed coordinates if necessary. Suppose a violation of

    f(t)=floor((5t+2)/3)

exists, and choose one with the smallest positive paid count t. The t=1 bound is two (bank size), t=2 four. Thus t>=3 and a violation has at least six words. The integer function f has every individual increment at least one, and every two-coordinate increment at least three, because its real slope is 5/3. Consequently deleting at least one paid pair at loss at most one old word, or at least two paid pairs at loss at most three old words, preserves a violation at a smaller positive paid count. If all paid pairs are removed the resulting stock in either such reduction still has more than one surviving nonempty old word (since the original violation at t>=3 has n>=6), directly impossible in the zero bank. We can therefore freely use only these two kinds of deletions in a first-counterexample argument.

Deleting redundant direct requirements does not change any old trace or the paid count. An old with an empty word cannot coexist with other disjoint nonempty olds. If any old becomes singleton requiring h-negative, fix h-positive, remove that paid coordinate and the singleton old, and drop any resulting forced coordinates/comparisons. Its old trace was the entire h-negative fibre, so every other disjoint trace survives wholly within the fixed opposite fibre. This is the first permissible deletion above, contradiction. Thus the minimal violating stock has only actual degree-two old words with individually essential direct requirements. Every individual sign may also be taken feasible, by deleting globally fixed coordinates at no old loss; the productive-path normalization or exact conditional bank removal is the established one. Call the number of old words m.

Define a semantic double-fibre center q as an actual hidden pole with two actual S old words {q-negative,a-negative} and {q-negative,b-negative}, where a-negative and b-negative are globally complementary in the full feasible hidden bank (neither both negative nor both positive is feasible). Then these two old words exhaust the q-negative fibre and are disjoint. In particular no third S word can be incident to q, because it has nonempty trace containing q-negative and so would overlap one of those two. Its actual S-degree is exactly two.

We claim the actual matching mate of every such semantic double-fibre center q has no actual old contact. Suppose otherwise. Some S old O requires the mate(q)-negative (q-positive). O differs from the two double-fibre olds, since a feasible old word cannot require both actual matched signs. Condition on q-positive and delete this paid pair and the two double-fibre olds. Every other old trace survives on this fibre, being disjoint from its exhausting q-negative partition. O survives. Its requirement of mate(q)-negative is now fixed, so its second direct requirement is the only possible remaining one. If subsequent globally fixed coordinates make that requirement fixed negative too then O becomes an empty word, impossible with the other surviving nonempty disjoint olds (there are at least four surviving). It cannot be fixed to the opposite sign because O survives. Thus O now has a singleton contact after fixing/removing any globally fixed coordinates. Apply the safe opposite-fibre singleton deletion to O. The two stages have removed at least two paid pairs and exactly three old labels, with all others nonempty/disjoint and all remaining words still of size at most two. The actual plane graph is maintained by deletions and exact conditioning. This is the second permissible deletion above, contradiction. Therefore each semantic double-fibre center has an isolated hidden matching mate in G_0, having no original old-contact edges. Distinct actual centers have distinct actual mates, so if L is the number of hidden poles with no old contact then there are at most L semantic double-fibre centers in the whole violating stock.

## 2. Count gaps on all actual component rotation walks

Let Q be the original unjoined matching/contact skeleton, suppressing each actual degree-two old to its genuine physical S path. Only the retained M edges and actual S edges are present in Q. It has exactly 2t actual hidden vertices, t+m edges, and c_0 connected components (each contains at least a matching edge; there is no isolated hidden vertex in Q because all retained M are present). It is simple: no two distinct old words can have identical pair support because their nonempty traces would coincide; a support cannot join the two actual matched poles, and no loops occur. The ensuing count requires neither connectedness nor triangle-freeness, and the actual comparison wires remain in the original plane drawing though they are not retained in Q.

Define a face occurrence orbit as the cyclic directed-dart rotation walk of each individual connected component of Q, without artificially joining components. Euler on that connected component gives its orbit count E_i−V_i+2 (also for a tree or single matching-edge component). Summing over c_0 components yields

    F = t+m−2t+2c_0 = m−t+2c_0 = t−g+2c_0,

where g=2t−m is the degree-two capacity slack.

Every old word is of degree two, and its two facial corner occurrences cannot have both neighboring hidden turns ordinary, by the established local alternating-route Jordan theorem. Therefore at least one of its adjacent retained darts on its chosen boundary walk is M. In particular every face orbit contains an M dart (an all-S orbit would violate this property), and between consecutive M darts in that cyclic orbit there can be at most two S sides: if a run had three or more consecutive S sides, its second actual S old corner would have ordinary turns at both physical endpoints. We call the intervals between consecutive M darts **gaps**, with length the number of intervening S sides. Every gap has length 0,1,or2; if an orbit contains only one M dart, the sole cyclic gap is interpreted in the same way.

The exact slack identity established earlier says in the present all-degree-two setting

    2g = 2L+B,

where B counts the old corner occurrences whose two adjacent ends both touch M darts (double marked); the degree-capacity slack Delta is zero because these olds have no doubly ordinary corner and degree=2. Equivalently derive this directly: there are exactly 2m old corners, each marked at least once; their total matching-end incidences are 2m+B, while each of the 4t M-dart ends is used except the two ends at each hidden pole with no S contacts (exactly L such poles), so 2m+B=4t−2L.

The number of length-zero gaps in all orbits equals L. Consecutive M darts necessarily reverse the same physical matching edge at a hidden vertex of degree one in Q (matching edges are disjoint, and an immediate reversal is not the cyclic successor if another retained dart exists). Conversely every such degree-one hidden pole contributes this one consecutive-M reversal gap. The number of length-one gaps equals B: the intervening sole S old occurrence is immediately adjacent to M at both its ends, and conversely every doubly marked corner is such a gap. Thus the exact total number of short gaps (length zero or one) is

    L+B = 2g−L.

All counts are of actual occurrences, including repeated matching edges and repeated hidden vertices; there is no simple-boundary assumption.

## 3. A face orbit with only length-two gaps gives semantic double centres

Call a face orbit clean when every gap has length two, dirty otherwise. At a clean orbit write its cyclic actual matching darts and S gaps in oriented order:

    M_i : p_i -- q_i,
    G_i : q_i -- S -- h_i -- S -- p_(i+1),

with indices modulo the number k>=1 of M dart occurrences. Here p_i and q_i are physical mates. The two S old words in G_i are distinct actual labels: immediate reversal of an S path at its shared hidden pole h_i could not be its cyclic facial turn with that pole's retained distinct M dart. Both words directly require h_i-negative. Disjointness and pair consistency therefore imply F(q_i,p_(i+1)), i.e. their outer negative requirements are incompatible in the full feasible bank. Since p_(i+1),q_(i+1) are opposite actual poles, this means

    q_i-negative implies q_(i+1)-negative.

Going around the whole cyclic list gives mutual implication of all the q_i negative signs in the actual bank. If consistency were violated because some repeated physical occurrence would make a literal equivalent to its own opposite, the actual bank would have no witness of that sign, already prohibited by normalization. No assumption of distinct actual p_i,q_i across the list is needed. Every pair q_i-negative,p_(i+1)-negative is therefore globally complementary, since q_i is equivalent to q_(i+1) and p_(i+1) is its actual opposite pole. The actual h_i is consequently a semantic double-fibre center.

Such a center has exactly two incident S words, as observed in Section1. At this hidden pole Q has these two S darts and its one distinct retained M dart. There is precisely one rotation turn between its two S darts that does not involve M. A middle pole h_i of a length-two gap is exactly this ordinary turn, so the same actual center cannot occur twice as a middle of a clean gap in the collection of all face occurrence orbits. Hence each clean orbit supplies at least one distinct actual semantic double-fibre center, and their total number is at most L by the minimal-violation normalization.

Thus

    F_clean <= L.

Every dirty orbit contains at least one short gap. The exact total number of these gap occurrences was 2g−L, so

    F_dirty <= 2g−L.

Combining gives F<=2g.

## 4. Finish using component Euler

The exact rotation orbit count of Section2 now yields

    t−g+2c_0 <= 2g,
    3g >= t+2c_0,
    g >= (t+2c_0)/3.

Thus this normalized violating stock would satisfy

    m = 2t−g <= (5t−2c_0)/3 <= (5t+2)/3.

In fact c_0>=1 gives the stronger subtractive constant for the irredundant no-singleton stock without semantic double-fibre centers having nonisolated mates. The weaker positive additive constant accommodates the small t=1,2 bases and the two permissible reductions, proving the universal f(t) bound by the minimal-counterexample argument. No condition on connectedness of the original comparison graph, number of auxiliary bridges, or global simple face is used. The gap count is directly on each genuine matching/S-component rotation system, with no artificial joining bridge.

## 5. Optional sharpened local slack term

A dirty orbit with exactly one short gap cannot have that gap of length zero. Indeed a zero gap reverses one actual M edge: two consecutive matching darts have their q labels opposite actual poles. If every other gap has length two, the cyclic chain of implications from Section3 along all the other gaps forces one of these q negatives to imply its opposite, contradicting individual sign feasibility. Thus every orbit with a zero gap has at least two short gaps. If z and o count its zero and one gaps, then 1<=z/2+o for every dirty orbit (when z=0 it has o>=1, and when z=1 necessarily o>=1). Summing gives

    F_dirty <= L/2+B = 2g−3L/2.

With F_clean<=L one obtains F<=2g−L/2 and hence 3g>=t+2c_0+L/2 in the normalized restricted situation. This is a valid extra slack restriction when a violating stock has many isolated poles; no sharper leading coefficient is claimed merely from this optional term.

For general complete multipartite demand graphs with every class large enough that a low-contact representative is guaranteed, the prior exact equivalence to c_2(t) now gives a necessary paid budget asymptotically at least three-fifths of the number of parts, improving the one-half bound from ordinary clique number. This remains within the no-direct-old-old convention and the stated multiplicity threshold.
