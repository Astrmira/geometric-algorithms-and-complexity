# 2126　点还带有未知参数时，逐行读数只需要在这些方向上有相同的一阶导数

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md) · [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md) · [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md) · [2123](2123_affine_tangential_rates_with_many_private_parameters.md) · [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md) · [有限核验](../experiments/handbook_20261223/terminal_parameters_and_three_private_entries.py)

<a id="main"></a>

使用 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#main) 的图与预算。每点 $p$ 有固定有界向量 $z_p$ 和标量 $u_p$，每条行有固定有界向量 $C_i$，向量维数任意固定。给出满幂旗，逐旗有短式
$$
                       u_p\simeq F_{pi}(x_p,L_i,C_i,z_p),\qquad
                              L_i=(s_i,b_i).
$$
各式在真实输入附近有温和半径及温和的前两阶导数界。另有逐点的行向量 $K_p$，同一点各旗都满足
$$
                                  D_z F_{pi}\simeq K_p.             \tag{1}
$$

**定理。** 可过子列、留满幂旗，只由 $P=(x_p,y_p)$ 及 $z_p$ 和固定维公共参数短读 $u_p$。不用给出 $K_p$。这里对 $z_p$ 与真实坐标的分布没有任何要求。若 $z_p$ 为空，则直接得到 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#main) 有界光滑输入的情形。

<a id="s1"></a>

## 1　把交点所带的参数当成未给变量

记 $R_{pi}=\partial_xF_{pi},\ A_{pi}=D_LF_{pi},\ g_{ip}=D_CF_{pi}$。先按 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s2) 处理 $g$。两行相交于 $p$ 时，用
$$
 E_{ji}=F_{pj}(\xi,L_j,C_j,z)-F_{pi}(\xi,L_i,C_i,z),\qquad
                   \xi=(b_i-b_j)/(s_j-s_i).
$$
每次使用一个新变量 $z$，在真实数据处取 $z_p$。由 (1) 有 $D_z E_{ji}\simeq0$。其余导数与 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s3) 式 (4) 相同。

在 [2123](2123_affine_tangential_rates_with_many_private_parameters.md#s2) 检验仿射斜率时，仍以 $r+2$ 条行作输入，仍有相同的 $r+2$ 阶主子式下界。所有交点各自未给的 $z$ 列在消元前就可忽略，消元后仍可忽略。所以该篇第 3 节的驻值消元没有多用一个已知数。得到短斜率段内的拟合 $R_{pi}\simeq a+c s_i$，$a,c$ 按点和段给出。

再对 $w_{ip}=(A_{pi}-c(x_p,1),g_{ip})$ 选择。用 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#s1) 的计算树，所有方程仍有该篇式 (1)，因为新增的列可忽略。加入方程时把它的新 $z$ 直接列作未知量，要求的
$$
                         w_{ip}\,d(L_i,C_i)\simeq0                  \tag{2}
$$
对所有未知量的每个分量成立。第 2 节排除多余几何方向也逐项成立，故两次秩相等。每个新得到的非起始行都可以只取标记主列。

<a id="s2"></a>

## 2　用同一套未消元的式子记录一阶导数

在旧格给每个出现的点选一条已经得到的非起始行 $i$。用 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#s3)，在末步将 $L_i$ 直接换成 $(s,y-sx)$，给定 $P,z$。输出 $H=F_{pi}(x,L_i,C_i,z)$。这次暂不对计算树用驻值消元。除末端显式输入 $z$ 外，所有交点变量和 $s$ 等未给量记为 $\theta$。末端以前的所有变量与这里的 $z$ 分开，即使它们碰巧取相同的实际值。把通过正规方阵求出的量按隐函数作微分。则
$$
       H\simeq u_p,\qquad D_\theta H\simeq0,\qquad
             D_z H\simeq K_p,\qquad D_P H\simeq (a,c).              \tag{3}
$$

具体地，末步原本允许 $L_i$ 独立变动。代入新式后 (2) 对 $P,s$ 的变化都成立。由于
$$
             (x,1)dL_i=dy-s\,dx,
$$
有
$$
          dH\simeq R_{pi}\,dx+c(dy-s\,dx)+K_p\,dz .
$$
温和界允许截距替换及正规根的可忽略移位。这里对 $H$ 求导是对真实解附近的所选局部分支求导，没有对柱状分解后取出的区间端点求导。

<a id="s3"></a>

## 3　进入大格

在一个大格里，每点选一份旧格表示 $H_*$ 与该点所有其他旧格表示作比较，分别使用各自的 $\theta$，共用末端的 $P,z$。由 (3) 在实际值处有
$$
              H-H_*\simeq0,\qquad
           D_{\theta,\theta_*,z}(H-H_*)\simeq0.                      \tag{4}
$$
若某个 $P$ 分量上的导数模有温和下界，就把该分量也列为求出变量，在两棵树的方程后再加 $H-H_*=0$。新方阵的最后一个 Schur 补正是该全导数，故逆温和。未给变量取 $\theta,\theta_*,z$，由 (4) 所求分量对这些变量的导数可忽略。先在真值处作形式计算，再移至附近正规根即可。于是按 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md#s1)，可用另一个几何分量及两份旧格参数短读这一分量。

两格参数组数按 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#s4) 至多 $O(m^{4(a_2-a_1)})$。由 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 的局部点坐标排除，该情形只能占有固定幂节省的旗。按慢增门槛可只删小量旗并使 $D_P H\simeq D_P H_*$。这里可按每面旗所在的旧格计一次比较，$H_*$ 总按该点共用。由 (3)，$a,c$ 就能按点在大格内共用。树的更新仍成立。

最后依 [2124](2124_a_point_mark_readable_along_each_line_needs_only_point_coordinates.md#s5) 每次只从一个旧子格出发更新，始终保持 (2)。到根才在 (3) 保留 $P,z$，消去 $\theta$，得到所需读数。$\square$
