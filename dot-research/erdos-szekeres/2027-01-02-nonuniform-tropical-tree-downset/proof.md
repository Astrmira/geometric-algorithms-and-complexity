# Nonuniform tropical three-class trees: exact capacity calculus, sharp-through-eight census, and cubic downset theorem

**Status.** The full nonuniform binary hierarchy model is physically realizable, has an exact eight-state recurrence, and admits the unconditional upper N_inner≤binom(K,3)+3(K−3). Its exact maximum through K=8 is K−3+binom(K,3), with actual three-anchor GP witnesses. The latter general formula is a conjecture for larger K, not proved here. Two stronger naïve overflow claims are explicitly falsified.

The previous homogeneous lex product law fixes identical suffix subtrees and yields coefficient 1/27 for its cubic balanced construction. This packet allows different descendants, different split directions at every node, and different numbers of leaves. It is not the same class as a particular ordinary planar cup-cap decomposition, and no assertion of all general three-copoint stocks is made.

## 1. Geometry of the arbitrary colored binary tree

A leaf is an inner point. At each internal node choose two distinct class indices i,j∈{1,2,3}; for every left-subtree root and right-subtree label the latter has class i, and conversely the left label has class j at the right root. The remaining class k is the omitted (middle-coordinate) direction. All relations between leaves of the same child are inherited. Thus the class of any two leaves is determined by their lowest common ancestor and the side order. A multiway ordered split with fixed pair type is equivalently a chain of binary splits of that pair type.

Every such finite tree has an actual rational GP three-anchor realization in the plane. For leaf one take tropical vector (0,0,0). Given integer tropical vectors of both children, translate every right vector by D(e_i−e_j), with D a sufficiently large positive integer. More explicitly choose D strictly larger than zero and every
    (b_k−b_i)−(a_k−a_i),
    (b_j−b_k)−(a_j−a_k)
for left vectors a and right vectors b. Then for every such pair the difference after translation has unique maximum at i, unique minimum at j, and middle k. Within each child all differences remain unchanged. Recursion realizes the entire pair-generic class tree in tropical projective coordinates by integer vectors. This compact translation choice does not require tower-size scales.

As in the preceding homogeneous product-law packet, exponentiate integer coordinates with base T>4 modulo diagonal shifts, normalize to positive barycentric coordinates, and add three actual anchors. Every inner-to-other ratio has a unique maximum prescribed by the class and all nondominant ratios ≤1/T of that maximum. A subset misses a class iff it cannot contain the root in its ordinary convex hull: missing-class necessity follows by summing ratios against a convex combination, and sufficiency by a strictly positive inverse of the three-column diagonally dominant ratio matrix for one label per class. This is the previously proved tropical bridge. Open strict ratio margins permit rational independent perturbations avoiding every collinearity; actual hull is exactly three anchors and every inner label has exactly three copoints. Thus in this packet selection of leaves is not merely a combinatorial surrogate; its rooted closure is realized by true planar geometry.

## 2. Exact eight-state recurrence and finite completeness

For a subtree S and B⊆{1,2,3}, let F_S(B) be the greatest number of leaves that can be chosen with every chosen root missing at least one class after the external classes B (uniform at every root) are already present. A leaf has F=1 at all proper B and F(all3)=0. At a binary split with left child L seeing i from the right, and right child R seeing j from the left, exact recurrence is
    F(B) = max{F_L(B), F_R(B),
                F_L(B∪{i}) + F_R(B∪{j})}.
If both selected children are nonempty their external class additions are exactly i,j, so the third term is attained independently whenever its two summands are positive. If one summand is zero, the third term is at most a single-child maximum by monotonicity. Hence the recurrence is exact even in all degenerate budget states.

For real stocks with the three anchors, actual maximal convex subset size is
    K(F)=max_B (F(B)+|B|).
Every chosen anchor is extreme, and every chosen inner point is extreme precisely when its classes from the chosen leaves and anchors omit one index. No other geometric assumption enters this formula.

Write w_k=F({1,2,3} minus {k}), the single-unblocked-class capacity. At a split missing class k (pair i,j), the recurrence gives
    w_k = w_k(L)+w_k(R),
    w_i = max(w_i(L),w_i(R)),
    w_j = max(w_j(L),w_j(R)).
