# A3: exact no-crossing length equality for hereditary boundary navigation (strictly circular quasiconcave Kalmanson distances)

## 1. Main theorem

Let n≥3 labels have a fixed cyclic order and symmetric positive distances d(i,j)>0 for i≠j (diagonal zero). The distance order is the objective edge price as well as the strict navigation comparison. Assume:

(K) For any cyclically ordered four distinct labels a,b,c,d, the Kalmanson inequality
    d(a,c)+d(b,d) ≥ max{d(a,b)+d(c,d), d(a,d)+d(b,c)}
holds.

(Q) For every target t, cut the cyclic order at t. For every three distinct remaining labels u,v,w in that order, the row is strictly quasiconcave:
    d(t,v) > min{d(t,u),d(t,w)}.

Use all original ordered strict decreasing-distance demands, undirected edge purchases, and define C as the minimum price when the purchased chords are noncrossing in their cyclic order and U the unrestricted minimum. Then

    C = U.

If the Kalmanson inequalities are strict, in fact EVERY optimum is noncrossing. More generally for arbitrary nonnegative rational physical edge prices (not necessarily their navigation distances), the unrestricted optimum on any stock satisfying (K),(Q) is computable by a single weighted matching after forced nearest edges are bought and paid marks removed; noncrossing price equality is not claimed for arbitrary such separate prices. The matching is simpler than the earlier at-most-64-branch three-mark argument because (Q) itself guarantees at most one unpaid mark per vertex.

For actual Euclidean distinct sites in strictly convex planar position, (K) is automatic and strict. Condition (Q) is equivalent to the boundary rim graph strictly navigating on EVERY four-site substock (hereditary boundary navigation), so this is a natural geometric class, not an assumption of optimal graph structure. In particular:
- On ANY common-level strictly convex C² oval with Hessian ratio L/μ≤2 on the relevant convex neighborhood, the preceding sharp 4-site hull-navigation theorem gives (Q), hence original C=U for every finite boundary stock.
- Thus on every actual ellipse of axis ratio≤√2, no crossing can improve the unrestricted Euclidean total length (and after subtracting any common W0, equality remains).
- The companion six-point construction gives true C>U on ellipses of squared-axis ratio 2+τ² for every sufficiently small positive τ. Therefore ratio 2 is the exact sharp universal THRESHOLD on the allowed squared-axis ratio for C=U: the property holds for all ellipses with ratio≤2 and for no larger upper allowance. This does not assert a crossing-premium example at EVERY fixed ratio far above 2, nor a uniform positive gap near 2 (the companion ratio tends to one).

The Kalmanson form also applies to abstract positive circular distance matrices with the stated monotonicity, without assuming a physical Euclidean realization. The physical Euclidean above-threshold result is distinct.

## 2. Arc monotonicity, adjacent marks and forced edges

For any source s and helper u≠s, along the open cyclic arc from s to u the difference
    d(s,t)−d(u,t)
is nondecreasing as t advances. Indeed for s,t1,t2,u in order,
    d(s,t2)+d(u,t1) ≥ d(s,t1)+d(u,t2)
is one of (K). Its value at s is −d(s,u), at u it is +d(s,u). On the other arc from u to s it is nonincreasing by the same argument with roles reversed. Empty arcs cause no issue. Thus the strict targets paid by helper u form a contiguous interval around u in the cyclic order cut at s, excluding s. For true Euclidean convex sites this is also the perpendicular-bisector halfplane fact.

For each s name the two adjacent target marks toward its clockwise successor and counterclockwise predecessor. **Paying these two marks is sufficient for ALL of its rows.** Suppose helpers a,b pay the first and last marks, respectively, but some intermediate target t is improved by neither. The improvement intervals just proved begin at the first label for helper a and end at the last label for helper b (or contain both). Since they omit t, they contain a strictly before t and b strictly after t in the order cut at s. Now cut the cyclic order at t: b,s,a occur in that order. Condition (Q) gives d(t,s)>min(d(t,b),d(t,a)), contradicting the supposed failure of both helpers. The converse is immediate. This discrete proof avoids needing a continuous farthest-point map and works for the stated abstract class.

There is also a crucial prefix property. For a clockwise mark s→t with t the immediate successor, if any later helper u serves it, then every label v on the open arc from t to u also serves the mark. To see this, cut the order at target t. The source s is its LAST remaining label. If v is earlier than u and d(t,v)≥d(t,s), then (Q) on v,u,s would give
    d(t,u)>min(d(t,v),d(t,s))=d(t,s),
contradicting u's strict eligibility. The target t itself is of course eligible. Thus clockwise-mark helpers form a prefix of the forward order after s; the corresponding reverse statement holds for counterclockwise marks.

