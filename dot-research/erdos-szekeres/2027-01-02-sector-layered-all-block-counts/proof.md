# Layered sector d=1: sharp all-block-count theorem and an arbitrary-child cross-saturation extension

This package concerns the ordinary actual planar sector model in main `experiments/erdos_szekeres_20261231/sector.md`. It proves the binomial conjectured upper bound at zero surplus, (K=a+b,d=1), for a new unbounded-family class, with equality at every possible block count. It also closes a class with two entirely arbitrary children and tight cross-directional ranks. It does not prove unrestricted sector d=1 or the complete ES conjecture.

## 1. Definitions and elementary geometric facts

All points are in genuine general position with distinct x and y projections, ordered by x. Write B for increasing-y edges and C for decreasing-y edges. Cups have strictly increasing slopes; caps strictly decreasing; lengths count edges. For a stock with maximum convex subset size `chi<=a+b=K`, assume its ordinary cup bound is a, the sum of the outgoing B-only cap length and outgoing C-only cup length at every point is at most b, and its C-only cups have length at most one. Take integers a,b>=1. We initially do NOT require the additional ordinary cap bound b+1 from the D=2 boundary equivalence.

Every ordered C-only sequence is a cap: for three consecutive vertices the slopes are decreasing since two C edges in an increasing-slope chain would contradict d=1; general position excludes equality. A cup may use at most one C edge, necessarily first (C slopes negative and B slopes positive). A cap has all B edges before any C edges.

For fixed x-extreme points p,q, the union of a longest cup and longest cap is a convex polygon of size U_pq+C_pq (when p<q). Indeed the cup interior lies strictly below the chord, the cap interior strictly above; the cyclic boundary consists of the two strict chains, with convex corners also at the two extreme endpoints. Therefore their internal vertices are distinct. Singleton convex sets have size one. All statements below refer to these physical chains, not arbitrary abstract rank labels.

We use the standard classical cup-cap bound: an actual GP point stock with ordinary cup length at most u and ordinary cap length at most c has at most binom(u+c,u) points. It holds for nonnegative integer u,c. For completeness one elementary count labels each point by the down-closed ideal in [u]x[c] of starting-edge rank pairs (max cup and cap lengths from that edge); at a point with no outgoing edge the ideal is empty. If p<q and their ideals are equal, the label of edge pq lies in the ideal of q, hence some edge from q has both chain ranks at least these. Compare slopes with pq; one of the two chains from q can be prepended by pq, obtaining a contradictory larger rank for edge pq. Thus all ideals are distinct, and the rectangle ideals correspond to binom(u+c,u) monotone boundary paths.

## 2. Exact all-block upper bound

A layered B stock is a skew sum of k nonempty increasing-y blocks P_1,...,P_k: each block is consecutive in x, every internal edge is B, every edge from an earlier block to a later block is C. In particular every ordered sequence with at most one point per block is a C cap. The case k=1 is the ordinary cup-cap theorem: the hypotheses give cup<=a, cap<=b.

For k>=2 let a_i and b_i denote the actual maximum ordinary cup and cap lengths inside block i (zero for a singleton). Because all its edges are B, any local cup in a block i>1 can prepend a C edge from an arbitrary earlier block: the new negative slope is below every internal positive slope. Thus a_i<=a-1 for i>1, and a_1<=a. For i<k, every point has a C successor, so a maximal local B cap starting at some point has length at most b-1 by the second-direction condition. The last rank b_k<=b.

For each pair i<j we have the exact fixed-extreme maximum over a left endpoint in block i and right endpoint in block j:
    max H(p,q) = b_i + a_j + j-i+1.                    (1)
For the lower bound, choose p as the start of a longest B cap in i and q as the end of a longest B cup in j. The cap travels its chosen local chain, then one point from each of the intermediate j-i-1 blocks, and finally q. Its C portion is a cap by d=1, and the first negative edge follows all positive edges. Its edge count is b_i+j-i. The other chain goes directly from p to the start of the local cup in j, then along that cup, giving 1+a_j edges. This is a physical convex polygon by Section 1. Conversely, any cup from such endpoints has precisely one C edge (at its start), followed only by B edges in block j, and cap has B edges only in the first block before at most j-i C edges. This proves equality (1), including either singleton block or adjacent blocks.

Write x_i=a-a_i and y_i=b-b_i. The preceding restrictions are
    x_i>=1 for i>1,   y_i>=1 for i<k,
    x_i,y_i>=0,
    x_j+y_i>=j-i+1 for every i<j.                       (2)
The last is exactly chi<=K applied to (1).

