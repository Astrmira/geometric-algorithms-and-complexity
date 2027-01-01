# Rank navigation controlled by sampled lower-envelope variation

This result uses an ordered workload's actual order variation, rather than its ambient dimension. It yields near-linear graph size for every fixed-degree polynomial query curve even when its affine span has dimension ≥3.

## 1. Abstract workload theorem

Let P be n labelled objects. Let a workload be a finite ordered list of strict total orders π₁,...,π_M of these labels (ties in an underlying score system have already been broken by a fixed ID). For each query index j let rank_j(p) count from 1. The prefix range space consists of every prefix of every π_j, including the empty and full prefix; suppose its VC dimension is v. For an r-element subset S chosen uniformly among all r-subsets, track its earliest-ranked label in each π_j. Let

    F_P(r) = E_S [number of changes of this label between consecutive query indices].

For integer 1≤s≤n/2, a directed cutoff halving graph needs, for each query j and each label of rank R>s, an edge to a member of the first floor(R/2) labels in π_j.

**Theorem.** There exists such a graph with

    O_v(∑_{t∈T, t≤n/6} t [1+F_P(ceil(n/(6t))+2)] + n)

directed arcs, where T is a doubling sequence of integer scales starting at s+1 and ending at n (truncate the last scale to n). The +n accounts for the at most constant number of scales t>n/6. All actual rank guarantees are deterministic, although F_P(r) is a sampled-order complexity measure. The finite workload can be arbitrarily long and need not come from geometry.

### Proof: greedy bounded-union blocks

Fix t≤n/6. Write A_j for the first t labels in π_j. Partition query indices into consecutive disjoint blocks greedily: start at the first unassigned index, extend the block until the union U of all A_j in that block first has size at least 2t, then close it including that index; if the workload ends earlier, this is the final block. A newly appended index contributes at most t labels, so every U has size at most 3t−1; all blocks except possibly the last have size |U|≥2t.

Consider one completed block. Its first A_j has t labels. Order all later new labels by their first query occurrence within the block, breaking simultaneous introductions arbitrarily. Let x_k be the kth newcomer (k=1,...,t suffices). Immediately at the first occurrence of x_k, there are t+k−1 earlier labels, but its current top-t set has space for at most t−1 of them. Hence at least k earlier labels y are absent from the current top-t. Each such y necessarily had its first occurrence at a strictly earlier query index (a label introduced at this same index belongs to the current set); x_k was absent at that earlier query. For every such pair (y,x_k), there are thus two increasing query indices in the block witnessing opposite strict order of the two labels: first y in the top t and x_k absent, later x_k in the top t and y absent. The pairs are distinct, with at least

    1+2+...+t = t(t+1)/2

such reversal pairs in U. This reasoning allows multiple labels to enter simultaneously, and does not assume adjacent-swap changes.

Choose a uniform r-subset of the complete n-label stock, r=ceil(n/(6t))+2. For a fixed reversal pair, the probability that precisely those two labels are sampled inside U is

    (r(r−1)/(n(n−1))) · (C(n−|U|,r−2)/C(n−2,r−2)).

This expression is well-defined because n≥6t and r≤n with enough points outside U. The first factor is ≥1/(36t²). Write the second as sequential conditional exclusion of |U|−2 labels from a sample of r−2 of the surviving n−2 labels; at each exclusion the denominator is at least n−|U|+1≥n/2. Thus the factor is at least

    (1−2/(3t))^{3t}.

Indeed r−2≤n/(6t)+1 and n≥6t imply its exclusion failure probability at each step is at most 2/(3t). For t≥2 this is at least exp(−3) by log(1−a)≥−a/(1−a); for t=1 the block has exactly two labels and the factor equals 1. In either case the pair event has probability ≥1/(1000t²). Events for different specified exact pairs in U are disjoint.

On a reversal pair event, at its first witness query the sampled minimum must be y: it is top t, x_k is not, no other U labels are sampled, and sampled labels outside U were never top t anywhere in the block. At its later witness the sampled minimum must be x_k, for the analogous reason. It follows that each completed block has probability at least

    t(t+1)/(2 · 1000 t²) ≥ 1/2000

of containing a change of the sampled minimum between two consecutive query positions inside that block. Changes in distinct blocks are disjoint. Taking expectation over the same random global sample, the number of completed blocks is at most 2000 F_P(r). Hence the total number of blocks is ≤1+2000 F_P(r).

This is a deterministic shallow cover of the ranked workload, certified via sampling; we did not require random correctness of the final graph or enumerate all samples.

### Adding edges via local prefix nets

For each block use its U of size ≤3t, and take a constant-size strong epsilon-net H_U for the induced prefix range system on U, with epsilon=1/36. Such size C_v depends only on VC dimension v by Haussler–Welzl, *Epsilon-nets and simplex range queries*, https://doi.org/10.1007/BF02187876. Add edges from every U label to every H_U label other than itself. Cost per block is O_v(t). For each large scale t>n/6 instead use one single list U=P (n≤6t), one net, and O_v(n) cost. There are only a constant number of such scales in the doubling family.

