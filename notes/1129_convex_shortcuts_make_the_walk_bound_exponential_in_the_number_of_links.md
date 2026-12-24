# 1129　凸区内沿同一张观察截段抄近路，步数费用降为单指数

2026-12-23 UTC · [切片](884_reaching_a_crossing_by_a_slice_path_with_few_blocking_labels.md#main) · [一般行走](1128_localizing_every_short_walk_on_observed_slice_segments_by_independent_initial_colours.md#main) · [English proof](#english)

<a id="main"></a>

## 1　区域可在看过抽样后选取

取 1128 的资料。称 $P_e$ 内的闭凸多边形 $D$ 可用，若其平面内部非空且避开 $A_{\rm in}$ 其他标号的全部截段。用 $D$ 中普通横穿作起点和中途转点，仍要求它们是 1128 的表点。沿一条 $H$ 实际截段走一段算一步，零步不移动。终点也可走到本段的真实端或通向原端的无零点区间尽头。每条行走各用同一只 $D$，可以走在边界上。按一般位置，其他截段的普通横穿不在任何第三段上。

**定理 1。** 存在绝对常数 $C_0>1$，使 1128 的结论对上述所有凸区内的行走同时成立，且去掉的起点数满足
$$
             \boxed{\displaystyle
 \mathbb E(D^{\rm cvx}_{k,j}\mid H)
        \le C_0^{j+1}u^2\mathcal A(\min\{u,c^k\}).}              \tag{1}
$$
同一个坏起点即使有任意多种行走和可用区域，也只计一次。

<a id="short"></a>

## 2　任一标号只在相邻三步里出现

按 1128 第 2 节取反向行走的起点，固定到达的原坏起点及原凸区。从这两点之间所有留在 $D$、只走 $H$ 实际截段的走法里，选步数最少的一条，记步数为 $a\le j$。这里可以放宽到转点只须普通横穿，不查零绕行。两条相继走段不会在同一条截段上，可以合并；也无需零步停留。若两端本来一样，单独计零步。

任取一张观察截段 $g$，若它与第 $b$ 步及第 $d$ 步都有交点，$d\ge b+3$，在第 $b$ 步的交点和第 $d$ 步的交点间直走 $g$。因为是**实际线段**且 $D$ 凸，中间一直在 $g\cap D$。即使某一步原本就在 $g$ 上，也可沿它接续。这样至多用前一步剩段、中间直段、后一步剩段三步，代替至少四步，矛盾。重合转点时只会更短。因此一张观察截段遇到的所有步号之差至多二。

令 $l_b$ 为第 $b$ 步开段中经过的其他观察截段普通横穿数，$l=\sum_b l_b$。固定一条截段在别人所走的一步中只能贡献一个横穿。因此这些开段横穿至少用了 $l/3$ 个不同的其他标号。它们都不在 $A_{\rm in}$。确实若初始截段在某步开段上横截，由于横截为两线段内部的点，它会进入 $D$ 的平面内部。若点在 $D$ 的边界，所走段在该处沿支撑线，横截仍会进入内侧。该理由不限制一个转点处的两片颜色。

<a id="count"></a>

## 3　把每一步开段的交点数作为名字

只用两份独立初始表 $A_0,A_1$，各标号概率 $1-\sqrt{1-\theta}\ge1/8$，并为 $A_{\rm in}$。给定 $H,A_0$，反向起点由固定位置和 $E_k(A_0)$ 提供。后者按 1128 式 (2) 取常数抽样率。走法不记录 $D$。

固定反向起点、步数和 $(l_1,\ldots,l_a)$，每一步选择当前标号的截段和方向，各至多两种。然后在 $H$ 表上略过前 $l_b$ 个横穿，取下一个横穿。这就定位下一转点或终点。若起点为固定切断位置，带着截段身份；在切断位置本身就是交点时也只增常数选择。共至多 $4^a$ 份名字。同一标号横穿不同步的情况只在通过第 2 节重复次数检查后保留。

给定名字，$l/3$ 个以上的不同标号必全不在 $A_1$，发生概率至多 $(7/8)^{l/3}$。无须判断是否真有可用的 $D$，也不必要求名字对应最短行走。对每个反向起点及步数，
$$
 \sum_{l_1,\ldots,l_a\ge0}4^a(7/8)^{(\sum l_b)/3}
               =\left(\frac{4}{1-(7/8)^{1/3}}\right)^a .
$$
再对 $a=0,\ldots,j$ 及起点求和得 (1)。这里只用短路证明**存在**一个可列的名字。定位原来的整条行走，仍按 1128 截在原走法的第一次失败处，因而不要求抄近路后经过相同叶室。$\square$

<a id="english"></a>

## English proof

Truncate a failing walk at its first failure. Reverse it, and minimize the number of links between its endpoints inside its original convex region. Intermediate turns may now use any ordinary observed crossing. An actual segment meeting two links whose indices differ by at least three provides a shortcut inside the convex region. It replaces at least four links by at most three. Thus each segment meets at most three links.

If the open links pass through $l$ ordinary crossings, at least $l/3$ distinct labels are absent from the initial sample. A transverse crossing in the interior of a link would enter the region even if the link lies on its boundary. Split the initial sample into the union of two independent samples. One pays for the nonnear reverse origins. With the number of skipped crossings on each link prescribed, there are at most four choices per step. The other sample contributes a geometric factor in the total number skipped. Summing independently over all skip counts gives an exponential in the number of links. No convex region has to be encoded.
