# 1316　实点线极值构型的正比例子表可在同一个固定数域中实现

2026-12-24 UTC · 手册第 2 问 · [实射影刚性](982_eight_dimensional_rigidity_in_real_extremal_point_line_arrangements.md#main) · [双向分块](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#main) · [逐行交比的整体相容](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#field) · [English proof](#english)

<a id="main"></a>

## 1　一个与两侧规模无关的数域

给定 $N$ 个互异实平面点和 $J$ 条互异实直线，指定其部分真实关联。记 $I=(NJ)^{2/3}$，$d=\min(I/N,I/J)$。标号全部保留身份。

**定理。** 每个固定的 $\Delta>0$ 都有实数域 $K_\Delta$，$[K_\Delta:\mathbb Q]<\infty$，以及正数 $c,d_0$。若 $d\ge d_0$ 且指定关联至少为 $\Delta I$，就能选出至少 $cN$ 个点和 $cJ$ 条线，其间保有至少 $c I$ 个指定关联，并有**一个共同的实射影变换**，使所选点的齐次坐标、线的方程系数全部可取在 $K_\Delta$ 中。

$K_\Delta$ 只依赖 $\Delta$。无需预先限制输入的代数次数、高度、两侧数目比或点线表的全部实现数。这里说的是输入中实际点线的共同换图。定理没有声称域可取有理数域，也未给坐标系数高度上界。

问题背景见 [Katz–Silier](https://arxiv.org/abs/2303.17186) 与 [Currier–Solymosi–Yu](https://arxiv.org/abs/2409.06115)。从小刚性构型寻找公共数域的思路也见 [Sarkar 第 10 节](https://arxiv.org/pdf/2612.21250#page=24) 对共线三元组的研究。下面用两次方向相反的交比相容性证明，允许每条直线含很多指定点。

<a id="cut"></a>

## 2　保留两种归属次序

必要时先作点线对偶，把点侧取为较大侧。写
$$
        N=m^2 a,\qquad J=ma^2,\qquad I=m^2a^2,\qquad m\ge a=d .
$$
注意这里较大侧是点，应用 1315 时则以较小侧为点。取一个只依赖 $\Delta$ 的大整数 $T$，最后要求 $a\ge T$。

用 1305 的两次切分，参数为 $m/T$ 和 $a/T$。高冲突常数先按 $\Delta$ 取足够大，再令 $T$ 足够大，保留至少 $\Delta I/2$ 条关联。为避免依赖特别大的输入密度，可以先只用 $\lceil\Delta I\rceil$ 条。记录两层归属，下列 $O_\Delta$ 中的常数与 $T$ 无关。

* 第一次得到 $O((m/T)^2)$ 个原平面块。每个点只属于一个原块，块中点数至多 $O_\Delta(T^2 a)$，行数至多 $O_\Delta(Ta^2)$。一行可以经过很多原块。
* 第二次在每个原块中得到若干小表。每条行在**同一个原块**中只属于一张小表，其余项已删去。小表总数 $O(I/T^4)$，每张两侧各至多 $C_\Delta T^3$ 个顶点。

阈值 $\lambda T^4$ 中，$\lambda>0$ 选得足够小且只依赖 $\Delta$。丢弃不足阈值的小表，总损失至多 $\Delta I/4$。余下每表两侧均有 $\Omega_\Delta(T^3)$ 个顶点，由 1303 即得。

<a id="local"></a>

## 3　每张小表取一份刚性子表

对每张余表用 982 定理 1。其密度有只依赖 $\Delta$ 的正下界，最小平均度标度至少为 $\Omega_\Delta(T)$，故 $T$ 充分大时可选一张实际刚性子表，保留至少固定正比例的关联。这里每张余表只取一次，**不将同一行再分派到多份模板**。合计保留至少 $c_1 I$ 条关联，$c_1>0$ 只依赖 $\Delta$。

说明如何同时选域。每张所选表有一般位置四点，因为度数够大，可用 982 第 2 节的最小度选择。固定标架和各顶点归一分量。微分核恰为射影方向，故固定标架后有一组满秩的正方关联方程，系数为整数。按 1306，这些正则解的坐标为实代数数，且每组方程只有有限多个正则解。顶点数至多 $2C_\Delta T^3$，抽象图、标架、归一分量和方程选择均只有有限种。把这些有限列表中的全部实代数坐标加入 $\mathbb Q$，得到同一有限扩张 $K$。特别地，每个刚性子表在自己的图中可用 $K$ 坐标，原图中同行的全部指定交比也都在 $K$。

<a id="first"></a>

## 4　第一次合并得到原块中的共同标架

现在只看所选各份刚性子表的关联。丢弃所留不足 $c_2 T^2a^2$ 条关联的原块，按原块总数取 $c_2>0$ 足够小，至多丢掉 $c_1 I/2$。每个剩余原块可按
$$
                     N_0=B T^2 a,\qquad J_0=B T a^2
$$
两侧计数，用固定整数 $B=B(\Delta)$ 给两种上界，必要时加闲置标号或将上界取整。两侧标度与 $T,a$ 分别相差常数倍，较小度标度至少为 $\Omega_\Delta(T)$，关联尺度为 $\Theta_\Delta(T^2a^2)$。精确地可取两整数上界 $\lceil B T^2a\rceil,\lceil B Ta^2\rceil$，保持第一侧不大于第二侧。

由于第二次切分的整行归属，原块中一行的全部**现存**关联均来自一份刚性子表。故本行任意四个现存点交比在 $K$，不同的行可以用不同的局部标架。用 1315 定理 1 及推论 2，得到此原块的一张子表，在同一份标架内使用 $K$ 坐标，并保留至少 $c_3 T^2a^2$ 条关联，$c_3>0$ 只依赖 $\Delta$。因各原块原有的关联数本来至多 $O_\Delta(T^2a^2)$，总保留量至少 $c_4 I$。这里所有常数都在取 $T$ 的最终值以前确定。1315 的密度门槛与数域无关。

<a id="second"></a>

## 5　第二次合并覆盖正比例的原构型

同一原点只在一个原块。故在刚合并的关联并集中，经过任一原点的四条保留线，线束交比均在 $K$。虽然一条线可能跨块，这个结论只在一个点上计算，完全不受影响。

现在交换点和线。转置表有 $a^2m$ 个点、$am^2$ 条行，最小度标度为 $a$，密度至少为 $c_4$。每行交比正是原线束交比。第二次用 1315，得到正比例两侧与正比例关联，在单一标架中坐标全在 $K$。换回原图，使用逆转置表示点线对偶下的变换。任何最初的对偶也照此换回。取 $K_\Delta=K$ 即得定理。增加所选顶点之间删去的原关联不改变坐标。$\square$

小表不要求有四点重叠。两次合并分别依赖同一原块中的整行归属、整张表中的整点归属。仅有 1309 的关联分拆而缺少这两条归属，无法直接得到此结论。

<a id="english"></a>

## English proof

For each fixed $\Delta>0$ there are a finite extension $K_\Delta\subset\mathbb R$ of the rationals and positive constants $c,d_0$ with the following property. Among $N$ distinct real points and $J$ distinct real lines with at least $\Delta I$ prescribed incidences, where $I=(NJ)^{2/3}$ and $\min(I/N,I/J)\ge d_0$, there are at least $cN$ points and $cJ$ lines supporting at least $cI$ prescribed incidences whose actual coordinates can be put over $K_\Delta$ by one common real projectivity. The field is independent of the side sizes. No height bound is asserted.

By duality take $N=m^2a,\ J=ma^2$ with $m\ge a$. Use 1305 with both local degree parameters $T$ and cutting rates $m/T,a/T$. Here $T$ is a sufficiently large integer depending only on $\Delta$, and $a\ge T$. Fix the high-conflict constant first, then increase $T$, retaining at least $\Delta I/2$ incidences. One may start with just $\lceil\Delta I\rceil$ of them. The first cut gives $O((m/T)^2)$ blocks with disjoint point sets of size $O_\Delta(T^2a)$ and at most $O_\Delta(Ta^2)$ rows each. The second cut assigns each surviving row within each block to one small table. There are $O(I/T^4)$ small tables globally, each with at most $C_\Delta T^3$ vertices per side. Discard those with fewer than $\lambda T^4$ incidences for sufficiently small $\lambda=\lambda(\Delta)>0$, losing at most $\Delta I/4$. By 1303 each remaining table has $\Omega_\Delta(T^3)$ vertices per side.

Take just one rigid subtable from each such table by Theorem 1 of 982, keeping at least $c_1 I$ incidences in total. The density lower bound is fixed and the minimum average degree scale is $\Omega_\Delta(T)$. Fix four points in general position and normalized homogeneous components. Rigidity gives a regular square system of integer incidence equations in the remaining coordinates. By 1306 it has finitely many regular solutions, all algebraic. With at most $2C_\Delta T^3$ vertices there are only finitely many choices of graphs, frames, charts and square systems. The field generated by all the real coordinates so obtained is a single finite extension $K$. In particular all row cross-ratios inside a selected table are in $K$.

Keep first-level blocks with at least $c_2 T^2a^2$ selected incidences, losing at most $c_1 I/2$ by taking $c_2$ sufficiently small in terms of $\Delta$. Pad to $\lceil BT^2a\rceil,\lceil BTa^2\rceil$ vertices by isolated labels, with a sufficiently large fixed $B=B(\Delta)$. The density is bounded below in terms of $\Delta$ and the smaller degree scale is at least a constant times $T$. The first side is no larger than the second. In a block the entire retained part of each row belongs to one selected small table, so all its cross-ratios lie in $K$. Theorem 1 and Corollary 2 of 1315 give a subtable in one common frame over $K$ for this block with at least $c_3 T^2a^2$ incidences. As the original count per block was $O_\Delta(T^2a^2)$ by 1303, the total is at least $c_4 I$. All density constants are independent of $T$, and the threshold in 1315 is independent of $K$.

Finally each original point belongs to only one first-level block. Hence all ordered pencil cross-ratios at any point among the surviving incidences are in $K$, even for lines used in several blocks. Transpose. With $a^2m$ points, $am^2$ rows, and density at least $c_4$, the second application of 1315 puts a constant fraction of both sides and incidences in one common frame over $K$. Return by duality using inverse transposes. Restore any other prescribed incidences between selected vertices. This proves the theorem. $\square$
