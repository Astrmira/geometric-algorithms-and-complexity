# 2423　两端次数为亚幂时，偏离全局空间的一个方向会补出第四个独立坐标

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2418](2418_singular_counts_with_growing_flag_bidegrees.md) · [2419](2419_a_joint_polynomial_relation_for_two_additional_flag_values.md) · [2422](2422_single_algebraic_flag_reads_are_global_biforms.md) · [有限核验](../experiments/handbook_20261223/two_thresholds_contact_jets_and_implicit_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　任一低次检验的小值旗数

取 [2418](2418_singular_counts_with_growing_flag_bidegrees.md#s2) 的图，$d,e,n=m^{o(1)}$，允许 $d$ 或 $e$ 为零。置
$$
   \mathcal U=\{(F(x_p,y_p,s_i,y_p-s_i x_p))_{pi}:
                                    F\in\mathcal H_{d,e}\}.
$$
给旗读数 $w$，模至多一，在两端可用 $d,e$ 次多项式分别拟合到 $e^{-m^\rho}$，$0<\rho<1$ 固定。假设
$$
          \operatorname{dist}_\infty(w,\mathcal U)\ge e^{-m^\theta},
                         \qquad 0<\theta<\rho .
$$
取任意固定 $\theta<\beta<\rho$，则对每个总次数至多 $n$ 的四元复多项式 $H$，最大系数模为一，
$$
          \boxed{\quad
          \#\{pi:|H(x_p,y_p,s_i,w_{pi})|\le e^{-m^\beta}\}
                                       \le m^{3+o(1)} .
                \quad}                                            \tag{1}
$$
这里已经消掉截距，四个变量互不预设关系。式 (1) 的界对 $H$ 一致。另一方面，若再给一份有同样拟合精度的读数，则 [2419](2419_a_joint_polynomial_relation_for_two_additional_flag_values.md) 的证明给出在五个变量上对**全部**旗同时成立的亚幂次非零近似方程。后一项只需在该文第 2 节的传播后用 $\exp(m^{o(1)})$ 倍误差，原拟合精度取 $e^{-m^\rho}$ 仍够。

<a id="s2"></a>

## 2　把一个小值从大批旗传到整张图

若沿子列有 $m^{3+\delta}$ 面小值旗，$\delta>0$ 固定，令
$$
                        h=1+n(1+d+e).
$$
在一个顶点处只要有 $h$ 面小值旗，就把原三坐标和本端拟合读数代入 $H$，沿本端整条纤维得到次数小于 $h$ 的一元多项式。在这些位置上它的值至多为原小值界加 $\exp(m^{o(1)})(\tau+e^{-m^\rho})$。作一次插值，故在其余全部相接旗上也得到小值，额外只需乘 $\exp(m^{o(1)})$，包括回到实际坐标和 $w$ 的代价。起初已有至少 $m^{2+\delta-o(1)}$ 个这样的顶点，因为每个度至多 $m^{1+o(1)}$，未达门槛的只会给出 $m^{3+o(1)}$ 面旗。

下面给出传播轮数，直接用当前图，不另取子图。设已知顶点在两侧的比例之和为 $t$，置 $u=\min(t,2-t)$。用两侧比例乘积的 $\kappa=11/20$ 次幂控制矩形的旗比例，跨割旗比例至少为
$$
               1-(u/2)^{2\kappa}-(1-u/2)^{2\kappa}
                                    \ge c u .
$$
后一个不等式可用 $(1-u/2)^{2\kappa}\le1-u/2$。若 $t\le1$，未达门槛的未知顶点合计至多给出 $m^{3+o(1)}$ 面跨割旗，相比 $t|E|\ge m^{3+\delta-o(1)}$ 可略。若 $t\ge1$，这项至多为 $(2-t)m^{3+o(1)}$，仍可略。因此每轮 $t$ 至少增加 $u m^{-o(1)}$，亚幂轮内可知全图。

计算误差时，每轮的对数损失是亚幂，轮数也是亚幂。故在全部旗上 $|H|\le e^{-m^\beta/2}$。以 $L=m^\beta/2$ 用 [2422](2422_single_algebraic_flag_reads_are_global_biforms.md#s1)，可将 $w$ 拟合到 $\exp(-m^{\beta-o(1)})$，与第 1 节的距离矛盾。

<a id="s3"></a>

## 3　怎样从多出的一个小奇异值取得这样的读数

假设 $J_{d,e}$ 在 $e^{-m^{\rho'}}$ 以下的右奇异值数严格超过
$$
                    \frac{(d+1)(e+1)(d+e+2)}2 ,
                        \qquad \rho<\rho'<1 .
$$
取相应右奇异子空间，将两端系数送到点端在旗上的读数。此映射在该子空间上单射，逆范数至多 $\exp(m^{o(1)})$。事实上，旗读数和两端之差控制各顶点的全部多项式系数，只需一次插值，误差项可吸收。

由维数可选一个非零像在欧氏内积下垂直于 $\mathcal U$，再把旗读数按最大模归一。这个 $w$ 在点端无误差，行端误差小于 $e^{-m^\rho}$。它到 $\mathcal U$ 的一致距离至少为 $|E|^{-1/2}$，足够用于第 1 节的任意 $\theta$。故只要比全局空间多一个这样的方向，就必须面对 (1) 的四元独立性。精确核超过全局维数时也适用。

(1) 只针对一份事先给定的共同方程，不允许每条行各自选择 $H$。两份读数间的关系并不迫使任一份单独满足关系。目前仍需排除这一个可能的额外坐标，或给出它能存在的表。
