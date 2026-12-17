# 360　平面弱网很大时，直线交点能同时预测多少个横坐标

2026-12-17 · [English proof](#english) · [交点横坐标](358_early_line_choices_and_projected_crossing_counts.md#main) · [有序带计数](359_a_balanced_decomposition_of_ordered_affine_bands.md#main) · [随机推论](361_near_linear_weak_nets_after_horizontal_perturbations.md#main) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　确定性结论

令 $P=((x_u,y_u))_{u=1}^n$ 为任意非空有限平面标号表，允许重合，$X=(x_u)$。可先作仿射坐标变换使 $x_u\in[0,1]$。记 $f(P,R)$ 为击中所有至少含 $n/R$ 个标号的凸集所需的最少点数，允许在平面任取。对 $R\ge2$、$0<\delta\le1$ 写
$$
  L=\log(2R),\qquad B=1+\lceil\log_2(1/\delta)\rceil,\qquad
  V=R B L^2 (B+L).
$$
以下取 $B\le R$。记 $\Xi_X(s,\delta)$ 为 [358](358_early_line_choices_and_projected_crossing_counts.md#main) 的最大覆盖数，即 $s$ 条仿射函数图线两两交点的横坐标，在误差 $\delta$ 内最多能预测多少个不同的输入标号。重复横坐标按标号数计。

**定理 1。** 有绝对常数 $C,c>0$。若 $f(P,R)>CV$，就存在
$$
              2\le s\le C V/L,\qquad
              \boxed{\Xi_X(s,\delta)\ge c\, s n/V.}                \tag{1}
$$
若没有长度 $\delta$ 的区间含至少 $n/(100R)$ 个标号，见证直线可从同一批未命中凸包的窄带中心线中选取。结论对每一组满足条件的仿射坐标都成立。

**推论 2。** 若 $A\ge0$，且每个 $2\le s\le R^5$ 都有
$$
                   \Xi_X(s,\delta)\le A s+n/R^6,                    \tag{2}
$$
则对**所有纵坐标**同时有
$$
                         f(P,R)=O((1+A)V).                         \tag{3}
$$
事实上，对充分大的 $R$ 有 $CV/L\le R^5$ 及 $n/R^6\le c n/(2V)$。一旦用到 (1)，就有 $n\le 2AV/c$，取全部输入即可。对有界 $R$ 用一般弱网界。$R$ 较大时，(2) 只需验到 $\lceil CV/L\rceil$。

这里没有假定横坐标由少量实参数生成，也没有用随机性。要从本篇直接推出一般紧阶，还需要处理有很多交点预测的横坐标表。

<a id="extract"></a>

## 2　用一个横距的档号提取窄带

只证充分大的 $R$。若某长度 $\delta$ 的区间含至少 $n/(100R)$ 个标号，取过该区间中点横坐标的一个交点，用两条直线即可得到 (1)。以下排除这种情形。

令 $k=\lceil n/R\rceil$，$m=\lfloor k/(10^6 B)\rfloor$。若 $k<2\cdot10^6 B$，取全表就已足够。否则 $m\ge n/(2\cdot10^6 RB)$。先取一个强网命中所有至少含 $m$ 个标号的闭三角形，包括退化情形。费用 $O(RB L)$，用[有界 VC 维的强网定理](https://arxiv.org/pdf/1702.03676)。

只需击中每份指定 $k$ 项的凸包 $Q$。若 $Q$ 尚未命中，取指定标号中最左与最右的两点为基边端点。舍去距端点竖线水平距离不超过 $\delta$ 的项，每端至多 $k/100$ 项。基边上的指定标号少于 $m$。反射纵坐标后可使基边严格上方剩余至少 $k/3$ 项。

按离哪一端较近，再按到该端的横距分二进档，同距时任选固定的一端。至多 $2B$ 组，某组至少 $k/(6B)$ 项。到较远端的距离都在基边水平跨度的一半与全长之间。因此组内到任一端的各个横距之比均至多二。取组中相对基边高度最大的点，高度为 $h$。它和基边张成的三角形在全组每个横坐标上都有至少 $h/2$ 的高度。删去其中少于 $m$ 项，余下高度在 $[h/2,h]$。按比 $1+1/1000$ 分档，某档可留 $m$ 项。取该档下端的四分之一为 $H_i$。所得行落在平行于基边的竖直半宽 $H_i/100$ 的带内，每个标号向下长 $4H_i$ 的竖段都在 $Q$ 中。

这里对两种反射分别取网，最后还原坐标。反射不改变任何交点横坐标。

<a id="count"></a>

## 3　比较总出现次数

在每一侧按 $H_i$ 非递减处理所有候选行。用 [353 第 2 节](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy) 的规则，行长取 $m$。若 [359 式 (1)](359_a_balanced_decomposition_of_ordered_affine_bands.md#main) 中相对于此前保留行的 $B_i$ 至少为 $m/2$，就跳过。否则把本行 $m$ 次向下平移全数记入点表。一旦每侧保留行数都小于 $M$，平行四边形强网以 $O(M\log(2M))$ 的代价击中全部剩余凸包。

取一个充分大的绝对常数 $C_0$，置
$$
                   M=\lceil C_0 R B L(B+L)\rceil .
$$
对充分大的 $R$，$M\le R^5$，$\log(2M)=O(L)$，这里的隐常数与 $C_0$ 无关。若某侧至少有 $M$ 个保留行，取其最初 $M$ 行，$I=Mm$，$\sum B_i\le I/2$。给这批中心线的子族定义
$$
      A_*=\max_{2\le s\le M}\frac1s
             \max_{|\mathcal S|=s}
             \#\{u:x_u\text{ 距 }\mathcal S
                       \text{ 的某交点横坐标至多 }\delta\}.
$$
子族按行索引选取，重线只需保留一份，也可补足其他直线。[358 引理 1](358_early_line_choices_and_projected_crossing_counts.md#main) 给出 $F=2/\delta$ 及 $W=O(n+A_*M L)$。由 [359 定理 1](359_a_balanced_decomposition_of_ordered_affine_bands.md#main)，有
$$
          \frac{M n}{2\cdot10^6 RB}\le Mm
                    \le C_1 L(B+L)(n+A_*M L).                     \tag{4}
$$
$C_1$ 为绝对常数。先固定 $C_0>4\cdot10^6 C_1$，就能将右侧含 $n$ 的首项吸收，得 $A_*\ge c n/V$。若两侧都不足 $M$，前述网共用 $O(V)$ 个点。合并两种情况即得定理。$\square$

<a id="english"></a>

## English proof

Let $P$ be a nonempty planar list of $n$ labelled points, allowing coincidences. In any affine coordinates with $X=(x_u)$ in $[0,1]$, write $f(P,R)$ for the minimum size of a weak $1/R$-net for all convex sets. Let $L=\log(2R)$, $B=1+\lceil\log_2(1/\delta)\rceil\le R$ and $V=RBL^2(B+L)$ for $0<\delta\le1$. Use the crossing count of [358](358_early_line_choices_and_projected_crossing_counts.md#english).

We show that $f(P,R)>CV$ forces (1) with absolute constants. Under (2) this gives $f(P,R)=O((1+A)V)$ simultaneously for every choice of ordinates. Indeed, for large $R$ we have $CV/L\le R^5$ and $n/R^6\le cn/(2V)$, so (1) and (2) imply $n\le 2AV/c$. We can then take all labels. For bounded $R$ the general weak net bound suffices. The deterministic theorem leaves open the case of large projected crossing counts.

If an interval of length $\delta$ contains at least $n/(100R)$ labels, two graphs crossing over its midpoint give (1). Otherwise put $k=\lceil n/R\rceil$ and $m=\lfloor k/(10^6 B)\rfloor$. Take all labels if $k<2\cdot10^6 B$. We may therefore suppose $m\ge n/(2\cdot10^6 RB)$. A strong net for closed triangles with at least $m$ labels, including degenerate triangles, costs $O(RB L)$ by bounded VC dimension.

In each surviving hull of $k$ specified labels take the leftmost and rightmost as baseline endpoints. Discard labels at horizontal distance at most $\delta$ from either endpoint vertical, at most $k/100$ at each end. Fewer than $m$ labels lie on the baseline. After a possible vertical reflection at least $k/3$ remaining labels lie strictly above it. Group by the nearer end, breaking ties consistently, and the dyadic bin of the distance to that end. One of the at most $2B$ groups has at least $k/(6B)$ labels. Distances to the opposite end lie between half the span and the full span. Thus distances within the group to either fixed end differ by at most a factor two. If the largest height in this group is $h$, the corresponding triangle with the baseline has height at least $h/2$ over each group abscissa. Discard its fewer than $m$ labels. Sorting the remaining heights in $[h/2,h]$ into bins of ratio $1+1/1000$ leaves $m$ labels in a bin. Take $H_i$ to be a quarter of its lower endpoint. The row is in a band of vertical half-width $H_i/100$ parallel to the baseline, and every label has a downward segment of length $4H_i$ in the hull. Treat the two signs separately and undo the reflection, which preserves the crossing abscissae.

Process candidates in order of increasing $H_i$ on each side. By [353, Section 2](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy), skip a row if its $B_i$ in [359, (1)](359_a_balanced_decomposition_of_ordered_affine_bands.md#main) relative to earlier retained rows is at least $m/2$. Otherwise record all its downward translates. If each side retains fewer than $M$ rows, a strong net for parallelograms of size $O(M\log(2M))$ hits all remaining hulls.

Take $M=\lceil C_0 R B L(B+L)\rceil$ with a sufficiently large absolute constant $C_0$. For all sufficiently large $R$ we have $M\le R^5$ and $\log(2M)=O(L)$ with an absolute implied constant independent of $C_0$. If one side retains at least $M$ rows, take the first $M$. Then $I=Mm$ and $\sum B_i\le I/2$. Let $A_*$ be the largest ratio of covered labels to subfamily size for the crossing count on subfamilies of these center lines of size at least two. Use row indices to allow coincident graphs. By 358 we have $F=2/\delta$ and $W=O(n+A_*M L)$. Now [359](359_a_balanced_decomposition_of_ordered_affine_bands.md#english) yields (4). Taking $C_0>4\cdot10^6 C_1$ absorbs the first term on the right and gives $A_*\ge cn/V$. In particular the witnesses come from the narrow bands of surviving hulls. If neither side retains $M$ rows the total net size is $O(V)$. This proves the theorem. $\square$