Every nearest-other-site to a target t is among its two cyclic neighbors: for any intermediate label w, apply (Q) with the first and last labels in the order cut at t to obtain a strictly larger distance than their minimum. Every edge from t to any such nearest label is forced by an original ordered row (that nearest label as source toward t has no strictly closer alternative except t itself). Therefore ALL forced edges W0 are rim edges. At every site s at least one of its two marks is already paid by W0: its own nearest other site is adjacent, and the forced undirected edge to it pays that direct mark.

Hence, AFTER buying the true forced union and removing its already paid marks, each vertex has at most ONE unpaid mark. This is important. Before subtracting forced edges a rim can sometimes cover three marks (previous packet); after subtraction ANY residual physical edge can pay at most two remaining marks, one per endpoint. Thus no exceptional branch enumeration is needed on this stricter class.

For arbitrary nonnegative extra prices, for each unpaid mark m define its cheapest residual single-edge price c_m, for pair m,n the cheapest one-edge shared price c_mn if available. The residual unrestricted optimum is exactly Σ_m c_m minus the maximum matching saving with pair weights max(0,c_m+c_n−c_mn), as proved by the block partition/actual union argument in the previous matching packet. This is a single ordinary weighted matching after computing real strict cover options. It does not itself impose geometric planarity.

## 3. Geometric crossing exclusion from the minimum mark assignment

Now prices are the actual navigation distances d, as required by the C=U theorem. Fix any unrestricted optimum, buy W0 first, and assign each remaining unpaid mark to one selected residual edge paying it. Every selected residual edge in a positive-price optimum must receive at least one assigned mark: if unused, remove it without changing the mark cover and decrease price. As each source has at most one remaining mark, a residual edge has either one assigned mark at one endpoint or two, one at each endpoint. If it has a single assigned mark, it must be a minimum-length choice among ALL helpers paying that mark; otherwise replace only this edge by a cheaper helper edge, preserving every assigned mark and strictly decreasing total price. If that cheaper edge were already bought, the saving is even more direct.

By the arc monotonicity from §2, a NON-RIM chord cannot pay both endpoint marks pointing into the same open arc: for instance along s→u the first vertex after s would have to have positive difference d(s,t)−d(u,t), and the last before u negative, impossible by monotonicity. If the two interior marks coincide the strict opposite comparisons are also incompatible. Hence any residual non-rim chord assigned two endpoint marks has both of the SAME orientation (both clockwise or both counterclockwise). A single assigned mark gives its orientation. Every residual chord that crosses another is non-rim, since all rim edges are uncrossed.

Suppose selected residual chords ac and bd cross in cyclic order a,b,c,d. We use their assigned orientations.

**Opposite orientation.** Say ac pays clockwise and bd counterclockwise. Replace both by ab,cd. Every assigned mark stays paid by the prefix property: a's clockwise mark (if assigned to ac) is served by b between a,c; c's clockwise mark by d; b's counterclockwise mark by a; d's counterclockwise mark by c. The other orientation case uses ad,bc. New price sum is at most removed price sum by (K), strictly less for true strictly convex Euclidean distances. Duplicates with already selected edges only decrease the total purchased price. All remaining marks and all forced edges are untouched. Thus in the strictly Kalmanson case this contradicts optimality. In the weak (K) case, among primary-price optima choose one minimizing the total secondary Euclidean length of its chords drawn on any arbitrary fixed strictly convex circle of labels. The same replacement cannot raise primary price, so by optimality the price ties, but strictly decreases secondary length by the strict crossing triangle inequality on that circle (duplicate purchases only lower it). Contradiction to the secondary minimum. Such a minimum exists over finitely many graphs.

**Same orientation.** Reverse cyclic orientation if necessary, so both edges are assigned clockwise. We will show this is already impossible in a primary-price optimum, without using any secondary objective.

If both edges pay two assigned clockwise marks, arc monotonicity in §2 gives the following four STRICT comparisons. ac pays a's clockwise mark, hence b on the same arc after that mark is closer to c than a: d(b,c)<d(a,b). ac pays c's clockwise mark, hence d(a,d)<d(c,d). Likewise bd's b and d clockwise marks imply d(c,d)<d(b,c) and d(a,b)<d(a,d). This is the impossible cycle
    d(b,c)<d(a,b)<d(a,d)<d(c,d)<d(b,c).

Otherwise at least one crossing edge is assigned a single mark. By rotating the names, assume this is ac and its assigned mark is a's clockwise mark. Since b lies between a,c in that direction, b is an eligible helper by the prefix property. The single-mark edge's minimality gives
    d(a,c)≤d(a,b).
For target a, the order b,c,d is the order cut at a. Condition (Q) now gives
    d(a,d)<d(a,c)
