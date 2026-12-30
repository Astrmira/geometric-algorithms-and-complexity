# 2141　每条旗只须付一头的非线性参数，其他坐标一起线性消去

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1882](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md) · [1892](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md) · [2137](2137_eliminating_private_variables_and_a_common_linear_block.md) · [有限核验](../experiments/handbook_20261223/penalty_roots_and_projective_returns.py)

<a id="main"></a>

取一张有限点线表，点、行合计 $n$ 个。给实坐标 $P=(x,y),I=(s,b)$，四个分量模均至多 $A\ge2$，指定旗上 $|y-sx-b|\le\tau$。取任意顶点覆盖，即每面指定旗至少有一个端点在其中，允许混用两侧。

<a id="s1"></a>

## 1　只读覆盖上的第一坐标

给出 $a$ 个公共实参数。对覆盖中的点只读 $x$，对覆盖中的行只读 $s$，各用这些参数的整系数有理式，次数至多 $D\ge2$，对数系数和至多 $H\ge1$，分母在实际参数处非零，误差至多 $\eta$。取 $0<\rho\le1$。

**引理。** 有绝对常数 $C$，若
$$
       \tau+8A\eta<
       \exp\!\left(-(H+\log(2A/\rho))\big(C(n+1)D\big)^{C(a+1)}\right), \tag{1}
$$
则所有坐标各移动至多 $\rho$，可以同时精确满足所有指定关联。最终的覆盖坐标无须保留原有理式。

取包含每个原值的闭二进区间，长度至多 $\rho$，两端距离原值至少 $\rho/8$。端点位数 $O(\log(2A/\rho))$。把覆盖上的第一坐标直接换成相应的有理式，其余全部坐标，包括所有 $y,b$，作为一整组 $Y$。给出区间限制、分母非零和旗残差模至多 $z$ 的限制。清分母可按分母符号分支。每个原子只用至多两个分母。因为没有 $s,x$ 同时属于 $Y$ 的旗，所有原子对 $Y$ 合起来仿射。总次数 $O(D)$，对数系数和 $O(H+\log(2A/\rho))$，$|Y|\le2n$，这里 $|Y|$ 指项数。

在给定参数处，覆盖外的值不动，当前残差至多 $\tau+8A\eta$，区间也满足。若残差为零已经完成。否则由 [2137](2137_eliminating_private_variables_and_a_common_linear_block.md#s2) 和 (1) 可令 $z\downarrow0$。在全部坐标的闭盒中取极限即可。$\square$

同一个结论还适用于更一般的形式。若有 $k$ 个共享线性未知量，每个坐标是它们的仿射式，系数是公共参数的有理式，各坐标内部使用一个共同分母，并且每面旗的乘积 $sx$ 展开后仍为仿射式，则把 $n+1$ 换成 $k+1$ 即可。直接将近似坐标代入，若四个分量都可能有误差，$8A$ 仍够用。所有系数的次数和高度按同一预算计，多项求和只多 $O(\log(2k))$。若覆盖中的一批式子直接是整数常数或指定的有理数，不占公共参数。只有线性未知量时，第 1 节的判据还可用带常数列的最大阶子式直接作一元检验。

<a id="s2"></a>

## 2　小块中只给相对次序

假设平面弱网上极限主幂为 $3/2$。取 [1892](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#orders) 的块，尺度 $T$ 满足 [1882](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) 式 (1)，可取 $T=m^{o(1)}$。在任意 $T^{4-o(1)}$ 面指定旗上另画一份**近似**实图。要求同侧标号相距至少 $w$，同行横距至少 $w$，$0<w\le1$，仍用 $A$ 为坐标界。逐行相对早段横序可分为至多 $T^{1/2-\epsilon}$ 个任意交错的单调子序列，或者至多 $T^{1-\epsilon}$ 个连续单调段，$\epsilon>0$ 固定。

若在任一顶点覆盖上有第 1 节的读数，则在左端为正时必有
$$
           \log\frac1{\tau+8A\eta}
                \ \le\ (H+\log(2A/w))(TD)^{C_1(a+1)}.             \tag{2}
$$
左端参数之和为零时这样的图根本不存在。否则取 $\rho=w/10$，标号数至多 $T^{3+o(1)}$，用 (1) 得到精确实图。它保持同侧单射及逐行横序，违反 [1892](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#orders)。

特别地，$T=m^{o(1)}$，$D=T^{O(1)}$，$H+\log(2A/w)=m^{o(1)}$，且 $\tau+8A\eta\le e^{-m^\gamma}$，$\gamma>0$ 固定时，必须有
$$
                         a\gtrsim_\gamma\frac{\log m}{\log T}
$$
其中常数还依赖次数的固定幂。取真实早图时可用 [1872](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) 的点分离，行侧若有两条极近可改用下一节。与只给全图共同参数的两坐标检验相比，这里在小块内允许所有纵坐标、所有截距乃至未入覆盖的全部第一坐标自由调整。

<a id="s3"></a>

## 3　行侧不要求全局分离时

在真实早图中，两点间距至少 $m^{-2}$，同行横距和共点斜率差至少 $1/m$。对没有共同标号的两条行不要求间距。用第 1 节取 $\rho=m^{-10}$，精确化以后所有点保持单射，同点的行保持互异。即使有不同标号给同一条实直线，这些行所用的点集也必不交。设有 $u$ 个点、$v$ 个行标号，均至多 $T^{3+o(1)}$。只看重数大于 $T^\delta$ 的直线，$\delta>0$ 固定，不同直线数至多 $v/T^\delta$。由于同线不重计点，普通点线关联界给旗数
$$
          O\big((uv/T^\delta)^{2/3}+u+v/T^\delta\big).
$$
有固定幂节省。取 $\delta$ 充分慢地趋零，再从每类选旗最多的一条，仍有 $T^{4-o(1)}$ 旗，且得到 [1892](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#orders) 禁止的画法。故对真实早图不要求行侧全局分离，(2) 中 $\log(2A/w)$ 可直接用 $C\log(2m)$。
