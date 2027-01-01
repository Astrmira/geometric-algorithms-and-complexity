# Joint rank-swap capacity for the EGSW28 critical macro geometry

This result bounds a substantially more flexible local strategy than the two-single-pivot port model. Each macro vertex may have arbitrary microcopy affine score functions (not necessarily all on a line), and both endpoint clusters may be partially selected using a common slope along an entire critical through-pair interval. It remains a rank-profile model on the fixed EGSW28 macro geometry, not a theorem for all spatial stocks, arbitrary multi-scale limit hierarchies, or the full self-induced LP.

## 1. Fixed macro trace model

Use the exact 28 planar EGSW sites and paraboloid heights from main notes/47_egsw28_all_m_certificate.md. There are 54 critical pairs E, each with a unique minimum-cardinality seven-label disk trace T_e; this fact is independently reconstructed in the companion exact two-port macro-obstruction packet (all 378 pair bisectors). Put F_e=T_e\{i,j} for critical e={i,j}, so |F_e|=5.

The affine-plane slopes through both old endpoints i,j form a line in two-dimensional slope space. Let I_e be the nonempty open interval on this line where exactly F_e are strictly below the plane and every other nonendpoint strictly above. Its connectedness follows from intersection of strict affine inequalities on the line. Each vertex i of e has the old note58 open region D_{e,i} of slopes through i with precisely T_e\{i} strictly below (including j strictly below). I_e is a boundary interval of that region: moving a small slope distance to the side putting j strictly below i enters D_{e,i}, since all other macro signs are strict.