(otherwise min(d(a,b),d(a,d))≥d(a,c), contradiction).

If the other crossing edge bd is assigned d's clockwise mark (either alone or as a two-mark edge), arc monotonicity on d→b gives
    d(a,b)<d(a,d),
contradicting d(a,d)<d(a,c)≤d(a,b).

The only remaining case is bd assigned just b's clockwise mark. Then c is an eligible helper for b by the prefix property, so single-mark minimality gives d(b,d)≤d(b,c). For target b, the order c,d,a and (Q) now yield d(b,a)<d(b,d). Meanwhile ac's a-clockwise-mark payment and arc monotonicity give d(b,c)<d(a,b). This implies the impossible chain
    d(b,d)≤d(b,c)<d(a,b)=d(b,a)<d(b,d).
All comparisons permitting possible equality are explicitly weak at the minimality steps; the improvement and (Q) comparisons are strict as required.

Thus no crossing pair can remain (all forced/rim edges are noncrossing with every chord). In the strict case every optimum is already plane; in the weak case the selected secondary-minimum optimum is plane. Since C≥U by definition, C=U.

This proof also illustrates why merely having an individually navigable hull cycle is less informative: the argument needs hereditary target-row strict quasiconcavity and uses it exactly at the single-mark crossing cases.

## 4. Application to actual convex curves and the ellipse threshold

For a strictly convex Euclidean stock, the distances satisfy strict (K) by splitting the two crossing chords at their proper intersection and strict triangle inequality on the side chords. Its condition (Q) is equivalent to every four-site substock's hull graph serving all its ordered rows. In fact if t,u,v,w occur in that cyclic order, on the four-site boundary v's two neighbors are u,w; serving target t strictly is exactly (Q). Every opposite row has that form, and adjacent rows are direct. Conversely (Q) gives an improving boundary neighbor for every wrong source-target pair in every substock by the same split-order triple.

By the preceding sharp Hessian-ratio theorem, any four sites on a common-level strongly convex C² oval with L/μ≤2 have a strictly navigating hull cycle, including the endpoint ratio 2. Thus (Q) holds for the entire finite stock and all the equality conclusions above follow. They also hold for an off-level stock when its strengthened band theorem gives strict navigation on every four-site subset (the subset's separation increases and level spread decreases, so a global admissible effective ratio suffices). For true ellipse stocks of axis ratio≤√2 the equality is unconditional.

The companion near-threshold ellipse-gap packet explicitly constructs six sites of actual squared-axis ratio 2+τ² for arbitrarily small positive τ with unique crossing unrestricted length optimum and strictly longer plane optimum. Hence the upper allowance 2 for universal C=U is sharp. This shows an exact geometric separation for the stated class: at/below threshold all Euclidean length optima are already noncrossing; just above one can have a genuine crossing advantage. The optimum-value computation in the good class is the matching reduction above, not an assumption that the rim cycle itself is length-optimal (it need not be).

## 5. Independent controls

The replay checks exact (Q) and (K), complete true-row versus two-mark equivalence across every incident helper subset, actual nearest-forced edges being rim, at most one residual mark at each vertex, and both exact integer-price matching and full-row optimum/plane optimum. It tests actual generic rational convex stocks including ellipse stocks and other strictly quasiconcave convex samples, plus abstract circular split-distance Kalmanson matrices with weak four-point inequalities. Those abstract matrices are explicitly not claimed Euclidean. For actual physical stocks it independently enumerates residual masks and rigorous outward square-root price intervals for the Euclidean length optimum, verifying it has a plane realization (and in uniquely separated cases is itself uncrossed). The near-threshold negative control uses the previous six-point family and verifies its strict (Q) violation exactly.

Analytical proof above is independent of the finite controls. The threshold concerns universal no-crossing length equality on the described class and the sharp ellipse upper allowance, not the general arbitrary strictly convex residual comparison constant.

Default exact replay: {"asserts":341255,"helperSubsets":41968,"matchingBranches":109,"markDPstates":634,"rowCoverStates":619,"priceControls":44,"physicalStocks":44,"abstractStocks":65,"weakKalmanson":26,"Qchecks":12424,"Kchecks":3106,"prefixChecks":8040,"forcedRim":486,"residualMarks":427,"planeCompare":65,"exactLengthMasks":540672,"nonplaneLengthMasks":277546,"lengthStocks":44,"negativeQ":3}. It includes 24 true ellipse stocks and 20 generic off-oval convex stocks satisfying discrete Q, plus 65 abstract circular Kalmanson distance stocks (26 weak inequality cases), and three exact near-threshold negative controls from the companion family. All 277546 feasible nonplane Euclidean masks are strictly cost-dominated by some plane mask in this finite physical bank.
