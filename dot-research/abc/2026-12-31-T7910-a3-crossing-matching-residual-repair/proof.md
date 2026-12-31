# A3: residual crossing graph a matching has a 2√2 repair, and a √2 priced subclass

Let a strictly convex planar Euclidean all-demand navigating solution be F+R, with F the complete forced nearest-edge union (ties allowed). Assume the intersection graph of R is a matching: each residual chord properly crosses at most one other residual chord. Put W=w(R). Then there is a plane solution with residual cost at most 2√2 W. More precisely classify each crossing pair into the two cases below. If W_per is the sum of lengths of only the crossing pairs requiring the perimeter case, the bound is

    C−W₀ ≤ √2 (W+W_per).

Thus if each crossing pair has an opposite endpoint witness, the former √2 self-noncrossing coefficient survives despite actual residual-residual crossings. No optimality of these upper constants is claimed. The newly proved six-site unavoidable residual-crossing example shows this natural extension is not vacuous.

## 1. Geometry of a paired crossing

Temporarily remove F. Every not-yet-paid ordered demand is marked on one original serving edge with its fixed source. Singleton residual chords are retained. A crossing pair ab,cd has convex quadrilateral Q with these two diagonals.

A chord between stock vertices that does not cross either diagonal cannot cross any open side of Q. Indeed no stock vertex can lie inside Q or in a relative side interior (strict convexity of the entire stock). The two diagonals partition Q into four triangles. A chord entering across a side must leave its first triangle either through a diagonal, through the same side (impossible for a straight proper crossing), or at one of the triangle's vertices. The only possible stock endpoint there is an endpoint of the entry side, and a straight segment ending there cannot properly cross that side. This proves separation, including shared-endpoint cases.

Consequently all replacements using only sides and at most one diagonal of each crossing quadrilateral remain noncrossing with every other original chord outside the pair. They also remain noncrossing with each other: after the first replacement, its new chords do not cross either diagonal of any other pair, so the same geometric argument applies to the next replacement. The matching hypothesis is crucial.

## 2. Two repair alternatives within the same four endpoints

A. **Opposite endpoint witness.** If one of a,b witnesses an admissibility failure of cd (there is a target t on the other open arc cut by cd such that |vt|≤min(|ct|,|dt|) for that endpoint v), delete cd and replace its endpoint bundles by cv and dv as needed. Retain ab with its own marks. The previous witness exchange proves all marked rows are served and |cv|²+|dv|²<|cd|². The two replacement spokes are compatible with ab. This case also covers the exchanged roles of ab and cd.

B. **Perimeter case.** If no endpoint of either original diagonal is an admissibility witness for the other, every original ab-marked row can be transferred to one of c,d at its existing source (and conversely). To verify this, consider a→t formerly served by b. If t=c or d, that endpoint directly helps. Otherwise suppose neither c nor d improves. If t lies across cd from a, then a itself witnesses failure of cd with target t. If t is on the same side as a, then b is across and |bt|<|at|≤min(|ct|,|dt|), so b is a witness. Both contradict case B. The argument works for all four sources. Thus delete both diagonals and assign each mark to a serving side of Q. Keep the used sides only. At the intersection O of the diagonals, the triangle bounds for the four sides give

    perimeter(Q) < 2(|ab|+|cd|).

This also shows that the perimeter case could have been detected by checking row coverage, not only the full target witness search; the latter can use any site as witness target and sometimes saves more.

## 3. Finish and charge

The new marked set is noncrossing by section 1. Apply the visible-chord shortening lemma from main chapter 19-length and the earlier source-bundle proof: each initially marked source on an edge never branches, and a doubly marked edge may split at total squared endpoint lengths < original squared length. Final admissible chords do not cross F, so reinsert F.

For a retained original edge, charge ≤√2 times its length. For case A, the deleted diagonal's marked bundle at each endpoint already has just one individual new spoke, whose subsequent helper can only shorten. Thus charge at most |cv|+|dv|≤√2|cd|, plus ≤√2|ab| for the retained edge. If two sources or owners happen to join on the same physical new edge, summing their individual charges only overcounts; the bound remains valid per owner. For case B, each side's final descendants cost ≤√2 times its original length, so charge <2√2(|ab|+|cd|). Sum the charges over disjoint crossing pairs and singleton edges.

More refined constructive certificate: enumerate the 4^6 directed marking patterns on the six edges among a,b,c,d (unused, each of one directed endpoint mark, or both). Restrict to plane undirected selections and check all the originally assigned row bundles for coverage by their respective flagged helpers. Assign each selected edge a conservative finishing price |e| if just one endpoint is marked and √2|e| if both are marked. The minimum such priced local selection is a certified upper bound after visible shortening, and never exceeds the case A/B constructions above. Coincident edges across local groups may be coalesced while preserving distinct source marks. This is a fixed finite local optimization, not an assertion of globally optimal C.

Finding crossing pairs and checking their witness target lists are polynomial, and the local four-endpoint enumeration is constant size per pair. The finishing shortening makes <n transfers per marked row as in the earlier packet. This is a real-arithmetic constructive subclass; no new theorem for arbitrarily high crossing-graph degree is implied.

## Controls

The independent Node replay constructs 7,000 actual crossing-matching residual trials over 1,001 integer strictly convex hull stocks. It assigns true improving rows, checks 17,324 physical crossing pairs (5,113 endpoint-witness cases and 12,211 perimeter-only cases), verifies 736,172 side/other-chord compatibility signs, 54,486 local mark transfers, and completes 1,965 strict visible-spoke transfers with exact squared per-initial-edge charging. All 4,806 initially complete all-demand graphs remain truly plane and complete after the algorithm. The independent six-site unavoidable residual-residual crossing is included explicitly. These controls exercise actual geometric rows and both alternatives; the theorem's numerical constants follow the analytic inequalities, not empirical measurements.
