# Independent address reshuffling typically forces growing sign rank

The [moving-pool obstruction](../c1-reshuffled-pools/README.md) leaves a specific possibility: rotate the endpoint pools, or drop endpoints, and randomly mix the remaining addresses so that coarse and fine rows do not repeat the same pairs. That does not work with high probability. Even on **one leaf**, adaptive pruning cannot retain a linear transversal at large row sizes on many independently scrambled banks in dimension five. No location, rational precision, or geometric chart is prescribed.

## Statement

Let d tend to infinity and m=2^{Θ(d)}. For 1≤t≤d², each of t fixed banks has m addresses and at most m^C candidate rows of size ≤d+1, where C is fixed. Identify its addresses with m common identities as follows. Partition its addresses and target identities into matched parts of equal size, with all sizes ≥m^σ (0<σ≤1 fixed). These partitions can differ arbitrarily across banks. Use independent uniform bijections within each matched pair, independently across banks.

Fix constants 0<c,β,λ≤1, 0<η<σ. Write A=cλ(σ−η). Except on an event of probability at most m^{−Atm/2} for sufficiently large d, the following holds **simultaneously**:

* In each bank choose any list of rows of size ≥βd with transversal number at least cm on the common identities. Here size and transversal refer to **the intended rows**, not modified signs. More generally it suffices to have a disjoint matching covering cm identities, whether or not the transversal is large.
* For each chosen row require a strict linear sign test admitting ≥λ times as many of its intended hits, with at most m^η positives in total. Equivalently at least a λ fraction of the intended identities must be positive, and arbitrary other positives are allowed up to the size cap. Use the same vectors for the m identities across banks.

Then the required sign rank (dimension of the common row vectors, with unrestricted homogeneous test forms) is greater than

    floor((A/16) min(t,βd)).                                       (1)

Exact realization is a special case. In particular rank five fails with high probability for any growing t. The statement is also valid with any smaller subcollection of indices in place of t, with the bound for that size; a union bound over at most 2^{d²} choices still gives exponentially small failure probability. Thus with high probability even an adaptively selected sufficiently large **constant** number of banks cannot survive at rank five. The estimate does not rule out exceptional deterministic or jointly structured permutations.

## Proof

Within a chosen sublist of each bank, greedily take a maximal disjoint matching of rows. Their union hits the whole sublist, so its size X_i is at least cm. Conversely X_i≤m. Hence the total matching row count q over the t banks satisfies

    ctm/(d+1) ≤ q ≤ tm/(βd).

It is enough to count all possible ordered source matchings and all possible positive sign matrices on just these q rows. There are at most (1+m)^{t} m^{Ctm/(βd)} ordered matching choices including the counts per bank, or m^{o(tm)} choices. No independence of the intended sublists from the permutations is assumed.

Let k be the right side of (1); k=0 is immediate. For a given matching there are m q degree-two polynomials, the entries of an m-by-k times k-by-q real matrix product, in v=k(m+q) variables. For large d one has m q≥v and

    v ≤ Atm/8.

