# Sparse head erasure at its actual mass, with arbitrary weights

The [dense-size sparse-test bound](../c1-head-sparse/README.md) can be recalibrated to the **actual** sample size, even for exponentially sparse populations. We retain the rank-five toggle and median recursion, but replace the unused-space budget by charging unchanged symbol subtrees. A narrow band of local weights avoids losing the whole improvement when summing thresholds.

## Statement

There are N labels of arbitrary positive weights, total W, with arbitrary repetitions and holes. At any level i=1,…,d a label carries arbitrary binary words x,y of lengths i,d−i respectively; **no terminal-zero condition** is needed. A test specifies a∈{0,…,d−1}, two d-bit words s,t, and optionally a contiguous interval of allowed levels. It takes the labels in that interval with

    i>a,    x[a+1:i]=s[a+1:i],   y=t[1:d−i].

Use any subset of such tests admitting strict linear signs on one common assignment of rows of dimension at most five. In particular this applies to **any** such traces realized by actual balls on a common sample in three dimensions. Combine copies at identical addresses by summing weights, keeping any one representative row. The test subset may be chosen after the placement. Write τ_k for the cost in actual labels to hit all selected traces of weight ≥k. With J=log₂log₂ d, as d tends to infinity,

    Σ_{k∈2^ℤ} k τ_k = O(W d² (1+log J)²/J) = o(W d²).               (1)

The sum covers all thresholds jointly with the **union over a** at each k. In particular when d=O(log N), unit weights, only o(log N) dyadic thresholds can reach c(N/k)log N for a fixed c>0. The bound concerns the indicated traces, not arbitrary other balls, and does not resolve C1. An optional variant permitting earlier levels i≤a is given below.

## 1. A block as a tree of local symbol tables

Put L=floor((log₂ d)/4) and B=ceil(d/L). Partition levels into consecutive blocks of length L, allowing a shorter last block. For dyadic k write h=k/(2B); these h also run in ratio two. We can buy all bundles of weight ≥k/(2L) on levels i with ℓ<i≤ℓ+L and ℓ<a<i in their own block (ℓ is its lower boundary). A bundle at scale a fixes the level, x[a+1:i] and y. For each fixed a these bundles partition the eligible labels, and each label is eligible at <L such scales. Buying one representative per heavy bundle thus costs, after multiplication by k and summation over k, O(W L²) by the geometric series. In a missed query the block straddling a contributes <k/2 since each level takes at most one bundle. Some block with ℓ≥a must consequently contribute ≥h.

Fix one block ℓ+1,…,ℓ+l, l≤L. Separate its labels by exterior t prefix y[1:d−ℓ−l]. In each such pool build a binary trie reading x[1:ℓ] from the **right**. A node Q at depth ℓ−a stands for the exterior word x[a+1:ℓ], matching the corresponding s bits. Each label below Q has fixed local symbol

    (i, x[ℓ+1:i], y[d−ℓ−l+1:d−i]).

These symbols do not change as one goes to the parent. Write w_Q(U) for the total mass of symbol U under Q. The labels there with symbol U are exactly a bundle. Over all nodes of all pools the summed mass is ≤(d+1)W, since each label belongs to just one block and one node per depth.

A test at that node has local signature σ: the l bits of s and l bits of t left in the block, and the clipped allowed interval, at most C L²4^L possibilities (allowing an empty interval). A signature is present if at least one selected test has it there. The signature specifies which symbols are taken, independently of Q; of course only occupied ones matter. For the rank argument we use the **original** present signatures, not just tests left after purchases.

## 2. Paying once for absence of a toggle

For each signature σ and each symbol U taken by it, call a node Q exceptional for (σ,U) if σ is present, w_Q(U)>0 and **no strict ancestor with σ present contains a U-label outside Q**. At comparable exceptional nodes the physical sets of U-labels agree: apply the lower node's definition to the upper node. Incomparable nodes have disjoint sets. Thus the *distinct* such sets for this (σ,U) are disjoint. Buy one representative per distinct set of mass ≥h/(2L). The integrated bill, multiplied by h and summed over h, is O(L) times the total mass of these distinct sets by geometric summation. For each σ the U's partition a subset of the pool. Summing over pools, blocks and signatures therefore costs

    O(W L³4^L)   in h units, or   O(B W L³4^L) in k units.            (2)

For a missed test, every taken U of mass ≥h/(2L) consequently has an ancestor repeat with extra U-labels. For each such U and Q, choose the **nearest strict ancestor with an extra U-label**, irrespective of signature, and choose one actual extra U-label there as marker. Every qualifying ancestor repeat contains this same marker by nesting. The test at Q misses the marker since its exterior s word differs; the repeated test at the ancestor takes it. On arbitrary fixed representatives in Q of the endpoint symbols, both tests agree on every sign: their signatures are equal, the ancestor's exterior suffix matches, and those representatives lie inside Q. No sibling occupancy hypothesis is used.

