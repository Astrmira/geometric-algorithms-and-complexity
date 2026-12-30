# 2122　行上能短读一个点标记时，把任意实输入换成有界的参照值

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) · [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) · [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md) · [有限核验](../experiments/handbook_20261223/thin_direction_blocks_and_stationary_elimination.py)

<a id="main"></a>

用 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的上端点假设和序列预算。给每个点 $p$ 一个固定有界标记 $u_p$。考虑在 $m^{4-o(1)}$ 面旗上有
$$
                    u_p\simeq f_{pi}(x_p,s_i,b_i,A_i),             \tag{1}
$$
其中 $A_i$ 是每行自己的至多 $d$ 个实数，$d$ 固定，数值没有限制。每面旗可另选短单值式，可共用固定维参数。只有点的横坐标作为来自点的输入。目标是只用 $P=(x_p,y_p)$ 和全图固定维参数读出 $u_p$，见 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#main)。

<a id="s1"></a>

## 1　依次取真实参照

可以保留满幂旗，在其中改用
$$
        u_p\simeq F_{pi}(x_p,L_i,C_i),\qquad L_i=(s_i,b_i),         \tag{2}
$$
$C_i$ 由本行至多 $d$ 个参照点的横坐标和各自标记组成。各式在真实输入四周的温和半径球上解析，一、二阶导数有温和上界。

先剥掉度太低的行，余下每行有 $m^{1-o(1)}$ 面旗。依次选同行邻点。初始保留 $L_i$，按 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 根格的结论避开短方程。已选 $k$ 点时，记录主幂为 $3+k$。假设
$$
               Z=(L_i,x_1,u_1,\ldots,x_k,u_k)
$$
避开短方程。加一个新的横坐标 $x$ 仍然如此。按 $x$ 展开，系数全小由旧检验排除，否则按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 可从旧记录读 $x$。逐行用使这种命中最多的一份旧记录作参数，按 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的第二项排除，再乘回最多 $m^{k+o(1)}$ 份旧记录。只取互异点，补法仍有 $m^{1-o(1)}$ 份。

如果加 $u$ 后仍避开短方程，继续。至迟在 $k=d$ 时一定不能加。此时若能加，$2+2(d+1)$ 个独立输出可由 $L_i,A_i$ 及 $d+1$ 个横坐标共 $2+d+(d+1)$ 项读到，违反 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的单值图维数界。第一次不能加时，由该节同一套系数下界及读根论证，留满幂的记录，从 $Z,x$ 读 $u$，并由 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 引理 1 得到所需邻域界。最后按行固定使成功旗最多的一个前缀。总记录数除以 $m^{k+o(1)}$ 仍有满幂旗。至此不再对原始输入 $A_i$ 作任何求导。

<a id="s2"></a>

## 2　取一批不怕删去许多项的方向

后面两次需要以下选择。给每面已用旗一个固定维实行向量 $g_{ip}$，范数有温和上界。可过子列，限制到满幂旗，得到整数 $r\ge0$、固定 $\eta>0$、温和下界 $\ell$ 以及逐行 $r$ 维线性子空间 $S_i$，满足

1. 每个余向量到 $S_i$ 的距离可忽略。
2. 每条余行仍有 $m^{1-o(1)}$ 项。如果 $r>0$，则对任意维数小于 $r$ 的子空间，距离小于 $\ell$ 的余项数小于 $m^{1-\eta}$。

取满足第一项的最小维数，允许换子列和满幂限制。可先剥掉度低的行。若 $r>0$ 且第二项做不到，考虑每个整数 $t\ge2$，把一条行称为坏行，若至少 $m^{1-1/t}$ 个向量距某个 $(r-1)$ 维空间不足 $\exp(-MD^t)$。若每个固定 $t$ 的坏行数都没有固定幂节省，就沿子列令 $t$ 充分慢地增长，取至少 $m^{3-1/t}$ 条坏行，$MD^t\le L$。保留指定的向量就使第一项在维数 $r-1$ 成立，矛盾。故某个 $t$ 可删掉全部坏行，取 $\eta=1/t$ 即可。$r=0$ 时只需第一项。

于是任取至少 $m^{1-\eta}$ 个不同邻点，都能逐次取出 $r$ 个向量，每次与前面所张空间相距至少 $\ell$，每步至多排除 $m^{1-\eta}$ 个候选。选出矩阵某个 $r$ 阶子式有温和下界，由体积及 Cauchy–Binet 即得。**任何**这样取出的基都能以温和系数表示其余向量至可忽略误差。将它们先投到 $S_i$，子式的变化可忽略，求逆后再还原即可。也可只用所选列解系数。

<a id="s3"></a>

## 3　共同交点处的一个方程

今后固定 (2)，记
$$
       R_{pi}=\partial_x F_{pi},\qquad A_{pi}=D_L F_{pi},\qquad
       g_{ip}=D_C F_{pi}                                           \tag{3}
$$
在真实输入处取值。先对 $g$ 用第 2 节，固定 $r,\eta$。若 $r=0$，允许没有标记变量或所有标记偏导都可忽略。

两条相异行 $i,j$ 经过同一标号 $p$。设
$$
 z=\frac{b_i-b_j}{s_j-s_i},\qquad
 E_{ji}=F_{pj}(z,L_j,C_j)-F_{pi}(z,L_i,C_i).
$$
选择哪一个 $p$ 只用于选定两份公式。$E_{ji}$ 没有把 $p$ 的坐标作为输入。因斜率相隔至少 $1/m$，$z=x_p+O(m\tau)$，故 $E_{ji}\simeq0$，邻域半径倒数及前两阶导数仍温和。在 $j$ 端的梯度为
$$
   D_{L_j,C_j}E_{ji}\simeq
   \left(A_{pj}+\frac{R_{pi}-R_{pj}}{s_j-s_i}(x_p,1),\quad g_{jp}\right).       \tag{4}
$$
换到 $i$ 端，交换下标后取负。尤其当某个点处在一组斜率上有
$$
                       R_{pi}\simeq a_p+s_i c_p,
$$
该组中 (4) 可用
$$
                            w_{jp}=(A_{pj}-c_p(x_p,1),g_{jp})       \tag{5}
$$
替换，不再依赖另一条行。这里 $a_p,c_p$ 不需由公式算出。后面只在证明偏导数抵消时使用它们。
