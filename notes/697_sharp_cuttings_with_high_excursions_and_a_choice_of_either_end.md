# 697　允许无界突起的三维切割，逐块逐线任选一个可通行端

2026-12-19 · [English proof](#english) · [原路径条件](678_sharp_cuttings_with_arbitrarily_many_shallow_reversals_on_each_row.md#main) · [换向的两项](692_replacing_the_positive_end_by_either_extreme_of_the_column.md#main) · [合批](693_only_one_turning_charge_per_stopping_block.md#main) · [父体](694_one_nested_list_for_each_new_row_of_a_moving_base.md#cost) · [串](695_one_blocked_side_suffices_and_only_the_group_roots_can_repeat.md#main) · [行上总变差](696_charging_long_strings_to_rows_across_groups.md#density)

<a id="main"></a>

## 1　条件都在整数区间上

取 633 的分割，允许先按 653 从原长列两端分别作固定上限的截短。考虑所得列接触图中从一侧入另一侧出的路径分支。按 673 合并相邻同端列成块，写 $I_i=[a_i,b_i)$，$h_i=b_i-a_i$。对一条实际极大行 $\rho$，定义
$$
       T_\rho=\sum_{j:\rho\ \text{穿过块间隙 }j}
         \min\left(1,\frac{1+|a_{j+1}-a_j|+|b_{j+1}-b_j|}
                            {\min(h_j,h_{j+1})}\right).
$$
对 $a_i<f<b_i$，从本块沿行 $f$ 到任一行端，取使上端最少退回的方向，所需行数记 $d_i^+(f)$。从本块沿行 $f-1$ 到任一行端，同样取下端最少退回的行数 $d_i^-(f)$。精确公式见 692 式 (1)。记 $\eta_i(f)=\min(d_i^+(f),d_i^-(f))$。

**定理 1。** 固定 $D_0$。只要所取路径满足 $T_\rho\le D_0$，它们的余层连同全部中间部分就有如下期望规模的切割，
$$
 \boxed{\displaystyle
 O_{D_0}\left(r^2+mp^3+
      \mathbb E\sum_i\frac{1}{h_i}
                     \sum_{a_i<f<b_i}\eta_i(f)^3\right).}          \tag{1}
$$
这里 $p=r/n$，$m$ 为输入实际相交三元组数。各开内部两两不交，避开标记集 $L$，且各遇原输入至多 $n/r$ 张。常数也可依赖预先截短的固定上限。

特别地，若每块的平均立方退回量有统一常数界，就达到 $O(r^2+mp^3)$。只需逐个 $i,f$ 选出一头。若在每个有公共行的子段上，下端满足
$$
                    a_j\ge\min(a_i,a_l)-k\qquad (i\le j\le l)
$$
且 $k$ 固定，则由 677 引理 1，总有 $d_i^-(f)\le k$。在 $T_\rho$ 的约束内，上端可以任意折返。上下互换亦然。一般情形甚至可以随列和折线选择不同的端。

**证明。** 用 673 的分组和均匀公共内线。693 的合批给出分割。给定大样本和分组，每块每条指定折线的选择概率至多 $C/h_i$，所以 $\mathcal E$ 的条件期望至多 (1) 中求和的常数倍。按 696 第 4 节，$\mathcal D,\mathcal R$ 的期望为 $O_{D_0}(N)$，全部相交对由该篇式 (3) 支付。代入 694 式 (2) 即得。块数至多为边界小边数的常数倍，后者有期望 $O(N)$，故平均立方退回量有界时得到所述目标阶。$\square$

<a id="choose"></a>

## 2　可按整组剔除坏线

每组 $J$ 的公共内部折线集为 $F_J$，$|F_J|\ge H/4$。对 $f\in F_J$ 计算 $s_J(f)=\sum_{i\in J}\eta_i(f)^3$。取 $0<\delta\le1$ 固定，以 $F'_J$ 记其中 $s_J$ 最小的 $\lceil\delta |F_J|\rceil$ 项，等值时自行决定。式 (1) 还允许将期望内的整个和替换成
$$
                        \sum_J\frac{\sum_{f\in F'_J}s_J(f)}
                                             {|F'_J|}.           \tag{2}
$$
此时常数可依赖 $\delta$，期望也对分组取。给定大样本与分组在 $F'_J$ 上均匀取线，单点概率仍至多 $4/(\delta H)$，故 693、694 的证明仍适用。695、696 是逐分组的结论。所有块在同一组内必须使用同一道线，不能分别取各自最小值。

<a id="examples"></a>

## 3　和两端同时浅的区别

取 $s\ge2$，块号从零起。先取
$$
      a_i=i,\qquad b_i=8s+\min(i,2s-i),\qquad 0\le i\le 2s.
$$
每步分子为三，最小高度 $6s$，所以 $T_\rho\le1$。所有 $\eta$ 都为零。上端突起达到 $s$，在中块的每道公共内部线上，若只向上端作正端退回，要付 $s$。而且从块 $0$ 到 $2s-1$ 构成 657 的两缺角阵，交叠高度 $6s+1$、中间宽 $2s-2$，两向任意固定截短都不足以在全族排除诱导多米诺。

再取 $0\le i\le4s$，
$$
     a_i=-\max(0,s-|i-3s|),\qquad
     b_i=12s+\max(0,s-|i-s|).
$$
这里 $T_\rho\le2/3$，两端各有高度 $s$ 的向外突起。前半可走下端，后半可走上端，$\eta$ 仍全为零。

这些是整数区间条件的比较。定理适用于实际分割中满足条件的分支，没有断言任意区间表都由某个三维样本产生。一般路径的 $T_\rho$ 和双向退回量都可能无界，任意分叉与环也未在此解决。

<a id="check"></a>

## 4　有限复算

[整数和有理数程序](../experiments/verify_two_ended_batches_and_crossing_strings.py)在 10,885 条小路径上逐个枚举可通行子带，核对 186,625 个块内位置，含 3,386 个两向都要退回的位置。另以逐行极大段检查 74,410 个合批节点、95,866 个新行段。抛物线整点的线性插值给出 4,200 次实际换向和 25,740 次侧墙双弦检验。两平面交线的检验中，有 1,228 个连续段至少一张面常规，均保有公共行。另设的 96 例首尾没有公共行，均留下两份记录。有限复算不涉及抽样矩的一般证明。

<a id="english"></a>

## English proof

Take the path components of Note 673 in the decomposition of Note 633, optionally after a fixed bounded trim as in Note 653. Each intermediate column is entered and left on opposite sides. Coalesce adjacent identical intervals and write $I_i=[a_i,b_i)$, $h_i=b_i-a_i$. For an actual maximal row $\rho$ let
$$
 T_\rho=\sum_{j:\rho\ \mathrm{crosses\ gap}\ j}
         \min\left(1,\frac{1+|a_{j+1}-a_j|+|b_{j+1}-b_j|}
                            {\min(h_j,h_{j+1})}\right).
$$
For $a_i<f<b_i$ let $d_i^+(f)$ be the least loss from the upper end when going from block $i$ to either end of row $f$. Define $d_i^-(f)$ from the lower end on row $f-1$ and take $\eta_i(f)$ to be their minimum, as in Note 692.

If $T_\rho\le D_0$ uniformly, the chosen residual layers together with the entire middle admit a cutting of expected size
$$
 O_{D_0}\left(r^2+mp^3+
       \mathbb E\sum_i\frac1{h_i}\sum_{a_i<f<b_i}\eta_i(f)^3\right).
$$
Here $p=r/n$, $m$ counts intersecting triples, and the disjoint interiors avoid $L$ and each meet at most $n/r$ inputs. Constants may also depend on the fixed trim. In particular bounded mean cubed loss per block gives the target order. One may choose the better end separately for each block and fold. For example, if $a_j\ge\min(a_i,a_l)-k$ for $i\le j\le l$ on every subpath with a common row, Note 677 gives $d_i^-(f)\le k$ regardless of the heights of upper peaks. The bound on $T_\rho$ is still required here.

Indeed, use the groups of Note 673 and a uniformly chosen common interior fold. By Note 693 the point probabilities conditional on the sample and partition are at most $C/h_i$, giving the stated bound on the expected $\mathcal E$. Note 696, Section 4, bounds the expected $\mathcal D,\mathcal R$ by $O_{D_0}(N)$ and pays for the intersecting pairs. Substitute into Note 694. The expected number of blocks is $O(N)$ by the boundary count.

In each group $J$ one can also keep only the $\lceil\delta|F_J|\rceil$ common interior folds of least $s_J(f)=\sum_{i\in J}\eta_i(f)^3$, for fixed $0<\delta\le1$. Write $F'_J$ for the retained set. Uniform choice on it has point probabilities at most $4/(\delta H)$. Hence the sum inside the expectation can be replaced by
$$
              \sum_J |F'_J|^{-1}\sum_{f\in F'_J}s_J(f)
$$
with the expectation also over the partition and constants depending on $\delta$. A single choice must work simultaneously throughout each group.

For $0\le i\le2s$, the example $a_i=i$, $b_i=8s+\min(i,2s-i)$ has minimum height $6s$, $T_\rho\le1$ and zero minimum loss. At the middle block each common interior fold has upper loss $s$. Blocks $0$ through $2s-1$ give the two missing corners of Note 657 with overlap $6s+1$ and internal width $2s-2$, surviving any fixed trim for large $s$. On $0\le i\le4s$, take
$$
 a_i=-\max(0,s-|i-3s|),\qquad b_i=12s+\max(0,s-|i-s|).
$$
Then $T_\rho\le2/3$ and both outward excursions reach $s$. Use the lower end in the first half and the upper end in the second to obtain zero loss. These examples compare interval hypotheses only. Unrestricted paths, branches and cycles remain outside the theorem.

The [integer and rational checks](../experiments/verify_two_ended_batches_and_crossing_strings.py) cover 186,625 interior positions on 10,885 short paths and compare 74,410 batches with 95,866 independently enumerated row segments. They test 4,200 side reversals and 25,740 common-end chord cases. Of the crossing strings tested, 1,228 consecutive portions with a regular label kept a common row. In 96 constructed cases losing all common rows, both labels left records. These finite checks do not establish the sampling moments.
