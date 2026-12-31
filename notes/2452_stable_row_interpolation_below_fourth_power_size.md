# 2452　逐行插值从三次规模推到严格低于四次，允许星上有重数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md) · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先说用在哪一段

设一般平面弱网的上极限主幂为 $q>4/3$，写
$$
                       a=q/(q-1),\qquad 3\le a<4 .
$$
从 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) 的严格凹表可以选一段共同的早图。把各点写成 $(x_p,y_p)$，每行有一条近似线 $Y=s_i X+b_i$。给每点再加一个实坐标 $z_p$。若沿各行这个坐标都近似为 $x$ 的一次式，那么在全图上它就近似为 $x,y$ 的同一个仿射函数。逐行次数换成 $d$ 时，全图总次数也只要 $d$。这里 $d$ 可以随图按任意次幂以下的速率增长，还能统一取到某个小正幂。

所需的间距和精度条件在 [2458](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s1) 由原问题取得。$a=3$ 时 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 在次数上强得多。新范围中不能直接沿用端点的球质量和全局分离。下文保留一个可能极大的实数 $W$，用 $W$ 量对数精度。证明只拿走一小部分精度，在结束时把误差的次数恢复为一。

<a id="s2"></a>

## 2　有限表上的结论

设 $3\le a<4$，固定
$$
          0\le\eta<4-a,\qquad 0\le\beta<1,\qquad
          1/2<p_0<1,\qquad \rho>0 .
$$
在简单二分图 $G=(P,I,E)$ 中，点数和行数都是 $m^{a+o(1)}$，两侧各度均为 $m^{1+o(1)}$，$m\to\infty$。满足以下条件。

* 任取 $u$ 点、$v$ 行，有至多 $m^{o(1)}((uv)^{2/3}+u+v)$ 面旗。任意占本侧比例 $t,w$ 的矩形中，旗的比例至多 $(tw)^{p_0}$。
* $W\ge\ln(2m)$ 可以依图而变，点、行坐标模至多 $e^W$。在每行看邻点横坐标，在每点看邻行斜率。长 $e^{-W}$ 的任意闭区间分别至多有 $m^{\eta+o(1)},m^{\beta+o(1)}$ 项。
* 每面旗 $pi$ 满足 $|y_p-s_i x_p-b_i|\le\tau\le\exp(-Wm^\rho)$。

取 $1\le d=m^{o(1)}$，记 $U_d$ 为二元总次数至多 $d$ 的实多项式在实际点集的求值空间。用最大模范数，置
$$
     M=\max_p|z_p|,\qquad
     \epsilon=\max_i \min_{\deg q_i\le d}\max_{p\sim i}|z_p-q_i(x_p)| .
$$

**定理。** 有 $\dim U_d=\binom{d+2}{2}$，且对于每个固定 $\xi>0$，充分大的表上
$$
 \boxed{\quad \operatorname{dist}_\infty(z,U_d)
                  \le \exp(W m^\xi)(\epsilon+\tau M).\quad}        \tag{1}
$$
达到最佳逼近的 $F$ 满足 $\|F\|_{\rm coeff}\le\exp(O(dW))M$。若指定各行误差至多 $\epsilon$ 的多项式，$q_i(X)-F(X,s_iX+b_i)$ 的系数范数也满足 (1) 的右端，充分大门槛可以调整。系数范数取最大模。

固定一列表和 $\xi$，有 $\delta>0$ 使结论对所有 $1\le d\le m^\delta$ 同时成立。确实，否则沿 $\delta\downarrow0$ 取得次数 $m^{o(1)}$ 的反例。这里没有给 $\delta$ 的最优值。

<a id="s3"></a>

## 3　只须处理单位大小的列

用 [2369 第 1 节](2369_complex_polydiscs_from_separated_stars.md#s1) 的两次插值。在一点取 $d+1$ 条斜率相隔至少 $e^{-W}$ 的邻行，每行取 $d+1$ 个横坐标有同样间距的邻点。两步都可贪心做成，因为 $d m^{\max(\eta,\beta)+o(1)}=o(m^{1-o(1)})$，这里用两侧最小度。对过该点的平行线作插值，每次放大至多 $\exp(O(dW))$。对任意总次数至多 $d$ 的 $F$ 得
$$
      \|F\|_{\rm coeff}
            \le A(\|F|_P\|_\infty+\tau\|F\|_{\rm coeff}),\qquad
                          A=\exp(O(dW)).
$$
吸收第二项就有单射和逆界。换大 $A$ 后，最佳逼近的系数界也成立，点值换到近似线上只损失 $A\tau M$。

任取 $0<\sigma<\min(\xi,\rho)$。只须证明
$$
       M\le1,\qquad \tau,\epsilon\le \exp(-Wm^\sigma)
          \quad\Longrightarrow\quad \operatorname{dist}_\infty(z,U_d)<1/2.
                                                                    \tag{2}
$$
确实，若最佳误差 $R>\exp(Wm^\sigma)(\epsilon+A\tau M)$，减去最佳逼近再除以 $R$，新列就满足 (2) 的假设，却到 $U_d$ 的距离为一。余量 $\sigma<\xi$ 吸收 $A$ 及最后一次同行插值的代价。

[2453](2453_a_weighted_vector_of_all_derivatives_of_the_cutting_polynomial.md)、[2454](2454_vertical_motion_of_the_level_and_transport_of_transverse_jets.md)、[2455](2455_transport_of_taylor_polynomials_across_possible_poles.md) 在一个三元方程的小值点上传递 Taylor 多项式。[2456](2456_a_tree_of_low_degree_cuts_for_lifted_points.md) 用多次切分找这些方程。[2457](2457_gluing_child_components_by_counting_shared_rows.md) 从最细层开始合并，证明 (2)。
