# 1329　从多对数个种子线性读取，展开后的长度也为多对数

2026-12-24 UTC · 手册第 2 问 · [局部整行抽样](1326_sublinear_many_anchor_rows_generate_almost_all_points_by_linear_interpolation.md#main) · [扩张](1325_stable_critical_subgraphs_expansion_and_arithmetic_edge_rescaling.md#walk) · [块的归属](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#main) · [抽块](965_backward_missing_sets_and_independent_forward_batches.md#forward) · [English proof](#english)

<a id="main"></a>

## 1　同时控制种子数与算式长度

记
$$
           T=\left\lceil(\log(2m))^{2048}\right\rceil,
                 \qquad T^8\le a\le m,\qquad m\to\infty.            \tag{1}
$$
点、行两侧上界 $N=a^2m,J=am^2,I=a^2m^2$。假设有一份真实点线实现，满足 1325 第 1 节所列的临界表条件，且那里两侧规模、度、边数上下界中的次幂因子都可取为 $T^{o(1)}$。可先用真实实现做选择，读取规则只用实际指定关联。允许把任意 $o(1)$ 比例关联先行删去并按 1325 引理 1 修剪。

**定理。** 每次在一条行上由两个已知位置插值到第三个位置。用至多 $T^{4.7}$ 个标号作种子，可读取除 $o(1)$ 比例外的点。任何一个结果完全展开后，二输入操作次数至多
$$
                          T^{o(1)}(\log(2m))^2 .                   \tag{2}
$$
选择方案只需要图及一份切分依据。任意两位置均允许作输入。这里尚未限制一对实际插值系数的高度。与 948 不同，结论要求列出的临界图条件，并允许有少量漏点。

<a id="cut"></a>

## 2　先取得许多可以独立读取的块

按 1305 第一次切分，参数 $a/T$，冲突常数 $10\log(2T)$。得到至多 $C(a/T)^2$ 个点不重叠的块，每块至多 $2T^2m$ 个点和 $10\log(2T)\,Tm^2$ 条行。损失为 $O(I/T+T^{-5}|E|)=o(|E|)$。此处用原两侧上界。无需第二次切分。

保留现存边数至少达到块平均数一半的块。每块有至少 $T^{-o(1)} T^2m^2$ 条边，按绝对点线关联界至多 $T^{o(1)}T^2m^2$ 条。按上述两个整数上界取整填充，该块的较小度标度为 $a'=T^{1+o(1)}$，较大度标度 $m'=m T^{o(1)}$，点侧较小，相对密度至少 $T^{-o(1)}$。在每个保留块按 1325 第 1 节选子表，然后用 1326。因为 $\log(2m')\le(a')^{1/1000}$，所需种子数至多 $T^{19/32+o(1)}$，每个点的读取操作数至多 $T^{o(1)}\log(2m)$。

去掉块内不可读点的关联和可读点少于两个的行段。前者至多占块子表边数的 $T^{-1/20+o(1)}$，后者至多为每条行段一个位置，也可忽略。所有块合计仍留至少 $I T^{-o(1)}$ 条关联。各块估计一致，否则逐项取失败的一列块即可。每条余行段长度至多 $T^{1+o(1)}$。调用一块时，就能用其读出的两点向行段外插值，从而读出对应母行的**全部指定点**。

<a id="sample"></a>

## 3　第一批可读母行

保留段长度的总和在至少 $J T^{-o(1)}$ 条母行上分别达到 $a T^{-o(1)}$。确实总和为 $I T^{-o(1)}$，每条母行最多 $a T^{o(1)}$ 项，取总和除以 $2J$ 作门槛。每条这样的行在至少 $a/T^{1+o(1)}$ 个块中可读。因此均匀有放回抽 $\lceil T^4\rceil$ 个块，每条上述行被读出的概率至少
$$
                   c\min(1,T^{5-o(1)}/a).
$$
这里块数为 $O(a^2/T^2)$，直接用 $1-(1-p)^s\ge\min(1,sp)/2$。由期望可选一批使至少 $J T^4/a$ 条行可读。种子总数至多 $T^{4+19/32+o(1)}<T^{4.7}$。之后使用完整的临界表，包含刚才分块中暂未使用的关联。

<a id="expand"></a>

## 4　由大于每个接收者常数个输入开始增长

轮流更新点和行。从已可读的行向点只需一条邻行，从已可读的点向行要两个邻点。原有结果始终保留。设当前一侧有 $\alpha$ 比例可读，$\alpha\ge T^3/a$。它们发出的边至少有 $I\alpha T^{-o(1)}$ 条。到达另一侧但未能读取的边至多 $N+J\le2I/a$，为可忽略的小量。若下一侧可读比例为 $\beta$，用关联界得
$$
           \alpha T^{-o(1)}
              \le C\big((\alpha\beta)^{2/3}+(\alpha+\beta)/a\big).
$$
线性项可用 $2/a$ 整体吸收。因此 $\beta\ge T^{-o(1)}\sqrt{\alpha}$，仍超过 $T^3/a$。这一步允许 $T^{o(1)}$ 的规模因子，反复开方的因子损失按几何级数求和。至多 $\lceil\log_2\log(2m)\rceil+2$ 次单侧更新后可读比例至少为 $T^{-o(1)}$，可读顶点的度数和也占总体积的 $T^{-o(1)}$ 以上。

现在每步允许两侧同时更新，设已读体积占比为 $z$。由 1325 引理 2 的扩张，两个方向合计至少有 $2\phi|E|\min(z,1-z)$ 条跨边。未能更新的接收者总共至多接 $N+J$ 条这样的边。只要 $1-z\ge1/\log(2T)$，下一步的体积增量占比至少为 $\phi\min(z,1-z)/2$。故再用 $o(\log T)$ 步，未读总体积占比小于 $1/\log(2T)$，最小度保证未读点比例为 $o(1)$。

<a id="cost"></a>

## 5　按插值而非按整行收费

将可读行记为一对已知点。更新行只记这两个输入，不做算术。由一条可读行更新一个点时，才在两份读取式上加一个插值节点。每次单侧或同时更新至多使最大展开叶数乘二。第 4 节两段至多分别乘 $O(\log(2m))$ 和 $T^{o(1)}$。乘以第 2 节块内的展开操作数加一即得 (2)。单个母行可以用于很多目标点，每个目标的树均按最坏情况重复计数。$\square$

<a id="english"></a>

## English proof

Let $T=\lceil(\log(2m))^{2048}\rceil$ and $T^8\le a\le m$. Assume the conditions of Section 1 of 1325 with size and degree losses $T^{o(1)}$, and a real point-line realization. With arbitrary pairs usable for two-input row interpolation, at most $T^{4.7}$ seeds read all but a vanishing fraction of the points. Each expression uses at most $T^{o(1)}(\log(2m))^2$ operations even after unfolding. A vanishing edge fraction may be removed first, followed by stable pruning.

Cut at $a/T$ as in the first step of 1305 with conflict parameter $10\log(2T)$. At cost $o(|E|)$ we obtain $O((a/T)^2)$ blocks with unique point assignment, each with at most $2T^2m$ points and $10\log(2T)Tm^2$ rows. Keep blocks above half the average surviving count. They each have $T^2m^2 T^{o(1)}$ flags by the incidence bound. After padding, the two scales are $a'=T^{1+o(1)}$ and $m'=m T^{o(1)}$. Select by 1325 and apply 1326, valid since $\log(2m')\le(a')^{1/1000}$. Each block uses at most $T^{19/32+o(1)}$ seeds and $T^{o(1)}\log(2m)$ operations per output. Drop incidences of missed points and pieces with fewer than two readable entries. At least $I T^{-o(1)}$ incidences remain in total and the piece lengths are at most $T^{1+o(1)}$.

At least $J T^{-o(1)}$ original rows have at least $a T^{-o(1)}$ surviving entries, hence are readable in at least $a/T^{1+o(1)}$ blocks each. Sample $\lceil T^4\rceil$ blocks independently. Each such row is obtained with probability at least $c\min(1,T^{5-o(1)}/a)$. Some choice reads at least $J T^4/a$ rows with fewer than $T^{4.7}$ seeds.

Restore the full graph. Starting from a readable fraction $\alpha\ge T^3/a$ on one side gives a readable fraction $\beta\ge T^{-o(1)}\sqrt\alpha$ on the other by the incidence bound. Indeed the unreadable receivers account for at most $N+J$ edges, and the linear terms are negligible. The new fraction stays above the threshold. The losses in successive square roots sum geometrically in logarithms. Within $\lceil\log_2\log(2m)\rceil+2$ half steps the readable volume fraction is at least $T^{-o(1)}$. By conductance from 1325, simultaneous updates gain at least $\phi\min(z,1-z)/2$ in volume fraction from a current fraction $z$ until the unread fraction is below $1/\log(2T)$, again subtracting at most $N+J$ edges. This takes $o(\log T)$ more steps. Minimum degrees give the point claim. Store a row by two readable points and charge one interpolation only when using it to obtain a new point. Each step at most doubles the maximum unfolded leaf count, yielding (2). $\square$
