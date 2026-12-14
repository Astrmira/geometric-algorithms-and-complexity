# How many endpoint roles must move in a reshuffled copy bank?

A non-product attempt at the common-set problem is to keep the **same** exchange identities over an independent reservoir of copies. A test chooses a reservoir block and one exchange row, taking that row on the whole block. Finer tests take smaller blocks. To prevent a literal repeated row, allow a fresh arbitrary permutation of all addresses at each block, even moving identities between levels and interchanging the two axes. This has the correct simultaneous combinatorial lower bound, but repeated endpoint roles are a geometric bottleneck. The tests need not line up on a single address, nor is any density required away from the two endpoints.

## 1. Model and statement

At depth d≥6 use the even-switch exchange table on all levels h=0,…,d. Its labels (h,x,y) have x of length h, y of length d−h, each nonempty word ending in 0. A row (u,v) takes exactly the labels with x=u[:h], y=v[:d−h]. There are m=(d+3)2^{d−2} labels: each endpoint level has n=2^{d−1} labels, each of the d−1 interior levels n/2. Each endpoint-active row (both final bits of u,v zero) selects a unique endpoint pair and conversely.

Use m identities and one site per identity per leaf of a finite reservoir. At a nonempty leaf set B, arbitrarily biject identities to the m labels; a row at B selects the indicated identities on **every** leaf of B, none outside. Row lists may be arbitrarily thinned. Consider a chain B₁⊋⋯⊋B_t≠∅. Let E_i be the unordered pairs of identities occurring as the two endpoints in the kept endpoint-active rows at B_i and put ρ_i=|E_i|/n². Let p count the distinct identities ever assigned an endpoint role along the chain.

Suppose the selected traces admit strict signs of linear forms on one common assignment of site rows in dimension ≤5. This includes open balls on a single 3D site set, by shrinking slightly on finite sets then lifting p' to (1,p',‖p'‖²). Then with I the integer interval [ceil(d/3),floor(2d/3)],

    η_d = (3/4)^{|I|} + 772 |I|·2^{1−d/3},
    ∑ρ_i ≤ |∪ E_i|/n² + binom(t,2) η_d ≤ binom(p,2)/n² + binom(t,2) η_d.    (1)

If the same two endpoint identity classes are used each time (swapping sides allowed), the first term is ≤1, regardless of all other permutations. Thus even **two** such scales fail for complete lists or lists retaining all sufficiently heavy rows. More generally polynomially many banks with ρ_i≥c>0 require p≥(1−o(1)) n√(2∑ρ_i). This demands Ω(√t) pools of n identities, not merely reshuffling within a constant number of pools.

## 2. Proof by intersections in identity space

Take a coarse block B and a strictly smaller fine block B' on the chain. Use one representative per identity on any fixed leaf of B'. In the **coarse** coordinates, conditional on both endpoints active, the internal eligibility bits (u_h,v_{d−h}) for h in I are independent fair pairs. At most n²(3/4)^{|I|} coarse pairs fail to have a marker level h in I with both bits zero.

Fix h and an eligible coarse marker label (h,x,y). Use its site in any leaf of B outside B' as a common marker. There are at most 2^{d−h−1} possible coarse horizontal endpoints extending x, and 2^{h−1} possible coarse vertical endpoints extending y. Among their representative sites use as vertices **only identities assigned endpoint roles also at the fine block**. For every pair in the intersection with this coarse marker, the coarse row selects exactly those two among the vertices plus the marker, and its corresponding fine row selects exactly those two among the vertices but not the marker. Extra hits elsewhere do not matter. The two selected rows can have completely unrelated bit strings, and the identities can exchange sides.

The [rank-five graph lemma](../c1-head-sparse/README.md) bounds the number of such edges by 193 times the number of vertices. Briefly, interpolate each pair of strict forms to zero on the common marker and pass to dimension four. For an edge with both endpoints of degree at least two and a disjoint edge, keep its endpoints and discard two other neighbors and the endpoints of that disjoint edge by a fair independent vertex restriction, with probability at least 1/64. Among the endpoints of all edges so retained one gets singleton signs and an empty sign as well. Normalize by the empty functional into affine dimension at most three. All retained vertices are exposed; each retained pair is a polytope edge, since after breaking ties the second-best vertex must have an uphill neighbor. Planarity, expectation, and adding edges incident to leaves give 193 times the vertex count; if one edge meets every other edge the bipartite graph already has at most that many vertices in edge count.

There are n/2 marker labels per h. Thus the fraction of endpoint pairs charged at h is at most

    193 (n/2) (2^{d−h−1}+2^{h−1}) / n²
       = (193/2)(2^{−h}+2^{h−d}).

Summing and allowing the displayed slack in η_d gives |E_i∩E_j|≤η_d n². Union counting now proves (1). No common marker is demanded between different h or between different block pairs.

The argument actually needs less regularity: along a chain one may simply use a fixed set of representative sites, with at most one identity per site, on which all tested rows have their stated exchange traces. For each coarse marker and finer block one also needs a site outside that representative set, admitted by every coarse row with that marker and missed by all the finer rows. Other sites, weights, and behavior off these restrictions are irrelevant to (1).

## 3. Why this tests the full-log proposal, and its precise escape

Take a complete binary reservoir of R leaves (a power of two), N=mR. At each dyadic block size b take every row of mass at least k=ceil(bd/16) in every block of that partition. Each endpoint-active row has 2+Binomial(d−1,1/4) labels under the uniform endpoint pair, hence ρ≥1−exp(−Ω(d)) by a binomial lower-tail bound. At one such block fewer than m/2 selected sites miss at least m/2 identity fibres. The 2^{d−1} avoiding rows from [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md) partition these missed fibres, so some avoiding row has mass ≥bm/2^d≥k. Equivalently one may use the even-switch proof recalled in [head erasure](../c1-head-erasure/README.md), using both endpoint sibling choices. Across the blocks one obtains Ω((N/k)d) for that bank regardless of the permutations. With R=2^{3d} this would give the full logarithmic order throughout the polynomial band by choosing the next dyadic b, with d=Θ(log N). It is the geometry, not the counting, that fails for fixed roles.

For an explicit bypass of **the endpoint-overlap test**, choose s minimal with binom(s,2)≥t, use s disjoint pools of n identities each, and assign a different unordered pool pair as the two endpoint levels at every depth. Fill all interior addresses by any bijection of remaining identities. This works combinatorially whenever s≤floor((d+3)/2), in particular for t=O(d) as d grows. All E_i are disjoint even before thinning, and p≤sn=(√(2t)+O(1))n matches the moving-role lower bound asymptotically for growing t. This bypass makes **no** geometric realization claim. A different bypass deletes endpoint levels altogether, retaining the same order of combinatorial lower bound. Neither option settles the free-ball problem. The obstruction is specifically to reusing endpoint pair incidences, not an upper bound for all non-product banks.

Run python3 -B check.py to replay small full lists, independent permutations, exact marker charges and disjoint-pool schedules.
