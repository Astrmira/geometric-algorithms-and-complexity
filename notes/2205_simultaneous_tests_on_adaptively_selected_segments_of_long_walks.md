# 2205　正幂长度的开路和闭路，事后选段仍只付一次后段高度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md) · [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) · [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md) · [2204](2204_three_step_buffers_for_stationary_walks_and_weighted_cycles.md) · [有限核验](../experiments/handbook_20261223/stationary_windows_cycle_weights_and_three_step_buffers.py)

<a id="main"></a>

<a id="s1"></a>

## 1　选段与坐标

假设平面弱网主幂上极限为 $3/2$，用 [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) 的 $h,\tau$ 和 [2204](2204_three_step_buffers_for_stationary_walks_and_weighted_cycles.md) 的抽法。写点为 $(t,u)=(x,y)$，行是 $(s,-b)$，相邻位置满足
$$
                         u_j+u_{j+1}=t_jt_{j+1}+O(\tau).
$$
固定 $0\le\theta,\rho<1$ 和正整数 $D,L$，记 $r=h\exp(m^\theta)$。

**定理。** 存在 $\sigma>0$，取长 $n\le m^\sigma$ 的开路，或满足 $L+12\le n\le m^\sigma$ 的偶数长闭路。给一张公共表，至多 $m^\sigma$ 组，每组至多 $m^\sigma$ 个任意实数。以至少 $1-m^{-\sigma}$ 的概率，同时可用以下所有选法。

选若干连续段，每段 $l\le L$ 条边，可为单个位置。任意两段相隔至少三步，即两段之间至少有两个未取的位置。闭路按环上间距。每段任选下面一份 $l+2$ 项的坐标，允许再删去任意项。

1. 任一根位置的两个坐标，以及其余每个位置的第一坐标。
2. 全部点的两个坐标，另取两端属于行的第一坐标。可交换点与行。单个位置总取两个坐标。

令 $T$ 为保留坐标。任选一组参数和整系数多项式，原总次数至多 $D$，对数系数和至多 $m^\rho$。代参后关于 $T$ 的多项式 $F$ 若非零，则
$$
 \begin{split}
   |F(T)|&> r^D\|F\|_\infty,\\
   \operatorname{dist}_\infty(T,Z_{\mathbb C}(F))&>r,\\
   |\partial^\alpha F(T)|&\le r^{-|\alpha|}|F(T)|
                                  \qquad(1\le|\alpha|\le D).        \tag{1}
 \end{split}
$$
$\|F\|_\infty$ 为代参后最大系数模。空列按非零常数处理。选段、坐标、组号和方程都可看完记录再定。无需限制项数，允许不同段的坐标在同一单项式出现。

对两端任意指定的开路，限取离两端各至少九步的段，表可以逐对选择。此时失败事件 $E$ 满足
$$
                          \Pr_v(E,\ v_n=w)\le m^{-\sigma}\pi(w).
$$
长路的结论以转移概率计，不将长路上逐步的度数误差直接乘起来。

<a id="s2"></a>

## 2　单段变换与外部参数

取 $\theta<\theta_1<\theta_2<1$，写 $R_i=h\exp(m^{\theta_i})$。先固定一段和一种完整坐标。外部取 [2204](2204_three_step_buffers_for_stationary_walks_and_weighted_cycles.md#s1) 的 $B$，把外部所有标号的两坐标都附到各组内，另可给整份外部任意指定一张相同预算的表。**本节的表可以随这一段及 $B$ 变**，但不能再依赖中间没有保留的两步。

在独立试验中，固定外部，内段仍是平稳开路。对任意固定次数上界 $d$ 和 $\rho<\rho'<1$，下述失败概率只要 $\sigma$ 充分小就至多 $m^{-\gamma}$，$\gamma>0$ 与 $\sigma$ 无关。失败指存在原次数至多 $d$、对数系数和至多 $m^{\rho'}$ 的检验，在代入一组参数后关于内段完整坐标非零，并在内段实际值距离 $R_1$ 内有复零点。

