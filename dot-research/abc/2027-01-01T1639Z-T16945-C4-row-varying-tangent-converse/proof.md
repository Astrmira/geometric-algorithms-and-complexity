# C4: the entire bottom-tangent transposed-grid converse survives row-dependent horizontal centers

## 1. Stronger model and main result

Monograph 05-tangent.tex considers the transposed both-even dyadic grid. At depth d put N=2^d. Level j has column-block width 2^(d−j) and row-block height 2^j. A label is the product of an even column block and an even row block (zero-based block index in each direction). Assign one distinct actual site to each label. The query for a cell (s,t) must contain exactly the labels whose blocks contain that cell. One boundary convention is used throughout.

Here **allow every horizontal query-center coordinate x_{s,t} to be arbitrary, independently by both row and column**, instead of requiring the same x_s in all rows. Keep the common bottom tangent and row shape law:

    E_{s,t} : center (x_{s,t}, b_t),  semiaxes (a_t,b_t).

Thus all bottom tangents have height zero, and shapes within one row agree. There is no prescribed physical ordering of columns, no prescribed row order in physical shape parameter, and no Cartesian product constraint on horizontal centers. Sites are arbitrary planar points.

Let d_free be the maximal realizable depth in this more flexible model.

* If a_t=2^{f(B_t)}, b_t=2^{B_t} with B_t∈I, f concave and all secants in [−1,1/2), define T=sup{|J|: J⊂I interval, osc_J f≤1}. Then

      1+d_free ≍ 1+log(1+T)

  with absolute constants. The lower is the original Cartesian construction. In particular the full-row affine law a=b^κ, κ∈[−1,1/2), κ≠0 still forces depth O(1+log(1/|κ|)), even with this unrestricted row-dependent horizontal repositioning.

* If B_t are chosen from any set S and each row has any allowed a_t∈[1,2] (independently chosen from its nonempty menu), let h(S) be the separated binary-tree height of monograph Theorem tangent-tree: ordered distinct leaves, all at common depth, with common span bounds D_i at height i, D_0=24, child gap ≥8D_{i−1}. Then

      h(S) ≤ d_free,   1+d_free ≍ 1+h(S).

  Again the lower is the already established Cartesian construction.

This strengthens precisely the original restricted drawing converse. It does not prove a tight unrestricted-planar primal net upper for the inner affine slopes, because arbitrary ellipse queries need not share a bottom tangent or a row shape. In particular we do not infer a global upper from this obstruction.

## 2. The hidden fixed order from the finest-column private intervals

At level d, the label with each even column index s has column width one and contains every row. Denote its site by (X_s,Y_s). At a given row t its allowed horizontal-center interval for membership is

    I_{s,t} = {x : (x−X_s)² < L_t(Y_s)²},
    L_t(Y)² = a_t²(Y/b_t)(2−Y/b_t),

with the obvious closed convention or empty/zero-width case if appropriate. Center X_s is fixed across all rows. The actual queried coordinate x_{s,t} lies in I_{s,t} but in none of the other finest even-column intervals. In particular every such interval has a private point at every row.

Consequently distinct finest centers X_s are distinct, since intervals with a common center are nested. Order all the even columns by their fixed centers, say X_1<...<X_m, with m=N/2. At any row their left endpoints and right endpoints are both strictly increasing in this order: any contrary endpoint order would give containment of one full interval in the other, contradicting the private point. This applies also to closed singleton intervals; an open empty interval cannot have a private point.

Their private coordinates x_{i,t} are strictly increasing in the same fixed order. Indeed if i<j but x_{i,t}≥x_{j,t}, then x_{i,t} is between the left endpoint of I_{j,t} (strictly inside for the open convention) and its right endpoint because x_{i,t} belongs to the earlier-ending I_{i,t}; it would belong to I_{j,t}. Equivalently each private point lies outside its neighbors on the appropriate side. In particular for every interior i,

    X_{i−1} < x_{i,t} < X_{i+1},
    x_{i−1,t} < X_i < x_{i+1,t}.                    (2)

For example x_{i,t}>x_{i−1,t}, and being outside I_{i−1,t} forces it at or past its right endpoint (strictly past in the closed convention). This gives x_{i,t}>X_{i−1}, since a positive-radius interval has a strictly larger right endpoint, and a closed singleton excludes equality. The other inequalities follow symmetrically. The second displayed pair is also the first applied to the neighboring coordinates.

