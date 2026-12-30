# 2182　一个短有理步长足以给四投影半行查询的实际横截紧阶

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [293](293_four_direction_indices_in_planar_weak_nets.md) · [2081](2081_two_local_counts_for_product_chord_heights_without_shared_directions.md) · [2082](2082_sharp_packing_with_four_projections_and_spread_real_times.md) · [2177](2177_selecting_one_label_between_two_inner_chord_endpoints.md) · [2179](2179_rounding_rational_steps_and_coloring_real_cosets.md) · [2181](2181_discarding_crowded_positions_in_local_coordinate_boxes.md) · [有限核验](../experiments/handbook_20261223/avoiding_crowded_values_in_local_boxes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一份资料只要一个键能取余数

采用 [2181 式 (1)](2181_discarding_crowded_positions_in_local_coordinate_boxes.md#s1) 的 $b$ 个全表键 $Z_j$ 和各行单独的 $d_j$。在平面上采用 [2177 式 (1)](2177_selecting_one_label_between_two_inner_chord_endpoints.md#s1) 的名次弦高条件，取
$$
         B_{pE}=B_p\prod_{j=1}^{b}d_j^{\nu_j},\qquad B_p>0 .          \tag{1}
$$
指数为固定实数，可为负。所有比较常数固定。对 $b=4$，取 $(1,1,1,-1)$ 就是 [2081](2081_two_local_counts_for_product_chord_heights_without_shared_directions.md) 中时差相差常数倍的一种情形。仍以 $R=2N/q,\ s=\ln N/\ln q$，$\tau$ 为命中全部半行子集凸包的实际横截数。

**定理 1。** 以下两种情形各有上界。没有方向数、行数或同一方向重复覆盖率的假设。

* 各行以第一个键 $x=Z_1$ 排序，允许倒序。其余各键在这行是 $x$ 的有界次有理函数。要求这些函数在该行首尾之间无极点、单调，且绝对差至少是 $(d_j/(C d_1))|\Delta x|$。则
  $$
                   \tau\ll R\min\{q,s^b\ln^2(2q)\}.                \tag{2}
  $$
  这包括在源直线上取任意实数时刻，最大与最小时差相差常数倍，各键都是源空间线性投影的情形。
* 各键在各行是**名次**的有界次有理函数，分母在所用名次非零。另有 [2179](2179_rounding_rational_steps_and_coloring_real_cosets.md#s1) 的辅助步长表，其实线性形式 $A$ 在行步长 $v$ 上满足 $q^{-a}d_1\le |A(v)|\le q^a d_1$，$a$ 固定。则
  $$
                   \boxed{\quad \tau\ll R\min\{q,s^b\ln(2q)\} .\quad} \tag{3}
  $$
  例如在任意维实空间取完整等差行，每行有自己的方向，只有一份投影需要有全表相容的短有理步长表示。其余投影的系数和读数没有算术条件。

允许固定多套全表资料，每行任选一套，各套的常数有共同上界。在 $b=4$ 的上述四指数下，第二种情形的最坏量级为
$$
                      \Theta\left(R\,\frac{\ln^4(2R)}
                                                {\ln^3\ln(4R)}\right) . \tag{4}
$$
这里取 $2N/q\le R$ 的预算，比较常数和步长指数取充分大的固定数。第一种情形的上界中分母有两次双重对数。相比 [2082](2082_sharp_packing_with_four_projections_and_spread_real_times.md)，(4) 把这类行的装填紧阶落实为实际横截紧阶。

<a id="s2"></a>

## 2　按名次着色的证明

每组按 [2181 第二节](2181_discarding_crowded_positions_in_local_coordinate_boxes.md#s2) 取盒，$d_j\in[u_j,q u_j)$。令段长下限 $\epsilon q$ 足够小，使 [2177](2177_selecting_one_label_between_two_inner_chord_endpoints.md) 的 $m\ge\epsilon q$，小的 $q$ 用全体标号。在 (3) 的情形中，
$$
                 q^{-a}u_1\le |A(v)|<q^{a+1}u_1 .
$$
扩大 [2179](2179_rounding_rational_steps_and_coloring_real_cosets.md) 的固定指数，用该篇的常数个素数。对每个素数 $l$ 以余数着色。每行至少有一个素数合用，所有长度至少 $\epsilon q$ 的连续段都含全部 $l$ 种颜色。整行颜色为名次模 $l$ 的一次函数。

对盒中每个键的至多 $4+3\sqrt q$ 个被圈区间，列出本行落入它们的名次。在每个名次，只须把该键的有理式与区间两端比较。对分母先判符号。这些判别合计 $O_b(q^{3/2})$ 个，作为各有理式的分子和分母系数的函数都是一次式。由 [2181 第四节](2181_discarding_crowded_positions_in_local_coordinate_boxes.md#s4)，全部名次集合只有 $q^{O(1)}$ 种。每种至多 $O_b(\sqrt q)$ 个名次。再枚举首色及步长的至多 $l^2$ 种取法，所得小表覆盖所有不可用标号的颜色，大小仍为 $O_b(\sqrt q)$。

因此 [2181 式 (3)](2181_discarding_crowded_positions_in_local_coordinate_boxes.md#s3) 可取 $K=1$。在每个选中标号上，只列本组 (1) 的可能二进档。其最大最小比至多 $q^{\sum_j|\nu_j|}$，因而只需 $O(\ln(2q))$ 个档。由 [2177 式 (3)](2177_selecting_one_label_between_two_inner_chord_endpoints.md#s1) 得 (3)。

<a id="s3"></a>

## 3　用水平位置着色的证明

现在证 (2)。只把 $d_1$ 再按二进档细分，取 $D\le d_1<2D$，故 $K=O(\ln(2q))$。在该细类和盒内，置 $P=\epsilon qD/4$。用 $q$ 种颜色，颜色 $a\in\{0,\ldots,q-1\}$ 表示
$$
                   |x-P(k+a/q)|\le 2CD
                 \quad\text{对某个整数 } k .                         \tag{5}
$$
每个标号只有 $O_{C,\epsilon}(1)$ 种颜色。长度至少 $\epsilon q$ 的连续段横跨一个周期，横坐标相邻差至多 $2CD$，所以含全部颜色。

固定行，记横坐标区间为 $I$，其长度至多 $2C qD$。每个键的各个被圈区间在 $I$ 内的原像都是区间或空集，原像长至多 $2CD$，第一键也满足。把距这些原像不超过 $2CD$ 的所有格点的颜色列成小表。以 $P/q$ 为格距，每个原像只给出常数种颜色，共 $O_{b,C,\epsilon}(\sqrt q)$ 种，且包含本行不可用标号的全部颜色。

逐盒数这些小表。只需列横坐标落在盒子第一轴区间及两侧各 $2CD$ 延长段内的格点，共 $O_{C,\epsilon}(q^2)$ 个。对每个格点 $x_0$，取 $[x_0-2CD,x_0+2CD]\cap I$。先判空、选两个端点，非空时只须算各键在这两端的值，检查所得闭区间是否遇到被圈区间。圈出的区间可预先取闭包，此举只使小表变大。各判别是固定个数的参数即 $I$ 两端及各有理式系数的有界次多项式符号检验，个数为 $q^{O(1)}$。这个估计不含盒子离零点的距离。由 [2181 第四节](2181_discarding_crowded_positions_in_local_coordinate_boxes.md#s4) 小表仍只有多项式种。再用该篇第三节及每次取标号后所需的 $O(\ln(2q))$ 个档，得到 (2)。

<a id="s4"></a>

## 4　预算和下界

以下取四个指定指数。若 $q\le\ln(2R)$ 取全体标号。若 $\ln(2R)<q\le R$，有 $s=O(\ln(2R)/\ln q)$，代入 (2)、(3) 即可。

若 $q>R$，改用 [2081](2081_two_local_counts_for_product_chord_heights_without_shared_directions.md) 的装填表和三角形强网。在名次轴取 $M=4\sqrt R,\ T=\sqrt R/2$。长 $(q-1)/M$ 的区间至多含 $1+(q-1)/M\le q/T$ 项。对充分大的 $R$，有 $T\ge T_0$，该篇的 $W=O(\ln(2R))$，全部半行凸包的横截数是 $O(R\ln^2(2R))$。这里各键即使没有指定单调性，该证明也只用绝对差的上下界。对有界的 $R$ 取足够大的固定 $T$、$M=4T$，$q\ge 2T$ 时照用，小的 $q$ 再取全表。以上各项对较小预算取上确界只改常数。

[293](293_four_direction_indices_in_planar_weak_nets.md#directions) 的完整格列经过第一轮二次扰动，按 [2082 第二节](2082_sharp_packing_with_four_projections_and_spread_real_times.md) 用 $B,C,Z,A$ 四个线性读数。每个键是名次的一次函数。整格坐标就是辅助表，对应的 $A$ 可取为第一键本身的线性形式。该例 $q$ 只有对数级的固定次幂，给出 (4) 的下界。整个上界不要求输入本身是格点。
