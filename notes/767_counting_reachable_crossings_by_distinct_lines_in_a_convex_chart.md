# 767　按不同直线计费，能从一点读出的交点数仍只有指数增长

2026-12-19 · [English proof](#english) · [固定通道](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#direct) · [条带检测](765_recovering_a_mark_inside_a_strip_from_two_lateral_scans.md#main) · [强度](766_transferring_stop_probabilities_to_an_independent_interior_test.md#main)

<a id="main"></a>

## 1　同一条线可以来回经过任意多次

在平面开凸多边形 $P$ 中给有限条非竖直直线的完整开弦 $\mathcal A$。无三线共点，无重线。给一个固定起点 $o\in P$。可以事前安排不同交点的横标不同，以下也允许并列，按固定顺序读完同高者。取任意子集 $F\subseteq\mathcal A$。令
$$
       D_F=\text{从 }P\text{ 删去 }\mathcal A\setminus F
                          \text{ 后包含 }o\text{ 的开格} .
$$
若起点被删，记为空。$D_F$ 凸。在 $D_F$ 中允许以下读法。

1. 从 $o$ 沿竖线向任一方向到达一条 $F$ 弦。
2. 可沿已到达的弦走到与另一条 $F$ 弦的交点，任取其一继续。
3. 在两条 $F$ 弦的交点还可沿竖线向任一方向到另一条 $F$ 弦。可以越过中间任意多条 $F$ 弦。

允许零长起步。交点 $v$ 在 $D_F$ 中且可由此到达，就称 $F$ 能到达 $v$。一次走法只付 $|F|$。等价地，付所走轨迹碰到的不同标号数，哪怕竖线反复穿过同一批弦也只计一次。称 $(v,F)$ 极小，若 $F$ 能到达 $v$ 而没有真子集能到达 $v$。

**定理 1。** 对整数 $k\ge1$ 有
$$
  \boxed{\displaystyle
    \#\{(v,F)\text{ 极小}:|F|\le k\}\le 2^{16k}.}                    \tag{1}
$$
特别地，不同可达交点数也满足此界。常数与弦数以及最少要走几次竖线无关。证明不需要相交图最大度数有界。

<a id="path"></a>

## 2　每个连通分支只从一个交点出发

固定一个极小解。只在 $D_F$ 中看 $F$ 的弦，按相交连通分支分组。每张弦截出的是一个区间。因此进入一个分支后，只沿弦就可以到达它的每个交点。

作有向图，另添一个源点。从源点到所有起始竖线在 $D_F$ 内遇到的分支连边。从一个分支向所有可用它的某个交点发出竖线到达的其他分支连边。取从源点到 $v$ 所在分支的最短路，记依次进入的分支为 $C_1,\ldots,C_m$。为每一步固定竖线和方向，在首次碰到所选下一分支的地方结束此步。

途中可以穿过任意多条弦。除目标分支外，**尚要在以后才进入的分支不会被穿过**。若遇到一个，就能从当前出发点直接进入那个分支，严格缩短路。已经进入过的分支可能反复穿越。

<a id="code"></a>

## 3　略过已经报过的弦

读者知道 $\mathcal A,P,o$，不知道 $F,D_F$。维护已报出的标号集，开始为空。

* **竖线。** 给出一个方向位。从当前出发点按距离看这条竖线上的相交标号，直接略过所有已报标号。对每个新标号给一位，表示越过或以它进入目标分支。将所读新标号都加入已报集。第 2 节保证目标分支的第一条弦必然是新标号。起点或交点上同高者按同一顺序处理，当前已知支撑不重报。
* **进入分支。** 以刚刚到达的弦及其入点为起始。依发现次序对本分支每条弦各走左右两次，从第一次知道的入点出发。在 $P$ 中沿当前方向看与**尚未报告**的弦的交点，依次给一位，读入下一条或结束这个方向。若读入，则给新弦记下这个交点，加入本分支和已报集。编码者恰好读完在 $D_F$ 内的那些交点就停止。域外的交点不能夹在中间，因为 $D_F$ 凸。域内所有未报交点给出的新弦当然属于这个分支。这个分支此前没有弦被报过，故检查完所读弦就已完整列出整组。
* **下一位置。** 若这个分支共有 $d$ 条弦，给一个结束位，并用 $2d$ 位在本组中指定两条弦，各用一个恰有一位为一的串。这两条弦的交点就是下一竖线的出发点，或最终答案 $v$。只在同一分支内指定。

若竖线的同一位置还有其他标号，在指定进入第一条目标弦时停止，其他同点弦由分支读法补齐。为使该读法在入点就是交点时没有遗漏，沿弦时将入点算在第一个方向内。已报出的入射一律略过。

一共不超过 $k$ 次首次报出。竖线方向和结束各至多 $k$ 位。新标号的各次读入或越过合计至多 $k$ 位，沿弦停读至多 $2k$ 位，本组指定弦对至多 $2k$ 位。这样总长至多 $7k$ 位，放宽到 (1) 足够。尤其反复遇见的已知弦没有任何费用。

所有报告都在 $F$ 内。反过来，只保留已报弦，依次走上述竖段并在分支中沿弦走向指定交点。竖段上碰到的弦都已报，沿弦的行进也只在 $D_F$ 内进行，碰到的其他弦都在本分支中，均已报。因此这条轨迹仍可行。由极小性，报告集必为整个 $F$。每个合法二进串至多读出一个 $(v,F)$，求和即得 (1)。$\square$

<a id="scope"></a>

## 4　完整弦和跳转位置的作用

若允许从一条弦的任意点发出竖线，则在凸多边形的下边界取许多互不相交的小角，用一条横穿画面的弦便可向下报告切下各个小角的短弦及其同角内的横穿弦。每角取两条相交的完整短弦，竖线从它们的交点正上方发出，费用至多三。第 2 节只允许在分支中按两张已报标号指定位置。完整弦保证被排除的直线把可用区域切成凸格。若去掉该条件，必须另证第 3 节所用的连续区间性质。

<a id="english"></a>

## English proof

### Cost by distinct labels

Take a finite family $\mathcal A$ of distinct nonvertical lines clipped to their full open chords in an open convex polygon $P$. Assume no triple concurrence. Fix $o\in P$. Given $F\subseteq\mathcal A$, let $D_F$ be the open cell of $P$ cut by $\mathcal A\setminus F$ containing $o$, empty if $o$ has been removed. In this convex cell start vertically from $o$ in either direction to a chord of $F$, allowing a zero first step. Follow chords of $F$, turning at crossings. From any crossing of two such chords one may also go vertically to another chord, passing as many intervening chords of $F$ as desired.

Say $F$ reaches a vertex $v$ if the walk reaches that crossing in $D_F$. Its cost is $|F|$. Equivalently one pays once per distinct line meeting the walk, regardless of how often the same lines are crossed. Call $(v,F)$ minimal if no proper subset of $F$ reaches $v$.

**Theorem 1.** For every integer $k\ge1$ the number of minimal pairs of cost at most $k$ is at most $2^{16k}$. In particular the number of reachable vertices satisfies the same bound.

### A shortest sequence of components

Fix a minimal pair. Use the intersection components of the chords of $F$ in $D_F$. Each chord is an interval in this cell. On reaching a component we can walk to any of its vertices within the component.

Add a source with an arc to every component reachable vertically from $o$ in $D_F$. From each component put arcs to all others reachable by a vertical segment in $D_F$ from one of its crossings. Take a shortest directed path from the source to the component of $v$. Fix the witnessing vertical steps, stopping each at the first chord of the target component. Such a step meets no component due to be entered strictly later, since that would give a shortcut. Earlier components may be crossed repeatedly.

### Encoding only discoveries

The reader knows $\mathcal A,P,o$ and keeps the list of reported labels. The reader does not know $F$ or $D_F$.

* For each vertical step give one direction bit and scan the intersections in order, skipping all reported labels for free. Give one bit for each new label to pass it or to enter the target component through it. Report each such label. The shortest path property ensures that the first target chord is new.
* From this chord discover the entire component. Process its chords in order of discovery, scanning both ways from the point at which each was first reported. On each ray along a chord, enumerate intersections with as yet unreported labels. A bit directs the reader to take the next one or stop this direction. Record the discovery point for each label taken, and add it to both the component and the reported set. The encoder takes precisely the remaining intersections in $D_F$. No exterior intersection intervenes by convexity. All labels found belong to this component. No member of this component was reported on an earlier step, so the exploration lists it in full.
* For a component of size $d$, give a termination bit and two strings of $d$ bits each, each with one set bit. They specify the two chords defining the departure vertex of the next vertical step or the final vertex $v$.

At a tie on a vertical step use a fixed order and stop at the first target chord. Include the entry point in the first direction scanned along that chord, so the other chord there will be found if it is still unknown. Always skip reported labels.

There are at most $k$ discoveries in total. Direction and termination take at most $k$ bits each, discoveries at most $k$ bits, stopping along chords at most $2k$ bits, and specifying pairs within components at most $2k$ bits. Thus $7k$ bits suffice. The reader can reconstruct the reported set and $v$.

Only labels in $F$ were reported. Conversely the reported set suffices. On the vertical steps all encountered labels are reported, and all walks inside each chosen component encounter only members of that component, which have all been reported. This gives a feasible walk avoiding every unreported line. Minimality recovers $F$ exactly. Counting binary strings of length at most $7k$ proves the stated bound. $\square$

The vertical departure rule matters. With arbitrary departures from a chord, take many small disjoint corners on a convex lower chain beneath one long chord. At each corner put two crossing short chords, with the corner projections pairwise disjoint. A vertical departure directly above each crossing would reach it with cost three. The full chord assumption ensures convexity of the domain used in the encoding.
