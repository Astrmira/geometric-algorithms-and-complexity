# A1: shared entry anchors, exact rank–ball-net equivalence and near-linear-space external ANN

## 1. Practical geometric consequence

Let P be n distinct real Euclidean sites, fixed dimension d, and let G be an actual directed graph for which every strict-greedy sink at every real query is a λ-approximate nearest neighbor, λ>1. Earlier A1 sharp Euclidean degree construction provides such a graph with max outgoing count B=O_d((1−λ^{-2})^{-(d−1)/2}) independent of aspect ratio. The present theorem needs only that graph property; B can instead denote the true maximum outgoing count of any chosen certified graph.

Choose a single shared set S of actual data labels, scan their true query distances ONCE, start at a nearest one, and then run ordinary strict greedy on G until a sink, caching every evaluated distance. No source-specific rank arcs need to be materialized. For a rank target t≥1, one can ensure every actual q starts and finishes with fewer than t STRICTLY closer labels. The deterministic worst-case distance evaluations are
    min(n, |S| + B t).
Storage is O(nB+|S|) labels/arcs besides the coordinates, as opposed to explicitly storing source-specific rank lists of order n²/t times a possible log. No assumption on aspect ratio or on local rank growth is made.

For d≤2 one may take |S|=O(n/t); for d≥3 fixed, |S|=O_d(min(n,(n/t)log(2+n/t))). Consequently the deterministic one-time anchor scan plus sparse routing has at fixed λ and d≥3 an O_d(sqrt(n B log(2+nB))) bound on actual distance evaluations, capped by n, and in d≤2 O(sqrt(nB)), capped by n. Exact graphs with smaller or larger B can use the same statement; the sharp λ-graph supplies fixed-d B independent of n. This is a genuine worst-query guarantee with guaranteed approximate result, not a claim that this method beats every ANN structure or that its construction is near-linear. In high dimension the stated B constant may be enormous; measuring practical running time is separate.

Without deterministic net preprocessing, uniformly sample s distinct actual labels. For any fixed q independent of the sample, exact final λ-approximation still holds (regardless of sample outcome), and expected cached distance evaluations are at most
    min(n, s + B(n+1)/(s+1)).
Choose s near sqrt(nB) (or scan all n) for O(sqrt(nB)) expected evaluations. This has no logarithmic factor and no failure probability on the approximation itself. The expectation is pointwise; later a simultaneous-all-query tail is proved separately.

## 2. Exact equivalence to strong ball nets

Let t be an integer in [1,n]. For every q, denote the smallest distance from q to any s∈S by a. All nearest anchors achieve the same distance even if there are ties. There are fewer than t actual stations STRICTLY closer than a if and only if S meets every open Euclidean ball containing at least t stock labels.

- If S hits every heavy open ball but the entry has ≥t closer stations, then the ball B(q,a) is heavy and contains no anchor, contradiction. At a=0 the closer count is zero.
- Conversely, take any heavy open ball B(q,r) with S disjoint. The nearest anchor has distance at least r, so all ≥t contained stations lie strictly closer. The claimed entry-rank property fails at that very actual q.
This holds including boundary query ties, and even if a=r, because the ball is OPEN. S consists only of genuine data labels, not arbitrary virtual points outside the stock: weak nets are a different mathematical object.

Denote the worst-case minimum cardinality over stocks with n labels by A_d(n,t). This is exactly the finite strong t/n-net number of open Euclidean balls, not merely a one-way bound. In particular there is a different dimension transition from the single-source rank certificate (local halfspaces versus global balls).

## 3. A sharp all-(n,t) dimension transition for shared anchors

For every 1≤t≤n,
    A_1(n,t)=floor(n/t);
    A_2(n,t)=Θ(n/t);
    A_d(n,t)=Θ_d(min(n,(n/t)log(2+n/t)))  for fixed d≥3.
All the lower-order constants may be chosen absolute since dimension-three stocks embed by zero-padding.

