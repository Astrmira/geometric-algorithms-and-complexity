# Full ordinary atom price: root-branch cycle obstruction rules out the remaining one-unit saving

This is an analytic completion of b5-circular-apex-forest-singleton-exact-atom-price-proof.md. The full ordinary and singleton paid prices for every nonempty admissible ordered forest F with universal rim apex Z in the original unrestricted actual planar signed-pole disk model (no direct old--old comparisons, no old internal transit) are

       t=s=p(F)+1,

where p(F) is the sum over components of the number of long atoms and ceil(length/2) over maximal consecutive singleton-atom runs. It uses the preceding rooted actual apex tree and geometric witness assignment, not any finite bank census or a restriction to singleton apex. Thus all ordered apex forests are now solved at arbitrary size, conditional only on the earlier proven leaf-interval feasibility characterization. Unrestricted graph families beyond forests are not asserted solved.

## 1. Known witness assignment and the equality hypothesis

Use the actual signed apex-route tree T and the p pairwise distinct marked coordinates constructed in the preceding proof. For every long atom, its mark c_X is centered at an extreme root X, with an intervening forest leaf W of unique neighbor X and opposite extreme root Y. Z and X force the same sign on c_X; W,Y force the opposite sign. c_X belongs to the tree path P_W and is physically on the W-side of crosscut P_X (the actual tree path from Z to X). X is not a descendant of c_X. Every descendant of c_X lies on the same linear side of X as W, because these roots form a consecutive interval containing W but not X. Long marks of different centers are distinct by the leaf W, and same-center long marks of opposite sides are distinct by physical separation.

For every maximal singleton-atom run the prior proof chose its alternating forest edges. Together these edges form a global matching M. Fix one actual signed route Q_e for each e in M, and one mark c_e visited by Q_e which is not a long mark. These marks are distinct because real routes of disjoint forest edges cannot share any pair (otherwise two cross endpoint conflicts give a forest four-cycle). Every pair on any such Q_e that is a long mark must have its center at one of the endpoints of e. Additionally, for either endpoint U of e=UV, its apex tree route P_U visits no long mark centered at U or V that could lie on Q_e: the own-center marks require U,Z same sign and the other-center marks have descendants on the far side of V from U. This last fact is the explicit pair/side principle proved in Section 4 of the preceding note. In particular P_U has none of Q_e's long marks.

These facts imply t>=p for every actual realization. Suppose for contradiction a realization has t=p. Then **every paid coordinate is exactly one of these p marked coordinates**, i.e. a long mark or the single assigned mark of one selected edge e in M. If p=0 the claimed realization would have no paid pair despite the nonempty apex demands, impossible already, so assume at least one coordinate and at least one T branch.

## 2. Functional directed graph of apex-tree root branches

Delete root old Z from T. The resulting branches are disjoint connected physical subtrees rooted at the negative pole of a first actual matching pair c_j, with the contact Z--h_j and matching h_j--q_j present. Every branch contains at least one non-Z old root because T was pruned of unused branches. All actual old roots R in branch j force q_j-negative (opposite Z) since their root path traverses c_j.

As every pair is marked under t=p, assign to branch j a definite old root X_j forcing the **same sign as Z at c_j**:
- If c_j is a long mark, take its established center X_j.
- If c_j is the mark of some selected singleton-run edge e=UV, take the endpoint X_j of e that forces the same sign as Z at this coordinate. Such one endpoint exists uniquely because Q_e visits this pair, U,V force opposite signs, and Z also forces a sign here (it is on T).

By feasibility, X_j cannot be in the subtree branch j, since every member has opposite sign there. It does belong to exactly one other T branch, as every non-Z old root was attached once. Draw the functional directed arrow j -> k where X_j belongs to branch k. Every branch has one outgoing arrow and no loop. For each R in branch j, the forced opposite signs imply a true forest conflict X_j--R, because both are forest roots and neither is Z.

A finite functional arrow graph has a directed cycle. A cycle of length ell>=3, with consecutive branches j_1,...,j_ell, gives a true forest cycle on the distinct roots X_(j_1),...,X_(j_ell): root X_(j_{a-1}) lies in branch j_a and hence conflicts with X_(j_a). These roots are distinct because they belong to distinct respective next branches. This contradicts acyclicity of F; chords would not rescue a forest cycle. Therefore the functional graph has a two-cycle j,k. Put X=X_j in branch k and Y=X_k in branch j. They are distinct neighbors in F, since X conflicts with every member of branch j, in particular Y, and conversely.

## 3. Geometry determines which atom each first mark represents

The actual tree branch j, being disjoint from the path P_X except for its original attachment at Z, lies entirely on the side of P_X containing its old root Y. More explicitly the path P_X uses only branch k after leaving Z. The connected branch j (delete Z and retain its first matching edge) contains c_j and Y and has no vertex or edge intersecting P_X; its nonold vertices are interior to the original disk. It thus lies in one connected closed side of the proper embedded crosscut P_X, except that Y is its boundary endpoint on the rim arc of that side. Hence the entire actual edge of c_j is in the open side of P_X containing Y in the linear order cut at Z. The identical statement holds for c_k relative to P_Y and X.

