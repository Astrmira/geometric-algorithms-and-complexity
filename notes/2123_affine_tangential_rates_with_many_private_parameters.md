# 2123　一条行可以存任意固定个数，点上的切向读数在短斜率段内仍近于仿射

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1951](1951_three_nearby_references_detect_noncollinear_rates.md) · [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md) · [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md) · [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md) · [有限核验](../experiments/handbook_20261223/thin_direction_blocks_and_stationary_elimination.py)

<a id="main"></a>

继续 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s3)。每面旗有读数 $F_{pi}$，行标记为有界的 $C_i$。已在 $g_{ip}=D_CF_{pi}$ 上作过选择，秩为 $r$。

**结论。** 存在固定 $\alpha>0$，按边长 $\asymp T/m,\ T=m^\alpha$ 的二进区间分斜率，可留满幂旗，在每个点和每个斜率段指定一对温和数 $a,c$，使这段里所有保留旗都有
$$
                            R_{pi}\simeq a+c s_i.                   \tag{1}
$$
再在 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s3) 式 (5) 的 $w_{ip}$ 上作该篇第 2 节选择，所得秩仍恰为 $r$。这第二个结论用到 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#s2) 的传播，下文先证 (1)。

<a id="s1"></a>

## 1　目标行和已知行

取 $\alpha>0$ 足够小，使
$$
                 (r+2)\alpha<\tfrac23(1+2\alpha).                 \tag{2}
$$
在点 $p$ 的同一斜率段中，取目标行 $j$ 和另两条行 $i,k$，三者互异。若对某个固定温和下界 $\rho$，有 $m^{4-o(1)}T^2$ 组满足
$$
 \left|\frac{R_{pi}-R_{pj}}{s_j-s_i}
          -\frac{R_{pk}-R_{pj}}{s_j-s_k}\right|\ge\rho ,            \tag{3}
$$
则可取 $m^{3-o(1)}$ 条目标行，每条有 $m^{1-o(1)}$ 个不同的 $p$，每个 $p$ 有 $T^2m^{-o(1)}$ 对 $(i,k)$ 供选。各下界一致。只需按最大度 $O(m)$、每段 $O(T)$ 的上界，依次去掉贡献过少的项。以下称这些 $p$ 为候选点。

固定一条这样的 $j$。与它同一斜率段，且在某一候选点处与之相遇的其他行，都在它所在的 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 行格及相邻常数多个格内。因为 $x_p$ 有界，截距差是 $O(T/m)$。按球估计，公共候选池至多 $m^{1+o(1)}T^2$ 条。池内一条行至多在 $j$ 的一个点处出现。

<a id="s2"></a>

## 2　用 $r+2$ 条相交行取得两个几何方向

每选一条行 $i$，使用 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s3) 式 (4) 的一个方程 $E_{ji}$。已知行的坐标及标记可直接输入。待求变量为 $L_j,C_j$。先在候选点中依次选 $r$ 个点，使各自 $g_{jp}$ 组成该篇第 2 节的基。每次仍有 $m^{1-o(1)}$ 个点可用，在每个点，(3) 至少给 $Tm^{-o(1)}$ 条不同的选择。所以每步至少有 $m^{1-o(1)}T$ 条不同的合格行。

选定一个温和可逆的 $r$ 列子阵，以下称相应 $C_j$ 分量为主变量。对新方程的梯度，用先前的 $r$ 个方程梯度消掉这 $r$ 列。其余标记列同时成为可忽略量，见 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s2)。用 (4) 的右边先算，在 $p$ 处消元系数只依赖 $g_{jp}$，与新选的相交行无关。换回实际梯度只改可忽略量。记余下两几何列为行向量 $v_{pi}$，有
$$
     v_{pi}-v_{pk}\simeq
       \left(\frac{R_{pi}-R_{pj}}{s_j-s_i}-
             \frac{R_{pk}-R_{pj}}{s_j-s_k}\right)(x_p,1).          \tag{4}
$$
当 $r=0$，消元为空，直接使用梯度。

给任意单位列 $d=(d_1,d_2)^\top$。除至多常数个点外，$|x_pd_1+d_2|\gtrsim1/m$。确实 $|d_1|$ 很小时用 $x_p$ 有界，其余用同行间距。故每对违例至少给一条行，使 $|v_{pi}d|$ 有统一温和下界。每条在该点至多计 $O(T)$ 次。这再次给出 $m^{1-o(1)}T$ 条可用行。先以 $d=(1,0)^\top$ 选一条，再取垂直于所得向量的 $d$ 选另一条。两行消元后的几何子式模有温和下界。至此，关于主变量及 $L_j$ 的 $(r+2)$ 阶方阵有温和逆。

<a id="s3"></a>

## 3　把未选的标记列也去掉

把其余 $C_j$ 分量暂作变量。中心残差可忽略，故在这些分量的真值处有附近正规根。以方程组隐微分，$L_j$ 对这些分量的导数可忽略。确实末两行在主变量列消元后，剩余标记列都可忽略，只需用刚才的二阶方阵解两项几何微分。移至正规根的误差由二阶界吸收。按 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md#s1) 的驻值消元，$L_j$ 两项可只用这 $r+2$ 份已知行数据及公共参数短读。此处没有假定全部标记能同时解出。

在每个行格的池中分 $r+2$ 批独立均匀抽取，每批取 $Tm^{o(1)}$ 条，因每步合格行数除以池大小至少 $T^{-1}m^{-o(1)}$，可使每条目标行成功概率至少一半。各步可按已选结果自适应挑选，下一批独立。固定一次选择，保留 $m^{3-o(1)}$ 条成功目标行，每条仍有 $m^{1-o(1)}$ 面旗。每格只用
$$
                    T^{r+2}m^{o(1)}<(mT^2)^{2/3}m^{-\gamma}
$$
组已知数据，$\gamma>0$ 由 (2) 选取。这违反 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 第一项。式 (3) 在每个固定温和下界都有固定幂节省。

<a id="s4"></a>

## 4　取公共的一对系数

按点和斜率段共至多 $O(m^4/T)$ 份副本。剥去过短的段，仍可留下满幂旗，各段至少 $T m^{-o(1)}$ 项。使 (3) 的门槛 $\exp(-MD^t)$ 中 $t\to\infty$ 充分慢，$MD^t$ 合格，且坏三元组总数除以最短余段长度的平方为余旗数的小量。每段抽两个相异下标 $j,i$，以两点线性插值。对第三项 $k$，插值误差为 (3) 左边乘 $|s_j-s_k|$。故可固定选择仅舍去小量旗，即得 (1)。系数界用斜率间距。至此 $w_{jp}$ 在每面余旗上固定，只要后面的分格更细，经过 $p$ 的同格行都共用这一对系数。
