# 2090　给标号分段后独立抽样，在两次切分中按换段前的数量付费

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [单次询问](1302_a_weighted_local_cut_for_rows_and_their_duals.md#main) · [两次切分](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#main) · [母表检验](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许不同位置使用不同真实标号

取 [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#main) 的母表中的 $A$ 面旗，也可用该定理允许的重选旗。另用 $U$ 个点侧编号、$V$ 个行侧编号记录这些旗，$U,V=m^{3+o(1)}$。每个编号有至多 $H=m^{o(1)}$ 条非竖直闭线段，每段指定同侧一个真实标号。每旗在两侧各使用一个编号的一段，段上的真实标号就是该旗的端点。允许改段时换标号。两侧线段画在各自的平面里。假设以下三点。

1. 同侧任意 $n$ 个编号的全部线段之间只有有限个交点，按段对计至多 $C_0(n^2+H n)$ 个。可为此先增大 $H$，仍要求 $H=m^{o(1)}$。
2. 每个编号给一个非空闭区间。该编号各旗使用的**对侧线段**均在整个区间上有定义，且任意两条这样的段在此区间上相遇。相同段只需取一次。
3. 对任意一条线段，看所有使用该段的旗所对应的对侧区间，计重复。任一实数在至多 $g\le m^{1-\delta}$ 个区间内，其中 $0<\delta\le1$ 固定。

**定理。** 此时
$$
                      \boxed{ A\ll_{C_0}
                                (UV)^{2/3}(\ln m)^{-1/3}. }          \tag{1}
$$
式中用编号数，故每个编号即使换用无界多个不同真实标号，也不必把这个数乘进主项。

<a id="pieces"></a>

## 2　一次切分

取 $r=m^{\delta/8}$，$K$ 取充分大的固定常数。把一侧的 $a$ 个编号当作中心，另一侧有至多 $n$ 个编号。中心可以先拆成若干个，分别继承原区间，旗下的对侧段不变。用到的情形都有 $n\ge r$，允许给 $n$ 取上界。若当前有 $F$ 面旗，可以将每个保留中心整体分配给 $O_{C_0}(r^2)$ 个组之一，每组中心数至多 $\lceil a/r^2\rceil$，所用对侧**线段数**至多 $K n/r$。损失至多
$$
          C_1\left(gH n r^2+g r(n+H)+(r/n+e^{-K/2})F\right),         \tag{2}
$$
$C_1$ 只依赖 $C_0$。这里 $H\le r$，取充分大的 $m$。

每段各自以 $p=r/n$ 独立入样。样本的端点与交点对数期望之和至多
$$
                  2p Hn+p^2C_0(n^2+Hn)=O_{C_0}(r^2).
$$
作竖直分解。沿横轴扫过一个端点或一对线段的交点时，只在受影响间隙处断开。并列事件按涉及的端点和交点对计费。因而开单元数的期望也是 $O_{C_0}(r^2)$。

对每个中心预选区间中一个参数，在每面旗的对侧段上用该参数预置一个询问点。对固定询问，落在内部碰到多于 $K/p$ 条原线段的开单元中的概率至多 $16e^{-K/2}$。证明沿用 [1302 引理 1](1302_a_weighted_local_cut_for_rows_and_their_duals.md#main)。在样本中独立保留一半，保住开单元至多只须留下两条上下边界和左右各一条见证段。若侧端是线段端点，见证就是该段。反过来先揭示保留样本，未保留段各以至少 $p/2$ 的条件概率进入原样本，单元内部须避开它们。故得此界。

按以下规则删旗。

* 本旗所用对侧段入样，或该段在中心区间内遇到不同的入样段。前者期望 $pF$，后者按有序段对的交点至多收费 $g$ 次，故期望至多 $2gp C_0(n^2+Hn)$。
* 中心区间含有任一入样端点或入样段间交点的横坐标。即使按该坐标整条竖线删除，每个事件也只付 $gH n$ 面旗。
* 询问在前述高冲突开单元中。按每旗预选的询问求和。

前两步之后，给定中心的区间内无样本端点或样本交点，所有余段均避开样本。因余段在此区间内两两相遇，全部询问位于同一开单元。特别地，入样线段不能从两条余段之间突然开始。马尔可夫不等式同时控制开单元数和删旗数，得到 (2)。每个单元再按中心数切开，总组数仍为 $O_{C_0}(r^2)$。空输入可略去。

<a id="twice"></a>

## 3　第二次切分按第一轮的实际行段作中心

先对 $U$ 个点侧编号作中心，以 $n=V$ 切分。每组含至多 $\lceil U/r^2\rceil$ 个点侧编号，至多 $KV/r$ 条行侧线段。再在每组内部把每一条使用的行侧线段作为一个中心，继承原行侧编号的区间。取 $n=\lceil U/r^2\rceil$，只使用本组点侧编号的段。假设 1 在此处需要适用于子集。假设 2、3 在删旗和拆中心后仍成立。

两轮共有 $O_{C_0}(r^4)$ 个末组，每个末组使用的点侧段和行侧段分别至多
$$
                 O(KU/r^3),\qquad O(KV/r^3).
$$
第二轮各个 $n$ 的总和为 $O_{C_0}(U)$。所以两次 (2) 中与 $F$ 无关的部分合计至多 $m^{4-3\delta/4+o(1)}$。其余两项取大 $K$ 后合计至多 $A/2$。这里直接选择同时控制单元数与损失的绝对倍数，组数常数不依赖 $K$。

末组中每段只给一个真实标号。将实际两侧标号数补至上述两个上界，均为 $m^{3-3\delta/8+o(1)}$，超过 [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#main) 的门槛。每组至多贡献
$$
                     O_{C_0}\left((UV)^{2/3}/(r^4 L^{1/3})\right)
$$
面原旗，其中 $L=\ln m$。求和得 (1)。所有补充都是估计规模时所作，未移动实际标号。$\square$

<a id="power"></a>

## 4　允许固定幂次的换段次数

固定 $0<\lambda\le1/100$。下列范围仍有 (1)，$C_0$ 固定，
$$
 \begin{gathered}
        m^{3-2\lambda}\le U,V\le m^{3+\lambda/2},\qquad
        H\le m^{3\lambda},\qquad g\le m^{1-20\lambda},\\
  \text{任意 }n\text{ 个同侧编号的交点对数}\le
                  C_0(n^2+m^{3-20\lambda}n).
 \end{gathered}
$$
取 $r=m^{4\lambda}$。两次切分使用的容量 $n$ 至少 $m^{3-10\lambda}$，故每次使用的总交点对数至多 $2C_0 n^2$，即使实际所用编号少于容量也一样。样本端点期望为 $O(r^2)$。式 (2) 中 $gr(n+H)$ 可改为 $gr n$，其余不变。与 $F$ 无关的费用合计至多 $O_{C_0}(gH(U+V)r^2)=O_{C_0}(m^{4-8.5\lambda})$，可被 (1) 吸收。末组的两个补齐规模均至少 $m^{3-14\lambda}$、至多 $m^3$，故仍可用 2087。$\square$

---

<a id="english"></a>

# Sampling individual pieces while paying for the number of underlying curves in two cuts

## 1. Changing the physical label along a list of segments

Take $A$ flags of the parent in [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#english), allowing the reselection permitted there. Record them using $U$ point indices and $V$ row indices, $U,V=m^{3+o(1)}$. Each index has at most $H=m^{o(1)}$ closed nonvertical segments, each carrying one true label on that side. Each flag uses one segment of an index on each side, bearing its actual endpoint. The two segment systems live in separate planes. Assume the following.

1. For any $n$ indices on one side their segments have finitely many intersections, at most $C_0(n^2+Hn)$ counted by segment pairs. We may increase $H$ subject to $H=m^{o(1)}$.
2. Each index has a nonempty closed interval. The opposite segments used by its flags are defined throughout that interval and meet pairwise over it. Repeated occurrences of one segment are allowed.
3. For each segment, the opposite intervals at flags using this segment cover every real parameter at most $g\le m^{1-\delta}$ times, including repetitions, for fixed $0<\delta\le1$.

**Theorem.** We have
$$
                        A\ll_{C_0}(UV)^{2/3}(\ln m)^{-1/3}.            \tag{1}
$$
The counts here are of indices even when each index uses an unbounded number of different true labels.

## 2. One cut

Let $r=m^{\delta/8}$ and take a large fixed $K$. Use $a$ indices on one side as centers and an upper bound $n\ge r$ on the number of opposite indices. A center may have been split, inheriting its interval for each part. Given $F$ flags, the surviving centers can be assigned whole to $O_{C_0}(r^2)$ groups, each using at most $\lceil a/r^2\rceil$ centers and $Kn/r$ opposite **segments**, with loss at most
$$
            C_1\left(gH n r^2+g r(n+H)+(r/n+e^{-K/2})F\right).        \tag{2}
$$
Here $C_1$ depends only on $C_0$ and $H\le r$ eventually.

Independently sample the individual segments with probability $p=r/n$. The expected sum of the endpoint and intersection counts is at most $2pHn+p^2 C_0(n^2+Hn)=O_{C_0}(r^2)$. In the vertical decomposition only gaps affected by an endpoint or an intersection need to terminate. Simultaneous events are charged to endpoints and intersecting pairs, so the expected open cell count is also $O_{C_0}(r^2)$.

Fix a parameter in each center interval and a query at that parameter on the opposite segment of each flag. The probability that a fixed query lies in an open cell meeting more than $K/p$ input segments in its interior is at most $16e^{-K/2}$. As in [1302](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english), thin the sample independently by half. Preserving a cell requires at most its top and bottom and one witness per finite side. For an endpoint event use the segment ending or starting there. Exposing the thinned sample first, every other segment has conditional probability at least $p/2$ of entering the initial sample, while all interior conflicts must be missed.

Discard flags in three steps.

* The opposite segment is sampled or meets a different sampled segment over the center interval. The expected cost is at most $pF+2gp C_0(n^2+Hn)$ by charging each ordered crossing at most $g$ times.
* A sampled endpoint or an intersection between sampled segments has abscissa in the center interval. Even charging the entire vertical line costs at most $gHn$ flags per event.
* The query belongs to a high conflict open cell as above. Sum over the preassigned queries.

For each surviving center there is no sample endpoint or sample intersection over its interval. The remaining segments avoid the sample there and meet pairwise, putting all their queries in one open cell. In particular, no sample segment can start between two remaining segments. Apply Markov simultaneously to the loss and cell count and subdivide by center count. This proves (2).

## 3. Using actual row pieces as centers on the second cut

First use the $U$ point indices as centers with $n=V$. Each group has at most $\lceil U/r^2\rceil$ point indices and $KV/r$ row segments. Within each group take each used row segment as a center inheriting its row index interval. Use $n=\lceil U/r^2\rceil$ and the point indices in that group. This needs the subset version of assumption 1. The other assumptions persist under deletion and splitting of centers.

There are $O_{C_0}(r^4)$ final groups, each using at most $O(KU/r^3)$ point segments and $O(KV/r^3)$ row segments. The second-stage values of $n$ sum to $O_{C_0}(U)$. Thus the parts of (2) independent of $F$ sum to at most $m^{4-3\delta/4+o(1)}$. The remaining terms cost at most $A/2$ for large fixed $K$. The group count constant does not depend on $K$.

Each segment now gives a single actual label. Pad the true counts to the two upper bounds, both $m^{3-3\delta/8+o(1)}$. By [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#english) the contribution per group is $O_{C_0}((UV)^{2/3}/(r^4 L^{1/3}))$ with $L=\ln m$. Summing proves (1). $\square$

## 4. A polynomial number of pieces

For fixed $0<\lambda\le1/100$, the same bound (1) holds if
$$
 m^{3-2\lambda}\le U,V\le m^{3+\lambda/2},\qquad
 H\le m^{3\lambda},\qquad g\le m^{1-20\lambda}
$$
and any $n$ indices on one side contribute at most $C_0(n^2+m^{3-20\lambda}n)$ intersections. Use $r=m^{4\lambda}$. Each capacity $n$ used in the cuts is at least $m^{3-10\lambda}$, so the intersection bound is at most $2C_0n^2$ even when the actual number of indices is smaller. The expected sample endpoint count remains $O(r^2)$. Replace $gr(n+H)$ by $gr n$ in (2). The terms independent of $F$ sum to $O_{C_0}(gH(U+V)r^2)=O_{C_0}(m^{4-8.5\lambda})$, absorbed by (1). Both padded final sizes lie between $m^{3-14\lambda}$ and $m^3$, so 2087 applies. $\square$
