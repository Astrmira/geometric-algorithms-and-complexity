# 1044　随机截停森林的上游数有全部低于一次的矩

2026-12-23 UTC · [原边的延长带](609_fixed_vertical_stations_before_a_second_sample_of_real_triangles.md#station) · [沿路取样](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md) · [English proof](#english)

<a id="main"></a>

## 1　接点表上的定理

有 $s$ 条各有起点和远端的定向弧。两弧至多有一个内部接点，每弧上的接点次序严格。两弧仅在预先列入的接点相互截停。远端可预先放在一面固定墙上，也可自由结束。均匀随机排列，逐条加入，从起点直走到最先遇到的已放部分或自己的远端。只在遇到另一弧时记一箭头，从后放的弧指向截停它的早弧。接点处早弧穿过。

给各弧非负质量 $a_v$，总量 $A$，令 $D_v$ 为所有沿箭头能到达 $v$ 的弧的质量和，计 $v$ 本身。下述结论只需接点次序，曲面不必是盘，甚至无需在曲面上实现接点表。

**定理 1。** 对任意 $0<\rho<1$，
$$
   \boxed{\displaystyle
         \mathbb E\sum_v D_v^\rho\le C_\rho s^{1-\rho} A^\rho.}    \tag{1}
$$
质量甚至可以看完排列再分配，只需总量不变。更具体地，当 $s>0,\ A>0$ 时，
$$
       \mathbb E\,\#\{v:D_v\ge T A/s\}
             \le Cs(1+\log T)^2/T\qquad(T\ge1).                 \tag{2}
$$
特别地单位质量下，所有固定次的 $\log(2+D_v)$ 矩之和期望为 $O(s)$。这里没有由分数次矩推出一次矩。

<a id="rate"></a>

## 2　未放弧之间还能用的接点

各弧给独立速率一的指数时钟。时刻 $t>0$，对未响弧只看从起点到第一处现有阻挡的开前缀。在两条未响弧的开前缀间还有接点就连边，记无向图为 $G_t$。已响弧视为孤立点。这个图只删边。凡是两条弧都在 $t$ 之后加入且最终一条截停另一条，两者在 $G_t$ 中必相邻。

固定 $v$，记度数为 $d$。把邻居按接点从近到远编号 $1,\ldots,d$。若第 $i$ 号现在响，它必走过该接点，$v$ 的度数降到至多 $i-1$。其他钟也不会使度数增加。对整数 $k\ge1$，$M_k(t)=\mathbb E d^k$ 满足
$$
     M_k'(t)\le-\mathbb E\sum_{i=1}^d\big(d^k-(i-1)^k\big)
           \le-\tfrac12\mathbb E d^{k+1}
           \le-\tfrac12 M_k(t)^{1+1/k}.
$$
中间一步用 $\sum_{i<d} i^k\le d^{k+1}/(k+1)$。有限状态过程可直接逐钟求导。积分，再用 $d>0$ 要求本钟未响，得到
$$
       M_k(t)\le(2k/t)^k,\qquad
       M_k(t)\le e^{-t/2}(4k/t)^k .                            \tag{3}
$$
第二式由 Cauchy–Schwarz 和 $2k$ 次矩。

<a id="window"></a>

## 3　同一短时间段内的路

任意无向简单图中，有向读出的 $k$ 步简单路数至多 $\sum_v d_v^k$。事实上连允许重复的走法也满足。由度数正比的平稳分布出发作简单随机游走，所有走法数等于
$$
           (\sum_v d_v)\,\mathbb E\prod_{j=1}^{k-1}d_{X_j}.
$$
用 Hölder 和平稳性即得，$k=1$ 直接代入，空图不用估计。

固定绝对小常数 $\delta>0$，使 $4e\delta<1/2$。在 $[t,(1+\delta)t)$ 内，一条给定的 $G_t$ 简单路按指定顺序响完的条件概率至多 $(\delta t)^{k+1}/(k+1)!$，只计未响顶点。用 (3) 得该窗中按箭头走的 $k$ 步路数期望至多
$$
                   s\delta t\,e^{-t/2} 2^{-k}.                   \tag{4}
$$
$k=0$ 时直接数本窗响的钟也成立。

取全部 $t_j=(1+\delta)^j$，$j\in\mathbb Z$。每个点用所在窗 $j$ 和从该点起沿箭头在窗内还能走的步数 $k$ 分类，令本类点数为 $n_{jk}$。同一类的两个点在森林中不可能互达，因为时间严格下降，停留本窗时剩余步数逐步减一。故该类 $\sum D_v\le A$。于是
$$
     \mathbb E\sum_v D_v^\rho
     \le A^\rho\sum_{j,k}(\mathbb E n_{jk})^{1-\rho}.
$$
由 (4)，负窗号给几何级数，正窗号有指数衰减，得到 (1)。取 $|j|+k\le C_1(1+\log T)$，每类至多 $s/T$ 个重顶点，外部由 (4) 合计期望 $O(s/T)$。得 (2)。

<a id="english"></a>

## English proof

Each directed arc has a strictly ordered list of contacts, at most one with each other arc. Insert in uniform random order, stopping an arc at the first previously drawn part it meets. Point from the stopped arc to its blocker. With total mass $A$ distributed even after insertion, let $D_v$ count the mass reaching $v$, including its own. Then (1) and (2) hold. No assumption on a supporting surface is needed.

Use independent rate-one clocks. At time $t$ join two uninserted arcs if their contact still lies strictly before the first existing blocker on both arcs. Isolate the inserted vertices. This graph only loses edges and contains every future parent edge between the remaining vertices. At a vertex of degree $d$, a ring by neighbour $i$ in contact order cuts the degree to at most $i-1$. Apply the generator to the $k$th power of the degree. The sum of losses is at least $d^{k+1}/2$. Jensen and integration give the first bound of (3), and Cauchy–Schwarz with the survival probability gives the second.

The number of ordered simple paths of length $k\ge1$ is at most the number of walks, bounded by the sum of the $k$th powers of the degrees. Use the stationary degree-biased walk and Hölder on its internal degrees. Given the history, the chance that any particular simple path rings in the required order within the next $\delta t$ is at most $(\delta t)^{k+1}/(k+1)!$. Thus the expected number of directed paths wholly within the window satisfies (4), including length zero by direct counting.

Classify vertices by the geometric window of their clock and their remaining path length within that window. Each class is an antichain, so its upstream mass totals at most $A$. Apply concavity and sum (4) to the power $1-\rho$. For (2) use the individual bound $s/T$ on heavy vertices in each of the $O((1+\log T)^2)$ classes of small absolute window index and small remaining length. The other classes have total expected size $O(s/T)$.