Thus we have a common rigid ordering on all even columns despite completely arbitrary row-dependent positions; the private coordinates are confined between adjacent fixed *site* centers, not between prescribed query-center coordinates.

## 3. Rank interval and boundary radius comparisons from interior centers

Consider a label whose horizontal block contains at least five even finest columns. At any included row t its own admissible center interval J_t is centered at its own fixed site abscissa X and contains all the private coordinates for these columns (and excludes the private coordinates for any other even column). Because of their common order from §2, that set of even columns is consecutive in the fixed order. By (2), J_t contains every interior center of that block, strictly between private coordinates of its two neighbors. There are at least three such consecutive centers.

Suppose the allowed radius for this site has the property that for each fixed real horizontal point x, the ranks of rows for which x belongs to J_t form an interval in sorted B order. Then the label's included row block is itself a rank interval. For any row rank between two included ranks, J_t contains all the same interior centers by this property, and hence the private query coordinate of any middle one by (2). An excluded row would contradict this actual incidence. This argument handles closed conventions by the strict interior center property. The label site has height Y>0 because an included row has several distinct query-center coordinates.

Even without the interval-in-rank property, if an excluded preceding row l and an included first row w are consecutive ranks, then one has strictly

    L_l(Y) < L_w(Y)

whenever both chords exist. Otherwise J_l contains J_w (their center X is the same), hence contains its three interior centers and a private query coordinate, contradiction. The analogous strict comparison holds for the following excluded row. If a chord is empty the appropriate inequality is interpreted automatically. These are the only inclusion/exclusion comparisons involving row endpoints needed in the original tangent converse.

At level j≤d−4 the width is at least 16, containing at least eight even finest columns, so both conclusions apply. We will use this restriction on levels, losing at most a fixed number of levels from the original argument.

## 4. Replace the Cartesian column span by a fixed interior-center span

Here is the precise packing step, the reason the original charge inequalities survive unchanged. Take any even parent horizontal block at level j−m (m fixed), with its set of even finest columns consecutive in the common order. Let D be the span between the smallest and largest of its *interior* fixed centers (exclude only its two extreme centers). It is independent of row. At one included row of any corresponding parent label, its admissible interval contains every such center, hence

    D ≤ 2 L_parent(Y_parent).                         (3)

At another chosen row, consider any child level inside this parent with even child horizontal blocks of width at least 16. All corresponding even finest column sets are consecutive in the common order. Select one middle even finest column in each such child block, with its two order neighbors still inside that block and not the parent's two extreme centers. This is possible even for the first and last child blocks, because each has at least eight even columns. Equation (2) confines each of their private query coordinates within the span D.

The admissible interval of each child label contains its own selected coordinate and excludes all selected coordinates of every other child (the corresponding horizontal blocks are disjoint and all these labels are at the same included row). If all these intervals have radius ≥L and there are n of them, then

    D ≥ (n−2)L.                                       (4)

To verify (4), order the chosen coordinates. For every interior one, its two neighbors are outside its interval while it is inside; since the interval has radius ≥L, their separation is at least 2L. Sum over the n−2 interior coordinates. Each adjacent gap is counted at most twice, giving the result. This works with either boundary convention and possible exact equality.

Equations (3) and (4) replace exactly the original fixed-x_s parent/child span bounds. There is no cost for arbitrary row-to-row horizontal movement.

## 5. Continuous concave law: all charge inequalities

For the continuous law define K(B)=B−2f(B), convex with all secants in (0,3]. At Y>0 (with positive chord) the squared radius is

    L_B(Y)² = Y 2^(−K(B))(2−Y 2^(−B)).                 (5)

Its base-two logarithm is concave: the derivative of the last log term is Y/(2b−Y), decreasing on the positive domain. Thus fixed-center-point inclusion ranks form an interval, including the possible closed zero-radius endpoint. The conclusions of §3 now apply to every even nonroot row block up to level d−4.

For clarity, row parameter ties can first be eliminated by losing at most one level. In the original depth d≥4 drawing, each even-index singleton row has a label at level zero covering all columns. It has at least five even finest columns. If any other row shares its B, the identical shape law gives exactly the same interval for this label, which contains at least three fixed interior centers of the singleton row, and thus a query of the other row by (2), contradiction. Therefore all original even-index rows have distinct B. Retain them and the first N/2 original columns. In the new depth d−1, level i uses old level i+1: old row blocks become half their size under the even-row restriction, and old horizontal block width and parity agree with the new depth. Restrict the labels accordingly; this is a valid inherited drawing in the row-varying model with distinct row parameters. Below rename its depth d and assume distinct B.

