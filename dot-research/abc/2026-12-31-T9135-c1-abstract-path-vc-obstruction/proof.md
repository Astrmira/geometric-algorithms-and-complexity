# C1 abstract comparator: a single uniform product address law has full-log at every scale, but its all-depth neighborhood relation has infinite VC dimension

This is an explicit **nonphysical** model and a rigorous obstruction to using it as the missing true 3D ball fixed-law construction. Each individual depth has a constant VC-dimension bound, but the natural union across depths violates the most basic ordinary-ball VC requirement. The work isolates a multiscale path intersection mechanism and shows exactly why the uniform fixed address law alone does not solve C1/C3. No claim about a selected alternate physical subfamily follows.

The finite combinatorial input is the Pach–Tardos parity-row avoiding-path lemma as reproduced in the user's main paper/geometric-transversals/chapters/01-grid.tex, lemma lem:paths. We use it on **whole paths as selected objects**, not only the finite row-stock of that lemma.

## 1. Fixed product address law and its path-neighborhood traces

Let Ω={0,1}^N×{0,1}^N with independent fair bits (uniform product law μ). At depth d≥1 write n=2^d and identify truncated words with cells (s,t)∈[n]_0² in the main dyadic table. At each level i∈{0,…,d}, horizontal prefix length j=d−i, a full row cell rectangle fixes those j horizontal and i vertical bits. Keep a row only if both prefix codes p,q are even (last fixed bit zero; an empty prefix is even). Let H_Q denote the set of kept rows containing the query cell Q under this exact definition, as in main.

Define a new range on Ω for each finite depth-d query cell Q by

    U_d(Q) = {P∈Ω: H_(P truncated to d) ∩ H_Q ≠ ∅}.

Equivalently U_d(Q) is a union of whole binary product cylinders of μ-mass 1/n, one for each kept row in H_Q. Thus each selectable support point represents its entire address path through the table, not a single row. This union is generally not an actual ball trace. It is not the same assertion as finite row hitting.

For selected M support points their union of kept rows S has size at most M(d+1). There are M_d=(d+3)n/4 kept rows in total. If M<n/16, then M_d−|S|≥(3d+11)n/16. The main avoiding-path lemma gives n/2 query cells whose H_Q avoid S and cover all unused kept rows. At least one such Q has L=|H_Q|≥(3d+11)/8≥3d/8. Our U_d(Q) misses every selected support point by its defining row intersection.

For these L rows r_i along Q, distinct levels i,j give exact cylinder overlap

    μ(r_i)=1/n,       μ(r_i∩r_j)=n^{−1}2^{−|i−j|}.

Indeed the intersecting cylinders fix the longer of their respective prefixes, totaling d+|i−j| bits. Let Z be the number of them containing a random P. Then E Z=L/n and E Z²≤3L/n (sum the geometric series around each marked row). Cauchy–Schwarz gives

    μ(U_d(Q))=Pr(Z>0)≥(E Z)²/E Z²≥ L/(3n)≥d/(8n).

Thus at inverse mass R_d=8·2^d/d, hitting the depth-d ranges of mass≥1/R_d requires at least n/16 support points. For d≥2 the R_d increase by consecutive factor 2d/(d+1)∈(1,2). For any sufficiently large R choose d with R_d≤R<R_{d+1}; then the same witness mass is ≥1/R, and n/16=Ω(R ln R). This is **one** fixed law on Ω serving all depths, not a generation-wise changing law.

There is a matching universal upper for the abstract range union over all depths on this fixed law. At depth d any range has mass ≤(d+1)2^{-d}. Hence for μ-mass≥1/R only depths d≤D(R)=log₂ R+log₂ log₂ R+O(1) are relevant (choose an integer D with 2^D=O(R lnR)). Take the 2^D address points whose first D horizontal bits enumerate all words and whose vertical first D bits are their reversal, with fixed arbitrary further tails. Every dyadic product row of any depth≤D contains one such point: horizontal prefix fixes initial j bits and vertical prefix fixes final i bits of the horizontal word, with i+j≤D. Thus the net hits every nonempty U_d of relevant depth. This gives fixed-law measure H(R)=Θ(R lnR) **at all large R**, but only for this abstract family.

