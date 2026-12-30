# 2134　多走一步，固定新根后仍可能损失的独立标记数至多减半

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md) · [2128](2128_one_independent_terminal_mark_for_each_step_of_a_path.md) · [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md) · [有限核验](../experiments/handbook_20261223/overlapping_covectors_and_halving_on_a_path.py)

<a id="main"></a>

假设平面弱网上极限主幂为 $3/2$。图及序列口径用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md)、[2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1)，固定根后避开短方程的含义见 [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md#s2)。

**定理。** 给每个可用末端 $p$ 固定 $a$ 个有界标记 $U_p$，与该末端的两坐标共同避开短方程。取长度 $l\ge1$ 的路。若
$$
                               a\le 2^l-1 ,
$$
则在固定起始标号后，沿路 $l$ 个非根位置的第一坐标和末端全部 $a$ 个标记一起避开短方程，按 $m^{3+l}$ 计。允许逐根给任意固定维参数，逐路另选式子。点读横坐标，行读斜率。对更大的固定 $a$，在任意满幂子族中可过子列并留满幂，使至多 $\lfloor a/2^l\rfloor$ 个标记需要从其他项读出，其余项一起避开短方程，仍允许固定根后的检验。

<a id="s1"></a>

## 1　一次换根

点 $p$ 上有记录 $\omega$，至多 $m^{b+o(1)}$ 份，按 $m^{3+b}$ 计。给有界向量 $Z,U$，其中 $U$ 有 $d$ 项。假定

* $(P,Z,U)$ 全局避开短方程；
* 固定 $p$ 后，$Z$ 避开短方程，而 $U$ 可由 $Z$ 和点私数短读至可忽略误差。

接一条相邻行 $i$，可取任意满幂的 $(p,\omega,i)$。则过子列并留满幂后，固定 $i$ 时可保留
$$
                              (x_p,Z,U_F)
$$
避开短方程，剩下的 $U_R$ 能由这些项及行私数短读，且
$$
                             2|R|\le d .                             \tag{1}
$$

先用 [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md#s2) 得到 $(x_p,Z)$ 在固定行后的排除。逐项试加 $U$。能加就加入，失败就按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 逐行代参后读根，留满幂记录，所需的参数并入行私数。得到一组 $F$ 和其补集 $R$，此时尚未估计 $|R|$。

对每个剩余分量依次用 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s1) 的有界参照法，输入向量换成整个 $(x_p,Z,U_F)$。每行的记录数尺度改成 $m^{1+b}$，按新向量展开，在固定行的条件下逐行选最有利前缀。初始已知的行两坐标按行避开短方程。具体计数同 [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md#s3) 开头。每次只在已保留的满幂记录上重做，$F$ 不变。合并各次参照与行坐标成有界 $X_i$，得到
$$
                        U_R\simeq F_{vi}(x_p,Z,U_F,X_i),
                           \qquad v=(p,\omega).
$$
在全部变量上有温和邻域和前两阶导数界。另从原有的逐点读法得到 $U\simeq G_v(Z)$，$G_v$ 可用点私数。因 $Z$ 在固定点后避开短方程，按 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 引理 1，仍可要求关于 $Z$ 的同样界。$Z$ 为空时用常数。

<a id="s2"></a>

## 2　检验重叠

在 [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md) 中取
$$
 \begin{split}
       Y_v&=(P,Z,U),\\
       E_{vi}&=\big(y_p-s_i x_p-b_i,\ U_R-F_{vi}(x_p,Z,U_F,X_i)\big).
 \end{split}
$$
每面旗有 $c=1+|R|$ 个方程。关于 $Y_v$ 的矩阵 $A_{vi}$ 在 $y_p,U_R$ 列有单位子式。另一方面，对同一份 $v$，所有余行都满足
$$
                    A_{vi}\begin{pmatrix}0\\ I\\ D_ZG_v\end{pmatrix}
                         \simeq0                                    \tag{2}
$$
其中零块有两行。

确实，把 $U$ 替成 $G_v(Z)$，原方程的残差仍可忽略。若 (2) 在一项上有温和下界，可把 $P$、点私数和 $X_i$ 固定，在 $Z$ 上用邻近单根或 [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md)，得一条非零短关系。逐点选使坏记录最多的邻行，再乘 $m^{1+o(1)}$，违反固定点后 $Z$ 的排除。故对每个固定温和门槛都可删有固定幂节省的记录，慢增门槛即可使 (2) 在余项上一致成立。空 $Z$ 不用这步。

因此同一 $v$ 的任意两面余旗叠起来，$Z$ 列都是 $U$ 列的温和线性组合至可忽略误差，至多剩 $2+d$ 列。若 $2(1+|R|)>2+d$，所有 $2c$ 阶子式可忽略，与 [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md#main) 矛盾。这就证明 (1)。

<a id="s3"></a>

## 3　从末端沿路走回去

取任意满幂路族。尚未走步时，$Z$ 为空，$U$ 为末端给的 $a$ 项，直接可用末端私数读出。每次从已走的路段接入一个新根。旧路段长 $t$，以当前根为中心，它是一份 $b=t$ 的记录。每一长度的投影都有满幂，因为未走部分每步最多补 $m^{1+o(1)}$ 种。

需要留意，某一步随意限制到满幂的短路段，未必还能补足长路。可以先从全长路逐层删去补法不足 $m^{l-t-o(1)}$ 的长度 $t$ 末段，$0\le t<l$，只损失小量。可对所有层按统一的充分小次幂比例反复剥度，每一末段至多付一次。以后每次留短段时保留其在这份剥好集合中的全部补法。由此下一步始终可用第 1 节。

每次把新加入的第一坐标和 $U_F$ 都并入新的 $Z$，余下的作新 $U$。固定新根后已有所需两条条件中的第二条。全局排除也保持，因为从末端两坐标、全部标记出发，逐根参数检验 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) 可加沿路的全部自由坐标，再以 $y=sx+b+O(\tau)$ 逐步把根的两坐标移到新根，详见 [2128](2128_one_independent_terminal_mark_for_each_step_of_a_path.md#s2)。这一步没有在换根时扔掉任何标记。对偶方向完全相同。

经过 $l$ 次，剩余数至多 $\lfloor a/2^l\rfloor$。若此数为零，在最初任一满幂限制中均可留满幂全部通过。假如原族有满幂命中，从该限制开始就会矛盾。$\square$

[2128](2128_one_independent_terminal_mark_for_each_step_of_a_path.md#s3) 的逐枝接树版本相应可用 $2^l-1$ 代替 $l$。此处控制的是沿已选路的隐藏坐标，尚未排除上极限主幂 $3/2$ 本身。
