# 2127　每个点有许多份记录时，怎样只取一份又能抵抗任意公共实参数

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) · [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md) · [2126](2126_stationary_elimination_with_unknown_parameters_at_points.md) · [有限核验](../experiments/handbook_20261223/terminal_parameters_and_three_private_entries.py)

<a id="main"></a>

沿用 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的图和短预算，允许过子列。以下先给一个选择方法，再处理行上使用的私数。

<a id="s1"></a>

## 1　先检验互不相同的若干个点

固定 $b\ge0$。有 $m^{3+o(1)}$ 个点，每点有 $m^{b+o(1)}$ 份记录，误差一致。每份有一个有界向量 $(Z,u)$，$u$ 为一个实数。假设这整个向量按全部记录计避开短方程。则每点能选定一份，使下述情形不可能发生。

* 沿任一子列，在 $m^{3-o(1)}$ 个点上，能用各自选中的 $Z$ 和固定维公共实参数短读选中的 $u$ 至可忽略误差。

允许在选定后才决定参数的个数与值。不能只把越过某一个门槛的命中率对随机选择取期望，然后对无穷多组参数求和。

**证明。** 各点独立均匀选一份。固定 $k\ge1$，先在全体记录的 $k$ 重笛卡尔积上检验拼接向量。按最后一份展开，若最大系数全小，检验旧向量；否则把旧向量作附加公共实数，应用单份排除，界对所选参数一致。归纳得拼接向量避开短方程。

特别地，给定 $k$、整数 $t$，可以选固定 $s=s(k,t)$ 和 $\delta=\delta(k,t)>0$，使**任意**非零整数多项式、次数至多 $D^t$、对数系数和至多 $MD^t$，在拼接向量上命中归一化门槛 $\exp(-MD^s)$ 的记录总数至多
$$
                            m^{(3+b)k-\delta} .
$$
这里对每个记录可以另选一个式子，计的是能被某一式命中的并集。否则取 $s\to\infty$、$MD^s\le L$ 的反例子列，就违反合格门槛的排除。

只计点两两不同的有序组。每个命中组被选中的概率至多 $m^{-bk+o(1)}$。故选中组的期望至多 $m^{3k-\delta+o(1)}$，以趋一概率小于 $m^{3k-\delta/2}$。对 $(k,t)$ 的有限前缀同时选择，使前缀增长充分慢。于是每个固定 $(k,t)$ 最终都满足相应限制。

若有上述读数，设共用 $c$ 个实数，取 $k=c+1$。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的输出维数论证，把每个 $Z$ 也作为输出，把 $c$ 个参数全部当变量一起投影。输入维数比输出少一。故得到一个**不含实参数**的非零短整数式，在所选的 $k$ 份记录上残差可忽略。次数和对数系数和只需某个固定 $t$。在成功的不同点中可组出 $m^{3k-o(1)}$ 份，矛盾。$\square$

<a id="s2"></a>

## 2　固定根的条件检验

有两侧图，点 $p$ 的坐标为 $P=(x_p,y_p)$，与行 $i$ 相邻。可按对偶交换。每个点有至多 $m^{b+o(1)}$ 份记录 $\omega$，带有界向量 $z_\omega$ 和有界实数 $u_\omega$。给定 $m^{4+b-o(1)}$ 份 $(i,p,\omega)$。

说 $z$ **在固定点后避开短方程**，指可以给每个 $p$ 任意固定维实参数，检验式代入该组参数和公共参数后仍非零，按代入后的系数归一化。允许逐记录选式，命中总数至多 $m^{3+b-\delta}$，对应 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的所有预算和子列。允许没有 $z$ 分量，此时非零常数式自动通过。固定行后作检验同理。

若 $z$ 在固定点后避开短方程，则
$$
                              (x_p,z_\omega)                         \tag{1}
$$
在固定行后避开短方程，尺度为 $m^{4+b}$。先按 $z$ 展开。代入 $x_p$ 后系数全小用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 第二项，乘回至多 $m^{b+o(1)}$。其余对 $z$ 检验，每个 $p$ 固定使坏记录最多的邻行及全部数据作私数，再乘回 $m^{1+o(1)}$。两级门槛之间取合格间隔即可。

<a id="s3"></a>

## 3　固定行后真能检出一个约束时

在第 2 节另要求
$$
                              (P,z_\omega,u_\omega)                  \tag{2}
$$
按全部记录计避开短方程。则在固定行后，$(x_p,z_\omega,u_\omega)$ 也避开短方程。

反设固定行后有满幂的小值。按最后一项展开，由 (1) 及 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md)，可以从 $(x_p,z_\omega)$ 和任意逐行给出的那组固定维实数短读 $u_\omega$ 至可忽略误差。仍只在满幂的三元组上工作。

先按 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s1) 把原私数换成有界标记 $C_i$。为核对次数，把该处每次加入的横坐标改成一整份 (1)，然后试加 $u$。每行有 $m^{1+b+o(1)}$ 个可选项，先剥到这个规模。已选 $k$ 份的记录尺度为 $m^{3+(1+b)k}$。添入新 (1) 时按其所有分量共同展开，各行取最有利前缀，按 (1) 排除，再乘回 $m^{(1+b)k+o(1)}$。若能连续加入超过原私数维数的 $u$，由单值图维数上界矛盾。故按同行固定最有利的前缀，得到满幂三元组及温和邻域和二阶界，读数为
$$
                      u_\omega\simeq F_{pi\omega}(x_p,L_i,C_i,z_\omega).
$$
这里固定 $i$ 的前缀后，$C_i$ 不再随 $p,\omega$ 改变。

现在固定 $p,\omega$ 比较两个可用行 $i,j$ 的 $D_z F$。对任一温和下界，两导数之差达到此界的有序四元组至多 $m^{5+b-\delta}$。否则两值之差可忽略，一个偏导差有温和下界。把其他 $z$ 分量留作输入，从两个行的数据和 $P$ 可短读该分量的邻近单根。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的图投影便给出关于 $z$ 的非零短关系，代入以上实数后归一化。每点取最有利的两条行，乘回 $m^{2+o(1)}$，违反固定点后的检验。

剥掉补行数太少的 $(p,\omega)$，每个余项至少有 $m^{1-o(1)}$ 种行。按慢增门槛令上面导数差的例外数除以最小补行数为三元组总数的小量。对每份 $(p,\omega)$ 选最有利的基准行，只保留 $D_z F$ 与其相合的行。再剥一次补行数后，仍有满幂记录，每份各有 $m^{1-o(1)}$ 面合格旗。最后删掉余记录数过少的点，仍有 $m^{3-o(1)}$ 个点，每点 $m^{b-o(1)}$ 份记录。上述下界均可一致选取。

用第 1 节，每点选一份，$Z=(P,z_\omega)$。所留旗为满幂，满足 [2126](2126_stationary_elimination_with_unknown_parameters_at_points.md#main) 的全部条件，基准行在选定记录处的导数就是 $K_p$。因此只用 $Z$ 和固定维公共参数就能在满幂点上短读 $u$，与选择结论矛盾。$\square$
