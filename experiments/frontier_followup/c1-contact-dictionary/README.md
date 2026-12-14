# C1: two absolute blockers versus exponentially many relative blockers

The [priced-cone theorem](../c1-all-radii-expiring-cones/README.md) leaves open whether a small number of outsider balls can serve a hard list. Here the answer depends strongly on the normalization.

There are connected full-log hard families of unit balls tangent to the same line where **two of the heavy witnesses suffice as a global dictionary**, one for the entire hit set of each ball, at any prescribed positive absolute angular and radial tolerances. On exactly this chart, a fixed relative-power test instead needs at least one different grid outsider per paid hit of a given ball, and Θ(2^d) outsider references globally (even allowing arbitrary off-grid balls) to serve all hits of a still hard subfamily, where d is the grid depth. We also give a general sufficient condition for relative dictionaries to be cheap.

## 1. The hard list

Use [note 49 §§2–4](../../../notes/49_congruent_balls_tangent_to_a_line.md) with depth d sufficiently large, Q=2^d, all Q columns and integer concentration K. The labels are the dyadic blocks of width 2^i and height 2^(d−i), both block indices even, 0≤i≤d. The ball at cell (s,t) contains exactly the retained blocks covering that cell. There are N=(d+3)Q/4 labels. Retain as witnesses all cells with at least k=floor(d/16) hits, each having at most d+1. By the path partition of [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md) a hitting set has size

    ≥ N−(k−1)Q/2 = Ω(N) = Ω((N/k) log(N/k)).

**Path direction and historical scope.** To check the hitting direction, let S be any selected subset of the retained blocks. At each layer consider *all* mother blocks, including ineligible ones. Round each of its two block indices down to even. Mark a block when the XOR of the original two parities equals the indicator that this rounded block was selected. At layer zero this gives one start per adjacent pair of columns. At each switch from i to i+1 the two inputs (2u,v),(2u+1,v) give one mark; the two outputs (u,2v),(u,2v+1) likewise give one mark. Join the two marks. The resulting Q/2 paths pass through every marked block exactly once. Each path's start column and end row form a cell whose covering blocks are exactly its path: the horizontal index is halved and floored at every step, while the vertical index is halved and floored in reverse. On even/even labels the mark means **not selected**. The resulting cell traces therefore avoid S and partition all N−|S| unselected labels. If S hits every k-heavy ball, each such cell has ≤k−1 labels, proving the stated bound. The same argument permits arbitrary label deletions by never selecting deleted blocks.