Indeed the only unblocked class k is unaffected by the two newly present classes i,j, while for either other remaining class at most one of the two children has nonzero capacity. Consequently W=Σ w_k strictly increases from either child to parent (each child's w_k≥1 for a nonempty tree), while K(F) is nondecreasing. In a K-bounded tree every w_k≤K−2, so W≤3(K−2). This proves a finite exhaustive DP is complete: start at the terminal leaf state, process all reachable states in increasing W, combine all child pairs (both orders and all three pair types), retain only parent states with K(F)≤K, and for each state keep its maximum leaf count and attaining child pair. The exact parent capacity depends only on child states, so retaining an optimal larger tree for a state cannot lose any later optimum. Each parent arrives strictly after both child ranks, so no fixpoint approximation, unfinished recurrence, or unbounded leaf search is involved. K=8 is fully complete.

Actual exact counts:
| cap K | reachable states | maximum inner leaves | unique optimal capacity state |
|---:|---:|---:|---|
| 3 | 1 | 1 | (1,1,1,1,1,1,1,0) |
| 4 | 24 | 5 | F(B)=4−|B|, proper B |
| 5 | 200 | 12 | F(B)=5−|B|, proper B |
| 6 | 843 | 23 | F(B)=6−|B|, proper B |
| 7 | 2,499 | 39 | F(B)=7−|B|, proper B |
| 8 | 6,062 | 61 | F(B)=8−|B|, proper B |

Each F(all3)=0. The counts are state counts, not counts of labeled trees. Maximum leaves equal K−3+binom(K,3) for all these K. The topological run considers 18,376,953 unordered child-state pairs, 33,582,438 transition attempts after valid split-width filtering, 4,885,278 admitted transitions, and 38,804 improvements to previously created states before their topological processing. The recurrence reconstructs one exact optimal tree per K, all stored in control.json.

The analytic realization in §1 gives actual GP planar stocks for these exact tree witnesses. The independent generator additionally tests all their integer tropical maximum/minimum comparisons, actual positive-coordinate ratio margins, every actual homogeneous determinant and exact K from a separate rational slope-order longest cup/cap sweep, with the true triangular hull. Maximum log exponent of the largest K=8 witness is only 320. Thus the numerical values above have genuine geometric realizations; the upper holds for all trees in this class, not all ordinary planar points.

## 3. Recursive compression to a true three-dimensional integer downset

For each subtree define a finite order ideal D⊂Z_{≥1}³. A leaf has D={(1,1,1)}. At a binary split missing class k, fix the other two coordinates (a_i,a_j); the k-fiber in either child order ideal is an initial positive integer interval, possibly empty. In the parent take its height to be the sum of the two child heights. This is an ordinary coordinatewise downset because each child height is nonincreasing in both base coordinates. Its cardinality is exactly |D_L|+|D_R|, hence the number of leaves. The maximum of coordinate k is the sum of the two child maxima (both attain their max at base (1,1) by downward closure), and the other coordinate maxima are the corresponding maxima of the children. By §2 these are exactly w_1,w_2,w_3. The compression forgets leaf order; it is not an arbitrary abstract reassignment of roots to final hull labels.

The following pair-sum inequalities are the key rigorous bridge. For any p=(p_1,p_2,p_3)∈D and index i, write j,k for the other two:
    F({i}) ≥ p_j+p_k−1;
    if p_i≥2, then F({i}) ≥ p_j+p_k.
They hold simultaneously for every subtree and p.

Proof. At a leaf both statements requiring p_i≥2 are vacuous, while the weak one is 1≥1+1−1. For a parent split, first suppose the stacked axis is i. If p's i coordinate can be obtained entirely in either child at the fixed base (p_j,p_k), inherit its inequality because F({i}) never decreases. Otherwise split p_i into two positive integer heights in the child fibers. Both children then have the same base coordinates p_j,p_k, so the widths for j and k are at least their respective coordinates. The recurrence for external set {i} (the split pair is j,k) gives F_parent({i})≥w_j(one child)+w_k(other child)≥p_j+p_k. This proves the strong inequality in this case, and hence the weak one. If p_i≥2 but both fibers available, either use this same split when possible or use a child whose height is already≥p_i. If p_i=1 it can always be taken in some child.

If instead the stacked axis is k≠i (interchange j,k if needed), the split pair is i,j. Again if p occurs in a child, inherit. Otherwise split its k coordinate into positive heights c_L+c_R=p_k. Both child points have the same p_i,p_j. In the recurrence for external {i}, one child has additional class i already blocked, so uses F_child({i}); the other adds class j, so uses its width w_k. By induction the first is at least p_j+c_first−1, or p_j+c_first if p_i≥2. The other width is at least c_other. Summing gives the required weak or strong inequality. This covers either orientation of the split and every point of the stacked fiber. No statement that a fiber's height must be supplied by two children when one suffices is used.

## 4. Universal cubic upper theorem for the full nonuniform hierarchy

Let K=K(F). For any p∈D:
- if all three p_i≥2, then Σp_i≤K;
- if at least two p_i=1, then Σp_i≤K;
- if exactly one p_i=1, then Σp_i≤K+1.

The case of two units follows immediately from max coordinate w≤K−2, giving sum≤K. For the other cases proceed by induction on the subtree. If an actual p can be taken wholly in a child, use its corresponding bound and K_child≤K. Otherwise at a split along axis k, write p_k=c_L+c_R with both positive, while the other two coordinates p_i,p_j are fixed in both children. The recurrence at empty external set gives
    F_parent(∅) ≥ F_L({i}) + F_R({j})
up to interchanging the two named child roles. By the pair-sum inequalities this is at least
    Σp_i−2 + 1[p_i≥2]+1[p_j≥2].
If all coordinates are at least two this is the full sum. If exactly one coordinate is one, it cannot be the stacked coordinate in a genuinely split fiber (p_k≥2), so exactly one of p_i,p_j≥2 and the lower bound is the sum minus one. Since F(∅)≤K, the result follows. This proof works for every nonuniform tree, not only the finite DP states.

Consequently every D point outside the integer simplex Σp≤K is of the form (1,a,K−a) up to choice of the unit coordinate, with 2≤a≤K−2. There are at most K−3 such points on each of three coordinate faces. The simplex itself has exactly binom(K,3) positive integer points. Therefore the unconditional general theorem for this entire class is
    N_inner = |D| ≤ binom(K,3)+3(K−3).
In particular its leading cubic upper constant is at most 1/6, considerably stronger than the earlier unrestricted triangular-m3 upper (K−2)^3. The previous homogeneous lex product lower establishes coefficient 1/27 inside the narrower homogeneous class, hence the exponent is sharp. We do not yet have a general nonuniform lower construction attaining 1/6 or the finite exact formula for all K; the coefficient comparison is explicitly scoped.

## 5. Exact conjecture and falsified tempting simplifications

**Nonuniform tree exact-capacity conjecture.** Every such tree satisfies |D|≤binom(K,3)+K−3, and there are actual tree realizations meeting equality at all K≥3. The complete finite K≤8 results prove precisely this assertion in that range. This would match the proposed general graded ES bound for a triangular actual hull with all inner roots m3. It remains a conjecture for arbitrary K even within this tree class.

A tempting attempt was to sharpen the proof of §4 by counting overflow alone, or by labeling an overflow (unit coordinate i) with its cyclic successor coordinate, an integer in {2,...,K−2}. Both ideas are rigorously false. The complete 6,062-state scan additionally compresses one attaining tree per capacity state. It finds 39 cyclic-code collision states in either orientation, including a state with both orientations failing:
    F=[6,5,5,3,5,3,3,0], K=6,
    overflow (3,1,3),(1,3,3).
It also finds two states with more than K−3 overflow points. The first:
    F=[7,6,6,5,6,5,3,0], K=7,
    overflow (2,5,1),(3,4,1),(1,5,2),(1,4,3),(2,1,5).
Their explicit actual-realizable binary trees are stored in control.json. These are failures of the sharpened overflow mechanisms, not failures of the exact-capacity conjecture: the simplex also lacks interior points, and the total |D| remains within the finite exact bound. One promising correctly scoped direction is a joint estimate of excess overflow versus missing simplex labels. The present theorem does not claim this estimate.

## 6. Standalone replay

Run node check.js and compare JSON semantically with control.json. The topological exhaustive K≤8 DP is complete and takes roughly tens of seconds in standard JS. The physical witness checks use actual rational normalized barycentric coordinates; no numerical solver is needed. The canonical compressed downset audit covers 6,062 optimal state representatives, 145,070 labels, 243,784 predecessor containment checks and 435,210 strong pair inequalities, including 1,798 overflow points. It validates the general downset prerequisites and preserves the exact negative controls. These tests are separate from the analytic proofs. Do not extrapolate the finite exact maximum beyond K=8.
