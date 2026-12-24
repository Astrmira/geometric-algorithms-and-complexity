# 1265　任意固定 $d\ge3$ 维凸集弱网的统一上界，独立可读的证明

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [中文主定理](1263_unrestricted_weak_epsilon_nets_of_size_r_to_d_minus_one_times_a_subpower.md#main) · [Full proof](#english)

<a id="main"></a>

下文给出 $f_d(R)\le R^{d-1}\exp(C_d\sqrt{\log(2R)})$ 的完整论证。第 2、3 节沿用并重述 [1256](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#english) 的平面引理。第 4、5 节把 [原标记和列多边形](1257_carrying_arbitrary_marked_tuples_through_deletion_with_a_bounded_column_polygon.md#main) 与 [整表分档](1258_simultaneous_concentration_of_the_whole_transversal_table_in_every_fixed_dimension.md#main) 合并。第 6 节按 [四点交比](1264_an_anchor_minor_proof_of_the_vector_subsequence_lemma_by_four_point_ratios.md#proof) 直接证明 [正比例点组](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#main) 所需的向量定理。第 7、8 节分别是 [直线读比值](1260_reading_each_adjacent_ratio_by_a_fixed_line_with_two_proportional_blocks.md#main) 与 [余坐标抵消](1261_alternating_sides_and_monotone_gap_slopes_give_two_sided_cancellation.md#main)、[指定凸组合](1262_a_prescribed_positive_combination_of_d_minus_one_labels_in_a_common_small_hull.md#main)。第 9、10 节给出全部预选与递归。手册原问要求紧阶，这里推进的是上界。

<a id="english"></a>

# Weak epsilon-nets for convex sets in every fixed dimension at least three

## 1. The bound and the construction

**Theorem.** Fix $d\ge3$. For every nonempty finite list of points in $\mathbb R^d$ and every real $R\ge2$, there is a set of at most
$$
                       R^{d-1}\exp(C_d\sqrt{\log(2R)})                \tag{1}
$$
points meeting every convex set containing at least a $1/R$ fraction of the list. The hitting points may be anywhere in space.

This concerns [Mustafa and Varadarajan, Problem 2 of Section 47.6](https://arxiv.org/pdf/1702.03676#page=21). Compare [Rubin's upper bounds](https://arxiv.org/abs/2104.12654) and [the lower bounds of Bhore, Browne and Zheng](https://arxiv.org/abs/2610.40982). Even in dimension three there is a gap between (1) and the lower bound of order $R^{3/2}$. The theorem does not settle the tight bound.

Write
$$
        t=d-1,\qquad n=|P|,\qquad k=\lceil n/R\rceil,\qquad
        E=\exp\sqrt{\log(2R)} .
$$
We use natural logarithms except in dyadic bins. Constants, including exponents implicit in $E^{O(1)}$, may depend on $d$. Work for sufficiently large $R$.

We will prescribe a point on each of many $(t-1)$-simplices with vertices in a heavy list. In the right coordinates, a single small auxiliary hull contains a large fraction of these prescribed points. We select the coordinates in advance from the input. The proof needs two facts about thin configurations.

* In a fixed two-dimensional section we can control the scales occupied by the intersections of **all** transverse simplices together. The same small list of scales works for the entire table after discarding a small fraction.
* We can order positive fractions of a heavy list so that one fixed line per vertex position reads a ratio of its projected coordinates. Concentrating this ratio at each position suffices for a positive combination formula. Two other linear coordinates are cancelled exactly, using signs alone.

We use [VC sampling, strong nets and the classical existence of weak nets at fixed density](https://arxiv.org/pdf/1702.03676), finite Ramsey, Carathéodory and [Matoušek's simplicial partition theorem in Rubin's Theorem 2.8](https://arxiv.org/pdf/2104.12654#page=11). On $N$ labels a strong net at threshold $m$ meets every range containing at least $m$ labels, using labels of the list itself. Empty or shorter lists can be skipped. A fixed Boolean rule on $M$ polynomial signs of bounded degree in fixed dimension has VC dimension $O(M\log(2M))$. Lifting to monomials gives at most $(l+1)^{O(M)}$ traces on $l$ labels, including zero signs. Hence for $M=E^{O(1)}$ we can use uniform additive approximations to any accuracy $E^{-O(1)}$ with $E^{O(1)}$ samples and strong nets of size $(N/m)E^{O(1)}$ when $N/m\le R^{O(1)}$. For fixed complexity the strong net cost is $O((N/m)\log(2N/m))$. All counts allow multiplicity.

## 2. Two counts on a line

We first prove the planar estimate needed in slices. We include its details because a general weak net in a plane would cost too much.

In Sections 2 and 3 all exponents are absolute. For a counting measure $\mu$ of mass at most $M\le R^{10}$ and a support point $z$, call scale $j$ active if
$$
 \mu[z-2^j/64,z+2^j/64]<(1-E^{-1})\mu[z-64\cdot2^j,z+64\cdot2^j].
$$
There are $O(E\log(2M))$ such scales, by grouping $j$ modulo twelve and using multiplicative growth from mass at least one. With constants $1/128,128$ use fourteen classes instead.

**Interval bound.** Consider disjoint closed intervals, allowing points. Left and right endpoints are supported by two respective counting measures as above. For every subfamily with at least two intervals let $F$ be its full span and $j=\lceil\log_2 F\rceil$. Suppose no interval has both endpoints active at $j$, and intervals of length at least $F/4$ have both endpoints inactive there. Then there are at most $E^{O(1)}$ intervals.

Indeed let $[a,b]$ be the span at a node and record the two masses in $[a-128F,b+128F]$. Remove intervals of length at least $F/8192$, at most 8192 of them. Split the rest by the left endpoint into 8192 equal bins of the parent span. Each nonempty child has span $F'\le F/4096$. For any remaining interval one of its endpoints has an inactive endpoint of the same kind at distance at least $F/5$, measured in the parent before removal. If a long interval of length at least $F/4$ exists, compare right endpoints when the short interval lies to its left and left endpoints otherwise. In the absence of a long interval use an inactive endpoint of the opposite extreme interval, choosing the left extreme for a short interval starting in the right half and the right extreme otherwise.

The child span expanded on either side by $128F'$ lies in the parent expansion. It lies inside the outer interval of that distant inactive endpoint and outside its inner interval: the child expansion stays within $129F'$ of the chosen short endpoint, the inner radius is at most $F/32$ and the outer radius is at least $64F$. Thus one recorded mass falls by a factor at least $E$ and the other does not increase. The product starts at most $M^2$ and stays at least one. With bounded branching, bounded removals per node and depth at most $2\log M/\log E$, the claimed bound follows.

For a list of $2\le M\le R^{10}$ lines $g_i(x)=a_i x+b_i$, consider a label $(x,y)$ with $x>0$, $h_i=y-g_i(x)\ge0$. Let $[u]=\lfloor\log_2 u\rfloor$ for $u>0$. Write $A_i,B_i$ for the active scales of the slopes at $a_i$ and intercepts at $b_i$, using $1/128,128$. Define
$$
 X_i=B_i-A_i+\{-1,0,1\},\quad
 H_i=B_i+\{-5,\ldots,5\},\quad D_i=A_i+\{-5,\ldots,5\}.
$$
Here set sums and differences use all pairs. Each list has size at most $E^4$ for large $R$.

Use the intervals $[a_i,(y-b_i)/x]$ with the original endpoint constants. Right activity at $j$ implies $j+[x]\in B_i$ by rescaling. Left activity implies $j\in A_i$. Therefore $[x]\notin X_i$ rules out simultaneous activity. We get two conclusions.

1. Among these indices with $[x]\notin X_i$, pairwise separation $|a_i-a_j|>5\max(h_i,h_j)/x$ permits only $E^{O(1)}$ indices. The intervals are disjoint and every interval in a subfamily of size at least two is shorter than one fourth of its span.
2. Restrict further to $h_i>0$, $[h_i]\notin H_i$, $[h_i/x]\notin D_i$. In any disjoint subfamily a member of length at least $F/4$ has $[h_i/x]$ within three of $\lceil\log_2 F\rceil$ and $[h_i]$ within four of $\lceil\log_2 F\rceil+[x]$. Both endpoints are inactive at the required scale. Thus the maximum disjoint family has size $E^{O(1)}$. Greedily stabbing at the smallest remaining right endpoint gives $E^{O(1)}$ numbers $a$ meeting all the intervals. With $b=y-ax$, membership gives $a\ge a_i$ and $b\ge b_i$.

## 3. A planar list seen from every origin

**Planar lemma.** Fix a nonconstant affine coordinate $x$ on a planar list of $N$ labels, and an integer $K$ with $1\le K\le N$, $N/K\le R^2$. There is a net of size $(N/K)E^{O(1)}$ such that, for every missed convex set and every real $c$, after fewer than $2K$ exceptions the labels in it occupy $O(E^{30})$ signed dyadic bins of $x-c$. Here zero has its own bin. Both the set and the origin can be chosen after the net.

We first handle the fixed positive half-axis, with threshold $K_0$ and $N/K_0\le R^3$. We claim a net of size $(N/K_0)E^{O(1)}$ hits any convex set containing $K_0$ labels with at most $K_0/E^{20}$ in each bin of $x>0$. If such labels exist, $K_0\ge E^{20}$. Work with their hull. Labels outside $x>0$ may be omitted.

**A finite list of lines.** Take a strong net for segments at threshold $K_0/100$. The dispersion assumption ensures distinct extreme abscissae. For a missed hull use the line joining a leftmost and a rightmost designated point. Reflect $y$ if needed so at least $K_0/3$ designated labels are strictly above the line. Each has the vertical segment down to the line in the hull. To discretize the line, work in the parameter plane $(a,b)$, where each input gives the line $ax+b=y$. Take a strong net at threshold $K_0/100$ for input lines meeting the interior of an open triangle, a bounded sign test on its vertices. Clip the arrangement of the selected lines to a box containing all possible joining parameters in its interior and triangulate. Its vertices give $O((N/K_0)^2\log^2(2N/K_0))$ candidate lines, fewer than $R^{10}$. Treat both reflections and duplicate a line if necessary.

In a closed triangle containing the joining parameter, fewer than $K_0/100$ input lines meet the open interior. For an unaffected strictly above label all three vertex functions lie at or below it. At least one lies at or above the original line there by convexity in parameter space. Pigeonhole a common vertex. Equalities at that vertex lose fewer than $K_0/100$ labels by the segment net. Hence some $g_i$ gives downward vertical segments in the hull of positive heights $h_i$ at at least $K_0/20$ designated labels.

**Registering labels on lines.** Use Section 2 for the candidates and also in coordinates $(1/x,y/x)$, where slopes and intercepts swap and heights become $h_i/x$. At each input label consider only candidates with nonnegative height. Activity is computed on the entire candidate list. The projectivity preserves segments on this half-plane. For the fixed $i$ found above, exclude its horizontal lists $X_i$ in both coordinate systems. An inverse bin meets at most two original bins. Thus we lose at most $3E^4 K_0/E^{20}$ of the designated labels.

If at least $K_0/100$ of the remaining labels avoid the original $H_i,D_i$ as well, use conclusion 2 of Section 2 at each label for all eligible lines there. In balanced binary search trees on all distinct slopes and all distinct intercepts register at each label the lines given by every pair of keys on the search paths of its selected $a,b$. There are $E^{O(1)}$ records per label. For two ordered search values, one a key, the first split or termination gives a common key between them. Thus for our fixed $i$ a registered line exists between $g_i$ and the label at its abscissa, with keys on the fixed paths of $a_i,b_i$. Some line works for $\Omega(K_0/\log^2(2M))$ labels. Registering the corresponding points and taking a strong segment net at this threshold hits the hull, within the claimed cost.

**Unknown height.** In the other case some bin of $h_i$ or $h_i/x$ has at least $c K_0/E^4$ remaining labels for an absolute $c>0$. Use inverse coordinates in the latter case, and denote the current coordinates again by $x,y$. At each label scan the lines with nonnegative height avoiding their current horizontal list in order of increasing $h_i/x$. Keep a slope when its distance from every kept slope exceeds $5h_i/x$. By conclusion 1 only $E^{O(1)}$ slopes are kept. Register the search paths of these slopes. Each eligible incidence has a registered key $s$ on the path of $a_i$ satisfying
$$
                         |(y-sx)-b_i|\le 6h_i .
$$
If the bin is $[H,2H)$, choose a common key and split $[b_i-12H,b_i+12H]$ into 24 subintervals of length $H$. For large $R$ at least $K_0/E^7$ labels registered at the same key have $z=y-sx$ spanning at most $H$, each with a downward segment of length $H$ inside the hull.

On the $N'$ labels of a key we can handle any such $D'\ge1$ labels at cost $O((N'/D')\log^2(2N'/D'))$, with no knowledge of $H$. For $D'\le3$ take all labels. Otherwise split in $z$ rank into halves to leaf size at most $\lfloor D'/2\rfloor$, with depth $h=O(\log(2N'/D'))$. At each split take points at the maximum $z$ of the left child using every $\lceil D'/(2h)\rceil$-th abscissa of the right child in sorted order. On the path to the first designated label, right siblings account for at least $D'/2$ other designated labels. At some split the selected threshold is reached. The relevant segments reach the split level there, and the full intervening horizontal interval is in the hull. This proves the cost and the hit. Use $D'=\lceil K_0/E^7\rceil$, deduplicate within each key and sum over the $NE^{O(1)}$ records. All inverse-coordinate candidates have positive abscissa or can be discarded, and are mapped back. This proves the fixed positive claim.

**Moving origin.** If $K<E^{30}$ take all labels. Otherwise split by $x$ rank to depth $h=\lceil\log_2(8N/K)\rceil$, halving at each step. At every node with minimum $s$, apply the positive claim to $x-s>0$ at threshold $K_0=\lceil K/(2(h+1))\rceil$. Costs per level sum to $(N/K)E^{O(1)}$, and each local ratio is at most $R^3$. For any origin $c$ the suffix $x>c$ decomposes into at most $h+1$ complete nodes and at most one partial leaf of size at most $K/4$. If one could choose $K$ labels in the missed set on this side with at most $\lfloor K/E^{30}\rfloor$ per original bin, a complete node would contain at least $3K/(4(h+1))$ of them. There $s>c$. Discarding $x=s$ loses at most one bin's quota, leaving at least $K_0$ labels. Each bin of $x-s$ meets at most two original bins and so contributes at most $K_0/E^{20}$, a contradiction. Consequently the sum of bin counts clipped at $\lfloor K/E^{30}\rfloor$ is less than $K$. All smaller bins together contain fewer than $K$ labels, and there are at most $2E^{30}$ larger bins. Reflect for the other side and include zero. This proves the planar lemma. $\square$

## 4. Transverse simplices and arbitrary marks

Prescribe an affine two-plane $H$ in $\mathbb R^d$, the zero fiber of a surjective affine map to $\mathbb R^{t-1}$. A tuple of $t$ labels is transverse if their images are affinely independent and contain zero in the interior of their simplex. Its original simplex meets $H$ in a unique point $z$, given by the positive barycentric coefficients of zero in the projected simplex. Give each position a nonempty finite list, allowing the same list at several positions. Densities refer to the full product.

**Deletion lemma.** Mark an arbitrary fraction at least $\delta$ of the product, requiring marked tuples to be transverse with $z$ in a convex $D\subset H$. There is a choice of last position, with sublist $B$ there, and a semialgebraic region $U$ in the joint space of the other positions, with these properties.

* At least $c_d\delta^{C_d}$ of the full product consists of originally marked tuples in $U\times B$.
* For each $b\in B$ there is a polygon $D_b\subseteq D$ with at most $C_d$ vertices, possibly degenerate. Every real $a\in U$ gives a transverse tuple $(a,b)$ with $z(a,b)\in D_b$.

The number and degrees of signs describing $U$ depend only on $d$. No complexity bound applies to the original marking.

**A full square.** First suppose every tuple of a product is transverse. Every representation of a point in $H$ as a convex combination of list labels uses every position. Indeed augment the projected columns by a leading one. For right side $(1,0)$ the determinant and all Cramer numerators have one nonzero sign. Changing one position preserves its numerator, so the sign is common to the product. By multilinearity this also holds after replacing each column by any average in its own list. Group a proposed representation by positions, using an arbitrary average for a missing position. The grouped coefficients must all be positive. Moreover the intersection of $H$ with the hull of the lists equals the hull of their crossings. The coefficient polytope of all nonnegative combinations with projected sum zero and total weight one has vertices supported on at most $t$ labels, by the $t$ equations. Each such vertex therefore uses one label per position. This works on every nonempty subproduct.

Vary two positions with $m$ labels each, keeping one label in every other position. An entry can be deleted at one of the two positions if its crossing belongs to the hull of the crossings left after removing its label from that position. A nondeletable entry has a unique representation on the whole list. In fact for the original coefficients $\lambda$ and a different representation $\mu$, take $a=\min_{\lambda_i>0}\mu_i/\lambda_i<1$. Then $(\mu-a\lambda)/(1-a)$ drops a used label, necessarily from a varying position. The subproduct assertion gives deletion. Conversely deletion gives another representation.

At most $O_d(m)$ entries are nondeletable. Perturb first to distinct labels in general position. All transversality and nondeletability assertions persist, by strict signs and positive distances to finite hulls. For large enough $m$ the hull is full-dimensional and simplicial. Each unique representation uses the vertices of a face: the minimal face containing the crossing has it in relative interior, so any other vertex could be given positive weight. Every such face contains the $t-2=d-3$ fixed labels. If any occur, these fixed labels span a common face, allowing the empty face. In the polar about an interior origin the facets containing that fixed face correspond to vertices of a three-dimensional face of the polar, with at most $2m+t-2$ facets. Indeed the $d-3$ fixed vertices impose $d-3$ independent facet equations there, and all remaining inequalities come from list vertices. In dimension three Euler's formula bounds the number of vertices linearly in the number of facets. Each primal facet carries at most a dimensional constant of the entries. This proves the count. Fix $m=m(d)$ making at least half of each full square deletable.

**Keeping the marks.** Maintain a bounded-complexity real test $F$ on all positions implying transversality, and a relation $G$ on the remaining discrete positions $J$. Count density $\eta$ satisfying both tests and the original mark. For each discrete tuple in $G$ keep a bounded list $V$ of points of $D$ whose hull contains the crossing for all real values of the other positions satisfying $F$. Initially $J$ consists of all positions, $G$ is the marked relation, $F$ requires transversality and $V$ is the crossing itself.

While at least two positions remain in $J$, sample $m$ independent labels with replacement in each of two such positions and one each elsewhere. With probability at least $\eta^{m^2}$ every entry of the square satisfies both tests and the original mark. Duplicating one variable $m$ times raises the conditional probability to its $m$th power, so two applications of Jensen suffice. By exchangeability, with probability at least $\eta^{m^2}/4$ the full event holds and the last pair is deletable at a particular one of the two positions $i$. Fix the first $m-1$ references in each varying position preserving this lower bound.

At a new tuple use its two variables as the last pair, and remove the last occurrence at position $i$. Remove $i$ from $J$. The new discrete test requires old $G$ for every survivor. The new real test requires transversality, old $F$ on each survivor and membership of the current crossing in the hull of survivor crossings. The new list $V$ is the union of the corresponding old lists. It has grown by a factor at most $m^2$ and depends only on the remaining discrete variables. This proves the invariant and retains at least $\eta^{m^2}/4$ originally marked density. No new real values need satisfy the original marking. The real test has bounded complexity by Cramer's rule and planar Carathéodory. There are only $t-1$ rounds.

**Extracting a region.** With a single discrete position left, lift all other variables jointly to monomials. Each valid column gives a constant number of affine sign tests. With $N$ original columns we have at most $C_d N$ hyperplanes counted with multiplicity, ignoring constant tests. In a box containing all lifted rows partition into $\eta^{-O_d(1)}$ relatively open simplices, each strictly crossed by at most $\eta N/2$ test hyperplanes. To see this take a strong net of the hyperplanes at that threshold for the ranges strictly separating some two vertices of a simplex. The test has constant complexity. Triangulate all faces of the clipped arrangement of the sample, for example by barycentric subdivision. In fixed dimension its size is polynomial in the sample size and no sampled plane strictly crosses a piece.

In each piece discard columns with a crossing test plane. The loss over all rows is at most $\eta/2$ of the full product. Every undiscarded test has constant sign on the relatively open piece, including possibly zero. Take a piece retaining the most originally marked entries. Its inverse image gives $U$ and the fully accepting undiscarded columns give $B$, with $D_b=\operatorname{conv}V_b$. A single relatively open simplex needs only a fixed number of signs even when the arrangement is large. The remaining marked density is at least $c_d\delta^{C_d}$. This proves the deletion lemma. $\square$

## 5. One list of scales for the entire section

**Section lemma.** Suppose $n>R^t$. Prescribe a two-plane $H$ and a nonconstant affine coordinate $x$ on it. At cost $R^t E^{O(1)}$ we can ensure the following. For any missed convex $K$, any $k$ labels $S$ in it and any $c\in\mathbb R$, the transverse tuples of $S^t$, with at most $k^t/E$ exceptions, have $x(z)-c$ in a common list of $E^{O(1)}$ signed dyadic bins, with zero separate.

Use the deletion lemma constants at $\delta=E^{-1}$, putting $\eta=c_d\delta^{C_d}$. Choose $\epsilon=E^{-A}$ with $A$ so large that $\epsilon=o(\eta)$. All thresholds below grow since $k>R^{t-1}$.

**Selecting rows.** Consider rows $a$ of $t-1$ positions in a region $U$ as above. Use at most $k$ columns with a bounded number of additional real parameters per column and a fixed bounded-complexity semialgebraic test. If at least $\epsilon k^{t-1}$ actual rows in $U$ each pass at least $4\epsilon k$ columns, a preselection of $R^{t-1}E^{O(1)}$ rows from $P^{t-1}$ supplies a row in $U$ passing at least $\epsilon k$ columns.

Indeed pad with failing columns to length $k$. Treat columns with parameters as points of a fixed-dimensional space. By VC sampling a prescribed sample length $E^{O(1)}$ suffices to approximate the passing fractions uniformly over rows to error $\epsilon$. Preselect a strong net at threshold $\epsilon k^{t-1}$ for the rows in $U$ with sample fraction at least $2\epsilon$, allowing the sample, parameters and region to vary. This fixed Boolean test uses $E^{O(1)}$ polynomial signs in fixed row dimension. The net contains a row with the asserted true fraction.

For each last position and the two tests below, at every selected row take the planar list of all transverse crossings as the column ranges over the entire input. Use Section 3 at threshold $\lfloor\epsilon k/10\rfloor$ with external parameter $R$, and a strong net for possibly degenerate triangles at threshold $\epsilon k/E^{40}$. The first ratio is at most $R^2$ for large $R$. Each row costs $RE^{O(1)}$.

**Counting small bins.** Fix $K,S,c$. Call a bin large if it has at least $\epsilon^2k^t/E^{50}$ transverse tuples in $S^t$. There are at most $E^{50}/\epsilon^2$ large bins. If smaller bins together have more than $k^t/E$ tuples, mark them. Use Section 4 with $D=H\cap K$ to retain at least $\eta k^t$ original marks in $U\times B$. List the vertex abscissae $v_{bi}$ of each column polygon, padding by repetition to a fixed $M_d$. Write $w=x(z(a,b))$.

If at least half the retained marks have $w\ne c$ and $|w-v_{bi}|\ge |w-c|/4$ for every vertex, use this test. Counting gives the row selection hypothesis, since otherwise fewer than $5\epsilon k^t$ pairs in $U\times B$ pass. For the selected row each of its at least $\epsilon k$ passing crossings lies on a segment in its column polygon extending at least $|w-c|/4$ both ways in $x$. Split a vertex combination below and above it to get this segment. Section 3 puts all but fewer than $\epsilon k/5$ passing crossings in $O(E^{30})$ bins. Subdivide each by a factor $1+1/16$. A group of $\Omega(\epsilon k/E^{30})$ crossings has segments all spanning its full coordinate interval. On each boundary take the two extreme segment intersections. Their hull is in $D$ and covers the group, also for a singleton coordinate interval. A triangle inside it reaches the triangle threshold, a contradiction.

Otherwise omit the zero bin, losing at most one small bin of marks. For the remaining marks outside the first case assign an index $i$ with
$$
                          |w-v_{bi}|\le |w-c|/4.                     \tag{2}
$$
One common index occurs at least $\eta k^t/(3M_d)$ times. Keep only columns with at least $\epsilon k^{t-1}$ such marks, losing at most $\epsilon k^t$ marks. Each signed bin of $v_{bi}-c$ in these columns contains at most $3\epsilon k/E^{50}$ columns. Indeed (2) preserves signs and gives ratio in $[3/4,5/4]$ for the two distances. All witnesses to a vertex bin come from at most three corresponding small bins of $w-c$. Divide their total count by the number of required witnesses per column.

Use the row device on these columns with test (2) and $v_{bi}\ne c$. The same counting gives a preselected row with at least $\epsilon k$ passing columns. Its entries need not be marked. But each crossing bin uses at most three vertex bins and hence at most $9\epsilon k/E^{50}$ passing columns. This contradicts Section 3, which puts at least $4\epsilon k/5$ of them in $O(E^{30})$ bins. This proves the section lemma. $\square$

## 6. Ordered groups of positive mass

In this and subsequent sections $z$ denotes the last input coordinate, and $H$ a large numerical factor. Write $p=(x_1,\ldots,x_t,z)$.

**Ordered groups lemma.** Let $d\ge3$, $t=d-1$, $v(p)=(1,x_1,\ldots,x_t)^T$, $\widehat p=(v(p),z)^T$. Assume every $d$ distinct projected homogeneous columns are independent and every $d+1$ distinct full columns are independent. Fix $H\ge 10^6d^6$ and an integer $m\ge1$. Every sufficiently large $k$-list contains $m$ ordered disjoint groups of size at least $ck$ for a constant $c=c(d,H,m)>0$, with the following properties. Under an invertible transformation $u=Tv$ all coordinates are positive. Each $r_i=u_i/u_{i-1}$, $1\le i\le t$, lies in a positive bounded closed interval in each group, with the next lower endpoint exceeding $H$ times the previous upper endpoint. All determinants of the original $\widehat p$ from $d+1$ distinct groups in increasing order have one sign.

**Vector subsequence.** Here is a direct proof of the part of [Pór's Theorem 1.3](https://arxiv.org/pdf/1805.07197#page=2) needed here. For $D\ge2$, $m\ge1$ and $H>1$, every sufficiently long sequence of vectors in linear general position in $\mathbb R^D$ has an $m$-term subsequence on which an invertible linear change gives positive coordinates, with every adjacent ratio $u_j/u_{j-1}$ growing by a factor greater than $H$ at each step.

Color increasing $D$-tuples by determinant sign. For each increasing $(D+2)$-tuple and each $1\le j<D$, take its first $j-1$ and last $D-1-j$ columns as $L,U$, leaving $a,b,c,e$ in the middle. Put $[p,q]=\det(L,p,q,U)$. Color by all truth values of $[a,c][b,e]>H[a,b][c,e]$. By two applications of finite Ramsey take an arbitrarily long prescribed subsequence homogeneous for both colorings. Orient all increasing determinants positively.

For fixed $j$ freeze the indicated first and last columns, leaving at least $2\lceil H\rceil+10$ middle terms. In the two-dimensional quotient by the frozen span every increasing pair has positive determinant. The vectors lie in a common open half-plane. Taking the first along the positive horizontal axis puts all others at angles strictly between zero and $\pi$, so a small turn includes the first. Normalize to $(1,x)$ with $x$ increasing. The comparison is unchanged by positive column scaling. The ratio on the left after division by $[a,b][c,e]$ is
$$
     \left(1+\frac{x_c-x_b}{x_b-x_a}\right)
     \left(1+\frac{x_c-x_b}{x_e-x_c}\right).
$$
Choose a smallest adjacent gap. On at least one side there are $\lceil H\rceil+1$ or more further gaps. Use the smallest gap for one end pair and the farthest adjacent gap on this side for the other. The middle spans at least $\lceil H\rceil$ gaps. Thus the ratio exceeds $H$. Homogeneity gives every comparison on every tuple.

Take $D-1$ left anchors $l_1,\ldots,l_{D-1}$ and $D-1$ right anchors $h_1,\ldots,h_{D-1}$, both in sequence order, leaving at least $m$ terms between them. Set
$$
                 u_j(x)=\det(l_1,\ldots,l_j,x,h_{j+1},\ldots,h_{D-1}),
                           \qquad 0\le j<D.
$$
All coordinates are positive on middle terms. For $x<y$ there, use $a=l_j,b=x,c=y,e=h_j$ with the earlier left and later right anchors frozen. The inequality reads $u_j(y)u_{j-1}(x)>H u_j(x)u_{j-1}(y)$. The forms are independent: $u_{D-1}$ vanishes at all left anchors but not at a middle term, and $u_{j-1}$ vanishes at $l_1,\ldots,l_{j-1}$ but not at $l_j$. This proves the required assertion using only finite Ramsey and linear algebra.

**Positive mass.** Apply the vector assertion first to $v$, then to $\widehat p$ on the subsequence, retaining the first property. Both extractions require only a prescribed constant starting length.

Regions imposing coordinate positivity and intervals for adjacent ratios in both transformations have at most $C a^g$ traces on $a$ labels, for a positive integer $g$, since they are intersections of a bounded number of halfspaces. Fix a length $N$ sufficient to obtain $m(g+1)$ terms after the two extractions. There is a sample of $N$ distinct labels such that every such region containing at least $g+1$ sampled labels has positive constant mass. Indeed draw $N$ and then $h$ independent labels with replacement. If the first sample violates this with mass less than $1/(2h)$, fix a violating region. The second sample avoids it with conditional probability at least $1/2$. But randomly assigning $N$ of the combined positions to the first sample gives probability at most $C(N+h)^g (N/(N+h))^{g+1}$ for some trace of size at least $g+1$ to be confined to these positions. Choose a constant $h$ making this less than $1/8$, then take $k$ so large that a collision among the first $N$ positions has probability less than $1/4$.

After both extractions use consecutive blocks of $g+1$ terms. Take minima and maxima of each ratio on each block in both systems and include every original label in the resulting region. The groups have mass at least $1/(2h)$ and keep both separations. For any $d+1$ increasing columns in the transformed full space, removing an adjacent inversion of a permutation increases its product by a factor greater than $H$. Relative to the positive diagonal product all other products sum to at most
$$
          \sum_{\sigma\ne{\rm id}}H^{-\operatorname{inv}(\sigma)}
          \le (1-1/H)^{-(d+1)}-1<1
$$
by inserting the largest element successively. Undoing the full transformation changes all signs by a common factor. $\square$

## 7. A line reading one ratio of one vertex

Use the positive projected coordinates and separated ratio intervals of Section 6 on $t$ ordered nonempty groups $A_1,\ldots,A_t$. Divide all coordinates including $z$ by $u_0$, and work in the projected chart $u_0=1$. For each $i$ one can prescribe a line, with affine coordinate $q$, meeting every projected simplex of $a_j\in A_j$ transversally in its relative interior, with $r_i(a_i)/2<q<2r_i(a_i)$. Only the chart and interval bounds are needed to prescribe the line.

For $l<i$ take $s_l$ to be the geometric mean of the upper bound for $r_l$ on $A_l$ and the lower bound on $A_{l+1}$. For $l>i$ use $A_{l-1}$ and $A_l$ instead. The factors to either group are at least $\sqrt H$. Starting from $w_0=1$, put $w_l=s_l w_{l-1}$ except $w_i=q w_{i-1}$. This is an affine line because the whole suffix is proportional to $q$.

For the proof only, divide row $l$ by $w_l(q_0)$ at $q_0=r_i(a_i)$ and each projected column by its new maximum. Adjacent entries change by factors of at least $\sqrt H$ up to and down from the peak, except for the two equal maxima of column $i$. The normalized columns $c_j$ are within $H^{-1/2}$ in maximum norm of $e_{j-1}$ for $j<i$, $e_{i-1}+e_i$ for $j=i$, and $e_j$ for $j>i$. Solve for the coefficients and $h=q/q_0$ as follows.
$$
              \sum_{j=1}^t \lambda_j c_j
                    - h\sum_{l=i}^t e_l=\sum_{l=0}^{i-1}e_l .        \tag{3}
$$
The ideal system has solution all ones and inverse of maximum row sum at most three. On right side $b$ its solution is $\lambda_j=b_{j-1}$ for $j\le i$, $h=b_{i-1}-b_i$, then $\lambda_j=b_j+h$ for $j>i$. The perturbation has row sum at most $t/\sqrt H$, so the actual system is invertible and its solution differs by at most $(3t/\sqrt H)/(1-3t/\sqrt H)<1/2$. All coefficients are positive. Undoing positive scalings gives affine normalization in row zero. Invertibility proves transversality and uniqueness.

**From line to bins.** Suppose the chart and intervals are prescribed but each group of at least $ck$ labels can be chosen inside a missed convex set after the net, where $k=\lceil n/R\rceil$, $E=\exp\sqrt{\log(2R)}$ and $c,H$ depend only on $d$. Use only labels with $u_0>0$. This projective chart preserves segments between its domain and image halfspaces. Intersect the given convex set with the domain before applying the chart. Discard net points outside the image and invert the rest. Fix $C>2/c$. If $n\le(CR)^t$ take all labels. Otherwise pad the transformed list to $n$ arbitrarily and use $R'=CR$, $k'=\lceil n/R'\rceil$. Take a balanced union of $k'$ labels from the groups, each contributing at least $\lfloor k'/t\rfloor$. Apply the section lemma of Section 5 to the inverse images of the lines under the projection, using $q$ and origin zero. In this chart the last coordinate is free, so each inverse image plane has dimension two. Transversality in Section 4 follows from (3), since the line direction and the affine differences of the simplex vertices span the projected space. This costs $R^t E^{O_d(1)}$.

All but $o((k')^t)$ tuples of the product use a common list of $E^{O_d(1)}$ bins for $q$ on line $i$. Each label of group $i$ whose $r_i$ avoids these bins enlarged by two bins each way contributes every completion to the exceptions. Thus only $o(k')$ such labels exist. In each group take one refined bin of ratio at most $1+1/H$ for its own $r_i$, keeping at least $k/E^{O_d(1)}$ labels. The bins themselves need never be guessed in the net. $\square$

## 8. Prescribing the point and finding a common small hull

Order the groups of Section 6 as $B_0,A_1,B_1,\ldots,A_t,B_t$. Fix $b_j\in B_j$. Mark $a_i$ uniformly and independently in growing sublists of the $A_i$, each as in the last paragraph of Section 7. Thus on each sublist the one ratio $r_i$ varies by a factor of at most $1+1/H$.

**Two residual coordinates.** Take a nonzero projected linear form $Y$ vanishing at the marks and $Z=z-L(v)$ vanishing there. Their common kernel in homogeneous space is exactly the span of the marks. For all other labels $s=Z/Y$ is finite and distinct by the two general position assumptions.

The signs of $Y(b_j)$ alternate. Indeed increasing projected determinants in $u$ coordinates are positive by the product estimate of Section 6. Appending $b_j$ to the marks contributes sign $(-1)^{t-j}$ up to a fixed sign. For $j<l$, the full determinant appending $b_j,b_l$ has sign $(-1)^{2t-j-l}$ up to a fixed sign by the full order property. It equals
$$
                   C Y(b_j)Y(b_l)(s(b_l)-s(b_j))
$$
with a common nonzero $C$. Hence gap slopes are strictly monotone.

**A common auxiliary sample.** For each $i$ fix the other marks $A_-$ and the gaps. Order its sublist arbitrarily. Color each unordered pair $p<p'$ by the signs of the projected determinant $[A_-,p,p']$ and all full determinants $[A_-,p,p',b_j]$. Let $M$ be the triangle Ramsey number for this many colors. If the middle of a monochromatic triangle is the mark, the two ends have opposite $Y$ and their slopes are in the same component of the complement of the gap slopes. Indeed putting the middle first in each pair reverses all signs together on one end. The projected signs give opposite sides and dividing the full determinants by the projected ones gives the same comparisons with every gap slope.

In any set fewer than $M$ labels fail to serve as a middle, or these failures contain a monochromatic triangle. Independently sample $m\ge8tM$ auxiliary labels without replacement in each group, independently of the marks. Collisions with marks cost $o(1)$. In each group conditional on no collision, the unordered union and the other marks, the mark is uniform on $m+1$ labels. Failure has probability below $M/(m+1)$. By the union bound and averaging, fixed auxiliary samples suffice simultaneously for at least half the mark tuples.

For each $i$ and gap $b_j$ choose the auxiliary end $p$ with opposite $Y$. A positive combination killing $Y$ has $Z$ of sign
$$
                \operatorname{sgn}Y(b_j)\,
                \operatorname{sgn}(s(b_j)-s(p)).
$$
The second factor has the same sign for either end and changes at most once. The first alternates on $d\ge3$ terms. Both signs occur. A further positive combination kills $Y,Z$ simultaneously. These statements are invariant under positive rescaling of columns and a common projected change of basis.

**The prescribed point.** For each marked tuple put
$$
            \alpha_i(a)=\frac{\prod_{l<i} r_l(a_l)}{u_{i-1}(a_i)},
            \qquad F_T(a)=\frac{\sum_{i=1}^t\alpha_i(a) a_i}
                          {\sum_{i=1}^t\alpha_i(a)} .                \tag{4}
$$
Here $a_i$ are the original affine points and $u=Tv$ is computed on the original homogeneous columns. For sufficiently large sublists there is a set $W$ of $O_d(1)$ gaps and auxiliary labels such that at least half the mark tuples, disjoint from $W$, satisfy $F_T(a)\in\operatorname{conv} W$. Formula (4) needs only the marks and the prescribed matrix.

Fix the samples and a successful tuple as above. Let $W$ contain the fixed gap labels and all the samples. In projected coordinates multiply row $l$ by $D_l=(\prod_{j=1}^l r_j(a_j))^{-1}$ with $D_0=1$. Rescale entire columns including the last coordinate positively to make row $i-1$ equal one in group $A_i$ and row $j$ equal one on $b_j$. The column multiplier of mark $i$ is exactly $\alpha_i(a)$. Its projected column $x_i$ is within $1/H$ of $e_{i-1}+e_i$ in maximum norm, equal to one on both rows. Its auxiliary columns are within $2/H$ of that same ideal column. Their entry in row $i$ lies between $(1+1/H)^{-1}$ and $1+1/H$ and entries decrease outwards by factors of at least $H$. The projected gap columns are within $1/H$ of $e_j$.

Let $A$ be the first $t$ rows of the marked projected matrix. The ideal unit lower bidiagonal matrix has inverse and inverse transpose of maximum row sum at most $t$. Perturbations have maximum row and column sums at most $t/H$, so both actual inverse norms are at most $2t$. Normalize the last coefficient of $Y$ to $(-1)^t$, possible by invertibility. For $Y_*=(1,-1,\ldots,(-1)^t)$, residuals on the marks are at most $d/H$. Thus $\|Y-Y_*\|_\infty\le 2td/H$, $\|Y\|_\infty\le 2$. On each gap $|Y|\ge1/2$. Auxiliary columns differ in projection from the corresponding mark by at most $3/H$, so $|Y|\le6d/H$ there.

After these rescalings use the transported form $Z$ as well. Multiplying $Y$ by a nonzero common factor to normalize it does not change the combinations killing it. A convex combination killing $Y$ between an auxiliary column and a gap uses gap coefficient at most $12d/H$. Its projection is within $30d/H$ of $x_i$. By the two-sign argument above, two such combinations have opposite strict signs of $Z$. Combine again to kill $Z$. The resulting column $w_i$ belongs both to the cone of the normalized auxiliary and gap columns and to the span of the normalized marks. Its projection is still within $30d/H$ of $x_i$.

Write the coefficients of the $w_i$ in the marked basis as the columns of $Q$. Solving with the first $t$ rows gives $\|Q-I\|_\infty\le 2t\cdot t\cdot 30d/H<1/4$ in maximum row sum. Hence $Q^{-1}{\bf1}$ is positive. The sum of normalized marked columns is a positive combination of the $w_i$. Undo the common row transformation to get $\sum_i\alpha_i(a)\widehat a_i$ in the cone of the original homogeneous columns of $W$. Dividing by its first coordinate proves (4) lies in the claimed hull. No bound on the last coordinate was used. $\square$

## 9. Preselecting the coordinates

Put $t=d-1$, $k=\lceil n/R\rceil$, $E=\exp\sqrt{\log(2R)}$, $H=10^6d^6$. Work in the two general positions of Section 6, with its density $c_0$ for $2t+1$ groups. In Section 7 take $c=c_0/2$ and $C=C_0$ as fixed below. It suffices to hit the hull of every $k$-sublist $S$. Work for large $R$, taking the input if $n\le(C_0R)^t$ for $C_0>4/c_0$.

Apply [Matoušek's simplicial partition theorem in Rubin's Theorem 2.8](https://arxiv.org/pdf/2104.12654#page=11) in the projection, with $s=\lceil E^t\rceil$. At most $s$ blocks have at most $4n/s$ labels each in relative interiors of simplices. Every hyperplane strictly crosses at most $C_{\rm sp}s^{1-1/t}$ of them. Keep one representative per nonempty block. Recurse on the original points of each block at threshold $\lambda k/s^{1-1/t}$ for a small dimensional constant $\lambda$. If $K=\operatorname{conv}S$ is missed, each block has fewer than this many labels of $S$.

A projected choice consists of the invertible matrix $T$ and the positive bounded closed intervals for the $2t+1$ groups with the required $H$-separation. List the at most $J_d$ affine sign tests of positivity and interval membership. For each realizable record of signs on the representatives preselect one admissible choice. There are at most $s^{O_d(1)}=E^{O_d(1)}$ records by affine sign counting. At most $J_d C_{\rm sp}\lambda k$ labels of $S$ disagree with their representative for any one choice, since disagreement forces strict crossing. Use $2J_d C_{\rm sp}\lambda<c_0/2$. Apply Section 6 to $S$ and replace its projected choice by the preselected one with the same record, comparing both to their common signs on the representatives. After dropping disagreements for both choices at least $ck$ labels remain per group, $c=c_0/2$. The full determinant condition survives because groups only shrink.

## 10. The two nets and the total cost

For every preselected choice order the groups as $B_0,A_1,\ldots,A_t,B_t$. Use two fixed nets.

1. On the positive chart prescribe the $t$ lines of Section 7 from the $A_i$ intervals and apply Section 5 to their inverse image planes. Invert as in Section 7. At cost $R^t E^{O_d(1)}$, a missed $K$ gives at least $k/E^{C_1}$ labels per $A_i$ whose own $r_i$ varies by a factor at most $1+1/H$. These sizes tend to infinity.
2. Compute (4) on all ordered $t$-tuples of input labels with positive coordinates $u$. Take a strong net for possibly degenerate simplices on this list of at most $n^t$ image points at threshold $k^t/E^{tC_1+1}$. The fixed-dimensional VC bound costs $R^t E^{O_d(1)}$.

If the first net misses, choose one label of $S$ in each $B_j$. By Section 8 at least $\tfrac12(k/E^{C_1})^t$ tuples from $S$ map into the same hull of $O_d(1)$ labels of $S$. By Carathéodory this hull is covered by a constant number of simplices inside it. One reaches the second threshold and is contained in $K$, so the second net hits $K$. This contradiction needs no enumeration of actual groups, bins, gaps or auxiliary labels.

All local costs together are at most $R^t E^{C_2}$. The ratio needed in any child is bounded by
$$
             \frac{4n/s}{\lambda k/s^{1-1/t}}
              \ \le\ Q=\frac{C_3R}{s^{1/t}},\qquad C_3=4/\lambda .
$$
For large $R$, $2\le Q<R$ and $\sqrt{\log(2R)}-\sqrt{\log(2Q)}$ tends to $1/2$. In an induction bound $A R^t E^D$ the children cost at most a fraction $C_3^t\exp(-D/3)$. Choose $D>C_2$ making this below half. The local fraction is below half for large $R$. The induction may be taken on the number of labels, since every recursive problem uses strictly fewer labels. Use the classical weak net theorem for bounded ratios and increase $A$, then absorb it into the exponent.

Any empty intersection among the finitely many hulls remains empty under sufficiently small perturbations by compactness. Perturb to both general positions and replace each net point by an original common point of the hulls it hit. This proves (1). $\square$

**Corollary.** The bound holds for every finitely supported probability measure. Use repeated labels for rational weights and total variation error below $1/(2R)$ with parameter $2R$ for real weights. $\square$