Put c(v)=2v/(1+v). If [w,z] is an even row rank block and w>0, let l=w−1. If v>0 is a lower bound for rightward slopes of K from B_l onward, then its label heights satisfy

    Y≥c(v)b_l.

Indeed if Y were smaller, the logarithmic derivative in (5) is negative from B_l to B_w, giving L_w≤L_l, contrary to §3. The infeasible chord case b_l<Y/2 already gives the claimed lower. Similarly inclusion at a last rank r and exclusion at r+1 imply

    Y≤c(v)b_{r+1}

for an upper bound v on the leftward slopes up to B_{r+1}: if Y were larger, the derivative is positive between B_r and B_{r+1}, contradicting §3. Also Y≤2b_q for a parent whose first included rank is q. These reproduce the original radius comparisons without any assumption on a fixed horizontal coordinate in different rows.

Take m=10, m≤j≤d−4, a noninitial even j-row block [w,z] with l=w−1, and any even parent row block [q,r] at level j−m. Fix an even parent horizontal block at that level, using its fixed interior-center span D from §4. Let c_L=c(v) be a valid lower factor at rank l. We claim exactly the charge estimate

    (126²/8)c_L b_l 2^(−K_z) ≤ D² ≤ 8Y_parent 2^(−K_r),
    Y_parent≤2b_q.                                    (6)

The upper follows from (3) and (5). For the lower, if b_z≥9b_w/8, every label of the j-row block satisfies Y≤2b_w and hence 2−Y/b_z≥2/9. At rank z all its child label radii squared are ≥(1/8)c_L b_l 2^(−K_z). There are at least 128 even j-horizontal blocks in the fixed parent. Use (4).

Otherwise b_z<9b_w/8. Choose the physically earlier of the two even (j−2)-row subblocks in the j-block. Its last rank t has its following rank still within the j-block (both subblocks are rank intervals, and the other comes later). Therefore every label of this subblock has Y≤c(3)b_{t+1}≤27b_w/16 and 2−Y/b_t≥5/16. Its preceding rank is no earlier than l, and the same lower slope bound remains valid by convexity (or by choosing the given lower bound on all rightward slopes). Hence Y≥c_L b_l. Also K_t≤K_z. There are 128 even horizontal blocks at level j−2 inside the parent. Again (4) proves (6). All these child levels are ≤d−4, so their middle-column selections used in §4 are legitimate.

Writing ρ_l=log₂(2/c_L), (6) implies

    B_l−K_z+7 ≤ B_q−K_r+ρ_l.                         (7)

If a following rank r+1 for the parent exists and its valid upper factor is at most c_L, the right side may also be replaced by B_{r+1}−K_r, using the sharper Y_parent bound above. The constant 7 is valid since 126²/64>2^7. For slopes f≤1/4, take c_L=2/3 in (6); we obtain the simpler

    B_l−K_z+6 ≤ B_q−K_r                            (8)

because 126²/192>2^6. These are the original monograph inequalities (tangent-charge, tangent-logs) with only the restriction j≤d−4.

## 6. Completing the continuous upper in the stronger model

We detail how the fixed loss of available top levels affects the argument; all constants remain absolute.

**Span case, slopes of f at most 1/4.** Call the even row blocks at level m fine, and let p,p' be the extreme ranks of even singleton rows. When d>m+4 every fine block contains 512 even singletons. At a physically interior fine block [w,z], its preceding rank l and z lie between p and p' because another fine block comes before and after. Using in (8) the parent singleton among p,p' minimizing f, concavity gives K_z−K_l≥6. As K has all slopes ≤3, the disjoint charged rank intervals [l,z] of the interior fine blocks each consume exponent span at least two. Thus for total span S,

    2^(d−m−1)≤2+S/2.

For d≤m+4 the required depth bound is constant anyway. Hence depth O(1+log(1+S)).

**Separated slopes.** Suppose all secants of f are ≤−η or all ≥η, with 0<η≤1/4. Choose the least j with H=2^(j−2m−1)≥1+8/η. If d≥j+4, there are at least eight even j-row blocks in physical order, and all their needed levels are ≤d−4. Use the second and third such large blocks. Each contains an even (j−m)-row subblock containing H fine blocks, all physically interior with at least two fine blocks before them.

