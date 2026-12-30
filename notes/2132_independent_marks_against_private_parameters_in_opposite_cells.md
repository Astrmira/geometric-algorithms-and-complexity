# 2132　给对侧的每个小格任意一份实参数，仍不能约束这一侧的独立标记

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md) · [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md) · [2130](2130_a_remote_point_with_its_marks_inside_a_two_step_walk.md) · [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md) · [有限核验](../experiments/handbook_20261223/overlapping_covectors_and_halving_on_a_path.py)

<a id="main"></a>

假设平面弱网上极限主幂为 $3/2$。用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图及 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的预算。每点 $p$ 有至多 $m^{b+o(1)}$ 份记录 $\omega$，$b\ge0$ 固定。每份记录有固定维有界标记 $U_\omega$。在 $m^{3+b+o(1)}$ 份记录上
$$
                         (P,U_\omega),\qquad P=(x_p,y_p)
$$
避开短方程。

**定理。** 取固定 $0<a<1$。把行坐标 $(s_i,b_i)$ 分入边长 $\asymp B/m$ 的二进方格 $A$，$B=m^a$。在 $(p,\omega,i)$ 上，$i$ 经过 $p$，逐格给任意固定维参数后，$(P,U_\omega)$ 仍避开短方程，按 $m^{4+b}$ 计。每格参数可以依赖全部数据，代入后再检验非零和归一化。可作对偶。

这补上 [2130](2130_a_remote_point_with_its_marks_inside_a_two_step_walk.md) 中两端只隔一步的情形。给参数的是**对侧**的格子。

<a id="s1"></a>

## 1　计数及光滑读法

逐项加入标记。空标记由 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 得到，再乘记录数上界。假设 $V=(P,Z_\omega)$ 已有定理的结论，下一项为 $u=u_\omega$。若失败，按 $u$ 展开，排除系数全小，用 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 读根。在满幂旗记录上可用 $V$ 和本格任意给定的 $d$ 个实数短读 $u$，$d$ 固定。

写 $v=(p,\omega)$。一个 $v$ 在 $A$ 内至多见 $O(B)$ 条行，共见 $O(m/B)$ 格。每格至多 $m^{1+o(1)}B^2$ 条行，每条行至多 $m^{1+b+o(1)}$ 份旗记录。可将同一 $(v,A)$ 合为一项，只选一份读法，保留所并的旗记录作计数。剥到每项至少 $Bm^{-o(1)}$ 面旗、每个非空格至少 $m^{2+b-o(1)}B$ 项。只用总项数 $O(m^{4+b+o(1)}/B)$ 和总格数 $O((m/B)^2)$ 即可。相应上界也成立。故 $V$ 的逐格排除在合并后按 $m^{4+b}/B$ 仍成立，乘回每项的旗数下界即可。

按 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s1) 取每格至多 $d$ 份真实参照，组成有界向量 $C_A$，得到
$$
                  u_\omega\simeq F_{vA}(V,C_A).                    \tag{1}
$$
在全部输入上均有温和邻域及前两阶导数界。具体地，格数尺度为 $(m/B)^2$，每格项数尺度为 $n=m^{2+b}B$。同行取样改成同格取样，选 $k$ 项的计数尺度为 $(m/B)^2 n^k$。从空前缀开始，每加入一份 $V$ 时，按新向量展开，逐格用最坏旧前缀，再乘 $n^k m^{o(1)}$。若 $d+1$ 份 $V,u$ 都能独立加入，原输入 $d$ 项和这 $d+1$ 份 $V$ 不够读出它们，违反 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2)。第一次失败时在全局独立的前缀和新 $V$ 上读 $u$，用 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 引理 1，然后逐格固定前缀。这就给出 (1)，没有对原来的无界参数求导。

<a id="s2"></a>

## 2　每次只用原小格里的参照

置 $g_{vA}=D_CF_{vA}$，$h_{vA}=D_VF_{vA}$。在 $g$ 上用 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s2)，按 $A$ 分组，项数尺度用 $n$ 替换 $m$。保留满幂项。有固定整数 $r\ge0$ 及固定 $\eta>0$，各格向量可忽略地靠近一个 $r$ 维空间。任一低维子空间的某个统一温和厚度内至多 $n m^{-\eta}$ 项。该选择在以后的满幂限制及重新剥度后仍能使用。

