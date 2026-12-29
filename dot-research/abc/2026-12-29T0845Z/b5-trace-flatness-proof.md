# Trace flatness, hidden comparison tree-depth, and a structural entropy obstruction

**Setting.** Free-placement planar polar networks; paid hidden variables are represented by opposite physical poles linked by matching edges, old-to-old comparison wires forbidden, inter-pair comparisons allowed. We study the hidden sign bank W⊆{0,1}^t and its coordinate-subcube traces, not arbitrary graph algorithm complexity. Remove unproductive hidden pairs, or retain only a bank for which the actual clique traces are known nonempty. The preceding exact physical clique thresholds c(t)=2t for t<=7 used finite sign-trace inventories. Here is a general quantitative obstruction without enumerating any fixed larger t.

## 1. A probability invariant and the planar entropy bound

For a nonempty bank W, let q(W) be the least real q>=1 for which there is a probability measure μ on W satisfying

    μ(S) >= q^{-d}

for every nonempty trace S=Q∩W where Q is a coordinate subcube fixing d coordinates. It is enough to check the minimum d generating a given nonempty trace. Call q(W) its **trace-flatness parameter**. A finite q always exists (the uniform measure works with q=max(1,|W|), because each nonempty trace contains a corner, and a proper contact pattern fixes at least one coordinate). The least q is attained: the finite inequalities are continuous in q and μ, and the feasible probability simplex is compact. If W is a singleton this parameter is one. Otherwise it is strictly larger than one because the distinct single-corner full specifications cannot all have mass one.

This invariant gives a directly checkable probability or linear-program certificate at a fixed q: take variables μ_x>=0, require sum μ_x=1, and impose one linear inequality per nonempty trace. Equivalently, minimize total nonnegative mass subject to the trace lower bounds and check that optimum is at most one. By ordinary finite linear programming duality this minimum is the maximum of sum y_S q^{-d(S)} over fractional trace packings y_S>=0 with sum_{S containing x}y_S<=1 for each corner x. No algorithmic efficiency beyond exact feasibility of these finite constraints is asserted. This is conceptually related to, but independent of, the integer weight-cover certificate used to close the seven-pair finite theorem.

In a physical realization of an old clique K_n, the n old contact subcubes have nonempty mutually disjoint traces of costs d_i, as established by the exact real-valued projection and positive-sign perturbation argument. Contracting hidden matching edges and deleting hidden comparisons yields the simple planar bipartite old-to-pair incidence graph, so

    sum_i d_i <= 2(n+t)-4.

For any feasible flatness measure with q>1, disjointness gives

    1 >= sum_i μ(S_i) >= sum_i q^{-d_i}
      >= n q^{-(sum_i d_i)/n}

by convexity. Hence

    n log_2 n <= log_2(q(W)) · (2(n+t)-4).

For q(W)=1, disjoint positive-mass traces allow at most one old vertex, so the same inequality is interpreted directly without a logarithm base q. In particular any clique with n>=2t and n>1 must satisfy q(W)^3>n, since the average contact budget is strictly less than three. A uniformly bounded q across arbitrarily growing banks implies n=O(t/log t) for q>1 fixed: once n>=q^4, move 2n to the left and obtain n log n<=4t log q. Thus large near-2t clique capacity requires increasingly severe rare-trace behavior relative to the number of contacts, under every probability measure on W, not simply a large number of hidden variables.

## 2. Product law

If W=W_1×W_2 on disjoint coordinate sets, then

    q(W)=max(q(W_1),q(W_2)).

For the upper bound, use the product of optimizing probability measures with q equal to the larger parameter. A nonempty subcube trace in W factors into nonempty traces in the factors, and their fixed-coordinate counts add, so their probabilities multiply to at least q^{-d}. Conversely any measure on W witnessing parameter q restricts by taking marginals to feasible measures on W_1 and W_2: each factor trace can be tested by a contact pattern specifying only that factor. Therefore q is at least each factor parameter. This holds for arbitrary factorizations, not just two components, and is not an assumption of statistical independence of unknown physical assignments. It allows separate structural sign-bank parameters to combine precisely.

For instance the unconstrained k-cube has q=2 for k>=1 by the uniform measure and the two disjoint choices of any single coordinate. This recovers its stronger entropy obstruction rather than the weak exponential count |W|=2^k.

## 3. Exact sign-flatness for threshold chains and one-zero banks

