# 2138　允许每组实参数和受检树一起长到对数规模

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md) · [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) · [2137](2137_eliminating_private_variables_and_a_common_linear_block.md) · [有限核验](../experiments/handbook_20261223/penalty_roots_and_projective_returns.py)

<a id="main"></a>

假设平面弱网上极限主幂为 $3/2$，取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图。写
$$
      L=\log(1/\tau)\ge m^{1-o(1)},\quad
      M=H+\log(2m),\quad D\ge2,\quad H\ge1 .
$$
单值式使用总次数至多 $D$、对数系数和至多 $H$ 的整式，局部量词数至多 $d$，可逐次重选。实参数可无界。

<a id="s1"></a>

## 1　每组的长度 $b$ 可以增长

固定 $0<\delta<1/3$。存在绝对 $C_0>1$，以及 $C,\sigma>0$ 只依赖 $\delta$，当
$$
               B=M(2D)^{C(b+1)C_0^d}\le L                         \tag{1}
$$
时，以下估计成立，读取误差为 $e^{-B}$。允许 $b,d$ 随 $m$ 改变。

1. 给至多 $m^{2-\delta}$ 组，每组至多 $b$ 个实数。任选一侧，能由同一组读到两坐标的标号至多 $m^{3-\sigma}$ 个。
2. 每个中心有自己的表，跨该侧行或点的组数之和至多 $m^{3+1/3-\delta}$。每面旗能从中心的一组和中心坐标读出邻居第一坐标的，至多 $m^{4-\sigma}$ 面。
3. 只给一组，任一侧两个坐标都能读出的少于 $m^{2+\delta}$ 个。

这里的组可各自有任意多个公式。若若干组共用一张较小的底表，实际用到的组可以按有序下标组计。固定次数、固定局部量词数、$H=m^{o(1)}$ 时，$b$ 可取 $c\log m$，$c>0$ 充分小。

**证明。** 先做第三项。设至少有 $m^{2+\delta}$ 个，固定各自两份读法。由 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 作四轮连线求交，得到 $m^{4-o(1)}$ 面两端都已得到的旗，误差至多 $m^{O(1)}(e^{-B}+\tau)$。分母在实际输入处由 $1/m$ 间距控制。每个得到的坐标先固定一棵计算树和每片叶的公式。

只须排除沿子列有反例且 (1) 的 $C\to\infty$ 的情形。每个输出给一个包含真值和当前读数的闭二进盒。取端点位数的尺度
$$
             R=\left\lceil\log(2m)\min(\sqrt{B/(M K)},\log(2m))\right\rceil ,
                        \qquad K=(2D)^{C_1(b+1)C_0^d},
$$
$C_1$ 是本段下列消元所需的固定常数。于是 $R/\log m\to\infty$ 且 $(H+R)K=o(B)$。盒宽取 $4\cdot2^{-R}$。

要求各输出在自己的盒内，所有选中旗的残差至多 $z$。每次使用输出时在该子句内重读。按 [2137](2137_eliminating_private_variables_and_a_common_linear_block.md#s1) 先对叶公式各自消去 $d$ 个量词，留下输入和叶值。随后每面旗只需固定个中间量，公共参数仍为 $b$ 个。故正下确界若存在，至少为 $\exp(-(H+R)K)$，增大绝对 $C_0,C_1$ 即可。现有正可行值 $e^{-B/2}$，所以可取 $z\downarrow0$。单值性保证各次重读一致。用紧盒取极限，得到这些旗在 $m^{-\omega(1)}$ 移动下的精确画法，与 [1895](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#coarse) 矛盾。

前两项用 [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#transfer) 的组合选择。沿满幂反例，在第一项取 $\beta=1$，第二项先剔除组数过多的中心，再取 $\beta=\delta/8$ 整行切分。该篇第 3 节的组数不等式不涉及组长。按 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) 选定常数组后，通过固定轮连线求交，有至少 $m^{2+2\beta/3}$ 个标号从这些组给出。所用公共参数数为 $O_\delta(b+1)$，附加的真实中心坐标也在内。对第三项用 $\beta/2$ 作亏损，每份计算树仍先分别处理叶公式。只改变 (1) 中依赖 $\delta$ 的 $C$，不改变 $C_0$。这排除了 $C\to\infty,\sigma\downarrow0$ 的反例列。$\square$

<a id="s2"></a>

## 2　长度也增长的随机树

任取有限有根树，边数 $e\ge1$，根位于指定的一侧。在该侧按度数占总旗数的比例选根。各新位置独立地在父标号的邻居中均匀选取，允许重复。每个非根位置给第一坐标，组成 $T$。给每个实际根至多 $m^{1/3-\delta}$ 组，每组至多 $b$ 个实数，允许另给根坐标。

存在 $C,\sigma>0$ 只依赖 $\delta$，使在
$$
                B=M(2D)^{C(b+e+1)}\le L                            \tag{2}
$$
下，逐次任选一组及一个上述整式，代参得到非零 $P$，满足
$$
                         |P(T)|\le e^{-B}\|P\|_\infty
$$
的概率至多 $m^{-\sigma}$。范数按代参后计。固定次数及 $H=m^{o(1)}$ 时允许树有 $c\log m$ 条边。这里用随机树的概率；固定树时等价于 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#main) 的幂次损失结论。

**证明。** 固定一种逐叶删除次序。对当前叶坐标 $t$，把整式按它展开。先以命中门槛的指数 $B$ 开始，每次删除只降低 $B/(e+1)$。若在剩余坐标处全部系数都低于新门槛乘原系数范数，就选包含最大系数的一项作为下一式，范数不变。否则当前一元式的归一化残差至多 $\exp(-B/(e+1))$。至少有一步发生后一种情况，非零常数不能命中。

在这一步按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 用某个复根实部读 $t$，误差至多 $\exp(-B/(C_2D(e+1)))$。也可直接把真值处各根距离相乘，与系数范数比较。有界 $t$ 满足 $1+|\alpha|\le C_3\max(1,|t-\alpha|)$，所以至少一根与它的距离不超过 $C_3\exp(-B/(D(e+1)))$。读实部时把实虚部作为两个未知数，先按 [2137](2137_eliminating_private_variables_and_a_common_linear_block.md#s1) 投影虚部，再用投影多项式的实根导数符号选值。固定参数后实部集合有限且非空，必为某个代参后非零投影式的根。次数、对数预算至多 $(2D)^{O(1)},M(2D)^{O(1)}$，变量个数不进入幂次。

删去的叶不改变剩余树的分布，且每个位置的边缘仍按度数取样。固定父标号后，在它的其余树数据中取使成功末边最多的一份。给该父标号使用这份数据所指定的根表，在每组附上根坐标和其余至多 $e-1$ 个坐标。不同父标号自行选取。由于当前叶仍是均匀选邻居，成功概率至多是所选读法能命中的有向旗比例。用第 1 节第二项，组数总计至多 $m^{3+1/3-\delta/2}$，取 (2) 的 $C$ 充分大即够。按 $e$ 步求和，$e=O(\log m)$，仍有固定幂节省。这里无需把最大度与平均度的比连乘 $e$ 次。$\square$
