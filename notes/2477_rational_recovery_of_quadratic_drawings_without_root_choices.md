# 2477　逐层慢慢放大，精确抛物线表也能只用有理运算从亚幂个种子生成

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md) · [2475](2475_separating_first_and_second_order_motion_by_height.md) · [2476](2476_local_collinearity_of_quadratic_coefficients_costs_a_power.md) · [有限核验](../experiments/handbook_20261223/seven_motions_of_quadratic_incidence_drawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　避开二次求根

取 [2471 式 (1)](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md#s1) 的画法。使用两条规则。

* 已知一条行上三个点的 $x,z$，就能插值得到 $q_i$。
* 已知一点上的三条行，若其系数点不共线，则两份差式 $q_i-q_j,q_i-q_k$ 线性无关且都在 $x_p$ 为零。它们张成 $(X-x_p)\Pi_1$。消去二次项就能**有理地**得到 $x_p$，再代回得到 $z_p$。

仅用两条曲线求交可能有第二个根。这里不向数域中逐点添根。**结论。** 在 [2472 第 1 节](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s1) 可选一张 $K$，从 $m^{o(1)}$ 个点标号出发，用两条规则在 $O(\log m)$ 轮内生成整张 $K$。它同时具有 [2475](2475_separating_first_and_second_order_motion_by_height.md#s4) 的七维运动结论。

先在全部普通点上应用 [2476](2476_local_collinearity_of_quadratic_coefficients_costs_a_power.md#s1) 的 $T=m$ 情形。每个点取含邻居最多的一条仿射直线。它们共计至多 $m^{4-\delta_0}$ 面旗。删去最大共线数超过 $m^{1-\delta_0/2}$ 的点，删去的旗数至多为 $m^{4-\delta_0/2+o(1)}$。再按 [2472](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s1) 取 $K$。根部可以用这个逐点上界，链中较小的块另行处理。

<a id="s2"></a>

## 2　一条对数尺度增长缓慢的链

把 $K$ 两侧补到 $M^3$ 个标号，$M=m^{1+o(1)}$，取 $0<\Delta\le1$ 满足旗数至少 $\Delta M^4$，$\Delta=m^{-o(1)}$。取整数 $g\to\infty$ 充分慢，令
$$
         T=M^{1/g},\qquad \lambda=g^{1/g},\qquad
                    T_j=T^{\lambda^j}\quad(0\le j\le g).
$$
要求 $g=o(\ln m)$，$\ln(1/\Delta)+\ln(g+2)=o(\ln T)$。特别地，$T_g=M,\ T=m^{o(1)}$。

按 [1652 定理 1](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md) 同时取 $t_j=u_j=T_j$，$j<g$，各层切分参数取 $K_j=C_0+10\ln(g+2)$，常数充分大。第 $j$ 层用所有不低于它的切分名的元组分块，顶层取只含一个块的根。切分损失低于原旗数四分之一，因为各层前两项合计 $O(g K_0 M^4/T)$，指数项合计至多原旗数八分之一。由该篇式 (2)，第 $j$ 层顶点副本数至多 $C(g+1)K_0 M^4/T_j$。

取 $\eta\to0$ 充分慢使 $(g+1)^2K_0 T^{-\eta}=o(\Delta)$，同时剥去度低于 $T_j^{1-\eta}$ 的副本。每个副本至多支付一次，总损失 $o(\Delta M^4)$。由每块规模上界及割线关联界，每个非空块的两侧规模均为 $T_j^{3+o(1)}$，最小度为 $T_j^{1-o(1)}$。这里下界可由两侧度数与 $O((xy)^{2/3}+x+y)$ 联立得到。取一面余旗所在的整条链。各层误差一致。

<a id="s3"></a>

## 3　先检查链中每一层都能传出

在某层已知同侧 $S$ 个标号。进入本层或上一层的父块，记所到尺度为 $t$，设 $S=t^{3-z}$，$z=o(1)$。暂时按普通两邻居规则，记对侧已有足够邻居的数目为 $Y$。由关联界
$$
            S t^{1-o(1)}-t^{3+o(1)}
                              \le C((S Y)^{2/3}+S+Y).
$$
因此 $Y\ge t^{3-z/2-o(1)}$。若从子块进入父块，原有的亏损 $z'$ 先变为 $3-(3-z')/\lambda\le z'+o(1)$。更新以后至多为 $z'/2+o(1)$。误差不随层数累加，因每步都有因子 $1/2$。形式上取各个一致误差上界之和再乘四，加上起始亏损，就可归纳控制全部层。

所以从任一层 $T_j^{3-o(1)}$ 个点出发，每升一级作一次普通更新，到根再按需更新一次，不超过 $g+1=o(\log m)$ 轮即可得 $m^{3-o(1)}$ 个点。由此 [2476](2476_local_collinearity_of_quadratic_coefficients_costs_a_power.md) 对这条链的每层成立，有统一 $\delta>0$。

<a id="s4"></a>

## 4　改用有理规则

以底块的所有点为种子。从点到行只需将第 3 节减项乘二。从行到点，若某点未能生成，则所有已知邻行的系数点均在某条仿射直线上。各点可独立选这条直线，按 [2476](2476_local_collinearity_of_quadratic_coefficients_costs_a_power.md) 在尺度 $t$ 上的总损失至多 $t^{4-\delta}$。这仍比 $S t^{1-o(1)}$ 低固定幂，所以第 3 节的更新式不变。得根部两侧各 $m^{3-o(1)}$ 个已知标号。

返回 $K$ 全图。在 [2475 第 4 节](2475_separating_first_and_second_order_motion_by_height.md#s4) 的扩张计数中，未满足生成条件的对侧顶点至多收到 $m^{1-\delta_0/2}$ 个已知邻居或至多两个。只要出发侧已有 $m^{-o(1)}$ 比例，损失仍可吸收。两侧均到达固定正比例需 $O(\log\log m)$ 轮，由 $x\mapsto c x^{1/p-1}$ 即知。

为给出到达全图的轮数，设两侧已知比例为 $x,y$。均超过固定正常数时，若有一侧未达到 $1-\theta$，其中 $\theta>0$ 固定，则
$$
                 (xy)^p+((1-x)(1-y))^p\le1-c_\theta .
$$
至少一个方向的交叉旗占固定正比例，抛开不能生成的部分后仍然如此。按矩形比例界，每次至少一侧增加固定正比例，故固定轮后两侧都超过 $1-\theta$。若当前未知比例至多 $u\le\theta$，下一轮某侧余下比例为 $v$，其旗除去至多 $o(v)$ 比例都通往当前另一侧的未知标号。于是 $(p-o(1))v\le(uv)^p$，即 $v\le C u^{p/(1-p)}$。取 $\theta$ 充分小，迭代 $O(\log\log m)$ 轮后即低于一个标号。总轮数其实是 $o(\log m)$。