For a query j and source rank R>s, choose the first scale t≥R; by construction t≤2R. Its block U contains every label of the first t, including source and all first floor(R/2). Their fraction in U is at least (R/3)/(6t)≥1/36, since R≥2. The local net therefore hits that exact first-half prefix, with a label distinct from source. Its edge was added. Summing proves the theorem.

All prefix sets and blocks can be computed deterministically from an explicitly enumerated finite workload, and a constant-size net can be found by exhaustive candidate enumeration for fixed v. We claim no sublinear preprocessing time for implicit workloads: number of orders, their enumeration, dot products and actual storage are separate costs. The invariant F_P is a mathematical bound on output size, and may be estimated on a measured workload, but an estimate alone is not an unconditional all-query guarantee.

## 2. Bounded pair order-crossing corollary

Suppose in the finite ordered workload each pair's strict relative order changes at most m times (m≥1 constant). For an h-label restriction there are at most 1+m·h(h−1)/2 distinct orders, since every change of the restricted total order changes at least one specified pair. Restricting a complete-stock prefix to these labels produces a prefix of their restricted order. Hence the number of possible subsets realized is at most

    (h+1)(1+m·h(h−1)/2).

Shattering h labels requires this to be ≥2^h; consequently the prefix VC dimension is O(log(m+2)), independent of n and ambient dimension.

For any r-subset, compress consecutive equal labels in its sequence of minima. If two distinct labels had an alternating subsequence of length m+2, their pair order would have to change at least m+1 times at ordered witness positions, a contradiction. Thus this is an order-m Davenport–Schinzel sequence on r symbols. Write λ_m(r) for the maximum length of such sequences. Then F_P(r)≤λ_m(r)−1. The theorem specializes to

    O_m(∑_{t∈T, t≤n/6} t λ_m(ceil(n/(6t))+2) + n).

In particular, with B_m(z)=max_{1≤r≤ceil(z)} λ_m(r)/r, and a universal constant C,

    O_m(n B_m(C n/s) log(2+n/s)).

This follows since r=O(n/t), and there are O(log(2+n/s)) scales. The known sharp near-linear bounds on λ_m are classical for m≤4 and are given for every order by Seth Pettie, *Sharp Bounds on Davenport–Schinzel Sequences of Every Order*, JACM 2015, https://arxiv.org/abs/1204.1086, https://doi.org/10.1145/2794075. For example λ₁(r)=r, λ₂(r)=2r−1, λ₃(r)=Θ(r α(r)), λ₄(r)=Θ(r 2^{α(r)}); for every fixed m, λ_m(r)=r^{1+o(1)}. The known extremal DS bounds are used solely as upper bounds here; we do not assert all extremal DS sequences are realizable by globally defined polynomials of degree m.

## 3. Actual polynomial query curves, including ties

Consider arbitrary distinct Euclidean sites p_i∈R^d, and query on a parameterized curve γ(x) whose coordinates are real polynomials of degree ≤m on a real interval (bounded or unbounded), for fixed m≥1. The squared-distance rank order is the order of

    h_i(x)=||p_i||²−2 p_i·γ(x),

polynomials of degree ≤m, since the discarded term ||γ(x)||² is common. Pair differences identically zero cause permanent ID ties; otherwise have at most m roots. There are finitely many orders along the parameter interval: choose a representative x in each open interval between distinct roots intersecting the query domain, every root in the domain, and any included endpoint not already represented. Their chronological sequence includes every possible original lexicographic rank order.

At these finitely many representatives, perturb the score polynomials by tiny distinct constants ordered by label ID. Every old strict inequality persists by the finite positive minimum gap, and ties become strict with exactly the intended ordering. Degree is still ≤m, and the strict pair order along these representatives can switch at most m times, since each sign change requires a distinct root between consecutive relevant representatives. There is no need for a geometrically representable perturbed stock: it only establishes the combinatorial property of the original labelled order sequence, and the graph is returned on original physical labels. Thus the entire abstract result applies to every original query, including boundary/tie orders.

Consequently a polynomial curve of fixed degree has a rank-cutoff halving graph with near-linear n·DS-factor·log(2+n/s) arcs, uniformly in the physical ambient dimension. For m=3 this is O(n α(Cn/s) log(2+n/s)), while the unrestricted three-dimensional affine query flat can require Θ(n²/s). Fixed m≤2 recovers the sharp Θ(n log(2+n/s)) worst-case from the straight-line lower. This theorem does not assert a matching inverse-Ackermann lower for m≥3.

The ordered workload theorem also applies to any finite strict ranking system with a provable bounded pair crossing count, not just polynomial curves. The bound is on graph arc count with exact rank semantics, not latency, score evaluations or distance approximation. In particular an arbitrary C∞ or analytic curve with no degree/crossing bound is not covered, even if it is arbitrarily close to a straight line: a separate counterexample shows complete-graph behavior.
