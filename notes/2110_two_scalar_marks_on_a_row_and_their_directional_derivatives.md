# 2110　给每点附一个数，同行两个点的附加数能否互相预测

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) · [1951](1951_three_nearby_references_detect_noncollinear_rates.md) · [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) · [1957](1957_a_joint_test_for_one_extra_real_at_each_end_of_a_flag.md) · [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md) · [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md) · [有限核验](../experiments/handbook_20261223/variable_references_and_independent_leaf_counts.py)

<a id="main"></a>

**要证的结论。** 假设上极限主幂为 $3/2$，在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图里给每个点附一个有界实数 $u_p$。在满幂的一批旗上，按旗计 $(x_p,y_p,u_p)$ 避开短方程。只用这批旗。对同行两个不同点 $p,r$，六元组
$$
                   (s_i,b_i,x_p,x_r,u_p,u_r)                         \tag{1}
$$
也避开短方程，计数主幂为五。整式可以逐对更换。对偶结论相同。术语、短预算和误差均见 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md)。证明分三步，本篇处理两种一阶读数，[2111](2111_compatible_derivatives_with_a_changing_reference_point.md) 证明导数相容，[2112](2112_four_step_transport_of_point_marks_with_two_free_references.md) 完成反证。

[1957](1957_a_joint_test_for_one_extra_real_at_each_end_of_a_flag.md) 处理一面旗的两端。本题两个附加数都在点上。一条行还要临时选一个参照点，计算时并不知道它的横坐标。

<a id="s1"></a>

## 1　反设与局部逆

反设在 $m^{5-o(1)}$ 份记录上有归一化小值。先略掉 $u_r$。由 [1957](1957_a_joint_test_for_one_extra_real_at_each_end_of_a_flag.md) 第 2 节，$(s_i,b_i,x_p,u_p)$ 避开短方程。再加 $x_r$ 仍如此。事实上按最后一项展开，若所有系数在旧向量处都小，则检验含最大系数的一项。否则由 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 和 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 可排除新一项的小值。对每条行固定让命中数最大的 $p$，把其数据放在本行参数里，再乘回至多 $m^{1+o(1)}$。另一个五元投影同理。

把第二个点改记 $a$，$z=x_a,v=u_a$。由 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 的互逆分支，仍有 $m^{5-o(1)}$ 个三元组 $(p,i,a)$，各自有短式
$$
 u\simeq F(x,s,b,v,z),\qquad v\simeq G(x,s,b,u,z)                    \tag{2}
$$
在真实输入处成立。这里 $x=x_p,s=s_i,b=b_i,u=u_p$。固定 $x,s,b,z$ 时局部互逆。各式在温和半径内有温和的前三阶导数界，$F_v,G_u$ 模有温和下界。以下固定一份分支。写
$$
       X=\partial_x,\qquad Y=\partial_s-x\partial_b,\qquad
             R_{pia}=XF,\qquad T_{pia}=YG .                       \tag{3}
$$

可使 $R_{pia}\simeq R_{pi}$ 只用每面旗的一个共同值。对固定 $i,a,a'$，将两份 $F$ 在各自真实 $(s,b,v,z)$ 处当作 $x$ 的函数。若在共用点处导数差至少为某个固定的温和下界，则两式之差在可忽略距离内有单根，可以从上述参数读 $x$。用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 按行取最大再乘 $m^{2+o(1)}$，得坏四元组数有固定幂节省。取一个充分慢增长的 $j$，以 $e^{-MD^j}$ 为门槛，使指数合格且坏四元组为共用四元组的小量。共用四元组数由二次均值为 $m^{6+o(1)}$。每行固定一种 $a'$，保留其余与之相合的 $(p,i,a)$，按平均仍有 $m^{5-o(1)}$ 个。取 $R_{pi}=R_{pia'}$。

<a id="s2"></a>

## 2　同一行内消去参照横坐标

令 $A=m^{3/8}$，横坐标、斜率都按宽 $A/m$ 分段。在同一行、同一横段取 $p\ne r$，两者共用参照 $a$。写 $w=x_r$，以下用点下标区分 (2) 的分支。两项复合
$$
        W(x,w,s,b,u_r,z)
             =F_p(x,s,b,G_r(w,s,b,u_r,z),z)                        \tag{4}
$$
在真实输入处与 $u_p$ 可忽略地接近。这样的四元组至多 $m^{5+o(1)}A$ 个。去掉有固定幂节省的例外，可以改用**不含 $z$ 的短式**，使值和关于其余变量的一阶导数都只差可忽略量。这里和下文的移动误差门槛可取充分慢，使所需的计数损失为指定满幂族的小量。

先核对 $(w,s,b,u_r,x,z)$ 在这些记录上避开短方程。前四项同第 1 节。添 $x$ 时每行每横段分别选最有利的 $r$，用 [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md) 第 1 项，段数至多 $m^{4+o(1)}/A$，可取 $\lambda=1/3$。该结果用于小值时先按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 读根。每段至多还原 $O(A)$ 种 $r$。添 $z$ 时每行选最有利的 $(p,r)$，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md)，每行至多还原 $O(m^{1+o(1)} A)$ 种点对。每次展开所检验整式都用第 1 节的最大系数论证。上述使用只要求计数上界。若四元组数本身有固定幂节省，可全部略掉。

