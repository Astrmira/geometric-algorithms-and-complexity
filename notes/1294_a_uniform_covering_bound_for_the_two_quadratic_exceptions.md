# 1294　高度平方的两个例外，一致到每个参数球的覆盖数

2026-12-24 UTC · 手册第 2 问 · [同余缩放](1291_quadratic_lifts_with_a_squared_height_two_scales_and_two_exceptional_sets.md#measure) · [精确例外维数](1292_a_rank_bound_and_a_transverse_quadratic_span_at_the_zero_height_locus.md#main) · [半代数分片](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#cells) · [English proof](#english)

<a id="main"></a>

## 1　例外参数随尺度嵌套

固定 $1\le t<k$，$r=k-t$，$0<a<1$。设 $K$ 满足 1292 式 (1)。用 $P$ 表示任一固定有界闭盒，写
$$
 \mathcal B_K(L)=\{p\in P:\min(g(K_{p,L}),s_{r+1}(K_{p,L}))\le a\}.
$$
这是闭半代数族。由 1291 引理 2，$\mathcal B_K(l)\subseteq\mathcal B_K(L)$ 对 $0<l\le L$ 成立。令 $N_L$ 为半径 $L$ 的欧氏球的最少覆盖数。

**定理 1。** 对任意中心 $p_0$，$0<L\le h\le1$，有
$$
       N_L\big(\mathcal B_K(L)\cap\overline B(p_0,h)\big)
                                   \le C_{k,P,a}(h/L)^t.            \tag{1}
$$
若把左边集合中的 $L$ 换成任一固定正倍数 $cL$，覆盖半径仍取 $L$，只需改变常数。

<a id="graph"></a>

## 2　维数大于 $t$ 的图都靠近低维边缘

用 [1285 第 2 节](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#cells) 中统一的半代数分片。对本题 $K,L$ 均作为前置参数。可将每个集合拆成有界多个开放坐标域上的 $C^1$ 图，底变量的导数有统一上界。这里及下文所谓边缘均指一片的闭包减该片，维数严格下降。使用的分解事实见 [Starchenko，命题 2.24、定理 3.6、断言 3.9 及定理 5.10](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf)。

**引理 2。** 在 $\mathcal B_K(cL)$ 中任一上述有界斜率的 $b$ 维图，若 $b>t$，其定义域的内球半径至多为 $C L$。常数只依赖 $k,P,a,c$ 及斜率界。

**证明。** 否则取内球半径 $h_i$，$h_i/L_i\to\infty$。记中心的图上点为 $p_i$。经子列固定底坐标、核维数并使 $D_i=(K_i)_{p_i,h_i}\to D$。对任意单位开球内底坐标 $x$，取相应放大后的图上点 $q_i$。沿半径用导数界知 $q_i$ 有界。由同余合成
$$
         (D_i)_{q_i,cL_i/h_i}=(K_i)_{p_i+h_iq_i,cL_i}
$$
和 [1291 第 4 节](1291_quadratic_lifts_with_a_squared_height_two_scales_and_two_exceptional_sets.md#zero)，每个聚点都属于极限子空间的 $G_D\cup Z_D$。底坐标可各自取子列，$D$ 已固定。于是其坐标投影包含 $b$ 维开球，与 [1292 定理 1](1292_a_rank_bound_and_a_transverse_quadratic_span_at_the_zero_height_locus.md#main) 矛盾。$\square$

对 $\mathcal B_K(cL)$ 先作上述分片。将每个维数 $>t$ 的图沿最短底线段推到自己的边缘，距离 $O(L)$。边缘在原闭集内，所以仍可分片、再次应用引理 2。这一过程至多做 $k$ 次。最终只剩维数至多 $t$ 的有界多个半代数图。每个都由固定半代数族给出。由 1285 第 2 节的有界盒覆盖估计，$O(L^{-t})$ 个半径 $L$ 的球足够。固定倍数的扩张只须常数次细分。这里还能对 $\mathcal B_K(cL)$ 的任意**闭半代数子族**作同一操作，终点仍在该子族中。

<a id="local"></a>

## 3　缩到局部

以 $p_0$ 为中心、$h$ 为单位。由 1291 式 (1)，交集中每一点在新坐标中位于核 $K_{p_0,h}$ 的例外集，尺度为 $cL/h$。该核仍满足相同的维数要求，在单位盒使用第 2 节的全盒估计再缩回即可。若 $L/h$ 已有正下界，常数个球足够。这就证明 (1)。

**直接推论。** 只用本篇与 [1293](1293_local_piercing_after_eliminating_the_squared_height_at_quadratic_accuracy.md#main)，任意二次提升下指定测试的横截数已是 $O_{k,\delta}(M^t\log M)$。最小尺度 $L=\eta=1/M$ 的例外用 $O(M^t)$ 点。对任何首次从大到小通过两项阈值的倍增尺度 $L$，相应参数在 $\mathcal B_K(2L)$ 中，或 $L$ 已是常数量级。用 $O(L^{-t})$ 个以它们为中心、半径充分小常数乘 $L$ 的球，取 1293 的 $j=r+1$，每球 $O((L/\eta)^t)$。再加小分母的 $O(M)$ 费用即可。要在非临界维数去掉对数，必须对这些尺度再做联合计数。

<a id="english"></a>

## English proof

For the spaces of 1291 under (1) of 1292 define the closed exceptional set $\mathcal B_K(L)$ of Section 1 by the threshold $0<a<1$. The sets increase with $L$ by 1291. The covering number at radius $L$ of their intersection with a ball of radius $h$, $L\le h\le1$, is $O((h/L)^t)$ uniformly in $K$. We can also use any fixed constant multiple $cL$ for the exceptional scale.

Take the bounded derivative semialgebraic graph decompositions of 1285 with all parameters first. Any graph of dimension $b>t$ in $\mathcal B_K(cL)$ must have domain inradius $O(L)$. Otherwise take a sequence of domain balls of radii $h_i$ with $h_i/L_i\to\infty$. Write $p_i$ for the point above the center. Pass to a fixed coordinate choice and convergent normalized subspaces $D_i=(K_i)_{p_i,h_i}\to D$ of fixed dimension. In the rescaled graph the points $q_i$ at any fixed base point of the unit ball stay bounded by the derivative bound along the radius. The identity $(D_i)_{q_i,cL_i/h_i}=(K_i)_{p_i+h_iq_i,cL_i}$ and 1291 put every limit point in $G_D\cup Z_D$. The latter therefore projects onto a $b$-dimensional ball, contradicting 1292.

Move all graph pieces of dimension above $t$ within distance $O(L)$ to their lower-dimensional frontiers using shortest base segments. Closedness permits this step to be repeated after decomposing the frontiers, at most $k$ times. The resulting sets of dimension at most $t$ have whole-box cost $O(L^{-t})$ by 1285. The same reduction to graphs works inside any fixed closed semialgebraic subfamily of the exceptional sets. Applying the composition identity at the ball center and scale $h$ gives the local result.

The exceptional set at $\eta=1/M$ costs $O(M^t)$ by 1293. On any first successful dyadic scale $L$ going down from a constant, all parameters are in $\mathcal B_K(2L)$ or $L$ is of constant order. Covering by $O(L^{-t})$ small constant multiples of $L$ and using 1293 with $j=r+1$ costs $O(M^t)$ per scale. Adding the $O(M)$ exceptional lists of 1291 gives an upper bound $O(M^t\log M)$ for all quadratic lifts of the specified tests.
