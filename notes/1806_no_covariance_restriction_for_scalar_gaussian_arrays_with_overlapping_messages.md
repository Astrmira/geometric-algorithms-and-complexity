# 1806　标量高斯数组任意交叠编号，去掉所有中间协方差限制

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [数组公式](1802_projection_entropies_for_random_arrays_with_overlapping_message_sets.md#main) · [先前矩阵条件](1803_a_submodular_cut_bound_for_gaussian_arrays_with_arbitrary_message_overlap.md#main) · [一次主元](1804_all_middle_terms_reduce_to_one_missing_set_and_one_sum_pivot.md#main) · [三角形证书](1805_two_probability_triangles_certify_the_scalar_pivot_bound.md#main) · [核验](../experiments/handbook_20261223/scalar_pivot_and_two_probability_triangles.py) · [English proof](#english)

<a id="main"></a>

令 $1.94007\le\beta\le1.94008$。对任意独立高斯向量 $G,Z_1,\ldots,Z_d\in\mathbb R^4$，只要求 $G$ 非退化。四个坐标是三个原位及一次平移。对任意单调次模函数 $\varphi$，$\varphi(\varnothing)=0$，用 [1803 式 (1)](1803_a_submodular_cut_bound_for_gaussian_arrays_with_arbitrary_message_overlap.md#main) 的 $\widehat{\mathcal J}$，允许十个读数各自选最小集合。

**定理。** 写 $J_G(\beta)$ 为 [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) 的单维高斯最大值。则
$$
                    \boxed{\widehat{\mathcal J}\le J_G(\beta).}      \tag{1}
$$
不要求各中间协方差接近某个最优协方差。上界可达，取最优 $G$ 和零信号即可。在 $\beta=\beta_G$ 时右端为零。

若每槽为 $m$ 维，对全部输入有同一个可逆块内换元，使所有协方差都按块内指标分解成四维直和，则右端换成 $m J_G(\beta)$。每一四维块可含任意槽间相关。由 [1802](1802_projection_entropies_for_random_arrays_with_overlapping_message_sets.md#main)，这些模型下任意多层编号，包括不同数组只共用一部分编号，都不能在极限熵率上严格超过最优高斯。尚未覆盖所有不能分解的向量数组、有限块或任意确定的整数表。

## 1　标量证明

取 1804 的 $e=e_T$。在 $e\ge r$ 时 $g(e)=0$，用 1798 即可。现在 $e<r$。令 $x=\ln(r/e)$，则
$$
               g(e)=r x+(1-r)\ln\frac{1-r}{1-r e^{-x}} .
$$
它作为 $x$ 的函数从零开始且凸，二阶导数为 $(1-r)r e^{-x}/(1-r e^{-x})^2$。直接在整个参数区间有
$$
      (1-r)\ln\frac{0.9}{1-r}>0.213,\qquad
      (1-r)\ln\frac{0.9}{1-r}>(r-0.19)\ln(10r).
$$
见[有理验证器](../experiments/handbook_20261223/scalar_pivot_and_two_probability_triangles.py)。在 $0.1\le e<r$ 时用从零到 $x=\ln(10r)$ 的弦，在 $0<e\le0.1$ 时直接估计对数项。由此得
$$
 g(e)\le\begin{cases}
              0.19\ln(r/e)&0.1\le e<r,\\
              r\ln(r/e)-0.213&0<e\le0.1 .
          \end{cases}
$$
由 1805 式 (1)，第一段 $J(m)+g(e)<J(m^0)-0.011$，第二段小于 $J(m^0)-0.033$。故所有出现正增益的对偶点都严格低于一个固定的无增益基准。由 1804 式 (2) 和 1798 式 (2)，
$$
   2\widehat{\mathcal J}\le C_*+\sup_m[J(m)+\max_T g(e_T)]
                       =C_*+\sup_m J(m)=2J_G(\beta).
$$

## 2　同一编号同时跨越多个独立坐标

公共可逆变换对同一读数的各个候选集合增加同一熵常数，且在总目标中消去。先作这种变换，再用 1804 式 (1)。这一步只做一次排序，不把 $\varphi$ 拆给各坐标，不分别最小化。式 (1) 右端所有高斯熵及其差都按坐标相加。对每个坐标分别使用 1804 第 2 节及上面的两段估计，得到单个 $J_G(\beta)$ 上界，求和即证。$\square$

**说明。** 标量结论控制的是共同最优高斯这个数值。1803 第一条不等式中的右端是给定实例的若干个无编码目标的最大值，可能更小。本篇去掉协方差限制时不主张保留那个更强的逐实例比较。

---

<a id="english"></a>

# No intermediate covariance restriction for scalar Gaussian arrays with overlapping messages

For $1.94007\le\beta\le1.94008$ take arbitrary independent four-dimensional Gaussians $G,Z_1,\ldots,Z_d$, with $G$ nonsingular. Use the ten separately minimized readouts of [1803](1803_a_submodular_cut_bound_for_gaussian_arrays_with_arbitrary_message_overlap.md#main) for any monotone submodular cost vanishing at the empty set.

**Theorem.** With $J_G(\beta)$ the optimal scalar Gaussian objective of [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main),
$$
                       \widehat{\mathcal J}\le J_G(\beta).
$$
The bound is sharp by zero signals and an optimal base. It is zero at $\beta_G$. For $m$-dimensional slots the right side becomes $mJ_G(\beta)$ whenever a single common invertible change within slots splits all covariances into four-dimensional direct summands by the internal index. These results cover arbitrary overlapping message sets in the limiting rates of [1802](1802_projection_entropies_for_random_arrays_with_overlapping_message_sets.md#main). They leave open general nondecomposable covariances outside the previous sufficient condition, finite-block gains and arbitrary deterministic tables.

**Proof.** Use $e=e_T$ of [1804](1804_all_middle_terms_reduce_to_one_missing_set_and_one_sum_pivot.md#main). At $e\ge r$ use $g(e)=0$. Otherwise put $x=\ln(r/e)$, giving
$$
        g(e)=r x+(1-r)\ln\frac{1-r}{1-r e^{-x}}.
$$
This function of $x$ is convex, vanishes at zero and has second derivative $(1-r)r e^{-x}/(1-r e^{-x})^2$. The [rational check](../experiments/handbook_20261223/scalar_pivot_and_two_probability_triangles.py) gives $(1-r)\ln(0.9/(1-r))>\max(0.213,(r-0.19)\ln(10r))$ across the interval. Use the chord through zero and $x=\ln(10r)$ up to that endpoint and bound the logarithmic term directly thereafter. Thus $g(e)\le0.19\ln(r/e)$ for $0.1\le e<r$ and $g(e)\le r\ln(r/e)-0.213$ for $e\le0.1$. The [two-triangle certificate](1805_two_probability_triangles_certify_the_scalar_pivot_bound.md#main) bounds $J(m)+g(e)$ below $J(m^0)-0.011$ and $J(m^0)-0.033$ respectively. Consequently
$$
    2\widehat{\mathcal J}\le C_*+\sup_m[J(m)+\max_T g(e_T)]
                         =C_*+\sup_m J(m)=2J_G(\beta).
$$

For vector slots, first apply the common change of coordinates. Its entropy constants cancel in the objective. Apply the first inequality of 1804 once for all coordinates, preserving a single chain and the common cost. Its right side now decomposes as a sum over coordinates. Apply the scalar pivot bound separately to each summand and add. $\square$

This comparison is with the optimal Gaussian value. The stronger comparison in 1803 with the best uncoded subset of a given instance may have a smaller right side and is not asserted here without its hypotheses.
