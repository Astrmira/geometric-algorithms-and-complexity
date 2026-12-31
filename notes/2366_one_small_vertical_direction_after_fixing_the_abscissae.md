# 2366　一般平面临界早图上，固定横坐标后只剩一个小的非仿射方向

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1655](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md) · [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md) · [2364](2364_small_positive_singular_values_for_almost_all_late_prefixes.md) · [有限核验](../experiments/handbook_20261223/critical_rectangles_weights_and_vertical_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　固定同一个早图

假设一般平面弱网的上极限主幂达到 $3/2$。取 [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md#s1) 的早图。任取其中 $m^{4-o(1)}$ 面旗，最大化
$$
                        |E|/(|P||J|)^{11/20}
$$
取一张非空子图 $H$。由 [2092](2092_cubic_moments_and_the_number_of_two_by_two_blocks_in_a_local_obstruction.md#s3) 的比较，两侧仍有 $m^{3+o(1)}$ 个标号，有 $m^{4+o(1)}$ 面旗，且 [1655](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main) 的矩形条件成立。最小度 $m^{1-o(1)}$ 由删单点比较给出。保留实际 $x,y,s,b$，早段误差为 $O(\tau)$，后段宽度在 $[h,H_*]$，有
$$
             \tau/h,\ H_*\le \exp(-m^{1-o(1)}) .
$$
记 $Q=m^{1+\ln\ln(4m)}$，所有 $Q^{O(1)}$ 可取同一个足够大的常数幂。

在点侧，用 [2364](2364_small_positive_singular_values_for_almost_all_late_prefixes.md#s1) 式 (1) 取每行全部按横序排列的三点读数，排成矩阵 $A$。写 $1,x,y$ 为三列实际值。记
$$
         V=\langle 1,x\rangle,\qquad y_0=y-\Pi_V y,\qquad
                             W=V+\mathbb R y_0 .
$$
有 $m^{-O(1)}\le\|y_0\|\le m^{O(1)}$。在一点取两条相接的行，每行再取一点。三点的面积行列式由两次横距和斜率差给出至少 $m^{-3}/2$ 的模，误差 $O(\tau)$ 已可吸收。沿末列减去仿射函数，不改变行列式，即得下界。下文均用实空间和欧氏范数。

**结论。** 有
$$
       \operatorname{dist}(v,W)
               \le Q^{O(1)}(\|A v\|+\tau\|v\|),\qquad
                             \ker A=V .                            \tag{1}
$$
因而在 $V^\perp$ 上，最小奇异值严格为正、至多 $m^{O(1)}\tau$，第二个至少为 $Q^{-O(1)}$。

<a id="s2"></a>

## 2　把标架固定的估计应用于竖直速度

给各点速度 $(0,v_p)$，每行取该行左右两端的 $(x_p,v_p)$ 所确定的仿射函数作 $(\dot s_i,\dot b_i)$。这些速度的范数至多 $m^{O(1)}\|v\|$。在原来旗方程 $y_p-s_i x_p-b_i$ 上的导数残差正是对应行的三点读数或零，故总范数至多 $\|A v\|$。

使用 [1655](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main) 所选的四点标架。沿上述速度作一阶变化，令射影变换也随这四点改变，使它们的像保持在原先的标准标架。每个其余标号按原选取的非零分量归一。变换及逆的范数、原图与标架图中各处的归一分母的倒数均为 $m^{O(1)}$。变换本身及各归一因子的一阶变化为 $m^{O(1)}\|v\|$ 以内。确实标架用前三列的逆和第四列在该基下的三个系数给出，所用三阶子式有固定负幂下界。归一分量在变换后选最大者，再用变换的逆范数即得。

点列乘变换，行列乘逆转置，故归一后的每个旗方程恰为原旗方程乘一对标量。乘积法则给标架图的导数残差范数至多
$$
                          m^{O(1)}(\|Av\|+\tau\|v\|).
$$
用 [1655](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main) 得其全部自由速度至多 $Q^{O(1)}(\|Av\|+\tau\|v\|)$。换回原图时，若固定标准标架图的全部标号，只让逆变换改变，所得速度就是同一个射影运动。因此在原图各点上
$$
       (0,v_p)=\big(f(x_p,y_p),g(x_p,y_p)\big)+O(E),\qquad
                    E=Q^{O(1)}(\|Av\|+\tau\|v\|),
$$
其中
$$
 \begin{split}
   f(x,y)&=c_0+c_1x+c_2y-x(d_1x+d_2y),\\
   g(x,y)&=b_0+b_1x+b_2y-y(d_1x+d_2y).
 \end{split}
$$
这些系数的模至多 $m^{O(1)}\|v\|$。公式由对 $3\times3$ 矩阵作一阶变化后再除以最后分量得到。

<a id="s3"></a>

## 3　用两条斜率不同的行消去二次项

在第 1 节所选两行上分别以 $s_i x+b_i$ 代 $y$。每条行都可取横距至少 $1/m$ 的三个点，代换后 $f$ 的值仍为 $O(E)$。一元二次插值给
$$
                         |d_1+d_2s_i|\le m^{O(1)}E .
$$
两斜率相距至少 $1/m$，所以 $d_1,d_2$ 都至多 $m^{O(1)}E$。因此 $g$ 在所有点上都是 $1,x,y$ 的同一线性组合加误差 $O(m^{O(1)}E)$，得到 (1) 的第一个估计。

若 $A$ 在 $V^\perp$ 有单位核向量，则它离 $\mathbb R y_0$ 至多 $Q^{O(1)}\tau$。按比例还原再加回 $\Pi_Vy$，得到一个距 $y$ 至多 $Q^{O(1)}\tau$ 的列 $y'$，且 $Ay'=0$。于是每行精确共线，同行横坐标保持原序且互异，同点的新斜率由横距及误差界仍两两不同。这在 $m^{4-o(1)}$ 面旗上违反 [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md#s1)。故 $\ker A=V$。在 $W^\perp$ 上吸收 (1) 的 $\tau$ 项给出下界，在 $y_0$ 上代入 $A$ 得上界，用极小极大原理即证。

这里有意保留了标架变化引起的 $\tau\|v\|$ 项。对原残差非零的表，射影运动未必在原坐标的微分核内。
