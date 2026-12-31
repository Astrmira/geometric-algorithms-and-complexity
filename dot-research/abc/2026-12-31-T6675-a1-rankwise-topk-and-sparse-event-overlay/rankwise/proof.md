# A1: same-index rankwise approximate k-nearest SET without scoring all returned labels

## 1. Stronger guarantee, and prior art distinction

This is a consequence of the separately frozen weak top-k event-gap query construction, with the stronger parameter choice integer A≥max(256,ceil(64+64/ε)). Continue to use λ=2 for the arbitrary-start seed route, M=2A+4 and c=16/A. No query algorithm changes are necessary.

Let r_j be the true jth-smallest distance from the query q to the n distinct actual stock points. Let U be the set of k distinct labels returned by the weak top-k construction, and write d*_j for the jth-smallest of the actual distances of U to q (ties allowed). Then
    r_j ≤ d*_j ≤ [A/(A−64)] r_j ≤ (1+ε)r_j     for every 1≤j≤k.
The lower bound is inherent because U is a subset of the stock. The theorem concerns the distance order statistics of the returned **set**, not its emission order. It retains O_{d,ε}(log(n+2)) actual query-to-label distance evaluations, O_{d,ε}(log²(n+2)+k) index/output operations, and O_{d,ε}(n) storage of the same weighted interval graph and child prefix arrays. If a distance-ranked output or exact scores are desired, calculate the k returned distances and sort them, adding at most k real score evaluations and O(k log(k+2)) operations. In this way the usual rankwise guarantee for a returned sorted sequence is also available, but not at the no-output-score bound.