For decreasing f write C_i=B_{p'}−B_i. Using the singleton p' as parent for each interior fine block in (8),

    3(C_l−C_z) ≥ K_z−K_l ≥ 2η C_l+6.

Thus C_l≥(1+2η/3)C_z; iterate the H−1 interior charged intervals of an even (j−m)-subblock [q,r] of the second large block to get C_q≥6C_r (ignore the first fine block if its preceding rank is outside [q,r]). These intervals are disjoint in order, and (1+2η/3)^(H−1)>6. Let [w,z] be the third large block, l=w−1. The coarse (8) gives

    −C_l+6 ≤ −C_q+3C_r.

Indeed K is increasing and its slopes ≤3. Since l≥r, C_l≤C_r, contradicting C_q≥6C_r.

For increasing f put X_i=B_i−B_p, V_i=K_i−K_p. At l>p let δ_l be the right derivative of convex K; it is positive since K is strictly increasing and l>p. We have V_l≤δ_l X_l and 0<δ_l≤1−2η. With c_L=c(δ_l),

    ρ_l=log₂(1+1/δ_l)≤1+(1−δ_l)/δ_l.

For every fine block after the first, both versions of (7) using parent singleton p apply: its following rank p+1 is ≤l, so by convexity its valid upper factor is at most c_L. Hence

    V_z ≥ X_l+7−min(ρ_l,X_{p+1}) ≥ 7.

After two fine blocks, δ_l X_l≥V_l≥7. Consequently

    V_z ≥ X_l+7−ρ_l ≥ (6/7)X_l,
    V_z−V_l ≥ (6/7)(1−δ_l)X_l+6 ≥ η X_l,

and ρ_l≤2X_l/7. Since K has slopes at most one, X_z≥(1+η)X_l. Apply this within an even (j−m)-subblock [q,r] of the third large block, ignoring the first fine block when its preceding rank lies outside the subblock. Repeated growth and the last fine bound give

    V_r ≥ (6/7)(1+η)^(H−2) X_q ≥ 4X_q.

Take [w,z] the second large block and l=w−1. The coarse (7) reads

    X_l−V_z+7 ≤ X_q−V_r+ρ_l.

Here z≤q, V_z≤X_z≤X_q, so the left side exceeds −X_q. The right side is at most −3X_q+2X_l/7<−2X_q, contradiction. Thus in either slope case d<j+4, giving O(1+log(1/η)).

Finally suppose T<∞ in the theorem. Take η=1/(4(1+T)). Concavity splits I into at most three consecutive pieces with secants respectively ≥η, in [−η,η], and ≤−η (one-sided derivatives or limits can define the cut positions). The middle piece has length at most T: otherwise choose an interval of length just greater than T and ≤T+1 in it, whose oscillation is at most η(T+1)<1, contrary to the definition. For d≥4 there are eight even row blocks at level d−4. Each is a rank interval by §3. At most two are split by the two cut positions, so retain one entire intact block in its original index order. Retain columns 0,16,32,...,N−16. At each retained level i≤d−4 the row and column block parities are inherited exactly (old column widths are sixteen times the new widths). Arbitrary row-specific queries are simply restricted, so this is an actual depth d−4 drawing with all parameters in one piece. Apply the span or separated-slope bound to that subdrawing. Including the possible earlier one-level tie reduction gives d_free=O(1+log(1+T)). The original Cartesian lower still applies and lies inside the enlarged model. This completes the first theorem, including the affine consequence. When T=∞, the original lower gives arbitrarily large depth and there is no finite converse needed.

## 7. Sparse menus: the separated rank case

Assume first that the selected B are distinct with gaps ≥4 in their sorted order; allow any axes a_t∈[1,2] in this order. For a site height Y>0 and b≥Y,

    Y/b ≤ L_t(Y)² ≤ 8Y/b.

On the successive separated tail ranks b increases by at least sixteen, so these radii strictly decrease there regardless of the menu choices. At most one preceding rank has Y/2≤b<Y, with zero chord possible at the closed endpoint. All earlier ranks are empty. Hence for any fixed horizontal center the accepted ranks form an interval, even with the one preceding rank. By §3 every even row block at levels j≤d−4 is a rank interval.

Let M_i be the largest exponent span of an even i-row block. For 7≤j≤d−4 take such a j-block [w,z] with w>0. Its label heights satisfy Y>b_{w−1}: otherwise both the preceding and included rank are on the strictly decreasing tail, contradicting §3. Also Y≤2b_w≤b_z since the block has many separated ranks. Fix an even parent horizontal block at level j−7 (interior-center span D). In its 64 even horizontal j-child blocks, all their label radii at rank z have squares ≥b_{w−1}/b_z. By (4) and (3) applied to a parent row block [q,r] attaining M_{j−7},

    62² b_{w−1}/b_z ≤ D² ≤ 64 b_q/b_r.

Thus B_z−B_{w−1}≥M_{j−7}+4, exactly the original sparse charge. Again all levels used satisfy the available j≤d−4 condition.

Start from any even row block with level p_0=d−4 when nonnegative. For any current even p-block with p≥14, its 64 even (p−7)-row subblocks are rank intervals. Order them physically. In each extreme subblock choose an even (p−14)-subblock. The middle 62 pay a total gap at least 62(M_{p−14}+4) between these choices, by the charge inequality and disjoint interiors of their charged rank intervals. This is ≥8 max(24,M_{p−14}). Repeat until one row is chosen per last block. With h=floor(p_0/14), bounds D_i=max(24,M_{p_0−14(h−i)}) for i≥1 and D_0=24 certify the separated ordered binary tree of height h. Its leaves lie in S. This proves d≤14h(S)+17 in the separated case.

## 8. Arbitrary sparse rows via inherited split profiles

The monograph's purely combinatorial synchronized split-profile lemma (05-offsets and used in 05-tangent's sparse converse) applies without change: any nonempty subset U of the original row words has a profile of length ℓ with |U|≤sum_{i=0}^ℓ binom(d,i). The selected profile induces a depth-ℓ both-even row/column subdrawing. Explicitly the increasing profile positions j_0,...,j_{ℓ−1} (append j_ℓ=d) choose new level i from old level j_i; place column bit ℓ−i in old position d−j_i for 1≤i≤ℓ, leaving other positions zero, as in the monograph restriction. The prefixes and parities are preserved. This is a combinatorial choice of rows, columns and labels; restricting an arbitrary array x_{s,t}, rather than a Cartesian x_s, plainly still supplies the required queries. In particular the inherited lower bound from the both-even routing lemma depends only on its actual incidences and remains valid.

