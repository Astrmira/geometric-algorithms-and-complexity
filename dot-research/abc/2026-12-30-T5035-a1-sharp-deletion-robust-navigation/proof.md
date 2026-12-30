# A1: sharp deletion-robust Euclidean navigation degree (and a top-k graph primitive)

## 1. Definition and sharp theorem

Fix an actual source x with M other distinct Euclidean stations, λ≥1, and positive integer k. A directed outgoing list at x is k-deletion-robust with λ-sink factor if for EVERY set F of at most k−1 OTHER actual labels (x∉F), and EVERY true real query q, the following holds: if x would be a strict greedy sink after ignoring all outgoing labels in F, then x is λ-approximate nearest in the surviving physical stock ({x}∪other labels)\F. The source must itself survive. A globally k-deletion-robust graph has such a list at every source. The property is about strict greedy after arbitrary label deletion, not just failure of graph edges with targets still present.

When M=0 the degree is zero. For M≥1 let D^{rob}_d(M,k,λ) be the worst, over actual distinct stocks and any source, of the minimum outgoing size satisfying this property. Then:
- d=1: for every finite λ≥1, D^{rob}_1(M,k,λ)=min(M,2k).
- d≥2, λ>1: writing α=1−λ^{-2},
      D^{rob}_d(M,k,λ)
        = Θ_d(min(M, k α^{−(d−1)/2})).
- d≥2, λ=1: D^{rob}_d(M,k,1)=M, already for k=1.

These are sharp local worst-source degree orders/values for deletion robustness, not a bound on how many edges every real stock needs in total. For λ>1 this combines the previous independent A1 sharp all-dimensional Euclidean external-sink theorem with a new peeling upper and genuine directional micro-clone lower. The degree factor k is exactly needed in the worst case. It gives a direct primitive for top-k approximate retrieval without assuming an ordinary λ-single-sink graph is automatically robust to deleting previously returned results.

## 2. General disjoint peeling upper

More generally let B_λ be an upper bound on the ordinary λ-sink outgoing degree at each source on every finite substock in a given class closed under discarding other labels. Construct a list at source x as follows:
1. Keep x and every other actual station not yet placed in the source's list.
2. Construct an ordinary λ-sink list for x in that residual PHYSICAL substock.
3. Append it to the total outgoing list and remove its labels from further rounds. Repeat at most k times, or stop once no other labels remain.
The lists are mutually disjoint; total degree≤min(M,k B_λ). There is no graph edge to x itself. If a nonempty residual universe has an ordinary valid list, that list cannot be empty for finite λ (evaluate at any other actual site with zero optimal distance).

Fix arbitrary permitted F and q, and suppose x is not λ-approximate relative to the surviving stock. Choose a surviving nearest competitor y (necessarily y≠x), so
    ||q−x|| > λ ||q−y||.
If y was selected in any peeling round, its edge is in the union and not deleted since y∉F. It gives strict progress (also for λ=1). If y was never selected, then y remained in the residual physical substock at every round. Every ordinary residual λ-list consequently contains a neighbor strictly closer than x at this same actual q, since x is λ-bad relative to y (and possibly even worse relative to the residual best). If all labels were removed before k rounds, y could not be unselected, so this case necessarily executed all k rounds. These k improving neighbors are distinct. A set F of size≤k−1 cannot delete them all, leaving strict progress. Contradiction to a strict sink. The proof explicitly refuses to use a selected previous target that was actually deleted: y was chosen among surviving labels before the argument.

For Euclidean fixed d≥2 and λ>1 use the preceding sharp degree theorem (A1-sharp-all-dimensional-external-ANN-degree.md) with B_λ=O_d(α^{−(d−1)/2}). It concerns actual geometric stocks, so applying it repeatedly to residual stocks is valid. Construct every source independently; the graph has ≤n min(n−1,kB_λ) directed arcs plus data coordinates. There is no dependence on distance aspect in this ordinary λ-sink graph guarantee, and no asymptotic claim about total preprocessing time.

### 2A. Quantitative contraction variant (separate aspect-dependent model)

