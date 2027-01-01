# Oriented source/sink split: extension of pure B5 linear price and a seven-root obstruction to universal directionability

## 1. An actual sufficient subclass beyond bipartite H

Fix any simple undirected old demand graph H (not necessarily bipartite), with distinct old roots in their prescribed circular order. Let m=|E(H)|. We use the ordinary physical fixed-circle B5 model of comparison edges and paid hidden matched pairs, no old-old comparisons, exact old relation and no self. The earlier pure theorem proved t≤m and C≤2m for every feasible pure bipartite circular relation, by reduced plabic graph, boundary adapter and thin physical contraction.

Call an orientation O of the undirected demands *one-direction circularly splittable* if it meets both conditions below.

1. For each alternating (properly crossing) pair of chords with directed demands b→a and c→d, whose four old roots are distinct, O also contains b→d and c→a. These must be directed in precisely the indicated senses, not merely undirected demands.
2. For each old root v, list all its incident demanded neighbor roots in the linear order obtained by cutting the circular order at v and proceeding clockwise. The word marking each neighbor by whether its incident demand is outgoing from v or incoming to v has at most one switch. Thus outgoing and incoming edges each form an interval of this linear old fan (allow empty blocks).

No assumption that O is acyclic is necessary. These conditions are about orienting every demand once, not choosing both directions or duplicating a demand.

**Theorem 1.** If O is one-direction circularly splittable, then H has an ordinary physical realization with at most m paid pairs and at most 2m comparisons in its prescribed order. More explicitly, the two conditions are equivalent to feasibility of the corresponding pure source/sink split for some adjacent-slot order at each old root (without requiring a particular price).

Proof. For each old root v replace it by two consecutive boundary slots v_X (source) and v_Y (sink); place a directed arc b_X→a_Y for each oriented demand b→a. Slots may have no edges. There is no arc v_X→v_Y or vice versa, since H has no loops. There are exactly m cross-color demands, each represented once.

For distinct original endpoints, proper chord crossing in the split order is exactly proper crossing of the original chords; its pure crossed rectangle condition is condition 1. For two demands sharing one original root and having the same role there, they share a slot and are not properly alternating. For two demands sharing a root v but of opposite roles, choose the order of v_X,v_Y to avoid crossing them. In the linear neighbor order cut at v, if v_X is followed by v_Y clockwise, an outgoing neighbor before an incoming neighbor gives a proper alternation of the two split chords, whereas incoming neighbors before all outgoing neighbors cause no such alternation. In the reversed slot order the reverse is true. This is exactly condition 2: all neighbors of one direction precede all neighbors of the other, and one of the two choices of slot order works for every pair at v.

Conversely, if the two slots of v are in either order and there is a forbidden alternation of two opposite-role incident demands, the pure crossed rectangle would have to include v_X-v_Y; this edge is absent. The pure J criterion therefore disallows every such inversion. Condition 2 follows, and condition 1 is necessary by J on crossings with distinct original endpoints. Thus the two conditions are necessary and sufficient for the split input to satisfy pure bipartite J (and therefore to have a pure physical witness).

Apply the earlier pure arbitrary-circle theorem, obtaining its exact coherent pure physical witness with t≤m and C≤2m. In that construction every internal pair still has one coherent black incoming pole and white outgoing pole, comparisons directed from white/source to black/sink, or their contrapositives; all old positive ports are sources in their chosen role only. Merge the two consecutive old slots of every root to the original single old position by a local boundary contraction (equivalently combine the two old fans in their inherited order inside a collar disk). This retains an actual plane embedding, introduces no old-old comparison, and does not increase the pair or comparison count. In rotation terms, the union of the two consecutive old fan lists is the second slot's interior fan followed by the first slot's interior fan, using the previous-rim/next-rim order convention.

The resulting old root can now initiate a path through either its former source attachments or its former sink attachments. In the first case every subsequent hidden implication follows the same pure coherent direction, and reaches exactly a demanded former sink slot (then old negative terminal). In the second case it follows the contrapositive, reaching exactly a demanded former source slot. No internal comparison can switch between the two directions: the hidden pairs/comparisons retain the same coherent coloring; old positive/negative states are respectively starts and terminals, not a mixed transit. Since there was no v_X→v_Y demanded path, merging does not create an old self relation. The symmetric old relation is exactly the original edge set H. ∎

This proves a genuine extension of the linear pure bound to a specified class of nonbipartite inputs. It is not a characterization of ordinary nonbipartite feasibility.

## 2. Seven-root actual counterexample to universal one-direction splitting

**Theorem 2.** There exists an ordinary physically realizable fixed-circle B5 input such that *no choice of one direction per old demand* satisfies even condition 1 above. Thus one cannot prove the unrestricted B5 t≤m bound just by choosing one direction of every demand and splitting old roots into source/sink roles. The failure holds independently of condition 2 or the fan/slot order.

Use the old cyclic order 0,1,2,3,4,5,6 and fifteen demands
  05,06,13,14,15,16,23,24,25,26,35,36,45,46,56.