令 $B\le K\le m$，用边长 $\asymp K/m$ 的祖先格，根格收全部。先假设每个这样的格内，同一 $v$ 在各个余小格上有
$$
                         h_{vA}\simeq h_{vA'}.                     \tag{2}
$$
当 $K=B$ 时自动成立。我们证明，可在每个祖先格只给 $r$ 个原小格的 $C$ 作输入，保留满幂项，使每个留下的小格 $A$ 都能由固定大小的短方程组、在一阶行空间内给出它的每一个
$$
                             g_{vA}\,dC_A                           \tag{3}
$$
至可忽略误差，系数温和。除所给的 $C$ 外不输入任何真实数据。对已给的小格取微分为零。$r=0$ 时直接成立。

若 $K=B$，直接给本格。若 $K/B$ 是 $m$ 的固定正次幂，先剥度，使每项在原格至少有 $Bm^{-o(1)}$ 条行，每个出现的 $v$ 在祖先格至少有 $Km^{-o(1)}$ 条行，每个出现的小格至少有 $nm^{-o(1)}$ 项。可同时做到，因为 $v$ 在祖先层的副本数至多 $m^{4+b+o(1)}/K$，其余两项由第 1 节。对给定的目标小格 $A$，每个 $v$ 经斜率相距至少 $(K/m)m^{-o(1)}$ 的行，至少还能见 $(K/B)m^{-o(1)}$ 个小格 $A'$。这里距离取相对于 $A$ 的斜率区间，按同点斜率间距去掉近处即可。

固定这样横向分开的 $A,A'$。二者共同的 $v$ 数至多
$$
                          n(B/K)m^{o(1)} .                          \tag{4}
$$
取两格中心直线。共同点同时在它们的 $O(B/m)$ 邻域内，横坐标落在长 $O((B/K)m^{o(1)})$ 的区间。数 $A$ 内每条行上的横坐标，乘行数与每点记录数上界，再除以每项旗数下界，得
$$
           m^{1+o(1)}B^2\cdot (mB/K)m^{o(1)}
                        \cdot m^{b+o(1)}/B=n(B/K)m^{o(1)} .
$$

在一个祖先格内独立均匀抽 $r$ 个小格，允许空格。对固定目标 $A$，每次尚未取满基时，仍有 $nm^{-o(1)}$ 个可扩张的 $v$。乘上每项的可见小格数，再除以 (4)，这一步至少有 $(K/B)^2m^{-o(1)}$ 个小格可用。故顺次得到一组温和的基的概率至少 $m^{-o(1)}$。按期望逐祖先格固定抽样，按项目数加权仍留满幂。作参照用的小格无须被保留作目标。

对基的每一项连接
$$
                    F_{vA}(W,C_A)-F_{vA'}(W,C_{A'})\simeq0 .
$$
其中 $C_{A'}$ 已给，$W$ 取实际 $V$ 而不输入。由 (2)，$W$ 列可忽略。此式给出基向量乘 $dC_A$，从而温和地生成 (3)。这一步始终只用原来 (1) 的至多 $r$ 个差式。

<a id="s3"></a>

## 3　为何能把相同导数的范围扩大

从 $K$ 到 $K'=Km^\theta$，末步可缩短。在新格内比较同一 $v$ 的两项，分别接上第 2 节已有的方程组。加上
$$
                 F_{vA}(V,C_A)-F_{vA'}(V,C_{A'})\simeq0 ,
$$
这次 $V$ 是目标，其他连接式中的 $W$ 是各自未给变量。由 (3)，一阶行空间含
$$
                         (h_{vA}-h_{vA'})dV
$$
至可忽略误差。若差有温和下界，按 [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md#s1) 得到代入两组旧参照后关于 $V$ 的非零短关系。每个新格只需 $O(m^{4\theta})$ 个有序参照组对。每个 $v$ 在新格只要有一对违反，就可以用这对关系给这个 $v$ 的**全部**本格旗记录计费。

步长可预先固定。第 2 节每次都从原小格重做，故本次投影的参数维数及短预算幂次有统一上界。由对 $V$ 的归纳假设，在原格 $A$ 给单组参数时，对此上界有固定幂节省，且门槛可统一取某个 $\exp(-MD^t)$，$t$ 固定。否则令 $t$ 慢增可得合格门槛反例，如 [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md#s1)。新格的每组参数也能下发给所有原格。因此取 $4\theta$ 小于此节省即可。对任意固定温和下界排除满幂违例后，慢增门槛，删除小量旗记录，可在新格要求 (2)。应用 [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md) 时如需固定非退化子式，可先按满幂违例取子族，这不影响计费。

在新格按第 2 节重做。只用固定多次到根。在根给 $r$ 份共同参照，取一份 (1) 加上 (3) 的见证，把 $(V,u)$ 作为目标。其一阶行空间含 $du-h_{vA}dV$ 至可忽略误差。再用 [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md) 即与 $(V,u)$ 的全局排除矛盾，因为每份点记录至多乘回 $m^{1+o(1)}$ 条行。归纳完成。$\square$