If ordinary lists for each residual stock satisfy a λ-sink guarantee for the rule allowing only squared-distance contraction factor κ with λ^{-2}≤κ<1 (so accepted edge has strictly smaller actual distance), the same construction gives deletion-robust contraction-sink lists. In the proof, when a surviving optimal y was itself selected it has squared-distance ratio strictly less than λ^{-2}≤κ; otherwise every residual round gives one κ-certified edge by its contraction-sink guarantee. This applies in particular to the earlier aspect-dependent contraction graph (A1-uniform-greedy-contraction-aspect-tradeoff.md). Since deleting sites only decreases the global max distance or increases the min nonzero distance, residual aspect is no worse. The degree is then at most k times the earlier per-source contraction degree, capped by M. This does not magically make contraction degree aspect-independent.

## 3. One-dimensional exact sharp degree

Translate source to 0. On either side order stations increasingly by their absolute distance from source. A strictly improving set at a real query is entirely on just one side and a prefix of that side (condition u(u−2q)<0). Even if F deletes arbitrary labels, selecting the first min(k, side size) on each side leaves an improving neighbor whenever a surviving strictly closer site exists. If the entire prefix has <k labels they are all selected; otherwise among its first k at least one survives. Thus the graph is deletion-robust EXACT for any query, with degree≤min(M,2k), which is sufficient for all finite λ≥1.

For matching necessity take side counts P=min(M,k) and Q=M−P, each side with exponentially spaced positions ±3^j, j=0,…,count−1. For every one of the first min(k,side count) positions, delete all earlier same-side stations (at most k−1) and query exactly at that surviving station. Every later station on that side is >2 times as far from source along the line, and opposite-side stations are also strictly farther from query than the source. Thus the target itself is the unique strict improvement and is the zero-distance nearest station. Any finite λ requires its edge. The total required degree is min(M,2k). This also accounts for k>M without invoking unavailable deleted labels.

## 4. Genuine high-dimensional lower for λ>1

Work with source 0 and unit candidate directions. Set α=1−λ^{-2}∈(0,1) and set the true query scalar
    τ=(1+α)/2 = 1−1/(2λ²).
For a unit direction u, its own query q=τ u makes that point strictly λ-good relative to source:
    ||q|| = τ > λ(1−τ) = λ||q−u||,
because τ/(1−τ)=2λ²−1>λ for λ>1. For another unit direction v to give any strict improvement at this query it must satisfy
    2τ u·v>1  iff  u·v>1/(1+α).
Take a genuine sphere packing of g0=Ω_d(α^{−(d−1)/2}) directions such that pairwise chords exceed, say, 2sqrt(α) when α is sufficiently small. It is enough to take a single direction for larger α, preserving a sufficiently small constant depending only on d. For small α, existence can be seen without a sphere theorem: use the rational stereographic parameterization
    u(z)=(2z,1−||z||²)/(1+||z||²), z∈R^{d−1}
on a fixed small cube. The chord length between two images is
    2||z−z'||/sqrt[(1+||z||²)(1+||z'||²)].
A regular parameter grid of suitably large constant·sqrt(α) spacing, with rational nearby coordinates preserving all strict gaps, yields the claimed count and separation. Its distinct directions have u·v<1−2α<1/(1+α), so all foreign directions strictly fail to improve at each own query. These are genuine Euclidean comparisons, not abstract disjoint sets.

For 1≤k≤M choose g=min(floor(M/k),g0) of these direction centers. Near each center place at least k distinct actual unit-sphere labels within a sufficiently small neighborhood. Put any extra labels into the same neighborhoods (one neighborhood is sufficient), maintaining distinctness. By continuity of finitely many original strict inequalities, every own-group label remains strictly λ-good relative to source at its group's actual query τu, and every foreign-group label remains strictly non-improving. This simultaneous perturbation is possible because the thresholds above are separated strictly.

