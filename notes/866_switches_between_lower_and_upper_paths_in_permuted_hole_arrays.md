# 866　排列孔阵中的上路、下路与换路次数

2026-12-19 · [English proof](#english) · [孔排](858_a_uniform_bound_on_dilated_staggered_holes.md#main) · [单侧选线](860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#main) · [路径](865_a_cutting_criterion_for_one_sided_stops_and_straight_paths.md#paths)

<a id="main"></a>

## 1　从横向相邻的两孔各取一端

仍用 858 的阵列。$q\ge2$，$d\ge1$，宽 $(2q+1)d$，高 $H=3qd$。从左到右编号。偶数条 $2i$ 是贯通组 $C_i$，奇数条 $2i+1$ 的孔占 $[a_i,b_i)$，其中
$$
             a_i=(q+\sigma_i)d,\qquad b_i=a_i+d .
$$
$\sigma$ 为 $0,\ldots,q-1$ 的排列，是 858 的 $p$ 的逆。奇数条孔下和孔上的长组分别记成 $L_i,U_i$。这里只用原行和列的次序。

在每个 $C_i$，$1\le i<q$，记相邻两孔中位置较低者为 $\ell$，较高者为 $u$。选两道高度 $b_\ell,a_u$，相等时只选一次。其间的宽度为 $d$、高度为
$$
                      g_i=(|\sigma_i-\sigma_{i-1}|-1)d
$$
的中段，仅当 $g_i\ge2$ 时留在长段图中，记为 $D_i$。两外条 $C_0,C_q$ 不切。

**引理 1。** 这些选线满足 860，半径一律可取 $d$。对 $0<\eta\le1$，费用至多 $2(q-1)(1+2d)^\eta=O(P)$，其中 $P=(14q+2)d$。

**证明。** 在低孔的上方取 $b_\ell$，蓝接触在低孔侧停下。另一侧的原列全在 $[0,H)$ 内，沿整个交区间配对，故满足外侧条件。从 $v>b_\ell$ 向下读时用 $U_\ell$ 的下端。从 $v<b_\ell$ 向上读时，若 $v\ge a_\ell$，秩至多 $d$，其余用 $L_\ell$ 的上端 $a_\ell$，再走 $d$ 行。$a_u$ 将上下交换即可。若两高度相等任取一侧。费用由宽度及选线数直接得到。$\square$

<a id="paths"></a>

## 2　只把实际付费的换路记入序列

依 $i$ 递增列出 $g_i\ge2$ 的位置，记录 $\operatorname{sgn}(\sigma_i-\sigma_{i-1})$。同号连续段数记为 $s$，空序列取零。对长段图所有简单路径中，每个内点都从相反红侧进出的那些，设
$$
        \Lambda=\inf_{\mathcal D}\max_{\pi}
                         \mathbb E_{F\sim\mathcal D}|E(\pi)\cap F|,
$$
其中 $\mathcal D$ 可为反馈边集的任意分布。

**定理 2。** 有
$$
                        (s+1)/3\le\Lambda\le s+1.               \tag{1}
$$
右侧可以由一个确定的反馈集保证。

**证明。** $C_i$ 的下段恰接两邻的下组，上段恰接两邻的上组。它们的高度都至少为二。若 $D_i$ 留下，它接低孔的上组及高孔的下组。去掉所有 $D_i$ 后，得到由 $C_0$ 到 $C_q$ 的上路和下路，内部不交，两端相接。选每个 $D_i$ 左侧的接触，再选一条从 $C_0$ 出发的接触。删后只有一棵树。

路径可定向为向右，因为每个内点都从相反两侧进出。只有在 $D_i$ 处能在两路之间换路，正号从上到下，负号从下到上。计入左侧开口时已确定入路。若后面还有一次付费，当前中段必须走完，下一次必从另一路进入。起步若在中段内部，向右的出口免费。最后一只中段只走左侧也不能破坏交替。因此所付中段的符号严格交替，个数至多 $s$。加上 $C_0$ 的一条即得上界。

每个同号段选一只 $D_i$。两条原路与所选中段及其两侧接触组成的子图有 $s+1$ 个独立环。沿两条原路各走一次，再从适当一路出发按序通过全部所选中段，前后均走至外条。第三次可行正因为所选符号交替。三条路径均满足内点条件，且合起来覆盖子图全部边。每个反馈集在子图中至少删 $s+1$ 条，三条路径的支付总和因而至少为 $s+1$。固定这些路径再对反馈集取期望便得下界。$\square$

下界关于按图给**所有**路径计费的判据。没有要求实际的空间交线能同时走出三条路径。

<a id="english"></a>

## English proof

In the array of 858 let $\sigma=p^{-1}$ give the height index at odd strip $2i+1$. The hole is $[a_i,b_i)$ with $a_i=(q+\sigma_i)d$, $b_i=a_i+d$. The height is $3qd$. Write $L_i,U_i$ for the groups below and above this hole, and $C_i$ for full strip $2i$. All widths are $d$.

For $1\le i<q$ let $\ell,u$ index the lower and higher holes next to $C_i$. Cut across $C_i$ at $b_\ell,a_u$, only once in case of equality. The first blue contact stops on the lower-hole side. The opposite original columns are contained in the full strip's height and matched throughout. To read $b_\ell$ from above, use the bottom of $U_\ell$. From below either the direct distance is at most $d$ or the first row is in $L_\ell$, which ends $d$ rows short of the target. Reverse vertically for $a_u$. This proves both conditions of 860 with radius $d$. The cost is at most $2(q-1)(1+2d)^\eta=O(P)$ for $0<\eta\le1$ and $P=(14q+2)d$.

The bottom and top pieces of each such strip respectively join the two lower and the two upper groups. Both are long. The middle piece $D_i$ survives just when $g_i=(|\sigma_i-\sigma_{i-1}|-1)d\ge2$. It joins the upper group of the lower hole to the lower group of the higher hole. Ignoring these pieces gives two internally disjoint paths from $C_0$ to $C_q$. Write $s$ for the number of constant-sign runs of $\operatorname{sgn}(\sigma_i-\sigma_{i-1})$ after dropping indices with $g_i<2$, zero for an empty list.

Open the left edge of each surviving middle piece and one edge at $C_0$. The remaining graph is a tree. Every simple path entering and leaving on opposite sides at internal vertices can be oriented to the right. Each paid middle edge starts a switch from the upper path to the lower for a positive sign and conversely for a negative sign. Between two paid switches the former must have been completed. A path starting inside a middle piece exits for free, and a last paid switch need not be completed. Hence paid signs alternate and the path pays at most $s+1$ in total.

Conversely keep one middle piece per run in addition to the two original paths. This subgraph has cycle rank $s+1$. All its edges are covered by the two original paths and a third path switching at each selected piece, possible since the selected signs alternate. Each feedback set deletes at least $s+1$ edges of this subgraph. Taking expectations, some one of these three fixed paths pays at least $(s+1)/3$ in expectation under any distribution on feedback sets. This proves (1) for abstract paths. There is no assertion that all three occur as spatial intersections.
