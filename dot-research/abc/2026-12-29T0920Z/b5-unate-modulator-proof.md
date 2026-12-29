# A planar unate comparison bank has bounded trace flatness; near-linear cliques require a growing signed modulator

**Setting.** Free-placement planar polar networks, old-to-old direct comparisons forbidden. The hidden comparison graph on paid pair labels is obtained by deleting old sites and contracting the paired matching edges, so its simple underlying graph is planar. Its binary forbidden-sign conditions come from actual comparison wires between physical poles. We use the trace-flatness parameter q(W) and planar entropy inequality from the preceding analytic theorem. This packet gives a new general obstruction depending on the **sign orientations of comparisons**, not on total pair count, connected-component size, or tree-depth alone.

A comparison bank is **unate** if the pair coordinates can each be flipped once so that every hidden comparison forbids the combination (1,1) on its two coordinates. Equivalently at every hidden coordinate all incident forbidden-face terms specify the same prohibited bit (isolated coordinates are unrestricted). In such normalized signs, W is exactly the independent-set family of the simple hidden comparison graph G.

## 1. An orientation-based independent-set sampler

Suppose a graph G has an edge orientation with maximum outdegree D. For D>=1, set p=1/(D+1). Independently mark every vertex with probability p. Include a vertex in X exactly when it is marked and none of its outgoing neighbors is marked. The set X is independent: if there is an oriented edge u→v and both were included, v would be marked, contradicting the inclusion rule of u. This remains true with directed cycles. Every independent set has positive probability (mark exactly its members), so the resulting distribution μ is supported on the entire permitted W.

Take any nonempty subcube trace requiring a set A of vertices to be included and a disjoint set B to be excluded, with d=|A|+|B|. Feasibility implies A independent. The event of marking all A and leaving all vertices of N^+(A)∪B unmarked ensures this trace. The mark and unmark sets are disjoint because A is independent and disjoint from B. Since |N^+(A)∪B|<=D|A|+|B|, the probability is at least

    p^{|A|} (1-p)^{D|A|+|B|}
    = [p(1-p)^D]^{|A|} (1-p)^{|B|}.

For D>=1, p(1-p)^D<=1-p, so this is at least q_D^{-d}, where

    q_D = 1/[p(1-p)^D] = (D+1)(1+1/D)^D.

If D=0, use independent fair choices and q_0=2. Thus every such unate bank has q(W)<=q_D, with q_D<=e(D+1) for D>=1. This is a single sampler working simultaneously for every nonempty trace, not a probability assignment chosen separately for each trace.

## 2. Apply planar low-outdegree orientations and entropy

Every simple planar graph has an edge orientation of outdegree at most three. A short constructive existence proof uses Hall's theorem: take one node for each edge and three copies of every vertex, and connect an edge node to the copies of its two endpoints. For any subset of edge nodes with endpoint set U, planarity gives at most 3|U| edges (including the trivial one- or two-vertex cases), so the neighborhood of vertex copies has at least as many nodes as the subset. A matching assigning each edge to one endpoint copy exists. Orient each edge away from its assigned tail; no vertex is assigned more than three edges. In the same way a triangle-free simple planar graph admits an orientation of outdegree at most two using its edge bound <=2|U|, and a forest admits outdegree at most one.

For a fully unate actual planar comparison bank, this gives

    q(W) <= q_3 = 4(4/3)^3 = 256/27.

By the preceding flatness entropy theorem, every realized old clique K_n satisfies

    n log_2 n <= log_2(256/27) · (2(n+t)-4).

In particular n=O(t/log t) for increasing t in this unate subclass. If n>=2t and n>1, then

    n < (256/27)^3 = 852.370878...,

so n<=852. In the triangle-free hidden comparison graph subclass the same conclusion uses q_2=27/4 and gives n<307.546875. Forests use q_1=4 (the explicit star constructions in the preceding theorem give smaller special-class parameters). The bound is deliberately not advertised as sharp; it is independent of how large or deep the connected comparison graph is. Long monotone chains are not unate, which is consistent with the earlier 2t lower construction and the exact chain flatness q=1+sqrt(k).

More generally it is enough that the supplied comparison graph has any verified edge orientation of outdegree D, and the displayed entropy bounds use q_D. This applies to sparse comparison graphs without requiring connectivity, bounded maximum degree, or bounded tree-depth.

## 3. Unate modulators and a signed-comparison obstruction

Suppose deleting a set R of r hidden coordinates makes the remaining *actual comparison conditions* unate after globally flipping the remaining coordinate labels. We call R a unate modulator. It is not necessary that R be disconnected from the rest; its comparisons can be arbitrary.