Classical approximate k-nearest search with rankwise accuracy has existed for decades. See Sunil Arya, David M. Mount, Nathan S. Netanyahu, Ruth Silverman and Angela Y. Wu, *An Optimal Algorithm for Approximate Nearest Neighbor Searching in Fixed Dimensions*, JACM 45(6), 891–923 (1998), DOI [10.1145/293347.293348](https://doi.org/10.1145/293347.293348), [primary PDF](https://cse.hkust.edu.hk/faculty/arya/pub/JACM.pdf). Its §5 defines rankwise approximate output sequences and analyzes a BBD-tree priority search, with an additional O(kd log n) time beyond its single ANN search, maintaining scored candidates in distance order. The present result does NOT claim to introduce rankwise approximate KNN, nor a universal superiority over existing nearest-neighbor data structures. Its additional feature is that, for the already constructed actual weighted navigation graph and for an unordered returned set, the rankwise certificate is established without accessing all k output vectors for actual distances. Cover-tree and navigating-net literature already provides other hierarchical proximity methods; the proof here is specifically about the existing full-band event index. No growing-dimensional runtime or empirical claim is made.

## 2. Main stratum: all sufficiently early actual labels are included

Use the notation of the weak top-k proof. After one true 2-approximate nearest seed and event count bisection, let i be the preceding NO index and i+1 the adjacent YES index. The two endpoint implications give
    r_k > t_i/c,    r_k ≤ t_{i+1}/c + 4t_{i+1}.
The final query enumerates every actual N_i center within R_{i+1}+5t_{i+1} of q. In particular every original point with distance at most r_k has its N_i cluster center among those enumerated, because its cluster displacement is at most 2t_i and t_i≤t_{i+1}/2. This center-completeness property is essential; it was proved by the preceding physical pre-event separation and live-band argument, not assumed for an abstract search graph.

The actual selected centers are processed in nondecreasing true center-to-q distance. Each center's full physical cluster is emitted unless it is the last center and only a subset of that cluster remains necessary to reach k labels. Let m be the exact query distance of this last selected center. Any arbitrary tie order and any arbitrary truncation of its last cluster are allowed. All k returned points are within m+2t_i of q, so by the definition of r_k,
    r_k ≤ m+2t_i,  hence m≥r_k−2t_i.                    (1)
Now fix any original point p with true distance
    ||p−q|| < r_k−4t_i.
Its true cluster center has distance at most ||p−q||+2t_i<r_k−2t_i≤m. It is one of the enumerated centers by the completeness argument. Its center is **strictly** before the last center's score, regardless of ties among the last-center score competitors; consequently its entire cluster was emitted. This proves every such p belongs to U. The strict cutoff matters: we do not claim inclusion at equality, so partial final clusters and tied centers cannot invalidate the assertion.

Since the stock points are distinct, a zero-distance label is unique. In the main stratum r_k>t_i/c and c≤1/16 imply r_k−4t_i>0 (unless r_k=0, already handled before count bisection). Thus every original zero-distance label is included, and ties among all positive distances are covered by the same strict-prefix argument.

## 3. Rankwise inequality in the main stratum

If r_j<r_k−4t_i, all original labels at distance ≤r_j are included by §2, including all ties at that r_j. The jth distance of the output set is then exactly r_j. This conclusion includes r_j=0.

Otherwise r_j≥r_k−4t_i>0. The previous weak query proof established, for the jth emitted label in cluster order, d_out(j)≤r_j+4t_i, because at least j original points of distance ≤r_j have included centers at distance ≤r_j+2t_i. Sorting the output vector of distances can only preserve or improve this additive rank bound: for each j the first j emitted points all have distance at most r_j+4t_i (because r_1,...,r_j are nondecreasing), so the jth sorted distance is at most that value. Therefore
    d*_j / r_j ≤ 1+4t_i/r_j ≤ 1+4t_i/(r_k−4t_i).
Use t_i<c r_k to bound the final ratio by 1+4c/(1−4c)=A/(A−64). For t_i=0 the additive error vanishes and all ranks are exact. Keeping the equality case in this second branch avoids all boundary ambiguities.

The parameter choice A≥64+64/ε gives 64/(A−64)≤ε. Hence all sorted output distance ranks satisfy the required multiplicative bound, without the algorithm actually evaluating their scores.

## 4. Final event NO and trivial cases

If the test at the final root event t_h is NO, then r_k>R_h=t_h/c. The entire stock diameter Δ≤4t_h=4cR_h by the root covering radius. Since r_k≤r_1+Δ, we have
    r_1≥r_k−Δ>R_h−Δ≥(1−4c)R_h>0.
Every returned label, even from an arbitrary choice of k original labels used in this branch, has distance at most
    r_1+Δ ≤ r_1 [1+4c/(1−4c)] ≤ [A/(A−64)]r_j
for every j. Thus the same rankwise set guarantee holds. This does not claim exact ordering or exact rank retrieval when the query is far from the stock. For n=1 the only answer is exact. For k=1 and a true zero-distance 2-ANN seed the singleton output is exact. Together with §3, including its r_j=0 argument even when k>1, these cases cover all allowed inputs. The count predicate need not itself be monotone, only the maintained known NO and YES endpoints of the gap search; that algorithm is unchanged.

## 5. Independent controls and actual nonexact witness

The native replay augments the weak top-k true geometric reference with a nine-bank actual stock suite (adds a three-site strict nonexact edge case), more external line queries, and the following exact checks:
- each output label set remains distinct and exactly size k;
- every original point satisfying the strict early cutoff d<r_k−4t_i is included; the cutoff is checked by a signed squared inequality with exact rational squared lengths;
- each rank with r_j below that cutoff is exactly correct, and each zero rank is exactly zero;
- every sorted returned distance satisfies (A−64)² (d*_j)² ≤ A² r_j²;
- the prior weak radius certificate and main-case additive emitted-order certificate are independently still checked.

The run has 9 banks, 173 actual points, 70 events, 911 queries and 5,439 top-k requests, including 290 tied-distance queries and 790 tied-rank requests. It checks 55,561 actual sorted ranks, 34,357 strict early label inclusions and exact early ranks, 1,412 zero ranks, 1,433 genuinely partial final clusters, 736 center-score ties at the selected cutoff, 310 squared event gaps >2^64 with nonzero low scale, and 525 final-event NO cases. All true distance certificates pass. There are 8,653 sorted ranks where the returned distance is not the exact nearest-distance rank; this is deliberately an approximation theorem. For instance, at q=(100,0) on the 5×5 integer grid with A=256 and k=1, the replay's seed is label 17 and its output label 24 is (4,4), with squared distance 9232, while the nearest point (4,0) has squared distance 9216. The recorded actual nonexact witness is in data.json. It checks the claimed approximation, not global exactness.

Only the score-request path participates in the algorithmic distance-evaluation count. Sorting true output distances, scanning early-label inclusion and evaluating the reference full squared-distance array are independent audit operations, not work charged to generating the unordered set. True coordinate bit complexity and production performance are not claimed.

Files: proof.md, replay.js, data.json. This package strengthens the weak top-k guarantee to a rankwise set certificate solely by the strict early-cluster inclusion observation and a slightly larger fixed A; it is not a claim that the unsorted emitted labels already satisfy a multiplicative per-position guarantee.