对给定的 $(p,r,i)$ 把 $u_p$ 也放进参数。若 $W_z$ 达到某个温和下界，可从 $W=u_p$ 读到 $z$，按刚才最后一步的计数排除。也可直接用 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s2) 的一维分解，坏 $z$ 数按同一方法取最大。小梯度处按 [1944](1944_controlled_charts_and_values_at_small_gradients.md) 引理 2 读一个不含 $z$ 的值 $\widehat W$。对去掉 $z$ 后的向量用 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 引理 1，$\widehat W$ 解析且前三阶导数温和。再在含 $z$ 的向量上用同一引理，令 $|W-\widehat W|\le e^{-R}$ 的真值在半径 $e^{-T}$ 球上保持，$R\gg_*T$ 合格。由二阶界和差分得一阶导数之差可忽略。特别地，除所述例外，原式的 $W_z$ 也可忽略。

<a id="s3"></a>

## 3　横段上 $T$ 必须近于仿射

对每个固定温和下界 $\ell$，在同一行、同一横段、同一参照的三相异点上，有
$$
   \left|(x_p-x_t)(T_{ria}-T_{pia})-
                  (x_p-x_r)(T_{tia}-T_{pia})\right|\ge\ell           \tag{5}
$$
的五元组至多 $m^{5-\delta}A^2$ 个，某个 $\delta>0$ 固定。

若有满幂的违例，第 2 节两对 $(p,r),(p,t)$ 的例外各至多乘 $O(A)$，仍可保留满幂。每行固定一种参照，余下至少 $m^{4-o(1)}A^2$ 个违例。按 [1951](1951_three_nearby_references_detect_noncollinear_rates.md) 第 2 节，已知 $r$ 及其标记，令目标点 $p$ 移动，沿 $p,r$ 的割线代入 $s,b$。在真值处 (4) 的微分为
$$
 dW_r\simeq R_{pia}\,dx+
  \left(F_{p,b}+F_{p,v}\frac{T_{ria}-T_{pia}}{x-x_r}\right)(dy-s_i\,dx).
$$
参照 $z$ 固定时原推导直接成立。用 $\widehat W_r$ 后只多温和因子乘可忽略量，计算时只需 $r$ 的坐标与标记。故 (5) 使两式的括号相差至少一个温和下界。每个输入点 $r$ 只经一条行到达 $p$。

此后 [1951](1951_three_nearby_references_detect_noncollinear_rates.md) 第 3、4 节的抽样及两式求根原样适用。每个合格 $p$ 有 $m^{1-o(1)}$ 条行各给 $A^2m^{-o(1)}$ 对，池大小至多 $m^{1+o(1)}A^2$。每个方向去掉至多常数条行后，仍有 $m^{1-o(1)}A$ 个候选可使投影导数与任意给定值相差一个温和下界。每块抽 $A m^{o(1)}$ 个参照点，三次即得两式差的非奇异根。组数指数 $9/8<7/6$，与 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 第 4 节第一项矛盾。

<a id="s4"></a>

## 4　斜率段上 $R$ 的对偶抽样

不计参照的余旗中先只留各有 $m^{1-o(1)}$ 个参照的旗。以下可固定统一的次幂因子，剥去不足者仍有 $m^{5-o(1)}$ 个三元组。若在同一点的同一斜率段有 $m^{4-o(1)}A^2$ 个对偶违例，即 (5) 换成斜率及 $R_{pi}$，给目标行 $j$ 的旗加上一个可用参照 $a$ 后有 $m^{5-o(1)}A^2$ 个违例。