Let C_k be the k-coordinate monotone threshold bank with words 0...01...1, one for each of k+1 possible cuts. The two extreme words are each specified by one coordinate: the first coordinate one forces the all-one word, and the last coordinate zero forces the all-zero word. Each of the k-1 interior cut words is specified by its adjacent zero and one. These k+1 disjoint singleton traces imply that a feasible measure at q satisfies

    2/q + (k-1)/q^2 <= 1,

hence q>=1+sqrt(k). Conversely choose each extreme word's probability 1/q and each interior word's probability 1/q² at q=1+sqrt(k). They sum to one by the displayed equality. A nonempty one-coordinate trace includes one extreme word, giving probability at least 1/q. Every nonempty trace fixing at least two coordinates contains a word of mass at least 1/q²>=q^{-d}. The zero-coordinate trace is all W. Thus

    q(C_k)=1+sqrt(k).

The two-row geometric lower construction uses a threshold chain on t-1 variables and an independent binary row label. The product law and q(C_k) identify its exact flatness 1+sqrt(t-1) for t>=2. This shows concretely how long-range propagation along a simple chain permits rare singleton traces served by only two contacts; the unconstrained full cube has no such property.

Another exact example is Z_k, the k-coordinate bank of all words with at most one zero. For each coordinate, setting it to zero is a singleton trace of one contact. The all-one word is a singleton trace of k contacts. The k+1 disjoint singleton traces imply

    k/q + q^{-k} <= 1.

For k>=1 there is one root q>1 of equality. Assign mass 1/q to each one-zero word and q^{-k} to the all-one word. Any nonempty trace specifying a zero contains just that singleton of mass 1/q; if it specifies only ones but leaves an unspecified coordinate, it contains some one-zero word and has mass at least 1/q, and the fully specified all-one trace has exactly q^{-k}. Hence the minimum parameter is precisely the unique root of k/q+q^{-k}=1. This bank can have large flatness even when simple sign-state counts are modest. Its formula is a sign-bank statement, not a claim that its full hidden comparison graph is plane for arbitrary k.

## 4. Bounded comparison-graph tree-depth limits flatness

Let G be the hidden comparison graph on pair labels (an edge whenever some comparison wire joins poles from distinct pairs). Any such pair may have one or several signed comparison wires; their conjunction defines an allowed subset of the four sign pairs. Unary restrictions, if present in a generalization, do not affect the following argument. Suppose G admits a rooted elimination forest of height h, counting vertices on the longest root-to-leaf path, such that every edge joins an ancestor to a descendant. This is the usual definition of tree-depth at most h. The forest is a supplied structural certificate; it need not be obtained from a particular comparison network drawing. Its root-to-leaf height is not the total number of vertices or the size of a connected component.

We prove q(W)<=2^h for every nonempty W defined by these binary comparisons. Given assigned ancestor signs, the constraints within different descendant subtrees are independent: an edge between different such branches would contradict the required ancestor-descendant condition. Generate a feasible sign assignment top-down. At each vertex, choose uniformly from its one or two signs that permit a satisfying completion of that vertex's whole subtree with the assigned ancestors. There is at least one such sign at every step by induction; different child subtrees extend independently once their shared ancestors are assigned. This defines a probability distribution supported on W. A full satisfying assignment has positive probability since each of its choices is allowed.

Now take any nonempty trace fixing d vertices and choose an arbitrary satisfying vector in that trace. Include these vertices and all their ancestors in a downward-closed set A (closed towards roots). It contains at most hd vertices, since each chosen vertex has at most h ancestors including itself. The probability that the sampler agrees with the chosen vector on every vertex of A is at least 2^{-|A|}: each fixed choice in this ancestral restriction has conditional probability either one or one half; omitted descendant subtrees integrate to probability one because their conditional samplers are normalized. Therefore the event that all specified trace contacts agree has probability at least 2^{-hd}. This holds for every trace with the same sampler, not a distribution reselected for each trace. It proves q(W)<=2^h.

Combining with Section 1:

    n log_2 n <= h (2(n+t)-4).

In particular if n>=2t>0 then log_2 n<3h; any near-linear clique capacity requires the tree-depth of the hidden comparison graph to grow logarithmically. A bounded tree-depth graph, even if it has one connected component with arbitrarily many hidden pairs, permits only n=O(t/log t). This is a different structural obstruction from the earlier bounded connected-component theorem (whose stronger finite ceiling did not apply to unbounded-size but shallow trees). It is not a universal c(t) bound nor a claim that tree-depth alone characterizes optimal networks. It is a measurable necessary condition intended for further t>=8 investigation.

## 5. A stronger explicit shallow example: arbitrary star banks