### Case L: c_j is a long mark

Its established center is X=X_j. The earlier proof puts its matching edge in the side of P_X corresponding to its own intermediate leaf W. Since that edge also lies in the side containing Y by the branch geometry, W and Y are on the same side of X in the original linear order. In the admissible ordered-caterpillar geometry every center vertex has at most one nonempty adjacent atom on any side. All its forest incident edges going in that direction belong to that atom whenever it is the center of it: if the side is exterior they are the exterior private leaves; if between spine vertices they are its private leaves in that gap together with the spine edge; no other leaf or nonleaf neighbor can lie beyond that side gap by the necessary leaf-interval condition. Since X,Y are true forest neighbors, the atom carrying this long witness contains the edge X--Y among its assigned star edges.

### Case S: c_j is a singleton mark

Let its selected length-one atom edge be e=X--V, with X the endpoint forcing the sign of Z at c_j, and V the opposite endpoint. Here V may equal Y, but we do not assume that. We prove V and Y must lie on the same linear side of X.

If V were on the other side, the fixed actual route Q_e read from V to the mark c_j must meet the crosscut P_X at an earlier physical vertex: it starts on the opposite rim arc but reaches c_j strictly inside the Y-side. This intersection cannot be old Z (no internal old transit) or old X (which is the terminal endpoint of Q_e, after the hidden visited c_j). Thus it is at a hidden pole whose full matching pair belongs to Q_e and to P_X, as both are signed actual routes traversing each visited matching edge. Under equality t=p this pair is one of our marked coordinates.

It cannot be c_j itself: X and Z force the same sign on c_j, whereas P_X has opposite endpoint signs at every pair it visits. It cannot be a mark of another selected singleton edge e' in M because Q_e and Q_e' would then share the actual matching pair marked on Q_e'; distinct selected edges form a matching, so the four-cycle sign argument prohibits any shared pair on their routes. All remaining marks are long. Any long mark visited by Q_e has its center X or V, and by the prior Section 4 principle P_X contains no such pair marked on Q_e (own-center sign exclusion or far-side descendant interval for V). This excludes every possible coordinate of the needed intersection. Therefore V cannot be on the side opposite Y.

If X is a forest leaf, V is its unique neighbor and already V=Y. Otherwise X is a spine vertex. Its singleton atom e is the only nonempty atom adjacent to it in V's direction: it consists of exactly one edge and one linear step. Because Y is a forest neighbor of X on the same side as V, its edge belongs to this same singleton atom (the adjacent spine gap or exterior leaf group contains all neighbors on the side; a different neighbor outside it would violate the leaf-interval characterization). Thus V=Y. The mark c_j therefore belongs to the unique length-one atom which is the edge X--Y, and to the one selected matching edge X--Y.

Case L and Case S apply symmetrically to the first mark c_k with roles X,Y exchanged. No assumption on the two paths from old X,Y to any other forced literal is used here; we only use the fixed actual selected-edge route and the actual rooted tree.

## 4. Contradiction at the two-cycle

In either case, c_j is the mark attached to the unique atom containing actual forest edge X--Y. c_k is also the mark attached to that same atom. Distinct root branches have physically distinct first matching coordinates c_j,c_k.

- If both marks are long, the one atom would need two different centers X,Y, impossible: the atom's whole star is uniquely centered for length at least two, and the same long atom receives exactly one marked pair.
- If one mark is long and the other singleton, the same atom would have both length at least two and length one, impossible.
- If both marks are singleton, they both belong to the same selected edge X--Y in the global singleton-run matching M, which receives exactly one assigned mark. It cannot account for two distinct first coordinates.

All possibilities contradict t=p. Thus every actual realization needs at least p+1. The established singleton-apex sector upper uses exactly p+1, proving t=s=p+1 in the full unrestricted model. This argument also handles disconnected forests, including any isolated roots: tree-branch arrows are defined on actual old roots, and any hypothetical directed cycle is forbidden by the original forest adjacency independent of connectedness. If F is empty the ordinary price is zero; the exact-one-contact singleton convention, if required, costs one and is outside the stated nonempty formula.

The ordinary proof is not asserting that every actual apex-forest stock has an unproductive coordinate in an arbitrary large nonminimum realization. It excludes only the equality case t=p, when the geometric witness assignment marks **all** available paid coordinates. This stronger relevant contradiction removes the need to prove a universal unproductive-pair lemma.

This settles the arbitrary-size B5 ordered-apex forest price constructively and analytically; all previously frozen small finite controls and sharp matching bounds are independent consistency tests. General demand graphs with cycles, arbitrary multipartite graphs, different old positions, or direct old comparison variants remain separate problems.
