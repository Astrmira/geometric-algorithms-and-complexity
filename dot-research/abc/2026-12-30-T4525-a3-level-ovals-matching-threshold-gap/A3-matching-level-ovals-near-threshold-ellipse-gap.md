# A3: exact matching reduction on condition-2 convex level curves, and ellipse crossing premium arbitrarily close above the threshold

## 1. Two distinct results

1. On every smooth compact strictly convex planar oval that is one level curve of a C² function satisfying μI≼∇²f≼LI and L/μ≤2 on its convex neighborhood, the original all-ordered strict Euclidean navigation problem on any finite boundary stock has an exact unrestricted-price algorithm by maximum-weight matching and at most 64 exceptional branches. This includes all ellipse stocks with squared-axis ratio ≤2. Forced nearest edges may be bought first and their paid rows removed. The claim is polynomially many operations for rational nonnegative prices, or a real comparison/arithmetic model for Euclidean edge lengths; it does not resolve exact arbitrary square-root-sum bit-time. It is an unrestricted optimization result, not a proof C=U on this class.
2. For every sufficiently small τ>0, an explicit strictly convex SIX-site stock on a true ellipse of squared-axis ratio κ=2+τ² has U<C for ordinary Euclidean lengths. Thus an ellipse crossing-length premium is possible arbitrarily close ABOVE the precise boundary-navigation threshold sqrt(2) in axis ratio. The same family gives exact optimum witnesses, not just a failing boundary cycle. Its premium ratio tends to one as τ→0; no uniform positive gap above threshold is claimed. In particular universal C=U for all ellipses κ≤2 remains open here.

The first part gives a precise tractable structure for near-round geometric level curves, beyond the earlier circle theorem. The second separates it from true crossing benefits as soon as the earlier strict boundary navigation condition fails.

## 2. From robust hull navigation to strict single-peaked distance and a common far point

By the preceding sharp Hessian-ratio hull-navigation theorem, for any finite sites on this same oval Γ, their convex-hull boundary graph strictly navigates every ordered pair (including at L/μ=2). Fix a target p∈Γ and order the oval continuously starting just after p and ending just before p. For any three distinct ordered intermediate points r,s,t, one must have
    ||s−p|| > min(||r−p||,||t−p||).
Otherwise the true four-site strictly convex stock {p,r,s,t} fails strict navigation on its boundary from s to p, whose two incident neighbors r,t are both not strictly closer. Continuous distance is positive in the open parameter interval and zero at its two p endpoints. The inequality proves its maximum is unique: two distinct peaks would force an intervening point higher than the common maximum. It also proves strict increase before the peak and strict decrease after it (use the unique peak as the third or first point). Thus every target has a single-peaked true boundary distance profile.

The unique farthest-point map F:Γ→Γ is continuous. To see this, for a convergent sequence of target points, compactness of Γ gives convergent subsequences of their farthest points; every such limit is farthest from the limiting target, and uniqueness forces the same limit. F has no fixed point since p itself has zero distance and other boundary points have positive distance. It is surjective: using any periodic continuous circle parametrization, lift F(t) into the unique parameter interval (t,t+1), possible and continuous because F(t)≠t. This lift satisfies Ftilde(t+1)=Ftilde(t)+1, so the intermediate value theorem supplies every residue class in its range.

Consequently for each source s∈Γ there is some common point q∈Γ (not necessarily a station) having s as its UNIQUE farthest point. For every distinct helper u∈Γ,
    ||u−q|| < ||s−q||.
This provides a common strict point for all helper-improvement halfplanes at source s. Since Euclidean improvement is exactly an open halfplane bounded by the perpendicular bisector of s,u, its intersection with a strictly convex oval is one connected boundary arc containing u, excluding s, and containing q. In cyclic order cut at s these are ordinary intervals with a common point q. Therefore paying just the two immediate boundary-neighbor marks at s suffices: a chosen interval paying the earliest station and another paying the latest cover the entire intermediate order by their common intersection. Necessity is immediate. If a two-site stock is considered the two marks coincide and only its forced edge matters.

There is another useful structural fact: for an adjacent target t clockwise from s, the helpers closer to t than s resp. form a contiguous PREFIX of the cyclic stock order starting at that next vertex (and for the other adjacent target a suffix). This follows because the strict distance sublevel to t is a connected open arc and s is one endpoint of its boundary, with t as the next site. It allows certain crossing exchanges; no full noncrossing optimality claim is made.

The two-mark equivalence in this section uses the genuine continuous curve theorem and its farthest-point map, not merely that the boundary cycle happened to navigate one discrete sample.

## 3. Non-rim edges cover at most two marks; at most six exceptions

For any strictly convex planar stock of n≥3, a non-rim chord uv has two nonempty open arcs of vertices. On either arc at most one of its two endpoint marks pointing into that arc can be paid by uv. In fact if both were paid, the first vertex after u along this arc would lie strictly on v's side of the perpendicular bisector and the last vertex before v on u's side, whereas the boundary arc from u to v changes bisector side only once, in the opposite order. With one intermediate vertex the two strict comparisons are directly contradictory. Thus a non-rim chord can pay at most two marks in total.

