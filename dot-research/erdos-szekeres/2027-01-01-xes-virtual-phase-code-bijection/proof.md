# Exact virtual phase-code bijection for the classical ES extremal stock

Status: **proved for the classical recursively slope-separated XES family** (not the general Hall conjecture). The classical ES construction and its already proved odd-binomial local copoint count are background; the new point is a specific grade-preserving virtual-code bijection that respects the actual root's phase partition.

## 1. Stock and notation

For A,B≥0 let B(A,B) be the classical recursive cup-cap block: a singleton if A=0 or B=0, otherwise a slope-separated join of B(A−1,B) on the left and B(A,B−1) on the right, with all cross slopes greater than all internal slopes. Both the integer realization and the exact convex-position bound for the sequential XES join
  X_K = B(0,K−1), B(1,K−2), ..., B(K−1,0)
are as previously established in the odd-binomial copoint packet. Cross edges to a later block have larger slopes than all earlier cross-slope bands and all previously internal edges. The stock has exactly 2^(K−1) labels and largest convex subset exactly K. The labels of its full hull H are, in order along the lower chain, the rightmost leaf h_i of block i=0,...,K−1.

For each leaf of block B(a,b), with a+b=K−1, encode the recursion as a binary word w with a R's and b L's: left-child descent is R, right-child descent L, followed by the forced tail when one count first reaches zero. The copoint number is
  m(w)=1+2r(w),
where r(w) is the number of adjacent R→L transitions in w. Indeed by the already proved incident slope-run calculation it is the number of changes in the augmented word LwR. The rightmost leaf has w=L^b R^a, r=0 and is the unique hull leaf of its block. All other leaves have r≥1. This conclusion can also be checked directly from the coordinate join and cyclic gain/loss event sequence.

## 2. Exact three-phase partition, even for higher copoint grades

Let x be an inner leaf of block a. All earlier hull-label anchors h_0,...,h_(a−1) are in the same L-sign run of the slope order at x, because their edges are greater in slope than all internal edges and less than all edges to later blocks. All later anchors h_(a+1),...,h_(K−1) are in the single final R-sign run (slopes from x into these later blocks may increase but all signs are R).

The own-block anchor h_a is the rightmost leaf of its block. Since x is not that leaf, the recursion paths of x and h_a first separate at a left-by-x branch, so h_a is in the corresponding right sibling. Its incident slope belongs to an internal R-sign run, strictly before the external earlier-block L-run and hence separated from the final external R-run. There are no additional hull labels. Both outer bands are nonempty for any inner leaf: the two extreme blocks are singleton hull vertices.

In the full circular gain/loss event order at x, a phase class is a group of hull-label losses occurring in the same maximal loss-run (equivalently the labels have identical consecutive r_x excluded-copoint indices). Distinct R-sign runs in one half-turn correspond to distinct loss-runs in one of the two opposite half-turns. The external L-run cannot join either of these two R loss-runs at a wrap seam, because the external L-run is followed by the final R-run; its loss is not an endpoint run of the half-turn where it is a loss. More explicitly, the own-anchor R-run precedes the external L-run and final R-run in one slope order; the two R losses are then separated by the external L gain(s), while the L losses lie in the complementary half-turn and are preceded and followed within that half by R gains. Therefore the exact nonempty phase groups are
  A={h_0,...,h_(a−1)}, {h_a}, B={h_(a+1),...,h_(K−1)}.
This remains true even if m_x is large: the phase groups of hull labels are always these three, although the full stock may have many further angular event runs with no hull label.

## 3. A canonical bijection preserving the copoint grade

For a word w with r≥1 R→L transitions, let I⊂[a] be the occurrence numbers (among all R's in w) of the R's immediately before such transitions. Let J⊂[b] be the occurrence numbers (among all L's) of the L's immediately after them. Both sets have cardinality r; their elements in increasing order pair naturally, since occurrences of each symbol in an ordered word are increasing.

Assign x the hull code
  S(w)={h_a} ∪ {h_(i−1): i∈I} ∪ {h_(a+j): j∈J}.
For a hull leaf r=0 the code is simply its own singleton. For an inner leaf, S has size 2r+1=m_x, containing exactly r labels in A, one own anchor, r in B. Therefore it is a permitted virtual phase-majority odd code: no phase has more than its strict-minority bound r. It need not geometrically enclose x.

The word is recovered from I={i_1<...<i_r}, J={j_1<...<j_r} uniquely. Before the first R→L turn the word contains L^(j_1−1) R^(i_1); between consecutive turns it contains L^(j_(k+1)−j_k) R^(i_(k+1)−i_k); after the last turn it contains L^(b−j_r+1) R^(a−i_r). These exponents are nonnegative and all internal alternating runs are positive. The r=0 case is the unique word L^b R^a. Hence this is a blockwise bijection between words and coordinate subsets I,J of equal cardinality.

Every odd subset S of the ordered hull labels has a unique median anchor h_a. Its r labels before and after the median recover I and J. Thus the displayed map is a bijection from the complete X_K stock to **every odd subset of H**, preserving the exact grade m_x=|S|, and all inner codes are permitted for their own actual phase partition. This is stronger than the already known odd-binomial distribution alone: the code is explicit, canonical relative to the recursive word, and geometric-phase compatible.

## 4. Exact controls
Run `node check.js`. For all K=2..9 the checker reconstructs the classical integer coordinates and words, verifies each actual hull anchor and every root's maximal halfplane masks, the exact three-phase group bitsets, the grade and balanced code, distinctness and complete odd-subset coverage. It also tests deletion of nonhull roots retaining the hull: for each retained root, the new phase partition is a coarsening and its copoint number does not increase. These finite checks supplement, not replace, the general proof. See control.json.

The underlying construction is classical Erdős–Szekeres; see Walter Morris, *Coloring Copoints of a Planar Point Set* (2006), DOI https://doi.org/10.1016/j.dam.2006.02.007, https://math.gmu.edu/~wmorris/copointsx.pdf, XES construction. The earlier independent odd-binomial packet records the full coordinate and sentinel-count argument. This packet claims only the additional explicit phase code.

