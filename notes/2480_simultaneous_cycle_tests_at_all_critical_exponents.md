# 2480　在临界早图上同时检验一组多项式闭路和

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md) · [1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md) · [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md) · [2458](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md) · [有限核验](../experiments/handbook_20261223/brackets_partitions_and_merging_of_flag_potentials.py)

<a id="main"></a>

<a id="s1"></a>

## 1　结论

令 $m\to\infty$，固定 $a\ge3$，$\kappa=a/(2a-1)$。简单二分图点、行各至多 $m^{a+o(1)}$ 个，最大度至多 $m^{1+o(1)}$，有 $m^{a+1-o(1)}$ 面旗。要求以下两条。

* 任取 $n$ 点 $l$ 行，所含旗数至多
$$
            m^{a+1+o(1)} (nl/m^{2a})^\kappa .                      \tag{1}
$$
* 有 $W\ge\ln(2m)$，坐标 $(x_p,y_p),(s_i,b_i)$ 模至多 $e^W$，关联误差 $|y_p-s_i x_p-b_i|\le e^{-Wm^\rho}$，$\rho>0$ 固定。同行横坐标、共点斜率在任一长 $e^{-W}$ 的闭窗中各至多有 $m^{1-\lambda}$ 项，$\lambda>0$ 固定。

这包括 [2458](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s1) 的任意超线性临界早图，取 $a=q/(q-1)$，(1) 用 [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1)。也可从一开始只给其中任意 $m^{a+1-o(1)}$ 面旗。

令 $d=m^{o(1)}$，取 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) 的单项式
$$
        \mathcal B_d=\{x^k s^j b^h:k+j+h\le d,\ k\ge1,\
                                    h\ge1\ \text{或}\ j>k\}.
$$
它们给出全体次数至多 $d$ 的多项式模去点函数与行函数之和后的基。以此基的系数取欧氏内积。

**定理。** 固定正整数 $r$ 使 $a<2r+3$。取任意 $r$ 个正交单位向量，组成多项式列 $\mathbf f=(f_1,\ldots,f_r)$，两侧分别任给 $u_p,v_i\in\mathbb R^r$。对每个固定 $\sigma>0$，不可能在 $m^{a+1-o(1)}$ 面旗上有
$$
       \|u_p-v_i-\mathbf f(x_p,s_i,b_i)\|_\infty
                                      \le e^{-Wm^\sigma}.         \tag{2}
$$
同样的结论允许在每面成功旗任选一个修正向量，加在右侧读数 $\mathbf f$ 上。修正向量来自同一个大小 $m^{o(1)}$ 的集合，按取值分组即可。只留最大的一组，将常向量吸收到 $v_i$。

<a id="s2"></a>

## 2　怎样用在闭路上

在任意所保留的 $m^{a+1-o(1)}$ 面旗中，取任意生成森林。对每条非树边，沿它与林中唯一路径形成的简单圈作交错求和。把各圈的结果排成行，列按 $\mathcal B_d$ 排列，得矩阵 $T$。

从小到大，连同定义域中的零方向在内，$T$ 的第
$$
                 r_*=\lfloor(a-3)/2\rfloor+1                       \tag{3}
$$
个奇异值至少为 $\exp(-Wm^{o(1)})$，只在列数够用时陈述。确实，若沿子列有 $r_*$ 个低于 $e^{-Wm^\sigma}$ 的奇异值，在相应的正交系上逐树积分。树边误差为零，其余每边每项误差正是一个圈和，违反 (2)。反向从势差到圈和只会乘至多图的顶点数。若列数不足，则可疑方向的数目本来就至多 $r_*-1$。

特别是 $q>5/4$ 时 $a<5$，每个非零归一化组合都能在所取图上读到一个不太小的圈和。$q=5/4$ 时至多余一个可疑方向，依此类推。这里没有说哪个方向一定小，亦未证明任一超线性主幂不可能。

<a id="s3"></a>

## 3　证明安排

把 $u,v$ 都列入坐标，两侧空间维数同为 $D=2+r$。沿一侧的曲线微分，再对共点的方向插值。在点的全部邻接方向只张成一个平面时，微分的交换子仍可能提供漏掉的方向。反复使用后，两侧各能取得全部 $D$ 个方向。见 [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md#s2)、[2482](2482_logarithmic_derivatives_for_all_suffixes_at_a_partition_boundary.md#s2)。

[2483](2483_successive_partitions_of_both_lifts_give_a_symmetric_exponent.md#s2) 对两侧先后作多项式分割，得到分离情形的指数 $D/(2D-1)$。[2484](2484_merging_lifted_vertices_at_two_radii.md#s2) 将非常接近的提升坐标合并。[2485](2485_critical_rectangles_preserve_density_under_merging.md#s1) 用 (1) 证明合并后旗数的对数与两侧规模对数之和的比仍至少为 $(a+1)/(2a)$。两比值在 $a=2D-1$ 相等，得证。