Consider the assignments to the deleted coordinates that extend to W. There are at most 2^r such assignments. Choose one uniformly. Conditional on this assignment, comparisons between fixed R and remaining coordinates impose unary sign restrictions, while comparisons between remaining coordinates are unate in the chosen normalization. In a nonempty conditional bank, any forced included vertex forces all its unate neighbors out, and any already forced excluded vertex can be omitted. The remaining free variables are exactly the independent sets of the resulting induced graph, with all forced bits prescribed. This graph remains planar, inherits an outdegree-three orientation, and the sampler from Section 1 supplies conditional probabilities at least (256/27)^{-d'} for every nonempty remaining trace with d' specified free coordinates. This argument also works if some conditional bank has no free coordinates.

For any nonempty original trace of contact cost d, choose a satisfying assignment in it and consider the corresponding feasible R mode. That mode has probability at least 2^{-r}. Its remaining contact specifications, of at most d coordinates, are feasible in the conditional bank. Thus the *same global mixture sampler* satisfies, simultaneously for every original nonempty trace S,

    μ(S) >= 2^{-r} q_3^{-d}.

Importantly the mode probability 2^{-r} is charged once per trace, not separately at each contacted coordinate. For n pairwise disjoint old traces with total contact cost at most 2(n+t)-4, Jensen now gives

    1 >= 2^{-r} sum_i q_3^{-d_i}
      >= 2^{-r} n q_3^{-(2(n+t)-4)/n},

which rearranges to

    log_2 n <= r + (2(n+t)-4)/n · log_2(256/27).

In particular n>=2t implies

    r > log_2 n - 3 log_2(256/27) = log_2 n - 9.735337...

for any unate modulator of the physical comparison bank. In a near-linear clique family, unate modulators must therefore grow at least logarithmically, even when all remaining components are very large. This is a necessary condition on the signed comparison structure, different from the earlier tree-depth or component-size obstructions. The same proof applies with another bound q_D if the residual induced graph has an outdegree-D orientation (conditioned fixed vertices only shrink it).

## 4. Compute the modulator by local incompatible-sign wedges

An exact modulator has a simple combinatorial encoding directly from the actual signed comparisons. For a hidden coordinate v, if two incident comparison wires prohibit opposite signs at v and have other endpoint coordinates u and w, form the set {v,u,w}. If both wires go to the same other coordinate, this set has size two; otherwise three. Call each such set a bad wedge. Any valid deletion set R must meet every bad wedge, as otherwise both conflicting incident signs at v remain. Conversely if R meets all bad wedges, every residual coordinate appears with at most one prohibited sign, so flip it to make that sign one. All remaining comparisons become unate. Multiple wires on the same endpoint pair are handled automatically by the size-two witnesses. Thus the minimum actual unate modulator is exactly the hitting-set minimum of these size-at-most-three sets.

In particular a bounded-budget decision for a modulator of size r has the elementary exact search: if a bad wedge is unhit, branch on deleting one of its at most three coordinates, decrement r, and repeat; if all hit, return the deletion set. Every solution must meet the selected unhit wedge. The search has at most 3^r terminal branches, plus the polynomial time to extract and inspect the bad wedges. This is a concrete structural recognition procedure, not a claim about solving the original clique realization problem.

For a monotone chain of k pair variables, a comparison between consecutive variables forbids sign 1 on the previous and 0 on the next. Every internal coordinate has oppositely forbidden incident signs, so the bad wedges are exactly the consecutive triples. The exact minimum modulator is floor(k/3): disjoint consecutive triples give that lower bound, and deleting every third variable meets every triple. This concretely contrasts the long-chain lower construction with the fully unate upper subclass.

## 5. Exact finite controls

The standalone replay constructs edge orientations by capacitated endpoint matching with augmenting paths. For every simple graph on one through five vertices (1, 2, 8, 64 and 1,024 graphs), it finds the least feasible outdegree bound D, enumerates all independent candidate-mark configurations exactly, checks that the resulting support is precisely the independent-set family, verifies probability mass one and every nonempty ternary trace inequality using integer numerators/denominators of q_D. The largest test checks 160,929 trace inequalities across all five-vertex graphs.

It then exhausts all 15,625 signed banks on four coordinates with at most one forbidden pair per endpoint pair, verifies the bad-wedge hitting criterion against explicit unate normalization for every deletion subset, and checks the bounded-branching optimum against brute-force minimum deletion. It also tests 512 banks allowing multiple forbidden sign wires per pair. For sampled nonempty conditioned banks it builds the uniform-mode/independent-set sampler with exact probabilities; it checks each generated vector belongs to the appropriate original conditional fiber, full support, mass one and the mixture lower bound for every nonempty trace. Counts are 20,555 mixture trace inequalities in 505 nonempty single-wire samples and 1,794 mixture trace inequalities in the extra multiple-wire samples. Finally it verifies the hitting-set witness for monotone chains through k=128.

**Scope.** This theorem is an analytic quantitative necessary condition for large cliques in physical signed polar networks. The exact c(t)=2t proofs through t=7 remain the strongest fixed-budget equalities; this result does not settle c(t) for t>=8. It gives a new natural direction: planar density constrains unate sign banks strongly, so a prospective large near-2t physical clique must use a growing structurally nonunate comparison pattern.