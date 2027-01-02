# A shorter maximal-face order improves the universal old-label upper bound

We strengthen the old-label resource upper bound in the two-carrier disallowed-run construction from O(2^m) to O(binomial(m,floor(m/2)))=O(2^m/sqrt(m+1)). No new geometry is needed; this is a Johnson-metric tour bound.

Let A be the antichain of maximal faces of a complex on m vertices. Let A_j consist of its k_j members of cardinality j, and B_j=binomial(m,j). On the complete j-th layer of the Boolean lattice use the Johnson graph: its distance between two j-subsets is half their Hamming distance, with one step exchanging one chosen and one unchosen element. Its radius-one ball has size 1+j(m-j), independent of its center.

For any nonempty selected A_j, join two selected sets by an auxiliary edge when their Johnson distance is at most two, and let c_j be the number of components. One representative per component has pairwise distance at least three, so its full-layer radius-one balls are disjoint. Thus
    c_j <= B_j/(1+j(m-j)).
A spanning tree in each component uses k_j-c_j edges of Johnson length <=2. Join the components arbitrarily by c_j-1 edges of length <=m (the full layer has diameter at most m). This yields a weighted spanning tree on A_j of total Johnson length at most
    2k_j + m B_j/(1+j(m-j)).
A depth-first tour of this tree and shortcutting repeated visits by the triangle inequality orders the selected sets with total Johnson distance at most twice the tree length. Twice again converts to Hamming distance. Consequently the total Hamming distance in that selected layer order is at most
    8 k_j + 4m B_j/(1+j(m-j)).
This remains true for a singleton; omit empty layers. Concatenate the nonempty layer orders, needing at most m jumps each of Hamming length <=m. The full maximal-face list has total membership flips (summed over vertices) bounded by
    8|A| + 4m sum_(j=0)^m B_j/(1+j(m-j)) + m².

For an antichain, |A| <= B_c=binomial(m,floor(m/2)): on a random permutation chain, the events of visiting its different members are disjoint and a fixed j-subset is visited with probability 1/B_j. Hence sum_j k_j/B_j<=1 and the cardinality bound follows from B_j<=B_c.

Split the layer sum into central j in [m/4,3m/4] and peripheral j outside. For the central layers the denominator is >=3m²/16, so
    m sum_central B_j/(1+j(m-j)) <= (16/3) 2^m/m.
For the lower peripheral range j<m/4 the binomial sum is at most 2^(m/4)(3/2)^m, because 2^(-j)>=2^(-m/4) there and sum_j B_j 2^(-j)=(3/2)^m. The upper peripheral range is symmetric. Even multiplied by m this is exponentially smaller than 2^m/sqrt(m+1). Using the standard central binomial estimate B_c=Theta(2^m/sqrt(m+1)), all terms in the displayed total (including m²) are O(B_c), with absolute constants and small m harmless. More precisely the bound is O(|A|+2^m/m) asymptotically.

The completed run-compressed two-carrier theorem uses at most 21+12m+2 sum_i b_i old labels for any maximal-face order, where b_i is the number of maximal disallowed runs. A binary membership string with T_i flips has 2b_i<=T_i+2; the sum of T_i is exactly the total Hamming distance of the face order. Taking the Johnson-layer tour yields universal bound
    U_2(m) <= C B_c = O(2^m/sqrt(m+1)).
Combining with the preceding BPR counting lower bound c 2^m/(m+1)^(5/2) gives a polynomial factor O(m²) between upper and lower, while the exact exponential rate remains 1. There is no claim that this is the optimal polynomial factor, or that zero/one shared auxiliary labels suffice. This is an additive resource theorem for the established two-label link construction, not a new geometric universality assertion.