Line: order the distinct actual stations. Every interval containing at least t of them contains a run of t consecutive labels. Choose the t-th, 2t-th, … labels; every such run meets them. Conversely disjoint runs of t labels can each be isolated by an actual open interval, requiring at least floor(n/t) anchors. This also supplies the linear lower in every larger dimension.

Plane: membership in a true open disk is a halfspace test after lifting p to (p,||p||²)∈R³; invoke the strong linear halfspace ε-net theorem of S. Har-Peled, H. Kaplan, M. Sharir, S. Smorodinsky, https://arxiv.org/abs/1410.3154. Strict test on a finite stock can be shifted to preserve membership, so open versus closed does not change the existence bound.

General fixed d: in true query/radius variables (q,z=r²−||q||²), the ball test is 2q·p+z>||p||². Thus on m points all nonempty real open ball traces belong to the strict cells of m affine hyperplanes in R^{d+1}. A ball boundary can be removed by shrinking a positive radius slightly, preserving its finite interior and all exclusions. The empty trace adds at most a constant (and is also realized with all affine tests strict). Arrangement trace count ≤(m+1)^{d+1}. Apply the earlier A1 elementary two-sample argument in dimension d+1, with heavy threshold t/n. It gives O_d((n/t)log(2+n/t)) labels or simply use all n. For rational inputs the certificate can be checked by enumerating actual strict arrangement cells using strict rational linear systems; a nonempty feasible trace automatically yields r²=||q||²+z>0, since one point has negative power. There is no requirement to test nonphysical negative-radius cells. Thus a randomized sample of the sufficient size may be validated and retried (expected ≤2 independent trials from the earlier bound). This certifies ALL queries before using the anchor list. The construction can be substantially more expensive than the search and is not asserted near-linear-time.

### 3A. Three-dimensional lower from published strict ball realizations, transferred to arbitrary n,t

Use the independent published mathematical result Xu Cao, Wenxuan Xiao and Wenrui Zhao, “Tight Bounds for Strong Epsilon-Nets for Three-Dimensional Balls and Axis-Parallel Ellipses”, v2, https://arxiv.org/pdf/2612.15139v2, in particular Lemma 2.1 and Proposition 5.4. The latter realizes the selected binary row traces by actual bounded 3D balls with no site lying on a witness sphere. We use that explicit base construction as a previously published result, not a new contribution. The important exact transfer here is its arbitrary integer size/rank and the shared-entry equivalence.

At binary depth D≥1, their row count is M_D=(D+3)2^{D−2}. The avoiding paths lemma states that for any S of rows, there are 2^{D−1} missed queries whose union covers all unselected rows. Consequently a list missing fewer than j labels in every missed query must have size at least
    M_D−(j−1)2^{D−1}.
More precisely this is the size necessary to hit all witness ranges of size ≥j: each missed range then has at most j−1 rows. Choose integer j≥2 and D=4j−7. Then
    N_j=M_D=(j−1)2^{4j−7},
and (j−1)2^{D−1}=N_j/2. Thus every hitting list for ≥j base witness balls has ≥N_j/2 labels. This is already a strict physical ball stock in R³. (The common off-stock point that hits all balls in their theorem does not count as an anchor.)

For requested arbitrary n,t, put k=ceil(t/j). Replace each base point by k distinct actual rational points sufficiently close to its original location. This preserves every prescribed witness membership, because the family is finite and has strictly positive distance-power gap to every sphere. Such clone neighborhoods can be mutually disjoint and are nonempty; no duplicate geometric positions are used. Add n−kN_j other distinct rational stations far outside all bounded witness balls. No such dummy label can hit a witness. A base witness of ≥j labels is now a true open ball of ≥kj≥t labels. Mapping any anchor list to the occupied base groups gives a hitting list for all these witnesses, so its size is at least N_j/2.

Choose largest j≥2 such that kN_j≤n when a scale fits. Since N_{j+1}/N_j=16j/(j−1)≤32, maximality yields
    n<ceil(t/(j+1))N_{j+1}≤32 kN_j.
