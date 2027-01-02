# Higher-rank rectangular-tail bottom fence: mandatory early maximal-width endpoint

This is a real geometric obstruction extending the successful p=2 bottom fence. It is deliberately not stated as unrestricted p≥3 strong occupancy.

## Hypotheses and exact conclusion

Let p≥2, q≥4, and 2≤a≤q−2. Suppose an ordinary GP stock has max cup/cap edge budgets p,q, no convex p+q, and complete fullheight-only column boundary.

Define the inner rectangle F=(p−1 repeated a−1 times, 0,...,0), and its outer T=W_F=(p repeated a times, 1 repeated q−a times). Suppose F and T are actual.

Assume all of the row-boundary labels in the following displayed fence exist, and T precedes
B=(p repeated a times, 2, 1 repeated q−a−2 times, 0).
Equivalently B has height q−1, the first a rows p, row a+1 width2, and single-cell rows thereafter. At p=2 this is exactly the full sole-bottom-hole HIGH crossed situation. More generally it occurs when the sole missing row is
A=(p repeated a times, 1 repeated q−a−1 times, 0),
the bottom-supported inner F is doubled, and the other support at cut a has free value e=1 and the actual HIGH-residual order. The fence labels below differ from A, so that geometric subclass satisfies the occupancy hypotheses.

Then there must exist an actual maximal q-cap from T terminating at a point G, with
* outgoing cup width exactly p−1;
* height at least a;
* G precedes F;
* if G is interior and F⊆G, then G minus F is NOT a vertical strip.

Moreover its last edge has exact rank (U,C)=(p,1), and G→F has exact rank (U,C)=(1,a). Thus at least one endpoint obstruction lies outside the simple vertical-strip cone of F; the endpoint may be a fullheight-only column label or an inner label.

For p=2 this immediately contradicts the endpoint-rank decline for W_(a−1) from the preceding packet (it requires b_G≤a−2), recovering the bottom-fence conclusion. For p≥3 the alternatives can be nonempty, so the theorem is partial.

## Proof

All row/column descriptions below use the actual p×q Ferrers ideals. Rank separation and turn implications are the usual exact ones: nondecreasing U forces cap; nondecreasing C forces cup.

T and B differ, from the source T side, only by the single bottom-left cell (row q, col1), so T→B is actual rank (1,q). Descend B by removing one final single-cell row at a time until reaching P=(p^a,2,0,...,0) of height a+1. Every new label is row-boundary and actual by hypothesis. The edges are U1. This gives a cap prefix of exactly q−a−1 edges from T to P.

Let Q=(p^a,0,...,0) (height a), a present row label. P strictly contains Q, with difference only the two cells of row a+1; the edge P→Q has C=a+1 and U=1 or 2.

Suppose U=1. From Q to F take the following a-edge cap: remove the whole last row a, then remove one col-p cell in each of rows a−1,a−2,...,1, bottom to top. Intermediate labels are all full-width-only (until F), valid Ferrers ideals, and present. The first edge has U anywhere in [1,p]; all subsequent edges have U=p. Hence they form a cap, and they join the existing U1-prefix and P→Q safely. Length from T to F is q−a−1+1+a=q. But F has the canonical p-edge column cup from W_F=T with complete column bank. This gives a forbidden convex p+q. Thus P→Q necessarily has U=2.

Instead append that U2 edge and build a cap from Q to a terminal row R in a−1 edges. First reduce row a from full width p to width1 (remove columns 2,...,p simultaneously), whose rank U is in [2,p]. Next remove the col-p cell of each of rows a−1,a−2,...,2, bottom to top; each of these a−2 edges has U=p. All intermediate diagrams are actual row-boundary labels by hypothesis. Consecutive U ranges are nondecreasing, so the result is a genuine q−1 cap prefix from T ending at
R=(p, (p−1)^(a−2), 1,0,...,0).
Its last-edge U is at most p (exactly p if a≥3), so appending any edge of U=p gives a cap turn.

The final row R differs from the actual F only in the top-right cell (p,1) and the bottom-left cell (1,a). Thus the actual R→F edge is either (p,1) or (1,a). In the first case append it to the q−1 cap prefix, giving a q-cap to F, contradictory by the complete column cup. Hence R→F is (1,a). Every later turn after R→F is cap.

R contains the cell (p,1), but no other cell in col p. Therefore some outgoing edge R→G has exact U=p,C=1. Append it to the q−1 cap prefix to obtain a genuine maximal q-cap from T. Its endpoint G has width exactly p−1: since C(R,G)=1, every subsequent turn from R,G to a later point is cup, so U(R,G)=1+maximum outgoing cup length of G. In particular G is not the last point (p≥2).

If G=F, the earlier column-cup contradiction applies. If G is AFTER F then R<F<G, the turn R,F,G is cap by U(R,F)=1, hence m(F,G)<m(R,G). Since C(R,G)=1, every later G→H has slope >m(R,G)>m(F,G). So every outgoing cup from G can prepend F to produce one more edge. As G has width p−1, F would have width p, contrary to F being inner. This is the general extremal rank transfer from the p=2 packet.

Thus G precedes F. The triangle R,G,F is cup by C(R,G)=1, so m(R,F)<m(G,F). Every later F→H slope is <m(R,F) because U(R,F)=1. It is therefore also <m(G,F); all turns after G→F are cap. Hence U(G,F)=1 and C(G,F)=1+height(F)=a. The rank cell (1,a) belongs to G minus F, yielding height(G)≥a.

Finally if G is interior, F⊆G and G/F is a vertical strip, the actual complete-column strip theorem gives a p-cup from W_F=T to G, contradicting our q-cap to G. Thus that endpoint alternative is forbidden and the conclusion follows.

This proof shows exactly where the small-rank completion stops for higher p: the maximal cap ender G of width p−1 may precede the large-width inner rectangle F, while having a taller, non-vertical addition or incomparable diagram. Unlike p=2, its height is not bounded by the one-column endpoint-decline law. The separate complete-column dominance conjecture was refuted and cannot be used to discard those alternatives.

## Native control

The verifier checks all symbolic fence paths, rank-drop intervals, exact final difference and forced edge range for p,q up to 20, all admissible a. The general extremal slope rank transfer was independently checked on physical small GP stocks in the preceding p=2 sole-hole strong-occupancy-fence packet; that control is referenced rather than rerun here. Since the contradictory p=2 subclass is impossible, no actual realization of its hypothesized whole double-fence inventory is claimed.
