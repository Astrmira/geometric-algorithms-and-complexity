# 2120　三步路两端各查两个私有实数，逐路换公式仍猜不中

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md) · [1953](1953_reading_the_opposite_mark_along_a_three_step_path.md) · [1954](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md) · [2115](2115_one_private_real_against_four_on_a_three_step_path.md) · [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md) · [2117](2117_two_marked_coordinates_and_five_inputs_at_distance_two.md) · [2118](2118_changing_scalar_coordinates_at_a_middle_flag.md) · [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md) · [有限核验](../experiments/handbook_20261223/changes_of_scalar_coordinates_and_two_private_reals.py)

<a id="main"></a>

假设平面一般凸集弱网的上极限主幂为 $3/2$，取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图。对 $p,i,q,j$ 三步路给出起点和末行的真实坐标。每点、每行各有自己的实数表，值任意。

**定理。** 在 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#main) 的两个精度结论中也允许**每端各取两个实数**。即固定公共参数组的维数和局部量词数后，存在 $C,\sigma>0$，使
$$
       D\ge2,\quad H\ge1,\qquad B=D^C(H+\log(2m))\le\log(1/\tau)
$$
时，每张私表至多 $m^\sigma$ 项、公共参数表至多 $m^\sigma$ 组，各路任选下标和一组，任选由次数至多 $D$、系数和范数至多 $e^H$ 的整式构成的单值公式，将 $s_i$ 读至误差 $e^{-B}$ 的路至多 $m^{6-\sigma}$ 条。代参后非零的一元式归一化小值检验同界。目标改为 $x_q$ 也成立。不同路的公式、下标都可不同。全图有 $m^{6+o(1)}$ 条路。

沿反例列作 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#s2) 的最常用下标选择和目标转换。由 [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md)、[2117](2117_two_marked_coordinates_and_five_inputs_at_distance_two.md)、[2118](2118_changing_scalar_coordinates_at_a_middle_flag.md) 得到满幂中间旗上的标量传递，及每个顶点自己的两项辅助输入。由 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md) 在初层得到一阶相容。下面完成从局部到全图的一步。

<a id="s1"></a>

## 1　每次放大只传三步

在任一平衡层 $t=m^a,\ 3/8\le a\le1$，假设有 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md#s1) 式 (1) 的相容矩阵，在块内各自共用。允许矩阵界 $e^S$、相容误差 $e^{-R}$，其中 $R\gg_*S$ 合格。点端的二维参照和标量写 $z,u$，行端写 $w,v$，几何坐标为 $X=(x,y),L=(s,b)$。

按 [1953](1953_reading_the_opposite_mark_along_a_three_step_path.md) 第 2 节，每块取一条起始行和一个起始点，使用各自的坐标、二维参照和标量。可留满幂旗，两端都能分别经无立即回退的三步从相应起点到达。这里仅用真实标号和旗作计数，不按临时数据再分裂图。对每个目标标号固定一条这样的路。

以目标为点为例。给定起始行，给定目标几何坐标 $X$ 和本点的 $z$，三步路内部的点和行由一个几何变量及关联式重建。可取中间点横坐标，先用起始行，再连到目标点。其余未知输入是两内部标号的参照，各有两项。合记五个变量为 $\theta$。将三次传递依次代入得短式
$$
                              h(X,z,\theta).
$$
在真实输入处它满足
$$
      h\simeq u,\qquad \partial_\theta h\simeq0,\qquad
                               \partial_z h\simeq C_X,             \tag{1}
$$
其中 $C_X$ 见 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md#s2) 式 (2)。事实上，沿几何变量微分时起点固定，依次应用相容式，末点几何坐标同样固定，导数可忽略。参照方向沿用该篇式 (3)，在内部抵消，只在末端留下 $C_X$。各重建分母模至少 $1/m$，实际几何替换误差至多 $m^{O(1)}\tau$，局部有温和的前两阶导数界。对行端同样得到 $g(L,w,\phi)$，值接近 $v$，对 $\phi$ 的偏导可忽略，对 $w$ 的偏导接近 $C_L$。

