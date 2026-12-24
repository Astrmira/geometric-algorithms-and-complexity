# 1350　用一份共同质量控制分支深度，得到逐线排除问题的锐上界

2026-12-24 UTC · 手册第 2 问 · [条件尺度损失](1349_a_single_reweighting_controls_conditional_scale_losses_in_both_coordinates.md#main) · [下界](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md#main) · [放大区间](1097_logarithmically_many_exceptional_ratio_bins_for_a_table_of_affine_functions.md#packing) · [English proof](#english)

<a id="main"></a>

## 1　排除表长度和同点处的区间数

给定 $M\ge2$ 条带标号直线 $g_i(x)=a_i x+b_i$，允许重合。对任意 $x>0,y$，写
$$
   h_i=y-g_i(x),\quad d_i=h_i/x,\quad
   z_i=a_i,\quad w_i=(y-b_i)/x,\qquad [s]=\lfloor\log_2 s\rfloor
$$
（档号只用于 $s>0$）。考虑 $h_i\ge0$ 时的区间 $I_i=[z_i,w_i]$。

**定理。** 对每个实数 $u\ge1$，可为每线分别预取整数表 $X_i,H_i,D_i$，满足
$$
         |X_i|\le C e^u \log^4(2M),\qquad |H_i|+|D_i|\le C\log(2M).
                                                                    \tag{1}
$$
令 $P=(2M)^{(\log 2)/u}$。同时对每个 $x,y$：

1. 若 $[x]\notin X_i$ 且所选关联两两满足
$$
                     |a_i-a_j|>128\max(d_i,d_j),
$$
则最多选 $2P$ 条。允许 $d_i=0$。
2. 若还要求 $h_i>0$、$[h_i]\notin H_i$ 和 $[d_i]\notin D_i$，只需 $I_i$ 两两不交，就最多选 $CP\log(2M)$ 条。因此本项合格区间可由这么多个数刺穿。

这里 $C$ 绝对，与 $u$ 无关。与对两份质量各自计深度相比，$P$ 的分子只含一次 $\log(2M)$ 与一个因子 $\log 2$。

<a id="charge"></a>

## 2　任意条件区间的好处

给标号 $(a_i,b_i)$ 选取 1349 的**同一份**权重 $p_i$。用该篇式 (1) 的两个损失函数。预取
$$
 \begin{split}
  T_i(k)&=4\sum_{t\ge1}2^{-t}\sum_{j\in\mathbb Z}
                         A_i^{(t)}(j) B_i^{(t)}(j+k),\\
  X_i&=\{k\in\mathbb Z:T_i(k)> e^{-u}/128\}.
 \end{split}                                                       \tag{2}
$$
对全部 $k$ 求和时两份尺度和相乘。由 1349 式 (2)，$\sum_k T_i(k)\le C\log^4(2M)$，得横坐标表长。

固定 $x,y$，写 $k=[x]$。在实轴上用同一随机平移的二进格，有限层间嵌套，平移量在最大格长的一个周期内均匀。每个格 $J$ 的质量为
$$
                  p\{l:z_l\in J,\ w_l\in J\}.                     \tag{3}
$$
须区别这一联合质量与下述两个边缘分支比例。对正质量父格 $J$，条件化在 $z,w$ 均属 $J$，记 $p_0,p_1$ 为 $z$ 在左右子格的两份概率，$q_0,q_1$ 为 $w$ 的两份概率。父格质量之下两个子格的联合质量之和可以严格小于一。

对某个 $i$，从长 $2^{j+1}$ 到长 $2^j$ 时，若 $z_i,w_i$ 进入同一个子格 $b$，记损失积 $(1-p_b)(1-q_b)$。否则记零。在每个这样的层，设两端点距各自子格边界的最小距离落在 $[2^{j-t-1},2^{j-t})$，$t\ge1$。除零概率事件，这些档已足够，每档概率至多 $4\cdot 2^{-t}$。

在同入子格的情形，用 $w\in J$（换回 $b_l$ 坐标后是一个区间）作条件，$1-p_b$ 至多为 $A_i^{(t)}(j)$。这是因为第一坐标的子格含式 (1) 所用内区间而父格含于外区间，这里式 (1) 指 1349 的定义。相反用 $z\in J$ 作条件，将 $w$ 的距离乘以 $x\in[2^k,2^{k+1})$，得 $1-q_b\le B_i^{(t)}(j+k)$。因此沿该标号全部所用层的损失积之和期望至多 $T_i(k)$。这一估计同时处理了随父格改变的条件。

<a id="split"></a>

## 3　两个子格都被使用时的联合质量

固定第 1 项中的分离族。正长区间取一个格长在 $[16d_i,32d_i)$ 的层，单点区间取足够小的共同格长，使它小于任意两个不同左端点的距离。若族大小不足二则不需证明。根层格长取为端点总跨度的至少十六倍，也足够包含所有所选层。全体端点同根的概率至少 $15/16$，每个区间包含在其预定层的一个格内的概率至少 $15/16$。由 (2) 与 Markov 不等式，每个标号的路径损失积之和超过 $e^{-u}/16$ 的概率至多 $1/8$。故可取一次平移，所有端点同根，至少四分之三的区间同时通过自身两项检查。

这些预定格两两不交。否则较大格含两个左端点，违反分离或单点格长的选择。看从共同根通往这批格的树，若一个父格的两个孩子都通往保留格，则各有一个标号的两端点同在其中，因此
$$
                      p_0 q_0\le e^{-u}/16,\qquad
                      p_1 q_1\le e^{-u}/16.                         \tag{4}
$$
注意其中第一式由走入**右**孩子的路径给出。对任意 $b$，有 $p_b+q_b=1+p_bq_b-p_{1-b}q_{1-b}\ge1-e^{-u}/16$。从而 $\min(p_b,q_b)\le e^{-u}$。子格在 (3) 中的联合质量至多为父格质量乘 $\min(p_b,q_b)$，故每次真分支两边均至少损失因子 $e^u$。

每个保留格质量至少 $1/(2M)$。一条路径上真分支至多 $\log(2M)/u$ 次，压去只有一个孩子的节点，叶数至多 $2^{\log(2M)/u}=P$。这给出第 1 项。

<a id="packing"></a>

## 4　从分离到不交

对全部斜率的计数测度 $\mu$ 和截距的计数测度 $\nu$，将使
$$
         \mu B(a_i,2^{j+22})\ge2\mu B(a_i,2^{j-15})
$$
的整数 $j$ 放入 $D_i$，用 $\nu,b_i$ 类似定义 $H_i$，均为闭球。按模 37 分组，表长各至多 $37\log_2 M$。在第 2 项允许的关联上，$z,w$ 各自的计数测度在各自端点半径 $2^{-14}d_i$ 的球中，都有半径 $2^{20}d_i$ 球的过半质量。对 $w$ 用 $xd_i=h_i$ 即可。

依 1097 第 4 节的计数，把一批两两不交的区间换成以 $z_i$ 为心、半径 $256d_i$ 的闭球。在固定位置 $v$，覆盖它的球每个长度档只有常数个，因为原区间不交。把非空档按模 26 分组，每档选一个覆盖者，在同一组内按长度从大到小排列。相邻的 $i,j$ 满足 $d_j\le 2^{-25}d_i$。球 $B(v,2^{18}d_i)$ 含两个端点小球且分别包含在两个大球中，还含下一球 $B(v,2^{18}d_j)$。由于原区间不交，$i$ 的一个端点距 $z_j$ 至少 $d_i$，故下一球避开这一端点小球。于是两种计数质量的乘积至少减半。乘积从至多 $M^2$ 降至至少一，故每点最多被 $O(\log(2M))$ 个放大球覆盖。

按左端点排序贪心给放大球着色，颜色数不超过最大覆盖数。同色中适用第 1 项，得到第 2 项。最后反复取最小右端点刺穿区间，历次给出这些右端点的区间两两不交。$\square$

<a id="english"></a>

## English proof

Given $M$ affine functions and $u\ge1$, one can exclude $O(e^u\log^4(2M))$ horizontal bins per function and $O(\log(2M))$ height and normalized height bins. At any $(x,y)$ with $x>0$, write $h_i=y-g_i(x)\ge0$, $d_i=h_i/x$, $z_i=a_i$, $w_i=(y-b_i)/x$. Outside the horizontal lists alone at most $2P$ flags can satisfy the pairwise separation in Section 1, with $P=(2M)^{(\log 2)/u}$. Outside all lists at positive heights at most $O(P\log(2M))$ intervals $[z_i,w_i]$ can be pairwise disjoint.

Use the common weights of 1349 and the lists (2). Summing $T_i(k)$ over $k$ separates the two scale sums, giving (1). Use a single random shift on finitely many dyadic levels. Give each cell the mass of labels with both endpoints in it. At a parent condition on both endpoints being in the parent and let $p_b,q_b$ be the respective endpoint probabilities of child $b$. When label $i$ has both endpoints in child $b$, charge $(1-p_b)(1-q_b)$, otherwise zero. At child scale $2^j$, the probability that the smaller of the two distances to the child boundaries belongs to $[2^{j-t-1},2^{j-t})$ is at most $4\cdot2^{-t}$. In this case at a nonzero charge the first loss is bounded by $A_i^{(t)}(j)$, conditioning on the other endpoint belonging to the parent. For the second loss multiply distances by $x$ and use $B_i^{(t)}(j+[x])$. The expected sum of charges along a label is at most $T_i([x])$.

For a separated family choose cell lengths in $[16d_i,32d_i)$, using a sufficiently small common length for singletons. A sufficiently large root and Markov's inequality give a shift with common root and at least three quarters of the labels having both endpoints in their chosen cell and total charge at most $e^{-u}/16$. Their cells are disjoint by separation. At any true branching of the paths to these cells the paths through opposite children give $p_bq_b\le e^{-u}/16$ for both $b$. Since $p_b+q_b\ge1-e^{-u}/16$, each child has conditional joint mass at most $\min(p_b,q_b)\le e^{-u}$. Starting at mass at most one and ending at mass at least $1/(2M)$ gives at most $\log(2M)/u$ branchings, hence at most $P$ retained cells.

For disjoint intervals take the additional lists of Section 4. Their lengths follow by growth modulo 37. Both endpoint measures at each allowed interval have over half the mass of their balls of radius $2^{20}d_i$ in their balls of radius $2^{-14}d_i$. Enlarge to balls of radius $256d_i$ at the left endpoints. At a common point there are boundedly many covering balls per length bin. Within each residue class modulo 26 take one per bin and order by decreasing length. In the successive balls centered at the common point of radii $2^{18}d_i$, one endpoint measure at least halves and the other does not increase, because the next ball misses a small ball around the farther endpoint. The product starts at most $M^2$ and remains at least one. Thus the enlarged balls have depth $O(\log(2M))$. Greedy coloring reduces to separated families. Greedy stabbing at smallest right endpoints proves the piercing assertion. $\square$
