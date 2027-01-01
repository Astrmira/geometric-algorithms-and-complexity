# ES path dual: exact tight transport from a complete (possibly variable-depth) rank-prefix code

Use actual general-position plane stocks and the path-dual scores from main experiments/erdos_szekeres_20261231/path_dual.md. This is a new restricted exact structure, not a solution of general uniform (3) or ES.

## Rank scan and actual words

Process all edges i<j in increasing slope order. Initialize x_i=y_i=0. At edge ij update

    x_j=max(x_j,x_i+1), y_i=max(y_i,y_j+1).

Each increase is written as the corresponding unit H or V steps of the point's grid path, giving its actual word W_i of length l_i. Increasing x ranks are longest incoming cups, increasing y ranks longest outgoing caps (computed right-to-left while slopes increase). Hence the final counts are u_i and v_i, l_i=u_i+v_i. Parallel edges cannot share an endpoint in general position, and their tie order can be fixed. At the mutual edge of i<j, the post-update positions have x_i<x_j and y_i>y_j. Both vertices occur on their actual words, so W_i and W_j cannot be prefixes of the same monotone word, and the code is prefix-free. Let α_i=2^(-l_i). Suppose in this theorem that its **Kraft sum is exactly one**.

For ≥2 points every l_i≥1. Choose common length K≥max l_i. Every length-K binary word extends exactly one actual W_i, by prefix-freeness and the count sum_i 2^(K-l_i)=2^K. We call length-K words virtual and identify the actual point they extend. No virtual word is treated as a new geometric point. The singleton case has l=0 and is handled separately.

## Two exact relations between words and geometric edge events

If virtual words A and B satisfy that the H-count of A at every prefix length is ≤ the H-count of B there, and they correspond to distinct actual labels i,j, then i<j. Indeed for any two path vertices of these virtual words at prefix lengths p,q, the coordinates cannot satisfy x_A>x_B and y_A<y_B: if p≤q, use x_A(p)≤x_A(q)≤x_B(q); if p≥q, use y_A(p)≥y_A(q)≥y_B(q). The actual paths are prefixes of their virtual paths, so the same exclusion holds for actual vertices. If j<i, the post-update vertices of their actual mutual edge would have strict reverse coordinate orders, a contradiction.

If two virtual words coincide as grid vertices at all prefix lengths outside an interval of step indices I, every vertex of either word at those outside indices is a common vertex, and is comparable coordinatewise to every vertex of both words (both coordinate paths are nondecreasing). Therefore, when their actual labels are distinct, the post-update positions of their mutual edge on both actual paths have prefix lengths in I. This is valid even if an actual word terminates at a shorter prefix; termination can only restrict the permitted state positions. In particular exchanging a V at position p with an H at position q>p gives I=[p,q−1] (positions are 1-based), and flipping V→H at p gives I=[p,K]. Both changes increase H-count dominance at every prefix. Consecutive edges on an actual shared point whose required step intervals are strictly increasing occur in strictly increasing slope order: its prefix length never decreases with scan time, and adjacent edges have different slopes by general position. The decreasing statement is symmetric.

## Virtual first-bit pairing yields actual tight merges even at variable depths

Pair the virtual words A=Vw and B=Hw for each length-(K−1) suffix w. They correspond to distinct actual labels i,j (the first bit differs and no actual label is the empty word). The dominance relation gives i<j. We prove U_ij=u_j and C_ij=v_i, hence

    H_ij=u_j+v_i,     L(i,j)=l_i+l_j−1.                     (1)

For the cup, start from A. Move the distinguished extra V at its initial position 1 to the right by successively exchanging it with the next H of the original suffix w (the current intervening bits are all V). At the last position reached flip the distinguished V to H. This ends exactly at B. If no suffix H exists, simply flip the first V. Each changed position p is one of the H positions of final B: p=1 and the positions of successive original suffix H's. Each swap changes the prefix-grid vertices only on [p,q−1], where q is the next H position, and the final flip on [p,K]. These intervals are disjoint and strictly increasing. Each virtual word is dominated by the next, hence their actual labels occur in nondecreasing x order (equal labels may repeat).

The projection to actual labels loses exactly the transitions corresponding to H positions past the length l_j of the actual endpoint word B's prefix. To see this, just before a swap or flip at p, all preceding bits already coincide with the final B, and the two words at this transition share exactly that (p−1)-prefix. If p≤l_j, their actual leaves cannot terminate in their common prefix: such a leaf would also be the actual leaf of final B, contradicting l_j≥p. Therefore they are distinct actual labels. If p>l_j, both words already have the complete actual endpoint word as a prefix and both equal j. Thus all actual transitions happen consecutively before any repeated final endpoint, and their number is exactly the H-count u_j of the actual B word. For each distinct consecutive pair, its real slope event lies in that operation's disjoint interval. Along the shared intermediate label the event step lengths strictly increase, so the resulting actual chain from i to j has strictly increasing slopes, and u_j edges. Since u_j is the global incoming cup rank, U_ij=u_j.

