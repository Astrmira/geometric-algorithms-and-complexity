# 2486　面积和非线性斜率读数，及其可用精度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md) · [1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md) · [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md) · [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md) · [2485](2485_critical_rectangles_preserve_density_under_merging.md) · [有限核验](../experiments/handbook_20261223/brackets_partitions_and_merging_of_flag_potentials.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个需要交换子的例子

取 $f=xb$。由 [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md#s1)，切向场只有
$$
       D_0=\partial_x+y\partial_u,\qquad
       D_1=\partial_y-x\partial_u,\qquad
       [D_0,D_1]=-2\partial_u .
$$
不取交换子就缺一维。在精确关联下，若 $p,i,q$ 是沿同行走的两步，
$$
          (x_p-x_q)b_i=x_p y_q-x_q y_p .
$$
在 [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md#s1) 的误差下每步代价至多 $2e^W e^{-Wm^\rho}$。于是 $a<5$ 时，任意所留的 $m^{a+1-o(1)}$ 面旗和任意生成森林，都有一个基本圈，点多边形的两倍有向面积绝对值至少 $\exp(-Wm^{o(1)})$。允许自交。这个结论对 $a=3$ 的高分离图已有 [1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) 中带复杂逐旗修正的版本，两者允许的修正不同。

更一般地，取 $g(s,b)$，使 $x g(s,b)$ 在 [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md#s1) 的基中系数模方和为一。如 $g=s^2$。在 $a<5$ 时，不能给每点一个 $u_p$，使得在稠密旗集上
$$
                 u_p\approx g(s_i,b_i)x_p+v_i
$$
达到误差 $e^{-Wm^\sigma}$，其中 $\sigma>0$ 固定。即使 $a=5$，这两种读数 $xb,xs^2$ 也不能在同一稠密旗集上同时成功，允许分别选取两套 $u,v$。斜率读数的常数项与 $s$ 项要先剥掉，因为 $x$ 与 $xs=y-b$ 本来就是两端之和。

<a id="s2"></a>

## 2　可以固定一个小的正次数幂

固定 [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md#s1) 的图序列和 $\sigma>0$，以及 $r$ 使 $2r+3>a$。存在 $\epsilon>0$，对一切充分大的 $m$ 和 $d\le m^\epsilon$，式 (2) 最多成功 $m^{a+1-\epsilon}$ 次。允许每旗另从公共的 $m^\epsilon$ 个向量中任选一个作修正。否则沿 $\epsilon\downarrow0$ 取反例，次数为 $m^{o(1)}$，保留出现次数最多的修正仍有 $m^{a+1-o(1)}$ 次，矛盾。

这还允许使用非正交的读数。具体地，把它们写成基的组合，若系数矩阵有 $r$ 个奇异值至少为 $e^{-Wm^{\sigma/2}}$，取相应左奇异向量，再除以奇异值，误差仍低于 $e^{-Wm^{\sigma/2}}$。这里假设输出维数至多 $m^{O(1)}$，以支付换范数的代价。用精度指数 $\sigma/2$ 预选 $\epsilon$ 即可。
