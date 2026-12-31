# 2323　每个标号可另选一个多项式，小残差的计数门槛为 $m^{5/2+\epsilon}$

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md) · [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md) · [2322](2322_reading_a_near_zero_on_all_but_one_direction.md) · [有限核验](../experiments/handbook_20261223/activation_colors_late_exponents_and_directional_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两坐标间的任意方程

仍取 [2320](2320_late_scales_on_sparse_subsets_and_linear_parameter_costs.md#s1) 的一般临界早图，$L=\ln(1/\tau)$。任取 $r$ 个实数为 $\Theta$，每个标号任选一份整系数多项式 $P_v(\Theta,T,Z)$。总次数至多 $D\ge2$，系数一范数至多 $e^H$，$H\ge1$。在原点侧取 $(t_v,z_v)=(x_p,y_p)$，在原行侧取 $(t_v,z_v)=(s_i,b_i)$。

**定理。** 对任意固定 $\epsilon>0$，有常数 $C$ 使当
$$
                      B=(H+\ln(2m))D^{C(r+1)}\le L                 \tag{1}
$$
时，任一侧满足下式的标号少于 $m^{5/2+\epsilon}$ 个
$$
     P_v(\Theta,\cdot,\cdot)\ne0,\qquad
     |P_v(\Theta,t_v,z_v)|\le e^{-B}
                      \|P_v(\Theta,\cdot,\cdot)\|_\infty .         \tag{2}
$$
特别地，允许每个标号各靠近一条不同的实代数曲线，距离至多 $e^{-B}$，常数 $C$ 略加大即可。确实在有界盒内，按代参后最大系数模归一，一阶导数有 $\exp(O(D\ln(2D)))$ 的上界。直接对 (2) 而言不必假设附近有实零点。

例如 $D$ 固定、$H=O(\ln m)$、$r$ 固定，只需检验到固定负幂。若 $D$ 固定、$H=m^{o(1)}$，要求误差 $e^{-m^\delta}$，$0<\delta<1$，则可以取 $r\le c_\delta\ln m$，小常数也随 $D,\epsilon$ 选择。与 [2321](2321_seven_thirds_for_rational_single_coordinate_predictions.md#s1) 不同，这里可以用非线性关系和较低精度。

<a id="s2"></a>

## 2　只丢每个位置很少的邻居

若定理失败，取 $C=C_m$ 沿反例趋于无穷。记成功标号为位置，相对一侧为行，采用 [2321 第 2 节](2321_seven_thirds_for_rational_single_coordinate_predictions.md#s2) 的两种对偶记法。于是 $z_v=c_i t_v+d_i+O(\tau)$，同位置的行斜率间距大于 $1/m$。

预定误差层
$$
                      R_l=B/(100 D)^{l+1},\qquad l\ge0 .
$$
取 $K_m\to\infty$ 充分慢，$K_m=m^{o(1)}$，对所有 $0\le l\le K_m$ 均有 $R_l\gg D^2\ln(2mD)$，且对每个固定 $A$ 都有
$$
                   \frac{R_{K_m}}{(H+\ln(2m))D^{A(r+1)}}
                                 \longrightarrow\infty .          \tag{3}
$$
例如取 $\lfloor\min(\sqrt{C_m},\ln m)\rfloor$。各位置先按 [2322](2322_reading_a_near_zero_on_all_but_one_direction.md#s1) 对这些层逐个删掉至多一个坏方向，仍有 $m^{1+o(1)}$ 个邻居。这里 $O(\tau)$ 可用 $e^{-R_0}$ 控制。

和 [2321](2321_seven_thirds_for_rational_single_coordinate_predictions.md#s2) 一样分档、剥低度。若位置数主幂为 $2+\alpha$，则留下的行数主幂 $j\le3$，长度主幂 $b\ge\alpha\ge1/2+\epsilon$。由 $j<2+2b$，用 [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s1) 以固定多个种子行，在固定轮内得到至少 $m^{2+b/2}$ 条行。这里先取子列固定两个主幂，再用引理。无须预知轮数来删方向。

<a id="s3"></a>

## 3　逐轮读数

把种子行各自的两项真值添入 $\Theta$。若一行两项的误差至多 $e^{-R_l}$，对其相邻位置用 [2322](2322_reading_a_near_zero_on_all_but_one_direction.md#s3) 读 $t_v$，通过近似行方程读 $z_v$。二者误差至多 $O(e^{-R_l/(8D)})$。用任意两个这样的不同位置插值出新行，因横距大于 $1/m$，新行误差至多 $m^{O(1)}e^{-R_l/(8D)}\le e^{-R_{l+1}}$。这同时包括原关联残差。所有已知行可继续使用。

总轮数固定，每份读数只展开固定个叶子和内部节点。把中间结果用局部实变量表示，保证分母非零，所有根按符号指定。总次数至多 $D^{O(1)}$，对数一范数至多 $(H+1)D^{O(1)}$，局部量词数固定，实参数共 $r+O(1)$ 个。由 (3)，所得精度强于 [2318 式 (1)](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s1) 所需，且其预算确实不超过 $L$。现在有至少 $m^{2+b/2}$ 个原图同侧标号的两项都可读出，矛盾。

这个证明的插值阶段用固定多个种子，因而无需限制每次代入所引入的代数扩张次数的乘积。要继续向平方靠近，若使用增长的种子表，还须控制许多不同曲线之间的联合读数。