For the cap, instead start from A and flip the last V in A to H, then successively move the distinguished extra H leftward by exchanging it with the preceding V's of A, ending with that H at position 1. This ends at B while increasing prefix-count dominance at each step. The virtual difference intervals are strictly decreasing: first [p,K] for last V position p, then [q,p−1] for each preceding V q. All positions attacked are exactly the V positions of A. At a step whose earlier changed position is p, the preceding shared prefix still agrees with initial A. If p>l_i the two actual leaves both equal initial i; if p≤l_i the actual leaves must be distinct because no common shorter prefix can terminate before the known length l_i of A. Hence repeated initial endpoints are removed, and exactly v_i distinct actual transitions occur. At each intermediate actual point, the edge event prefix lengths strictly decrease, giving strictly decreasing physical slopes. Thus C_ij=v_i. This proves (1) entirely with actual geometry, not virtual chains; skipped repeated terminal/initial labels consume no edge events.

Each actual point i has 2^(K-l_i) virtual extensions, each used exactly once as an endpoint of the virtual pairing. Uniform random virtual pairs therefore yield a (possibly repeated actual-edge) tight transport between first-V and first-H actual groups, where inclusion probability of every actual label is exactly 2α_i. The pair times are finite and each actual pair is a true geometric increasing subsequence.

## Consequence: heterogeneous probability caps up to twice the rank Kraft mass

For a complete prefix spectrum, every vector

    0≤x_i≤min(2α_i,1/2)

satisfies the exact path_dual probability bound without any global conjecture:

    Pr(i included)≤x_i, E L(J)≥sum_i h(x_i)−1.

Choose a uniform virtual pair. Given its actual endpoints A,B, retain them with marginals p_A=x_A/(2α_A), p_B=x_B/(2α_B) and with both retained having probability b=max(0,p_A+p_B−1) (the minimum possible overlap). Such a two-Bernoulli coupling always exists, assigning the remaining probabilities p_A−b,p_B−b,1−p_A−p_B+b to A only, B only, and none. Output the retained increasing sequence, possibly empty. By (1), its conditional expected score is p_A l_A+p_B l_B−b. Averaging gives E L=sum_i l_i x_i−E b, with exact marginals x_i.

Let d_i=h(x_i)−l_i x_i. For p_i≤1/2, equivalently x_i≤α_i, choosing k=l_i in h's infimum shows d_i/(2α_i)≤1/2. For p_i≥1/2, the affine interpolation between α_i and 2α_i gives d_i/(2α_i)=1−p_i; at l_i=1 the domain x_i≤1/2 only allows p_i≤1/2 (the equality endpoint is consistent). For a given pair A,B, in all cases

    d_A/(2α_A)+d_B/(2α_B)+max(0,p_A+p_B−1)≤1.

If both p≤1/2, each d fraction ≤1/2 and b=0. If both ≥1/2, use their exact 1−p values. If one small and one large, then either sum p≤1 (both d fractions at most 1/2), or adding b leaves just the small endpoint's d fraction plus its p, at most one. Average using the virtual inclusion rates 2α_i. This gives sum d_i+E b≤1, and the claimed expectation bound. Thus many true heterogeneous vectors with total cap as high as two are covered, rather than only the previously known total ≤1. For zero or one actual label the empty sequence suffices because h(x)≤h(1/2)=1; this bypasses the first-bit pairing.

## Equal-depth additional exact region and general virtual transformations

If all n=2^k actual words have length k, each virtual pair at K=k is a distinct actual pair. Let W(q) be the uniform unit-capacity q-path maximum total score. Then

    W(q)=(k−1)n+q for every integer n/2≤q≤n,
    W(q)=kn for q≥n.

Indeed first-bit pairing uses n/2 disjoint true pairs with merge cost one. Splitting any q−n/2 of those pairs into singleton paths gains exactly one each. Conversely on any total of m used actual points and p≤q nonempty disjoint paths, the score is at most km−(m−p), since any merge costs u_j+v_i−H_ij+1≥1. This is at most (k−1)n+q, and also at most kn. In particular it exactly meets uniform (3) at q=n/2 and at q=n (where their exponents are applicable). It does not settle smaller q.

When all length-k words are actual, the same cup/cap swap construction after a shared prefix of p−1 steps proves for a single V→H flip at position p that H≥k−p+2, hence merge cost≤p. For V at position p and H at position r>p exchanged to H,V, construct the cup by moving the V right successively through each H up to r, and the cap by moving the H left successively through each V down to p. Their difference intervals partition [p,r−1] in increasing and decreasing orders respectively, so the actual strict cup/cap lengths are the H count in (p,r] and V count in [p,r), summing to r−p+1. Thus H≥r−p+1 and merge cost≤k−r+p. These are true chain witnesses; the preceding relation between virtual dominance, actual order, and event intervals justifies every step. A simplistic suffix-color partition does not imply all q: for eight genuine points (0,-38),(1,27),(2,0),(3,-40),(4,-12),(5,-57),(6,-100),(7,49), all actual words have length 3 and include VHV at index 2 and HVV at index 3 (0-based); they share last bit yet their H is 2 (they are adjacent). Thus no claim that any equal long suffix alone forces larger H. The full theorem uses the exact first-bit pair and its intermediate words.

## Native control

47 genuine complete-spectrum stocks, 591 actual labels of both equal and unequal depths, generate 677 virtual pair tightness certificates: the virtual transformations are explicitly projected to actual labels, duplicate labels removed, all actual edge orientations and cup/cap lengths checked, and U,C verified by independent exact slope rank sweeps. 690 additional equal-length single flips and nonadjacent swaps verify the stated merge-cost inequalities. Complete stocks include an actual eight-point nonrecursive example, its thin-cluster expansions and arbitrary ordered binary-tree shapes; rational cap mixtures are checked exactly. The proof conditions remain essential. This result is separate from any near-Kraft bounds when virtual words are missing.
