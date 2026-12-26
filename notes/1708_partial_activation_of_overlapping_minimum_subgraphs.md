# 1708　最小子图只移走已生成的部分，余下顶点允许重用

2026-12-26 UTC · 手册第 2 问 · [原来的编号传播](1704_growing_short_neighborhoods_from_the_smallest_dense_subgraphs.md#main) · [小稠密集](1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#main) · [全图应用](1709_sharp_simultaneous_seed_and_round_bounds_for_two_sided_secant_graphs.md#main) · [有限核验](../experiments/handbook_20261223/overlapping_activation.py) · [English proof](#english)

<a id="main"></a>

在 [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 的简单双向割线图中，从种子出发每轮同时加入一切已有两位已知邻居的顶点。记 $Y(d)=1+\log_2\log_2(4d)$。本文证明一次选择的估计，和供下一篇调用的两个起步结论。

## 1　一次选择

设 $U$ 有 $u$ 个顶点，最大度至多 $2d$，内部边数至少 $au/8$，其中 $d^{7/10}\le a\le d$，$d$ 充分大。置 $\theta=a/d$，$a^{1/20}\le r\le a^{1/4}$，$D=\lfloor a/r\rfloor$。

**引理 1。** 在 $U$ 的任意余图内，设顶点数最少的非空最小度至少 $D$ 的诱导子图 $P$（如有）具备以下性质。若其大小为 $v$，可以从至多 $v/C_0$ 个种子出发，在 $P$ 内用 $h_*$ 轮生成至少 $v/F$ 个顶点。这里 $1\le F\le d^2$，$C_0>0$。取下列两行中任一行：
$$
\begin{array}{c|cc}
 &J& L\\ \hline
 \text{甲}&r^3 & C Y(d)\\
 \text{乙}&r^{3-\delta} & C_\delta
\end{array}
$$
第二行 $0<\delta<1$ 固定。只要 $FJL=o(a)$，就有一次完全在 $U$ 内的生成，用 $h_*+\lceil L\rceil$ 轮从 $S$ 个种子得到 $A>0$ 个顶点，满足
$$
                          S\le \frac{C A}{\theta C_0 J}.             \tag{1}
$$
常数可随固定的 $\delta$ 改变。这里的 $A$ 可以很小。

**证明。** 记 $U_1=U$。在 $U_i$ 内取上述最小的 $P_i$，大小 $v_i$。记下起步清单及其生成的顶点集 $A_i\subset P_i$，然后令 $U_{i+1}=U_i\setminus A_i$，直到取不到。$A_i$ 互不相交，$P_i$ 可以重叠，因此
$$
                             \sum_i v_i\le F u .                    \tag{2}
$$
未选中的余图没有非空最小度至少 $D$ 的子图。

从每个 $A_i$ 各自出发，在整个 $U$ 中独立生成。写 $I_l(w)$ 为至第 $l$ 轮能到达 $w$ 的所有编号。若在第 $l$ 轮有 $I_l(w)\not\subseteq I_{l+1}(v)$，称 $wv$ 在朝向 $v$ 时有效。对同一个 $v,l$，逐条有效入边选取一个差集中的编号，必互异，否则该编号从两位邻居同时传来。下文将 $L$ 向上取整，置 $k=\lceil FJ\rceil$。

若有至少 $\theta u/10000$ 个顶点各自有某一轮 $0\le l<L$ 达到 $k$ 条有效入边，以概率 $4/k$ 独立选取各清单。每个这样的顶点以至少一半的概率在 $L$ 轮内被生成，因为只需命中它该轮两个不同入边的编号。多份起步清单可从第零轮同时执行，重叠只会减少所需种子数。由 (2) 所选种子数期望至多 $4u/(C_0 J)$，生成数期望至少 $\theta u/20000$。取一次给出 (1) 且 $A>0$ 的实现即可。

否则删去这些顶点及任一轮任一方向有效的边。损失至多 $2au/10000+Lku$ 条，余图 $G$ 至少有 $au/10$ 条边。在每条保留边上，编号可以按普通图距离前进，编号集仍在原 $U$ 上计算。

按选择次序处理 $G$。每次先反复剥去度小于 $a/128$ 的点，记当前图为 $G_i$，再拿走 $A_i$ 仍在的部分 $B_i$。最后再剥一次即空，因为 $D<a/128$。剥离共付至多 $au/128$ 条边，由最大度知 $\sum |B_i|\ge\theta u/25$。由 (2) 可取到某个 $i$ 满足
$$
                         |B_i|\ge \theta v_i/(50F).
$$
在 $G_i\subseteq U_i$ 中从 $B_i$ 出发，普通距离不超过 $l$ 的集合大小记为 $w_l$。

用 [1704 式 (2)](1704_growing_short_neighborhoods_from_the_smallest_dense_subgraphs.md#main) 的极小性结论。$U_i$ 中边数除以顶点数至少为 $b\ge C_1D$ 的非空子图至少有 $c(b/D)^3 v_i$ 个顶点。这个结论只需要当初在 $U_i$ 上的极小性。$w_{l+1}$ 个顶点中有至少 $a w_l/256$ 条边。取 $b=a w_l/(256 w_{l+1})$，按是否较小，得到
$$
           w_{l+1}\ge c\min\{r w_l,\ (r^3 v_i)^{1/4}w_l^{3/4}\}.     \tag{3}
$$
在 $w_l<v_i$ 时增长倍数至少为 $c r^{3/4}$。因 $w_0/v_i\ge d^{-3}/50$ 且 $r\ge d^{7/200}$，只需绝对常数轮达到 $v_i$。以后对 $\log(r^3v_i/w_l)$ 取正部，每步至多变为原来的 $3/4$ 加绝对常数。故甲行可取 $w_L\ge c' r^3 v_i$，乙行常数轮可取 $w_L\ge c' r^{3-\delta}v_i$。从 $A_i$ 的**一份**清单就能到达全部这些点。用 $v_i/C_0$ 的费用得 (1)。$\square$

## 2　固定小幂余量换最短量级的轮数

**引理 2。** 任意 $n$ 顶点、最小度至少 $d\ge2$ 的简单双向割线图，生成全图同时可用
$$
                 S\le Cn/d^{299/100},\qquad h\le C Y(d).            \tag{4}
$$

先按 [1701 第 3 节](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#main) 将整数度下界 $d$ 的图拆成 $N\le2n$ 个度数介于 $d,2d$ 的副本，生成可投回。传入实数度下界时仅最初向下取整。取
$$
                 a=d^{1-1/10000},\qquad r=a^{1/4},\qquad
                 \delta=1/1000 .
$$
计划中未知集为 $U$。当 $|U|\le N/d^3$ 时全部补成种子。若 $U$ 内边数小于 $a|U|/8$，执行一轮普通更新。仍未知的顶点在更新前各有至少 $d-1$ 个未知邻居，故其数至多为先前的 $d^{-1/10000}/2$ 倍。此类更新共至多 $30001$ 轮。

其余时候用引理 1 乙，$F=1$，在 $P_i$ 内递归用 (4) 生成全块，故 $C_0=D^{299/100}/C$。$JL=o(a)$。得到的 $A$ 个顶点都从未知集移去。每批独立以该批的 $U$ 为原图即可生成，所以所有这类清单从零开始并行，最后按原次序执行普通更新，单调性保证覆盖。总轮数递推为 $H(d)\le H(D)+O(1)$，$D\le d^{3/4}$。

成本方面，按 (1) 将 $A$ 相加至多为 $N$。忽略绝对常数，分母 $\theta D^{299/100}J$ 至少为 $d$ 的下列次幂：
$$
      -\frac1{10000}+
       \frac{9999}{10000}\left(\frac34\frac{299}{100}
                           +\frac14\frac{2999}{1000}\right)
                       >\frac{299}{100}.
$$
因此对充分大 $d$，所有递归清单合计至多用归纳预算的一半，补种子也在另一半内。有界度直接全取，得到 (4)。

## 3　任意图中只生成一部分

**引理 3。** 任意 $n$ 顶点、最小度至少 $d\ge2$ 的简单双向割线图，可以用至多 $Cn/d^3$ 个种子，在 $CY(d)$ 轮内生成体积至少 $n d^{7/10}$ 的一批顶点。体积按输入图的度数和计算。

有界度时全取即可。其余采用 [1706 第 1 节](1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#main) 的各级尺度和切分。作三处改变。

1. 根用最小度下界 $d$ 作为尺度，实际边数 $e\ge nd/2$。式 (3) 的单块界中 $M=1+n/d^3\lesssim n/d^3$，副本总数界仍为 $C(j+1)nd/t$。非指数切分损失至多 $O(nd/t_0)$，指数损失至多 $e/8$。
2. 根和其他块一样检查小稠密集，可以直接成为终块。根初始图为原图。取不到且没达到终块门槛时，删掉已取的顶点并剥离低度点，**不再断开任何割**。余下普通块最小度至少 $a=t^{99/100}$，并在全部大小至多 $v t^{-1/4}$ 的集合上满足 1706 式 (6)，$v$ 为检查小图前的块大小。特别地在根上 $v=n$。损失只会少于该文中剥离、删集及断开的总预算，故终块和普通底块合计至少保留 $e/2$ 条边，同样可从根取可用链。这里根上最初的删集及剥离损失按 $O(nd^{99/100})$ 计，若根是终块，直接保留整根。
3. 每个块只需带回 $v t^{7/10}$ 的已知体积。终块取原记录的子图并行生成，已经达到 $v t^{3/4}$。普通底块可全取，因余下非空且无合格小集，其大小大于 $v t^{-1/4}$，故体积超过 $v t^{74/100}$。

对普通父块记现有顶点数为 $w$。从已知体积 $8w$ 就能用常数轮达到所需目标。若当前已知集体积为 $B\ge8w$，一轮后的集合内至少有 $(B-w)/2$ 条边，因为外部至多接 $w$ 条来自已知集的边。若新集合大小超过 $v t^{-1/4}$，即已知体积超过 $v t^{74/100}$。否则由小集稀疏性，新体积至少为
$$
                 a(B-w)/(2t^{19/20})\ge c t^{1/25} B .
$$
因 $w>v t^{-1/4}$，足够大的固定轮数即可。

因此在 1706 第 2 节取 $k=8w$，子层尺度为 $u$ 时以 $k/u^{7/10}$ 判断大子块，大小可按子块的现有顶点数计算。大子块返回足够体积。否则仍用该节的不交子图办法，总顶点数至多 $2k/u^{7/10}$。终块及小子块所需的全图生成改用引理 2，成本的两个幂分别为
$$
       3-\frac{24}{100}-\frac{19}{20}\frac{299}{100}<0,\qquad
       \frac{33}{10}-\frac7{10}-\frac{99}{100}\frac{299}{100}<0 .
$$
均吸收层号因子。一条链只调用一次并行的引理 2，或者只取一个普通底块为种子。每层增加常数轮，层数 $O(Y(d))$。证毕。$\square$

<a id="english"></a>

## Partial activation of overlapping minimum subgraphs

Use simple two-sided secant graphs as in [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english) and simultaneous activation by two known neighbors. Write $Y(d)=1+\log_2\log_2(4d)$.

### 1. A single choice

Let $U$ have $u$ vertices, maximum degree at most $2d$ and at least $au/8$ edges, where $d^{7/10}\le a\le d$ and $d$ is sufficiently large. Write $\theta=a/d$, take $a^{1/20}\le r\le a^{1/4}$ and put $D=\lfloor a/r\rfloor$.

**Lemma 1.** In any remaining induced graph, suppose a smallest nonempty induced subgraph of minimum degree at least $D$, if one exists, admits the following start. In a subgraph of size $v$ of this kind, at most $v/C_0$ seeds generate at least $v/F$ vertices internally within $h_*$ rounds. Here $1\le F\le d^2$ and $C_0>0$. Use either
$$
         (J,L)=(r^3,C Y(d))\qquad\text{or}\qquad
         (J,L)=(r^{3-\delta},C_\delta),\quad 0<\delta<1
$$
with fixed $\delta$. If $FJL=o(a)$ there is a choice of $S$ seeds activating $A>0$ vertices entirely in $U$ within $h_*+\lceil L\rceil$ rounds and satisfying
$$
                             S\le C A/(\theta C_0 J).
$$
Constants may depend on the fixed $\delta$.

**Proof.** Start with $U_1=U$. Choose a minimum subgraph $P_i$ as above in $U_i$, record a start producing $A_i\subseteq P_i$ and set $U_{i+1}=U_i\setminus A_i$. Stop when no such subgraph exists. With $v_i=|P_i|$ we have $\sum_i v_i\le Fu$, since the $A_i$ are disjoint even though the $P_i$ can overlap.

Run independent activations from each $A_i$ in the original $U$. Write $I_l(w)$ for the indices reaching $w$ by time $l$. Call an incoming edge $wv$ effective at $l$ if $I_l(w)\not\subseteq I_{l+1}(v)$. Choose one index in each difference. For fixed $v,l$ these indices are distinct, since an index reaching two neighbors would reach $v$ at the next round. Round $L$ upwards and let $k=\lceil FJ\rceil$.

If at least $\theta u/10000$ vertices each have a time $0\le l<L$ with at least $k$ effective incoming edges, independently sample each start with probability $4/k$. Each such vertex is reached with probability at least half in the $L$ rounds following the concurrent starts. Indeed it suffices to hit indices from two of those edges. The expected seed count is at most $4u/(C_0 J)$ and the expected activated count is at least $\theta u/20000$. Some choice thus has the stated ratio and $A>0$.

Otherwise delete these vertices and every edge effective at some time in either direction. At most $2au/10000+Lku$ edges are lost. The surviving graph $G$ has at least $au/10$ edges, and on these edges labels computed in $U$ advance at ordinary graph distance.

Process $G$ in the original order. Before each removal peel below $a/128$, call the current graph $G_i$, then take away the part $B_i$ of $A_i$ still present. A final peel leaves nothing since $D<a/128$. Peeling costs at most $au/128$ edges, hence $\sum |B_i|\ge\theta u/25$ by maximum degree. Some $i$ has $|B_i|\ge\theta v_i/(50F)$. Let $w_l$ be the size of the ordinary radius $l$ neighborhood of $B_i$ in $G_i\subseteq U_i$.

By equation (2) of [1704](1704_growing_short_neighborhoods_from_the_smallest_dense_subgraphs.md#english), any nonempty subgraph of $U_i$ with at least $b\ge C_1D$ edges per vertex has at least $c(b/D)^3v_i$ vertices. Only minimality in the original $U_i$ is used. The $w_{l+1}$ vertices span at least $a w_l/256$ edges. Taking $b=a w_l/(256w_{l+1})$ and allowing also the case $b<C_1D$ gives
$$
              w_{l+1}\ge c\min\{r w_l,(r^3 v_i)^{1/4}w_l^{3/4}\}.
$$
Below $v_i$ the growth factor is at least $c r^{3/4}$. Since $w_0/v_i\ge d^{-3}/50$ and $r\ge d^{7/200}$, a constant number of rounds suffice to reach $v_i$. Thereafter the positive part of $\log(r^3 v_i/w_l)$ drops to at most three quarters of its previous value plus a constant per step. Thus $w_L\ge c'Jv_i$ in either version. The single start from $P_i$ reaches all these vertices at cost $v_i/C_0$, proving the claim. $\square$

### 2. Allowing a small fixed power loss

**Lemma 2.** On $n$ vertices of minimum degree at least $d\ge2$, the whole graph can be generated simultaneously with
$$
                      S\le C n/d^{299/100},\qquad h\le C Y(d).
$$

As in [1701, Section 3](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#english), split to $N\le 2n$ copies with degrees between $d$ and $2d$, rounding the input degree down at the outset. Activation projects back. Put $a=d^{1-1/10000},\ r=a^{1/4},\ \delta=1/1000$. Plan batches on the current unknown set $U$. At $|U|\le N/d^3$ take all remaining vertices as seeds. If $U$ spans fewer than $a|U|/8$ edges, perform a single ordinary update. Every vertex still unknown had at least $d-1$ unknown neighbors, so the unknown count drops by a factor at most $d^{-1/10000}/2$. At most $30001$ such updates occur.

Otherwise apply the second version of Lemma 1 with $F=1$, recursively generating the entire $P_i$, so $C_0=D^{299/100}/C$. Here $JL=o(a)$. Remove all vertices activated in this batch from the unknown set. Each such batch runs independently within its own $U$. Run all of them from time zero, then execute the planned ordinary updates in order. Monotonicity gives the full schedule. Thus $H(d)\le H(D)+O(1)$ with $D\le d^{3/4}$.

The sum of the activated counts of the batches is at most $N$. Up to an absolute factor the denominator $\theta D^{299/100}J$ is at least $d$ to the power
$$
 -1/10000+(9999/10000)\big((3/4)(299/100)+(1/4)(2999/1000)\big)>299/100.
$$
This absorbs all constant losses for large $d$, leaving half the induction budget for the final seeds. For bounded $d$ use all vertices.

### 3. A partial start in an arbitrary graph

**Lemma 3.** For minimum degree at least $d\ge2$ on $n$ vertices, $Cn/d^3$ seeds can generate a set of volume at least $nd^{7/10}$ in $C Y(d)$ rounds. Volume is the sum of degrees in the input.

For bounded $d$ take all vertices. Otherwise use the hierarchy of [1706, Section 1](1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#english) with the following changes.

1. The root scale is the lower bound $d$. With $e\ge nd/2$ actual edges, the individual size bound uses $M=1+n/d^3\lesssim n/d^3$, and the copy count is at most $C(j+1)nd/t$. The nonexponential partition cost is $O(nd/t_0)$ and the exponential cost at most $e/8$.
2. Test for small dense subgraphs also at the root, which starts with all original edges and may itself be terminal. On failure to reach the terminal threshold remove the selected sets and peel below $a=t^{99/100}$, without splitting any cuts. The ordinary remainder satisfies the small-set estimate $e(W)\le t^{19/20}|W|$ up to size $v t^{-1/4}$, where $v$ was the size before testing, equal to $n$ at the root. The total budget still leaves at least $e/2$ edges in terminal and ordinary bottom blocks and gives a usable chain. The root removal and peeling cost is $O(nd^{99/100})$ if needed.
3. Each block need only return volume $v t^{7/10}$. A terminal block returns at least $v t^{3/4}$ by generating its saved graphs in parallel. An ordinary bottom block can be taken entirely. Its nonempty remainder has more than $v t^{-1/4}$ vertices by the small-set test, hence volume above $v t^{74/100}$.

In an ordinary parent of current size $w$, known volume $8w$ suffices within a constant number of rounds. Indeed for known volume $B\ge8w$, the next set spans at least $(B-w)/2$ edges since at most $w$ edges lead out of that set from the currently known vertices. If its size exceeds $v t^{-1/4}$, its volume exceeds $v t^{74/100}$. Otherwise its volume is at least
$$
                  a(B-w)/(2t^{19/20})\ge c t^{1/25} B .
$$
Since $w>v t^{-1/4}$, only constantly many rounds are needed.

Use $k=8w$ and deem a usable child of scale $u$ large if its current size reaches $k/u^{7/10}$. Such a child returns enough volume. Otherwise the disjoint subgraph argument of 1706, Section 2, costs at most $2k/u^{7/10}$ vertices in total. Use Lemma 2 for the full generations called at a terminal block or among small children. The exponents of the child scale in the respective costs are
$$
       3-24/100-(19/20)(299/100)<0,\qquad
       33/10-7/10-(99/100)(299/100)<0 .
$$
They absorb the level index. A chain uses only one parallel call to Lemma 2, or just the vertices of an ordinary bottom block. Each of $O(Y(d))$ levels adds constantly many rounds. $\square$
