# The exact sixteen-site threshold-three extremum on four concurrent rays is 10

Let H_ray4(N,r) be the maximum minimum strong hitting-set size for arbitrary ordinary closed Euclidean balls containing at least r labels, with N distinct selectable points lying on at most four rays from a common origin O (directions unrestricted; O may itself be a site). The following is an exact independent subfamily of the unrestricted C5 problem:
\[
\boxed{H_{\mathrm{ray4}}(16,3)=10.}
\]
In particular, no such sixteen-site stock is a witness for the unresolved unrestricted H(16,3)=12. The unrestricted H(16,3) remains either 11 or 12.

## 1. A general safe coloring of concurrent-ray stocks

More generally, let k>=1 be the number of nonempty rays, r>=2, and
\[
q=\left\lfloor\frac{k-1}{r-1}\right\rfloor+2.
\]
There is a coloring with q colors in which **no ball trace of size at least r is monochromatic**. Consequently some safe omission has size at least ceil(N/q), i.e.
\[
 H_{\mathrm{ray} k}(N,r) \le N-\lceil N/q\rceil .
\]
Two opposite rays on the same line may still be counted as distinct; coincident rays can be merged. A common-origin site is counted only once.

Translate O to zero. On a ray with unit direction u_i, order distinct positive distances 0<t_{i1}<...<t_{im_i}. A monic ball power has along that ray the form
\[
f_i(t)=t^2-2 a_i t+b,\quad a_i=c\cdot u_i,\quad b=\|c\|^2-R^2 .
\]
The constant b is the same across all rays. A finite closed trace can be made strictly included/excluded by arbitrarily small outward radius enlargement preserving all outside sites, so it suffices to reason with strict powers.

Suppose a color class has no equal-colored adjacent labels along any ray. A monochromatic ball trace can contain at most one positive label from each ray, because a ball's intersection with a ray is a contiguous interval, and if it contains two then either they are adjacent (different colors) or some intermediate label of a different color is also included.

If b<=0, the ball contains the origin, and any nonempty monochromatic trace on a ray must be its first label: the interval from zero to any included label is also included. Thus the monochromatic trace outside the origin is a subset of the first-label colors.

If b>0, a ray with exactly its jth label included requires that
\[
 \frac{t_{ij}}2+\frac{b}{2t_{ij}}
 <
 \frac{t_{i\ell}}2+\frac{b}{2t_{i\ell}}
\quad(\ell\ne j),
\]
because a_i must lie strictly between these thresholds. Comparing adjacent distances, the necessary interval is
\[
I_{ij}=(t_{i,j-1}t_{ij},\ t_{ij} t_{i,j+1}),
\]
where t_{i0}=0 and t_{i,m_i+1}=+infty. These intervals partition the positive b-axis on each ray, except their common endpoints. Indeed the threshold difference for t'<t or t'>t is (t'−t)(1−b/(tt'))/2, establishing the endpoint conditions directly.

Construct the colors by sweeping these product breakpoints. Initially assign each first label a color, with at most r−1 first labels per color; this is possible because q(r−1)>k. Away from breakpoints, one interval from each ray is active, and maintain at most r−1 active intervals of each color. At a breakpoint of ray i, remove its old active interval and assign a fresh color to its next label, disallowing the previous color (adjacency condition). Among the other at most k−1 active intervals, the number of full colors is at most floor((k−1)/(r−1))=q−2. Together with the old color, at most q−1 colors are forbidden, so a legal choice always exists. Simultaneous breakpoints can be processed in any order; at the exact endpoint the transitioning ray cannot give a single strictly included label, since the adjacent thresholds tie. The capacity condition thus holds for every strictly admissible b.

If the origin itself is a site, give it a color having at most r−2 first labels; such a color exists from the strict global slack q(r−1)>k (the origin is irrelevant when b>0). The first-label cap now also covers origin-containing b<=0 traces. Hence every color class is safe for all ball traces of size >=r. No assumption about the mutual direction angles or independence of the a_i was needed for this upper bound.

For k<=4 and r=3, three colors suffice (two can suffice for one or two rays). Thus at sixteen sites some color has at least six labels, proving tau_3<=10.

## 2. Exact physical attainment by a tetrahedral-ray stock

The four directions are the unnormalized tetrahedral vectors
\[
v_0=(1,1,1),\ v_1=(1,-1,-1),\ v_2=(-1,1,-1),\ v_3=(-1,-1,1).
\]
They have squared length 3, sum zero and sum_i v_i v_i^T=4 I_3. Use exactly four sites t v_i on each ray, with scalar integer arrays
\[
\begin{array}{c|rrrr}
0&8618&17626&30897&177969\\
1&1335&2548&27201&1888690\\
2&1171&8655&41373&2958124\\
3&8243&13307&169273&1693673
\end{array}
\]
Label rays in the order shown, then increasing t within each ray, starting at zero. All actual integer points are distinct. The origin is not a site. This stock is not affine general position and no GP assumption is used in the ray theorem or its exact arithmetic.

