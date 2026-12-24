# 1307　只依赖关联表的临界子图与统一生成清单

2026-12-24 UTC · 手册第 2 问 · [关联数](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) · [两向表](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#main) · [同步修剪](961_pruning_all_levels_of_the_dual_partition_at_once.md#dual) · [反向追踪](965_backward_missing_sets_and_independent_forward_batches.md#back) · [English proof](#english)

<a id="main"></a>

## 1　取图在先，代入坐标在后

设 $T\to\infty$，两侧大小至多 $T^{3+o(1)}$，有至少 $T^{4-o(1)}$ 条指定关联。假设存在 1305 的两向割线区间表示。可以使用这份初始表示选取生成清单。下文不假定其他实现使用相同横序、斜率序或符号。

**定理。** 可仅按关联关系选一张子图 $G$，两端各有 $T^{3+o(1)}$ 个顶点、度数一致为 $T^{1+o(1)}$。按子图自身的两侧大小和总关联数计算比例，若两侧顶点占比为 $u,v$，其间关联占比为 $f$，则
$$
           f\le(uv)^{11/20},\qquad f\le(uv)^{2/3}+o(1) .           \tag{1}
$$
余项对所有矩形一致。对任意固定 $\epsilon>0$，充分大时存在一份从至多 $T^\epsilon$ 个点出发、只用图中关联、深度只依赖 $\epsilon$ 的连线求交清单，生成 $G$ 中所有点和行。每次用两个不同邻居。清单固定后可在每个两侧各自单射的真实射影实现上执行，无需重新选择。

<a id="choose"></a>

## 2　没有余项的第一条界

由 1303，原两侧均有 $T^{3+o(1)}$ 个顶点，总关联数为 $T^{4+o(1)}$。按该篇的高次数估计去掉度数大于 $HT$ 的两侧顶点，其中 $H=T^{o(1)}\to\infty$ 取到使损失为原关联数的小量。仍按母表两侧及 $T^4$ 作分母，记子矩形的顶点比例为 $x,y$，关联数除以 $T^4$ 为 $e$。则
$$
             e\le T^{o(1)}\min\{(xy)^{3/5},
                          (xy)^{2/3}+(x+y)/T\}.                     \tag{2}
$$
第二项直接来自 1303。若 $0<x\le y$，最大度另给 $T^{o(1)}x$。因 $x\ge T^{-3-o(1)}$，
$\min(x,y/T)\le x^{2/5}(y/T)^{3/5}\le T^{o(1)}(xy)^{3/5}$。对称即得第一项。

在 $xy\ge T^{-1/8}$ 上最大化 $e/(xy)^p$，其中 $p=2/3-\sigma$，$\sigma\downarrow0$ 充分慢。该范围内 (2) 的线性项可吸收。最大值至少 $T^{-o(1)}$，故可使最优处 $xy,e\ge T^{-o(1)}$，只须令所有倍数损失的对数为 $o(\sigma\log T)$。此矩形给出 $G$。删单个顶点仍在允许范围，由 $1-(1-h)^p\ge ph$ 得两侧最小度至少为各自平均度的 $p$ 倍。子矩形若 $xyuv\ge T^{-1/8}$，最优性给 $f\le(uv)^p$。若低于截断，则 $uv\le T^{-1/8+o(1)}$，(2) 给 $f\le T^{o(1)}(uv)^{3/5}\le(uv)^{11/20}$，同时 $f=o(1)$。这证明 (1)。

<a id="program"></a>

## 3　不要求母表有额外的方向间隔

以下解释如何使用 961、965，特别是如何替代 961 的原平面画图。先固定大整数 $k$，$\delta=1/(10^4 k^2)$。在 $G$ 的转置表用 1302 推论 3，取 $r=T^{1-\delta}$，$K=10\log(2T)$。损失至多 $T^{4-\delta+o(1)}$。得到至多 $T^{2-2\delta+o(1)}$ 块，每块至多 $T^{1+2\delta+o(1)}$ 个点及 $T^{2+\delta+o(1)}$ 条行。每个点只在一块内。母行和块的非空交数至多 $T^{4-\delta+o(1)}$。这些交的长度平方和至多 $T^{4+2\delta+o(1)}$，因为每块中任意点对最多使用一次。去掉长度小于 $T^{\delta/2}$ 或大于 $T^{3\delta}$ 的交，总损失至多 $T^{4-\delta/2+o(1)}$。

这正是 961 第 3 节的入口。其余部分只需原表的割线区间、点对不重、足够多不同邻居。最后一个条件在这里只要求两个不同邻居，所以可任选，清单无需按实坐标强制额外的间距。明确地，以 $T^{1/k}$ 作各级切分参数，第 $j$ 层标度 $n_j=T^{1-j/k}$。按 961 式 (3) 至多有 $T^{4-2\delta+o(1)}/n_j^2$ 张表，每张至多 $n_j T^{2\delta+o(1)}$ 点。每次用 454 将存活行段整体交给一张子表。同步删局部度小于 $n_j T^{-\delta}$ 的点和短于 $T^{\delta/3}$ 的行段，损失仍在上述范围内。按 960 引理 1 一层层选子表和另一个端点，每个原块合计至多用 $T^{1/k+16k\delta}$ 个点生成所留行段。所有估计均允许 $T^{o(1)}$ 的原规模浮动。

除 $T^{3-\delta/2+o(1)}$ 条行外，每行留下至少一半的项，在至少 $T^{1-3\delta+o(1)}$ 块可读。按 965 引理 1，回到 $G$ 使用包括暂时删去的关联在内的全部边，至多调用 $T^{4\delta+o(1)}$ 块即可。为精确套用该引理，可先将较小侧作点侧，令该篇的 $a,m$ 分别为两侧所给的平均度标度，均为 $T^{1+o(1)}$，取 $\kappa=1/2$。若交换过两侧，改用原点生成每条原线种子，费用至多加倍。总指数 $1/k+(16k+4)\delta+o(1)$ 随 $k$ 增大可任意小。全体生成只需有界深度。任一单射实现都将清单中两个邻居变成不同的射影对象，故每步唯一。$\square$

<a id="english"></a>

## English proof

Let each side of a bipartite table have at most $T^{3+o(1)}$ vertices and let there be at least $T^{4-o(1)}$ prescribed incidences. Suppose the table admits the two representations of 1305. One can choose a subgraph $G$ by the graph alone, with $T^{3+o(1)}$ vertices on each side, degrees uniformly $T^{1+o(1)}$, and the two relative bounds (1). For every fixed $\epsilon>0$ there is a program from at most $T^\epsilon$ points, using joins and meets of distinct neighbors in $G$ to generate all vertices in bounded depth depending only on $\epsilon$. The initial representations can be used to find the program. Once fixed, it works in every sidewise injective real projective realization.

Indeed 1303 forces both side sizes to be $T^{3+o(1)}$. Trim degrees above $HT$ for a subpower factor $H\to\infty$ dominating the size losses, losing a vanishing fraction by the rich-vertex bound. With ambient vertex fractions $x,y$ and edge count divided by $T^4$ denoted $e$, we have (2). For $x\le y$ positive combine the maximum degree with $\min(x,y/T)\le x^{2/5}(y/T)^{3/5}$ and $x\ge T^{-3-o(1)}$. Maximize $e/(xy)^p$ for $xy\ge T^{-1/8}$, with $p=2/3-\sigma$ and $\sigma\downarrow0$ so slowly that all logarithmic losses are $o(\sigma\log T)$. The linear term is absorbed here and the optimum has $xy,e\ge T^{-o(1)}$. Deleting a single vertex is admissible, so minimum degrees are at least $p$ times the averages. For relative fractions $u,v$ above the ambient cutoff, $f\le(uv)^p$. Below it $uv\le T^{-1/8+o(1)}$ and (2) gives $f\le T^{o(1)}(uv)^{3/5}\le(uv)^{11/20}$ and $f=o(1)$. This proves (1).

Use the smaller side as points. Fix large $k$, put $\delta=1/(10^4 k^2)$ and apply 1302 to the transpose with $r=T^{1-\delta}$ and $K=10\log(2T)$. This loses at most $T^{4-\delta+o(1)}$ incidences. The at most $T^{2-2\delta+o(1)}$ blocks have disjoint label sets, at most $T^{1+2\delta+o(1)}$ labels and $T^{2+\delta+o(1)}$ rows each. Row pieces have total count at most $T^{4-\delta+o(1)}$ and squared length sum at most $T^{4+2\delta+o(1)}$ by pair uniqueness. Drop lengths outside $[T^{\delta/2},T^{3\delta}]$ at cost at most $T^{4-\delta/2+o(1)}$.

These are the hypotheses used from Section 3 of 961 onwards. The remaining cuts use only the forward secant condition, and any two distinct neighbors are usable. At scale $n_j=T^{1-j/k}$ there are at most $T^{4-2\delta+o(1)}/n_j^2$ tables with at most $n_jT^{2\delta+o(1)}$ labels each. Use 454 to keep each surviving piece together. The simultaneous pruning in 961 at degree $n_jT^{-\delta}$ and length $T^{\delta/3}$ retains the stated loss bound. The recursive choices in 960 give at most $T^{1/k+16k\delta}$ seeds per original block. All but $T^{3-\delta/2+o(1)}$ rows keep at least half their incidences, so are readable in at least $T^{1-3\delta+o(1)}$ blocks. Return to the full graph $G$ for Lemma 1 of 965, with its scales $a,m=T^{1+o(1)}$ and $\kappa=1/2$. At most $T^{4\delta+o(1)}$ block calls suffice. If the sides were swapped, generate each original line seed by two original points, at most doubling the cost. The exponent $1/k+(16k+4)\delta+o(1)$ can be arbitrarily small. All operations are forced by the prescribed incidences and distinctness. $\square$
