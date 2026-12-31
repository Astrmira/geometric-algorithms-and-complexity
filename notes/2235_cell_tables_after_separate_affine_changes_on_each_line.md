# 2235　每条行自行改变参数，各次读数可以使用整个细格的实数表

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2225](2225_local_tables_in_cells_at_the_scale_of_the_star_spacing.md) · [2234](2234_local_tables_for_rescaled_collinearity_coefficients.md) · [有限核验](../experiments/handbook_20261223/block_design_pruning_and_projective_rescalings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　行内参数

取 [2234 第一节](2234_local_tables_for_rescaled_collinearity_coefficients.md#s1) 的 $a,\rho,\theta,B,r$ 和细格。每格各有 $m^{o(1)}$ 个任意实数。允许逐旗选读数，使用本格所有实数的定次有理式，整数系数绝对值和至多 $\exp(m^{\rho+o(1)})$，实际分母非零。可同时给一张公共表。在沿行的横向上，另给每条行分段，所有行的段数合计至多 $m^{4-\xi}$，$\xi>0$ 固定，按真值横序切分。每段 $l$ 私下选
$$
               t_l(x)=\frac{a_l x+b_l}{c_l x+d_l},\qquad
                 D_l(x)=c_lx+d_l,\qquad \Delta_l=a_ld_l-b_lc_l\ne0 .
$$
这些实数可任意大，无须向读数提供。给每个点 $p$ 一个任意非零实数 $u_p$，每段给一个非零比例 $v_l$。

在 $p$ 的一次出现上，要求有两份读数 $t,H$，$D_l(x_p)H\ne0$，使
$$
 \begin{split}
  |t-t_l(x_p)|&\le r|\Delta_l|/|D_l(x_p)|^2,\\
  |D_l(x_p)-v_l u_p H|&\le r|D_l(x_p)| .                          \tag{1}
 \end{split}
$$
**定理。** 成功旗不能有 $m^{4-o(1)}$ 面。

特别地，对任意逐段仿射参数 $t_l(x)=a_l x+b_l$，只用第一式，误差可取 $r|a_l|$。因为第二式取各项为一。因而在微格中用定次有理式读取 $x$ 的旗也有固定幂次损失。这里的微格是 [2225](2225_local_tables_in_cells_at_the_scale_of_the_star_spacing.md#s1) 的普通方格。一细格只遇常数个这样的方格，可以合并它们的表。对固定次数和 $\rho,\theta<1$，取任一 $0<a<1-\rho$，允许表长增至 $m^\sigma$ 时仍至多 $m^{4-\sigma}$ 面，对某个固定 $\sigma>0$ 成立。

<a id="s2"></a>

## 2　归一后的共线系数

每段至多再去掉一个点，就有
$$
     |D_l(x_p)|\ge (|c_l|+|d_l|)/(20m)
$$
对其余点同时成立。确实横坐标模至多二，若 $|d_l|>4|c_l|$ 自动成立，否则用横距。于是同段分母模比至多 $60m$。

若有满幂成功旗，选 $T=m^{o(1)}$ 充分大，按横格宽 $T/m$ 和段界一起切分。所得非空段总数至多 $O(m^{4+o(1)}/T)+m^{4-\xi}$。故能让少于三个成功项的段合计损失不及一半。在余下各段用不同位置三三配组，得到 $m^{4-o(1)}$ 个横向跨度不超过 $T/m$ 的三元组。

固定其中一组 $e=(p,q,w)$，本段下标略去，写 $D_p=D(x_p)$，给
$$
           c_{ep}=(t_q-t_w)/H_p,\qquad \lambda_p=1/u_p
$$
及其循环式。所有读取只用三个细格表合并得到的数据。由
$$
     t_l(x_q)-t_l(x_w)=\frac{\Delta(x_q-x_w)}{D_q D_w}
$$
及横距，两个 $t$ 的总误差相对于右端至多 $O(m^2 r)$。由 (1) 第二式，
$$
       \lambda_p c_{ep}
        =\frac{v_l\Delta}{D_pD_qD_w}\,(x_q-x_w)
                                    (1+O(m^2r)).
$$
所以这三项都非零。$x_q-x_w$ 及其循环式加权 $P_p=(x_p,y_p,1)$，末项和横坐标精确抵消，纵坐标在除以最大权后至多 $O(\tau)$，用的是同一母行的残差。代入 [2234 式 (1)](2234_local_tables_for_rescaled_collinearity_coefficients.md#s1)，误差至多 $O(m^2r+\tau)$，将 $\theta$ 稍增即可。与该定理矛盾。统一幂次版本取对角子列。$\square$

<a id="s3"></a>

## 3　同一点可以按所在大块另选比例

有一处可放宽。给定固定 $\beta>0$，每个斜率格仍长 $B/m$。格内按横坐标长 $m^\beta/m$、$y-s_0x$ 长 $Bm^\beta/m^2$ 再分大块，$0<\beta\le1$。允许每个点对每个大块各取 $u_p$。取三元组时让三点同属一个大块。一行遇到的大块数为 $O(1+m^{1-\beta})$，沿行不要求按块连续出现。

按横格切开以后，$y-s_0x$ 在一段内变化至多 $Bm^\beta/m^2+O(\tau)$，所以每段至多用三个大块。即使大块交错，只要在取三元组时把每横格段按大块分成至多三个子集即可。原先的段界仍保留。每个有序细格组只涉及常数种大块，因细格本身只与常数个大块相交。对每个格组选三元组最多的一种大块，合计仍有满幂多三元组，$\lambda_p$ 在留下的同组内已固定，适用 [2234](2234_local_tables_for_rescaled_collinearity_coefficients.md#s1)。

同一论证允许每个大块有 $m^{o(1)}$ 种编号，每种编号给点另设比例和行另设参数，逐旗选编号。先把参与的各格组内编号也固定，或把每段按编号分开，再增大 $T$ 吸收这项次幂损失。若参数还依赖原段，选编号时只需固定相应的点比例，公式本身仍可逐次改变。