For a star comparison tree with one forbidden sign pair per edge, flip each leaf if necessary so the forbidden leaf sign is zero. Depending on which center sign is forbidden with that zero, partition the leaves into two groups A and B. In one center state all A leaves are forced one and B leaves free; in the other center state all B leaves are forced one and A leaves free. There may be no leaves in one group.

A probability measure of parameter q=3 is explicit: choose the center sign equally likely, then in its free group choose leaves independently with probability 2/3 for zero and 1/3 for one, and set all forced leaves to one. A trace including the center sign has probability at least (1/2)(1/3)^{d-1}>=3^{-d}. A feasible trace without the center but specifying a zero fixes the compatible center branch; choose one specified zero, of joint center/leaf probability (1/2)(2/3)=1/3. Each other compatible free specified bit has conditional probability at least 1/3 and forced ones have probability one, so the trace satisfies the required bound. A trace specifying only ones on leaves splits between the two center branches; if d_A+d_B=d, its probability equals (3^{-d_A}+3^{-d_B})/2>=3^{-d}. Thus every such star, regardless of number of leaves, has q(W)<=3.

The two-group bound is asymptotically sharp if both groups grow. Partition each center branch by the first zero in its free group (requiring i successive specified bits for the i-th part) and by the all-ones remaining case, specified with the center sign too. For group sizes a,b this gives disjoint traces whose lower total mass is

    sum_{i=1}^{a+1} q^{-i} + sum_{i=1}^{b+1} q^{-i} <=1.

As a,b tend to infinity, the right limiting constraint is 2/(q-1)<=1, so the optimal parameters tend to three under the upper bound.

If all leaves are in the same orientation group (homogeneous star), an even smaller constant works. Let q=(3+sqrt(5))/2, the positive root of q²-3q+1=0. Choose the forced center branch with probability 1/q, and its free-center branch with probability (q-1)/q. In the free branch, independently choose leaf zero with probability 1/(q-1) and one with probability (q-2)/(q-1); the latter is at least 1/q by the defining polynomial. The joint free-branch and one specified zero probability is exactly 1/q, and every additional specified free bit costs at most another factor q^{-1}. Traces involving the forced center branch or only positive leaf specifications have at least the exceptional branch mass 1/q where compatible. Traces specifying the free center sign alone or together with other bits also obey the bound because its probability is at least 1/q. Thus homogeneous stars have q(W)<3 uniformly. A lower partition of the forced center state (one contact), the free branch's first-zero traces, and its all-ones trace including the center gives for l leaves

    1/q + sum_{i=1}^{l+1} q^{-i} <=1,

which tends to 1/q+1/(q-1)<=1 and hence forces q≥(3+sqrt(5))/2 asymptotically. This contrasts directly with the unbounded q=1+sqrt(k) of long monotone chains with the same number of variables.

Consequently, a hidden comparison network which is a star with an arbitrary number of leaves and one forbidden pair per edge cannot achieve large n≈2t old cliques. In particular if n>=2t, then n<q³<=27. This is an analytic obstruction, not a finite enumeration of contact banks.

## 6. Independent finite controls

The standalone replay tests the ancestor-conditioned sampler exactly using dyadic integer probabilities. It generates all one-forbidden-or-no-restriction comparison banks on three fixed ancestor forests of heights two and three (625, 15,625 and 625 choices), computes legal vectors independently, and verifies total mass one and every nonempty ternary trace inequality. It also samples 512 arbitrary multiple-wire allowed-pair relations on each forest with a fixed generator, retaining nonempty solutions and again checking exact probabilities. In the five-vertex branching height-three forest, more than 1.95 million nonempty trace inequalities are checked. These tests do not extrapolate the height bound: the top-down argument proves it for all heights and sizes.

For threshold chains through k=64 the replay brackets each algebraic q by exact adjacent rationals on a 1/1000 grid using its defining polynomial and checks a rational constructive measure on every possible interval trace. For one-zero banks through k=32 it brackets the unique defining root by BigInt polynomial inequalities and checks all possible trace types against exact weights. For star orientations through six leaves it verifies every orientation with the rational q=3 measure and every nonempty ternary trace, and checks the homogeneous q upper approximation 21/8 with exact BigInt weights. The explicit formulas prove the structural result for all sizes; these controls verify representative geometry and all finite examples arithmetically.

**Scope.** This is a general necessary-condition and exact sign-bank invariant theorem, independent of c(t) enumeration. It gives a natural explanation for why long strict propagation paths, rather than the number of paid pairs alone, matter in large planar clique capacity. It does not settle c(t) for t>=8 and does not claim a global optimizer of q or tree-depth that is efficient on arbitrary banks.