For completeness iid actual-address observations also have the all-scale lower at k≥ln N, for R=N/k sufficiently large. Increase a fixed mass factor C_*>1: choose d with R_d≤R/C_*<R_{d+1} so the guaranteed missed range has true mass ≥C_*/R. Uniform Chernoff failure probability that any such depth-d true range contains <k sample labels is at most n² exp(−c C_* k) (there are n² queries), summable over N and its ≤N thresholds since n=O(R lnR)≤O(N lnN). Choose C_* large once. Thus almost surely eventually every selected label net below n/16 misses an actual k-heavy range at that threshold, with lower Ω(R lnR). Repeated truncated addresses cause no problem because the union of rows of M selected labels still has ≤M(d+1) members. For k<ln N, monotonicity and the lower at ceil(ln N) give Ω(N). This is an abstract all-prefix lower, not an ordinary-ball result and not a generic finite-VC sample bound for the all-depth family. The latter has infinite VC dimension as proved next.

## 2. Each fixed-depth path-neighborhood family has bounded VC dimension

Fix d and any m labeled data cells. Their two binary prefix tries can be compressed by suppressing unary chains. The number of compressed edges/leaf terminal cases (including a possible common initial unary chain) is O(m) in each trie. Varying a query coordinate along one such edge family means that its first disagreements with samples in the active descendant group occur at one common variable prefix length ℓ along that edge; all other sample longest common prefix lengths are fixed. Include exact sample-word matches as terminal cases with fixed d-length. This describes every query prefix. It is a partition by O(m) edge/terminal choices, regardless of d; long unary chains merely lengthen the one variable scalar.

Two data/query cells share a kept row at depth d iff there exist j+i=d with j≤their horizontal longest common prefix, i≤their vertical longest common prefix, and both fixed prefix-ending bits zero (empty prefix allowed). Whenever prefixes match, those ending bits are equally the corresponding sample's own bits.

Fix one compressed edge/terminal choice in each coordinate, with variable lengths ℓ_x,ℓ_y. Partition the m samples into four groups according to whether their horizontal/vertical longest common prefix varies in the corresponding active descendant group. If neither varies the membership is constant. For horizontal-only active samples, the existence of an eligible pair (i,j) is a nondecreasing Boolean function of ℓ_x, with vertical cutoff fixed and parity eligibility determined by that sample's own bits; so this group has at most m+1 membership patterns. Likewise the vertical-only group has at most m+1. For the both-active group all sample points share the same prefix bits in both coordinates along the two fixed compressed edges, up to each chosen longest-common-prefix length. They have the same two prefix lengths at that query, so the possible eligible pairs are identical and the **entire group** has one common Boolean value. The combined fixed-edge-pair trace count is therefore at most 2(m+1)². Summing over O(m²) edge-pair choices gives polynomial shatter bound O(m^4), independent of d.

In particular each individual fixed-depth family has a uniformly bounded VC dimension (we do not claim it is ≤4). This finite-depth fact does not extend to the union over all d, since the query condition i+j=d couples the two cutoff lengths across depth changes. An ordinary 3D ball realization on a fixed support for *all depths* needs one single VC-4 family, not a separately bounded family with changing parameters.

## 3. Exact unbounded cross-depth shattering, even with one query address

For any m≥1 construct m actual Ω address points and one single infinite query address Q0 such that its depth choices alone realize all subsets of the m points. This proves infinite VC dimension of the all-depth abstract path-neighborhood relation, an absolute obstruction to simultaneous ordinary-ball realization.

Let Q=2^m. Label all subsets S⊂[m] by distinct integers q_S∈{1,…,Q}, including the empty set. Put M=4Q, L=16 M Q (an even integer), and

    α_S=L/2+M q_S,
    β_S=L+q_S−α_S=L/2−(M−1)q_S.

