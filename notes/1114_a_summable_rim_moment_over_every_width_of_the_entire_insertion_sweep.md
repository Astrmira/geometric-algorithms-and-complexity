# 1114　不要求上层互不重叠，整轮红拆和蓝并的原边矩也能求和

2026-12-23 UTC · [分档矩](1072_a_full_batch_rim_price_registered_once_at_every_removed_divider.md#main) · [长行实际相交](1080_long_actual_traces_on_a_long_row_are_ordered_across_the_whole_row.md#main) · [三个出口](1106_an_unscaled_exponential_rim_budget_for_arbitrarily_disjoint_complete_layers.md#exit) · [外墙折扣](1113_width_discount_for_a_fixed_roof_position_and_for_a_fixed_exterior_carrier.md#sum) · [English proof](#english)

<a id="main"></a>

## 1　跨过每个宽度档

三维，采用 1066 和 1113 的整个随机插入过程。每次红拆取高度至少二的旧块，每批蓝并只取整批根。记这一多重集为 $\mathscr O$。对 $K\in\mathscr O$ 仍取**完整**的 $Y_K=[V_K,U]$，不是两张中间图之间实际扫出的薄层。允许这些 $Y_K$ 在不同次操作之间大量重叠。记
$$
 p=r/n,\qquad N=r^2+mp^3,\qquad
 x_K=p\,\#\{i:\partial_{\rm rel}T_i\cap Y_K\ne\varnothing\}.
$$
几何抽样与插入次序均计入期望。

**定理 1。** 对任意固定 $0\le\delta<1$，有 $c_\delta>0$ 使
$$
    \boxed{\displaystyle
       \mathbb E\sum_{K\in\mathscr O}
                    w_K^\delta x_K e^{c_\delta x_K}
                                     \le C_\delta N.}            \tag{1}
$$
特别地，可把 $x_K e^{c_\delta x_K}$ 换成任意固定的 $x_K^b$，$b\ge1$。有同一结论的还有每次红拆的两个孩子 $K_1,K_2$，把 $x_K$ 换为 $x_{K_1}+x_{K_2}$，宽度仍取**拆前**的 $w_K$。没有 $x_K$ 的空操作数不在此界内。也不把同一根按其全部分界重计。

<a id="first"></a>

## 2　先按实际位置给一阶矩

记 $\mathscr O_W=\{K:W\le w_K<2W\}$，$W$ 取二的非负整数次幂。每个 $0<\gamma<1$ 都有
$$
             \mathbb E\sum_{K\in\mathscr O_W}x_K
                                \le C_\gamma N W^{-\gamma}.     \tag{2}
$$
由 1106 式 (2) 只须给三个出口计费。以下都只数非标记原边，固定几何后对红次序用 1113。

**上沿。** 一处实际原边、真面交点，按端向在所用上沿的开面中指定一只原单位。每份权 $p$。同一标号在同一真面上最多有三条原边。由 1080 的第一项及 1113 式 (2)，全部上沿出口合计期望至多 $C_\gamma N W^{-\gamma}$。宽度一直接按原边与真面枚举。

**顶点。** 一份原顶点按其正上、正下紧邻真面各定一只原单位，见 1071 引理 2。投影不落在无关接缝上。每个极大行的宽度至多 $C(1+|L|)$，因为沿一条横贯折线各道红墙在不同的标记原边竖平面上。若用原行的同一条蓝侧来读，内部连线与该侧在不同位置横交，一条竖平面不能重复相交。故 1113 式 (2) 给出的本项上界为
$$
       C_\gamma W^{-\gamma}\,
           \mathbb E\,[pn(1+|L|)^\gamma]
                  \le C_\gamma W^{-\gamma} r^{1+\gamma}.
$$
已用 $r\ge1$ 与 $\mathbb E|L|\le3r$。同一行的边界处若有外框，只增加常数。

**红侧。** 只列原边与另一标号标记原边的竖平面的实际横交。每份仍为 $p$。前述真空隙给出 1113 第 3 节的定向小边。全部侧面出口的期望不超过
$$
                {C\over W}\,\mathbb E[pn|L|]\le C r^2/W.
$$
这里的 $1/W$ 来自**固定外侧**，不能对只通过给定单位的操作使用。三式合并即得 (2)。

**红拆孩子。** 对上沿和原顶点仍按整只旧块经过该单位来计。若孩子中出现一个实际顶点，使用同一真实上沿的旧单位即可，不要求顶点位于旧层中。旧外侧的横交仍按 1113 计。固定一个实际横交索引，若扫到的是**新缝**，则在该行固定新缝的位置后，拆前宽度恰为 $w$ 时至多有 $w-1$ 种旧块。每种要求旧两侧最先、新缝第三，概率 $2/[(w-1)w(w+1)]$。相乘后至多 $2/[w(w+1)]$，两孩子至多再乘二。故逐档结论 (2) 对两个孩子之和也成立。此处只用实际侧上的真空隙，未用旧四角图以下的点可否落在旧完整上层里。

<a id="interpolation"></a>

## 3　用整批的实际宽度恢复指数矩

按 1072 的登记规则，红拆旧块本身按旧宽登记，蓝树根没有内部的端距延长，正按 $D$ 登记。红拆的两孩子也按旧宽登记，各自同样成立，以更小指数率可对两者之和使用。因此
$$
               \mathbb E\sum_{K\in\mathscr O_W}e^{c x_K}
                                      \le C N                   \tag{3}
$$
有固定 $c>0$。给定 $\delta$，取 $\delta<\gamma<1$ 以及 $0<\theta<1$ 使 $\gamma(1-\theta)>\delta$。用
$$
        x e^{c\theta x/2}
          =x^{1-\theta}(x e^{cx/2})^\theta,
           \qquad x e^{cx/2}\le C_c e^{cx}.
$$
对期望计数测度用 Hölder，(2)–(3) 给出每档 $O(N W^{-\gamma(1-\theta)})$。乘 $(2W)^\delta$ 求和得 (1)。$\square$

这条估计把完整上层中同一实际原边的多次访问一起支付。它不降低任意非真平面贯穿的费用，也不适用于所有延长矩形或蓝树的全部中间节点。后者未必有在实际宽度上已插入的两道外墙。

<a id="english"></a>

## English proof

For each genuine red split use its old block and for each whole blue merge use its root, always at actual width. Count the physical rim load in the entire layer from the real roof to the four-corner graph, even though layers of different operations can overlap.

In a dyadic width interval the expected sum of the loads is $O_\gamma(N W^{-\gamma})$ for every $\gamma<1$. Follow a rim to a physical exit as in Note 1106. A roof hit determines an original unit and uses the long-row bound of Note 1080. A vertex selects at most one unit per end by the true gap. All row widths are at most linear in the number of marked edges, so this contribution costs $O_\gamma(r^{1+\gamma}W^{-\gamma})$. A transverse physical point on an exterior red side uses the second bound of Note 1113 and costs only $O(r^2/W)$ in total. For the two red children use the old width. An exterior hit on the new separator allows at most $w-1$ positions of the old block and requires this separator to be third after the two old sides. The same discount follows. Note 1072 registers the old split block, its children and the whole merge root at the required widths. Interpolation and dyadic summation prove (1). The load factor is necessary in this argument, and the estimate does not count the root once per divider.
