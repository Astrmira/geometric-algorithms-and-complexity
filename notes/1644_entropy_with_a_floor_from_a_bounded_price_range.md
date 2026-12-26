# 1644　由有限价格比推出带下限的单端坐标熵界

2026-12-26 UTC · 手册第 2 问 · [纵向最大值](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main) · [前一版单端熵界](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main) · [双探针](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main) · [English proof](#english)

<a id="main"></a>
## 1　两个有限参数

每张表有两个平面概率列 $\mu,\nu$，允许同址标号。边权 $0\le w_{pz}\le\mu_p\nu_z$，总重 $\alpha>0$。以端点为对角的闭矩形的加权深度为 $S$，最大值为 $D$。对数以二为底，写
$$
                l_0(t)=t,\qquad l_{j+1}(t)=\log(2l_j(t)),\quad t\ge1 .
$$
以下上确界都与 $1$ 取较大值。

* 对整数 $s\ge2$，$\mathcal P(s)$ 是下式左端的上确界
$$
             {\alpha^2\over B(\log(8/\alpha)+u^{64})},
       \qquad B=\sum_z\nu_z b_z .                                      \tag{1}
$$
取遍 $2\le u\le s$ 的整数，以及只用 $p\le z$ 的边、正价格最大最小比至多 $2^u$ 且满足
$$
             S(z\wedge z')\le b_z+b_{z'}\qquad\text{对任意两个终点}
                                                                         \tag{2}
$$
的表。坐标最小值记为 $\wedge$，允许两个探针相同。由相交子族的两个终点极小坐标和[密度估计](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main)，$\mathcal P(s)\le C2^s$。固定幂 $64$ 只用来容纳后面的误差。

* 对整数 $M\ge2$，$\mathcal H(M)$ 是
$$
                  {\alpha^2\over D(1+H(\mu_x)+W/M)}                  \tag{3}
$$
的上确界，取遍 $W\ge1$、第一列横坐标取值数至多 $2^W$ 的表。$H$ 是比特熵。这里无需固定矩形方向。

**定理 1。** 存在绝对常数 $c,C$ 使
$$
 \begin{aligned}
   \mathcal H(M)&\le C\,\mathcal P(\lceil c l_2(M)\rceil),\\
   \alpha^2&\le C D(1+H(\mu_x))\,
                   \mathcal P(\lceil c l_3(1/\alpha)\rceil).
 \end{aligned}                                                        \tag{4}
$$
第二式没有坐标数限制。第一式中允许加上 $W/M$，使层数只取决于比例 $M$。这在[相反方向的网格](1645_opposite_grids_and_the_product_of_depth_and_coordinate_cost.md#main)中会用到。

## 2　选择划分

以下同时证明两式。取至少四分之一边权的方向，反射坐标使之为 $p\le z$。保留原来的 $\alpha,D$ 作比较。两轴平局均让起点在终点前，保留同址起点的共同横坐标。相交子族在折回平局后仍相交。所有运算只需有限坐标格。

第一式取 $L_*=\max(1,W/M)$、$J=\lceil\log M\rceil$。第二式取 $L_*=1$、$J=\lceil\log\log(8/\alpha)\rceil$。记 $L_j=2^jL_*$。横向从一个块开始，在第 $j$ 步把起点边缘质量至少 $2^{-L_j}$ 的每个横坐标单独成块，其余每个连续间隙成一块。第一式的末步单列所有起点横坐标，因为 $L_J\ge W$。第 $j$ 步至多 $2^{L_j+1}+1$ 块。按端点横坐标初次分离的步骤 $j$ 分边。第一式全被分配。第二式未分配的起点总质量至多 $H(\mu_x)/L_J$。若它们有至少 $\alpha/8$ 边权，用密度估计即得 $\alpha^2\lesssim D H(\mu_x)$。否则已分配边权至少 $\alpha/8$。

置 $m_1=1$，对 $j>1$ 令 $m_j$ 为质量低于 $2^{-L_{j-1}}$ 的起点横坐标的总质量。每步所用起点质量至多 $m_j$。逐坐标求几何和得到
$$
                       \sum_j m_j L_j\le C(L_*+H(\mu_x)).             \tag{5}
$$

取 $\lambda=\sqrt D$，令 $\lambda_0\in[\lambda,2\lambda)$ 为不超过一的二进幂。按终点纵坐标概率等分为质量 $\lambda_0$ 的块，必要时分裂标号，按份分配入边。第 $k$ 步把连续块合并到质量
$$
                    b_k=\min(1,\lambda_0 2^{\lceil4L_k\rceil}).
$$
初始同块边总重至多 $\lambda_0$。横向在第 $j$ 步分离、纵向第 $j$ 步仍不同块的矩形都含一个横向起点块右端与纵向块分界的交点。它们的总重至多 $(2^{L_j+1}+1)(1/b_j-1)D$，对 $j$ 求和为 $O(\lambda)$。剩下的边有纵向初次合并步 $k\le j$。把起点移到第 $j$ 步横向下一块及第 $k-1$ 步纵向下一块的首坐标。移动固定于起点和 $(j,k)$，矩形只缩小。

## 3　保留探针的全部价格

固定 $r=j-k$，按 $k$ 增序使用[纵向最大值引理](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main)。横向第 $j-1$ 步与纵向第 $k$ 步的块组成当前格。沿用其中的函数 $F_k$ 和非负增量 $d_k$，故 $\sum_k d_k(z)\le D$。把每格的 $F_k$ 值域 $[0,D]$ 等分为
$$
                 K_k=\min(J,2^{\lfloor k/4\rfloor})
$$
段，内部边界归入上段。由该引理的第二部分，两端不同段的代价至多 $4K_k\sqrt{D m_j}$。同格同段内，[任意双探针估计](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english)给出 (2)，可用
$$
                           b_z=D/K_k+d_k(z).
$$
这里用的是该层在这部分的深度。即使探针没有入边，估计也成立。价格比至多 $1+K_k$。

设这部分起点、终点质量为 $a,b$，边权为 $e$。略去 $e\le a\lambda 2^{-j}$ 的部分，总代价为 $O(\lambda)$，因为每个 $j$ 只有 $j$ 个 $k$。否则 $b\le b_k$，故 $\log(8ab/e)\lesssim L_k+j$。取
$$
                   u_k=\max(2,\lceil\log(1+K_k)\rceil).
$$
有 $u_k^{64}\lesssim 2^k\le L_k$，且 $u_k\le s_J=\lceil\log(8+4J)\rceil$。把起点、终点、边权、价格依次除以 $a,b,ab,ab$。由 (1)
$$
            e^2\le C\,\mathcal P(s_J)\, a(L_k+j)
                         \sum_{z\ {\rm in\ piece}}\nu_z b_z .          \tag{6}
$$

每层各格各段的起点不重复。又 $\sum_k1/K_k=O(1)$，故固定 $r$ 后，(6) 最后一个和在所有部分合计为 $O(D)$。记 $P_r=\sum_k m_{k+r}(L_k+k+r)$。柯西不等式给出同段总代价 $O(\sqrt{D\mathcal P(s_J)P_r})$。异段项也适用，因为 $\sum_k K_k^2/L_k=O(1)$。由 (5)，
$$
             P_r\lesssim (r+1)2^{-r}(L_*+H(\mu_x)).
$$
对 $r$ 的平方根级数可求和。两种 $J$ 分别给出 (4)。证明中没有使用未定的通用排列耦合界。

<a id="english"></a>
# Entropy with a floor from a bounded price range

**Abstract.** One can control the loss in a one-sided coordinate entropy estimate by an extremal problem with bounded price ratios. Allowing a floor equal to a fixed fraction of the logarithm of the alphabet size makes the required price ratio independent of that size.

## 1. Two extremal functions

Take finite planar probability lists $\mu,\nu$, pair weights $0\le w_{pz}\le\mu_p\nu_z$ of total $\alpha>0$, and let $S$ denote the weighted depth of the closed rectangles with these opposite corners. Write $D=\max S$, use binary logarithms, and set $l_0(t)=t$, $l_{j+1}(t)=\log(2l_j(t))$ for $t\ge1$. Take the following suprema with a floor of one.

For an integer $s\ge2$, let $\mathcal P(s)$ be the supremum of
$$
                {\alpha^2\over B(\log(8/\alpha)+u^{64})},
             \qquad B=\sum_z\nu_z b_z
$$
over integers $2\le u\le s$ and tables with comparable pairs $p\le z$, positive prices of ratio at most $2^u$ and
$$
                     S(z\wedge z')\le b_z+b_{z'}                     \tag{7}
$$
for every two targets, including equal ones. The meet is the coordinatewise minimum. Using two extremal targets of any intersecting family gives $D\le2\max b_z$. The [density bound](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english) implies $\mathcal P(s)\le C2^s$.

For integers $M\ge2$ let $\mathcal H(M)$ be the supremum of
$$
                {\alpha^2\over D(1+H(\mu_x)+W/M)}
$$
over $W\ge1$ and tables with at most $2^W$ distinct first coordinates of the first list. Here $H$ is entropy in bits and all edge orientations are allowed.

**Theorem 1.** For absolute constants $c,C$,
$$
 \begin{aligned}
   \mathcal H(M)&\le C\,\mathcal P(\lceil c l_2(M)\rceil),\\
   \alpha^2&\le C D(1+H(\mu_x))\,
                   \mathcal P(\lceil c l_3(1/\alpha)\rceil).
 \end{aligned}
$$
The second estimate has no alphabet restriction.

## 2. Partitions in opposite directions

Retain an orientation of weight at least $\alpha/4$ and reflect to $p\le z$. Keep the original $\alpha,D$ for estimates. Split coordinate ties with sources before targets, retaining common source abscissae. Intersections survive collapse of ties. Work on the finite grid.

For the first estimate use $L_*=\max(1,W/M)$ and $J=\lceil\log M\rceil$. For the second take $L_*=1$ and $J=\lceil\log\log(8/\alpha)\rceil$. Write $L_j=2^jL_*$. Start with one horizontal block. At step $j$ isolate each source abscissa of mass at least $2^{-L_j}$ in a singleton block, keeping each remaining nonempty gap as one block. For the first estimate isolate all source abscissae at the last step, using $L_J\ge W$. There are at most $2^{L_j+1}+1$ blocks at each step. Assign an edge to the first horizontal separation step $j$. In the first case all edges are assigned. In the second the unassigned sources have mass at most $H(\mu_x)/L_J$. If they carry weight at least $\alpha/8$, apply the density bound to them and all targets to get $\alpha^2\lesssim D H(\mu_x)$. Otherwise at least $\alpha/8$ is assigned.

Let $m_1=1$ and let $m_j$ for $j>1$ count source mass on abscissae of mass less than $2^{-L_{j-1}}$. The assigned source list at step $j$ has mass at most $m_j$. Summing a geometric series at each abscissa gives
$$
                     \sum_j m_j L_j\lesssim L_*+H(\mu_x).
$$

Take $\lambda=\sqrt D$ and a dyadic power $\lambda_0\in[\lambda,2\lambda)$ at most one. Partition the ordinate order into blocks of target mass $\lambda_0$, splitting labels and their incoming weights proportionally. At step $k$ merge consecutive blocks to mass $b_k=\min(1,\lambda_0 2^{\lceil4L_k\rceil})$. Extend the blocks to the entire grid. Pairs in a common initial block cost at most $\lambda_0$. Rectangles assigned at $j$ but still vertically separated at that step contain points given by a right endpoint of a horizontal source block and a vertical block boundary. Their weight is at most $(2^{L_j+1}+1)(1/b_j-1)D$, summing to $O(\lambda)$. Every remaining pair has a first vertical merging step $k\le j$. Move its source to the first coordinates of the next horizontal block at $j$ and the next vertical block at $k-1$. The move depends only on the source and $(j,k)$ and shrinks the rectangles.

## 3. Keeping all prices together

Fix $r=j-k$ and apply the [vertical maximum estimate](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#english) in increasing order of $k$. The horizontal blocks at $j-1$ and vertical blocks at $k$ form the current cells. Retain the notation $F_k,d_k$ of that estimate. The increments are nonnegative and sum to at most $D$ at each target. Divide $[0,D]$ into $K_k=\min(J,2^{\lfloor k/4\rfloor})$ equal bands of $F_k$ in each cell, assigning internal boundaries to the upper band. The weight crossing bands is at most $4K_k\sqrt{D m_j}$. For pairs within one cell and band the [arbitrary two-probe estimate](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english) gives (7) with
$$
                          b_z=D/K_k+d_k(z).
$$
This holds for the depth of the piece even at probes with no incoming edge. The ratio is at most $1+K_k$.

Write $a,b$ for the source and target masses of the piece and $e$ for its pair weight. Omit $e\le a\lambda 2^{-j}$ at total cost $O(\lambda)$ since there are at most $j$ choices of $k$. Otherwise $b\le b_k$ gives $\log(8ab/e)\lesssim L_k+j$. Set $u_k=\max(2,\lceil\log(1+K_k)\rceil)$ and $s_J=\lceil\log(8+4J)\rceil$. Then $u_k\le s_J$ and $u_k^{64}\lesssim 2^k\le L_k$. Divide the two measures, the weights and the prices by $a,b,ab,ab$, respectively. The definition of $\mathcal P$ gives
$$
                   e^2\lesssim\mathcal P(s_J)a(L_k+j)
                                      \sum_{z\ {\rm in\ piece}}\nu_z b_z .
$$

Within any layer the source lists are disjoint. For fixed $r$ the last sums total $O(D)$ over all pieces since $\sum_k1/K_k=O(1)$. With $P_r=\sum_k m_{k+r}(L_k+k+r)$, Cauchy bounds the total by $O(\sqrt{D\mathcal P(s_J)P_r})$. The crossing terms obey the same bound since $\sum_k K_k^2/L_k=O(1)$. The mass estimate gives $P_r\lesssim(r+1)2^{-r}(L_*+H(\mu_x))$. Summing square roots over $r$ proves the theorem. No uniform permutation estimate is being assumed. $\square$
