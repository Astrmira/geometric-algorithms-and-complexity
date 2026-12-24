# 1325　删边稳定的临界表、随机游走与数域中的共同缩放

2026-12-24 UTC · 手册第 2 问 · [选表](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#select) · [单行比例差](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#factors) · [树上的归一化](1320_bounded_lifts_and_short_cycle_products_for_early_interpolation.md#cycles) · [English proof](#english)

<a id="main"></a>

## 1　本文以后使用的临界表条件

取 $a\to\infty,\ m\ge a,\ N=a^2m,\ J=am^2,\ I=a^2m^2$。一张表给定两侧单射的实点线实现，容许只指定部分关联。设有至少 $I a^{-o(1)}$ 条指定关联。以下各界沿任意这样的序列使用。表中较小侧作点。表若平衡，则任一侧可作点。

先按 1303 的高次数界删掉点度超过 $B m$ 和行长超过 $B a$ 的顶点，其中 $B=a^{o(1)}$ 取到使损失为 $o(|E|)$。例如点侧损失 $O(J+J^2/(Bm)^2)=O(I/a+I/B^2)$，行侧同理。再在剩余图上用 1315 第 2 节的选择，按原侧数作分母并取 $p=3/5$。所得 $G$ 满足下列条件。

* 两侧数至少为 $N a^{-o(1)},J a^{-o(1)}$，不超过 $N,J$。边数至少为 $I a^{-o(1)}$。点度一致为 $m a^{o(1)}$，行长一致为 $a^{1+o(1)}$，且最小度至少为本侧平均度的固定倍数。
* 表内两侧占比 $u,v$ 及其间边占比 $f$ 满足
$$
       f\le(uv)^{3/5}+o(1),\qquad
       f=o(u+v)\quad\text{当 }0<u+v=o(1).                         \tag{1}
$$
固定正密度时可取 $B$ 为只依赖密度的常数，使高次数损失不超过一半，所有保留比例有固定正下界。后文只称满足上述两项的图为本篇条件下的表，允许其系数及度界有任何相应的一致常数。

**引理 1。** 从这样的表任删 $o(|E(G)|)$ 边后，反复剥去当前度小于各自原侧平均度的 $c/2$ 倍的顶点，其中 $c>0$ 是原最小度相对平均度的下界。总共只删两侧 $o(1)$ 的顶点及 $o(1)$ 的边，剩余表仍满足上述两项。

事实上若删除顶点两侧比例和未趋零，则沿子列可在首次达到某个趋零的比例时停止，取该比例支配初始任删边的占比和两个单顶点占比。每个被剥顶点与此前剥去的异侧顶点之间或属于初删的边，至少有 $c/2$ 倍的相应原平均度。内部边只收一次。因此被剥矩形的边占比至少为 $(c/2)(u+v)-o(u+v)$，与 (1) 矛盾。逐步剥去时剩下的边数相加至多 $(c/2)(u+v)|E(G)|$。在剩余表重新归一显然保持 (1)。

<a id="walk"></a>

## 2　扩张及短路径的平均费用

**引理 2。** 上述表及引理 1 的剩余表，按度数计体积都有一致正的边扩张常数。即顶点集 $S$ 的体积不超过总体积一半时，边界至少为 $\phi\operatorname{vol}(S)$，$\phi>0$ 固定。

**证明。** 否则取边界相对体积趋零的子列。$S$ 及其补集内部边数都为各自体积的 $(1-o(1))/2$。最小度给各自矩形 $f\ge c'(u+v)$。(1) 排除两侧比例和趋零。若一侧比例趋零，第一条界也给矛盾。取极限，由两块的内部边相加得到
$$
              1\le (uv)^{3/5}+((1-u)(1-v))^{3/5}<1 ,
$$
最后严格不等式由 Cauchy–Schwarz 和两端的内部比例都在 $(0,1)$ 得到。$\square$

给连通无向图每条边非负费用 $c_e$。写 $\pi_v=d_v/(2|E|)$，假设上段边扩张成立。存在共同根和从根到各顶点的路径 $P_v$，长度至多 $O_\phi(\log(2|E|))$，使
$$
              \sum_v\pi_v\sum_{e\in P_v} c_e
                  \le O_\phi(\log(2|E|))\,\frac{\sum_e c_e}{|E|}.    \tag{2}
$$
路径无需来自同一棵树。

给出细节。对非负函数 $g$，其非零集体积至多一半时，积分 $g^2$ 的各超水平集边界得到
$$
      \phi\sum d_v g_v^2\le\sum_{uv\in E}|g_u^2-g_v^2|
      \le \left(\sum_{uv\in E}(g_u-g_v)^2\right)^{1/2}
                           \left(2\sum d_v g_v^2\right)^{1/2}.
$$
减去按度数的中位数，分别用于正负部分，两部分能量和不超过原能量。故行走矩阵 $P$ 对应的对称归一化算子在去常数后最大特征值至多 $1-\phi^2/2$。懒行走 $W=(I+P)/2$ 特征值非负，去常数后的范数不超过 $1-\phi^2/4$。由对称化矩阵的单元估计，
$$
     |W^L(u,v)-\pi_v|\le
                 \sqrt{\pi_v/\pi_u}\,(1-\phi^2/4)^L .
$$
取 $L=O_\phi(\log(2|E|))$ 使右端至多 $\pi_v/2$。共同根按 $\pi$ 抽取，对每个 $v$ 用从根出发、条件为第 $L$ 步在 $v$ 的路径。付费时以权重 $\pi_v$ 平均，条件分母至少 $\pi_v/2$，故期望至多平稳无条件行走费用的两倍。去掉停步与绕圈，固定一次选择即得 (2)。

<a id="gauge"></a>

## 3　用域中标量消去各处的实势函数

假设点坐标在数域 $K$，每条指定直线上有
$$
                p_v=\lambda_{iv} B_i t_{iv},\qquad
                \lambda_{iv}\in K^\times,\quad t_{iv}\in K^2 .
$$
对每处 $\nu$ 给每个顶点任意实势 $A_{v,\nu},A_{i,\nu}$。设
$$
         c_{iv}=\sum_\nu w_\nu
              |\log|\lambda_{iv}|_\nu-A_{v,\nu}+A_{i,\nu}|<\infty .
$$
沿 (2) 的根路，从一开始，对由行到点的步乘 $\lambda^{-1}$，由点到行的步乘 $\lambda$。所得终点乘积记作 $s_v,s_i$。即使两条路径的公共段不相同，每个顶点也只指定一个乘积。令
$$
     \widetilde p_v=s_v p_v,\qquad \widetilde B_i=s_i B_i,\qquad
     \mu_{iv}=s_v\lambda_{iv}/s_i .
$$
则 $\widetilde p_v=\mu_{iv}\widetilde B_i t_{iv}$。按各处取对数，用路径首尾消去势函数，$\log|\mu_{iv}|_\nu$ 是两路和本边的带符号偏差之和。于是
$$
            \frac1{|E|}\sum_{iv} h_0(\mu_{iv})
                 \le O(\log(2|E|))\,\frac1{|E|}\sum_{iv}c_{iv}.      \tag{3}
$$
一条根路的费用在终点的每个关联中使用一次，恰由 (2) 的度数权重计入。只用 $\lambda$ 的乘除，故 $s_v,s_i$ 确实在同一数域内。

<a id="apply"></a>

## 4　用行交比控制齐次系数

按均匀抽指定边、取其所在行的方式记行平均。写
$$
      H=\frac1{|E|}\sum_v d_v h(P_v),\qquad
      Z=\frac1{|E|}\sum_i d_i\,\mathbb E_i h_0([v_1,v_2;v_3,v_4]),
$$
行内按 1324 在不同标号中有序均匀抽取。$H$ 用给定的平面标架。$Z$ 与标架无关。对 $1\le q\le\min_i d_i$ 在各行用 1324 定理 2，取势函数 $A_{v,\nu}=\log\|p_v\|_\nu$，$A_{i,\nu}=\log\|p_{c(i)}\|_\nu$，$c(i)$ 为本行第三基点。由 (3) 得到一份齐次表示，其参数和比例满足
$$
       \frac1{|E|}\sum_{iv}\left(h_0(\mu_{iv})+
                         \sum_{j=1}^2 h_0((t_{iv})_j)\right)
           \le O(\log(2|E|))\big(H/q+q(1+Z)\big).                  \tag{4}
$$
这里不需要数域次数有上界，也没有预先规定各点向量从什么整数环里选取。

<a id="english"></a>

## English proof

Take $N=a^2m$, $J=am^2$, $I=a^2m^2$, $a\to\infty$, $m\ge a$. At density $a^{-o(1)}$ trim degrees above $Bm,Ba$ with $B=a^{o(1)}$ large enough and select by Section 2 of 1315 with exponent $3/5$. At fixed density $B$ can be a sufficiently large constant. We use the resulting side and degree scales of Section 1, minimum degrees bounded below by constant multiples of the averages, and (1). These properties persist if $o(1)$ of the edges are deleted and vertices of degree below half the original minimum-to-average lower bound times their original side average are iteratively removed. Indeed, if removals reached a positive fraction, stop at a vanishing fraction dominating the initial edge loss and individual vertex fractions. The removed rectangle has internal edge fraction at least $(c/2)(u+v)-o(u+v)$, contradicting (1). Remaining edge loss is also $o(1)$ by charging degrees at removal.

The conductance is bounded below. Otherwise both sides of a sparse cut have internal edge counts asymptotic to half their respective volumes, hence rectangle fractions bounded below linearly in the side fractions by minimum degrees. By (1) neither side fraction of either rectangle can vanish. Taking limits contradicts the strict two-block inequality in Section 2.

For any nonnegative edge costs one can choose paths of length $O(\log(2|E|))$ from one root satisfying (2). Integrating the conductance inequality over superlevel sets of a squared function supported on at most half the volume gives the displayed energy inequality in Section 2. Subtract a weighted median and apply it to positive and negative parts. The lazy walk has second eigenvalue at most $1-\phi^2/4$ and nonnegative spectrum. The symmetric matrix entry bound gives transition probabilities to every vertex at least half its stationary mass in $O_\phi(\log(2|E|))$ steps. Choose a stationary root, then for each vertex sample a walk conditioned to end there. On averaging with stationary endpoint weights, the expected cost is at most twice the stationary unconditioned cost. Shorten the walks and fix one choice.

For the representation in Section 3, multiply along each assigned path starting at one, using $\lambda^{-1}$ from row to point and $\lambda$ from point to row. The resulting endpoint factors belong to $K^\times$. In the normalized edge weights $\mu$ the two path logs and the edge log cancel the arbitrary local potentials at every place. The sum of absolute residuals is bounded by the two path costs plus the edge cost. Each path is used with multiplicity the degree of its endpoint. Thus (2) gives (3). Applying Theorem 2 of 1324 on every row with the log norms of the corresponding point and third anchor as potentials gives (4), where $H$ is the degree-weighted point height and $Z$ the row cross-ratio height averaged with row-degree weights. $\square$
