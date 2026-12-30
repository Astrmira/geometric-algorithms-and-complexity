# Heterogeneous shared sampling: a stronger O(N log N (loglog N)^2) all-threshold switch-path obstruction

This improves the two companion weighted-switch integral bounds in the polynomial-address regime. It even drops the bound on how many joint path queries are allowed. It remains a theorem about unions of at most one designated interval-plus-singleton on each mixed-radix layer, not all additional ball traces on a physical realization.

## 1. Model and statement

There are d layers. At layer i the address labels are partitioned into ordered lines of length at most m_i≥2 (including empty address slots), with total address capacity parameter M=∏_i m_i. A query chooses arbitrarily one line at each layer, and on it one interval in a fixed prefiltered eligible order, plus at most one extra label. Allow also one extra anchor label per query. The label sets across layers need not be disjoint, and query choices may be independent; no count of possible queries is used. In the original switch rule of note 108, a layer's designated hits are exactly such an interval plus singleton: the fixed eligible positions are {z:π(z)≥z}; restrict them to α<z≤t_i, then add the possible individual z with π(z)=t_i and z>α. An arbitrary permutation π still has this property.

Every label has a nonnegative integer weight (zero slots are omitted; positive weights can represent arbitrary clone multiplicities), of total N. A strong net selects original labels. Define τ_k for all allowed designated queries of mass≥k. Write
    ℓ_i=ceil(log₂ m_i),    A=sum_i ℓ_i,    L=1+ln N.
Thus d≤A and ln M/ln2≤A≤2ln M/ln2. Assume d≥1; d=0 is a trivial singleton family.

**Theorem.** Uniformly in all line orders, multiplicities, filters and allowed unions,
    sum_{k=1}^N τ_k = O( N [ L + A ln(2+A) ln(2+L) ] ).               (1)
In particular M≤N^C yields O_C(N L [ln(2+L)]²), so the designated weighted switch families alone fall short of the unrestricted 3D full-log integral Θ(N L²) throughout every fixed polynomial threshold window. To attain a fixed positive fraction of that unrestricted worst value at every window threshold by such designated tables requires Ω_C(L/[ln(2+L)]²) tables. If addresses are cloned physically, each designated test must include/exclude entire clone groups for this comparison; selected group labels lift to one actual clone. No non-designated actual ball range is counted.

## 2. The construction at one threshold k

Directly select every positive label with w_x≥k/(128 A). In the remaining stock every weight satisfies w_x<k/(128A). All possible singleton extras and the anchor in a missed query now have total mass less than
    (d+1) k/(128A) ≤ k/64.
Set per-layer quotas
    s_i = k ℓ_i/(2 A),       sum_i s_i = k/2.
In each eligible line order of layer i discard for purposes of this layer all labels of weight w_x < s_i/(8m_i), as well as the directly selected labels. The total mass discarded due to small weights from any one line is <s_i/8, since it has at most m_i positions. A designated interval restricted to these retained eligible labels remains an interval in the retained order. If every layer's retained interval had mass<s_i, then a query missed by the directly selected labels would have mass
    less than sum_i (s_i+s_i/8)+k/64 = 9k/16+k/64 < k.
This uses only an upper bound by the sum of the pieces, so even possible interlayer overlaps do not matter. Consequently every still unmarked heavy query contains some retained layer interval of mass≥s_i.

In each retained eligible line, greedily partition whole labels into consecutive blocks, closing a block as soon as its mass reaches s_i/4, with possible smaller last remainder. Each nonlast/full block has mass at least s_i/4 and strictly below s_i/2: before the final addition the accumulator is below s_i/4, while each remaining label has weight <k/(128A)≤s_i/64. The remainder has mass<s_i/4. Any contiguous interval of weight≥s_i must contain a complete full block, because otherwise it is confined to at most two partly covered endpoint blocks (including the last remainder if relevant), of combined mass<s_i. Each layer has at most 4N/s_i full blocks by disjointness.

## 3. One sample, with a different rate per actual label

Set
    θ_i = 16 ln(2+A)/s_i.
For every unselected label x, define its active layers to be those i for which its weight w_x≥s_i/(8m_i). It may additionally be absent from the prefiltered line; including those active layers in its rate only increases sampling, which is harmless. Give x the rate
    θ_x = max_{i active for x} θ_i
(or zero if no active layers). Independently sample x with probability 1−exp(−w_x θ_x). This is one common label sample, whose probabilities are nonuniform.