## 3. A local counting lemma with the actual number of symbols

Fix a node and one weight class of n occupied symbols of mass ≥h/(2L), and consider the missed tests there. Record the sequence of hit symbols from this class in increasing level order. A stretch is a contiguous portion of this hit sequence. Its endpoint symbols determine it: the last gives all needed horizontal local bits, the first all needed vertical local bits, and the interval includes the intervening levels. Class occupancy is fixed. At one level there is at most one hit symbol.

For a gap limit g∈[1,L] the number of nonempty stretches whose consecutive hit levels differ by ≤g is at most

    n · 2^{g+O((log₂ L)²)}.                                       (3)

To check the recurrence, fix endpoint levels and an interior median hit U. For each distinct endpoint pair with that median, take the test and its repeat from §2. Among the vertices (symbols of the two endpoint levels) they each take exactly those two representatives, with opposite signs on the common marker for U. The [rank-five graph lemma](../c1-head-sparse/README.md) bounds the edge count by 193 times the number of its incident vertices. Each such vertex paired with U gives a distinct half-stretch on its side; summing over U counts those half-stretches once per side. For at most p hits, the maximum count over fixed endpoint levels therefore satisfies

    F_p ≤ n·2^g + 386 L F_{floor(p/2)+1}     (p≥3),    F₂≤ n·2^g.

Indeed a singleton has ≤n choices, and for a pair at distance e≤g each left symbol allows ≤2^e right symbols, from the additional e horizontal bits. The recurrence has depth O(log L); summing over endpoint levels proves (3). It is crucial to count n, not the size of the unoccupied binary address space.

## 4. Net for many hit symbols in a class

Write j₀=floor((log₂ L)/2). For any real r>0 we can hit all the recorded paths having ≥r hits by buying

    O(n L/(r j₀))                                                   (4)

representatives (if r>L there is nothing to do). Set g_j=floor(L/2^j), j=1,…,j₀. Splitting a path at gaps larger than g_j yields C_j pieces with Σ_j g_j C_j≤3L: each gap e is charged <2e. Some j therefore has a piece of size ≥r j₀ g_j/(3L). Independently sample at rate min{1,12 L/(r j₀)}. When this is below one, the chance of missing any such piece is ≤exp(−4g_j). By (3), summed over j the expected number of missed pieces is O(n/j₀), since g_j≥√L−1. Add one representative per missed piece to prove (4).

## 5. Weight truncation and integration

Let D=L/log₂ L. At every node buy a representative of every symbol of mass w≥h/D. Its total h-price over h is ≤2Dw. Below h/(2L) all taken symbols together contribute <h/2. In between, split masses into intervals [v,2v) starting at v=h/(2L) and doubling, truncating the last interval at h/D. There are at most A=ceil(log₂(2L/D)) classes. A remaining h-heavy block test must take mass ≥h/(2A) in some class, hence at least r=h/(4Av) hits there. By (4) this class costs in h units

    O(A n v L/j₀) ≤ O(A L/j₀) × (total mass of the class).

Each fixed node-symbol of mass w appears in the intermediate classes only for Dw<h≤2Lw, at most A+1 thresholds. Summing the h-prices over the nodes, then multiplying by 2B to convert to k units, gives

    O(B(d+1)W [D + A(A+1)L/j₀]).

This proves (1), since j₀=Θ(J), A=O(1+log J), and both (2) and the straddling charge are lower order. For d below an absolute constant the bound O_d(W) follows by buying all combined addresses at all k≤W.

**Optional earlier levels.** One may also permit each test to include i≤a within its allowed interval with only y=t[1:d−i] required (the entire x is ignored). Split the threshold in half between the two parts. The extra part is a contiguous segment of a single vertical trie path, each node weighted by the full mass of its y word at that level. Assign consecutive half-open intervals of these lengths along every path from the root. Mark nodes meeting a lattice of step k/2 with a common uniform offset, buying one representative per marked node. Every such segment of mass ≥k/2 is hit, at expected price ≤2W/k. There are ≤d·2^d occupied vertical addresses; below W/(d·2^d) take all, so this costs O(dW) integrated. The rank proof for later levels is unchanged: all endpoint and marker levels in a local block are >ℓ, and all repeats are at scales ≤ℓ.

Run python3 -B check.py for exact finite controls. Arbitrary lists in this replay need not satisfy rank five; it checks the combinatorial inputs to the geometric counting argument.
