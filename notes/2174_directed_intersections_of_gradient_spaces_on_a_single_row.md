# 2174　三步预测把同一行上各位置的导数子空间按箭头交起来

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md) · [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md) · [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md) · [2173](2173_normalizing_endpoint_data_for_many_simultaneous_predictions.md) · [有限核验](../experiments/handbook_20261223/ordered_gradient_spaces_and_stationary_walks.py)

<a id="main"></a>

<a id="s1"></a>

## 1　共用一份中心行坐标

用 [2173](2173_normalizing_endpoint_data_for_many_simultaneous_predictions.md) 的假设和归一化，设在 $m^{3+2t-o(1)}$ 份记录上指定的全部箭头都预测成功。下面可以继续留满幂。每个位置 $h$ 有两种观察，都看作在中心行 $i$ 上。

* 出发时观察 $(P_h,U_h)$，输入一面旗 $(i,p_h)$。
* 到达时观察 $(P_h,s_{j_h},V_h)$，输入一个角 $(i,p_h,j_h)$。由 $b_{j_h}\simeq y_{p_h}-s_{j_h}x_{p_h}$，这和给 $(x_{p_h},J_h,V_h)$ 等价。

出发观察按不同点避开短方程。到达观察按不同 $(p_h,j_h)$ 避开短方程，尺度为 $m^4$。先用 $(J_h,V_h)$ 的排除，再在固定 $j_h$ 后用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 加入 $x_{p_h}$。上述双向多项式换元只损失温和因子。

取同一份行向量 $L_i=(s_i,b_i,C_i)$，有界且按不同行避开短方程。两种观察各写为自由项 $Z$ 与
$$
                          W\simeq\Phi(L_i,Z).
$$
出发时由 [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md#s1) 的一步结论及 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s3)，自由项可取 $x_{p_h}$ 和除至多 $u=\lfloor a/2\rfloor$ 项外的 $U_h$。到达时由 [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md#s3) 的两步结论，自由项可取 $x_{p_h},s_{j_h}$ 和除至多 $v=\lfloor b/4\rfloor$ 项外的 $V_h$。这里仅使用 $i,p_h,j_h$ 两步。两种 $Z$ 分别在固定 $i$ 后避开短方程。将余项按 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s2) 换为有界的参照读法，每次扩充 $L_i$ 而保留全部旧列。两种读法中 $y_{p_h}$ 都用普通关联式。

以上各操作只在相应旗或角的投影上做，每次开始先剥到投影的补法只差次幂因子，保留投影时带回所有原补法，参见 [2173](2173_normalizing_endpoint_data_for_many_simultaneous_predictions.md#s2)。两次读法的指标可以不同。每个实际角使用的是已经固定的两份读法。

<a id="s2"></a>

## 2　箭头给出交

记 $A_h,B_h$ 分别为出发、到达读法中 $-D_{L_i}\Phi$ 的行阵，行数为 $1+u_h,1+v_h$，其中 $u_h\le u,v_h\le v$。它们都有一行
$$
                             (-x_{p_h},-1,0).
$$
两阵各自都有温和的行满秩子式。理由同 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s4) 末段，若不存在，取极大温和子式消元，对观察向量给出非零短关系。每个位置分别按其观察的计数尺度排除，再乘回中心行及其余角的选择。

若有箭头 $h\to k$，则
$$
                               \binom{A_h}{B_k}                     \tag{1}
$$
的所有行数阶子式均可忽略。事实上，出发自由项和到达自由项来自不同位置，与 $L_i$ 拼起来避开短方程。按行先加出发再加到达，分别用固定行的检验，最后乘回补法。若 (1) 有温和的满阶子式，[2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s4) 会使这两个观察向量的拼接避开短方程。可它们可由
$$
                            (P_h,U_h,J_k,V_k)
$$
短读，输入比输出少一。先用 [2173](2173_normalizing_endpoint_data_for_many_simultaneous_predictions.md) 读 $s_i$，再用
$$
     x_{p_k}\simeq \frac{y_{p_h}-b_{j_k}-s_i x_{p_h}}{s_{j_k}-s_i},
            \qquad y_{p_k}\simeq b_{j_k}+s_{j_k}x_{p_k}.
$$
分母模至少 $1/m$，所用两行不同。由 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 矛盾。有限多个位置和箭头可用统一的慢增门槛。

<a id="s3"></a>

## 3　同一位置的两份记录

在每个位置把同一个角的 $A_h,B_h$ 叠起来，取温和秩的极大整数 $d_h$，保留满幂记录使某 $d_h$ 阶子式有统一温和下界，而更大阶全部可忽略。按子式选出的 $d_h$ 行记作 $D_h$，它们以温和系数张成其余行至可忽略误差。不同位置可以用不同的选择。所选各行都来自原短方程。

可要求同一位置同一行内任取两个角，除至多 $m^{4-\nu}$ 对外，叠起两个 $D_h$ 都有 $2d_h$ 阶子式具温和下界，$\nu>0$ 固定。这里按每行最多 $m^{2+o(1)}$ 个角计。

**证明。** 对每角的 $D_h$ 取全体 $d_h$ 阶子式向量。按 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s2) 的最小维数法，在行内取固定维数的近似张成空间，计数尺度从 $m$ 改为 $m^2$。可要求向量到该空间的距离可忽略，落在任意低维空间的某个温和厚度内的角至多 $m^{2-\eta}$ 个，$\eta>0$ 固定。各行按 $m^{2-o(1)}$ 个角剥度。选择对有限多个位置依次作，补法由第 1 节控制。后续限制不会增大任何例外数。

