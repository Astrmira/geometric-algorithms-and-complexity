# 1408　平面弱网的竖线合并证明

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [前一平面上界](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md) · [下界](1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md) · [Full proof](#english)

<a id="main"></a>

## 结论和证明路线

对 $R=1/\varepsilon\ge2$，平面任意非空有限点集及有限支撑的概率权重，对所有凸集有大小
$$
             O\big(R^{3/2}\log(2R)\log\log(4R)\big)
$$
的弱网。它改进了 1102 的对数因子。该上界未确定手册第 2 问的紧阶。

关键在于 [截段间的路径](1405_joining_records_above_a_vertical_cut_removes_the_angular_scale_charge.md#path)。在同一条竖线上取互不相交的凸包截段，从上往下合并同用的点对。沿任何简单路径，斜率改变量只需把路径经过的截段长度各计一次。因而较低截段的左右两批点对一定落在不同的连通分量里。势函数直接给出线性计数，不必为同一对点多次登记角度。

第 3 节给出 [共用分割](1088_a_common_distribution_of_partitions_for_convex_sets_spanning_a_slab.md)。第 4–5 节给出 [二分质量](1096_a_product_penalty_on_two_flows_and_a_shifted_dyadic_tree.md#flow)、[逐线排除](1097_logarithmically_many_exceptional_ratio_bins_for_a_table_of_affine_functions.md#main) 和 [横距集中](1098_vertical_segments_at_unknown_heights_and_logarithmic_horizontal_concentration.md#fixed) 所需的证明。第 6–7 节是 [按起点限权](1406_horizontal_intervals_and_a_cap_on_the_total_weight_starting_at_one_label.md#cap) 与 [总递推](1407_a_planar_weak_net_with_one_logarithm_and_one_iterated_logarithm.md#main)。除有界 VC 维网定理、有限分离和初等几何外，所需步骤均在下文。脚本 [vertical_merges.py](../experiments/handbook_20261223/vertical_merges.py) 检查有理数例子，覆盖 20,382 条合并路径，其中 9,265 条高度有折返，另有 227,328 次组内点对检查和 69,774 份分条权重。一般性由证明给出。

<a id="english"></a>

# Joining records on a vertical line improves the planar weak net bound

**Abstract.** We obtain weak $1/R$-nets of size $O(R^{3/2}\log(2R)\log\log(4R))$ for all convex sets in the plane under any finitely supported probability measure. The proof uses a linear piercing bound for one vertical section. We process disjoint sections in descending order, joining the pairs of points used by each section. The change of slope along a simple path is controlled by a sum of disjoint lengths, even when the path changes vertical direction repeatedly. This removes a logarithmic count of angular classes from the piercing step.

## 1. The planar problem

Let $f_2(R)$ be the least uniform bound for the size of a set of points meeting every convex region carrying mass at least $1/R$ under any finitely supported planar probability measure. The piercing points may be anywhere in the plane. For $R\ge2$ write
$$
        T=\lceil\log_2(2R)\rceil,\qquad H=\lceil\log_2(2T)\rceil .
$$

**Theorem 1.** We have $f_2(R)=O(R^{3/2}TH)$.

This concerns the planar case of [Mustafa and Varadarajan, Problem 2](https://arxiv.org/pdf/1702.03676#page=21). The sharp order remains open. We use the subdivision into slabs and short pairs developed in [Rubin's planar argument](https://arxiv.org/abs/1808.02686). The fixed-cut lemma below gives a direct way to count the pairs. Our previous bound in [Note 1102](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md) was $O(R^{3/2}T^{3/2})$.

For equal weights it suffices to pierce the hulls of all selections of $k=\lceil n/R\rceil$ labels out of $n$. We may first replicate all labels by the same factor and then perturb to distinct abscissae and no collinear triples. For each original selection the hull of all its copies is still heavy. Every originally empty intersection of such hulls stays empty under a sufficiently small perturbation, by compactness and finiteness. Each piercing point can therefore be replaced by a point common to its original hulls. We may take $n$ arbitrarily large for fixed $R$. We use the bounded VC dimension net theorem, in particular its [triangle case](https://arxiv.org/pdf/1808.02686#page=10), with cost $O(D\log(2D))$ at threshold $1/D$.

## 2. A linear bound at one cut

A record consists of a start $(x_i,y_i)$, a line $L_i$ of slope $\gamma_i$ through the start, and a positive weight $\rho_i$. Let $U$ denote the total weight. Fix an interval $I$ of length $w>0$ and $t\in I$. Extend $I$ by $100w$ at each end to obtain $I^+$.

**Lemma 2.** Let each member $K$ of a finite family of compact convex sets contain the graph of some affine function $b_K$ throughout $I^+$. For each $K$ select records whose starts lie in $K$ with $x_i\in I$, and for which $L_i\ge b_K$ on $I^+$. If the selected records strictly to each side of $t$ have weight at least $Q>0$, the family can be pierced on $x=t$ with at most $4U/Q$ points.

*Proof.* Let $Y_K$ be the upper endpoint ordinate at the cut, $J_K=[b_K(t),Y_K]$, $H_K=|J_K|$ and $z_i=L_i(t)$. A selected record with $h_i=y_i-b_K(x_i)$ satisfies $|\gamma_i-b_K'|\le h_i/(100w)$. Joining its start to the opposite base endpoint gives $H_K\ge0.99h_i$. In particular
$$
  b_K(t)\le z_i\le Y_K+H_K/40,\qquad
       |\gamma_i-\gamma_j|\le H_K/(40w)                              \tag{1}
$$
for selected records. For a left and a right start with $z_i,z_j>Y_K$, interpolation between the starts gives
$$
 \gamma_i-\gamma_j\ge {z_i-Y_K\over t-x_i}+{z_j-Y_K\over x_j-t}
                         \ge {z_i-Y_K\over w}.                       \tag{2}
$$

Take a subfamily with disjoint $J_K$. At most $2U/Q$ members have selected weight at least $Q/2$ with $z_i\in J_K$. For the others keep only selected records with $z_i>Y_K$. The retained weight is at least $Q/2$ on each side. Initially each record is a component. Process the remaining sets from top to bottom, joining all components touched by their retained records.

Immediately before processing $K$, no component contains both a retained left record $i$ and a retained right record $j$ of $K$. Otherwise take a shortest path from $i$ to $j$ through previous sets $K_1,\ldots,K_m$, each step joining two records retained in that set. The sets are distinct. With $D=\max_\nu Y_{K_\nu}-Y_K$ we have $\sum_\nu H_{K_\nu}\le D$ by disjointness. The first top is below $z_i$. Consecutive sets share a retained record $a$, so
$$
 Y_{K_{\nu+1}}<z_a\le Y_{K_\nu}+H_{K_\nu}/40.
$$
Summing up to the highest top gives $D\le z_i-Y_K+D/40$. By (1) the slope change along the whole path is at most $D/(40w)\le (z_i-Y_K)/(39w)$, contradicting (2).

Truncate each component weight at $Q/2$ and sum. Each join reduces this sum by at least $Q/2$, since the two disjoint collections of touched components each have truncated sum at least $Q/2$. The initial sum is at most $U$. This counts at most $2U/Q$ further members. Greedy interval piercing at the smallest remaining upper endpoint proves the lemma. $\square$

## 3. A distribution of partitions shared by all cuts

We first recall the elementary quadratic bound $f_2(D)=O(D^2)$ for $D\ge1$. For $N$ equal copies with threshold $k_0=\lceil N/D\rceil$, recursively bisect in horizontal order, stopping below $k_0/2$. At depth $j$ set $a_j=k_0(1-2^{-1/4})2^{-j/4}/4$. On each dividing line take every $\lfloor a_j^2\rfloor$-th crossing of segments connecting the two children, with multiplicities, ordered by height. Take $N$ sufficiently large that all used $a_j\ge2$. If each child has at least $a_j$ selected labels the section is hit. Otherwise follow a heavier child, losing in all at most $\sum_j a_j=k_0/4$, so some split must succeed. At depth $j$ the cost is $O(2^j(N2^{-j}/a_j)^2)$, summable to $O(D^2)$.

**Lemma 3.** In a bounded horizontal coordinate interval consider a vertical slab with $N\ge r^2$ labels of distinct abscissae, subdivided into $s\le r$ vertical strips by lines avoiding the labels. Fix finitely many candidate nonvertical base lines avoiding these labels. There are $O(r^2)$ guards and a single distribution of partitions into groups of size at most $\lceil N/r^2\rceil$ within individual strips. Every convex set missing the guards and containing a whole candidate base across the slab meets $O(r)$ groups in expectation.

*Proof.* Enclose the labels and base segments in a rectangle bounded by the slab sides. For any probability on the candidates sample $r$ lines independently with replacement. Use their arrangement with the strip boundaries, ignoring duplicate lines. In each open cell order its points horizontally. Put a vertical wall just after every $b=\lceil N/r^2\rceil$-th point with phase uniform in $\{1,\ldots,b\}$. Choose potential wall positions in advance by moving each abscissa slightly to the right, preserving all candidate sides at its original height, crossing no other abscissa or strip boundary and avoiding all proper candidate intersection abscissae. Each wall goes from the cell bottom to the cell top.

At a potential wall, order the candidate lines on each side of the given height by distance. The expected mass strictly before the first sampled position on each side is at most $1/(r+1)$, since the probability of missing a fixed prefix of mass at least $u$ is at most $(1-u)^r$. Conditional on the lines the wall is present with probability $1/b$. Hence the expected probability-weighted number of crossings of open walls is at most $2N/(b(r+1))\le2r$. The finite list of possible partitions with walls is independent of the probability. By finite minimax there is a common distribution with expected crossing count at most $2r$ for each candidate. Approximate by rational weights with bound $3r$.

Count arrangement intersections with multiplicities, including the rectangle boundary, and both endpoints of all new walls. Their total is $O(r^2)$. For any convex set as in the statement the number of groups met is bounded by $1+O(r)$ plus the open wall crossings of its base and the counted vertices in the set. Indeed, insert the old lines one by one. The cells gained at one insertion are bounded by one plus the earlier intersections on its trace in the set. A wall that further increases the count meets the set. Vertical convexity between that meeting point and the base at the same abscissa gives either an open wall crossing by the base or a wall endpoint in the set.

Apply the quadratic bound to the expected counting measure of the vertices with threshold $r$, by rational replication. If the total is below $r$ use no guards. This costs $O(r^2)$ and completes the proof. $\square$

## 4. Excluding a short list of distance bins

We give the horizontal concentration argument to keep track of the number of distance bins independently of coordinate precision. For $s>0$ write $[s]=\lfloor\log_2 s\rfloor$.

**Lemma 4.** Fix $M\ge2$ indexed lines $a_i x+b_i$ and a constant $0<\xi<1$. For each index there are three lists $X_i,D_i,B_i$ of $O_\xi(\log M)$ integers. At any point $(x,y)$ with $x>0$ write
$$
  z_i=a_i,\quad w_i=(y-b_i)/x,\quad h_i=y-a_ix-b_i,\quad
  d_i=h_i/x .
$$
Use only $h_i>0$ with $[x]\notin X_i$.

1. A subfamily with $|z_i-z_j|>128\max(d_i,d_j)$ for every distinct pair has size $O_\xi(M^\xi)$.
2. If also $[d_i]\notin D_i$ and $[h_i]\notin B_i$, the same bound holds for pairwise disjoint $[z_i,w_i]$.

*Proof.* We need a binary tree estimate. For $\alpha\in(0,1)$ there is $C_\alpha$ such that for any two probability vectors $p,q$ on two children,
$$
 \sum_{b=0}^1(p_bq_b)^\alpha
  \exp\big(-C_\alpha\log(1/p_b)\log(1/q_b)\big)\le1,                 \tag{3}
$$
with zero terms interpreted by continuity. Put $e=\min(1/8,\alpha/2)$. If both coordinates on one child are at least $1-e$, let $v$ be the larger probability on the other. The first term is at most $1-\alpha v$, the other at most $v^2$ for $C_\alpha\log(1/e)\ge2$. Otherwise each child has a probability below $1-e$. Choose $0<\eta<e$ with $\eta^\alpha<\alpha e/2$. If a probability exceeds $1-\eta$ its child contributes at most $1-\alpha e$ and the other at most $\eta^\alpha$. In the remaining case take $C_\alpha\log^2(1/(1-\eta))\ge\log2$.

For two measures each of mass at most $M$ on the same binary tree, let $S$ be the path sum of the products of their two logarithmic mass drops at each step. Multiplying (3) down the tree gives
$$
                \sum \exp(-C_\alpha S)\le M^{2\alpha}               \tag{4}
$$
over any antichain of nodes each carrying at least one unit of each measure.

Write $\mu,\nu$ for the counting measures on the slopes and intercepts, respectively, and $\nu'$ for the image of $\nu$ under $b\mapsto(y-b)/x$. For a unit or larger atom $z$ of a measure $\sigma$ put
$$
 A_{\sigma,z}^{(b)}(j)
    =\log{\sigma([z-2^{j+2},z+2^{j+2}])\over
               \sigma([z-2^{j-b-1},z+2^{j-b-1}])}.
$$
Its sum over integral $j$ is at most $(b+3)\log M$ by telescoping. Define
$$
 E_i(k)=4\sum_{t\ge1}2^{-t}\sum_j
       A_{\mu,a_i}^{(t+1)}(j) A_{\nu,b_i}^{(t+2)}(j+k+1).
$$
Summing first over $k$ and then over $j$ gives $\sum_k E_i(k)=O(\log^2 M)$. Set $\alpha=\xi/8$, $\kappa=\xi/(32 C_\alpha)$ and exclude in $X_i$ those $k$ with $E_i(k)>\kappa\log M$.

To see the role of this sum, use a finite range of dyadic lengths with a common shift uniform over the largest period. At the step to cells of length $2^j$, take the logarithmic mass drop for the atom $z_i$ under $\mu$ and for $w_i$ under $\nu'$, each on its own path. If the smaller distance to a cell boundary lies in $[2^{j-t-1},2^{j-t})$, the two drops are bounded by the two $A$ terms above for $k=[x]$. Indeed each parent fits inside its outer centered interval and each child contains the inner interval, converting the second coordinate back by the scale factor $x$. The event has probability at most $4\cdot 2^{-t}$. Thus the expected sum of products is at most $E_i(k)$.

For a separated family select a length in $[16d_i,32d_i)$ for each interval. Take the largest length of the tree greater than sixteen times the span of all endpoints and include all selected lengths. With probability at least $15/16$ the endpoints have a common root. Each interval fits in a cell of its own selected length with probability at least $15/16$. For each index the sum of products is at most $8\kappa\log M$ except with probability at most $1/8$. Some shift therefore retains at least three quarters of the family satisfying all three requirements. Their cells form an antichain by separation. The two paths coincide through each such cell. By (4) the retained size is at most $M^{2\alpha+8C_\alpha\kappa}=M^{\xi/2}$.

For the second claim exclude in $D_i$ the indices $j$ where the $\mu$-mass about $a_i$ at radius $2^{j+22}$ is at least twice that at radius $2^{j-15}$. Use $\nu,b_i$ for $B_i$. Each list has at most $37\log_2 M$ entries. Off these lists the mass at radius $2^{20}d_i$ is less than twice the mass at radius $2^{-14}d_i$, for $\mu$ at $z_i$ and $\nu'$ at $w_i$.

Enlarge each disjoint interval to the ball of radius $256d_i$ about $z_i$. At any point $v$ only constantly many enlargements from a single length bin can overlap. Separate the bins modulo 26 and take one representative per occupied bin through $v$, in decreasing length order. For consecutive representatives $i,j$ we have $d_j\le2^{-25}d_i$. The ball about $v$ of radius $2^{18}d_i$ contains both small endpoint balls and is contained in both large ones. The next such ball misses the small ball at the endpoint of $i$ farther from the interval $j$, since their intervals are disjoint. Hence at least one measure on these nested balls drops by a factor of two. Their product decreases from at most $M^2$ to at least one. This proves depth $O(\log M)$ for the enlargements. Color them greedily by left endpoints into that many disjoint families. Each color satisfies separation, so the first estimate with its spare exponent proves the second claim. $\square$

## 5. Horizontal concentration

**Lemma 5.** Given $N$ labels of positive, distinct abscissae in general position and a threshold $1\le K\le N$, put $R_0=\max(2,N/K)$. There are $O(R_0^{5/4})$ points such that, in every missed compact convex set, all but fewer than $K$ contained labels occupy $O(\log(2R_0))$ dyadic abscissa bins.

*Proof.* We may assume $K$ is larger than a sufficiently large constant times $\log(2R_0)$, since otherwise the whole input suffices. Put $B=\lceil C\log(2R_0)\rceil$ for a sufficiently large constant, $q=\lfloor K/B\rfloor$. It suffices to hit the hull of every $K$-selection with at most $q$ labels per bin. Indeed, if the sum of counts clipped at $q$ is smaller than $K$, the bins containing at least $q$ labels number at most $K/q$ and all other bins contribute fewer than $K$ labels.

Join the extreme selected labels. After reflecting if necessary at least $K/3$ selected labels lie strictly above this base. We can replace the base by one of $M=O(R_0^2\log^2(2R_0))$ fixed graphs while retaining downward segments from at least $K/20$ labels to that graph inside the hull. To see this, dualize each label to the line $ax+b=y$ in the parameter plane. Take a strong net of $O(R_0\log(2R_0))$ labels hitting each open triangle crossed by at least $K/100$ dual lines. This range space has bounded VC dimension by the signs at three vertices. Triangulate the arrangement of the sampled lines in a box containing all possible base parameters. For a closed triangle containing the base parameter, discard labels whose dual lines cross its interior. For each remaining upper label all three vertex graphs are at or below it there, and some vertex graph is at least as high as the base. Choose a common vertex by counting. Equality loses at most two labels by general position. All triangle vertices form the required list, which may be padded to size two.

Apply Lemma 4 with $\xi=1/32$ in the original coordinates and after $(x,y)\mapsto(1/x,y/x)$, which maps segments to segments in the positive half-plane. In the latter chart slopes and intercepts exchange roles and heights become $h_i/x$. Exclude both horizontal lists for the chosen index, converting each reciprocal bin into at most two original bins. For sufficiently large $C$ the cap $q$ loses at most $K/40$ labels.

We use balanced search trees on each parameter list. For a stored parameter and any real query, their two search paths of length $O(\log(2M))$ meet at a key between the values, allowing equality. Use the first separating or terminating comparison.

For labels off both remaining lists $D_i,B_i$, pierce the eligible slope intervals at each label by the minimum-right-endpoint rule in Lemma 4. This takes $O(M^\xi)$ keys per label. For a chosen slope $a$ put $b=y-ax$. Whenever this key pierces an interval for $i$, both $a\ge a_i$ and $b\ge b_i$. Register all pairs of search path keys for $a,b$ at the label. Some registered pair lies on the two paths for $a_i,b_i$ with each coordinate between its two values. Its graph at the label lies between the chosen baseline and the label because $x>0$. If at least $K/80$ labels are in this case, a common pair works for $\Omega(K/\log^2(2M))$ labels. On each registered graph take every corresponding threshold number of registered abscissae in their sorted order. Convexity gives a hit. Round positive thresholds up, using sufficiently small absolute factors throughout.

Otherwise at least $\Omega(K/\log(2M))$ labels have positive heights in one bin $[A,2A)$ in one of the two charts. At each label in that chart scan eligible indices in increasing $d_i$, keeping an index if its slope differs from all retained slopes by more than $128d_i$. Lemma 4 bounds the retained number by $O(M^\xi)$. Register the slope search paths of these indices. For every eligible index $i$ there is a registered key $a$ on its own slope path with $|a-a_i|\le128d_i$. Thus for $\Omega(K/\log^2(2M))$ labels we can fix a single $a$ and have $|y-ax-b_i|\le129h_i$. Subdivide the resulting interval of length $516A$ into a constant number of intervals of length $A$. Some $D=\Omega(K/\log^2(2M))$ labels lie in one subinterval and carry downward segments of length $A$ in the hull.

For any $N'$ labels registered to one slope, this last condition can be pierced for all heights $A$ at cost $O((N'/D)\log^2(2N'/D))$ when $N'\ge D$. Sort by $y-ax$ and bisect by rank down to leaves of size at most $D/2$, using all labels if $D\le3$. At each internal node project the right child's abscissae to the graph of the left child's largest sorted value in these coordinates. Take every $\lceil D/(2h)\rceil$-th projection in horizontal order for tree height $h$. Follow the first selected label to its leaf. At least $D/2$ others belong to right siblings on that path. Some sibling supplies the threshold and the chosen graph is reached by the downward segments there. The horizontal span in the sheared chart lies in the hull. All projections have positive abscissa, permitting the inverse transformation.

The registration totals are $O(N M^\xi\log^2(2M))$ in the first case and $O(N M^\xi\log(2M))$ in the second. Deduplicate each list, so its size is at most $N$. Summing the costs gives $O(R_0 M^\xi\log^6(2MR_0))=O(R_0^{5/4})$. $\square$

## 6. Capping the contribution at a start

Consider one bounded slab $\ell<x<b$, with $s\ge2$ ordered strips. Fix the common distribution of Lemma 3. For each pair $i=(u,v)$, ordered by $x_u<x_v$, let $\rho_i$ be its probability of belonging to one group. Take $u$ as its start and the line through the two labels as $L_i$. Ignore zero weights. Write $U=\sum_i\rho_i$.

Suppose every hull to be pierced contains a base $pq$ with $x_p<\ell<b<x_q$, selects at least $\delta k$ labels above it inside the slab and selects at most $k/(CT)$ per strip. Assume the expected number of groups met is at most $C_0r$, and every triangle in the hull contains fewer than $h=\eta k/r$ input labels. Here $\delta>0,C_0\ge1$ are fixed, $C$ is sufficiently large, $\eta$ sufficiently small and $k/r$ sufficiently large in terms of them.

**Lemma 6.** With $L=\lceil\log_2 s\rceil$, the cost of piercing all these hulls is
$$
                 O_{\delta,C_0}\left(R^{5/4}
                        +{U r T L^2\over k^2}\right).
$$

*Proof.* On the left half of the slab subdivide every dyadic bin of $x-\ell$ into 128 equal intervals, clipping to that half. Do the same for $b-x$ on the right. Assign endpoints uniquely and take closures when using Lemma 2. Every resulting interval can be extended by 100 lengths in each direction inside the slab. Apply Lemma 5 to the two distance coordinates on the slab with threshold $\lceil\delta k/8\rceil$, omitting vacuous families. At cost $O_\delta(R^{5/4})$ each missed hull has at least $\delta k/2$ selected labels in at most $A T$ intervals, for a fixed $A$. Retain just these labels.

Fix a hull and a realization of the groups. A pair of retained labels passes if its line dominates the base on $[x_p,x_q]$. Failure at $x_q$ puts $v$ inside the triangle $puq$, and failure at $x_p$ puts $u$ inside $pvq$. Thus among $m$ retained labels in a group at most $2hm$ pairs fail. Put $D=\delta k/(8C_0 r)$ and require $D\ge8$, $h\le D/16$. Use groups with $m\ge D$. Each has at least $m^2/4$ passing pairs. Give each such pair weight $D/m$, at most one. A single start supplies at most $D$ and a used group supplies at least $mD/4$. Smaller groups contain at most $DC_0r=\delta k/8$ retained labels in expectation.

Averaging therefore gives total weight at least $\delta kD/16$ with every record bounded by its fixed weight $\rho_i$, and each start still supplying at most $D$. Some interval has weight at least $W=\delta kD/(16AT)$ from starts. The cap per strip gives at most $W/4$ there for $C\ge64A/\delta$.

Bisect the ordered strips by count. Considering just the starts in the chosen interval, descend at each split to a heavier child. The terminal leaf has at most $W/4$. Hence at some split each child supplies at least $W/(2L)$. The splitting abscissa lies inside the interval.

Apply Lemma 2 separately to each interval and each such split using all records starting in the interval and the node, with the original weights $\rho_i$. For every hull assigned there, the passing records supply the required base inequalities throughout the extension, and their original weight on each side is sufficient. Each record is charged in only one horizontal interval and at most $L$ nodes. The total additional cost is at most $8UL^2/W$. $\square$

## 7. The recurrence

Choose large constants $B,C,M$ in this order. Subdivide into $B$ bounded vertical slabs of balanced population and then into $s$ balanced strips per slab. Use
$$
 s=2^{\lceil\log_2(MT^3)\rceil},\quad
 r=\lceil\sqrt R\,H\rceil,\quad h=\eta k/r .
$$
For sufficiently large $R$ we have $s\le r$. Replication gives at least $r^2$ labels per slab and arbitrarily large $k/r$. Recurse if a selection has $k/100$ or more labels in one slab, or $k/(CT)$ or more in one strip. A strong triangle net at cost $O_\eta(RrT)$ ensures the triangle hypothesis of Lemma 6 for missed hulls.

In the middle half of the selected labels in horizontal order, some slab contains at least $k/(3B)$ labels. Since no slab contains $k/100$ selected labels, there are selected endpoints on both sides outside that slab. The line joining them has at least $\delta k$ selected labels on one side inside the slab, where $\delta=1/(6B)$. Handle both orientations. Use Lemma 3 with all possible base lines and add its guards. For a slab of $N$ labels,
$$
             U\le N\lceil N/r^2\rceil/2\le n^2/r^2.
$$
Apply Lemma 6. Its constants determine $C,\eta$ once $B$ is fixed. Since $\log s=O_M(H)$, the total nonrecursive cost for fixed constants is
$$
 O\left(RrT+r^2+R^{5/4}+{R^2 T H^2\over r}\right)
                    = O(R^{3/2} T H).
$$

For equal weights the two recursive terms use $B$ calls at parameter $200R/B$ and $Bs$ calls at parameter $2CTR/(Bs)$, allowing for rounding. Relative to $R^{3/2}TH$ the coefficients are at most $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$. Choose $B$ and then $M$ after $C$ so that each is below one quarter. The parameters at least halve for large $R$. The elementary quadratic bound at bounded parameters completes the induction. Approximate real weights by rational weights within total variation $1/(2R)$ and use the equal-weight result at $2R$. This proves Theorem 1. $\square$