先看第一种坐标的实零点。用 [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md#s1) 的固定路径、公开根及稍大的 $\theta_2$。平稳抽法下每条固定长路质量至多 $m^{-3-l+o(1)}$，所以计数中的固定幂节省可用。对复零点可直接展开。设近根为 $X+\mathrm i Y$，实部与真值距离至多 $R_1$，$\|Y\|_\infty\le R_1$。在真实列 $V$ 处展开。若 $F(V)\ne0$，由 Taylor 公式有某个 $|\alpha|=a\ge1$ 满足
$$
                     |F(V)|\le (C_{d,L}R_1)^a|\partial^\alpha F(V)| .
$$
否则 $V$ 就是实根。使用 [2201 第三节](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md#s3)，常数可吸收入 $R_2$。这个论证也适用于 $m^{O(1)}R_1$ 的半径。

第二种坐标在没有立即折返时与第一种坐标可以互换。以保留所有点为例。已知点列，在每一对相邻点间作割线，端上保留的行由斜率及所经点确定。所得精确关联路给出第一种坐标。在实际输入，横距至少 $1/m$，算出的行与原行差 $O(m\tau)$，在复邻域内变换的导数至多 $m^{O_L(1)}$。反过来由第一种坐标沿边递推得到第二种，次数有固定上界。两张形式坐标表上的变换在分母非零处互逆，故把第二种检验拉回时仍是非零式。近处的复零点在第一种坐标中仍给出距离 $m^{O_L(1)}R_1$ 内的复零点。拉回后原次数只增至固定值，位数只增固定量或常数倍。内段立即折返的概率至多 $m^{-1+o(1)}$，一起计入例外。

现在用 [2204 式 (1)](2204_three_step_buffers_for_stationary_walks_and_weighted_cycles.md#s1)，在真实记录上代价仍有固定幂节省。指定两端用该篇第三节。取所有 $O_L(n+1)$ 个内段及有限种坐标的并，缩小 $\sigma$ 即可。$n$ 增大时这里没有取遍所有选段方案。

<a id="s3"></a>

## 3　一次只对一个位置求偏导

在上节的成功事件上，取任意一种选法和 $F$。固定 $j$ 所在段，把其他段涉及的全部实数代入。它们都在外部表里。对删掉的项可直接忽略。专门化后若为零多项式则 $\partial_j F(T)=0$。否则
$$
                      |\partial_j F(T)|\le (D/R_1)|F(T)| .          \tag{2}
$$
因只变第 $j$ 个变量，非零常数情形显然，其余用一元式的对数导数与复根距离。若专门化为非零式却在真实输入取零值，也已违反上节。其他段可能用同一个实际标号的两次出现，写式时仍可把两次视为不同变量。

(2) 对所有偏导也成立，位数增加 $O_D(1)$。重复得到 (1) 的导数估计，且 $F(T)$ 若为零则所有阶偏导为零，违反非零。记 $k=|T|=O(n+1)$。在半径 $r$ 的复盒内，Taylor 变化不超过
$$
                  |F(T)|\big(\exp(kDr/R_1)-1\big)=o(|F(T)|).
$$
从 $T$ 移回原点，因坐标有界，系数和至多 $(C_D(1+k)/R_1)^D |F(T)|$。两式给出余下结论。指定两端版本完全相同。

**覆盖量。** 在长路上周期地取 $L$ 条连续边，再隔三步进入下一段。闭路可取 $\lfloor n/(L+3)\rfloor$ 段。两段相隔三步时有两个位置不用，却只少一个自由坐标。闭路上所得长度至少
$$
                 n\left(1-\frac{1}{L+3}\right)-O(L).
$$
开路同样，完整自由坐标数为 $n+2$。故对任何固定 $\epsilon>0$，可检验至少 $1-\epsilon$ 比例的自由坐标，长度可以是正幂，$\sigma$ 可依赖 $\epsilon$。这里说的自由坐标数指形式关联路在相邻点互异、相邻行不同的一般位置上所需的坐标数。闭路用全部依次经过的点及相邻割线即可。[1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md) 在固定长度下保留了全部点坐标，所用表及精度不同。
