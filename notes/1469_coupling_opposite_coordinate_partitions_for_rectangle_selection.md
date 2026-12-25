# 1469　让一个刺点分布同时读出反向细分表内的两轴分位

2026-12-25 UTC · 手册第 2 问 · [位逆序中的两轴混用](1468_why_independent_reversed_tags_do_not_separate_rectangle_depths.md#main) · [坐标熵](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#main) · [English proof](#english)

<a id="main"></a>

## 1　分布不必有坐标独立性

给有限目标表 $\nu$。沿第一轴取连续分块 $\mathcal X_j$，随 $j=1,\ldots,d$ 逐层细分。第二轴的 $\mathcal Y_j$ 逐层合并。再取 $\mathcal X_{d+1},\mathcal Y_0$ 为单坐标分割。在第 $j$ 层的格 $C=I\times J$ 内，横孩子用 $\mathcal X_{j+1}$ 切 $I$，纵孩子用 $\mathcal Y_{j-1}$ 切 $J$。

**引理。** 存在一份两轴边缘与 $\nu$ 相同的概率 $\lambda$。任取一层一格，任取这个格子最左若干横孩子的并 $A$ 和最下若干纵孩子的并 $B$，都有
$$
                           \lambda(A\cap B)=\min(\nu(A),\nu(B)).
$$
这里把孩子看作格内的矩形条。可以在每一格内单独选择横、纵从哪端开始。

做法是在每一层的每个格内按同一分位数耦合进来点的纵孩子与出去点的横孩子。最后取终点的横坐标、起点的纵坐标。早于本层的更新碰不到这里的纵孩子边界，晚于本层的更新碰不到横孩子边界。这也是[前一构造](1468_why_independent_reversed_tags_do_not_separate_rectangle_depths.md#main)中两轴来自不同目标的现象能够利用的原因。

## 2　矩形选择

用 $\mu$ 表示起点概率，取坐标均不减的边，权不超过两端质量的乘积，总和 $\alpha$，闭矩形最大覆盖权 $D$。设每个起点 $p$ 的允许目标由至多 $c_p$ 个格覆盖，这些格均在 $p$ 的右上闭象限内。只需覆盖实际用到的目标。每格的每个横孩子和纵孩子中的目标能分成至多 $b$ 条两坐标不减的链。则
$$
                       D\ge\frac{\alpha^2}
                                      {16(1+b)\sum_p\mu_p c_p}.
$$
格可以处在不同层。若每个孩子内只有一个目标，允许格内有任意多子格、任意缺项和任意目标概率。若 $c_p=O(1+\log(1/\mu_x\{p_x\}))$ 且 $b=O(1)$，就得到单端熵界。一般输入尚缺这样的覆盖或其他估计。

<a id="english"></a>

# Coupling opposite coordinate partitions for rectangle selection

**Abstract.** For one axis take successively finer partitions and for the other take successively coarser partitions. A single probability measure realizes the smaller of two specified marginal prefix masses in every cell simultaneously. We use it to bound the depth of rectangles in terms of the average number of cells needed by a source. This permits singular target probabilities and arbitrary omissions of pairs.

## 1. Simultaneous coupling

Let $\nu$ be a probability on a finite product of two linearly ordered subsets of the real line. Zero entries are permitted. Use interval partitions $\mathcal X_j,\mathcal Y_j$ of the respective coordinate sets for $1\le j\le d$. As $j$ increases the first partition refines and the second coarsens, allowing equality. Take $\mathcal X_{d+1}$ and $\mathcal Y_0$ to be partitions into single coordinate values. A level $j$ cell is $C=I\times J$ with $I\in\mathcal X_j$, $J\in\mathcal Y_j$. Inside it call the strips given by $\mathcal X_{j+1}$ its horizontal-coordinate children and those given by $\mathcal Y_{j-1}$ its vertical-coordinate children.

**Theorem 1.** Prescribe at each cell an order of each of these two child lists. There is a probability $\lambda$ with the same two one-dimensional marginals as $\nu$ such that for every cell and every two initial segments of its two lists, with unions of strips $A,B$,
$$
                         \lambda(A\cap B)=\min(\nu(A),\nu(B)).         \tag{1}
$$

*Proof.* Start with $Z_0\sim\nu$. At step $j$ stay within the level $j$ cell of the current point. In a cell of positive mass couple the incoming and outgoing points, each of conditional law $\nu|C/\nu(C)$, by a uniform parameter on $[0,\nu(C))$. For the incoming point use intervals of lengths equal to its point masses under $\nu$ in the given order of vertical-coordinate children, breaking ties arbitrarily. For the outgoing point use the same uniform parameter in the order of horizontal-coordinate children. This specifies a joint law and hence a transition given the incoming point. Apply it to $Z_{j-1}$ to obtain $Z_j$. Every intermediate point has law $\nu$.

Write $Z_j=(X_j,Y_j)$ and let $\lambda$ be the law of $(X_d,Y_0)$. At step $j$ the final first coordinate lies in the same $\mathcal X_{j+1}$ block as $X_j$, since all later steps preserve this block. The initial second coordinate is in the same $\mathcal Y_{j-1}$ block as $Y_{j-1}$, since all earlier steps preserve that block. Thus the output pair lies in exactly the cell of the transition. Within that cell the two initial-segment events are the two initial intervals of lengths $\nu(A)$ and $\nu(B)$ of the common parameter. Their intersection proves (1). $\square$

There is no product hypothesis on $\nu$. The output need not belong to the support of $\nu$. It preserves the mass of every cell of every level.

## 2. Rectangles with a cell cover

Let a finite source list have probability $\mu$. Assign weights $0\le w_{pz}\le\mu_p\nu_z$ to pairs, with positive weights only for $p\le z$ in both coordinates. Let $\alpha=\sum_{p,z} w_{pz}>0$, and write $D$ for the maximum total weight of the closed rectangles $[p,z]_\Box$ through one point.

For each $p$ choose a family of $c_p$ cells from the above partitions. Every chosen cell must lie in the closed upper-right quadrant of $p$. It suffices to require this of the product of the two coordinate projections of its support under $\nu$, since the transition never leaves those projections. Each $z$ paired with $p$ at positive weight must lie in at least one such cell. No disjointness is required. Suppose within each child of either kind of any used cell its target support can be partitioned into at most $b$ chains for the coordinatewise partial order. Assume $b\ge1$.

**Theorem 2.** With $L=\sum_p\mu_p c_p$,
$$
                            D\ge\frac{\alpha^2}{16(1+b)L}.           \tag{2}
$$

*Proof.* Use the increasing orders in Theorem 1. Set $\theta=(\nu+\lambda)/2$. For a fixed $p$ and one of its cells, call $z$ bad if $\theta([p,z]_\Box)<\delta$. The unions of the children strictly preceding the two children containing $z$ have intersection inside $[p,z]_\Box$ on the output support. By (1) at least one of these unions has $\nu$-mass less than $2\delta$.

For the first list, all children with preceding total less than $2\delta$ have combined mass less than $2\delta$ except possibly their last child. In that last child, on each of the at most $b$ chains, the final bad point in increasing order has all preceding members of that chain inside its rectangle, including itself. As $\nu([p,z]_\Box)<2\delta$, at most $2b\delta$ bad mass comes from this child. The second list gives the same estimate. Thus the bad mass per cell is at most $4(1+b)\delta$.

Summing over the chosen cells and using the pair capacities, at most $4(1+b)\delta L$ pair weight is bad. Integrating the depth against $\theta$ gives
$$
                         D\ge\delta(\alpha-4(1+b)\delta L).
$$
Choose $\delta=\alpha/(8(1+b)L)$. $\square$

In particular, $b=O(1)$ and $c_p=O(1+\log_2(1/\mu_x\{p_x\}))$ suffice for the [one-sided entropy estimate](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#english). The four coordinate orientations can also be treated separately, retaining one carrying at least a quarter of the total weight.

## 3. Correlated tags

Use the mixed radix coordinates of the [tagged bit-reversal construction](1468_why_independent_reversed_tags_do_not_separate_rectangle_depths.md#english), permitting arbitrary dependence of the tags and words, and arbitrary erasures or reductions of pair weights. At level $j$ use the first-coordinate prefix through the word of block $j$ and the analogous second-coordinate prefix through that word in the reverse block order. These are the required opposite partitions.

On the target support a cell fixes all data except the tag of its active block. Each child in either list fixes that tag as well, hence has at most one target. A source of type $j$ has at most $\ell_j$ eligible cells, one for each possible flipped bit, and the whole product of the two projected supports of each such cell is above the source. Therefore if $w_j$ is the total source probability of type $j$,
$$
                            D\ge \frac{\alpha^2}{32\sum_j w_j\ell_j}. \tag{3}
$$
Here the distribution within each source type is arbitrary. In particular for $\ell_j=2^j$ and $w_j=2^{-j}/J$ the factor in the denominator is bounded independently of $J$, even after changing the law of the targets. For the full uniform construction the estimate is sharp up to a constant by (1) of the tagged construction.

The cell cover is an additional condition. The general one-sided estimate for arbitrary plane probabilities does not follow from (2) alone.
