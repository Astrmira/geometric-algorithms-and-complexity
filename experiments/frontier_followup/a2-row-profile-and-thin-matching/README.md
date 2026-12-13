# A2: row-profile compression and arbitrary-gap two-row grids

For a full planar Cartesian rational grid with arbitrary nonnegative rational undirected edge costs, let w be its smaller number of rows or columns, h and H the minimum and maximum positive consecutive coordinate gaps, R=H²/h+2H and L=ceil(3R/h). The [sharp locality theorem](../a2-cartesian-sharp-locality/README.md) guarantees retention of all demand offsets with max norm ≤R and all candidate edges useful to such demands, whose index span is ≤L. It had an exact sweep with time 2^{O(wL³)} poly(n,bits). A smaller state gives
```
2^{O(w(L+1) min(w,L+1) log(L+2))} poly(n,bits).
```
This is independent of the global coordinate range, but still uses local gap ratio for general width.

Separately, **every full two-row Cartesian grid admits an exact polynomial algorithm without a bounded gap ratio**. The same matching reduction works in arbitrary dimension whenever at most one coordinate menu has more than two values. This statement is for the original problem and arbitrary nonmetric edge costs, not an approximation.

## Row-profile sweep

Take the longer axis as x. For a live source s, work separately in each real target row, sorting its retained targets by x (omitting s). For candidate neighbor u, put (a,b)=u−s. Condition 2aX+2bY>a²+b² is monotone in X on that row. The winning targets are a prefix if a<0, a suffix if a>0, or all/none if a=0; full coverage by a vertical edge may be encoded as a full prefix. All comparisons are strict. Let ℓ and r be the longest prefix and suffix covered so far. Updating uses coordinatewise maxima and the row is satisfied exactly when ℓ+r≥m for its m retained targets. This does not approximate the original satisfied set.

There are at most O(min(w,L+1)) retained target rows per source and O(L+1) targets per such row, since the coordinate gap is at least h. Put each candidate choice at the larger of its two endpoint x-indices and process choices sequentially (not by enumerating all subsets of the column). Buy at most once and update both endpoints for the same price. At each time at most w(L+1) sources can have both past choices and a still relevant deadline: a source is checked and forgotten once all potential useful incident edges have been processed. Store only the least price for each combined profile (retaining a predecessor to recover actual edges). The future only sees these profiles, so the merge is exact and yields the displayed bound. In particular at fixed w the exponent grows as O_w(L log L) rather than O_w(L³). A one-point input needs no edges.

## Two-row and thin-box exact matching

Consider any Cartesian product with at most one nonbinary coordinate axis. At each source all differences in every binary axis have a fixed sign determined by that source. If the target differs in the possibly nonbinary axis, choose that axis. Otherwise choose any axis where the target differs. Take its nearest axis target in the true direction. For every edge paying it, the selected component has the right sign, and replacing the nearest target's coordinate by the actual one increases that term of the dot product. Other binary-axis terms are nonnegative. If an unselected nonbinary coordinate exists, the actual target displacement there is zero. Hence every such payer pays the original target. This proves the nearest-axis demands equivalent for all weights.

As in the [axis-matching theorem](../a2-axis-menu-exact/README.md), when an edge with displacement δ pays a nearest axis demand at gap g, Cartesian completeness gives |δ_i|≥g and ||δ||²<2g|δ_i|, so δ_i²>||δ||²/2. The edge pays at most one axis demand per endpoint, and if both pay it is the same axis. Thus minimum simultaneous edge purchase is the real two-ended weighted matching reduction, not separate source optima. Arbitrarily large and irregular coordinate gaps are allowed. Width three is not covered; the previously published nine-site obstruction exists with three values on both axes.

## Independent finite checks

Run python -B check.py and compare its JSON with RESULTS.json. A separate full (uncropped) exact set-cover recursion checks the optimum for distinct rational-price two-row and three-by-three panels. The tester also directly checks a nearest-axis domination witness for every original demand in its two-row panels.