These are integers in [L/4,3L/4], and all relevant α_S,β_S are distinct with respect to S.

Make the horizontal word of Q0 have zero bits exactly at indices

    j_{i,S} = (i−1)L + α_S    for 1≤i≤m, S containing i.

Make its vertical word have zero bits exactly at indices

    t_{i,S} = (m−i)L + β_S    for 1≤i≤m, S containing i.

Every other bit is one. Choose the m data paths P_i so their horizontal longest common prefix with Q0 is exactly iL and vertical longest common prefix exactly (m+1−i)L: copy those prefixes, flip the next bit in each coordinate, and fill remaining bits arbitrarily. The data paths are distinct. For each subset S use the query Q0 truncated at

    d_S=mL+q_S.

This exceeds both prefix cutoff lengths of every P_i, so an empty prefix in either coordinate cannot participate in a common row (the other prefix would have to match through d_S). An eligible share therefore requires a positive horizontal zero index j and vertical zero index t of Q0 with j+t=d_S, j≤iL and t≤(m+1−i)L.

We check all possible cross pairs of zero indices exactly. If j originates from sample group i and t from group k≠i, their sum is

    (m−1+i−k)L + α_U + β_V.

Since α_U+β_V∈[L/2,3L/2], this cannot equal any target depth mL+q_S (all q_S<L/2): for i−k≥1 the sum is at least mL+L/2; for i−k≤−1 at most (m−1/2)L. If i=k, their sum is

    mL+q_V + M(q_U−q_V).

Since all q_S differences have absolute value<M, equality to d_S requires q_U=q_V=q_S, i.e. U=V=S. Such a pair was inserted exactly when i∈S.

Furthermore the pair (j_{i,S},t_{i,S}) lies exclusively in the i-th sample's allowed prefix rectangle: (i−1)L<j<iL and (m−i)L<t<(m+1−i)L. Every sample of index k<i has horizontal cutoff too small, every k>i vertical cutoff too small. Hence the true abstract neighborhood U_{d_S}(Q0 truncated to d_S) contains P_i **iff i∈S**, with no other common eligible row possible by the exact sum exclusions. This includes the empty set (no corresponding zero pairs). Therefore every subset S of the m data address paths is realized, for arbitrarily large m, by changing only depth of the same query address.

Any single ordinary ball range family on actual 3D point images has VC dimension at most four (and any finite set of images possibly noninjective cannot increase shattering). So this exact path-neighborhood family, despite its uniform fixed-depth VC bound and fixed-product full-log law, cannot be faithfully transferred at all depths to balls under one fixed physical support map. This is a new precise obstruction for this natural product-path mechanism: it is **not** a proof that another, selected or altered, path architecture cannot work. It also does not prove any impossibility theorem for original C1/C3.

## 3b. The VC obstruction persists after restricting to long, genuinely mass-heavy abstract paths

The previous sparse-zero shattering queries could have few kept rows. One might try to rescue the fixed-law transfer by retaining at each depth only queries with |H_Q|≥3d/8, which suffice for the PT lower. The infinite VC obstruction still holds in exactly that heavy subfamily.

In the construction of Section 3, let K be a fixed integer at least 3(mL+Q) for this shattering bank. Prepend K zero horizontal bits to the query word and all its m sample words. All originally chosen horizontal zero indices j and horizontal cutoff iL are shifted by +K. The vertical prefixes/cutoffs remain unchanged; additionally set **every query vertical bit with index >mL** to zero, and preserve the sample's exact original vertical lcp with this newly padded query by the same copy-prefix/flip-next definition (all sample vertical cutoffs ≤mL). Use depths d'_S=K+d_S. For each j=0,…,K, the complementary vertical index d'_S−j is strictly greater than mL and at most d'_S. Both query prefix-ending parity conditions are therefore satisfied (including the empty horizontal prefix at j=0), giving K+1 distinct marked rows on that query's actual path. None of these added rows can intersect any sample path, since their vertical prefix is longer than every sample vertical lcp. Any common eligible row with a sample must instead have vertical index≤mL, hence horizontal index>K, with original shifted zero indices. Subtracting K gives exactly the old cross-sum test of Section 3; it has precisely the same trace S. Vertical padding zeros cannot participate in any sample intersection by its cutoff. Thus every subset is still realized, now with at least K+1≥(3/4)d'_S kept rows. By the overlap estimate of Section 1 each such abstract range is genuinely heavy at scale Θ(d'_S/2^{d'_S}).

