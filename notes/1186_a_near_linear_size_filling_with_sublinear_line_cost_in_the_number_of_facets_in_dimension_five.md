# 1186　五维中按面数严格次线性的直线穿越与按顶点数近线性的填充

2026-12-24 UTC · [同时抽顶点和面](1170_sampling_both_vertices_and_supports_limits_the_cost_of_each_clipped_simplex.md#main) · [新增侧的递归](1185_shrinking_the_vertex_count_to_the_next_lower_power_of_the_facet_count.md#main) · [English proof](#english)

<a id="main"></a>

## 1　五维单个多胞体

**定理 1。** 任意固定 $\eta>0$ 都有 $\delta>0$，使五维满维有界简单多胞体 $P$，若有 $v$ 个顶点、$h$ 张面，则有一份开部不交的闭单形划分满足
$$
 \boxed{\#\Delta\le C_\eta v h^\eta,\qquad
       \sup_{L\ \text{直线}}\#\{\Delta:\Delta^\circ\cap L\ne\varnothing\}
                    \le C_\eta h^{1-\delta}.}                   \tag{1}
$$
允许增加点，不要求共形。这里没有任何法向量分组条件。须先定 $\eta$，节省的 $\delta$ 可以依赖它。

**证明。** 以 $H=h$ 用 1185。记 1170 式 (2) 的常数指数为 $C\ge1$。先选 $0<\alpha<1/4$ 使 $C\alpha<\eta/3$，再取 $0<\sigma<\alpha/8$。当 $H$ 足够大时，对终端简单块 $R$ 有 $v_R\le H^{1+\sigma}$。

* $v_R\le H^\alpha$ 时按旗标直接填充。由于简单，大小和直线穿越均为 $O(v_R)$。
* 否则对 $R$ 用 1170 式 (2)，取 $t=H^\alpha$。所得单形数至多 $C v_R H^{C\alpha}$，直线穿越数至多
$$
                 C\log^C(2+H)(1+H^{1+\sigma-\alpha}).
$$

由 1185 的顶点总数界，全部单形数至多 $C' v H^{C\alpha}\log^{C'}(2+H)$，满足 (1)。对同一直线，按该文第三项只需乘 $O(H^\sigma)$，途中直接输出的开单形已包括在内。故直线穿越至多
$$
            C' H^\sigma\left(H^\alpha+
                         \log^C(2+H)(1+H^{1+\sigma-\alpha})\right)
                          \le C'' H^{1-\alpha/2}.
$$
整个构造按 1185 第 3 节从下往上取极限。小 $H$ 全部按旗标处理并增大常数即可。$\square$

<a id="extension"></a>

## 2　同一证明保留的一般维数界

若 $a=\lfloor d/2\rfloor\ge2$，则把 (1) 的 $1-\delta$ 换成 $a-1-\delta$，同样成立。证明中只须把 $1+\sigma$ 换成 $a-1+\sigma$。当 $d\ge6$ 时单凭这个指数不够用于第 7 问的直线项。

在五维中，$v=O(h^2)$。即使 (1) 的总数对三维测试截面足够，若用总数直接支付二维截面，仍可能达到或超过 $h^2$。接下来使用截面的权重处理这个区别。

<a id="english"></a>

## English proof

For fixed $\eta>0$, use Note 1185 with $H=h$ and $\sigma<\alpha/8$, where the exponent $C$ of Note 1170 satisfies $C\alpha<\eta/3$. In dimension five the terminal simple blocks have at most $H^{1+\sigma}$ vertices. Fill blocks up to $H^\alpha$ vertices by flags. In the others apply Note 1170 with $t=H^\alpha$. The sum of vertex counts increases only polylogarithmically before these last fillings, so the total is $O_\eta(vh^\eta)$. Every line enters $O(H^\sigma)$ terminal blocks and direct simplices, yielding $O_\eta(h^{1-\alpha/2})$ visits in all. The same calculation gives exponent $\lfloor d/2\rfloor-1-\delta$ in higher dimensions.
