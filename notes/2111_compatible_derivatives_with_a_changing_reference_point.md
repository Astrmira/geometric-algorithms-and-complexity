# 2111　参照点可变时，从离散拟合得到三个方向的相容性

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1948](1948_group_generation_and_two_inputs_in_either_orientation.md) · [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) · [1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md) · [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md) · [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md) · [有限核验](../experiments/handbook_20261223/variable_references_and_independent_leaf_counts.py)

<a id="main"></a>

接 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#s5) 的反设和式 (2)、(3)、(6)。在平衡块 $A=B=m^{3/8}$ 内，一面旗用一个可行参照 $a$。$z=x_a$ 在微分时不动，$v$ 是随行变动的量。我们证明仍能留 $m^{5-o(1)}$ 个三元组，使三个方向同时有
$$
 U_p\binom{dx}{s\,dx+x\,ds+db}
 \simeq F_x\,dx+F_s\,ds+F_b\,db+F_vV_{ia}\binom{ds}{db}.             \tag{1}
$$
这里比较每个系数。$U,V$ 用上篇两套拟合，分别在点上及带参照的行上共用。

<a id="s1"></a>

## 1　两次求导中还差什么

在 (2) 的真实数据附近，定义两个单变量函数
$$
 \begin{aligned}
 {\cal T}_{pia}(w)&=(YG)(w,s_i,b_i,F(w,s_i,b_i,u_a,z),z),\\
 {\cal R}_{pia}(t)&=(XF)(x_p,t,y_p-tx_p,G(x_p,t,y_p-tx_p,u_p,z),z).
 \end{aligned}
$$
前式里的 $Y$ 用变量 $w$ 作系数。两式都有温和的二阶界。要证
$$
    {\cal T}'_{pia}(x_p)\simeq -V_{ia,1},\qquad
    {\cal R}'_{pia}(s_i)\simeq U_{p,1}.                            \tag{2}
$$
对每一项、每个固定温和下界，以下都排除满幂多个不等式失败的三元组。然后用 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#s5) 的慢增选择即可同时得到 (2)。

<a id="s2"></a>

## 2　先检验同行的横坐标

假设第一项的差达到某个温和下界的三元组有 $m^{5-o(1)}$ 个。只在这些三元组上用 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s3) 取 $k=3$。余下 $m^{4-o(1)}$ 面旗中，同一行任意三个余点有 $m^{1-o(1)}$ 个共同参照，而且对每个参照三面旗都违反第一项。只在给定平衡块内使用，所以已知点和待求点都在同一横段。

已知同行两点 $c,d$ 及标记，取待求点 $p$。已有的点不再读。连线给 $s_i,b_i$，暂时输入一个共同参照的 $z=x_a$。先用 $G_c$ 读 $v$，再用 $G_c,G_d$ 的 $Y$ 导数重算 $V_{ia}$。这一步只需两点标记及横坐标，分母 $|x_c-x_d|\ge1/m$。在
$$
                  {\cal T}_{pia}(w)-V_{ia,0}+wV_{ia,1}=0
$$
中使用这些数。在真实横坐标处残差可忽略，导数模有温和下界，二阶导数温和。实际计算的 $v$ 可替换式中 $u_a$，不需预知 $a$ 的标记。

故可在可忽略距离内读单根，得到 $x_p$，沿线读 $y_p$，再用 $F_p$ 读 $u_p$。每个见证允许换公式。若两输入点及标记只有可忽略精度，上述各项仍有同样性质，采用事先放宽的合格门槛。由 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s2) 去掉 $z$。删去该引理的例外行，可在应用三点选择前完成，也可以事后删整行。

当一条行由两点得到时，保存其中一个已知点连同标记，作为这条行的附带资料。两已知行相交于 $p$ 时，交点坐标已有，行 $i$ 保存的点 $c$ 若不同于 $p$，则用 $c,p$ 的共同参照，先用 $G_c$ 再用 $F_p$ 得 $u_p$，同样消去 $z$。若 $c=p$ 直接使用标记。每次只用当前选定子表上的旗。

因此有 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 第 4 节第二项禁止的生成。这里行上所存的点可以随本次生成而变。核对 [1948](1948_group_generation_and_two_inputs_in_either_orientation.md) 的使用，它只规定得到哪些标号，两个已知点能得到一行及其全部邻点，两条已知行能得到交点。对每一份生成清单，在一条行第一次生成时选取一个见证，以后使用它即可。初始若给行则任取一面余旗作精确见证。只需有界个初始标号、固定轮数，每个输出的运算树也有固定界。故该篇计数不变。各次消参都在实际近似输入上重选公式，按 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s2) 最后一段，计算树仍用固定维输入、固定量词上界和可忽略精度，矛盾。

<a id="s3"></a>

## 3　再检验同一点的斜率

若第二项失败的三元组有满幂，则在这批三元组上重新作选择。每行任意两点有 $m^{1-o(1)}$ 个共同可用的参照，取 $k=2$ 即可。使用 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 的对偶生成。

已知两行经过 $p$，各行 $i$ 已存一个邻点 $c$ 及其标记。先求交得 $(x_p,y_p)$。沿第一行由 $G_c,F_p$ 读 $u_p$。此外，两条行都可用 $G_c$ 后再用 $\partial_x F_p$ 读 $R_{pia}$。若 $c=p$，从所存标记直接用 $G_p$ 即可。消参时要读同一个值。正是 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#s1) 给
$$
                    R_{pia}\simeq R_{pi}\simeq U_{p,0}+s_i U_{p,1}
$$
与参照无关，故可去掉该行的 $z$。读数可以有温和大小。用两行相隔至少 $1/m$ 的斜率恢复 $U_p$。

对任何待求邻行 $j$ 重新输入一个可用参照的 $z$。在
$$
                  {\cal R}_{pja}(t)-U_{p,0}-t U_{p,1}=0
$$
中，$\mathcal R$ 内部已经用 $G$ 从 $u_p$ 消去 $v$。同第 2 节，此式给出可忽略误差的单根读数。消去 $z$ 即得 $s_j$，再得截距，保存 $p$ 及标记。反向由两个已知点连线时也可保存其中之一。这就满足对偶的全部生成条件，矛盾。

<a id="s4"></a>

## 4　混合方向

在局部恒等的正逆分支上固定 $v,z$，记
$$
           \overline T(x,s,b)=(YG)(x,s,b,F(x,s,b,v,z),z).
$$
有 $YF+F_v\overline T=0$。由 $XY=YX-\partial_b$ 得
$$
                F_b+F_v(-X\overline T)
                            =Y(XF)+(XF)_v\overline T .
$$
在真实输入处，用 (2) 左边为 $F_b+F_vV_{ia,1}$，右边为 $U_{p,1}$，均至可忽略误差。以割线换回真实点时误差 $O(\tau)$ 只乘温和因子。于是 (1) 在 $\partial_b$ 方向成立。$X,Y$ 两方向由 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#s5) 式 (6) 和局部逆式给出，三者为基，证毕。

特别地，沿一条行先从点 $r$ 用 $G_r$，再在 $p$ 用 $F_p$，只要两处共用同一参照，就能将 $r$ 的标记微分 $U_r\,dr$ 传成 $U_p\,dp$。这对任意沿真关联方程的微分成立。若要同时把参照横坐标当作可变量，还需控制它的偏导。
