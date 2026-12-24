# 1349　一次调权同时控制两个坐标在任意条件区间内的尺度损失

2026-12-24 UTC · 手册第 2 问 · [两份边缘质量](1096_a_product_penalty_on_two_flows_and_a_shifted_dyadic_tree.md#flow) · [切换构造](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md#main) · [English proof](#english)

<a id="main"></a>

## 1　每个标号都要满足的估计

有 $M\ge2$ 个标号 $(a_i,b_i)\in\mathbb R^2$，允许重合。对权重 $p_i>0$ 总和为一，写 $p(S)$ 为按标号计的质量。给整数 $t\ge1,j\in\mathbb Z$，定义
$$
  A_i^{(t)}(j)=
  \sup_{I\ni b_i}
    \left(1-\frac{p\{l:b_l\in I,\ |a_l-a_i|\le2^{j-t-3}\}}
                     {p\{l:b_l\in I,\ |a_l-a_i|\le2^{j+3}\}}\right).
                                                                    \tag{1}
$$
允许任意区间，含开闭端、无界区间或单点。$B_i^{(t)}(j)$ 对调两个坐标。极值只用有限多种区间迹。条件区间随标号、尺度和使用场合任意改变。

**定理。** 有一组共同权重满足 $p_i\ge1/(2M)$，且同时对每个 $i$ 及 $t\ge1$，
$$
            \sum_{j\in\mathbb Z}
              (A_i^{(t)}(j)+B_i^{(t)}(j))
                        \le C(t+1)^3 \log^2(2M).                    \tag{2}
$$
绝对常数与输入跨度无关。$t$ 方向的次数只为同时化而留余量。

<a id="maximal"></a>

## 2　在一个父格中看一个孩子

先给固定权重，满足下界。对按第一个坐标定义的父格 $P$ 及其子格 $Q$，$i\in Q$，考虑
$$
 T_i=\sup_{I\ni b_i}
             \frac{p((P\setminus Q)\cap\{b\in I\})}
                  {p(P\cap\{b\in I\})} .
$$
若 $p(Q)>p(P)/2$，则
$$
                       \sum_{i\in Q}p_i T_i
                         \le C p(P\setminus Q)\log(2M).             \tag{3}
$$
事实上，$T_i>\lambda$ 的点在第二坐标上有见证区间。选取覆盖这些点的极小子族，仅按 $P$ 内有限坐标的迹比较。同一坐标处至多两个区间重叠，否则在该处选左伸和右伸最远的两个，其并覆盖第三个，违反极小性。于是这些点的总质量至多 $2p(P\setminus Q)/\lambda$。在 $\lambda\in[0,1]$ 积分，与 $p(P)$ 取小，并用非空余集至少有 $1/(2M)$ 质量，即得 (3)。空余集时全为零。

若 $p(Q)\le p(P)/2$，直接用 $T_i\le1$。因此对固定父格的任何分割，至多有一个重子格，全部子格的加权费用至多
$$
              C\log(2M)
                 \sum_{Q:\,p(Q)\le p(P)/2}p(Q).                     \tag{4}
$$

<a id="tree"></a>

## 3　三套嵌套格

用三套二进格。第 $s$ 层的端点为
$$
                  2^s\left(\mathbb Z+(-1)^s l/3\right),
                                      \qquad l=0,1,2 .
$$
每套各自嵌套，格子取左闭右开。式 (1) 的外区间长 $2^{j+4}$，小于三套第 $j+6$ 层端点之间的最小间距 $2^{j+6}/3$，可用其中一套的整个父格包含它。取同套第 $j-t-3$ 层包含 $a_i$ 的子格，完全在内区间中。因此 (1) 不超过该对格子的 $T_i$。

对每套按层号模 $t+9$ 分类。每类中上述父子成为相邻两层。沿任一标号的路径进入半重以下格的次数至多 $\log_2(2M)$，因质量每次减半，且永不小于 $1/(2M)$。对 (4) 求和，得到
$$
     \sum_i p_i\sum_j A_i^{(t)}(j)
                            \le C(t+9)\log^2(2M).
$$
同理适用于第二坐标。这里没有要求对同一个标号的两个坐标选同一套格。

<a id="weights"></a>

## 4　一次使所有标号都可用

在紧凸单纯形 $\{p_i\ge1/(2M),\ \sum p_i=1\}$ 上，记
$$
     F_i(p)=\sum_{t\ge1}(t+1)^{-3}\sum_j
                        (A_i^{(t)}(j)+B_i^{(t)}(j)).
$$
每个固定 $t$ 的非零 $j$ 只有有限多个，且可由全部非零坐标差预先界定。每项均连续。上节的加权平均与 $p_i\ge1/(2M)$ 给出尾项的一致收敛，故 $F_i$ 连续，且 $\overline F=\sum p_iF_i\le C\log^2(2M)$。应用 Brouwer 不动点定理于自映射
$$
            p_i\ \longmapsto\
                \frac1{2M}+\frac{p_i(1+F_i(p))}{2(1+\overline F(p))}.
$$
在不动点，$1+F_i(p)<2(1+\overline F(p))$，立即得到 (2)。$\square$

式 (2) 的用途是能在同一平移二进树里按两个坐标的**共同条件质量**计算。每次有效分裂损失的是一份共同质量，初始为一，最小为 $1/(2M)$。若分别计算两个边缘质量的乘积，所得初末比可达 $M^2$。

<a id="english"></a>

## English proof

For $M$ labeled pairs $(a_i,b_i)$ define the conditional scale losses (1) and their transposes, where the conditioning intervals are arbitrary. There exist common probability weights $p_i\ge1/(2M)$ satisfying (2) simultaneously for every label and every $t\ge1$.

Fix any weights in this simplex. For a parent cell $P$ in the first coordinate and a subcell $Q$, let $T_i$ for $i\in Q$ be the supremum over intervals in the second coordinate containing $b_i$ of the conditional mass of $P\setminus Q$ relative to $P$. The mass of labels with $T_i>\lambda$ is at most $2p(P\setminus Q)/\lambda$. Indeed take a minimal cover by witness intervals on the finite coordinate traces. No point has multiplicity three since the two extreme extensions there cover any third interval. Integrating and using the minimum atom mass gives (3). In a partition of $P$ use this estimate only for the unique child heavier than half, if any. Use the trivial bound one on all other children. The total cost is at most $C\log(2M)$ times the mass of the latter children.

Use three nested dyadic grids with endpoints $2^s(\mathbb Z+(-1)^s l/3)$ for $l=0,1,2$. The outer interval in (1) fits a cell at level $j+6$ in some grid, and the descendant at level $j-t-3$ containing the center fits in the inner interval. The corresponding $T_i$ dominates (1). Within each grid and each residue class modulo $t+9$ these are successive levels. Each label enters a child of at most half the parent mass at most $\log_2(2M)$ times. Summation gives weighted mean loss at most $C(t+9)\log^2(2M)$, also in the transpose.

Sum the two scale-loss totals with weights $(t+1)^{-3}$ to obtain $F_i(p)$. For fixed $t$ only finitely many scales can contribute. The weighted bound and the minimum mass give uniform convergence for fixed $M$, so $F_i$ is continuous and $\overline F=\sum_i p_iF_i\le C\log^2(2M)$. Brouwer's theorem gives a fixed point of $p_i\mapsto1/(2M)+p_i(1+F_i)/(2(1+\overline F))$. At that point $1+F_i<2(1+\overline F)$ for every $i$, proving (2). $\square$