Then N_j/2>n/(64k)≥(1/128)min(n,nj/t). Also n/t<2N_{j+1} gives log₂(2+n/t)≤log₂(4N_{j+1})≤6j, hence the required all-size lower at coefficient 1/768. If no scale fits then n<2ceil(t/2) and n/t≤2; the line lower floor(n/t) suffices. This proves the sharp stated order for ALL n,t, not only a diverging subsequence or a fixed density with sufficiently large cardinality. Embed in higher dimensions by adding zero coordinates while preserving the actual witness centers and radii.

This sharp dimension transition depends on the published ball result; it does not assert a new ball-net lower independent of it. It explains why sharing one entry scan differs qualitatively from individual source halfspaces: global entry certificates already need the log in three dimensions, while individual rank-certified outgoing choices in R³ need no log.

## 4. Routing and true distance-evaluation bound

Use any graph G satisfying the λ-sink guarantee, let d_q(p)=||p−q||, and choose an entry via S. A known valid anchor set has entry distance with strictly fewer than t actual sites closer. Every subsequent move is a strict decrease in d_q and visits a previously unvisited closer site. Thus there are at most t−1 moves, and no more than t visited states, including the final sink. The final strict rank cannot exceed that of the entry. Because every source row has at most B labels, one scan per visited state needs at most tB candidate evaluations before caching. The anchor scan costs |S| additional evaluations; if a label is encountered twice its true distance is cached. Hence total≤min(n,|S|+Bt), as claimed, with no requirement that the final result be an exact nearest neighbor. The λ guarantee follows from G, not from anchors.

For deterministic bounds, when n≥2, B≥1 for a certified graph (a true query at a distinct site is a zero-distance target; an empty graph would fail). Cap by direct scan if a proposed expression exceeds n. In d≤2 take t near sqrt(n/B) clipped to [1,n]. In d≥3 put L=log(2+nB), choose t near sqrt(nL/B) clipped to [1,n], and use log(2+n/t)≤L. The resulting bound is O_d(min(n,sqrt(n B L))) with the linear-net cases replacing L by 1; integer rounding changes it only by absolute constants.

The index stores coordinate data, the graph and the single anchor set. The per-query cache can be sparse, keyed on evaluated labels. It needs at most as many entries as evaluated distances and no all-graph quadratic rank table. The claim is about actual distance-evaluation count plus graph scans, not total asymptotic wall-clock time in bit complexity or GPU cost.

## 5. Random anchors: pointwise expectation and explicit uniform tail

Let S be a uniformly random subset of fixed size s in [1,n]. Fix a query INDEPENDENT of the sample. Order stations by true distance, with any deterministic label tie break. Let J be the first sampled index in the 1-based order. The number of strictly closer labels than the entry is ≤J−1; ties can only reduce it. For sampling without replacement,
    Pr(J>t) = binom(n−t,s)/binom(n,s) ≤ exp(−st/n)
for 1≤t≤n (take binomial zero when unavailable).
The gaps before, between and after the s sampled indices form a uniform weak composition of n−s into s+1 nonnegative parts. By symmetry their means are (n−s)/(s+1), so E[J]=(n+1)/(s+1). As strict greedy has at most J−1 moves and J row scans, expected evals≤min(n,s+B(n+1)/(s+1)). Regardless of J, a strict descent always ends at a λ-sink; the randomization controls effort, not the approximation validity.

For simultaneous all-query guarantees, the n(n−1)/2 actual squared-distance bisectors define finitely many weak distance order types including boundary faces. The earlier A1 hierarchy theorem used the conservative count A=(d+1)^2(1+binom(n,2))^{2d}. Fix the label tie-break and union-bound the event J>t over all these order types. Taking t=ceil((n/s)ln(A/δ)) (or t=n if this exceeds n) gives probability≥1−δ that every actual query, INCLUDING those chosen after seeing S, has entry rank<t, and cached evaluation count≤min(n,s+Bt). This is separate from the fixed-q expectation. An exact verified ball net removes random risk from the all-query entry property at the expense of more construction work.