Indeed k≤At/16 bounds km and k≤Aβd/16 bounds kq. By [Warren, 1968, Theorem 3](https://doi.org/10.1090/S0002-9947-1968-0226281-1), the number of all-strict sign patterns is at most (8e m q/v)^v ≤ m^{3v}, since q≤dm/β. This count permits the representation to depend on every permutation, not just one chosen ahead of time.

Fix the source matching and one such sign pattern meeting the size cap. Choose in each matched row a subset of at least λ times its size that must map to positives. There are ≤2^{tm} ways to specify these subsets. They prescribe at least S≥λctm **distinct address slots counted within banks**, by disjointness. In a matched permutation part of size g with s specified slots their ordered images are uniform on (g)_s=g!/(g−s)! distinct tuples, including when s=g. At most (m^η)^s tuples pass all assigned positive sets, by ignoring distinctness in the numerator. Since the first s terms of g,g−1,…,1 have geometric mean at least (g!)^{1/g}≥g/e, the probability in this part is bounded by

    (m^η)^s/(g)_s ≤ (e m^{η−σ})^s.

This is the without-replacement bound, not independent sampling inside a part. Multiplying only over independent parts and banks gives m^{−Atm+o(tm)}. No minimum occupancy **per level** is required; unused parts cost one and even completely occupied parts obey the same inequality. One can replace the lower bound on g by the weaker condition that the sum, over specified slots, of log_m(g)−η be at least Atm, uniformly for the matchings and admissible subsets under consideration.

The union over subsets, sign patterns and matchings costs m^{3Atm/8+o(tm)}, proving the asserted failure bound.

## Exchange application and sharpness

At each block take the even-switch depth-d table with any fixed subset of ≥δd internal levels for a constant δ>0, with or without the two end levels. Thus m≥δd·2^{d−2}, m≤(d+3)2^{d−2}. Each level has ≥2^{d−2} addresses, so arbitrary deterministic level-to-pool assignments, including distinct unordered endpoint-pool pairs, allow the choice σ=1/2 for all large d when the permutations inside levels are independent. Independent whole-table permutations allow σ=1. There are ≤4^d candidate rows. At any scale with b uniform copies per identity in the block, keep all rows of size at least ceil(δd/8) **before** multiplication by b. Their transversal on identities is ≥m/2: the [even-switch partition](../../../notes/45_joint_sample_threshold_bounds.md) supplies 2^{d−1} avoiding tests partitioning >m/2 remaining labels, so one has size >m/2^d≥δd/4. Omitted levels are ignored in that partition.

On a nested chain restrict to the m sites of one leaf. An exact geometric representation of the block rows would restrict to rank ≤5, contradicting (1) with high probability for growing t. The same conclusion holds for the specified sparse lists with the stated positive-retention and output-size conditions **on that leaf**; average accuracy need not imply this condition on a particular prescribed leaf; see below. For disjoint blocks of equal size at one scale, a constant-fraction global transversal implies a constant fraction of blocks with a constant-fraction local transversal by additivity. If all scales of a regular nested reservoir have that property, some leaf sees that many good blocks in proportion, by averaging. The union bound also accommodates a polynomial in m number of leaves and arbitrary subchains, with no independence required between chains. This rules out obtaining the combinatorial full logarithm by independent random reshuffles with post hoc selection of exact exchange rows at their intended uniform-copy thresholds.

**Average accuracy across copies.** In fact the obstruction survives blockwise errors without prescribing a good leaf. Suppose every kept intended row R of a good block of size b admits at least a fixed fraction θ>0 of its b|R| intended sites and admits at most b m^{η₀} sites there in total, where 0<η₀<η<σ. Fix the above matching per good block. On a uniform random leaf there, a matched row retains ≥θ/2 of its intended identities with probability ≥θ/2 by boundedness; the probability that more than m^η are admitted is ≤m^{η₀−η} by Markov. Thus the expected number of identities covered by matched rows passing both leaf tests is ≥θcm/3 for large d, counting their original sizes. This count is ≤m, so with probability ≥θc/6 the leaf has a passing submatching covering ≥θcm/6 identities. If at every scale good blocks cover at least fraction α>0 of the reservoir, some leaf therefore has such submatchings in at least αθct/6 banks. Apply the uniform statement above with c replaced by θc/6 and λ by θ/2 on that leaf and subchain. This is about fidelity to the intended rows, not arbitrary geometric heavy rows.

On one leaf alone the order Ω(min(t,d)) for the complete heavy exchange lists is sharp up to constants. Each single bank has a rank-five ball realization by [note 49 §3](../../../notes/49_congruent_balls_tangent_to_a_line.md) and direct sum costs 5t. Independently place distinct real parameters z_j and the monomial vectors through degree 2(d+1); a row R of size ≤d+1 is selected by the polynomial ε−∏_{j∈R}(z−z_j)² for sufficiently small ε>0. Neither construction asserts that the global multi-leaf problem can be solved in three dimensions.

Run python3 -B check.py for exact small without-replacement probabilities, elementary capacity inequalities, and source exchange checks. No random geometric trials are used as proof.
