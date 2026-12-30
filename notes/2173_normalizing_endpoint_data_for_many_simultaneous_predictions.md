# 2173　同一组端点参与多次三步预测时，怎样同时换掉两端的无界私数

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) · [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md) · [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md) · [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md) · [2170](2170_successive_terminal_references_on_a_single_set_of_initial_flags.md) · [有限核验](../experiments/handbook_20261223/ordered_gradient_spaces_and_stationary_walks.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一行上选多个角

假设平面弱网的上极限主幂为 $3/2$，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md)、[2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的早图和精度。固定 $t$ 和一张顶点集为 $[t]$ 的有向图，允许相反方向同时出现，不允许自环。记录包括一条中心行 $i$ 和 $t$ 个有序角
$$
                            i,p_h,j_h,\qquad 1\le h\le t .
$$
每角两面旗，记录总数的尺度为 $m^{3+2t}$。对每条箭头 $h\to k$，取三步路
$$
                          p_h,i,p_k,j_k .
$$
规定在满幂记录上所有箭头都预测成功，即可从
$$
          P_h,A_h(p_h),\ J_k,B_k(j_k),\qquad
                 P_h=(x_{p_h},y_{p_h}),\quad J_k=(s_{j_k},b_{j_k})
$$
及固定维公共参数短读 $s_i$ 至可忽略误差。$A_h$ 长至多 $a$，$B_k$ 长至多 $b$，两者都允许无界，$a,b$ 任意固定。同一位置作起点时共用一份 $A_h$，作终点时共用一份 $B_h$。位置不同则两套数据可以完全不同。式子可逐路另选。可先丢去各角 $j_h=i$ 和各位置共用同一点的记录，均有固定幂节省。

**引理。** 可过子列并保留满幂记录，用至多 $a$ 个有界标记 $U_h$ 和至多 $b$ 个有界标记 $V_h$ 代替相应私数，仍能同时预测。各
$$
                     X_h=(P_h,U_h),\qquad Y_h=(J_h,V_h)
$$
分别按该位置不同的点和末行避开短方程。对每条箭头，$(X_h,Y_k)$ 按记录也避开短方程。

<a id="s2"></a>

## 2　限制记录时的计数

固定任一箭头，给定完整三步路的补法至多 $m^{2t-3+o(1)}$。先用 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 的六步界删去端点对重数过高的路。设端点间路数为 $n_{pj}$，由 $\sum n_{pj}^2\le m^{6+o(1)}$，重数超过 $K$ 的路数至多 $m^{6+o(1)}/K$。选 $K=m^{o(1)}$ 充分大，使删去的记录占比趋零。于是指定该箭头两个端点后的补法至多 $m^{2t-3+o(1)}$。只给一个点或一条末行时上界为 $m^{2t+o(1)}$，给一面起始旗为 $m^{2t-1+o(1)}$，给定一个角为 $m^{2t-2+o(1)}$。涉及这些投影时都可以先剥到补法数仅差次幂因子。有固定幂节省的投影例外乘回以后也有固定幂节省。

因而只要各端向量按标号避开短方程，箭头上的拼接向量也如此。先用 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的笛卡尔积，再用端点对补法上界。固定一端后，另一端向量的检验也成立，逐固定标号取最不利参数，再乘标号数即可。

<a id="s3"></a>

## 3　取不能再添的标记

在子列及满幂限制中选择各位置的有界标记。要求各自连同两坐标按标号避开短方程，且每个标记仅用该端原来的坐标、私数及公共参数短读至可忽略误差。令标记总数最大。初始可用空串。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 输入数限制，每侧每个位置至多为原私数长度，所以最大值存在。

固定箭头 $h\to k$。在现有任何满幂限制中，都能再留满幂使
$$
                         s_i\simeq f(X_h,C_{j_k})                   \tag{1}
$$
其中 $C$ 是末行任意的固定维数据。否则在端点对上选一条路，先限于补法达到相应主幂的端点对，剥到两侧最小度 $m^{3-o(1)}$。$(X_h,s_i)$ 必在固定 $j_k$ 后避开短方程。若有满幂命中，按 $s_i$ 展开，$X_h$ 的条件检验排除系数全小，其余由 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 读根，已得 (1)。选一条路时按**整条路**的补法剥度即可，每对至多 $K$ 条。

于是按 [2170](2170_successive_terminal_references_on_a_single_set_of_initial_flags.md#s2) 的逐末行选择，可固定一个 $j_*$，给 $m^{3-o(1)}$ 个 $p_h$ 添入所选真实斜率，仍按点避开短方程。它可由原 $P_h,A_h$ 和固定的 $J_*,B_k(j_*)$ 及公共参数短读。保留这些 $p_h$ 的全部原记录，无需让实际出现的 $j_k$ 等于 $j_*$。这些点的原记录数各为 $m^{2t-o(1)}$，故违反标记总数最大性。

对末行位置也可用同一论证，固定起点后添入的仍取 $s_i$。因而还能同时要求
$$
                          s_i\simeq g(D_{p_h},Y_k).                  \tag{2}
$$
逐箭头做完，旧结论没有损失。$C,D$ 可以随箭头改变。

<a id="s4"></a>

## 4　两个读法逐端消去额外输入

在 (1) 中用 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s2)，根为 $j_k$，以 $Y_k$ 为初始根向量，$X_h$ 在固定末行后避开短方程。对 (2) 用根 $p_h$，以 $X_h$ 为初始向量。可得到有界扩充 $X_h'=(X_h,D'), Y_k'=(Y_k,C')$，各自按标号避开短方程，且
$$
                f_1(X_h,Y_k,C')\simeq s_i\simeq g_1(X_h,D',Y_k)
$$
有温和邻域和导数界。只需为当前箭头扩充。由第 2 节整个 $(X_h',Y_k')$ 按记录避开短方程。

在满幂记录上，$D_{C'}f_1$ 的各项都可要求可忽略。否则在有温和下界的一项上用 [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md#s1) 检验 $f_1-g_1\simeq0$，目标变量是整个拼接向量，无其他未知变量，违反排除。这里同样可用慢增门槛一次处理各项。再看
$$
                         z-f_1(X_h,Y_k,C')\simeq0
$$
的目标 $(X_h,Y_k,z)$ 和未给变量 $C'$，取真值 $z=s_i$。$z$ 列为一，其余未给列可忽略。由 [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md#s1) 得到目标的非零短关系。已知 $(X_h,Y_k)$ 避开短方程，按 $z$ 展开并读根即可。此法消去 $C'$ 时没有把它作为公共参数。做完有限多条箭头就得结论。$\square$
