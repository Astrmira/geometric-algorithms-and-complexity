# Exact convex-subset enumerator at a lower-hull deletion anchor

This strengthens the earlier rank-count proofs' one-sided deletion implication to an exact geometric correspondence. It is also valid without the rotated budget b.

Let P be any finite planar general-position stock with distinct x projections and no four-point ordinary cup. A cap is a strict declining-slope x-chain (singletons and pairs included). Let C_j(X) count the j-point caps of a substock X, and let H_j(X) count its j-point subsets in convex position. Write cmax(X) and chi(X) for the corresponding maximum cardinalities, with zero for the empty stock.

Call v an anchor if either:

* v is an internal (neither leftmost nor rightmost) vertex of the global lower convex hull of P; or
* v is the leftmost point and no three-point cup starts at v; or
* v is the rightmost point and no three-point cup ends at v.

Then for every j>=1, with C_0=1,

    H_j(P)-H_j(P minus {v}) = C_{j-1}(P minus {v}).

Equivalently adjoining v is a bijection from (j-1)-point caps avoiding v to j-point convex subsets containing v. In particular

    chi(P) = cmax(P minus {v}) + 1               (P nonempty).

The earlier global minimum-y non-wide point in the signed sector is also such an anchor: if it is internal in x, its y minimum makes it an internal lower-hull vertex; if it is the first x label, the non-wideness and the fact that its first edges are B rule out any starting cup of two edges; if it is last, every incoming final edge is C and the negative-only cup restriction rules out every ending two-edge cup.

## Proof

For an internal lower-hull vertex v, every p<v<q is a strict cup p,v,q because v lies below all spanning endpoint chords. There can be no two-edge cup starting at v: prepend any point p before v to obtain a four-point cup, using the just-proved spanning cup on the first edge of that two-edge cup. Likewise no two-edge cup can end at v, by appending any later point. The two endpoint anchor alternatives have exactly the one-sided analogous property by their definition.

Take any convex-position subset X containing v. Its upper boundary is a cap, and its lower boundary is a cup on at most three vertices, since the whole stock has no four-point cup. If v is an x-extreme endpoint of X, the relevant starting/ending two-edge cup at v is impossible. Thus the lower boundary has no internal vertex at all; X itself is a cap, and removing v leaves a cap (including the small cases).

If v is internally placed in x within X, it must be an internal global lower-hull anchor, so it is below the chord between the x-extremes of X. Thus v cannot be an upper hull vertex. It is the unique internal lower vertex, and deleting it leaves precisely the upper cap. This proves that every convex subset containing v deletes to a cap.

Conversely, take any cap Y avoiding v. If all its points are after v or all are before v, prepend/append v. The needed turn is a cap because a two-edge cup starting/ending at v is impossible. If Y spans v in x, the internal-anchor condition gives a strict cup between the cap's two x-extremes through v. The upper cap Y and this lower cup share endpoints and have strictly opposite-side interiors relative to the common chord; their union is convex. In all cases adjoining v gives a convex subset with no other additions and is inverse to deletion. Empty and singleton caps give the trivial one- and two-point convex subsets.

The lower bound on chi follows by taking a maximum cap in P minus {v} and adjoining v. The upper bound for convex subsets containing v follows from the bijection. A subset not containing v also has at most cmax(P minus {v})+1 points: its upper cap uses at most cmax vertices and its lower cup has at most one internal point. This proves the exact identity.

## Consequences and scope

The cap enumerator identity is simultaneous at every cardinality, not only at the maximal value. It also describes the entire family of maximal convex subsets containing the anchor directly by the maximal caps after deletion.

If a lower hull has an internal vertex, there is exactly one, since a lower convex chain on four vertices would be a forbidden four-point cup. In the signed-sector setting a non-wide global minimum cannot be distinct from that unique internal lower vertex: a y-minimum endpoint and an internal lower vertex would lie on a strict three-point lower-hull cup with that endpoint, which is forbidden at the non-wide minimum (or at a rightmost y-minimum by the final C edge). The internal-anchor and non-wide-minimum reductions are thus consistent.

The exact equality applies in particular to a substock obtained by deleting an endpoint from an original single-chord lower hull if that deletion exposes an internal lower vertex. It is not a theorem that every original single-chord stock has an anchor. An endpoint that starts or ends a genuine two-edge cup need not have the exact deletion correspondence.

No independent computation is required for this result. It is an elementary counting correspondence based on genuine convex-chain geometry, and makes no claim to resolve the outstanding arbitrary initial-bank compensation problem.
