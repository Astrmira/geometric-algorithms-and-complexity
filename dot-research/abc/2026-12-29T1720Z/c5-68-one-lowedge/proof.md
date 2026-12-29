# C5: 68-pair equality with eight degree-six lows cannot have only one low edge

**Scope.** We work with a strict general-position sixteen-point stock in three-dimensional Euclidean space, using true exact ball traces. A safe five-set is one containing no true exact triple. Assume there is no safe five-set. Let H be the simple missing-pair graph: uv∈H precisely when {u,v} is not a true exact pair. In the 68-true-pair equality case, H has 52 edges. This note eliminates the specific degree profile with eight degree-six vertices L and eight degree-seven vertices R in which H[L] has just one edge. Together with the earlier independent-low-eight exclusion, it follows that H[L] has at least two edges in this profile. It does not eliminate other profiles or settle H(16,3).

## Three necessary geometric rules

These are prior C5 proved necessities for a no-safe-five stock (the exactly-one strengthening is in abc-c5-common5-exactly-one-proof.md, and its prior equality application is abc-c5-68-independent-low-eight-v2-proof.md).

1. For every pair of labels p,q, its common H-neighborhood N_H(p)∩N_H(q) has at most five members and induces a matching, i.e. every member has induced H-degree at most one. When the common neighborhood has exactly five members, the matching has exactly one edge. For clarity, the latter is the new geometric strengthening, rather than merely an upper bound on matching size. Here only its established strict GP form is needed.
2. A triple p,q,k with at least two distinct common H-neighbors r,s must be a true exact triple. In the five-set {p,q,k,r,s}, every other triple has at most one true pair and cannot be true because every true triple contains at least two true pairs.
3. A missing pair pq can be completed to true exact triples by at most three distinct labels k. Hence if pq∈H and four distinct k each see two common H-neighbors of p,q, the stock is impossible.

Only these necessities will be used below; the auxiliary graphs are not claimed geometrically realizable.

## Reduction to eight columns

Label the unique low edge 01. Each of low labels 0,1 has five H-neighbors on the eight high columns R={0,...,7}; its omitted high-column set therefore has size three. The remaining six low labels have six high neighbors each and omit two columns each. Those six omitted pairs are distinct: identical pairs give six common neighbors, contrary to Rule 1. Relabel high columns and interchange the two matched low labels if necessary so their omission masks are T1={0,1,2}, T2 one of {3,4,5}, {0,3,4}, {0,1,3}, {0,1,2}, corresponding to all four possible intersection sizes 0,1,2,3. This normalization is exhaustive because the two subsets have equal size three and the only invariant of an ordered pair of subsets under column permutations is intersection size. The other six low labels can be ordered by their omitted pairs without loss.

Let D be the simple six-edge graph of the six remaining omitted pairs on R. For each high column v, put d(v)=deg_D(v)+1_{v∈T1}+1_{v∈T2}. It sees 8−d(v) low H-neighbors and has total H-degree seven. Thus the induced high graph J=H[R] has degree deg_J(v)=d(v)−1. In particular d(v)≥1, and sum_v d(v)=18, so J has five edges. Conversely every graph with the prescribed profile and one low edge is represented by one of these four normalized T1,T2 cases, one of the C(28,6)=376740 choices of D, and a five-edge simple J with precisely the indicated degree list.

For two low rows i,j with omission sets O_i,O_j, their common high H-neighborhood is C=R\(O_i∪O_j). No extra low common neighbor exists because H[L] is a single edge. Apply Rule 1 on J[C]: reject if |C|>5, any degree exceeds one, or |C|=5 and J[C] does not have exactly one edge.

For each high J-edge uv, determine for each k∈R\{u,v} how many low rows see all three u,v,k in H. Calling it t, these are precisely the omission sets disjoint from {u,v,k}. If t≥2, Rule 2 forces uvk true. Rule 3 permits at most three such k. Thus reject whenever the count over k is at least four. This test deliberately ignores possible additional forcing from high common neighbors or low completions, so it is only a necessary condition, entirely safe for exclusion.

## Complete finite elimination and two independent replays

First exhaustive procedure enumerates the C(28,5)=98280 high graphs J once, groups by their labeled degree vectors, and loops over all four × C(28,6) choices of D. For each D form its required J degrees, visit every graph in that degree bucket, and apply the low-pair rule followed by the high-edge completion capacity. All integer operations use eight- or sixteen-bit incidence masks. The final verification tests the entire H common-neighborhood rule. Additional forced-triple and five-set filters in the first implementation are logically sound but never reached.

The second procedure reverses the construction order. It builds a degree index of all C(28,6) possible D edge masks and loops over all high J five-edge graphs first. For each normalized T2, reconstruct D's required degree vector from deg_J(v)+1−1_{v∈T1}−1_{v∈T2}, discarding a negative degree or absent bucket. Its completion counts use independent inclusion-exclusion, not row-mask intersection:
\[
 t_{uvk}=6-\deg_D(u)-\deg_D(v)-\deg_D(k)
 +\mathbf1_{uv∈D}+\mathbf1_{uk∈D}+\mathbf1_{vk∈D}
 +\mathbf1_{T_1∩\{u,v,k\}=\varnothing}
 +\mathbf1_{T_2∩\{u,v,k\}=\varnothing}.
\]
Indeed the first expression counts D-edges with no endpoint in the three-element set. Apply the high-edge capacity first, then reconstruct low rows only for survivors, check the low-pair rule, and check the entire H rule.

Both implementations visit precisely these numbers of degree-compatible D,J combinations and low-pair plus edge-capacity survivors:

| T1,T2 intersection | Degree-compatible pairs | First order: low-pair pass | Second order: capacity pass | Both pass | Full pair rule pass |
|---:|---:|---:|---:|---:|---:|
| 0 | 8,659,272 | 53,730 | 9,612 | 0 | 0 |
| 1 | 5,556,261 | 22,974 | 7,290 | 0 | 0 |
| 2 | 3,542,914 | 8,078 | 2,538 | 24 | 0 |
| 3 | 2,246,610 | 1,350 | 630 | 0 | 0 |

Additionally a targeted third replay of the intersection-two bucket records all 24 candidates after both preliminary filters. They all have no D-edge incident to columns 2 or 3. Since the normalized T1={0,1,2} and T2={0,1,3} omit columns 2,3 from different matched rows, d(2)=d(3)=1 and J has degree zero on both. Both high labels are therefore adjacent in H to all six unmatched low labels. This explicit common-six obstruction violates Rule 1, finishing the exclusion uniformly for the 24 candidates. The complete residual masks and their full common-neighborhood failures are retained in the third results payload.

All generated finite candidates are abstract graphs only. The two exhaustive algorithms prove no graph in the stated shape satisfies the necessary geometric rules; there is no claim about general position outside the specified equality profile, nor a theorem that all 68-pair profiles are impossible. In particular, if a configuration is degenerate, it is not enough to perturb while preserving only its existing pairs/triples and then assume the degree profile stays unchanged. The stated strict-GP proposition avoids that issue.

## Replay

Run the JS files with ordinary Node.js (they contain a standalone call printing JSON). The third targeted certificate uses the independent second generator but retains every candidate before the last filter; its last assertion checks all 24 share the column 2/3 common-six obstruction. Expected first and second result JSON and full third certificate are archived. The source contains no numerical geometry, external solver, random input, or external data.