两个 $D_h$ 的每个 $2d_h$ 阶子式都是这两个向量的双线性式。若在满幂多行上这些式子限制到相应空间的范数都可忽略，则每对角的相应子式都可忽略。现在对每个 $p_h$ 只保留一个 $j_h$，取它使该位置留下的中心行数最多。至多损失 $m^{1+o(1)}$ 倍，仍有 $m^{4-o(1)}$ 面旗。于是对侧数据 $(P_h,U_h,s_{j_h},V_h)$ 都是逐点固定的。用 [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md) 的对偶形式，目标为按行避开短方程的 $L_i$，方程取 $D_h$ 对应的 $d_h$ 条，矛盾。这里允许给每面旗另选原方程，不需要对侧数据按点独立。

故可丢去有固定幂节省的行，使每行至少一个这样的双线性式有限制范数的温和下界。先固定一个见证方向，对另一变量用低维空间排除。再对所得线性式用一次同一排除。除至多 $m^{4-\nu}$ 对外，所取的双线性式有统一温和下界，证明完毕。

<a id="s4"></a>

## 4　丢掉两列后

为说明线性代数结论，可在固定有限份角的矩阵条目及所用温和见证上作如下约定。过子列使每个所需标量、每个所需子式，要么有统一温和下界，要么可忽略。只需有限项时可逐项取子列。若需当作同一个域来算，则对这些温和序列生成的可数个整系数多项式逐个取子列，再取对角。每个所得序列或者可忽略，或者绝对值有温和下界。可忽略序列构成该环的素理想。取商再取分式域，即得特征零域。温和下界保证在域内非零，所有规定的秩关系都保留。不能把任意实系数当成预先给出的短式。

在该域中去掉行阵的前两列，记所得行空间为 $S_h,T_h$，分别对应 $A_h,B_h$。若同一位置取两个满足第 3 节横截结论的角，则每角的整个 $D_h$ 行空间与前两坐标平面的交恰为已知的一条直线。否则两份 $D_h$ 必相交。这两条直线不同，从而张成前两坐标平面。所以
$$
         \dim S_h=u_h,\qquad \dim T_h=v_h,
$$
并且两份角的 $S_h+T_h$ 互不相交于非零向量。这里用到两份 $D_h$ 的和在投影后恰好掉两维。

对箭头 $h\to k$，对应两点不同且同行横距至少 $1/m$，所以 (1) 的行空间投影时也恰掉两维。(1) 的降秩因此给出
$$
                             S_h\cap T_k\ne0 .                      \tag{2}
$$
这说明保留整个角的两个方向很重要。两份不同角的出发空间和到达空间必须横截，一条成功箭头却要求相应两空间有交。