Every exponent interval [c,c+4) alone admits a drawing of depth at most an absolute d_0, even in the row-varying model: after rescaling all its ratios are in a fixed compact ratio bucket, since a_t∈[1,2]. A depth-ℓ both-even incidence table would give, at R=2^ℓ, primal lower Ω(Rℓ) by the original routing lemma, while the established bounded-ratio upper is O(R[1+α(R)]). Since α(2^ℓ)=o(ℓ), this bounds ℓ by an absolute constant. Thus by the split-profile restriction, no such exponent interval can contain more than sum_{i≤d_0} binom(d,i) rows of the original drawing, including repetitions.

Greedily take the least remaining exponent and remove all rows in its interval [c,c+4), then repeat. The resulting selected rows have sorted gaps at least four, and at least 2^(d/2) members for sufficiently large d, because the removed occupancy is polynomial in d. Their synchronized profile has length at least d/16: otherwise sum_{i≤d/16} binom(d,i) ≤(16e)^(d/16)<2^(d/2). Inherit that depth and apply the separated case to get d=O(1+h(S)). The original sparse Cartesian construction gives h(S)≤d_free. This proves the second theorem. Tied exponents and arbitrary choices from horizontal-axis menus were allowed before the separated extraction; no false distinctness requirement is introduced in this case.

## 9. Exact independent finite controls

The native check.py constructs eight actual both-even drawings for depths one through four using the monograph's separated-exponent construction, but with a distinct independent tiny rational perturbation x_{s,t} of every cell center. It uses genuine two-sided nonzero affine exponents κ=±1/(4 max B_t) with a constant offset when needed so that all horizontal axes lie in [1,2]. The membership signs are independently established by exact Fraction bounds uniformly for **every** a_t in [1,2], so in particular for those exact real shape laws; no rounded-axis substitute is used. It also verifies the globally fixed finest-label center order, all private-coordinate brackets, actual interior center inclusion, and packing inequality. Another 300 independent interval banks with unequal radii check the abstract private-interval bracket lemma. All computations use standard library exact arithmetic except the shape values, whose entire real allowed interval is covered by the exact signs. The finite depths do not purport to test all large-depth charge recursions; those are proved above.

Dependencies: original 05-tangent lower constructions, 05-offsets synchronized split-profile restriction and routing lemma, and the monograph fixed-ratio strong upper used only in §8. The new private-center method and all changes necessary for the altered geometry are proved here. Scope remains the common-bottom-tangent transposed model.