### Exact criterion for every true triple

If a requested triple uses a ray, its selected sites must form a nonempty consecutive block j..l within that ray. Write t_0=0 and t_{m+1}=+infty. For b'=b/3>0 the necessary and sufficient real interval for exactly that ray-block is
\[
t_{j-1}t_l < b' < t_j t_{l+1}.
\]
Indeed the monic ray power at scalar t is 3 t²−6 a_i t+3 b' if a_i=(c dot v_i)/3. The selected thresholds t/2+b'/(2t) must all be lower than the unselected thresholds. The maximum among the selected block is attained at one of its two endpoints (the function is convex for b'>0). Comparison against every earlier unselected endpoint is equivalent to b'>t_{j-1}t_l; the corresponding later inequality is b'<t_j t_{l+1}. This also follows immediately by comparing each product tt' as above. With no lower or upper neighbor, the condition respectively becomes b'>0 or no upper bound.

A triple occupies at most three rays. If all its nonempty ray-block intervals have a common b'>0, choose rational b' there, choose a_i rational strictly between the maximum selected threshold and minimum unselected threshold on each occupied ray (or above the maximum if fully occupied), and put equal negative a_i on the unoccupied ray(s) so sum_i a_i=0. The occupied a_i values are positive, and negative empty-ray values avoid every positive threshold. Because of the tetrahedral direction identities, the actual rational center
\[
c=\tfrac34 \sum_i a_i v_i
\]
satisfies c dot v_i=3a_i for all i. The physical squared radius R²=||c||²−3 b' is strictly positive because the monic score is negative at some included point. Thus this constructs an ordinary Euclidean ball for exactly the requested triple. No independent-center-coordinate fiction is used.

Conversely if a triple is attained with b'>0, its ray-blocks must be contiguous and the above intervals must intersect. If it is attained with b'<=0, all occupied ray-blocks are prefixes. These also have a simultaneous positive b' interval (take sufficiently small positive b'), because the origin is not among the sites. Consequently the same criterion covers every true triple, even those attainable only in a different ball-center regime.

## 3. Two independent exact catalogues and exhaustive omission test

The standalone replay enumerates all C(16,3)=560 triples using the exact interval criterion. It excludes 152 triples whose ray-block is nonconsecutive and 288 whose product intervals have empty intersection. The remaining 120 are directly realized by actual rational sphere centers and positive squared radii using the above formula, with all 1,920 Euclidean squared-distance-minus-radius signs verified strictly.

An independent catalogue sorts all ray thresholds exactly in each cell of the positive b' axis cut by the distinct within-ray pair products. The 25 open cells and 500 allocations of three labels across the four rays enumerate exactly the same 120 traces, because on each ray a compatible hit-set is a prefix of its threshold order. Strict possibilities at endpoints survive a sufficiently small perturbation of b', so between-product cells suffice.

Finally check every C(16,6)=8,008 and C(16,7)=11,440 subsets against those true triples. Exactly 147 six-sets are safe and zero seven-sets are safe; even the least covered seven-set has a true triple. The mask lists, covering histograms and all literal rational witnesses are included in the companion files. Thus the maximum safe omission is exactly six. An omitted subset contains a ball trace of size at least three iff it contains an exact triple: a ball realizing any larger finite trace can be made strict, then vary its center slightly while preserving separation so all site distances are different, and shrink its radius to include just three closest trace labels. This gives an exact triple contained in the original trace. Hence the minimum three-threshold strong net for the displayed stock is 16−6=10. Combined with Section 1 this proves the exact subfamily extremum.

## 4. Additional abstract ordering control

The separate dp-replay independently enumerates every product-breakpoint order (up to permutation of identical initially empty ray event histories), treating all total orders as a safe superfamily even if some are not realized by products. A state records the subset of currently selected ray intervals (capacity two); at a breakpoint a selected previous label forces its successor unselected, while an unselected previous label permits selecting the successor provided capacity remains. The best selected count is propagated. If the origin is included, the initial score allows selecting it only when at most one first label is selected.

For sixteen labels with or without origin, across k=1,2,3,4, there are 1,241,935 canonical order words. The minima of the exact maximum under these sufficient selection constraints are respectively 8,8,7,6 without origin and 9,9,7,6 with origin. This independently checks the six-omission guarantee over all order patterns; Section 1 also supplies a short constructive analytic proof for arbitrary N,k,r. The actual lower stock is independently geometric, not a product-order realizability assumption.