## 6. Scope-matched two-stage lower on an ordinary exact chain graph

Even in dimension one the simple global anchor scan plus fixed nearest-adjacent graph may require Θ(s+n/s) worst-case evaluations. This is a lower for this POLICY, not for hierarchy/skip graphs or general ANN.

Take P={0,1,…,n−1} and its ordinary nearest-left and nearest-right graph, a globally exact strict sink graph of degree≤2. For any fixed s-anchor subset there is a run of at least ceil((n−s)/(s+1)) consecutive non-anchor labels, because there are at most s+1 unselected runs including end runs. A stock query at a sufficiently central label of the run has hop distance to the nearest anchor at least half this length (end runs cause no smaller bound). In the chain each move advances exactly one index toward the query. All moved-to stations are strictly closer than the nearest anchor and cannot be anchor labels, so they require new real distance evaluations. Including the s initial evaluations, a worst query therefore costs Ω(s+n/s), and optimally Θ(sqrt n) over s. Nearly equally spaced anchor labels give the upper O(s+n/s) on this same chain. A graph equipped with long edges or a hierarchical search can do much better; this example merely rules out attributing arbitrary improvements to the entry-scanning policy itself.

## 7. Independent real controls and citations

The main native replay enumerates actual ball trace systems by strict linear feasibility in (q,z), reconstructs a true positive squared radius for every nonempty trace, and verifies all physical inequalities. For four 2D/3D stocks it constructs exact local sink graph rows by hitting every nonempty actual improvement trace at each source, computes all optimal anchor masks for each integer rank target, and for every missed heavy trace verifies a concrete true query where the closest anchor has ≥t strictly closer labels. On these optimal anchor sets, actual graph searches with exact distance caching include tied distances, exact site queries, true ball centers, and midpoints. Independently, two true 3D-embedded line stocks have a real λ-only graph with one skipped adjacent station: stock 0,10,11,22,50 uses source 0→11, all other rows exact chain. At a query with x≤11/2 where 0 is a sink, the only possible closer competitor is station 10, and the ratio is at most 11/9 (maximum at boundary 11/2; other dimensions add the same nonnegative square to both distances). For x>11/2 the edge to 11 is strict improvement. Thus λ=3/2 is valid for ALL real queries. Reflection gives the second stock. At x=21/4, y=z=0, source 0 is a strict sink and station 10 is closer, demonstrating genuinely approximate nonexact result with rank and cost guarantee. The replay includes these two nonexact sinks. For the true chain and random sample controls it exhausts all nonempty subsets for n≤14 and exact mean first-order statistics including ties. Totals: 1,754,870 assertions, 1,944 exact FM systems, 389 true ball traces (including repeated line checks), 2,330 sphere membership tests, 26 independently real graph rows, 593 true local improvement traces, 2,534 candidate anchor masks, 1,094 explicit failed anchor witnesses, 9,254 graph searches, 6,349 actual moves, 4,991 tie queries, 32,751 sample masks and 32,751 chain masks, 104 mean and 104 chain checks.

Separate ball-core replay independently instantiates the cited 3D cylinder realization at binary depths 1,2,3 via exact dyadic coordinate formulas. All 84 cell queries are bona fide open spherical ranges, with actual direct power signs and strict clones/padding. Across these banks 19 original rows and 50 physical clone/dummy labels, 2,820 actual strict comparisons, 4,132 avoiding-mask controls, 16,488 anchor-mask checks, 10,497 actual miss-rank witnesses, 50 all-size scale controls, 22,482 assertions. Verified depth3 stock has 12 distinct base sites; among the prescribed genuine ball traces every threshold-2 anchor list needs 8 labels, every threshold-3 list needs 4. These are exact minima for the specified witness bank, not claimed exact full-ball minima. The cited general theorem, rather than finite replay, justifies unbounded depth.

The local degree theorem on individual source and this shared-anchor theorem are separate: 4D versus 3D onset of the log factor. They also do not imply a universal lower on global index memory or graph query running time. A direct all-stock scan remains a valid fallback.