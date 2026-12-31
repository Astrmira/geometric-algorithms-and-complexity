# 2392　从复平面的直线族回到实际早旗，横坐标逐个不变

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md) · [2386](2386_half_square_bound_for_exact_polynomial_kernels.md) · [2391](2391_restricting_sections_on_the_moving_rational_curves.md) · [有限核验](../experiments/handbook_20261223/directional_jets_curve_recovery_and_plane_models.py)

<a id="main"></a>

<a id="s1"></a>

## 1　用两个受控的正向式子求逆

按 [2391](2391_restricting_sections_on_the_moving_rational_curves.md#s1)，$S$ 与坐标为 $X,Y$ 的平面双有理，$U=P_U(X,Y)$、$Z=P_Z(X,Y)$，总次数均至多 $d$。必须让逆映射在绝大多数指定点上也能计算。单知道有个双有理模型还不足以回到有限表。

在域 $\mathbb C(S)$ 上看关于新变量 $B$ 的两式
$$
                      P_U(X,B)-U,\qquad P_Z(X,B)-Z .
$$
第一式依赖 $B$，因为 $X,U$ 代数独立。任一公共根 $\beta$ 使 $X,\beta$ 代数独立，因为它们生成的域包含 $X,U$。因而可以把平面的有理恒等式代入 $X,\beta$，用双有理逆式知 $\beta=Y$。第一式在 $Y$ 处导数非零，由特征零与 $X,Y$ 的代数独立性即得。故首一最大公因式是 $B-Y$，即使第二式恒零也成立。

由一元 Bézout 等式，取两个次数至多 $d$ 的未知多项式乘上述两式相加，要求结果的一次项为一、所有更高项为零。该线性方程组有解，常数项必为 $-Y$。选最大秩可逆子式求解，其阶数 $O(d)$，各条目次数至多 $d$。故有
$$
             Y=R(P)=B_1(P)/B_0(P),\qquad P=(X,U,Z),
$$
分子分母次数 $O(d^2)$，$B_0$ 在 $S$ 上非恒零。特别地，$P_U(X,R(P))=U$ 和 $P_Z(X,R(P))=Z$ 在 $B_0\ne0$ 的每个曲面点上成立。

<a id="s2"></a>

## 2　把直线恒等式带回有限表

在 [2390](2390_a_simple_root_recovers_a_covering_family.md#s2) 的 $M$ 上，记
$$
             a=\left.\frac{d}{dT}R(C(T))\right|_{T=X_0},
                 \qquad b=R(P)-a X_0 .
$$
在函数域中 $R(C(T))=aT+b$，因为一般曲线是一般直线的像。清分母后逐项得到
$$
                  B_1(C(T))=(aT+b) B_0(C(T)).                       \tag{1}
$$
此处只把函数域等式向指定点特化。$M$ 上各个系数恒等式在分母非零处都成立。恢复 $C(T)$ 的分母在全部保留旗处都非零，再去掉 $B_0(P_p)=0$ 或非普通点上的旗，由 [2388](2388_recovering_lifted_columns_from_one_surface.md#s3)、[2387](2387_tangent_slopes_as_a_third_free_coordinate.md#s2) 至多丢 $m^{3+o(1)}$ 面旗，仍有 $m^{4-o(1)}$ 面。

在有保留旗的任意一行 $i$ 上，$B_0(C_i(T))$ 不恒为零。式 (1) 表示 $R(C_i(T))$ 是唯一一条仿射式 $a_i T+b_i$，与从哪面旗得到它无关。由第 1 节又有
$$
                 u_i(T)=P_U(T,a_i T+b_i).
$$
取各点的新纵坐标 $Y_p=R(P_p)$，每面保留旗都满足 $Y_p=a_i x_p+b_i$。在同一个点，若两条行斜率 $a_i$ 相同，则截距也相同，从而两行的 $u_i(T)$ 完全相同。它们在 $x_p$ 处的导数本应不同，矛盾。

<a id="s3"></a>

## 3　转为实画法

用同一个实线性泛函 $z\mapsto\operatorname{Re}z+t\operatorname{Im}z$ 作用于全部 $Y_p,a_i,b_i$。原 $x_p$ 为实数，故每面保留旗仍精确关联。避开有限多个 $t$ 就可保持同点斜率两两不同。同行横坐标完全不动，本来就彼此不同。

令这些旗相配，其余旗不配，未用标号可任意给一个实状态。每标号只给一个状态即可。于是有 $m^{4-o(1)}$ 面相配旗，横坐标只用一个单调段，两侧重数均为一，与 [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md#s1) 矛盾。至此 [2386](2386_half_square_bound_for_exact_polynomial_kernels.md#s1) 的真核上界及其正小值计数得证。