A rim edge uv always pays the two direct endpoint marks into its empty arc, and at most one extra mark into its other arc, so it can cover at most three. If it pays the extra mark at u towards u's other adjacent neighbor t, then
    ||v−t||<||u−t||
and the cosine law gives
    cos∠tuv > ||u−v||/(2||u−t||)>0.
Therefore u is a strictly acute interior-angle vertex of the convex polygon. A strictly convex polygon has at most three strictly acute interior-angle vertices: each contributes exterior turn >π/2 and total exterior turn is 2π. Thus at most SIX physical rim edges (the two incident to each such vertex) can cover three marks. This is a structural bound for arbitrary convex stocks, not only the above curve class. Distance ties never create an extra strictly paid mark.

A proof that blindly treated adjacent rims as if they had two nonempty arcs would miss these exceptions; the constant-size enumeration below is essential for the stated generality.

## 4. Exact optimization by constant exceptional enumeration and matching

Use any nonnegative rational physical edge prices, or ordinary Euclidean lengths in an exact real comparison/arithmetic model. All edges are undirected purchases. First buy all actually forced nearest-site edges (including ties), and remove every mark they pay. Those rows remain paid. Among the remaining physical edges there are at most six with three original marks. Enumerate every selection/exclusion decision on those edges (at most 2^6=64 branches). Add the selected ones, remove their paid marks, and forbid the unselected exceptional edges. If a remaining mark cannot be paid by any allowed edge, discard this branch.

All remaining ordinary edges cover at most two of the remaining marks. For each such mark m let c_m be the cheapest allowed physical edge paying it. For each pair of distinct marks m,n let c_mn be the cheapest allowed edge paying both, if any. Pick a maximum-weight matching on the remaining mark vertices with pair weight max(0,c_m+c_n−c_mn), treating absent pair edges as absent and negative savings as unnecessary. The exact minimum additional cost of covering the marks is
    Σ_m c_m − maximum matching saving.                       (1)
Every matching yields an actual graph: use one cheapest shared edge for each chosen matched pair and one cheapest single edge for every unmatched mark. A zero-saving matched edge can be omitted from the matching if its shared cost is greater than two singles. If physical edge choices coincide, purchase the union only, which cannot increase cost. This graph covers every mark, hence every ordered row by §2.

Conversely take any feasible graph with the allowed ordinary edges and assign each remaining mark to one purchased edge that pays it. Each edge is assigned at most two marks, so its nonempty assignment blocks partition the marks into singles and pairs. Their total cheapest block cost is at most the total graph price (discard unassigned purchased edges from that sum). The paired blocks form a matching, so their block cost is at least (1), by definition of maximum saving. This proves exact equality and also rules out an apparent discrepancy from duplicate physical edge selections in recovering the graph. The branch's special/forced costs are fixed constants; take the minimum of all feasible branches.

Thus construction of the mark coverage table, constant exceptional enumeration, and weighted general-graph matching give polynomially many operations for rational prices. This holds with arbitrary rational nonnegative edge prices, or under the geometric real cost comparison model for Euclidean length. Comparisons of unrestricted sums of square roots need a separate exact-bit treatment, so polynomial bit complexity for that case is not asserted. The algorithm optimizes UNRESTRICTED undirected graphs; imposing noncrossing is an additional requirement and (1) is not a constrained planar matching theorem.

## 5. Exact six-site crossing premium for κ=2+τ²

Fix small τ>0 rational for concreteness. Set the ellipse semiaxes a=√(2+τ²), b=1. Let five top points A,B,C,D,E have angular positions π/2+t_i on the actual ellipse, where
    tan(t_i/2)=τ x_i/2,
    (x_A,x_B,x_C,x_D,x_E)=(-21/10,-9/5,-3/10,33/20,17/5).
Let bottom point O have angle 3π/2+s with
    tan(s/2)=τ³ k/2,    k=−1/10.
Thus all normalized sphere coordinates are rational functions of τ and the fixed rationals, and the actual squared-axis metric (2+τ²,1) yields exact Euclidean squared distances.

These six distinct points on the ellipse are in strict convex position for all sufficiently small τ, in cyclic order A,B,C,D,E,O. Top-to-top Euclidean chord distances have the asymptotics
    ||i−j||/τ → √2 |x_i−x_j|.
For each top point its squared distance to O has expansion
    ||i−O||² = 4 + τ⁴ F(x_i) + O(τ⁶),
    F(x)=x²−x⁴/4+4kx.
To verify explicitly, t_i=τ x_i+O(τ³), sin² t_i=t_i²−t_i⁴/3+O(t_i⁶), and (1+cos t_i)²=4−2t_i²+5t_i⁴/12+O(t_i⁶). The coefficient of t_i² is a²−2=τ², so its higher expansion error contributes only O(τ⁶). The quartic coefficient is −1/4+O(τ²). The bottom shift s=τ³ k+O(τ⁹) contributes the horizontal cross term 2a² sin t_i sin s=4τ⁴ k x_i+O(τ⁶); remaining vertical and shift-square terms are O(τ⁶). This yields the displayed expansion. For our exact rationals,
    F(A)=0.387975, F(B)=1.3356, F(C)=0.207975,
    F(D)=0.2094984375, F(E)=−23.2084.