此时可固定每条**已知行** $i$ 的一种参照 $c_i$，供它作输入时使用，目标行自己的参照 $a$ 仍可变。独立均匀选择 $c_i$，每个违例的两条已知行都可用的概率至少 $m^{-o(1)}$。故可固定选择保留满幂。参照只在作为已知行时固定，输入包括 $(s_i,b_i,x_{c_i},u_{c_i})$。

对固定 $(j,a)$ 应用 [1951](1951_three_nearby_references_detect_noncollinear_rates.md) 的对偶微分。已知行与移动的目标行相交于 $p$，先用已知行的 $F$ 再用目标行的 $G$，目标行的 $z=x_a$ 暂作参数。对偶坐标为 $(s,-b),(x,-y)$，$X,Y$ 正好互换。具体地，$x_p=(b_i-b_j)/(s_j-s_i)$ 至 $O(m\tau)$，在割线模型中有
$$
 dW_i\simeq T_{pja}\,ds_j+
 \left(G_{p j,b}-G_{p j,u}\frac{R_{p i c_i}-R_{p j a}}{s_j-s_i}\right)
                              (db_j+x_p ds_j).
$$
这里 $G_{p j}$ 用目标的参照 $a$。两输入行在同一点与目标行相交时，括号差由该点的三个 $R$ 控制。第 1 节使这些 $R$ 可用 $R_{pi}$ 替代。按违例计数可留 $m^{4-o(1)}$ 个 $(j,a)$，各有 $m^{1-o(1)}$ 个交点，每点有 $A^2m^{-o(1)}$ 对违例。

在对偶小方格内做三次抽样。可用的池有至多 $m^{1+o(1)}A^2$ 条行，作输入只用已固定的 $c_i$。对每个 $(j,a)$ 同前可使成功概率大于 $3/4$。还要控制同一个 $j$ 用到的样本数。若池太小，用空项补到 $\lceil m^{1+o(1)}A^2\rceil$，上界统一选到至少 $m A^2$。每个 $j$ 通过共点且斜率相近可到达的行总数至多 $O(m A)$。抽样总长为 $A m^{o(1)}$，对每个 $j$ 命中可到达行的期望至多 $m^{o(1)}$。由 Markov 可统一限制命中数在 $m^{o(1)}$，仍有至少一半的成功概率。

固定抽样后仍有 $m^{4-o(1)}$ 个成功的 $(j,a)$。故 $m^{3-o(1)}$ 条 $j$ 各有 $m^{1-o(1)}$ 个成功的 $a$。对给定 $j$，实际可用的样本三元组只有 $m^{o(1)}$ 个，故能固定一个，仍有 $m^{1-o(1)}$ 个 $a$。这一步没有给每个未知行固定一个要付费的额外实数。

两个方程的非奇异根给出目标行的两坐标，输入为这个三元组及 $z=x_a$。按 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s2) 消去 $z$。预删的行有固定幂节省。每个 $j$ 还保有 $m^{1-o(1)}$ 面旗，使用同一对偶方格的样本。故仍以每格至多 $A^3m^{o(1)}$ 组违反 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 的对偶结论。

<a id="s5"></a>

## 5　两套拟合

可以留 $m^{5-o(1)}$ 个三元组，使
$$
       R_{pia}\simeq U_{p,0}+s_i U_{p,1},\qquad
       T_{pia}\simeq V_{ia,0}-x_p V_{ia,1}.                         \tag{6}
$$
$U$ 按点和斜率段共用，$V$ 按行、参照和横段共用。具体地，先在第 4 节保留的旗上以 $R_{pi}$ 拟合。对 $T$ 把每个 $(i,a)$ 单独分横段。两侧短副本在各自计数上可用同一个足够大的次幂因子截去。用第 3、4 节对每个固定温和下界的幂次节省，把 $e^{-MD^j}$ 的 $j$ 提高得充分慢。每个长副本独立选一对相异旗插值，期望所失为小量，计算同 [1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md) 第 2 节。点侧一次坏旗至多还原 $O(m)$ 个参照，取门槛时也计入此数。星上间距保证系数有温和上界，并可用任意两项重算。
