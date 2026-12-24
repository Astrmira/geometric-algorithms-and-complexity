# 1304　允许行内部分相交的曲线关联定理

2026-12-24 UTC · 手册第 2 问 · [无对数关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) · [强 Hanani–Tutte 定理](https://arxiv.org/abs/1612.00688) · [English proof](#english)

<a id="main"></a>

## 1　任意位置的局部交点

设有 $N$ 条平面单弧，每对只有有限个公共点，按弧对计的公共点总数为 $X$。允许直线，截取够长的一段即可。给 $J$ 行，第 $i$ 行在 $k_i>0$ 条弧上各指定一条紧子弧。在同一条母弧上不同行的子弧两两不交。设 $e_i$ 对本行子弧相交，每对只计一次。任意两行共用的母弧数至多 $b$，其中 $b\ge1$ 为整数。

**定理 1。** 有绝对常数使
$$
      \boxed{\displaystyle
         \sum_i\frac{2e_i}{k_i}
               =O\left(N+bJ+(bXJ^2)^{1/3}\right).}                \tag{1}
$$
不要求同一行有公共交点，各母弧也不必能同时表示为函数图形。

若每对母弧最多相遇一次、每行内部两两相交，则自动有 $b=1$。此时 $2e_i/k_i=k_i-1$。特别地，在 1303 中稍扰动后，用每个标号的对偶直线在行区间上的那一段作子弧，便再得该篇定理 1。

<a id="route"></a>

## 2　随机选择一条中介弧

对每行独立均匀选其中一条母弧为中介。只激活本行中与中介子弧相交的**其他**子弧，每条取一个这样的交点作接点。在有激活的行上选择其中一个接点作行顶点。在没有激活的行上留孤立顶点。激活次数的期望正是 (1) 左端。

对每条母弧，沿它连接连续激活的两个行号。实际沿着本行的中介子弧到达接点，再沿这条母弧到下一接点，最后沿另一端的中介子弧到对方行顶点。称中间一段为主段，首尾两段为端段。行多重图无自环，重数至多 $b$，边数至少为激活次数减 $N$。

记 $Z$ 为无公共端点且两条路径有公共点的无序边对数。证明
$$
                              \mathbb E Z=O(X).                    \tag{2}
$$
只要两路径相遇，就可以在某个母弧交点处见到相遇。确实，若两段在同一母弧上相遇，其交集包含某一段的端点，这也是母弧交点。零长段同样成立。

固定一个交点 $v$，其上有 $d\ge2$ 条母弧。每条上的主段在 $v$ 至多两条，因为只连连续接点。端段则只可能来自这条弧上含 $v$ 的唯一行子弧。若为第 $i$ 行，其贡献至多是 $2k_i$ 乘该母弧被选为中介的指示量，期望至多二。所以主段之间、主段与端段之间的配对期望共为 $O(d^2)$。两个端段若来自同一行，边并不独立，不计入 $Z$。若来自不同行，两份指示量独立，乘积估计仍给 $O(d^2)$。因为 $\sum_v\binom d2=X$，得到 (2)。此处没有把同一行大量共用的端段当成独立事件。

<a id="graph"></a>

## 3　由路径计数到图的边数

条件于中介选择，对每对顶点的至多 $b$ 条边各占一个不同的槽，在 $b$ 槽中独立均匀抽一槽，只保留抽到的边。另以概率 $p$ 独立保留各顶点，取诱导子图。抽槽在各**顶点对**之间独立。若激活期望为 $T$，保留边数期望至少 $p^2(T-N)/b$，保留的相遇独立边对数期望至多 $O(p^4X/b^2)$。

从每个相遇的独立边对中删一边。余下简单图有平面画法。理由是任两条独立边的路径像均为不交紧集，有限对之间有正间距。可在足够小的邻域内分开可能重合的顶点并用折线近似各条路径，使顶点互异、边不穿过非端点、独立边仍不相交。去掉各自的自交环。由[强 Hanani–Tutte 定理](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v24i3p18)，该图平面。这样无需控制共端点路径之间的相交代价。

故
$$
              p^2(T-N)/b\le 3pJ+O(p^4 X/b^2).
$$
取 $p=\min(1,(b^2J/X)^{1/3})$，$X=0$ 时取一，得 (1)。$\square$

<a id="sharp"></a>

## 4　重数不可随意略去

取 $q\ge3$ 条一般位置直线，每条换成非常靠近它的 $b$ 条平行线。在每个旧交点的互不相交小圆盘内，两组各 $b$ 条线的全部交点都落入盘内，以它们在闭盘中的段组成一行。于是
$$
    N=bq,\quad J=\binom q2,\quad X=b^2J,\quad
    k_i=2b,\quad e_i=b^2 .
$$
两行共享至多 $b$ 条母弧。左端为 $bJ$，在 $q,b$ 一起增大时可超过 $N+J+(XJ^2)^{1/3}$ 任意倍。这个例子解释了为何允许部分相交后需要控制重复方向。若只问混合项中 $b$ 的指数，另取格点 $1\le x\le h,\ 1\le y\le2h^2$ 和直线 $y=ax+c$，其中 $1\le a\le h,\ 1\le c\le h^2$ 均为整数，恰有 $h^4$ 条关联，把每条直线换成 $b$ 条十分近的平行线，把每个富点替换成一个小圆盘行。原度 $k\ge2$ 的行贡献 $b(k-1)$。当原关联数远大于两侧之和时，放大后的主项必须有 $b^{1/3}$。

<a id="english"></a>

## English proof

Let $N$ simple planar arcs have $X$ intersections counted by pairs, finitely many per pair. Each of $J$ rows specifies one compact subarc on each of $k_i>0$ distinct carriers. Subarcs on a common carrier are disjoint across rows. Suppose $e_i$ pairs of subarcs meet within row $i$, counting each pair once, and two rows share at most $b\ge1$ carriers. Then (1) holds. When carriers meet at most once and every row is a clique, two shared carriers would have to meet twice. Thus $b=1$, and dualizing the secant intervals gives a second proof of 1303.

Choose a uniform hub carrier independently in each row. Activate the other subarcs meeting its hub subarc. Mark one such meeting on each activated subarc and choose one of these marks as the row vertex, leaving an isolated vertex if there is none. The expected number of activations is $T=\sum_i2e_i/k_i$. On each carrier connect consecutive activated rows. Each path travels along its initial hub to the mark, follows the carrier to the next mark and finishes along the terminal hub. The middle piece is the main piece. This loopless multigraph has multiplicity at most $b$ and at least the activation count minus $N$ edges.

The expected number of intersecting independent edge pairs is $O(X)$. Even an overlap along one carrier contains an endpoint of a piece, hence a carrier intersection. At a fixed intersection of $d\ge2$ carriers, at most two main pieces per carrier are present. An end piece on a given carrier can only come from the unique row subarc there containing the intersection. If this is row $i$, there are at most $2k_i$ such pieces times the indicator of selecting that carrier in row $i$. Their expected number is at most two. Pair main pieces with main or end pieces using the deterministic main bound. End pieces from the same row cannot count as independent. For different rows the indicators are independent. This costs $O(d^2)$ in expectation, summing to $O(X)$.

For each vertex pair put its edges in distinct slots among $b$ and pick one slot uniformly, independently across pairs. Keep vertices independently with probability $p$ and take the induced graph. Remove an edge from every remaining intersecting independent pair. The resulting simple graph is planar. Indeed disjoint compact path images of independent edges have positive separation, so separate the vertices slightly, approximate by polygonal paths in small neighborhoods in general position and remove self-loops of paths. Independent edges remain disjoint. Apply the [strong Hanani–Tutte theorem](https://arxiv.org/abs/1612.00688). Thus
$$
                  p^2(T-N)/b\le3pJ+O(p^4X/b^2).
$$
Setting $p=\min(1,(b^2J/X)^{1/3})$, or one if $X=0$, proves (1).

Replacing each of $q$ generic lines by $b$ very close parallels and using small disjoint closed disks about the original crossings as rows gives $N=bq,\ J=\binom q2,\ X=b^2J$ and $T=bJ$. Omitting $b$ would fail. For sharpness of its exponent in the mixed term use the same replacement at rich points of the grid $[h]\times[2h^2]$ with lines $y=ax+c$ for integers $1\le a\le h,\ 1\le c\le h^2$. There are $h^4$ incidences. Each old degree $k$ contributes $b(k-1)$, whereas $X$ increases by a factor of $b^2$. $\square$