This is the ordinary primal full logarithm already proved in note 49, **not a new solution of C1**. In particular on this sequence N/k is Θ(2^d); to see the ordinary worst-case lower for every small ε, choose the largest sufficiently large d with k/N>ε (successive ratios stay bounded below), giving N=Θ(ε⁻¹ log(1/ε)). The [Dec 9 preprint v1](https://arxiv.org/abs/2612.15139v1) left that ordinary logarithm open after a different, double-logarithmic saddle construction. The [current C1](../../../notes/132_research_frontiers.md#c1) asks for **one and the same N-point sample** giving Ω(min{N,(N/k)(1+log(N/k))}) for every k simultaneously, not a new sample or a different replication factor for each k.

Each horizontal half (s<Q/2 or s≥Q/2) is hard on its own. Discard level d and count only labels of levels 0,…,d−1 within that half. Use the same path partition with Q/2 columns, translating that horizontal half to the left (its last retained level d−1 is either kept or absent; missing labels may be deleted). There are at least (d−2)Q/8 labels from the interior levels 1,…,d−2 alone, and the lower bound loses at most (k−1)Q/4. More precisely the resulting heavy **restricted** queries have no hits across halves below level d, but may gain one level-d hit in the original test. To transfer the bound without such extra hits, exclude level d by forcing t odd: replace t by t OR 1. At every level i<d this preserves the vertical prefix, while at i=d it removes the hit. Thus both original halves contain hard subfamilies on disjoint labels.

The witness intersection graph is nonetheless connected. Clearing the lowest binary bits of s,t adds endpoint hits and preserves all others. From even s,t switch to (0,t), then to (0,0); clearing any bits cannot decrease the number of eligible levels because eligibility tests just those individual bits that are constrained to zero. The first switch shares level d and the second shares level zero. This gives a path of heavy cells, ignoring duplicate vertices.

## 2. Absolute contacts are simultaneously cheap

Select D₀=(0,1) and D₁=(Q/2,1). Both have at least d−1 hits. For each B choose D from the opposite horizontal half. Level d is absent in D since its vertical index is odd. All remaining blocks are confined to one horizontal half. Hence D is an outsider at **every** hit of B. No singleton dictionary from the witnesses can serve its own hits.

After normalizing to unit radius the diameter of the entire center family is <2/(3K)=:b. At any hit p of B and **any** grid outsider D, distances to the centers are in [1−b,1+b], exterior slack ≤b, and the two inward unit directions differ by ≤2b/(1−b). For any given 0<η≤γ/4≤1/8 choose K large enough that b<η and

    2b/(1−b)+b/(2η)<γ.

Thus λ_D=1 alone satisfies the priced-cone certificate of §3 of the linked theorem. Even polynomially small tolerances in N only require O(log² N) coordinate bits by note 49. The same construction works for one prescribed polynomial-scale threshold along a sequence: replace every label by L close distinct copies preserving all finite strict signs and take threshold Lk. Hitting costs are unchanged by projection, N becomes LN and the ratio N/k is unchanged. Choosing L asymptotic to (N^a/k)^(1/(1−a)) gives threshold asymptotic to (LN)^a, 0<a<1. This is **not** a shared-sample polynomial band.

## 3. A relative test separates the same geometry

Write P_D(p)=||p−z_D||²−R_D². The grid comparisons are strict. Say D pays at p for B if

    P_D(p)≥0,         −P_B(p)>P_D(p)/32.

Restrict possible D here to the complete grid of note 49, even allowing light grid cells. For a block at level i with B inside, payment is equivalent to:

* i≥1 and D matches the block's horizontal prefix of d−i bits;
* the first i−1 vertical bits match and the i-th bit is flipped.

Indeed use the block's common normalization of [note 49 (3)](../../../notes/49_congruent_balls_tangent_to_a_line.md). In this normalization write F for negative power, h_j=1/(K8^j). Every inside cell satisfies h_i²/3 < F ≤ h_i² by the proof there. Horizontal mismatch gives |x|>15 and F<1−14², precluding payment. For a matching horizontal prefix and vertical first mismatch j≤i the same formula gives

    F ≤ (1/2+1/32)h_i² − (9/8)h_j².

Here the chord is >3h_j/2 from the first differing digit and its tail. For j<i this gives F<−32h_i². At j=i the chord is ≤(2+2/7)h_i, and the square-offset error is ≤h_i²/32, finite-radius loss ≤h_i²/1024. Hence −F<3h_i², enough to pay. At i=0 there is no vertical mismatch. All ratios are unchanged on normalizing the common radius.

Consequently one D can pay at most one label per B: the unique first differing vertical bit of B and D must be i. And D can pay on at most d labels in the entire grid, one prescribed horizontal and neighboring vertical prefix per level. Any subfamily still needing Ω(N) hits involves Ω(N) different labels, so paying on every such hit needs Ω(N/d)=Ω(Q) grid outsiders. Even allowing up to k/2 unpaid labels in each witness gives the same order if the retained hitting number is Ω(N): the union of paid labels itself hits every retained witness. Per witness at least k/2 distinct paying outsiders are then necessary.

For the matching upper bound, use at most Q heavy grid cells of the form (s,bitreverse_d(s)). For each level i≥1 block there is exactly one such cell having the indicated d−i horizontal and i vertical bits. For a uniform s the number of interior levels hit by this cell includes the number of disjoint successive pairs of zero bits among floor(d/2) pairs: at level i the required bits are positions i and i−1 in s counted from zero at the least significant bit. Thus the count dominates a binomial of mean floor(d/2)/4, and the fraction with fewer than k hits is exp(−Ω(d)) by the elementary binomial tail bound. Each discarded cell was assigned at most d labels. Discard those labels and all level-zero labels as exceptional, o(N) total. Delete from the original list any witness hitting an exceptional label: these witnesses are hit by the exceptional labels themselves, so the remaining list still requires Ω(N). Every remaining hit now has a paying outsider among the Q original heavy dictionary candidates. The dictionary need not lie in the pruned subfamily. Connectivity above concerns the unpruned list.

## 4. Global lower bounds even for arbitrary off-grid balls

Now allow each dictionary reference D to be **any Euclidean ball**, of arbitrary center and positive radius. Its power is still squared distance minus squared radius with leading coefficient one; arbitrary rescaling of individual functions is *not* permitted. The relative test uses the power at the original hit label and is not the angular plus absolute-slack price of §2.

At fixed level i and fixed vertical block start w, all sites have the same two transverse coordinates. In the unnormalized coordinates of note 49 their horizontal coordinates have spacing ≥16θ_i(1−1/(B₀−1)), where θ_i=B₀^i/16 and B₀ is that note's radix. This follows by looking at the highest differing horizontal digit; starts are aligned multiples of 2^i. For any eligible payment the monic quadratic in the horizontal coordinate given by P_D lies in [0,32θ_i² h_i²], by the bound on F in §3. The preimage consists of at most two intervals, each of length at most 2√32 θ_i h_i, by completing the square. Even this last length is less than the spacing. Thus **one arbitrary D serves at most two labels for each i,w**, even allowing different inside witnesses at each label.

For the pruned list constructed in §3, there are Ω(Q) distinct visible labels already at i=1. Indeed a uniform cell has s odd and hits level one with probability 1/8 (s bit 1 and the highest t bit are zero). The probability of lightness is exp(−Ω(d)), since interior-level eligibilities are independent Bernoulli(1/4) tests on disjoint bit pairs of the two independent words. Conditional on nothing, a fixed block is seen with probability 1/Q, so all discarded labels at positive levels together affect at most d exp(−Ω(d)) of the cells. Odd s excludes level zero. Hence a positive fraction of Q² cells survive and hit level one. Each such label occurs in at most Q cells, and the unique retained vertical start there is zero. This proves Ω(Q) arbitrary references for full payment, matching the Q grid upper bound for that list.

There is also an exponential obstruction if the goal is only to pay on ≥αk hits of every retained witness, for any fixed 0<α≤1. Set b=floor(αk/2). Each ball has at most b hits on the last b levels i>d−b, so the paid labels at i≤d−b alone form a hitting set, hence number Ω(N). One arbitrary D can serve at most 2Σ_{i=0}^{d−b} 2^i < 4·2^(d−b) such labels, proving Ω(d·2^b) references. This part applies to any sublist still requiring Ω(N) labels. It does not assert the one-label-per-witness property for nongrid outsiders.

## 5. Positive criterion not limited to the grid

For arbitrary balls and any fixed δ>0, assign allowed pairs (p,D) of original labels and outsider references, P_D(p)≥0. Let L be their total count. For each D partition its labels by the zero bin and the positive power bins [b,(1+δ)b), b=(1+δ)^j for j integral. In one positive bin the affine test

    P_B(p) − P_D(p) + (1+δ)b < 0

implies membership in B and includes every label in the bin with −P_B(p)>δ P_D(p). In the zero bin use P_B−P_D<0. The quadratic terms cancel. If every desired B gets at least m distinct paid labels from at most t of these (D,bin) groups, strong halfspace nets in three dimensions applied at threshold ceil(m/t) in every group cost O(tL/m) altogether, with no multiplier for the number of nonempty bins. See [the rank lemma §1](../c1-darboux-rank-obstructions/README.md) for the linear halfspace-net input. Thus tL=o(N log(N/k)) prevents a full-log example when m is a constant fraction of k. In the chart above, already t=Ω(d) even allowing arbitrary choices from its complete grid, and the angular dictionary of two does not help.

**Exact controls.** Run python3 -B check.py here with the repository's note 49 verifier available. It verifies every selection and every switch through depth 3, then every retained label against every grid cell at depths 4–6 (using finite heavy threshold 2 for connectivity), relative prices, bit reversal, and the nongrid spacing inequality. These finite controls are not the asymptotic proof.

The comparison concerns the fixed-scale unit-ball realization, not a claim that the earlier [saddle reduction, Theorem 1.1(1)](https://arxiv.org/abs/2612.15139) itself yields a full logarithm.
