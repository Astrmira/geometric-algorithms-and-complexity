# Missing outer hook cannot support an overage

Add-only closure supplement to sector-one-vacancy-duplicate-chain. **Every one-vacancy case whose absent outgoing ideal is outer is now closed.** Nonouter source/sink single-vacancy cases remain open.

Assume the same genuine GP d1 stock, bounds a,b≥2, ordinary Xcap≤b+1, convex size≤K=a+b. Suppose exactly one of the F outgoing B ideal types is missing. As proved in the preceding one-vacancy reduction, if the absent type is outer and there is an overage n>F, it must be the hook
    M=(a,1,...,1)
in the row-width notation of the a×b grid, and the empty type has multiplicity at least 3. All other types are occupied. No B-core assumption is needed below.

The empty type labels are exactly points with no outgoing B edge, hence the right-to-left Y record maxima in X order. Write the first three as r_1<r_2<r_3. Their Y values strictly decrease and they form a strict C cap by d1. In particular r_1 is the global Y maximum.

## 1. Two adjacent boundary hooks and actual paths

Take the occupied nonouter source and sink types
    S=(a,1,...,1,0)       (height b−1, width a),
    T=(a−1,1,...,1)        (height b, width a−1).
There are b rows in each. Let s,t be their actual labels. They are unique: full-width labels have no incoming C edge and are pairwise B, and full-height labels have no outgoing C edge and are pairwise B. Neither equals the absent outer hook.

Starting S, remove its b−1 nonzero rows in order from top to bottom. All intermediate types before the empty endpoint have full width a and are nonouter, hence occupied and pairwise B in strict decreasing-inclusion order. The cell-difference cup-coordinate intervals are nondecreasing: each upper row has width one, and the final bottom-row removal has interval [1,a]. The exact outgoing rank comparisons thus force cap turns. Choose r_1 as the final empty endpoint. The penultimate full-width label must precede r_1: otherwise r_1's outgoing edge to it is necessarily C (r_1 empty type), which is impossible for a full-width target. The final edge is B, since r_1 is global Y maximum. This gives a true **B-only cap of b−1 edges s→r_1**. This also covers b=2, when there is just one B edge.

Appending the C record chain after r_1 gives a strict cap of length b−1+(m−1) if the full class has m records. The whole-cap bound b+1 implies m≤3; as m≥3 we have exactly three records and r_3 is the global last X label.

Transpose the construction for T. Its column heights are (b,1,...,1,0), with a−1 nonzero entries. Remove its nonzero columns from rightmost towards leftmost. Before the empty endpoint every type has full height b, hence is nonouter, occupied, and its actual label cannot have any outgoing C edge. They are pairwise B in decreasing-inclusion order. The transposed cap-coordinate intervals are nondecreasing, so force strict cup turns. The final empty endpoint r_3 is globally last, and the penultimate full-height label has no C outgoing, so the final edge is also B. This yields a true **B-only cup of a−1 edges t→r_3**, including the a=2 boundary case.

We have in particular a strict ordinary cap of b+1 edges from s to r_3 (the cap s→r_1, followed by r_1→r_2→r_3).

## 2. Exact comparison of s,t

The two displayed types differ by precisely one cell on each side:
    O_s\\O_t = {(a,1)},  O_t\\O_s = {(1,b)}.
Their actual X order and edge sign must fall into one of the following four cases.

* If s→t is B, outgoing separation makes its exact rank pair (a,1). Therefore no B edge from t can make a cap turn after s→t, because that would give Bcap rank at least two on this edge. Prepend s→t to the true B-cup of a−1 edges t→r_3. It gives a full a-edge B-cup s→r_3. Together with the (b+1)-edge cap already constructed from s to r_3, this forms a strict convex (a+b+1)-subset, contradiction.

* If s→t is C, its negative slope is smaller than the first positive slope of the true B-cup t→r_3. Prepending it again gives a strict ordinary a-cup with the same endpoints as the cap, hence the same forbidden convex subset. No assumption about C incoming at t is needed.

* If t→s is B, its exact rank pair is (1,b). Therefore the first positive edge of the true B-cap s→r_1 cannot make a cup turn after t→s. Prepending gives a true B-cap of b edges t→r_1, and appending the two C edges r_1→r_2→r_3 yields a whole ordinary cap of b+2, forbidden.

* If t→s is C, this is impossible already because t full height b cannot have any C outgoing (and independently s full width a cannot have any C incoming).

These cases exhaust every geometric pair. Contradiction.

The strict cup/cap unions asserted here have no shared internal labels: the actual strict cup lies below its endpoint chord, cap above, so the union's vertex count is the sum of their edge counts. Thus the forbidden size is exactly K+1, independently of whether the intermediate label pools intersect at a type level.

## 3. Consequences and still-open scope

If the sole missing full outgoing B ideal type is outer, there is no overage n>F: the earlier one-vacancy reduction excluded every outer hole except this hook, and the comparison above excludes the hook. If the sole missing type is small, the earlier complete-spine theorem already rules out all duplicates. Therefore **the only possible one-vacancy overage is a nonouter full-width or nonouter full-height hole, with at least two distinct duplicated small types in the exact candidate chain classified earlier**.

This is not yet an arbitrary one-hole theorem or full sector bound. The terminal-record singleton and universal nonempty common successor lemmas developed during the hook attack remain independently valid structural statements, but they are unnecessary for this final short contradiction. In particular no hypothetical hook stock was numerically observed or used as premise beyond a reductio.

The native control exhausts the two boundary hook type identities and interval path turn conditions for a,b up to 150, and separately checks actual GP stocks whenever these boundary types and terminal path combinations occur. The proof above is symbolic for all a,b, not a finite exhaustive claim.
