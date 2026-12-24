# 1295　移动的半代数图如何跨尺度求和，只需排除缩小后的投影球

2026-12-24 UTC · 手册第 2 问 · [有界导数分片](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#cells) · [例外集覆盖](1294_a_uniform_covering_bound_for_the_two_quadratic_exceptions.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不含二次矩的计数引理

固定整数 $1\le t<k$。参数 $\theta$ 取自一个半代数集。对 $0<L\le1$ 给定固定半代数族的有界闭纤维
$$
          A_\theta(L)\subseteq E_\theta(L)\subseteq[-B,B]^k .
$$
这里 $L$ 是族的一个实参数。设 $E_\theta(L)$ 随 $L$ 增大而扩大。以 $N_L$ 记最少覆盖半径 $L$ 球数。假设对 $L\le h\le1$ 有
$$
          N_L(E_\theta(L)\cap\overline B(p,h))\le C(h/L)^t          \tag{1}
$$
一致成立。$A$ 不要求嵌套。

**引理 1。** 如果下列序列不存在，就有
$$
          \sup_\theta \sum_{L=1,1/2,1/4,\ldots} L^t
                                N_L(A_\theta(L))<\infty .          \tag{2}
$$
所排除的序列为 $L_i\to0,\ l_i/L_i\to0,\ p_i\in A_{\theta_i}(L_i)$，存在固定 $D<\infty$ 和一个到 $t$ 个坐标的投影 $\Pi$ 满足
$$
    B_t(0,1)\subseteq
     \Pi\left(\frac{E_{\theta_i}(l_i)-p_i}{L_i}\cap B_k(0,D)\right)
                       \quad\text{对所有 }i .                     \tag{3}
$$
两尺度均为正实数。特别地 $p_i$ 不需要属于细尺度集。若 (1) 对 $A$ 自己成立但无共同的嵌套外集，则下述移动速度论证不能直接使用。

<a id="graphs"></a>

## 2　只保留 $t$ 维图的内部

用 [1285 第 2 节](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#cells) 的半代数分片，参数顺序为 $\theta,L$，空间坐标在后。使用光滑胞腔分解、投影不升维、边缘降维及一维纤维的分支数一致有界，见 [Starchenko 的讲义](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf)。每个纤维是有界多个图之并，每图在开放坐标域上，函数对底坐标的导数范数至多 $C_0$。重作柱状分解时可令图函数对 $(\theta,L,x)$ 在自身胞腔上连续，$x$ 为底坐标。若细分出现底维数下降，重新对低维片作同一步。分解的族数有统一界。

维数 $b>t$ 的图不可能有半径大于常数乘 $L$ 的定义域内球。若有半径 $h$ 的内球，取其中心附近半径 $h'$ 的小球，$h'=\min(h,1)/(2+2C_0)$。其图在半径 $(1+C_0)h'$ 的球内，且由底投影至少需要 $(h'/L)^b$ 个半径 $L$ 球。用 (1) 得 $h'=O(L)$，对小 $L$ 即 $h=O(L)$。有正下界的粗尺度可直接计入常数。沿最短底线段将点移到其图的边缘，距离 $O(L)$。边缘仍在 $A_\theta(L)$，所以对新族重复，至多 $k$ 次。最终只需计算维数 $\le t$ 的图，且仍在原 $A$ 中。固定倍数半径变化只损失常数。

维数小于 $t$ 的片由 [1285 的覆盖估计](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#cells) 每档只需 $O(L^{1-t})$ 球，对 (2) 的贡献可求和。对每个 $t$ 维图写 $f_{\theta,L}:D_{\theta,L}\to\mathbb R^{k-t}$。暂省 $\theta$。置
$$
           D_L^-=\{x:\operatorname{dist}(x,\mathbb R^t\setminus D_L)
                                             \ge\sqrt L\}.
$$
有以下计数，其中 $|\,\cdot\,|$ 是 $t$ 维体积。
$$
         L^t N_L(\operatorname{graph}f_L)
                          \le C_1\big(\sqrt L+|D_L^-|\big).         \tag{4}
$$

事实上，距补集至多 $2\sqrt t\,L$ 的部分送到图的边缘，代价 $O(L^{1-t})$。其余部分用边长 $L$ 的立方体。每个所需立方体都在域内，像直径为 $O(L)$。若立方体不完全在 $D_L^-$ 内，就在底域边界的 $O(\sqrt L)$ 邻域。边界是维数至多 $t-1$ 的固定半代数族，用 $O((\sqrt L)^{1-t})$ 个半径 $\sqrt L$ 球覆盖。邻域体积为 $O(\sqrt L)$。立方体内部不交，于是 (4) 成立。

<a id="speed"></a>

## 3　固定底坐标的图点不能在一档内走得太远

固定 $\theta,x$ 和一个图族。取充分小的 $s$，设 $I\subseteq[s/2,s]$ 是一个区间，$x\in D_L^-$ 对每个 $L\in I$ 成立。则
$$
           \operatorname{diam}\{f_L(x):L\in I\}\le C_2 s .         \tag{5}
$$
这里不假设有关于 $L$ 的导数界。

若不然，先取充分大的固定 $A_0$。沿 $I$ 中两个值之间的连续路径，从一端出发直到图高向量与出发点的距离首次为 $A_0s$。在这段上，底坐标为 $x$ 的图点一直在半径 $A_0s$ 的球内。端点至少有一个图高坐标相差 $A_0s/\sqrt{k}$。

取 $\gamma>0$ 使 $C_0\gamma\le1/(8\sqrt k)$ 且 $\gamma\le1$。若 $s$ 充分小，$B_t(x,\gamma A_0s)$ 位于整段的所有底域内，因为 $\gamma A_0s<\sqrt{s/2}$。对每个这样的底点，两个端点的这一高度坐标各自改变至多 $A_0s/(8\sqrt k)$，中间连续。因此在底坐标加该高度坐标的投影中，全段的并覆盖一个底半径 $\gamma A_0s$、高度至少 $A_0s/(2\sqrt k)$ 的公共柱体。产生柱体的点都在出发点的半径 $C_3 A_0s$ 球中，且由嵌套性都在 $E_\theta(s)$ 中。由投影体积，它们需要至少 $c_4 A_0^{t+1}$ 个半径 $s$ 球，但 (1) 只允许 $C(C_3 A_0)^t$ 个。这对充分大的固定 $A_0$ 矛盾。$s$ 的小常数上界可在选定 $A_0$ 后选取，证得 (5)。

<a id="sum"></a>

## 4　长的尺度区间必出现细尺度投影球

对每个 $\theta,x$，集合 $\{L:x\in D_{\theta,L}^-\}$ 是一维半代数族的纤维，有统一有界个区间和孤立点。若某些区间能包含任意多个倍增尺度，取这些区间内部的 $L_i\to0$ 和更小的 $l_i$，使 $l_i/L_i\to0$ 且 $l_i\ge L_i^2$。具体地，可在每段的指数中点附近取 $L_i$，再向指数更大方向走剩余长度的一半取 $l_i$。若区间延伸到零，可先取有限的任意长子段。

在 $[l_i,L_i]$ 逐档使用 (5)，几何求和给出
$$
          \|f_{\theta_i,L_i}(x_i)-f_{\theta_i,l_i}(x_i)\|
                                        \le 2C_2 L_i.
$$
取 $p_i=(x_i,f_{\theta_i,L_i}(x_i))$。在 $l_i$ 的底域内有 $B_t(x_i,L_i)$，因为 $\sqrt{l_i}\ge L_i$。由底导数界，这个球的整张图位于 $B_k(p_i,D L_i)$，其中 $D$ 是固定常数。它属于 $E_{\theta_i}(l_i)$，正好给出 (3)。故每个 $x$ 属于 $D_{\theta,L}^-$ 的倍增尺度数一致有界。

将最后这个结论对有界的 $x$ 积分，得 $\sum_L|D_{\theta,L}^-|=O(1)$。连同 (4) 和低维片的估计得到 (2)。$\square$

<a id="english"></a>

## English proof

Let $A_\theta(L)\subseteq E_\theta(L)$ be bounded closed fibers of fixed semialgebraic families in a fixed box in $\mathbb R^k$, $0<L\le1$, with $E_\theta$ increasing in $L$. Suppose the radius-$L$ covering number in any ball of radius $h\in[L,1]$ is $O((h/L)^t)$ for $E_\theta(L)$, $1\le t<k$. Then the dyadic sum (2) is uniformly bounded unless there are scales $L_i\to0$, $l_i/L_i\to0$ and centers $p_i\in A_{\theta_i}(L_i)$ such that the $l_i$ sets, translated by $-p_i$ and scaled by $1/L_i$, project inside a fixed ball onto a full unit ball in some $t$ coordinate directions, as in (3).

Use the bounded derivative semialgebraic graph decompositions of 1285 with parameters $\theta,L$ first. The graph functions are continuous on their parameter and base cells by cylindrical decomposition. A graph of dimension $b>t$ has domain inradius $O(L)$ by (1), since a base ball of radius $h'$ maps inside a ball of comparable radius and needs at least $(h'/L)^b$ balls by projection. Here cap $h'$ at a small fixed constant. Send these graphs to their lower-dimensional frontiers within $O(L)$ by shortest base segments and iterate at most $k$ times using closedness of $A$. Pieces of dimension below $t$ cost $O(L^{1-t})$, summable with the weight $L^t$.

For each remaining graph $f_L$ over $D_L\subset\mathbb R^t$ suppress $\theta$ and keep the base points $D_L^-$ at distance at least $\sqrt L$ from the complement. Inequality (4) follows as follows. The part at base distance at most $2\sqrt t\,L$ from the complement lies within $O(L)$ of the graph frontier. Cover the rest by grid cubes of side $L$ in the domain. Their images have diameter $O(L)$. Cubes not contained in $D_L^-$ lie within $O(\sqrt L)$ of the boundary of $D_L$. This neighborhood has volume $O(\sqrt L)$ by the uniform covering bound in dimension $t-1$ applied at radius $\sqrt L$. The cubes have disjoint interiors.

For fixed $\theta,x$, consider any interval $I\subseteq[s/2,s]$ where $x\in D_L^-$ throughout. For small $s$, the diameter of the path $f_L(x)$ on this interval is $O(s)$ uniformly. Otherwise take a large fixed $A_0$ and a subpath ending when the displacement first reaches $A_0s$. Some coordinate changes by at least $A_0s/\sqrt k$. For every base point within $\gamma A_0s$ of $x$, with $\gamma$ sufficiently small and fixed, the whole path remains defined since $\gamma A_0s<\sqrt{s/2}$. The bounded base derivative keeps the two endpoint values in that coordinate within $A_0s/(8\sqrt k)$ of their original values. By continuity in $L$ these paths project onto a common cylinder in the base and that extra coordinate, of radius $\gamma A_0s$ and height at least $A_0s/(2\sqrt k)$. They stay in a ball of radius $O(A_0s)$ and belong to $E_\theta(s)$ by nesting. Projection now requires $\Omega(A_0^{t+1})$ balls of radius $s$, contrary to (1) for large fixed $A_0$.

The scales with $x\in D_L^-$ form uniformly boundedly many intervals and points by semialgebraicity. If an interval could contain arbitrarily many dyadic scales, choose $L_i\to0$ about halfway through those scales, and $l_i$ halfway through the remaining smaller scales, so $l_i/L_i\to0$ and $l_i\ge L_i^2$. Truncate intervals reaching zero first. Summing the path estimates from $L_i$ to $l_i$ puts the two graph points at distance $O(L_i)$. At scale $l_i$ the domain contains the open base ball of radius $L_i$ about $x_i$, since $\sqrt{l_i}\ge L_i$. Its entire graph stays within a fixed multiple of $L_i$ of the graph point at scale $L_i$. This gives (3). In its absence every base point belongs to a uniformly bounded number of the dyadic $D_L^-$. Integrate over the fixed box and use (4) to conclude.