Here ij denotes the unordered edge {i,j}. This is the complete multipartite graph on roots 1..6 with color classes {1,2},{3,4},{5},{6}, together with root 0 adjacent only to roots 5 and 6.

We give a genuine four-pair plane physical witness. Name the pairs P=(P+,P−), Q=(Q+,Q−), R=(R+,R−), S=(S+,S−), using the symbols +/− only for mates (not a global coherent color). Its twelve comparison edges are:
  P+—Q−, P+—5, Q+—0, Q+—R−, Q+—S−,
  R+—1, R+—2, S+—3, S+—4, 6—P−,
  R−—S−, Q−—5.
Together with the four stated matches, take the following cyclic rotations at the hidden poles:
  P+ : Q−,5,P−              P− : 6,P+
  Q+ : 0,R−,S−,Q−            Q− : 5,P+,Q+
  R+ : 1,2,R−                R− : S−,Q+,R+
  S+ : 3,4,S−                S− : Q+,R−,S+
and the old-root interior fans
  0:Q+; 1:R+; 2:R+; 3:S+; 4:S+; 5:P+,Q−; 6:P−.
Append the usual subdivided outer rim between consecutive old roots, ordering each old rotation as previous rim, next rim, interior fan. This graph is connected. The exact rotation walk has 22 vertices, 30 edges, 60 darts and 10 faces, with the stated outer rim face; Euler 22−30+10=2. This is an actual plane split-pole witness, not a chord schematic. Literal BFS produces exactly:
  0 → 5,6
  1 → 3,4,5,6
  2 → 3,4,5,6
  3 → 1,2,5,6
  4 → 1,2,5,6
  5 → 0,1,2,3,4,6
  6 → 0,1,2,3,4,5
where a target denotes its negative old literal. In particular there is no self and no other demand. These two physical checks are independently replayed in the native artifact. Only existence of a four-pair witness is needed here; no minimal-price claim is used.

Now suppose every demanded edge can be oriented once and condition 1 holds. Reverse all directions if needed, so 0→5. Consider just the following four proper chord crossings (all four original endpoints are distinct each time).

- 05 crosses 16. The edge 01 is absent, so the only allowed directed crossed rectangle with 0→5 requires 1→6 and gives 0→6,1→5. If oriented 6→1 instead, the missing 0→1 would be forced.
- 05 crosses 36. The edge 03 is absent, so the same reasoning requires 3→6 and gives 0→6,3→5.
- 13 crosses 25. The edge 12 is absent, so the only possible pairing is the one requiring 15 and 23. Since 1→5 was already forced, the directed rectangle requires 1→3 and 2→5 (the reversed pair would instead require 5→1).
- 14 crosses 35. We already have 3→5. If 1→4, its crossed rectangle would force 3→4, which is absent. Thus the only possible orientation is 4→1, forcing 4→5 and 3→1.

The last two steps force contradictory directions on demand 13. This is independent of all old-fan conditions. ∎

Moreover the same obstruction survives any splitting into more than two consecutive slots per original old root, as long as each original demand is still represented exactly once with one fixed direction and the split witness is pure. Each of the four proper crossings uses distinct original roots; the four endpoints stay alternating after arbitrary consecutive slot subdivision. Pure J forces the indicated original crossed demands, with those orientations (and even stricter slot-specific matching). The contradiction therefore occurs regardless of how many slots were assigned. Allowing a demand both directions, or a different multi-sheet structure with extra edges, is a genuinely different problem and is not ruled out by this argument. In particular this is not the earlier naive full bipartite double-cover obstruction.

The counterexample does not violate the general conjecture t≤m (its exhibited price is only 4, while m=15). It shows why the pure reduced-plabic theorem cannot be extended to all ordinary signed plane relations by a universal orientation choice alone.

## 3. Exact control

The native replay uses the earlier self-contained canonical signed Hasse exact small-circle feasibility solver and its actual rotation/BFS checker. The final runner is orientableSplitPhysicalPacket. For every feasible labelled simple graph on n=2..5 it exhaustively considers directions of the demands, checking the crossing condition and one-switch incident fan condition. It verifies the split graph's pure J property. It then builds an actual generic rational straight-demand-chord pure physical witness of the split graph, collapses the adjacent old slots by the inherited fan rotation concatenation, and independently replays Euler/outer rim and literal BFS of the resulting ordinary B5 graph. All 608 such feasible labelled inputs (including 327 nonbipartite) pass and their actual collapsed networks have precisely the undirected support and no self. The native aggregate contains 2,563 paid pairs and 28,248 physical darts in these non-optimized chord constructions; these are only feasibility controls, not the sharp price algorithm.

Separately the explicit seven-root physical witness above is checked exactly, and all 2^15=32,768 possible demand orientations are exhausted against just its four crossing constraints. Zero survive. Dropping each constraint separately gives respectively 64,64,128,128 surviving orientations, so this four-constraint core is genuinely irreducible as a set of those crossing constraints. The analytic contradiction above proves it independently. No claim is made that seven is the minimum possible number of old roots: n=6 was not exhaustively classified for this stronger directionability property.

The proof of the pure t≤m bound is a prior dependency; no complex universal decision claim or nongeometric extension is being made.
