# Exact rank-only endpoint credit of a minimum H-chain cover via width profiles

This is an independent exact combinatorial refinement of the six-chain exterior-credit route. It applies to any finite poset with longest-chain distances and nonnegative integer endpoint credits of the appropriate monotonicity. In the ordinary common-(1,1,2) stock it gives the exact OPTIMUM rank-only lower bound for all minimum chain covers, not the full polygon reward problem.

## 1. Two directional credit functions

For each H-internal physical vertex v define

    A(v)=max_{r<=_H v} (H(r,v)+c_r),
    B(v)=max_{v<=_H t} (H(v,t)+m_t).

These are computed on the actual stock, with longest H distances and genuine rank L/M credits. They are positive integers on the internal set I, since each internal point has a real predecessor and successor. For every strict H comparison v<w in I, actual H concatenation gives

    A(w)>=A(v)+H(v,w)>A(v),
    B(v)>=B(w)+H(v,w)>B(w).

For a chain with endpoints p,q, the propagated short reward satisfies Ehat(p,q)>=A(p)+B(q): choose independently attaining r,t for these two maxima, concatenate through the H pair (possibly p=q), and use the actual rank credit c_r+m_t. This gives an additive lower estimate for the full propagated rank/polygon reward.

## 2. Exact additive optimization over all minimum chain covers

Write k=width(I). Minimum chain covers have k chains by Dilworth. For integer thresholds a,d>=1 put

    W_A(a)=width({v in I:A(v)<a}),
    W_B(d)=width({v in I:B(v)<d}).

Empty-set width is zero. Since A is H-strictly increasing, the A-low subsets are order ideals in I. Since B is H-strictly decreasing, the B-low subsets are order filters. Only finitely many terms of the sums below are nonzero.

**Theorem.** The maximum possible total additive rank credit over all minimum k-chain partitions of I is exactly

    max sum_chains [A(first)+B(last)]
      = sum_{a>=1} (k-W_A(a)) + sum_{d>=1} (k-W_B(d)).

Moreover the individually maximum attainable sum of the first-end A weights and the individually maximum attainable sum of the last-end B weights are attained SIMULTANEOUSLY by some minimum chain partition.

Proof by the usual bipartite representation of a poset's transitive strict order: use left and right copies of each physical I vertex, and edge x_L->y_R exactly when x<_H y. A maximum matching has size |I|-k and gives a minimum k-chain cover by following matched comparisons (acyclic by strict order). Its unmatched right vertices are the chain starts and unmatched left vertices the chain ends.

On the right copy, matchable vertex subsets form the transversal matroid. For any A-low order ideal J={A<a}, every edge reaching J_R comes from J_L since an actual H predecessor has smaller A. Therefore the transversal rank of J_R is exactly the maximum matching size of the induced poset J, namely |J|-width(J). A basis of maximum matching matched right labels has at most that rank within J, so the number of unmatched starts having A<a is at least width(J). This lower bound is simultaneously attained for EVERY such nested A-low set by the matroid greedy minimum-weight basis algorithm on matched right labels with increasing A weights. Indeed all vertices of J are offered before any vertex outside J; greedy has then selected a maximal independent subset of J and hence a rank-sized subset. It extends to a full maximum matching basis. This does not merely optimize the total weight: it achieves the best threshold count at every integer a. So among starts there are exactly k-W_A(a) vertices of A weight >=a at the optimum for every a. Sum these counts over a to get the first asserted summand.

Similarly on the left copy consider the transversal matroid of matchable left labels sorted by increasing B. For a B-low order filter J={B<d}, every edge out of J_L goes to J_R, because the actual H successor has smaller B. Its rank is again |J|-width(J). The greedy minimum-weight matched left basis simultaneously leaves exactly width(J) unmatched left labels in each B-low filter. Thus the maximum possible last-end sum is the second summand.

It remains to show the two separate optima can coexist in a single actual matching. Let M_R be a maximum matching whose matched-right set is the chosen right optimum, and M_L a maximum matching whose matched-left set is the chosen left optimum. In their symmetric difference, each component is an alternating cycle or alternating path (isolated common edges can be kept). Every nontrivial path has an even number of edges: if an odd alternating path had one more edge from one of the matchings, it would be an augmenting path for the other, contradicting maximum cardinality. Thus its two endpoints belong to the SAME bipartition. To preserve exactly the desired matched-right set use the M_R edges on every path whose endpoints are right labels; to preserve exactly the desired matched-left set use M_L edges on every path whose endpoints are left labels. In a cycle either choice works; all its vertices are matched in both. Internal vertices of every alternating path likewise retain their matched status. The paths/cycles are pairwise vertex-disjoint, so these choices together form a maximum matching having the exact designated matched-right set from M_R and matched-left set from M_L. Following its edges gives one genuine chain cover achieving both endpoint optima. QED.

## 3. Finite formula toward exterior credit

For common-(1,1,2) k=6, if the two width-profile sums reach O+11 (O is the actual number of noninternal points), then the six-chain theorem proves n<=6b-5 by rank rewards alone. This is a checkable sufficient criterion, not a universal claim. Canonical equality stocks can have a rank-only deficit (up to three in the prior native cover controls), so one must still incorporate their true polygon reward. The theorem separates the independently optimized endpoint contributions from the genuinely coupled polygon credit; it is not a claim that a chain cover with individually optimal A and B also optimizes Ehat.

A similar exact additive calculation applies to any fixed actual common endpoint e by replacing A(v) with max_{r<=v}[H(r,v)+U(r,e)] and B(v) with max_{v<=t}[H(v,t)+D_LM(t,e)], whenever these quantities are finite on the relevant vertices. They inherit the same H monotonicity even when the cup/tail witnesses are outside the chain. For any chain the sum minus two is a genuine lower bound on its propagated polygon credit, by choosing the two maximizing paths to the common physical endpoint independently and joining through the chain's H prefix. If some values are unreachable, one may restrict attention to endpoint choices with actual witnesses; one must not treat a numeric sentinel as a real path. We do not claim that mixing different e choices per chain remains an additive independent endpoint problem. The unresolved geometric step is to charge the exterior residual after rank-profile optimization with these actual common-endpoint rewards.