这一层暂不选取五个变量的数值作为新的公共参数，也不对它们选根。下一层利用的是 (1) 的驻值条件。

<a id="s2"></a>

## 2　无需知道辅助输入的分布

取下一层 $t'$，增长步长足够小。在大块中，对每个顶点选择已有的一份 $h$ 或 $g$ 连同实际中间变量，供它在本块中的全部余旗使用。一对起点所需的旧块参数组至多 $O((t'/t)^8)$ 种，如 [1954](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md) 第 2 节。步长选到满足 [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md) 的组数限制。每次新取的 $h,g$ 都从三步直接构成，没有把旧的表达式嵌套进去。

对每面旗考察
$$
 \begin{split}
    E(Z,\lambda)&=h((x,sx+b),z,\theta)
                         -F(Z,z,w,g((s,b),w,\phi)),\\
    Z&=(x,s,b),\qquad \lambda=(z,w,\theta,\phi).
 \end{split}
$$
沿用的 $F$ 是原传递式。它只用公共参数，$z,w$ 为明确的变量。真实值处有
$$
                     E\simeq0,\qquad D_\lambda E\simeq0.            \tag{2}
$$
对 $\theta,\phi$ 用 (1)。对 $z$ 用 $C_X-F_z\simeq0$，对 $w$ 用 $F_w+F_v C_L\simeq0$。这里顶点虽从小块中取读法，$C_X,C_L$ 却是各顶点在整张保留图上的同一个值。

现在证明去少量旗后 $D_Z E\simeq0$。若某一分量模有温和下界且仍占满幂，就把另两个几何坐标当作输入，以该分量对应的坐标作待求根，未知变量取 $\lambda$。由 (2) 及 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md#s1) 的消元，根可只从其余两个几何坐标和起点参数短读至可忽略误差。所用变量在固定盒内，真值处二阶导数温和，附近的正规根满足同样的驻值估计。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的图投影，三个真实几何坐标就有一条归一化可忽略残差的非零短关系，违反 [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md) 的分块结论。对每个固定温和下界排除后，按 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#s5) 的慢增选择可得所称的导数误差。

取 $U_X=D_X h,V_L=D_L g$，偏导时本端参照及全部中间变量不动。$D_Z E\simeq0$ 正是 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md#s1) 式 (1)。因此可重新做第 1 节。自始至终没要求一份人为选定的参照向量能和几何坐标一起避开分块短方程。

<a id="s3"></a>

## 3　保留足够多的备用参照

固定次放大到根块，仍有 $m^{4-o(1)}$ 面旗，点端有 (1) 的读法。每个余点任选一面余旗。按 [2118](2118_changing_scalar_coordinates_at_a_middle_flag.md#s1)，该旗有 $m^{1-o(1)}$ 个点端备用参照，每个给 $H(X,z,z',u)$。虽然 $C_X$ 原由固定备用式定义，**对这里的每个 $H$** 仍有
$$
                              H_z+H_u C_X\simeq0 .
$$
确实对该旗的 (4) 以 $z$ 求导，右侧不含 $z$，而原式的 $F_z\simeq C_X$。真值处的标量代换误差可由二阶界吸收。

所以在真实输入处
$$
                  H(X,z,z',h(X,z,\theta))\simeq u',
       \qquad D_{z,\theta}\big[H(X,z,z',h(X,z,\theta))\big]\simeq0 .
$$
把 $X,z'$ 留作输入。按 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md#s1) 的驻值消元，$u'$ 只用这些数及根块公共参数就能短读。根块有 $m^{3-o(1)}$ 个不同余点，每点的不同备用参照产生不同的邻行标号，故合计是 $m^{4-o(1)}$ 个不同点行对。由 [2118](2118_changing_scalar_coordinates_at_a_middle_flag.md#s4)，这批 $(X,z',u')$ 仍避开短方程。四项输入短读五项，矛盾。$\square$

**范围。** 这是上极限主幂等于 $3/2$ 时的必要条件。合并 [2115](2115_one_private_real_against_four_on_a_three_step_path.md)，目前这两种证明允许每端同时查两项，或一端一项、另一端四项。推导没有改变一般凸集弱网的上下界。