The intervals
    I_i=[i+1-x_i, i+y_i]
have a common integer z in [1,k+1]. In fact i+1-x_i<=i+y_i by x_i+y_i>=1 for all blocks, including the two endpoints. For i<j, the lower endpoint of I_j is <= upper endpoint of I_i by (2). The lower endpoint of I_i is <= upper endpoint of I_j automatically when i<=j, because x,y>=0 and j>=i+1 for distinct indices. Thus every lower endpoint is <= every upper endpoint; all are integers. Intersect also [1,k+1]: all upper endpoints are >=1, all lower endpoints <=k+1. Equivalently y_i>=z-i and x_i>=i+1-z.

Assign to block i a binary prefix tag (H denotes one horizontal count, V one vertical count):
    i<z, i>1:   V^(z-i) H
    i<z, i=1:   V^(z-1)
    i>=z, i<k:  H^(i+1-z) V
    i>=z, i=k:  H^(k+1-z).
These words are pairwise prefix-incomparable. The first group consists of a complete V-comb starting with V (shorter prefixes branch off by H, last pure-V word); the second a complete H-comb starting with H. If z=1 or z=k+1 one group is empty and the other still prefix-free. Every word uses at most x_i H and y_i V, since extra terminal H or V is used only at an index having the corresponding unit reserve in (2).

