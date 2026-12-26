# 1675　共享抽样的局部三角形网与最近支配对

2026-12-26 UTC · 手册第 2 问 · [梯形负载](1668_an_angular_packing_bound_without_a_preliminary_triangle_net.md#main) · [相邻二进格](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#main) · [有限核验](../experiments/handbook_20261223/local_triangle_and_cluster_counts.py) · [English proof](#english)

<a id="main"></a>

给定 $n$ 个横坐标互异的标号。行 $i$ 的凸集 $Q_i$ 包含基线 $b_i=s_ix+c_i$ 在 $[0,1]$ 上的部分及 $t$ 个标号 $T_i$，满足 $0<x_p\le1/2$ 和 $h_i(p)=y_p-b_i(x_p)>0$。沿用笔记 1672 的梯形与角区间 $C_{ip}=[s_i\pm1000h_i(p)/x_p]$。梯形是两项到基线的竖段的凸包，允许重复或使用基线端点。

## 1　局部网

**引理 1。** 令 $0<\pi\le1$，$L\ge2$，$T\ge1$，$q_0=1/(C_d\pi)$，其中 $C_d\ge1$ 为常数。预先给定 $L^{O(1)}$ 张可逆仿射图，$T\le L^{O(1)}$。存在 $O(n\pi\log(2L))$ 个输入标号，使任一图中以任意点为中心、半径为 $s>0$ 的最大范数球满足如下结论。若同心半径 $12s$ 的球中至多有 $4T/\pi$ 个输入标号，则每个在原球内含至少 $q_0$ 个输入标号的闭三角形都被刺中，刺点可以在原球以外。

每轴用边界 $2^a(\mathbb Z+(-1)^aj/3)$，$a\in\mathbb Z$，$j=0,1,2$。固定 $j$ 时粗边界属于下一细层。取 $6s<2^a\le12s$，每轴三套中至少一套的半开区间包含球的闭投影。两轴独立选择，九套格中有一格包含球且位于放大球内。每套只保留人口至多 $4T/\pi$ 的格在输入上的极大非空迹。迹集有限，同一套的极大迹互不交。覆盖只需标签集包含，无需极大格实际存在。

各图各格共用一次伯努利抽样，概率为 $\min(1,C_s\log(2L)/q_0)$。取全体时已足够。对任一大小 $a\ge q_0$ 的保留迹，$a/q_0\le4C_dT$。条件于入样数是均匀无放回抽样。由有界 VC 维的三角形网估计和二项下尾，格内所有含至少 $q_0$ 个标号的三角形均被刺中的失败率至多 $L^{-M}$，$M$ 可在选择 $C_s$ 前任意固定。确实只需常数倍
$$
           (a/q_0)(\log(2a/q_0)+M\log L)
$$
个样本。无放回版也可由有放回样本去重再补至同一大小得到。给失败迹另补 $O((a/q_0)\log(2L))$ 个标号。每套人口和至多 $n$，取 $M$ 大于图表数的对数幂指数。修补期望加共用样本期望满足所需的总界。$\square$

## 2　先标记，再选坐标

设 $\Delta_i(p)$ 是 $p$ 和两个基线端点的闭三角形。$q\ne p$ 在其中时称 $p$ 支配 $q$。在每条**原始**行内，按横距非降、平局按标号的顺序，对每个 $p$ 标记最前 $\lfloor q_0\rfloor$ 个被它支配的标号，若不足则全标。以概率 $\pi=u/t$ 独立选点。每条入样行上，凡标记对的两点同时入样，删去两端关联。条件于独立选中该行，所删期望至多 $2\pi^2 t\lfloor q_0\rfloor\le2u/C_d$。

**引理 2。** 仅考虑未被引理 1 刺中的 $Q_i$。若同一行留下的 $p,q$ 满足以下条件，则 $p$ 不支配 $q$。在某张预备图上，以 $p$ 为中心的半径 $s$ 球包含所有被 $p$ 支配且横距不超过 $|x_q-x_p|$ 的原始行标签，半径 $12s$ 球内至多 $4T/\pi$ 个输入标号。

事实上，否则该批被支配的点都在 $\Delta_i(p)\subseteq Q_i$，个数小于 $q_0$，包括所有平局。$q$ 必已被标记，矛盾。这个结论对事后所选图表同时成立。$\square$

作公共正横向归一化，再作正纵向缩放与剪切。若此时基线斜率在 $[0,1]$ 且 $p$ 的实际高度至多 $2\tau$，则横距不超过 $\xi$ 的所有被支配项距 $p$ 至多 $\xi+2\tau$。被支配项的高度在零与 $p$ 的高度之间。这一步对未入样及不在最终横档内的标号同样成立。

## 3　稀释只用于辅助行

设每一行用保留项或基线端点确定的任何允许梯形内至多有 $h$ 个本行保留项，边界计入。同点处各行角区间两两不交。

**引理 3。** 有以下三个结论。

1. 任一行内任意非空的指定子集 $A$ 能保留至少 $|A|/(2h)$ 项为严格凹行。只需取该子集和基线端点的上凸链。若上链有 $k\ge1$ 个非基线顶点，则 $k+1$ 个允许梯形覆盖该子集，故 $|A|\le(k+1)h\le2kh$。所有顶点对的割线延长到两端均不低于基线。
2. 全表的关联可分为至多 $4h+1$ 色，每色所有割线都属于两端的角区间。每色内，点对和行对的共同邻居数都至多一。事实上 $\Delta_i(p)$ 是两个允许梯形之并，故 $p$ 至多支配 $2h$ 项。逐行将有支配关系的点相连，各诱导子图平均度至多 $4h$，逆最小度删除序贪心着色。基线剪切至零时，对 $x_p<x_q$，若割线在左端非正，则 $h_i(p)/x_p\le h_i(q)/x_q$，故 $q$ 支配 $p$。右端非正时 $p$ 支配 $q$。无支配即保证割线的方向差在 $p$ 处至多 $h_i(p)/x_p$，因 $x_p\le1/2$。同一对点不能同时在两行的同一颜色内，否则割线在共点处落入两个不交区间。
3. 全表两行的公共点数至多 $8h+1$。若有 $d$ 个公共点，每对都必须在至少一行有支配关系，故 $\binom d2\le4hd$。然而两点的公共行数可以任意大。取 $\eta=10^{-9}$，两点 $(1/4,0),(1/4+\eta,0)$ 和基线 $2^i(x-1/4-1000\eta)$，每行只用这两点。高度比为 $1000/999$，角半径均至多 $0.004\cdot2^i$，各点处区间两两不交，$h=2$ 即可。此例仅针对引理 3 的假设。$\square$

<a id="english"></a>

# Local triangle nets and marking the nearest dominated sites

A row has a baseline $b_i=s_ix+c_i$ across $[0,1]$. Its convex set $Q_i$ contains this segment and $t$ of $n$ sites of distinct abscissae. Its entries have $0<x_p\le1/2$ and $h_i(p)=y_p-b_i(x_p)>0$. Use the intervals $[s_i\pm1000h_i(p)/x_p]$. A trapezoid is the hull of two downward segments to the baseline, allowing repetitions and both baseline endpoints.

**Lemma 1.** Given $0<\pi\le1$, $L\ge2$, $1\le T\le L^{O(1)}$, $q_0=1/(C_d\pi)$ for fixed $C_d\ge1$ and $L^{O(1)}$ invertible affine charts, one can select $O(n\pi\log(2L))$ sites with the following property in every chart. For every maximum-norm ball of radius $s>0$ whose concentric ball of radius $12s$ contains at most $4T/\pi$ sites, hit every closed triangle containing at least $q_0$ sites in the first ball. The hit may be outside the ball.

**Proof.** Use half-open intervals with endpoints $2^a(\mathbb Z+(-1)^aj/3)$ at level $a\in\mathbb Z$, for $j=0,1,2$. Each system is nested. Choose $6s<2^a\le12s$. The three boundary sets are separated by $2^a/3$, so one system contains the closed projection in one interval. Choose independently on the two axes. One of nine grids has a cell containing the ball and contained in its enlargement. In each grid use the maximal nonempty traces on the sites of cells with population at most $4T/\pi$. The trace family is finite and its maximal members are disjoint.

Use one shared Bernoulli sample of rate $\min(1,C_s\log(2L)/q_0)$. If all are selected the cost suffices. In a maximal trace of size $a\ge q_0$, the ratio $a/q_0$ is at most $4C_dT$. Conditional on sample size the sample is uniform without replacement. A bounded VC dimension triangle net with failure probability at most $L^{-M}/2$ takes at most a constant times $(a/q_0)(\log(2a/q_0)+M\log L)$ samples. One may remove duplicates from sampling with replacement and complete to the specified size. A binomial tail gives total failure probability at most $L^{-M}$ by choosing $C_s$ large after $M$. Repair a failed trace with $O((a/q_0)\log(2L))$ sites. The sizes in one grid sum to at most $n$. Choose $M$ larger than the exponent in the chart count and sum the expected repair and sampling costs. $\square$

**Lemma 2.** Call $q\ne p$ dominated by $p$ when it is in the closed triangle $\Delta_i(p)$ of $p$ and both baseline endpoints. At each $p$ mark the first $\lfloor q_0\rfloor$ dominated entries of the original row in increasing horizontal distance, breaking ties by label, or all if fewer. Sample sites independently at rate $\pi=u/t$. Delete both flags of each marked pair sampled together. The expected loss per independently selected row is at most $2\pi^2t\lfloor q_0\rfloor\le2u/C_d$.

On a missed hull, let $p,q$ survive. Suppose in one prepared chart the ball of radius $s$ about $p$ contains every original entry dominated by $p$ at horizontal distance at most $|x_q-x_p|$ and the enlarged ball satisfies Lemma 1. Then $p$ cannot dominate $q$. Otherwise $\Delta_i(p)\subseteq Q_i$ contains fewer than $q_0$ such entries including ties. Thus $q$ was marked. The chart can be chosen afterwards. In coordinates with normalized horizontal distance, baseline slope in $[0,1]$ and actual height of $p$ at most $2\tau$, every dominated entry within horizontal distance $\xi$ is at distance at most $\xi+2\tau$, since its height lies between zero and that of $p$.

**Lemma 3.** Assume each trapezoid determined by retained entries or baseline ends contains at most $h$ retained entries of that row. At a site assume the retained angular intervals are disjoint.

* For any prescribed nonempty subset $A$ on a row take its upper chain with the baseline ends. With $k$ nonbaseline vertices, $k\ge1$ and $k+1$ trapezoids cover $A$, so $k\ge |A|/(2h)$. The resulting row is strictly concave and all extended secants are above or on the baseline at both ends.
* Color all flags in at most $4h+1$ colors. In each row join pairs related by domination. Each entry dominates at most $2h$ others by the two trapezoids covering its triangle. Every induced graph has average degree at most $4h$. Color greedily in reverse order of minimum-degree removal. For $x_p<x_q$ a secant on or below the baseline at zero gives $h_i(p)/x_p\le h_i(q)/x_q$, so $q$ dominates $p$. Failure at one gives the reverse domination. A monochromatic secant therefore differs from $s_i$ by at most $h_i(p)/x_p$ at $p$, as $x_p\le1/2$, and similarly at $q$. Sharing a pair in two rows of one color would put the same secant in disjoint intervals. Both codegrees are at most one in each color.
* In the full table two rows with $d$ shared sites must have a domination on at least one row for every pair. Thus $\binom d2\le4hd$. The other codegree is unbounded under these hypotheses. Use the two sites $(1/4,0),(1/4+\eta,0)$ with $\eta=10^{-9}$ in every row and baselines $2^i(x-1/4-1000\eta)$ for arbitrarily many integers $i$. Heights have ratio $1000/999$ and interval radii are at most $0.004\cdot2^i$, giving disjointness even with $h=2$. $\square$
