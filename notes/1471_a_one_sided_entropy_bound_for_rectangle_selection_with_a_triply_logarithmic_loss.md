# 1471　一般矩形选择的单端坐标熵界，仅余密度的三重对数

2026-12-25 UTC · 手册第 2 问 · [密度界](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#main) · [双端熵](1451_a_coordinate_entropy_bound_for_rectangle_selection.md#main) · [单端问题](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#main) · [增量引理](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论

设 $\mu,\nu$ 为平面上两份有限概率表。每对 $p,z$ 的权重在 $0$ 与 $\mu_p\nu_z$ 之间，总权为 $\alpha>0$。以此二点为对角点的闭轴平行矩形的最大覆盖权记为 $D$。所有对数取二进。令
$$
              H=1+H(\mu_x),\qquad J=\lceil\log\log(8/\alpha)\rceil .
$$
则无须对 $\nu$ 加任何假设，有绝对常数 $c>0$ 使
$$
                       D\ge\frac{c\alpha^2}{H\log(2J)} .
$$
两份表及两轴均可互换。用[双端熵](1451_a_coordinate_entropy_bound_for_rectangle_selection.md)或[只看密度的估计](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md)更合算时仍可使用它们。这里把分开处理横坐标各类所得的 $J$ 降到 $\log(2J)$。能否进一步换成常数仍然开放。

## 2　两轴的分层

取坐标均增加的一个方向。令 $\lambda=\sqrt D$，第 $j$ 层横分割把原子概率至少 $2^{-2^j}$ 的各个起点横坐标分别独立成块，其余按间隙成块。让每对在两端首次分开的层 $j$ 收费。该层可能作为起点的总质量 $m_j$ 满足 $\sum 2^j m_j=O(H)$。到 $J$ 仍未分开的边用密度界。

纵分割从目标表等质量的约 $\lambda$ 大小的块开始，第 $k$ 层合并到约 $\lambda 2^{4\cdot 2^k}$，到一为止。初始同块边总权 $O(\lambda)$。横层 $j$ 的边若在纵层 $j$ 仍未合并，只需逐个横块与纵分界交点计费，合计也是 $O(\lambda)$。余下每对有两个指标，横向首分层 $j$ 和纵向首合层 $k$，其中 $1\le k\le j$。将起点右移到本横块的下一块之首，上移到旧纵块的下一块之首。矩形只会缩小，且每一固定 $(j,k)$ 上移动位置只依赖起点。

## 3　相加时如何省去一重对数

固定差 $r=j-k$。按 $k$ 增加的顺序用[纵向最大值](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md)。在每步将中间函数 $F$ 等宽分成 $K_k=\min(J,2^{\lfloor k/4\rfloor})$ 档。两端不同档的边用一维估计。同档内再按终点增量的二进数量级分组，最低一档包括至多 $D/K_k$ 的所有增量。在每个小组内，增量引理和矩形密度界共同限制边权。纵块质量的选择保证局部密度代价只需 $O(2^k+j)$。

各组的终点分散在至多 $O(\log(2J))$ 个增量档，且同一终点沿这条序列的增量合计至多 $D$。该差值下主项合计至多
$$
                O\left(\sqrt{D\log(2J)\sum_{j-k=r}(2^k+j)m_j}\right).
$$
根号下的和至多 $O((r+1)2^{-r}H)$，故对差值再相加仍收敛。完整证明如下。

<a id="english"></a>

# A one-sided coordinate entropy bound for rectangle selection with a triply logarithmic loss

**Abstract.** Let two finite planar probabilities supply pairs of total weight $\alpha$, with each weight at most the product of the endpoint masses. The maximum depth of their axis-parallel rectangles is at least a constant times $\alpha^2$ divided by one plus the entropy of one horizontal coordinate, with an additional factor of order $\log\log\log(1/\alpha)$ in the denominator. The other endpoint distribution is arbitrary. The proof uses opposite interval partitions and increments of a vertical maximum.

## 1. Statement and starting estimate

All logarithms are binary. For finite probabilities $\mu,\nu$ and pair weights $0\le w_{pz}\le\mu_p\nu_z$, let $\alpha=\sum w_{pz}>0$ and
$$
           D=\max_u\sum_{p,z:\ u\in B(p,z)}w_{pz},
                 \quad H=1+H(\mu_x),\quad
                 J=\lceil\log\log(8/\alpha)\rceil .
$$
The closed box $B(p,z)$ uses $p,z$ as opposite corners in either order. Entropy refers to the horizontal marginal, grouping equal abscissae.

**Theorem 1.** There is an absolute constant $c>0$ such that
$$
                        D\ge c\,\frac{\alpha^2}{H\log(2J)}.         \tag{1}
$$
Either coordinate of either list can be used.

We use the [density estimate for rectangles](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#english), obtained from the [crossing family argument](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md#english). For source and target masses $a,b$ and total pair weight $e>0$ under the product capacities, maximum depth $D'$ satisfies
$$
                     e^2\le C D'ab\log(8ab/e).                      \tag{2}
$$
This follows by normalizing the two measures. We also use [the two elementary lemmas on vertical maxima](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#english).

Take a coordinate orientation carrying at least a quarter of the weight, reflecting axes as needed, and use only these pairs. We keep $\alpha$ for the original total and $D$ for the original depth bound. For the chosen orientation we may work with $p_x<z_x$ and $p_y<z_y$. Within any coordinate tie put the sources before the targets, retaining all equal source abscissae as a single coordinate. This keeps $H$ unchanged. Any common point of a family of the resulting boxes gives a common point before tie breaking, by collapsing coordinates. In particular the new depth does not exceed $D$. We need only the grid of the finite endpoint coordinates.

## 2. Separation in one coordinate and merging in the other

Put $L_j=2^j$ and $\lambda=\sqrt D$. Let $\mathcal X_0$ have just one block. For $1\le j\le J$ put each source abscissa of marginal mass at least $2^{-L_j}$ in a singleton block and make each remaining nonempty gap a block. The partitions refine. Their block counts are at most $2^{L_j+1}+1$. Assign each pair to the first $j$ at which the two abscissae separate.

Pairs still unassigned have sources at abscissae of mass below $2^{-L_J}$. These sources together have mass at most $H/L_J$. If the unassigned weight is at least $\alpha/8$, apply (2) to these sources and the entire target list. Since $\log(64/\alpha)=O(L_J)$, this gives $\alpha^2=O(DH)$, as required. We may therefore assume at least $\alpha/8$ was assigned.

Let $m_1=1$, and let $m_j$ for $j>1$ be the total mass of sources at abscissae of marginal mass below $2^{-L_{j-1}}$. At step $j$ all assigned sources belong to this list. We have
$$
                              \sum_{j=1}^J L_j m_j\le 4H.           \tag{3}
$$
Indeed each abscissa of mass $p>0$ is charged $2$ and a geometric sum of terms $L_j<2\log(1/p)$.

Take a dyadic power $\lambda_0$ in $[\lambda,2\lambda)$, at most one. The target ordinate order is divided into consecutive blocks $\mathcal Y_0$ of target mass $\lambda_0$. This is exact by splitting a target label at a division into consecutive copies and splitting its incident weights proportionally. Ties can again be separated and then collapsed. Extend to the entire ordinate grid by placing the cuts between the prescribed consecutive target pieces. Include the two outer tails. For $1\le k\le J$ merge consecutive blocks to target mass
$$
                          b_k=\min(1,\lambda_0 2^{4L_k})
$$
per block, giving nested $\mathcal Y_k$.

Pairs in a common $\mathcal Y_0$ block have total weight at most $\lambda_0$, by summing the product bound over sources. Among pairs assigned to horizontal step $j$, those still separated in $\mathcal Y_j$ have total weight
$$
                    \le (2^{L_j+1}+1)(|\mathcal Y_j|-1)D .
$$
Indeed each rectangle contains the last abscissa of its source block in $\mathcal X_j$ at some boundary of $\mathcal Y_j$, using the first row of the next block. The sum over $j$ is $O(\lambda)$, since a nonzero term has $|\mathcal Y_j|=1/(\lambda_0 2^{4L_j})$.

Every remaining pair has a first merging level $1\le k\le j$ in its ordinate. Move its source to the first abscissa of the next $\mathcal X_j$ block and the first ordinate of the next $\mathcal Y_{k-1}$ block. These choices exist, do not pass the target, and depend only on the source at fixed $(j,k)$. Keep the original labels and masses. Each new rectangle lies in the original one and in a single cell of
$$
                               \mathcal X_{j-1}\times\mathcal Y_k .
$$
Its left and bottom boundaries are first elements of blocks of $\mathcal X_j$ and $\mathcal Y_{k-1}$, respectively.

## 3. One difference of the levels

Fix $r\ge0$. Process the layers $j=k+r$, $1\le k\le J-r$, in order of $k$. This is exactly the setting of the [increment estimate](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#english), with partitions $\mathcal X_{r+k}$ and $\mathcal Y_k$ indexed by $k$ starting at zero. Use all the shrunk rectangles for this difference when defining its functions $A_k,F_k,d_k$. In particular
$$
                   d_k\ge0,\qquad \sum_{k=1}^{J-r}d_k(z)\le D
                                     \quad\text{for every }z.       \tag{4}
$$

Within each cell divide $[0,D]$ into $K_k=\min(J,2^{\lfloor k/4\rfloor})$ equal intervals for $F_k$, assigning internal endpoints to the higher interval. The value $D$ belongs to the last interval. By Lemma 2 of the increment estimate, the layer weight with moved source and target in different intervals is at most
$$
                                 4 K_k\sqrt{D m_j}.                  \tag{5}
$$

Keep the other pairs within each cell and interval. Group the targets by $d_k(z)$, using the first group $d_k(z)\le D/K_k$ and then
$$
                   2^{l-1}D/K_k<d_k(z)\le 2^l D/K_k,
                            \qquad 1\le l\le\lceil\log K_k\rceil .
$$
Write $t_l=2^l D/K_k$, including $l=0$, and $n_{kl}$ for the mass of all targets in this increment group over the entire layer. By Lemma 1 of the increment estimate the depth in any fixed cell, interval and group is at most $3t_l$.

For such a piece let $a$ be the mass of the source list in the cell and interval, counting a source only once there, and $b$ the corresponding target mass in the specified group. The value $a$ can be reused for each $l$. We always have $b\le b_k$. If the pair weight $e$ of this piece satisfies
$$
                               e\le a\lambda 2^{-j},                 \tag{6}
$$
set it aside. At fixed $(j,k,l)$ this costs at most $m_j\lambda 2^{-j}$, by disjointness of the source lists over cells and intervals. Even summed over all $r,k,l$ the cost is $O(\lambda)$, since for each $j$ there are at most $j$ choices of $k$ and $O(1+j)$ choices of $l$.

Otherwise $\log(8ab/e)\le\log(8b_k 2^j/\lambda)=O(L_k+j)$ by the vertical mass bound. Estimate (2) gives $e\le C\sqrt{t_l ab(L_k+j)}$. Summing by Cauchy over cells and intervals, for fixed $k,l$ the resulting bound is
$$
                             C\sqrt{m_j(L_k+j)t_l n_{kl}}.          \tag{7}
$$

## 4. Summing the increments

Put $P_r=\sum_{k=1}^{J-r}m_{k+r}(L_k+k+r)$. First, (5) summed over $k$ is $O(\sqrt{DP_r})$ since $\sum_{k\ge1}K_k^2/L_k=O(1)$.

The bottom groups in (7) together cost $O(\sqrt{DP_r})$ by Cauchy, using $n_{k0}\le1$ and
$$
                            \sum_{k=1}^{J-r}1/K_k=O(1).
$$
Indeed before the cap the terms are geometrically summable, and the other terms sum to at most one. For the other groups,
$$
                     \sum_{k,l\ge1} t_l n_{kl}
                         \le 2\sum_z\nu_z\sum_k d_k(z)\le 2D,        \tag{8}
$$
with the sum taken over the indicated positive group indices at each $k$. Use (4) here for the same targets in all layers. By Cauchy on (7) the total for these groups is
$$
                                O(\sqrt{D P_r \log(2J)}),
$$
because each $k$ uses at most $\lceil\log J\rceil$ positive indices. Finally (3) implies
$$
                             P_r\le C(r+1)2^{-r}H.
$$
Indeed $L_k=2^{-r}L_{k+r}$ and $k+r\le(r+1)2^k$. The sum of $\sqrt{(r+1)2^{-r}}$ converges. Adding the bounds over $r$ and the discarded $O(\lambda)$ terms gives $\alpha/8\le C\sqrt{DH\log(2J)}$. This proves (1). $\square$

The factor $\log(2J)$ comes from reusing a source list for several positive increment groups in (7). The argument does not settle the [constant-loss version](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#english).