The number of length K words with a H and b V extending tag i is
    binom(K-|tag_i|, a-#H(tag_i)).
It is at least binom(a_i+b_i,a_i), since the residual counts after the tag separately dominate a_i,b_i (append any one prescribed block of the additional letters to inject). The tagged cylinders are disjoint in the common grade. Apply the cup-cap bound in each B-only block to conclude
    |P| <= sum_i binom(a_i+b_i,a_i) <= binom(a+b,a).      (3)
The argument holds for arbitrary actual slopes/shape within the blocks and for arbitrary projected block sizes. No monotonicity of block ranks is assumed.

## 3. Sharpness for every possible block count, including with extra cap bound

A C sequence choosing one point in each block is a cap, hence k<=K is necessary when k>=2. Fix any 2<=k<=a+b. Choose an integer z with
    2<=z<=k,   z-1<=b,   k+1-z<=a,
which exists exactly from k<=a+b and a,b>=1. Use the tags above. Now both nonempty groups together partition ALL binary sequences: the left tags partition those starting V, the right those starting H. For each tag assign a block with classical cup/cap ceilings
    a_i^*=a-#H(tag_i),   b_i^*=b-#V(tag_i),
and exactly binom(a_i^*+b_i^*,a_i^*) points. These are nonnegative integers. Such B-only sharp stocks exist for all u,c: a singleton if either is zero (the actual two ranks may then be smaller); otherwise recursively join a left (u,c-1) stock and right (u-1,c) stock by cross slopes positive and strictly below the slopes internal to either child. A cup crossing this join has at most one cross edge before right internal edges, a cap only left internals before one cross edge. The ceiling bounds follow, and the size recurrence is Pascal. Genuine geometric realization uses a large horizontal separation and upward shift between children; their internal shapes unchanged, and no mixed triple is collinear because internal and cross slopes differ.

Place these finite B stocks into arbitrarily small clusters at the k centers on a strictly concave decreasing parabola, e.g. (i,-i^2) for i=1,...,k. Choose a common sufficiently small positive scale and translate. All cross edges are C; all triples at three distinct parent centers preserve the strictly negative determinant. Mixed triples with two labels in one cluster have one positive internal edge and a negative cross edge, so none collinear. Distinct projections remain. Thus all C-only chains are caps, with a C cup bound of exactly one. Cross-secant slope signs separate. As above the global ordinary cup bound is at most max(a_1^*,1+max_{i>1}a_i^*)<=a. At any point the B cap is local and C cup can add at most one, so the second-direction bound is at most max(b_k^*,1+max_{i<k}b_i^*)<=b. Inside one block its convex size is <=a_i^*+b_i^* except singleton (which is <=K). Formula (1)'s upper bound applied with these ceilings also bounds every cross convex polygon by K: if i<j, then
    (a-a_j^*)+(b-b_i^*) >= j-i+1.
For blocks on opposite sides of z equality holds, while on the same side this follows directly from the comb lengths (on the left x_j=1,y_i=z-i; on the right y_i=1,x_j=j+1-z). Finally the size equals binom(a+b,a) by the complete common-grade prefix partition. Thus the maximum in this actual geometric class equals binom(a+b,a) for every possible k=2,...,K, and also k=1 by the ordinary sharp construction.

If additionally we impose the D=2 sector condition of full ordinary cap length <= b+1 (as in `leading-width-two-sector-equivalence/proof.md`), a C sequence across k blocks shows k<=b+2 is necessary. For every k<=min(a+b,b+2), choose z=k when k<=b+1, and z=k-1 when k=b+2. In the latter case a>=2 since k<=a+b. These choices satisfy the preceding constraints and z>=k-1. Every full cap in the layered realization uses positive edges only in its first block i, followed by at most k-i C edges. Its total length is at most b_i^*+k-i. For i<z the bound is b-z+k<=b+1; for z<=i<k it is b-1+k-i<=b+1; for i=k it is b. So these same sharp realizations meet the extra cap condition. Equality thus exists at every possible block count even in the D=2 boundary subclass. This is stronger than merely one family achieving equality.

## 4. Arbitrary children under tight cross-directional ranks

There is a distinct extension in which the interiors need not be B-only or layered. Let P=L union R be an arbitrary two-way skew join: all left x precede all right x, every cross edge is C (all left y above right y). Within L,R allow any actual B and C edges consistent with the sector d=1 hypotheses. Let c_L be the maximum B-only cap length in L and u_R the maximum B-only cup length in R. Necessarily c_L<=b-1 and u_R<=a-1. Assume both are tight:
    c_L=b-1, u_R=a-1.                                 (4)
Then the full binomial bound (3) follows without any extra ordinary cap assumption.

For any longest full ordinary cap inside L of length v_L, start a cap there, append a C edge to the end q of a longest B cup in R. If the last local slope was positive, the appended negative slope is smaller. If the last local edge was C, the last two old edges are a C-only chain and d=1 forces the new slope smaller. The cap now has v_L+1 edges. From the same old starting point, cross directly to the start of the B cup in R and follow it, giving u_R+1 edges. Their shared-extreme convex union gives
    chi >= v_L+u_R+2.
Consequently v_L<=b-1 under (4). L has ordinary cup bound <=a, hence |L|<=binom(a+b-1,a).

Rotate by (x',y')=(-y,x), which preserves orientation and convexity. Ordered old C edges now have positive slope -1/s and retain their old endpoint order. Old B edges are traversed backwards in the new order and have negative slope. The function s -> -1/s is strictly increasing on each side of zero. A rotated cup first uses old B edges backwards, which correspond to an old B-cap, then uses old C edges forwards, which correspond to an old C-cup. The two old chains start at the junction, and conversely every such pair concatenates into a rotated cup (negative slopes then positive). Thus the whole rotated cup bound is b. Cross edges of the skew join are all positive in this rotated chart and L still precedes R (their old y coordinates are strictly separated). Any rotated cap inside R of length w_R can be preceded by a positive cross edge from L: if its first rotated edge is negative this is immediate, and if positive then it comes from a C old edge, giving decreasing slopes by d=1 for the two consecutive old C edges (the slope map is increasing on C). Meanwhile a max old B-cap in L, reversed, is a rotated cup of length c_L, all negative slopes; it can append a direct positive cross edge to the end of the chosen R cap. Using its rotated start as the start of the former cap and the same rotated end yields another convex polygon of size at least c_L+w_R+2. Therefore w_R<=a-1 under (4). The classical rotated cup-cap theorem now gives |R|<=binom(a+b-1,a-1). Pascal proves the full bound.

The proof establishes the actual inequalities v_L+u_R+2<=chi and c_L+w_R+2<=chi for arbitrary such joins, whether they satisfy (4) or not. It does not infer (4) from geometry and does not establish the bound for arbitrary children with both cross-directional ranks deficient. For the latter the general sector question remains open. All rotations maintain distinct projections and GP. The two-child theorem differs from the B-only layered proof, which has no cross-tightness premise.

## 5. Independent exact controls

The companion Node.js replay performs exact determinant comparisons and dynamic longest-chain edge count computation, including independent literal exhaustive subset ranks on small stocks. It constructs every sharp layered block count in tested dimensions (and every extra-cap-supported count), tests random physical layered skew joins with arbitrary positive internal slopes, and tests arbitrary-child skew joins by separately scaling their negative slope ranges so all cross slopes lie between the two ranges. The final controls compute actual entire sector constraints, both rotated/ordinary ranks, fixed-extreme cross maxima, prefix tags, and exact integer binomial capacities. Only cases satisfying the precise hypotheses count toward the tested claims. Construction proof uses true geometric slope separation rather than these sample counts, and no extrapolation is made beyond the stated families.
