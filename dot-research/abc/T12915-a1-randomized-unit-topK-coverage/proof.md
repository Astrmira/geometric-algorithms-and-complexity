# Exact randomized unit-cost competitiveness for partial top-K certificates

Under the independent score interval/acquisition model of the preceding deterministic theorem, let every exact read cost one, and require a robust certificate of at least L read labels in the true top K. An algorithm may randomize, with correctness required for every result of its random choices; competitiveness is expected read count on each fixed actual instance (oblivious input), divided by that instance's optimum information certificate size. This does not give an omniscient algorithm for free.

Set

    D=n−K+L,   d=min(K,D).

**Theorem.** The optimal worst-case randomized expected competitive ratio is exactly

    ρ(n,K,L) = [d − C(d,L+1)/C(K,L)] / L,

with the binomial convention C(d,L+1)=0 when d<L+1. This is attained by a simple randomized read-order policy and matches an explicit distributional lower bound for every n,K,L. If K≤D, the ratio simplifies to (K+1)/(L+1). In particular L=K or K=n gives1; for L=1,K≈n/2 the ratio is still Θ(n), but randomization halves the leading worst-case cost at the balanced regime.

## 1. Policy and upper bound

Recall from the deterministic theorem: any read set with its L-th best exact key t certifies iff L+#unread lower keys preceding t≤K. An actual optimal certificate S of size m≥L may be taken entirely among B_t={i:original lower key≤t}, with |B_t|≤m+K−L. Reading all of S suffices, and reading any D labels also suffices. These statements use fixed-ID ties and independent score completion.

The policy:
1. Sort labels by original lower endpoint key once; take the first K labels.
2. Uniformly shuffle these first K labels and read in that order, testing robust certification after each read.
3. If still uncertified after those K, continue reading the remaining labels in original lower order. Stop whenever certification holds; it necessarily holds by D reads, so if D<K only the first D of the random shuffle can be needed.

Consider a fixed actual instance.

**Case m=L.** Then |B_t|≤K and S⊆B_t, so all L members of a fixed optimal certificate lie in the first K labels. Their positions in the uniform shuffle are a uniformly chosen L-subset of {1,...,K}. Let T be its largest element. The policy certainly certifies by the time all of S are revealed, hence reads at most min(T,D). Its expectation is

    E[min(T,D)]
     = Σ_{j=0}^{d−1} Pr(T>j)
     = d − (Σ_{j=0}^{d−1} C(j,L))/C(K,L)
     = d − C(d,L+1)/C(K,L).

The last equality is the ordinary binomial summation identity (partition (L+1)-subsets by largest element). Divide by m=L.

**Case m≥L+1.** This policy always reads at most min(m+K−L,D): if |B_t|≤K then the complete initial block of K is within m+K−L, and otherwise reading that whole block followed by the lower-order remainder reaches all of B_t by |B_t|≤m+K−L. The cardinality fallback applies independently.

If K≤D, dividing by m bounds the ratio by

    1+(K−L)/m ≤ 1+(K−L)/(L+1)=(K+1)/(L+1),

which equals ρ because d=K and C(K,L+1)/C(K,L)=(K−L)/(L+1). If D<K, the ratio is at most D/(L+1), which is at most ρ:

    C(D,L+1)/C(K,L)
       = [D/(L+1)]·C(D−1,L)/C(K,L)
       ≤ D/(L+1).

Rearranging gives D/(L+1)≤[D−C(D,L+1)/C(K,L)]/L. This concludes the universal expected upper, without needing the actual offline optimum to implement the policy.

## 2. Matching lower for every randomized policy

Use all n intervals [0,1], fixed increasing label IDs. Choose an actual instance by taking the set G of exactly L zero-score labels uniformly among all L-subsets of the first K IDs, and set every other score to one. Every such instance has offline optimum exactly L, because reading those L zeros certifies: their largest ID is≤K, leaving at most K−L unread lower-zero IDs before that threshold.

Consider any deterministic adaptive policy under this uniform input distribution (a fixed internal random seed of a randomized policy gives such a policy). It may query labels inside/outside the first K in any order. Outside queries always reveal one. Among the first K, conditional on all past queries and answers, the unqueried good labels are uniformly distributed among remaining first-K labels of the appropriate cardinality. Hence the sequence of good/bad answers on first-K queries, with arbitrary adaptive label choice, has exactly a uniformly shuffled placement of L good answers among K positions. If the policy stops before querying all first-K labels, extend its first-K querying sequence in any deterministic way purely for analysis. Let T be the inside-query ordinal on which its last zero was (or would be) revealed. T has the same maximum-uniform-L-subset distribution as above.

Until all L zeros have been revealed, its L-th best exact read, if defined, has score one, and every unread lower endpoint zero strictly precedes it. A certificate cannot then be valid before D=n−K+L total reads. If it has revealed all L zeros, its total reads are at least T, since T counts only inside queries. Thus for every realized policy/input,

    total reads ≥ min(T,D).

Taking expectation over the uniform input and any internal random seed gives the lower d−C(d,L+1)/C(K,L). Since each input's OPT is L, some fixed actual input has expected ratio at least ρ. This directly establishes the lower against oblivious inputs; no stronger adaptive-adversary assumption is made.

## 3. Interpretation

The exact randomized law applies only to unit read costs. The companion weighted deterministic theorem gives min(K−L+1,n−K+1) and does not follow directly from the unit randomized ratio. Correlated interval errors and progressive refinement stages also differ. The theorem demonstrates a precise best possible tradeoff for finding favorable partial-recall information certificates, independent of production ANN implementation. The related general research area is explorable uncertainty / query-competitive algorithms (see for example Erlebach et al., *Round-Competitive Algorithms for Uncertainty Problems with Parallel Queries*, https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.STACS.2021.27, and Focke et al., *Query-Competitive Sorting with Uncertainty*, https://doi.org/10.1016/j.tcs.2021.03.021), but the present objective requires reading L verified top-K labels rather than determining a minimum, an order, or a selection value alone.
