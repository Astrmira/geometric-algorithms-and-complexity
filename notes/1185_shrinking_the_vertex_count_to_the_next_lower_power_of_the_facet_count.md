# 1185　每轮把顶点数降低一个正幂，直到只剩面数的下一低次幂

2026-12-24 UTC · [内抽样](1170_sampling_both_vertices_and_supports_limits_the_cost_of_each_clipped_simplex.md#samples) · [裁剪](1183_counting_vertices_of_a_clipped_simple_polytope_by_old_faces_and_new_constraints.md#clip) · [外层的总数](1184_peeling_an_inner_polytope_with_one_order_for_total_size_and_every_line.md#main) · [English proof](#english)

<a id="main"></a>

## 1　可以保留为凸块继续做

令 $a=\lfloor d/2\rfloor$，$d\ge4$ 固定。设有界简单多胞体 $P$ 有 $v$ 个顶点、$h$ 张面，$H\ge\max(h,2)$。下列常数可依赖 $d$ 和任意给定的 $0<\sigma<1/4$。

**定理 1。** 可以用有限层递归和取极限作填充，具有以下费用保证。

* 每只末端简单凸块的顶点数至多 $H^{a-1+\sigma}$（$H$ 充分大），面数至多 $2H$。
* 末端凸块的顶点总数与途中直接输出的单形总数之和为 $O(v\log^C(2+H))$。
* 每条直线合计进入 $O(H^\sigma)$ 只开末端凸块和直接输出的开单形。

按 1184 第 4 节使用极限时，上述末端凸块指取极限前的块，须先对它们作后续填充再取整个极限。下文只要求用同一组上界通过有限轮极限。特别地，在五维末端阈值为 $H^{1+\sigma}$。

<a id="round"></a>

## 2　一轮

只处理 $v_P>H^{a-1+\sigma}$ 的当前块。取充分小的固定 $\gamma>0$，记 $t=H^\gamma$。用 1170 第 2 节中的顶点抽样，得 $O_d(t\log(2+t))$ 个顶点，击中含超过 $v_P/t$ 个顶点的每个开半空间。补入仿射独立的 $d+1$ 个顶点，记凸包为 $K$。

有只依赖维数的 $C_0$，使 $K$ 的面数 $T$ 和把 $K$ 直接按旗标填充所需的单形数均不超过 $t^{C_0}$。这可由每个面选仿射基、每条旗标长度至多 $d+1$ 直接得到。令 $C_0\gamma<\sigma/8$，并取 $\gamma<\sigma/8$。

对 $K$ 用 1184 的外移和放松。对每一只新增侧 $D_i$，严格正半空间都漏掉整个样本。只要当前面数至多 $2H$，就有
$$
 \begin{aligned}
     v(D_i)&\le C_d\left(v_P/t+T H^{a-1}\right)
                        \le H^{-\gamma/2}v_P,\\
     \sum_i v(D_i)&\le C_d v_P\log(2+H),\\
     \#\{i:L\cap D_i^\circ\ne\varnothing\}
                        &\le C_d\log(2+H)\qquad (L\text{ 为直线}).
 \end{aligned}                                                     \tag{1}
$$
第一行来自 1183 式 (2)，第二行来自 1184 式 (1)。两处都用到
$$
       \sum_{j=1}^a {T\choose j}c_{a-j}(P)
                       \le C_d T H^{a-1},
$$
因为 $T\le H$，且 $c_k(P)\le (2H)^k$。首行最后一步由 $v_P>H^{a-1+\sigma}$ 给出。中心 $K$ 直接填充且在这一结点终止。

<a id="depth"></a>

## 3　深度和取极限

根有 $v\le 2\binom{\lfloor H\rfloor}a$，所以 (1) 只需 $J=\lceil 4a/\gamma\rceil$ 层。每层在一条路径上最多加 $t^{C_0}$ 张面。取 $H$ 足够大使 $H+J t^{C_0}\le2H$，验证了第 2 节的前提。按第二行对全树各层相加，中心单形数每次不超过当前顶点数，故得到第二项。按第三行，任何直线在每一层触及的开结点数至多 $(C_d\log(2+H))^J$，每次直接输出至多 $H^{\sigma/8}$ 只单形。所有层合计满足第三项。

严格地说，可从剩余深度零开始归纳。在每个结点的每份充分小扰动内先做子问题，再把全部子问题输出作为有限个闭单形按 1184 第 4 节取极限。给定 $H$，数量有界，子列选择不依赖被测直线。开单形上的任一有限命中表在逼近中保持，所以由 (1) 推出的最终单形界对每条直线都保留。若根不超过阈值，直接作为末端块。$\square$

<a id="last"></a>

## 4　五维的作用

在五维，末端块恰落在 1173 第 4 节可处理的顶点数量级。这里让中间块保留可能很多的面。若每次放松一道约束就直接把新增侧全部单形化，直线遇到的单形数不能由第三行给出。这是保留新增侧为凸块再降规模的原因。

<a id="english"></a>

## English proof

Stop at $H^{a-1+\sigma}$ vertices, where $a=\lfloor d/2\rfloor$. In a larger block take a vertex net for open halfspaces at threshold $1/t$, $t=H^\gamma$. Its hull costs at most $t^{C_0}$ facets and filling simplices. Perturb its facets outwards. Each positive cap misses the sample and contains at most $v_P/t$ original vertices. By Notes 1183 and 1184 its new piece has at most $C_d(v_P/t+T H^{a-1})$ vertices. Total vertex count grows by a logarithmic factor and every line enters logarithmically many pieces.

Choose $C_0\gamma<\sigma/8$. Vertex count decreases by a power of $H$ in each large child. There are constantly many levels, and the added constraints along any path are $o(H)$. Filling each core directly gives the claimed size and line costs. Apply any terminal filling before passing to limits from the leaves upwards.
