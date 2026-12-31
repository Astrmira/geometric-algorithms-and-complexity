# 2236　各处另定射影投影，格内逐点换有理式也读不到满幂多方向

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2230](2230_a_power_saving_for_independent_algebraic_curves_in_the_smallest_cells.md) · [2233](2233_thin_boxes_down_to_arbitrary_positive_powers_and_a_single_horizontal_interval.md) · [2234](2234_local_tables_for_rescaled_collinearity_coefficients.md) · [2235](2235_cell_tables_after_separate_affine_changes_on_each_line.md) · [有限核验](../experiments/handbook_20261223/block_design_pruning_and_projective_rescalings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个位置只需给出一维方向

假设平面弱网的上极限主幂达到 $3/2$，用 [2225](2225_local_tables_in_cells_at_the_scale_of_the_star_spacing.md#s1) 的早图。固定 $0\le\rho,\theta<1$ 和 $0<a<1-\rho$，$0<\beta\le1$。斜率格长 $m^{a-1}$，左端记 $s_0$。旗在本格内再按两种尺度分块，两个坐标是 $x,y-s_0x$。

| 块 | 横向宽度 | 另一宽度 | 给定数据 |
|---|---|---|---|
| 大块 | $m^{\beta-1}$ | $m^{a+\beta-2}$ | 正交单位向量 $U,V\in\mathbb R^3$ |
| 细格 | $m^{-1}$ | $m^{a-2}$ | 一张 $m^{o(1)}$ 项实数表 |

每个大块和细格都可独立选择数据。记 $P_p=(x_p,y_p,1)$。每面旗的目标是射影直线上的点
$$
                           [U\cdot P_p:V\cdot P_p].
$$
两分量同时为零时不计。允许从本细格表任意另选两个定次整系数多项式，系数绝对值和的对数至多 $m^{\rho+o(1)}$，以两值之比给出射影点。也允许有理式，仅须清分母。射影误差用非零代表归一后的行列式模计。

**定理。** 误差至多 $h\exp(m^\theta)$ 的旗不能有 $m^{4-o(1)}$ 面。每大块的投影也可有 $m^{o(1)}$ 种，逐旗选一种。次数固定、对数预算 $m^\rho$ 时，存在 $\sigma>0$，允许表长和投影选择数各为 $m^\sigma$，成功旗数仍至多 $m^{4-\sigma}$。点线互换亦然。

**例。** 取 $U,V$ 读取横坐标和一，便得到微格内任意更换有理式的限制。从一个有限中心看方向时，允许改动中心的位置。这里规定两投影行正交归一，保证给出的角误差有统一意义。一般的满秩二行矩阵若条件数至多多项式，可作行变换后用该版本。此时把行变换系数放进细格表，每个细格只碰常数个大块，角误差至多放大多项式倍。每个大块可有正幂个细格。

<a id="s2"></a>

## 2　先丢掉几乎穿过投影中心的行

令 $W=U\times V$。在母行 $i$ 的直线上把
$P=(x,s_i x+b_i,1)$ 代入两式，得到一维射影参数，变换行列式为
$$
 D_i=W\cdot(s_i,-1,b_i)
       =(W_1-W_3x_p)s_i+(W_3 y_p-W_2)+O(\tau).                    \tag{1}
$$
只要没有同时
$|W_1-W_3x_p|, |W_3y_p-W_2|<m^{-4}$，斜率有界和间距便使同一点在固定斜率格和固定投影下至多一条邻行满足 $|D_i|<m^{-7}$。若 $|W_1-W_3x_p|<m^{-4}/5$，第二项占优，根本没有。否则允许的斜率区间比 $1/m$ 短。

同时很小要求 $|W_3|$ 有正常数下界，点距同一中心至多 $O(m^{-4})$，故每大块每投影最多一个点。大块数至多 $O(m^{4-2a-2\beta})$，在本斜率格内每点至多 $O(m^a)$ 条邻行。其余点对每个斜率格有唯一大块。计入次幂个投影选择，合计丢弃至多
$$
                    m^{4-a-2\beta+o(1)}+m^{4-a+o(1)}
$$
面旗。

<a id="s3"></a>

## 3　把真实点和母行上的点配在一起

对余旗，$(U\cdot P_p,V\cdot P_p)$ 的长度有负幂下界。事实上在母行直线上，这一向量同 $(U\cdot(1,s_i,0),V\cdot(1,s_i,0))$ 的行列式模至少 $m^{-7}$，回到真值只加 $O(\tau)$。按哪项模更大选作分母，这只多两种编号。设选用 $V$，则 $u_p=V\cdot P_p$ 在同一大块和编号内只依赖点。零值不在此编号下使用。

令 $t_l(x)$ 为第 2 节在直线上得到的商，分母为 $D_l(x)=V\cdot(x,s_ix+b_i,1)$。在 $(p,i)$ 上，
$$
            D_l(x_p)=u_p+O(\tau),\qquad |\Delta_l|\ge m^{-7}.
$$
近似读出的射影点也可在所选仿射片中作商，和真值之差至多 $O(h\exp(m^\theta))$。换到母行上的 $t_l(x_p)$ 只加 $m^{O(1)}\tau$。故 [2235 式 (1)](2235_cell_tables_after_separate_affine_changes_on_each_line.md#s1) 取 $H=v_l=1$ 成立，$\theta$ 可稍增。用 [该篇第三节](2235_cell_tables_after_separate_affine_changes_on_each_line.md#s3)，得到所需矛盾。最后取对角子列即得固定指数。$\square$

与 [2230](2230_a_power_saving_for_independent_algebraic_curves_in_the_smallest_cells.md#s1) 的条件有区别。这里每格可出现远多于低次曲线次数预算的不同直线，代价是每次所读方向都要能用同一格实数表的两个短整数线性组合表示，且投影中心在较大的邻域内共用。两种结论都还不能排除一般早图。
