# C6: improving temporally compatible abstract reciprocal paths to exponent 6/7

This strengthens c6-temporal-compatible-abstract-paths (exponent 8/9) by coloring the graph of repeated interior edges, instead of discarding all their endpoints. As before it is an abstract construction satisfying the temporal edge-span and single-triple feasibility conditions, not a simultaneous geometric realization.

## Theorem

For integers t tending to infinity, set \(k=t^4\), \(m=t^3\), \(p=t^{-2}\), \(N=mk=t^7\). There is a reciprocal ordered-path family on these m groups of k labels, with each path containing both group endpoint labels, such that:

1. Its independence number is \(O(N^{6/7}(\ln N)^3)\).
2. In every group every nonadjacent-label edge occurs in at most one of its outward paths. Thus the temporal exclusion property holds for every ordering of its target times.
3. For every given strict ordering of the local abscissas and target times, all three-label chord-residual sign requirements are individually feasible with their correct negative quadratic leading coefficient. This does not assert their joint consistency.

## 1. Initial Bernoulli system

Generate each outward path independently by forcing the labels 1,k to be included and retaining every other label independently with probability p.

We recall the elementary local estimate, with details for this parameter regime. Partition the k-2 interior labels into d<=kp+1<=2kp consecutive blocks of length floor(1/p)=t² except possibly a shorter last block. For a fixed selected set of u>=4d+4 labels, let u' be its interior size (u'>=u/2 and u'>=2d), and u_j its size in block j. Within block j, the event that exactly two selected labels, and no other labels in the block, are retained has probability at least
\[
e^{-2}p^2\binom{u_j}{2},
\]
by \(p\le1/2\), \(\ln(1-p)\ge-2p\), and block length at most 1/p. Such a pair is a path edge. The events across blocks are independent, and Cauchy-Schwarz gives
\[
\sum_j\binom{u_j}{2}\ge (u')^2/(4d)\ge u^2/(32kp).
\]
Thus the probability of no selected path edge is at most \(\exp(-c p u^2/k)\), with c=1/256.

Let H=1+floor(log_2 k), \(T=C(k/p)(\ln k)^2\), \(U=T/(2H)\), where C is an absolute constant chosen sufficiently large. An independent candidate with at least T labels must have a nonzero dyadic size bin [s,2s) on g groups with gs>=U. Here \(s\ge U/m\asymp t^3\ln t\) and \(g\ge U/k\asymp t^2\ln t\). Consequently s>=4d+4 and g>=2 for large t. The local exponent q=c p s²/k is at least c p(U/m)²/k, which grows as a positive constant times (ln t)², because k/(p m²)=1 in these parameters. For any fixed candidate all unordered pairs have independent path experiments. Each lacks a reciprocal selected four-set with probability at most \(2e^{-q}\le e^{-q/2}\). The probability of independence is therefore at most
\[
\exp(-c g^2 p s^2/(8k)).
\]
For fixed g,h such candidates number at most \(m^g((k+1)k^{2s})^g\le\exp(4gs\ln k)\). The magnitude of the negative exponent per gs is at least
\[
(c/8)p\,gs/k\ge c C(\ln k)^2/(16H),
\]
which exceeds \(8\ln k\) for chosen C. Union over at most mH cases proves initial independence <T with probability tending to one. In particular \(T=O(t^6(\ln t)^2)\).

## 2. Uniform small maximum degree in the repeated interior-edge graph

Within each group form a graph on the interior labels, joining two if their nonadjacent edge occurs in two or more outward paths. We prove that with probability tending one, **all** these graphs have maximum degree \(O(\ln t)\).

Fix one interior label a of one group. The number r of its outward paths in which it is retained is binomial on m−1 trials with probability p, of mean less than t. A standard Chernoff upper bound gives \(\Pr(r>2t)\le e^{-c_0t}\), with a positive absolute constant. Union over at most N=t^7 labels shows that all r<=2t with high probability.

We now condition, for this fixed label a, on its retention status in every outward path. In the r retained paths its nearest retained **interior** label to the left, if present, has for each fixed candidate b<a a probability \(p(1-p)^{a-b-1}\le p\); otherwise the left neighbor is the forced group endpoint. Conditional on these statuses the left-neighbor draws are independent across paths, as all other labels were independently retained. The same assertion holds separately for the right-neighbor draws. No independence between left and right is needed in the union bound below.

Ignore occurrences of forced group endpoints among these neighbor draws. Process the r draws in any deterministic order. At each step, conditional on every preceding draw, the probability of seeing an interior neighbor identity already seen is at most r p<=2/t. For a fixed selection of d positions, the probability that all of them are repetitions is at most (2/t)^d by iterated conditioning. Hence the probability of at least d repetition positions is at most
\[
\binom{2t}{d}(2/t)^d\le(4e/d)^d
\]
(for d>2t the probability is zero). This bound is uniform in the conditioning statuses with r<=2t. It also applies to the right side. Each distinct repeated interior neighbor consumes at least one repetition position. Therefore, for \(d=\lceil C_1\ln t\rceil\) for any sufficiently large fixed \(C_1>0\), union over both sides and all at most N labels gives probability \(o(1)\) that some label has at least d repetitions on one side. We have used that \(t^7(4e/d)^d\to0\). Together with the earlier retention bound, the maximum degree of each repeated interior-edge graph is at most 2d=O(ln t). This includes repeated adjacent edges too if counted; dropping them only lowers the degree.

This analysis deliberately does not condition on the all-label Chernoff event when computing neighbor distributions; it bounds, for each fixed label, the event of too many repetitions **and its own r<=2t**, then unions with the r>2t failures. Thus correlations of retention counts across labels do not invalidate the conditional independence calculation.

## 3. Refine repeated long edges, then color rather than discard their endpoints

Choose a realization of the initial random paths having both independence <T and repeated-interior-edge maximum degree Delta<=2d; both events have probability tending one.

Within each group, for every long edge ac (c-a>=2) that occurs in two or more paths, replace every occurrence of ac by the consecutive-label path a,a+1,...,c. The procedure is compatible across edges because each original path was increasing. All nonmarked edges survive; all newly added edges are adjacency edges. This includes repetitions involving the forced group endpoints, even though they were ignored in the maximum-degree computation.

Each repeated long edge is now absent, so any nonadjacent edge occurs at most once. To bound independence, take any independently selected vertex set S of the refined system. Delete the forced endpoint labels in all groups, at most 2m vertices. The disjoint union of repeated-interior-edge graphs is (Delta+1)-colorable by greedy coloring. Keep its largest color class inside the remaining S, obtaining a subset S' of size at least (|S|-2m)/(Delta+1) with no repeated interior edge. Thus any original path edge with both endpoints in S' was unmarked and survived refinement. If S' contained an original reciprocal four-set, both its paired edges would survive, contradicting independence of S in the refined system. Hence |S'|<T, giving
\[
|S|<2m+(\Delta+1)T=O(t^6(\ln t)^3)=O(N^{6/7}(\ln N)^3).
\]
This is the needed upper bound, not a geometric lower bound.

## 4. Individual triple signs

Fix any strictly increasing abscissas x_1,...,x_k and any increasing list of parameter times for all outward paths. For a given triple a<b<c, the chord residual
\[
H_b(v)-\frac{x_c-x_b}{x_c-x_a}H_a(v)-\frac{x_b-x_a}{x_c-x_a}H_c(v)
\]
for a quadratic kinetic bank must have leading coefficient \(-A\) with \(A=(x_b-x_a)(x_c-x_b)>0\). Its sign is prescribed positive when ac is a strict path edge, and negative when b is a strict active vertex. In the refined family ac, being nonadjacent, occurs at most once. The positive and negative prescriptions cannot occur at the same time on an increasing path. If the positive time v* exists, take the concave quadratic \(A(\epsilon^2-(v-v^*)^2)\) with epsilon positive smaller than every nonzero observed time distance from v*. Otherwise use \(-A(1+v^2)\). This realizes the individual prescriptions. There is no joint divided-difference compatibility guarantee, for example the five-label four-time forbidden word in c6-five-label-joint-difference imposes an additional cross-triple requirement.

The proof of exponent 6/7 therefore further separates mere per-triple and temporal constraints from true kinetic realizability. All exponent statements refer only to the abstract reciprocal four-sets, not other geometric facets or to inscribed four-polytopes in general.
