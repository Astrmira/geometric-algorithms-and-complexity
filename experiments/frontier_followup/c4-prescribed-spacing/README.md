# A constant-spacing lower bound for prescribed ellipse aspect lists

Let S be any prescribed nonempty finite palette of vertical-to-horizontal semiaxis ratios. Let s_5 be the largest length of an increasing subsequence with each successive ratio at least five times the previous one. For every real R≥2 and this *specific* palette, there is a finite point set requiring

    Ω(R [1 + ln min{s_5, ln R}])

points in a strong 1/R-net for axis-parallel open ellipses with aspect ratios in S. As usual the bracket's bounded small-parameter values are absorbed into a positive absolute constant; equivalently use 1+ln(1+min{s_5,ln R}). All witness ranges are strictly heavier than the threshold. The constants are universal. The selected aspects are exactly the selected palette values, not nearby free choices. Taking reciprocal ratios, or transposing the coordinate roles, gives the same statement in the opposite aspect convention.

This uses only a fixed adjacent factor 5 rather than a factor growing like sample size. It does not derive the unconstrained optimal cardinality-palette lower bound; the residual unclosed regime and the exact route barrier are discussed below.

## Balanced primal trace family

Take positive integers T,r and n=4r·2^(T−1) distinct record identities initially divided into 2^(T−1) consecutive groups of 4r each along y. Stage t∈{1,...,T} merges consecutive groups into aligned y buckets of size 4r·2^(t−1). Equivalently the stage t bucket fixes the first T−t bits of the initial y-group index.

For t=1 start with the empty horizontal prefix. At stage t, for each current (horizontal prefix of length t−1, stage-t y-bucket) cell, choose uniformly exactly 2r of its 4r identities to get next horizontal bit 0, all others bit 1, independently conditional on earlier stages. The cell count 4r is exact inductively: each next bucket combines two old buckets, each already contributing exactly 2r identities to every extending prefix. A query at stage t fixes one length-t horizontal prefix and one stage-t y-bucket. Thus all queries have exactly 2r records. This table is primal; the data are the randomly labeled records and not rectangles.

For a fixed candidate S_0 with at most n/4 data identities, every stage has at least n/(8r) parent cells with at least 2r identities outside S_0. Indeed if g are such cells, the total number outside S_0 is at most n/2+2rg, while it is at least 3n/4. A given good cell assigns all chosen left-child identities outside S_0 with probability at least 1/binom(4r,2r)≥2^(-4r). This produces a full 2r-point missed query, irrespective of all later choices. Conditional on earlier stages the trials in the good cells are independent. Hence the probability a fixed S_0 hits all queries is bounded by exp(−T n/(8r·2^(4r))). A union bound over at most 2^n candidates suffices. If T≥256, set r=floor((log₂ T)/8)≥1. Then T/(8r·2^(4r))≥2^(4r)/(8r)≥2>ln 2. There therefore exists a simultaneous assignment with every net for this 2r-heavy table larger than n/4. No independence of final query outcomes across stages is assumed, only the uniform bound conditional on all prior stages.

## Exact ellipse realization with factor five

Let B=9/4. Give the initial y-group index with digits σ_1,...,σ_(T−1) the starting coordinate Σ_j σ_j B^(T−1−j); spread its 4r records at distinct offsets in [0,1/2]. At stage t let L=B^(t−1), so the complete coordinate span of any allowed y-prefix cylinder is

    W_t = (L−1)/(B−1)+1/2 < (4/5)L.

Use the center of this interval and common vertical semiaxis V_t=(59/100)L. All correct y-coordinates have absolute normalized distance at most 40/59. Different y-prefix cylinders have starting coordinates separated by at least L. This follows by the binary-digit dominant-gap inequality: if successive positive weights shrink by at least a factor two, two length-k prefixes have center starts separated by at least their final weight. Indeed if the first disagreement is at j, cancellation from later weights subtracts at most w_j−w_k, by telescoping w_h−w_(h+1)≥w_(h+1). Thus a wrong y-coordinate has distance at least L−W_t/2>(3/5)L>V_t. If the y-prefix is empty there is no wrong prefix.

Take the T prescribed ratios in increasing sequence ρ_t with successive quotients ≥5. Set horizontal semiaxis A_t=V_t/ρ_t. For a record with assigned bits d_1,...,d_T, place it at horizontal coordinate Σ_j w_j d_j, with w_j=(12/7)A_j. Then w_(j+1)/w_j≤9/20. At stage t use the horizontal center Σ_(j≤t) w_j (target digit)_j + D_t/2, where D_t=Σ_(j>t) w_j≤(9/11)w_t. An in-prefix coordinate has distance ≤D_t/2≤(54/77)A_t. The same dominant-gap inequality bounds a wrong prefix's distance below by w_t−D_t/2≥(78/77)A_t>A_t. Combine the axes: a correct point satisfies the strict ellipse test, since (54/77)^2+(40/59)^2<1; a wrong prefix in either coordinate is excluded strictly. Every point is distinct already by y. Each tested ellipse uses exactly ratio ρ_t. Arbitrarily huge actual ratios pose no mathematical issue; the quantifier does not impose representation-size restrictions.

## Arbitrary R and exact heft

With T=min(s_5,floor(log₂(R/2)))≥256, put N=2^T so n=2rN. Use q=floor(R/(2N)) disjoint translated copies of the entire finite table. Large enough separation ensures no query sees sites from another copy and translation keeps all aspects. We have qN≥R/4 and global threshold qn/R≤r<2r. Every copy therefore costs more than n/4 hits, yielding at least Rr/8 overall. When T<256 or floor(log₂(R/2))=0, well-separated singleton ranges at any one prescribed ratio give at least ceiling(R)−1 mandatory hits, enough for the bracket in the bounded-minimum regime.

## Why this is a different route from the dual binary table

The proposed uniform-y-rank encoding is valid for literal primal prefix × vertical-interval rectangles such as the random traces of Pach and Tardos, [Tight lower bounds for the size of epsilon-nets, §3](https://arxiv.org/abs/1012.1240). For uniform integer y ranks a length-l closed rank interval centered at its midpoint can use semiaxis l/2 and has horizontal budget √(2l−1)/(2ρ_t) at its outermost included ranks. The elementary all-interval guarantee safe at l=1 and l=n consequently needs much greater spacing. The balanced construction above uses only aligned nested y buckets; the Cantor-style y coordinate keeps a fixed fractional margin at all levels and is why this spacing drops to five.

This is *not* a direct transfer of note 36x's binary **dual** rectangle system. Any prefix × interval table is already a planar primal axis-parallel rectangle table (lexicographic horizontal offsets, ordinary vertical intervals) and therefore admits O(R[1+ln ln R]) strong nets by [Aronov–Ezra–Sharir](https://doi.org/10.1137/090762968). It cannot encode a dual table requiring Ω(R ln R) with the same underlying sites, traces, and threshold. Thus the double-log cap here is inherent to the prefix-rectangle method, not a claimed universal upper for prescribed ellipses. Arbitrary dense/near-constant aspect palettes and the full joint spacing envelope remain open.

Replay: `python -B check.py`, exact rational geometry through six stages on held balanced assignments and mixed ratio examples; the general existence follows from the conditional probability proof, not the finite smoke tests.