Consequently the all-depth VC dimension remains infinite even for the long-path restriction that suffices for the full-log fixed product lower. Simply dropping sparse/low-mass query rows does not repair this specific nonphysical transfer.

## 4. Context: unfiltered paths and ordered covering codes (optional comparator)

If the even-even parity restriction is removed, path intersection is equivalent to lcp_x+lcp_y≥d. Reversing bit order identifies this relation with radius-d balls in the ordered Hamming/Rosenbloom–Tsfasman space of two chains each of length d. Covering numbers for those codes are a distinct coding-theoretic problem, not ordinary Euclidean spheres. See Castoldi and Monte Carmelo, The Covering Problem in Rosenbloom–Tsfasman Spaces, Electron. J. Combin. 22(3) (2015), P3.30, for the definitions and bounds. We do not assume their nonlinear covering numbers are full-log. The parity cover lower in Section 1 relies on the kept rows and cannot be automatically applied to all-path intersections with the parity omitted.

A simple linear-code restriction illustrates the distinction: a binary linear radius-d covering code C in the two-chain space must have size at least 2^d, the trivial achievable upper. Indeed in syndrome quotient W=F₂^{2d}/C, the two chains' allowed error-prefix images define two increasing flags U_i,V_j. Covering by errors of ordered weight≤d is precisely W=∪_{i+j=d}(U_i+V_j). Two flags admit a common adapted basis (split the successive intersections by complements of U_{i−1}∩V_j+U_i∩V_{j−1}, after completing the flags to W); thus every U_i,V_j and their sums are coordinate subspaces in that basis. If dim W>d, every U_i+V_{d-i} is a proper coordinate subspace of dimension≤d. A syndrome vector with all its adapted coordinates nonzero cannot belong to their union, contradiction. This says nothing comparable about nonlinear coverings (even small cases can be smaller than the linear 2^d). It is an auxiliary illustration of why replacing the parity model by a coding construction would require separate work, not part of the physical C1/C2 results.

## Scope

The constructive all-scale fixed product lower and its cross-depth VC obstruction belong together. This is explicitly an abstract comparator and a failed direct physical transfer, not an ordinary-ball witness, not a closure of any original A/B/C proposition. It gives a precise reason that finite-layer hard incidence tables and bounded per-layer VC do not by themselves solve the simultaneous true-ball model. The new physical results 78–83 remain as stated independently.

## Independent exact combinatorial control (not physical geometry)

check.js enumerates the actual parity-table cells through depth five, verifies row masses and intersections, checks neighborhood union sizes and whole-path avoidance for independent selected banks, and verifies one bit-reversal net hits all smaller-depth rows. Separately it constructs the sparse zero-index words and exact sample lcp cutoffs for m=1 through 8 and directly checks all depth choices recover precisely the desired subsets, including the empty set. This is an independent finite check of the abstract model and its obstruction, not a true Euclidean sphere witness. Exact replay, including padded long-heavy queries: {"checks":19593,"finiteDepths":5,"finiteRows":111,"pathCells":1364,"abstractAvoidanceTests":150,"unionMassChecks":1364,"rowOverlapChecks":2029,"digitalNetRowChecks":441,"crossDepthM":8,"crossDepthSubsets":510,"crossDepthLabelSigns":3586,"paddedHeavyQueries":510,"paddedLabelSigns":3586}.