Each macro vertex i has a finite microcopy cluster of affine score functions g_{i,a}(s) on slope plane, with positive normalized weights over its copies. These are exactly the first-order scores of arbitrary displaced lifted coordinates in the corresponding common slope direction. At a slope s∈I_e, rank of copy a is its inclusive cumulative weight of g_{i,a'}≤g_{i,a}. Assume one can choose cap thresholds optimistically so that a requested endpoint pair (a,b) has total included mass equal to these two required inclusive ranks plus all five full interior macro labels. This is a relaxation: actual coupled threshold constraints may require additional mass. The model asks that for every endpoint-copy pair on every critical edge, some common slope s∈I_e satisfies the required mass budget. Only the fixed unique minimum seven-label macro mask is used; no nonendpoint partial clusters are allowed.

No physical geometry outside this fixed-slope rank model is asserted. Boundary-tuning limits using a third partially selected macro cluster, changing the old macro stock, extra hierarchical scale dependence, or witnesses with different larger macro traces are not covered by the statement. In the uniform-mass case a strict improvement below six full-cluster units cannot include a larger macro trace of at least eight labels if only endpoints can be partial, since that would already have six full labels.

## 2. Portal capacity from the actual old macro mask inventory

By main notes/58_egsw28_orientation_limit.md, no affine line can intersect three distinct D_{e,i} at the same vertex. The integer mask obstruction is simple: if along a line three exact inside sets of other labels occur in order A,B,C, then each label's affine sign along the line changes at most once, so A∩C⊆B⊆A∪C. The 54 actual T_e masks give 340 triples of incident-port masks across the 28 vertices. Checking all 1,020 possible middle choices finds none satisfying this inclusion. The verifier repeats that exact mask calculation; the real seven-trace inventory is prior from note47 and separately verified in our two-port packet.

Every within-cluster pair of distinct affine score functions has its comparison equality on an affine line (or constant sign). A transversal equality crossing in I_e is a line intersecting D_{e,i}: its continuation to a nearby slope on the j-below side lies inside that old open region. Therefore any fixed pair of microcopies swaps order along at most two distinct critical intervals at that vertex. This conclusion does not require the score comparison lines for different pairs to have common orientation.

Assume generic score coefficients for now, so on each I_e all comparisons swap one adjacent pair at a time and there are no simultaneous equalities across the two endpoint clusters. This can be required without loss for the necessary bounds below. For any finite collection of witnessing slopes, a tie-inclusive rank includes every tied copy, so a sufficiently small generic perturbation preserves all originally strict comparisons at the witnesses and can only decrease each originally tied copy's required rank, never increase it. We may also avoid equalities at the witnesses and simultaneous events inside the finitely many fixed intervals by generic coefficient perturbation; these are nontrivial polynomial equalities in freely chosen affine coefficients. Hence any solution meeting a rank budget with inclusive ties yields an equally good generic solution, for fixed copy weights.

## 3. Exact equal-unit-copy obstruction

Suppose each of the 28 macro vertices has m microcopies of equal normalized within-cluster mass 1/m, and all macro vertices have equal mass 1/28. On a critical edge, to reach an endpoint rank budget T in integer copy units (sum of the two ranks ≤T), consider 2≤T≤m. (If T<2 no pair can qualify.)

At any generic common slope, each endpoint's ranks are a permutation of 1,...,m. The set of qualified ordered endpoint-copy pairs has exactly

    Q=T(T−1)/2

members, independent of those permutations. As the common slope traverses I_e, a swap of two adjacent ranks r,r+1 in one endpoint changes the qualifying set by adding at most ONE new product pair. Indeed one copy moves down from r+1 to r; the only newly allowed opposite-side rank is exactly T−r, if present. The other copy moves up and can only lose a pair. This holds even if the newly gained pair had appeared previously.

Thus at most Q+s_e distinct product pairs can ever qualify on I_e, where s_e counts all order swaps in both endpoint clusters during the interval. To cover all m² possible pairs necessarily

    s_e ≥ m²−T(T−1)/2.

Each vertex has only binom(m,2) score comparisons and each can swap on at most two critical intervals. Summing over all vertices therefore yields

    54 m² − 27 T(T−1) ≤ Σ_i 2 binom(m,2)=28m(m−1),

or equivalently

    T(T−1) ≥ (26m²+28m)/27.                         (1)

This counts *joint* pair witnesses across the shared slope, rather than assigning one endpoint a fixed discrete pivot. It allows arbitrary affine rank order evolution and optimistically assumes both thresholds are independently alignable.

A strict improvement below six full-cluster units means 5m+T<6m, hence T≤m−1. Substituting in (1) requires m²−109m+54≥0, which for positive integers first holds at m=109. So no such improvement is possible at any m≤108 in this rank-profile model. In the large-copy limit (1) requires T/m≥√(26/27)-o(1), giving normalized max pair-depth lower bound

    (5+√(26/27))/28 = 0.2136180986759... .

The familiar EGSW limit 3/14≈0.2142857143 could therefore improve by at most 0.000667616 in this particular rank-profile escape.

## 4. Weighted macro and micro extension

Now let macro masses w_i>0 sum to one, arbitrary. Each microcopy has a positive mass within its macro vertex, totaling w_i. For candidate maximum M, the endpoint budget at critical edge e is d_e=M−w(F_e). Define rectangle triangular area

    A_e(d)=area{(x,y)∈[0,w_i]×[0,w_j] : x+y≤d}
      = [d_+²−(d−w_i)_+²−(d−w_j)_+²+(d−w_i−w_j)_+²]/2.

**Necessary weighted rank-capacity condition.**

    Σ_{e∈E} [w_i w_j − A_e(d_e)] ≤ Σ_i w_i².        (2)

For all rational micro masses, replicate each score into an appropriate number of identical functions of one common absolute mass 1/N, so cluster sizes m_i=Nw_i. With inclusive rank ties, any original witness still covers every pair of duplicate copies of its two selected score labels: all replicated ranks are exactly the old inclusive ranks before generic perturbation and can only decrease at the fixed witnesses upon small generic coefficient perturbation. Thus we may apply the preceding swap argument to generically perturbed equal absolute-unit copies, with possibly unequal cluster sizes.

For each edge the initial qualifying count is exactly the number of integer grid pairs (r,s) with 1≤r≤m_i, 1≤s≤m_j, (r+s)/N≤d_e. Each adjacent swap adds at most one new pair, independent of the two sizes. Hence the sum of deficits from m_i m_j to these grid counts is ≤Σ_i 2 binom(m_i,2). Divide by N² and take arbitrarily large common multiples; the grid counts converge to A_e(d_e), giving (2). For arbitrary finite real masses, approximate all copy weights by rational absolute masses simultaneously (positive and total one). Each fixed inclusive witness rank sum changes by at most the total mass approximation error, and full cluster interior mass similarly; allow candidate budget M+o(1), then take the limit through the continuous formula for A_e. Thus (2) holds for arbitrary finite weighted microprofiles.

In the uniform macro case w_i=1/28 and M≤6/28, d_e=M−5/28∈[0,1/28] (negative would already be impossible), so A_e=d_e²/2 on every edge. Formula (2) yields precisely M≥(5+√(26/27))/28, now for arbitrary within-cluster masses, not merely equal counts.

## 5. Scope of the new obstruction

The prior single-pivot note58 and our companion two-port theorem already exclude various exact-isolation architectures. This new bound permits comparison lines generated by arbitrary affine micro-scores, changing both ranks along all allowed common macro slopes with no assignment of a unique pivot. It gives a quantitative obstruction but does not prove that the tiny remaining asymptotic improvement is impossible, nor that any near-saturating rank profile or physical microgeometry exists. The weighted inequality is a new necessary multicluster rank budget, not a claimed sufficient condition or a bound for unrestricted global A4. The verifier independently controls all incident-mask triples, exact adjacent swaps and unions of qualifying pair sets for genuine one-parameter affine score arrays, and finite m cutoff.