Every full block of layer i consists of labels active for that layer. Its miss probability is at most
    exp(−θ_i · block mass) ≤ (2+A)^(−4).
From each missed full block over all layers, add one actual label. Its interval cover now hits every retained interval of mass≥s_i and thus every required designated heavy query. The expected repair count is at most
    (2+A)^(−4) sum_i 4N/s_i
    = (2+A)^(−4) · (8NA/k) sum_i 1/ℓ_i
    ≤ (2+A)^(−4) · 8N A d/k
    ≤ O(N/k),
using d≤A and ℓ_i≥1. The expected number of initially sampled labels is at most ∑_x w_x θ_x over remaining labels (or use the smaller probability cap 1). Therefore there is a net whose size is bounded by the direct-mark count, this expected sample cost, and O(N/k). This construction avoids independent sampling of weight bands or independent nets in each layer.

## 4. Integrated cost per label

For any fixed positive label weight w, the number of thresholds at which it is directly marked is at most 128 A w (capped by N), so summing this contribution over all labels costs O(NA).

For thresholds where that label remains unselected, k>128Aw. If layer i is active, then
    w≥ k ℓ_i/(16 A m_i),
hence with t=k/w, m_i≥t ℓ_i/(16 A)≥t/(16A). In particular
    ℓ_i≥log₂(t/(16A)).
Partition these remaining k into exact dyadic bands
    2^j A w ≤ k < 2^(j+1) A w,       j≥7.
Since A,w are positive integers, the endpoints are integers; the first boundary k=128Aw itself is directly marked and may be ignored in this band. For an active layer and k in band j, ℓ_i≥j−4. Thus the sampling rate satisfies
    w θ_x ≤ [32 A ln(2+A) w]/[k (j−4)].
The harmonic sum over k in any such dyadic band is at most one (even when truncated at N), by bounding each reciprocal by the reciprocal of its integer lower endpoint and using the number of integers. The largest possible j is at most log₂ N. Hence the total expected initial sampling contribution of this one label over all remaining thresholds is at most
    O( w A ln(2+A) sum_{j=7}^{floor(log₂ N)} 1/(j−4) )
    = O( w A ln(2+A) ln(2+L)).
Empty sums or no active layers contribute zero. This calculation is entirely per-label and needs no weight regularity, quotient construction, or count of queries.

Sum over labels, and sum the expected repair bound O(N/k) over k (≤O(NL)). For every threshold there separately exists a net at most its own expected construction size; summing these separate upper bounds is permitted, and no simultaneous nested representative assertion is needed. This proves (1). The polynomial-address consequence follows from A=O_C(L). The full-log unrestricted physical benchmark on any polynomial window is Θ(N L²), so summing the costs across any K such designated tables bounds the sum of their per-threshold maxima and gives the stated Ω_C(L/[ln(2+L)]²) count.

## 5. Scope and relation to the other two bounds

This theorem is stronger than the earlier O(N L^(3/2)) kernel bound for polynomial address capacity, and has broader abstract query scope. For larger address spaces the earlier gap-kernel bound may be stronger; the two upper estimates can be minimized. This new proof uses neither a finite address-query count nor a bounded-VC physical realization, so it also applies to arbitrary joint choices of the per-layer interval orders. It does not constrain unconstrained extra ordinary balls, and does not settle C1/C3 for free 3D stocks.

## 6. Independent controls

The replay constructs large weighted ordered-line partitions with mixed radices and arbitrary independent layer permutations and eligibility filters. It directly checks at each threshold the heavy-label and singleton budgets, per-layer light discard, weighted block sizes, active-rate harmonic inequality, the actual missed blocks repaired by one shared heterogeneous sample, and the maximum possible missed designated interval mass on each retained line. It also checks the exact dyadic per-label harmonic band domination on distinct weights. Four large partition banks use 8,192 or 65,536 labels, 24 mixed thresholds, 62,850 layer lines and 543,358 eligible-interval tests. There are 334,978 exact active-rate/dyadic checks, including 58,736 labels with different active-layer rate coefficients, 377,100 light-discard tests, 99 full blocks, 13,378 initial sample selections, and 99 forced-empty-sample repairs. The independent coverage controls compare 531,786 retained and 4,577,328 original missed-gap states, 48 all-joint-union maximum bounds, 316 actual heavy unions all marked, and 86 exact harmonic-band sizes. This is finite evidence for the stronger arbitrary-joint-choice theorem, without a geometric realization assumption.
