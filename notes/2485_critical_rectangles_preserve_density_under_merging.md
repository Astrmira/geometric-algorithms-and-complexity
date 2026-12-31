# 2485　从两端看一组邻居，合并不降低所需的关联密度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md) · [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md) · [2484](2484_merging_lifted_vertices_at_two_radii.md) · [有限核验](../experiments/handbook_20261223/brackets_partitions_and_merging_of_flag_potentials.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两条相反方向的约束

沿用 [2484](2484_merging_lifted_vertices_at_two_radii.md#s2)。取原旗数最多的一个行组，只统计最后留下的旗。该行组至少承担
$$
                  m^{C+\omega-B+o(1)}\ge m^{1+\nu-2\delta+o(1)}
$$
面原旗，至多承担 $m^{1+\nu+\delta+o(1)}$ 面。每个相邻点组贡献 $m^{\omega+o(1)}$ 面，每个点组至多有 $m^{\mu+\delta+o(1)}$ 个点。故这些旗在原图上落入一个有至多
$$
        m^{1+\nu+\mu-\omega+2\delta+o(1)}\text{ 个点},\qquad
        m^{\nu+\delta+o(1)}\text{ 条行}
$$
的矩形。将其代入 [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md#s1) 式 (1)，利用 $\kappa(2a-1)=a$，得
$$
 \begin{split}
    1+\nu-2\delta&\le 1+\kappa(2\nu+\mu-\omega+3\delta),\\
              \omega&\le\mu+\nu/a+(3+2/\kappa)\delta .             \tag{1}
 \end{split}
$$
交换角色再作一次，得 $\omega\le\nu+\mu/a+(3+2/\kappa)\delta$。相加即得
$$
                     \mu+\nu\ge \frac{2a}{a+1}\omega-O_a(\delta).
$$

<a id="s2"></a>

## 2　比较两个比值

由 [2484](2484_merging_lifted_vertices_at_two_radii.md#s2) 式 (1)，
$$
       A+B\le 2a-\mu-\nu
          \le \frac{2a}{a+1}C+O_a(\delta).
$$
将此界接到 [2484](2484_merging_lifted_vertices_at_two_radii.md#s3) 式 (2)，得到
$$
            \frac{2D-1-a}{a+1} C\le O_{a,D}(\delta).                \tag{2}
$$
而 $C\ge\lambda-3\delta$，若 $a<2D-1$，一开始取足够小的固定 $\delta$ 即有矛盾。至此 [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md#s1) 得证。$\square$

最后一步也说明只知道度数会丢什么。从度数得到的是 $\omega\le\min(\mu,\nu)+1+O(\delta)$。在小组中，每对组的重数仍可能按两组人数的乘积增长。这里靠的是一组与它的全部邻居之间的矩形约束。

<a id="s3"></a>

## 3　等号时能读出什么

若 $a=2D-1$，假定同样的 $r$ 个读数确实能由两端势差给出。先按上述办法固定 $\delta$ 取合并表的指数，再令 $\delta\downarrow0$ 取极限。由 (2) 前面的不等式全部取等，可得
$$
   \mu=\nu,\quad \omega=(1+1/a)\mu,\quad
   A=B=a-\mu,\qquad C=(a+1)(1-\mu/a).
$$
确实，两条 (1) 的松弛量之和必须趋零，而 $1-1/a>0$。特别地，若原图同行横窗至多 $m^{\eta+o(1)}$ 项，则 $\omega\le\nu+\eta$，从而 $\mu=\nu\le a\eta$。即便共点斜率窗给的重数上界很大，合并后两边仍不能有不同的极限损失。
