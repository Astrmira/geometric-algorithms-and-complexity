# 1256　三维凸集弱网的近二次上界，独立可读的证明

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [中文定理及分项证明索引](1255_a_nearly_quadratic_upper_bound_for_unrestricted_spatial_weak_epsilon_nets.md#main) · [Full proof](#english)

<a id="main"></a>

本文给出三维任意点集的上界，尚未确定紧阶。下文将 [1248](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#main) 至 [1255](1255_a_nearly_quadratic_upper_bound_for_unrestricted_spatial_weak_epsilon_nets.md#main) 的论证合在一起，并重新证明依赖的平面结论。第 2、3 节只用 [364](364_disjoint_intervals_with_two_endpoint_measures.md#main)、[365](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#median) 的端点计数、[367](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#finite) 的基线与 [1098](1098_vertical_segments_at_unknown_heights_and_logarithmic_horizontal_concentration.md#shear) 的未知高度线段，绕开旧证明里多层的行表计数。第 4 节给出 [277](277_slicing_spatial_weak_nets_by_a_plane.md#product) 的删行论证与 [1240](1240_passing_a_chord_of_the_anchor_simplex_to_a_pencil_in_the_cutting_plane.md#main) 的径向余量。无需先读这些笔记。

<a id="english"></a>

# Nearly quadratic weak epsilon-nets for convex sets in three dimensions

## 1. Statement and organization

**Theorem.** For every finite list $P$ of $n\ge1$ points in three dimensions and every real $R\ge2$, there exists a set meeting every convex set containing at least $n/R$ labels of $P$, of size at most
$$
                       R^2\exp(C\sqrt{\log(2R)})                     \tag{1}
$$
for an absolute constant $C$. The hitting points may be anywhere in space.

The three-dimensional exponent in the suggested upper bound of [Mustafa and Varadarajan, Problem 2 of Section 47.6](https://arxiv.org/pdf/1702.03676#page=21) is two. The factor beyond $R^2$ in (1) is unbounded. In particular, this does not determine the tight bound. Compare the [upper bound of Rubin](https://arxiv.org/abs/2104.12654) and the [lower bound of Bhore, Browne and Zheng](https://arxiv.org/abs/2610.40982).

Our aim is to charge a point of a heavy convex hull to **two** input labels. The obvious points on their segment need not be shared by other segments. Instead, for many pairs we prescribe a point near one end, using a ratio of two local angular scales. We show that one small auxiliary hull contains all these prescribed points. A strong net on pairs then works without knowing this hull. The main difficulty is to handle arbitrarily separated scales near either endpoint.

We use natural logarithms except in dyadic bins. Put
$$
    k=\lceil n/R\rceil,\quad E=\exp\sqrt{\log(2R)},\quad
    p=10^{-10},\quad q=10^{-24},\quad D=10^9,\quad \Gamma=10^{12}.
$$
All powers implicit in $E^{O(1)}$ are absolute. We work for large $R$. A list shorter than an absolute threshold needs no net. A strong net at threshold $m$ on $N$ labels meets every range containing at least $m$ labels using labels of the list itself.

We use [VC sampling and strong nets](https://arxiv.org/pdf/1702.03676) and [Matoušek's simplicial partition theorem, in the form of Rubin's Theorem 2.8](https://arxiv.org/pdf/2104.12654#page=11). A fixed Boolean rule on $M$ polynomial signs of bounded degree in fixed dimension has VC dimension $O(M\log(2M))$: lifting to monomials gives at most $(l+1)^{O(M)}$ traces on $l$ labels. In particular, when $M=E^{O(1)}$ we can use uniform additive approximations of any prescribed accuracy $E^{-O(1)}$ with $E^{O(1)}$ samples, and strong nets of size $(N/m)E^{O(1)}$ for $N/m\le R^{O(1)}$. Multisets are allowed. For fixed dimension and fixed complexity the strong net cost is $O((N/m)\log(2N/m))$.

## 2. Two counts on a line

We first prove the planar estimate needed in slices. We include its details because a general weak net in a plane would cost too much.

For a counting measure $\mu$ of mass at most $M\le R^{10}$ and a support point $z$, call scale $j$ active if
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

**A finite list of lines.** Take a strong net for segments at threshold $K_0/100$. For a missed hull use the line joining a leftmost and a rightmost designated point. Reflect $y$ if needed so at least $K_0/3$ designated labels are strictly above the line. Each has the vertical segment down to the line in the hull. To discretize the line, work in the parameter plane $(a,b)$, where each input gives the line $ax+b=y$. Take a strong net at threshold $K_0/100$ for input lines meeting the interior of an open triangle, a bounded sign test on its vertices. Clip the arrangement of the selected lines to a box containing all possible joining parameters in its interior and triangulate. Its vertices give $O((N/K_0)^2\log^2(2N/K_0))$ candidate lines, fewer than $R^{10}$. Treat both reflections and duplicate a line if necessary.

In a closed triangle containing the joining parameter, fewer than $K_0/100$ input lines meet the open interior. For an unaffected strictly above label all three vertex functions lie at or below it. At least one lies at or above the original line there by convexity in parameter space. Pigeonhole a common vertex. Equalities at that vertex lose fewer than $K_0/100$ labels by the segment net. Hence some $g_i$ gives downward vertical segments in the hull of positive heights $h_i$ at at least $K_0/20$ designated labels.

**Registering labels on lines.** Use Section 2 for the candidates and also in coordinates $(1/x,y/x)$, where slopes and intercepts swap and heights become $h_i/x$. The projectivity preserves segments on this half-plane. Exclude the horizontal lists $X_i$ in both coordinate systems. An inverse bin meets at most two original bins. Thus we lose at most $3E^4 K_0/E^{20}$ of the designated labels.

If at least $K_0/100$ of the remaining labels avoid the original $H_i,D_i$ as well, use conclusion 2 of Section 2. In balanced binary search trees on all distinct slopes and all distinct intercepts register at each label the lines given by every pair of keys on the search paths of its selected $a,b$. There are $E^{O(1)}$ records per label. For two ordered search values, one a key, the first split or termination gives a common key between them. Thus for our fixed $i$ a registered line exists between $g_i$ and the label at its abscissa, with keys on the fixed paths of $a_i,b_i$. Some line works for $\Omega(K_0/\log^2(2M))$ labels. Registering the corresponding points and taking a strong segment net at this threshold hits the hull, within the claimed cost.

**Unknown height.** In the other case some bin of $h_i$ or $h_i/x$ has at least $c K_0/E^4$ remaining labels for an absolute $c>0$. Use inverse coordinates in the latter case, and denote the current coordinates again by $x,y$. At each label scan the lines with nonnegative height avoiding their current horizontal list in order of increasing $h_i/x$. Keep a slope when its distance from every kept slope exceeds $5h_i/x$. By conclusion 1 only $E^{O(1)}$ slopes are kept. Register the search paths of these slopes. Each eligible incidence has a registered key $s$ on the path of $a_i$ satisfying
$$
                         |(y-sx)-b_i|\le 6h_i .
$$
If the bin is $[H,2H)$, choose a common key and split $[b_i-12H,b_i+12H]$ into 24 subintervals of length $H$. For large $R$ at least $K_0/E^7$ labels registered at the same key have $z=y-sx$ spanning at most $H$, each with a downward segment of length $H$ inside the hull.

On the $N'$ labels of a key we can handle any such $D'\ge1$ labels at cost $O((N'/D')\log^2(2N'/D'))$, with no knowledge of $H$. For $D'\le3$ take all labels. Otherwise split in $z$ rank into halves to leaf size at most $\lfloor D'/2\rfloor$, with depth $h=O(\log(2N'/D'))$. At each split take points at the maximum $z$ of the left child using every $\lceil D'/(2h)\rceil$-th abscissa of the right child in sorted order. On the path to the first designated label, right siblings account for at least $D'/2$ other designated labels. At some split the selected threshold is reached. The relevant segments reach the split level there, and the full intervening horizontal interval is in the hull. This proves the cost and the hit. Use $D'=\lceil K_0/E^7\rceil$, deduplicate within each key and sum over the $NE^{O(1)}$ records. All inverse-coordinate candidates have positive abscissa or can be discarded, and are mapped back. This proves the fixed positive claim.

**Moving origin.** If $K<E^{30}$ take all labels. Otherwise split by $x$ rank to depth $h=\lceil\log_2(8N/K)\rceil$, halving at each step. At every node with minimum $s$, apply the positive claim to $x-s>0$ at threshold $K_0=\lceil K/(2(h+1))\rceil$. Costs per level sum to $(N/K)E^{O(1)}$, and each local ratio is at most $R^3$. For any origin $c$ the suffix $x>c$ decomposes into at most $h+1$ complete nodes and at most one partial leaf of size at most $K/4$. If one could choose $K$ labels in the missed set on this side with at most $\lfloor K/E^{30}\rfloor$ per original bin, a complete node would contain at least $3K/(4(h+1))$ of them. There $s>c$. Discarding $x=s$ loses at most one bin's quota, leaving at least $K_0$ labels. Each bin of $x-s$ meets at most two original bins and so contributes at most $K_0/E^{20}$, a contradiction. Consequently the sum of bin counts clipped at $\lfloor K/E^{30}\rfloor$ is less than $K$. All smaller bins together contain fewer than $K$ labels, and there are at most $2E^{30}$ larger bins. Reflect for the other side and include zero. This proves the planar lemma. $\square$

## 4. Two tools for a planar section

Fix a plane $H$ and finite nonempty lists $A_0,B_0$ strictly on opposite sides. Write $P_H(a,b)=[a,b]\cap H$, identifying a singleton with its point.

**One-sided enlargement.** Suppose all the crossings lie in a convex $D_0\subset H$. Possibly exchanging sides, there is a closed simplex $T$ strictly on the first side containing a constant fraction of $A_0$, and a constant fraction $B$ of $B_0$ such that $P_H(T,b)\subset D_0$ for all $b\in B$. The constants are absolute.

For any two sublists, their joint hull on $H$ equals the hull of their pair crossings. The coefficient polytope for a combination on $H$ has two equations, hence each vertex has support at most two, necessarily across the cut. A crossing that cannot be represented after deleting its row or after deleting its column has a unique representation. Indeed from another representation subtract the largest multiple of the original two coefficients preserving nonnegativity. This multiple is strictly below one, and normalization gives a deletion. Uniqueness forces the segment to be an edge of the hull with both labels unique: the smallest face containing the crossing contains both endpoints, and any other label in it could be given positive weight by extending a segment a little past the crossing in the face. A lower-dimensional hull, including a single edge, has the same planar graph bound.

In a three by three subarray at least one crossing admits a deletion, since the graph of indispensable pairs is bipartite planar. Sample three labels on each side independently with replacement. By exchangeability and a possible swap, the last pair admits row deletion with probability at least $1/18$. Fix the first two rows and columns preserving this lower bound conditionally. For a column $b$ let $Q_b$ be the hull of the six crossings of the two fixed rows with the two fixed columns and $b$. All lie in $D_0$. In a closed box around the first list strictly on its side, the set of $a$ for which $P_H(a,b)\in Q_b$ is cut out by a bounded number of linear inequalities, since denominators have fixed sign. These polytopes contain at least $|A_0||B_0|/18$ incidences in total.

Partition the box into relatively open simplices crossed strictly by fewer than $|B_0|/36$ defining planes per simplex, counted with multiplicity. To do this, take a constant-size strong net on the defining planes for the ranges of planes taking both signs on a simplex. Use the arrangement of the sample and triangulate in all dimensions. Assign labels to relative interiors. A defining inequality holding at a relative interior point but failing on the closure takes both signs, including when the first point gives equality. Dropping the crossing columns of each simplex leaves a constant fraction of all incidences. One of constantly many simplices, with its closure and its wholly valid columns, gives the assertion.

**Radial allowance.** On a planar list of $N$ labels one can hit every convex set in which at least $K$ labels $q'$ admit both points
$$
                        q'\pm(q'-z)/4
$$
for a common, unknown $z$, at cost $(N/K)E^{O(1)}$ when $N/K\le R^{3/2}$. For small $K$ take the list. Otherwise use the planar lemma at threshold $\lfloor K/8\rfloor$ in one fixed coordinate about the coordinate of $z$. At least $3K/4$ labels remain. Split each nonzero bin into a constant number of subintervals with absolute endpoint ratio at most $1+1/16$. Some subinterval contains $K/E^{O(1)}$ labels, or that many have zero difference. In a subinterval the allowed segments span its entire coordinate strip. The two extremes of the intersections on each boundary line span a quadrilateral inside the set containing those labels. At a single level take just the two extremes. One of two triangles, possibly degenerate, contains half. A further strong net for triangles suffices.

Here is how the allowance arises. Give the two sides heights $-\alpha$ and $\beta$ in a chosen affine coordinate vanishing on $H$, with $\alpha,\beta>0$. Suppose $a\in T$ has height magnitude $\alpha$ differing by at least $\alpha/2$ from the magnitudes at all vertices. Group the convex combination of $a$ by vertices below and above this magnitude. Their two barycenters determine a segment through $a$ spanning magnitudes $\alpha/2$ to $3\alpha/2$. Extend it to $z\in H$ and parametrize it by $(-t,z+tw)$, writing $b=(\beta,v)$. Its projected point minus $z$ is
$$
                         \frac{t}{t+\beta}(v-z+\beta w).
$$
The two relative allowances at $t=\alpha$ are both at least $\beta/[2(1.5\alpha+\beta)]$. In particular the preceding planar argument applies when $\beta\ge 2\alpha$.

## 5. Two selections and the recurrence

It suffices to hit the hull of every $k$-sublist $S$ of the input. If $n\le R^2$ take the input itself. Assume distinct abscissae, no three collinear $xy$ projections and no four coplanar points. This suffices by perturbation: among finitely many sublists all empty intersections of their hulls persist under sufficiently small perturbation, by compactness. Each perturbed hitting point can thus be replaced by an original common point of the hulls it hits.

We describe two recursive selections. With a sublist of length $N$ and threshold $m$ recurse on the spatial problem at $N/m$. The conclusions below concern an $S$ whose hull is missed by the recursive nets. The constant $\lambda>0$ will be chosen sufficiently small, independently of $R$.

First use a simplicial partition of the $xy$ projections with parameter $s=\lceil E^2\rceil$. At most $s$ blocks have size at most $4n/s$ each, their points lying in the relative interiors of their simplices. Each line strictly crosses at most $C_{\rm sp}\sqrt s$ such simplices. Recurse on each block with threshold $\lambda k/(200 C_{\rm sp}\sqrt s)$. One representative per block forms a list $Z$ meeting every range defined by signs of at most 100 lines containing at least $\lambda k$ labels of $S$. Indeed if a representative and a point in its block disagree, one line strictly crosses that simplex by relative interior. All affected blocks together contain fewer than $\lambda k/2$ labels of $S$.

Next consider at most $E^{C_0}$ orderings of input sublists, allowed to use $Z$. Split each in rank order into at most $t=\lceil E^{C_0+94}\rceil$ consecutive blocks of size at most $2n/t$. Recurse at threshold $k/(3E^{42})$. One representative per block hits every interval with at least $k/E^{42}$ labels of $S$, since only two boundary blocks can interfere. This greater precision is needed only in preselected orders.

**Charts.** From $Z$ we can enumerate $E^{O(1)}$ pairs of sublists and coordinate changes, one of which places at least $c_0k$ labels of $S$ on each of two bands
$$
                   -.001\le x\le0,\qquad 1\le x\le1.001 .            \tag{2}
$$
Indeed for $m=10^8$ split $S$ in $x$ order into $2m+1$ nearly equal groups and choose a separator from $Z$ in the closed span of each odd group. Each intervening interval contains at least $c_0 k$ labels, $c_0=1/(4m+4)$, provided $\lambda<c_0$. Choose a shortest interval and the more distant end interval. Reflect and translate so they are $[-d,0]$ and an interval starting at $L\ge(m/2-2)d$. With $h=L/2000$ apply
$$
               (x,y,z)\longmapsto
           \left(\frac{x(L+h)}{L(x+h)},\frac{y}{x+h},\frac{z}{x+h}\right).
$$
This gives (2). Enumerate four separators and reflections, including a possible interchange by $x\mapsto1-x$. In each chart retain only those two intervals and work with the hull $K$ of the images of the retained $S$. The projectivity preserves segments there, so hits of $K$ invert to valid hits of the original hull. Discard candidates outside the image chart. Planar line signs on the bands pull back to line signs there. A constant number of additional signs restricts the intervals. The second selection is used in the ordering of the right band by slope from each left $c\in Z$, for every chart and orientation. This fixes $C_0$.

**Cost.** If all nonrecursive costs sum locally to $R^2 E^{O(1)}$, the whole cost has this form. For $F(R)=R^2 E^B$, the first recursive sum divided by $F(R)$ is at most
$$
 C_\lambda^2\exp\left(B\left[
         \sqrt{\log(2 C_\lambda R/\sqrt s)}-\sqrt{\log(2R)}\right]\right).
$$
The difference tends to $-1/2$. The second ratio is at most $O(E^{C_0+84}/t)$ by monotonicity. Take $B$ above the local exponent and large enough that both ratios are below $1/4$ for large $R$. Subparameters are then at most $R/2$. For bounded parameters the standard weak net theorem gives a fixed bound. Induction with a common multiplier proves the claim.

## 6. Two angular tests in the middle section

Write $\theta(u,v)=(y_v-y_u)/(x_v-x_u)$. For sublists $A,B$ of designated left and right labels of $S$, and $a\in A,b\in B$, put $\theta=\theta(a,b)$. Write $L_A,H_A$ for the $p,2p$ quantiles of $|\theta(w,b)-\theta|$ over $w\in A$, and $L_B,H_B$ for the $q,2q$ quantiles of $|\theta(a,w)-\theta|$ over $w\in B$. Include the center and use the first radius attaining the stated fraction. The lists below have size at least $c_1 k$ for a constant $c_1>0$, and $k>R$ is sufficiently large. The radii are positive.

For fixed $a$ and real $c$, at most $5q|B|$ labels $b$ satisfy $|\theta-c|<H_B$: on either side the interval from $c$ to $\theta$ then contains fewer than $\lceil2q|B|\rceil$ slopes. Similarly the other side has bound $5p|A|$. In particular for fixed distinct $a,w\in A$,
$$
                  |\theta(a,w)-\theta(a,b)|\ge H_B                 \tag{3}
$$
holds outside a fraction $5q$ of $B$.

**Claim.** After $R^2 E^{O(1)}$ preselected points on $H=\{x=1/2\}$, a missed $K$ gives such sublists $A,B$, after a possible interchange, with
$$
\begin{split}
 \Pr_{a,b}\left[\#\{w\in B:|\theta(a,w)-\theta(a,b)|
                 \le L_B/\Gamma\}<|B|E^{-40}\right]&=o(1),\\
 \Pr_{a,b}[H_A>L_B/D]&\le20p+o(1).
\end{split}                                                         \tag{4}
$$
All probabilities refer to independent uniform labels unless indicated otherwise. Errors are uniform in the input.

Apply one-sided enlargement to the designated lists and $K\cap H$. This fixes $c_1$ independently of $\lambda$. Take the designated rows in $T$ as $A$ and the retained columns as $B$. For any input row $a\in T$ in the left band put
$$
              m(a,b)=\min_{v\text{ vertex of }T}
                         |\theta(v,b)-\theta(a,b)|.
$$
The rank observation gives $m<H_A$ on a fraction at most $20p$ of the actual pairs. It remains to bound the fraction where $m\ge L_B/D$.

For each of $RE^{O(1)}$ preselected input rows defined below, on either side, project the entire opposite input onto $H$ through this row. Use the planar lemma in $y$ at threshold $\lfloor k/E^2\rfloor$ and a triangle strong net at threshold $k/E^{50}$. The former ratio is at most $R^2$ and both costs are $RE^{O(1)}$ per row.

For a selected $a$ in $T$, the projections $q_b=P_H(a,b)$ for $b\in B$ all lie in $K$. Let $\rho_b$ denote the $q/4$ distance quantile about $\theta(a,b)$ in $\theta(a,B)$. We show that, except for fraction $O(E^{-2})$ of $b$,
$$
 \#\{w\in B:|\theta(a,w)-\theta(a,b)|\le \rho_b/\Gamma\}
               \ge |B|E^{-39},\qquad m(a,b)<\rho_b/D.               \tag{5}
$$
Choose $O(1/q)$ reference slopes spaced by at most $q|B|/8$ in rank order, including both ends. Assign each $b$ to a reference within $\rho_b$. Since $y(q_b)=y_a+(1/2-x_a)\theta(a,b)$, apply the same planar lemma about every projected reference. After $O(k/E^2)$ exceptions there are $O(E^{30})$ signed dyadic bins, including single levels for zero. Split each bin into $\lceil100\Gamma D\rceil$ equal parts. Each group's slope diameter is at most $\rho_b/(100\Gamma D)$ for every member. Groups smaller than $|B|E^{-39}$ lose fraction $O(E^{-9})$, giving the first part of (5).

Within each group retain labels with $m\ge\rho_b/D$. Each projection is in the hull of the projected vertices by the common denominator sign. Its absolute $y$ difference from each projected vertex is at least $(x_b-1/2)m\ge\rho_b/(2D)$. Grouping the convex combination above and below the projection gives a segment through it spanning the full retained $y$ interval. The extremes on the two boundary lines span a quadrilateral in $K$ containing all retained projections. At a single level use the two extremes. The triangle net bounds their number by $2k/E^{50}$ per group. This proves (5).

**Transfer to actual rows.** After $B$ is known, choose a uniform multiset $C$ of prescribed length $E^{O(1)}$ approximating all closed slope intervals from every left point to additive error $E^{-44}$. Its $q/2$ radius $r_b$ lies between $\rho_b$ and $L_B$. Mark a pair if the $C$ fraction within $r_b/\Gamma$ is below $2E^{-40}$ or if $m\ge r_b/D$. Pairs passing (5) are unmarked. Failure of the first test in (4) or $m\ge L_B/D$ implies a mark.

For fixed $C,T$ this predicate on $b$ uses $E^{O(1)}$ bounded-degree signs with $a$ as parameter, by pairwise comparisons of absolute values to order the radii and then counting, with positive denominators. A further prescribed-length multiset $C'$ from $B$ approximates the marked fraction for every $a$ within $1/E$. On the original left input preselect a strong net at threshold $k/E$ for the ranges of $a\in T$ whose marked fraction on $C'$ exceeds $3/E$, with $T,C,C'$ arbitrary. The same sign bound with a fixed rule applies to the whole test. These are the promised $RE^{O(1)}$ preselected rows, requiring no knowledge of $K$. For the actual parameters, every selected row in $T$ has true marked fraction $O(E^{-2})$. Hence the range contains fewer than $k/E$ actual rows. All other actual rows have marked fraction at most $4/E$. This proves (4).

## 7. Oblique sections and an unknown center

Fix a left point $c$, slope $s_0$, scale $h>0$, and sign $\gamma=\pm1$. Use the plane
$$
      H=\{\ell=0\},\qquad
      \ell(x,y)=\gamma\big[y-y_c-(s_0+\gamma h/100)(x-x_c)\big].
$$
Suppose $K$ contains at least $k/E^{42}$ right input labels with
$$
                       |\theta(c,b)-s_0|\le h/1000 .                \tag{6}
$$
Consider any list of at most $k$ left labels in $K$ with
$$
          0<\alpha=\ell(a)\le10^{-5}h,\qquad |x_a-x_c|\le10\alpha/h .\tag{7}
$$

**Oblique section claim.** For each fixed $\tau>0$, after $R^2 E^{O(1)}$ points on $H$, a missed set has the considered left heights in at most $E^{100}$ dyadic bins after fewer than $\tau k$ exceptions.

Indeed $\beta=-\ell(b)\in[.009h,.012h]$ for (6). Using $1\le x_b-x_c\le1.002$ gives
$$
   x(P_H(a,b))-x_c=
       \frac{\alpha(x_b-x_c)+\beta(x_a-x_c)}{\alpha+\beta}
                  \in[50\alpha/h,150\alpha/h].                       \tag{8}
$$
Remove all left bins of size at least $k/E^{100}$. If at least $\tau k$ labels remain, apply one-sided enlargement to the remainder and the right labels in (6), retaining fraction $c_*>0$ on each side.

If the simplex is on the left, exclude labels with $|\alpha-\ell(v)|<\alpha/2$ for some vertex $v$. Each vertex removes at most four bins since the endpoint ratio is three. At least $c_*\tau k/2$ labels remain. A strong net at this threshold for a simplex intersected with (7) and the vertex exclusions supplies an input anchor in the simplex, possibly outside $K$. Section 4 gives radial allowance at least $1/4$ about the same center for all retained right projections, since $\beta\ge2\alpha$. For each selected anchor apply the radial net to projections of the full (6) input at threshold $c_* k/E^{42}$, with ratio at most $R^{3/2}$ for large $R$. This hits $K$.

If the simplex is on the right, preselect an anchor in its intersection with (6) by a strong net at threshold $c_* k/E^{42}$. For each such anchor apply the planar lemma on projections of the full (7) list in $x$ at threshold $\lfloor c_*\tau k/8\rfloor$. About $x_c$, at least half the retained left labels must project into $O(E^{30})$ bins. Each arises from at most five height bins by (8), so these contain at most $O(E^{30} k/E^{100})$ labels, a contradiction. Each direction uses $RE^{O(1)}$ anchors and $RE^{O(1)}$ points per anchor. This proves the claim.

**Replacing an unknown center.** Choose
$$
    s_*=\lceil40/p\rceil,\quad \delta=1/(10^4s_*),\quad
    \tau=\delta c_1/10,\quad 0<\lambda<\min(c_0,\delta c_1/100,qc_1/100).
$$
These constants are fixed before any input selections. Use as $c$ every left representative from $Z$. For each one enumerate a representative $b_0$ of the fine right slope ordering of Section 5 and a right $b_1\in Z$. Take
$$
               s_0=\theta(c,b_0),\qquad h=|\theta(c,b_1)-s_0| .
$$
For $h>0$ apply the oblique section claim with both signs. There are $E^{O(1)}$ choices, all preselected.

Consider any actual $a_0\in A,b\in B$ passing the first test of (4). Set $\theta_0=\theta(a_0,b)$, $W=L_B(a_0,b)$, $U=H_B(a_0,b)$. We claim that among the actual rows satisfying
$$
   d_a=|\theta(a,b)-\theta_0|,\quad
          0<d_a\le 2W/D,\quad |x_a-x_{a_0}|\le 3d_a/U,              \tag{9}
$$
the distances use $O(E^{100})$ bins after fewer than $\delta |A|$ exceptions. In particular this is uniform in the true center.

If fewer than $\delta |A|/2$ rows qualify we are done. Otherwise let $d_*$ be the largest of the smallest $\lceil\delta |A|/4\rceil$ distances. These rows satisfy
$$
 |x-x_{a_0}|\le3d_*/U,\qquad
 |y-y_{a_0}-\theta_0(x-x_{a_0})|\le1.002d_* .                        \tag{10}
$$
Indeed the absolute transverse offset is $(x_b-x_a)d_a$. Thus there is a left $c\in Z$ satisfying (10). Discard distances below $d_*$ and record the constant number of bins up to $10^4d_*$. For right inputs $w$ with $|\theta(a_0,w)-\theta_0|\le U$, shifting to $c$ changes the slope by at most $5d_*\le10W/D$. The at least $|B|E^{-40}\ge k/E^{42}$ real labels within $W/\Gamma$ of $\theta_0$ as seen from $a_0$ now lie within $10^{-6}W$ of $\theta_0$ as seen from $c$. Choose $b_0$ in that interval. The angular annulus from $a_0$ between radii $W,U$ contains at least $q|B|$ real labels, so it contains some right $b_1\in Z$. Hence $.99W\le h\le1.01U$, and the actual cluster satisfies (6).

For $d_a\ge10^4d_*$ choose $\gamma$ to agree with the original transverse offset. The error in replacing its absolute value by $\alpha=\ell(a)$ is at most
$$
        1.002d_*+(10^{-6}W+h/100)\,3(d_a+d_*)/U<.04d_a.
$$
Thus $.95d_a\le\alpha\le1.05d_a$, $\alpha\le10^{-5}h$ and $|x_a-x_c|\le10\alpha/h$. The two oblique section estimates discard fewer than $2\tau k$ labels. Each height bin gives constantly many distance bins. Including the initial exceptions proves the claim for (9), without any bound on $U/W$.

## 8. Two fixed partitions

Take planar simplicial partitions of $A,B$ separately with parameter $M=\lceil E^{240}\rceil$. For any $L$ test lines the blocks with a nonconstant sign have total fraction $O(L/\sqrt M)$, as in Section 5. The lines may be chosen anew for each fixed opposite label. We claim that at least nine tenths of the pairs satisfy all three conditions
$$
\begin{aligned}
 H_A&\le L_B/D,\\
 |\theta(w,b)-\theta|&\le L_A,\quad |x_w-x_a|\le10L_A/H_B
                                  &&(w\text{ in the block of }a),\\
 |\theta(a,w)-\theta|&\le10^{-6}L_B &&(w\text{ in the block of }b).
\end{aligned}                                                       \tag{11}
$$
The partitions themselves are fixed.

**Right blocks.** Fix $a$. About each slope passing the first test of (4) draw a closed interval of radius $r_b=L_B(a,b)/\Gamma$. A maximal pairwise disjoint family has size at most $E^{40}$ by mass. The radius of a fixed distance quantile on a real list is $1$-Lipschitz in the center, by the triangle inequality. Thus intersecting intervals have radii differing by at most their sum divided by $\Gamma$, hence within a factor two. Each eligible center belongs to the concentric triple of a selected interval. Test the boundary lines of these triples through $a$. Outside an $O(E^{40}/\sqrt M)$ fraction the entire block lies in that triple and differs from the center by at most $12r_b\le10^{-6}L_B$. Average and add the first exception of (4).

**Finding centers on the left.** Omit the at most $20p+o(1)$ fraction with $H_A>L_B/D$. Seek $a_0\ne a$ in $A$ with $d_a\le L_A$, satisfying (3) with $w=a_0$ and the first test of (4) at $(a_0,b)$. The distance requirement supplies a fraction at least $p$ including $a$. The expected fraction excluded by the other requirements including inequality of labels is at most $5q+o(1)$ by (3) and (4), averaged before any omissions. Outside another fraction $10q/p+o(1)$ there are at least $p|A|/2$ choices. Some sample of $s_*$ independent uniform actual centers leaves at most $e^{-20}$ additional uncovered fraction by averaging. This sample is used only in the proof.

For a covered pair take such a center. With $\theta_0,W,U$ as in Section 7 we have
$$
\begin{split}
 (x_{b'}-x_{a_0})(\theta(a_0,b')-\theta_0)
   &=(x_{b'}-x_a)(\theta(a,b')-\theta)\\
   &\quad +(x_{b'}-x_b)(\theta-\theta_0).
\end{split}
$$
After division, absolute distances compare entrywise with factors in $[1/1.002,1.002]$ and additive error at most $.001d_a$. Since $d_a\le H_A\le L_B/D$, taking quantiles gives
$$
         .99 L_B\le W\le1.01 L_B,\qquad .99 H_B\le U\le1.01 H_B.
$$
Condition (3) gives $H_B|x_a-x_{a_0}|\le(x_b-x_{a_0})d_a$. Thus (9) holds.

**Left blocks.** Fix $b$. Apply Section 7 at each eligible sampled center, losing fraction at most $s_*\delta$. In each remaining bin $[r,2r)$, slope differs from the center by at most $2r$ and abscissa by at most $6r/U$. Split this box with steps $r/2,r/U$. The $O(s_* E^{100})$ test lines over all centers cost fraction $o(1)$ of crossing blocks. Every label of the block of a covered remaining $a$ now differs from $a$ by at most $r/2\le L_A$ in slope and $r/U\le10L_A/H_B$ in abscissa. Averaging over $b$, the total failure fraction including the right blocks is at most
$$
                       20p+10q/p+e^{-20}+s_*\delta+o(1)<.1 .
$$
This proves (11).

## 9. Directed balancing along a chord

Let $U,V$ be disjoint lists in the two bands of sizes $u,v\ge2$, respectively. Either band can play the first role. For $a\in U,b\in V$ subtract the affine interpolants in $x$ through $a,b$ from $y,z$, leaving $Y,Z'$. Their common zero set is the line $ab$. Omit $a,b$. A pair of opposite $Y$ signs has a unique interior balance point with $Y=0$. Require at least one member of each pair to lie in $U$. Two allowed balance points with opposite $Z'$ signs yield, by one more segment, a point on the line $ab$ whose abscissa lies between theirs.

**Directed count.** Among pairs $(a,b)$ for which $V\setminus\{b\}$ has both $Y$ signs, at most
$$
                        3(u+v)+2v(v-1)                               \tag{12}
$$
fail to supply these two balance points.

Indeed all remaining $Y$ are nonzero and the ratios $s=Z'/Y$ are distinct by general position. The sign at a balance point is the sign of $s_+-s_-$. At least one pair is allowed. In case of failure reflect $Z'$ if necessary so every allowed difference is positive. If all differences, including those within $V$, are positive, a plane $Z'=sY$ with $s$ strictly between the negative-side and positive-side ratios exposes the edge $ab$. Planarity gives at most $3(u+v)$ such edges.

Otherwise some $c,d\in V\setminus\{b\}$ have $Y_c>0>Y_d$ and $s_c<s_d$. Each remaining $w\in U$ satisfies $s_w>s_d>s_c$ on the positive side and $s_w<s_c$ on the negative side. Thus the plane $Z'=s_cY$ through $a,b,c$ has all other $U$ strictly on one side. For fixed $b,c$, the triangle $abc$ is incident to the edge $bc$ in the hull of $U\cup\{b,c\}$. Its two incident facets allow at most two choices of $a$, regardless of the reflection. This gives the other term in (12).

**A common sample.** Take $u=10^{11},v=10^4$. With $A$ first, sample $u$ labels in each sufficiently large block of $A$ and $v$ in $B$, uniformly without replacement within each sample, independently across samples. For independent uniform queries $a,b$ in $A,B$, remove $a$ from its block sample if present and otherwise remove the last random entry. Insert $a$ to form $U$ and do the same for $b,V$. Conditional on the unordered lists and the block, the marked pair is uniform on $U\times V$. At most two $b$ are extreme in slope from $a$. Adding this exception to (12) bounds the failure probability for a large block by
$$
                          5/v+(3+2(v-1))/u.
$$
All witnesses other than the marked pair come from the common samples. Repeat independently with $B$ first. The union $W_*$ of the samples has size $O(M)$. The small blocks cost at most $2uM/\min(|A|,|B|)=o(1)$, since $k>R$. The two sampling failure bounds sum to less than $.002$.

Require every other far label $b'$ to satisfy $|\theta(a,b')-\theta|\ge H_B$ in the first direction. In reverse require every other far $a'$ to satisfy $|\theta(a',b)-\theta|\ge H_A$ and (3) with $w=a'$. Before any conditioning, the additional loss is at most $v(4q+4p+5q)$ by the quantile definitions and (3), allowing for exclusion of the marked label. These far samples can be defined even for queries in small near blocks. By (11) and averaging, fix common samples such that at least half of all actual pairs pass all requirements.

**Prescribing a point.** For every successful query and every choice
$$
            L_A\le r_A\le H_A,\quad L_B\le r_B\le H_B,\qquad
            h=r_A/r_B,\quad x_t=x_a+1000h(x_b-x_a),
$$
we have $h\le1/D$. In the first direction near labels have $|Y|\le2r_A$ and $x\le x_a+10h$, while far labels have $|Y|\ge r_B$. Each allowed balance point gives a far label weight at most $2h$, so lies to the left of $x_t$.

In reverse, near labels $w$ have $|Y_w|\le 2\cdot10^{-6}r_B$ and $x_w-x_t>.99$. Far labels $a'$ satisfy $|Y_{a'}|\ge r_A$ and, by (3), $|Y_{a'}|\ge r_B|x_{a'}-x_a|$. Thus the ratio of far to near weights satisfies
$$
       \frac{|Y_w|}{|Y_{a'}|}(x_t-x_{a'})_+
                     \le 2\cdot 10^{-6}(1002+1)<.01 .
$$
All allowed balance points lie to the right. Each direction supplies both signs of $Z'$, yielding a point of the common hull on the line $ab$ on the prescribed side. Consequently
$$
                      a+1000h(b-a)\in\operatorname{conv}W_*           \tag{13}
$$
by convexity. The two auxiliary points on the line need not themselves belong to the segment $[a,b]$.

## 10. Charging only two labels

At each successful pair the closed slope annuli with radii $[L_A,H_A]$ and $[L_B,H_B]$ contain at least $p|A|, q|B|$ actual labels respectively. Restricted to their bands and pulled back, they are sign ranges covered by the first selection in Section 5. Thus some representatives $u_0,v_0\in Z$, possibly outside $S$, give eligible radii
$$
          r_A=|\theta(u_0,b)-\theta(a,b)|,\qquad
          r_B=|\theta(a,v_0)-\theta(a,b)|.
$$

For each possible choice preselect a strong net on **all** input pairs in the bands for the ranges
$$
              r_B>0,\qquad a+1000(r_A/r_B)(b-a)\in T ,
$$
where $T$ ranges over hulls of at most four points. This has bounded VC dimension by clearing denominators on each sign piece, including affine equalities for lower-dimensional simplices. Store the images of the pairs under the displayed map, and invert the chart.

By Carathéodory's theorem, $\operatorname{conv}W_*$ is covered by $O(M^4)$ such simplices contained in $K$. By (13), pigeonholing successful pairs by representatives and one covering simplex gives some range containing at least
$$
                          c k^2/(|Z|^2 M^4)
$$
pairs for an absolute $c>0$. This is the threshold used for the pair nets. It costs $R^2 E^{O(1)}$ on at most $n^2$ pairs for each of $E^{O(1)}$ choices. It hits $K$ without enumerating the unknown $W_*$, the true centers or either true sublist.

All selections in Sections 6, 7 and 10 together have local cost $R^2 E^{O(1)}$. Summing the recursion of Section 5 and undoing the perturbation proves (1). $\square$

**Corollary.** The same bound holds for every finitely supported probability measure. Use repeated labels for rational weights and approximate real weights on the same support within $1/(2R)$ in total variation, taking parameter $2R$.