All inequalities are strict, most importantly E<C<D<A<B. Thus for sufficiently small positive τ this is the true ordered list of squared distances to O.

The top gaps in normalized unscaled x-coordinate are:
    AB=.3, BC=1.5, CD=1.95, DE=1.75.
The original forced union is exactly W0=AB,BC,DE,EO (count each edge once). Indeed A and B nearest to each other, C nearest B, D and E nearest to each other, and O nearest E by the strict F order. No top point has O as nearest, since all top-top distances are O(τ), while top-O distances approach 2.

## 6. Exact optimal paid graphs (including all rows)

The following four rows, unpaid by W0, have EXACT residual options for sufficiently small τ:
    A→O : AC,AD,AE,AO;
    C→O : CE,CO;
    C→D : CD,CE;
    D→C : DC,DB,DA.
The first two follow from the strict bottom rank order, the latter two from the strict leading one-dimensional top-distance order (bottom helper cannot improve a top-target distance O(τ)). Note the other unpaid top rows C→E and D→A,B are also paid by any of the corresponding side-directed top options. This follows directly from the one-dimensional leading strict comparisons; it is not an assumption the original curve below/above threshold has the mark property. We verify all remaining rows explicitly:
- A's forced B serves all other top targets, by strict leading distances; A→O is paid by one of its listed options.
- B has forced A,C on its left/right, paying all top targets; its bottom target is paid by A or C (both have smaller F).
- C has forced B for A,B, either D/E for top right as above, and C→O paid by E or O.
- D has forced E for its right target, A/B/C option for all left targets, and its bottom target paid by E.
- E has forced D for all other top targets and forced O.
- O has forced E, which is strictly closer to every other top target than O, since E-top distances tend to zero and O-top distances tend to 2.

The witness adding AD and CE is thus feasible. Every additional direct bottom edge has length tending to 2, whereas this residual witness and the plane witness below have residual lengths O(τ); no such bottom edge can occur in an optimum for small τ. Then CE is mandatory by C→O. The only edge sharing A→O with D→C is AD. Without this shared edge, the cheapest respective options are AC and DC, by the strict leading top lengths. Both costs are strictly positive, and the strict Euclidean triangle inequality gives |AD|<|AC|+|CD| since the three distinct ellipse points are noncollinear. In particular unrestricted
    U−W0 = |CE|+|AD|.
These two residual chords properly cross in cyclic order A<C<D<E. No plane graph may contain both. Therefore a plane optimum must substitute separate options for the A and D rows, of total length at least |AC|+|CD|. Adding CE,AC,CD to W0 is a plane solution: all these chords share C where relevant, and all other bought sides are actual rim edges; the above row checks certify feasibility. Hence EXACTLY
    C−W0 = |CE|+|AC|+|CD| > U−W0.
The residual ratio tends to 1 because AC+CD and AD have the same limiting one-dimensional length/τ; the strict difference is from the curved physical triangle inequality for every sufficiently small positive τ. Thus this is an arbitrarily near-above-threshold counterexample, not a claimed large constant lower bound.

The exact threshold for C=U on ALL ellipse stocks remains open here. The earlier sharp Hessian/navigation theorem at κ≤2 does prove every such boundary cycle is feasible, and the matching theorem in this packet gives exact unrestricted prices, but neither alone implies equality with the optimum plane graph.

## 7. Exact independent controls

The replay has two independent parts. It generates genuine rational normalized sphere samples on ellipse metrics with κ≤2 and other acute-rim stress samples, computes their true weighted Euclidean squared comparisons, exhausts all incident helper subsets to verify the full-row vs two-mark equivalence, and compares the constant exceptional enumeration plus matching (implemented by a small exact mark DP) against independent full ordered-row residual covering optima. It tests rational edge prices and integer-rounded true-length prices, without claiming these rounding controls settle arbitrary exact real length comparisons. It also checks the count and actual acute-angle necessity of three-mark rim exceptions.

For the sharp family it uses τ=1/M, rational half-angle coordinates, exact squared metric computations, actual forced union and all rows, and independent full residual-subset enumeration with outward integer square-root cost intervals. It verifies the two distinct exact optimum masks and strict cost premium in each bank, including near-threshold physical examples. The theorem and interval-independent strict analytic constructions are the proof; no floating optimization is used to justify them.

Default exact replay: {"asserts":31984,"markStocks":36,"helperSubsets":18624,"threeMarkEdges":25,"unforcedThree":4,"acuteControls":25,"matchingBranches":80,"markDPstates":430,"rowCoverStates":622,"priceControls":72,"sharpStocks":7,"sharpSubsets":14336,"sharpFeasible":7616,"sharpPlaneFeasible":168,"strictPremium":7,"sharpRows":420}. In particular there are four actual UNFORCED three-mark exceptional edges in the finite controls, exercising the branch enumeration beyond edges already forced. The seven sharp physical ellipse banks go through M=100000 (axis squared ratio 2+10⁻¹⁰), with actual exact real length intervals separating both unique optimum masks.