Any robust outgoing list must contain at least k labels from every group. If it contains fewer, take F to consist exactly of its selected labels in that group (at most k−1). Source remains present, and at least one true target in the group survives. The source is still strictly λ-bad relative to this target, but every undeleted outgoing label comes from another group and gives no strict improvement. Contradiction. Hence degree≥kg = Ω_d(min(M,kα^{−(d−1)/2})), using floor(M/k)≥M/(2k). This is a finite stock of actual distinct physical labels, and supports arbitrary M and k rather than just full packing sizes. For k>M, remove all labels other than a single target (at most M−1<k); query exactly at that individual target. Necessity of every edge gives degree M.

For λ=1 and d≥2 use any M distinct rational unit directions, no fixed packing spacing needed. For each u_i choose a radial query τ_i u_i with τ_i just above 1/2: own direction strictly improves, and by finite positive angular separation every other direction fails to improve (choose τ_i small enough that 2τ_i u_i·u_j<1 for all j≠i). Thus all M edges necessary already with no deletions, and the complete list is sufficient after any deletions. This shows why the approximate upper depends on λ−1 and cannot have a finite α=0 limit smaller than M.

## 5. Real top-k implication (entry and cache costs developed separately)

Given a globally k-deletion-robust λ graph, obtain k distinct approximate results for q by iterating: choose an actual surviving entry, follow strict greedy on the remaining graph, output its sink, and delete ONLY that returned label before the next iteration. At iteration j≤k, F has size j−1, the chosen starting source is surviving, and all transitions ignore deleted neighbors. The λ-sink guarantee applies to the remaining graph. Since deleting j−1 labels cannot remove all first j original closest stations, the j-th returned distance is at most λ r_j(q), where r_j is the j-th true original order statistic. For the sorted list of all k returned distances the same pointwise factor holds, because the first j returned labels already have distances≤λr_j. This is simultaneous rank-wise approximation, not merely an upper bound on the farthest result. The method requires a valid surviving entry at each iteration; starting the next search at the just-deleted result would invalidate the argument. A shared list of at least k actual anchors, from which one chooses the nearest surviving one, is a simple valid policy. The sharper multihit entry and cached cost are independent subsequent results. A top-k margin seed set from the preceding theorem can also give surviving margin seeds, but by itself does not certify rank-wise graph retrieval without deletion robustness.

## 6. Independent real controls

Native replay uses four actual 2D/3D stocks. For each of the 26 physical source rows, reconstruct all nonempty actual closer traces by strict Fourier–Motzkin feasibility, with exact rational witness queries and physical distance comparisons. For exact λ=1 graph rows the minimum robust condition can independently be characterized as
    |outgoing∩improving_range| ≥ min(k, |improving_range|)
for every true range. Necessity follows by deleting all chosen improving labels when fewer than both k and the range size are selected, leaving a true improvement. Sufficiency follows because either all improving labels were selected or k were selected and not all may be deleted. This characterization is used ONLY as a brute finite control of the general peeling proof; ultimate topology/algorithm does not require enumerating all ranges. For k=1..4 independently test peeling exact residual lists, all subset candidate minima, and all permitted deletion masks. For each actual range, any surviving improving label implies an undeleted selected improving label. Totals 1254 exact FM systems, 593 nonempty actual source traces, 172 independent peeling lists, 10262 candidate masks, 1596 deletion masks, 37498 actual deletion rows.

Independent true lower stocks use integer-rational stereographic grids and rational λ²=1/(1−1/L²), L∈{4,8,16}, dimensions 2,3,4 and clone counts k∈{1,2,3}. For every actual unit-sphere clone compare exactly at each real query τu_j, using denominator-cleared integer dot products; all foreign comparisons are strict non-improvement, all own-group labels strictly λ-good. Perturbations are explicit rational parameter offsets sufficiently below the gaps. Check every sub-k hypothetical chosen group-label deletion leaves a surviving true target; count 27 banks, 1941 group directions, 3360 actual distinct clone labels, 833889 strict foreign comparisons, 3360 own λ-bad checks, 5743 group deletion controls. Separate exact line banks for M=1..14,k=1..M+1 independently replay all forced true targets under their actual deletion sets (119 banks, 917 forced labels). Overall 1202822 assertions. These finite controls are actual geometric stocks and exact arithmetic, separate from the unconditional geometric theorem.
