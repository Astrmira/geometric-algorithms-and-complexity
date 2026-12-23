# 1117　宽度越大，选行门槛越小，整轮新增分界仍只有一次费用

2026-12-23 UTC · [出口锚点](1108_ordinary_end_prices_anchored_at_physical_exits_of_an_unsampled_edge.md#main) · [按行取最小价](1109_selecting_whole_rows_at_actual_exits_and_controlling_the_inner_graph.md#floor) · [固定外墙](1113_width_discount_for_a_fixed_roof_position_and_for_a_fixed_exterior_carrier.md#sum) · [宽度矩](1114_a_summable_rim_moment_over_every_width_of_the_entire_insertion_sweep.md#main) · [实际宽度](1115_the_total_leaf_price_at_the_actual_width_and_maximal_extension_of_a_batch.md#main) · [取低](1116_two_independent_partitions_of_the_same_roof_and_their_cheaper_common_part.md#main) · [English proof](#english)

<a id="main"></a>

## 1　把同一出口在不同批的出现合计

三维，仍用 1113 的整批根。每只蓝批按**实际宽度**置入 $W\le w_K<2W$。记 $\Xi(K)$ 为 1109 列出的顶点、上沿和外墙三种出口，$D_\xi$ 为 1108 的价格。每个索引有权 $p$。以下所有期望都包括几何样本及随机次序。

**引理 1。** 每个固定 $0\le\delta<1$ 都有 $c>0$ 使
$$
        \mathbb E\sum_K w_K^\delta
           \sum_{\xi\in\Xi(K)}p\,e^{c D_\xi}\le C_\delta N.        \tag{1}
$$

**证明。** 固定几何，保留全部可能的出口索引及局部侧别，按实际位置定价，价格不随次序改变。由 1113，每一档每份出口的预期使用重数有常数界。以 1108 式 (1) 给出该档总指数矩 $O(N)$。按 1114 第 2 节，去掉指数后的该档总权为 $O_\gamma(NW^{-\gamma})$，对每个 $\gamma<1$ 成立。或由 1109 式 (1) 直接得到。与 1114 第 3 节一样，取 $\gamma>\delta$，用 Hölder 及几何级数，得 (1)。$\square$

<a id="threshold"></a>

## 2　允许门槛比单份出口权还小

固定 $0<\sigma<1$，置 $\theta_W=W^{-\sigma}$。用 1109 的规则按整行先后列出口，每次积累到权至少 $\theta_W$ 即封组，选价格最小的一条，把所在行的两道内部蓝边列为分界。若是外端则不列。末尾不足一组的不选。记 $b_K$ 为**新增分界数**，$D_\lambda$ 为分界所取的见证价格；与 1109 的出口总权分开记。第二份分段 $\mathcal J$ 和图 $G$ 如 1116。则
$$
    b_K\le C W^\sigma x_K,\qquad
    x_J\le 2 W^{-\sigma}\quad(J\in\mathcal J,\ |J|\ge2).
                                                                   \tag{2}
$$
右式中的 $|J|$ 指原行数。确实至少两行的区间避开每个被选行。若有出口，则只含至多两个相继组的部分，任一封组去掉所选的一条后权严格小于门槛，因为每条同权 $p$。即使 $p\ge\theta_W$ 也无例外。进入上层 $[V_J,U]$ 的原边必到达该段内原出口，见 1109。每组付费后产生至多两条分界，故
$$
       \sum_{\lambda} e^{cD_\lambda}
                  \le 2 W^\sigma\sum_{\xi\in\Xi(K)}p\,e^{cD_\xi}.
$$
因此只要 $\sigma+\epsilon<1$，
$$
          \mathbb E\sum_K W^\epsilon
               \sum_\lambda e^{cD_\lambda}=O_{\sigma,\epsilon}(N).
                                                                   \tag{3}
$$
这里 $c$ 随两个固定指数选取。$G$ 由第二份分段确定，不必知道原叶如何划分。

<a id="inner"></a>

## 3　内层

以后固定 $\sigma=1/8$。对蓝批取 $V=V_K$ 和原叶拼接图 $F$，只把 1116 的内层 $[V,\min(F,G)]$ 沿下图对角线分成至多两只凸父体。对每只父体 $C$，$f_C$ 表示面数，$a_C$ 是进入开部的非真输入权，$s_C$ 如 1116。只计正体积。对内层有
$$
              \boxed{\displaystyle
          \mathbb E\sum_C(1+f_C+a_C+s_C)^2=O(N).}               \tag{4}
$$
于是这些父体的任意两张进入片的权积总和也在预算内，无须问它们是否真的相交。

**证明。** 以下只看 $b_K>0$，没有分界时内层为空。$f_C\le C_0(1+b_K)$。由内层包含在 $[V,G]$，1109 式 (3) 给出
$$
      a_C\le x_K+d_K+\sum_{\lambda}D_\lambda,\qquad
      d_K=\omega(V_K),\qquad
      s_C\le C_0(1+b_K)a_C.
$$
用 (2) 及 1114，所有批合计有
$$
   \mathbb E\sum_{K:b_K>0}(1+b_K)^6(1+x_K)^2\le C N .
$$
这里 $b_K\ge1$ 故 $(1+b_K)^6\le C W^{6\sigma}x_K^6$，$6\sigma<1$。再给右端加一个 $W^\epsilon$ 仍成立，只须取足够小的固定 $\epsilon>0$。

对 $d_K$ 用 Cauchy。逐档一因子为 $(\mathbb E\sum_{b_K>0}(1+b_K)^4)^{1/2}=O(N^{1/2}W^{-\epsilon/2})$，另一因子为 $(\mathbb E\sum d_K^4)^{1/2}=O(N^{1/2})$，后者由 1115。对分界和用
$$
 (1+b_K)^2\left(\sum_\lambda D_\lambda\right)^2
      \le (1+b_K)^3\sum_\lambda D_\lambda^2 .
$$
再按分界使用 $2uv\le u^2+v^2$ 时不能多乘一次 $b_K$ 而越过可用指数。此处得到总和的上界为常数倍
$$
             \sum_{b_K>0}(1+b_K)^7+\sum_{K,\lambda} D_\lambda^4 .
$$
第一项期望由 $7\sigma<1$ 和 1114 支付，第二项由 (3) 支付。得 (4)。$\square$

<a id="english"></a>

## English proof

Weight each exit by its actual position price. The expected multiplicity per dyadic width is bounded by Note 1113, so Note 1108 gives the exponential budget in one width interval. Its first mass decays by every power below one by Note 1114. Interpolation gives (1).

Close successive groups at mass $W^{-\sigma}$, choose a cheapest exit and cut around its row. Every interval of two or more rows misses each selected row. Each group without its chosen exit has mass strictly below the threshold even when one label already exceeds it. This proves (2) and the weighted minimum gives (3).

At $\sigma=1/8$ the inner cap below both joined graphs has at most $O(1+b_K)$ facets. Its entering weight is bounded by the original rim load, the old bottom price and the sum of the selected prices. The number of cuts has summable seventh moment on nonempty batches. Use Cauchy per dyadic width for the bottom and the fourth moments of selected prices for the sum. This proves (4).
