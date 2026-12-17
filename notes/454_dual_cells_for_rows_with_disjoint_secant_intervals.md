# 454　用对偶单元给近共线行分组，每对标号至多干扰一次

2026-12-18 · [English proof](#english) · [原平面的分块](380_crossings_and_partitions_for_separated_affine_rows.md#cells) · [分组后的恢复](455_small_local_tables_at_every_power_scale.md#main)

<a id="main"></a>

## 1　把同一行的剩余项放在一起

给 $n\ge2$ 个带标号的平面点和一族行，每行是至少两个标号的集合，行内横坐标互异。每行 $i$ 有一个有限闭区间 $I_i$，包含这一行的全部割线斜率。两条不同行只要有公共标号，就要求它们的区间不交。不同的标号可以有相同坐标。记关联总数为 $A$。

**定理 1。** 对整数 $1\le s\le n$，可删去至多
$$
                         4s(A/n+n)
$$
次关联，将余下每一行整体分到一个单元，满足

* 非空单元数 $O(s^2)$；
* 同一单元中用到的不同标号数 $O((n/s)\log(2n))$；
* 将各单元的标号数相加，至多 $O(ns\log(2n))$。

一行分到一个单元，同一标号可以在多个单元中使用。这里的行可以只是更长一行在某一块中的部分。

考虑投影随斜率变化的次序，受 [Sarkar 关于共线三元组的预印本，§1.3](https://arxiv.org/pdf/2612.21250#page=3) 启发。这里直接处理有限表，允许每条行有宽度，无需预先控制一条直线上有多少个输入点。

<a id="charge"></a>

## 2　只沿着各自的割线区间扫描

把所有区间略微扩大，仍满足共标号时不交。原点可只为分组作任意小的一般位置扰动，令横坐标互异，原来要求的割线斜率都落在扩大后的区间内。下文暂用扩大后的区间和扰动后的坐标。

标号 $u$ 对应对偶直线 $l_u(t)=y_u-x_ut$。关联 $(i,u)$ 对应这条线在 $I_i$ 上的闭线段 $L_{iu}$。同一行内任意两段相交。固定不同的 $u,v$，至多有一个含 $u$ 的行 $i$ 满足 $l_v$ 穿过 $L_{iu}$，因为交点的横坐标只取一个值，而经过 $u$ 的行区间两两不交。所以
$$
       \sum_{(i,u)}\#\{v\ne u:l_v\cap L_{iu}\ne\varnothing\}
                     \le n(n-1).                                  \tag{1}
$$
只问交点是否在这段内，允许 $v$ 完全不在行 $i$ 内。

均匀无放回选 $s$ 个标号。若 $u$ 入样，或有其他样本线穿过 $L_{iu}$，删去 $(i,u)$。由 (1)，期望损失至多 $sA/n+s(n-1)$。每个剩余段都避开全部样本线。同行剩余段的并连通，故在样本排列的同一个开面内。

<a id="vertical"></a>

## 3　竖直分解后为何没有把行拆开

在每条使用的行的区间内部选 $t_i$，避开**所有**对偶交点的横坐标。在竖线 $t=t_i$ 上，同一开面内各剩余段给出的高度在同一对相邻样本线之间，允许无穷边界。样本直线排列的竖直分解只在样本交点处加上下竖线至最近边界。因此这些高度全在**同一个**开梯形内。把整条剩余行分给这个梯形，不要求其全部线段在里面。排列顶点数为 $O(s^2)$，分解后仍只有 $O(s^2)$ 个单元。

每个可能的开梯形由两条边界线及两端交点的横坐标指定，可包括无穷选项，故只有 $(2n)^{O(1)}$ 种。若一个候选的内部与 $b$ 条原对偶线相交，它出现的概率至多 $\exp(-sb/n)$。因为内部不能遇到任何入样线。由并界，以概率至少 $3/4$，每个实际梯形只与 $O((n/s)\log(2n))$ 条原线相交。再用马尔可夫不等式控制删除数，两项可以兼得。每个被用到的标号都在指定竖线上进入了本单元内部，故有全部结论。最后只保留分组，恢复真实坐标。$\square$

**推论 2。** 若要求保留的每一行至少有原来一半的项，丢弃所有未达门槛的行即可，总损失至多加倍。若每行内部再选一对标号，这些对在整个表上互异。因此一个使用 $b$ 个标号的单元至多含 $\binom b2$ 条至少有两项的行。

<a id="english"></a>

## English proof

### Assigning whole rows

There are $n\ge2$ labelled planar points and rows of at least two labels, with distinct abscissae within each row. The closed bounded interval $I_i$ contains all secant slopes of row $i$. Intervals of distinct rows sharing a label are disjoint. Labels may coincide geometrically. Let $A$ count incidences.

**Theorem 1.** For any integer $1\le s\le n$, delete at most $4s(A/n+n)$ incidences and assign each surviving row to one of $O(s^2)$ cells. Each cell uses $O((n/s)\log(2n))$ labels, for a total of $O(ns\log(2n))$ label copies. A label can occur in several cells.

The projection sweep suggested by [Sarkar, §1.3](https://arxiv.org/pdf/2612.21250#page=3) motivates the question. We give a finite count allowing intervals of positive width and arbitrary ambient collinearities.

### Cost of discarding individual incidences

Enlarge the finitely many intervals slightly, keeping the disjointness conditions. Perturb the points into general position with distinct abscissae for this construction alone. All prescribed secants still have slopes in the enlarged intervals. Write $l_u(t)=y_u-x_ut$ and let $L_{iu}$ be its closed segment over $I_i$. Every two such segments on the same row meet. For distinct $u,v$, the crossing abscissa of $l_u,l_v$ lies in at most one interval of a row containing $u$. Thus
$$
         \sum_{(i,u)}\#\{v\ne u:l_v\cap L_{iu}\ne\varnothing\}
                       \le n(n-1).
$$
This includes interference from outside the row. Sample $s$ labels uniformly without replacement. Discard $(i,u)$ if $u$ is sampled or its segment meets another sampled line. Expected loss is at most $sA/n+s(n-1)$. The surviving segments of a row form a connected set in one open face of the sample arrangement.

### Vertical cells

Choose $t_i$ inside $I_i$ away from all pairwise crossing abscissae. At this one abscissa all the surviving segments of row $i$ have heights in the same open gap of the sample. They therefore enter the same open trapezoid of the vertical decomposition, which erects vertical walls at sample crossings up and down to the next boundary. Assign the entire surviving row to this trapezoid. Other parts of its segments can lie elsewhere.

There are $O(s^2)$ trapezoids. Two boundary lines and two crossing abscissae, allowing infinite bounds, give only $(2n)^{O(1)}$ candidates. A candidate whose interior meets $b$ lines occurs with probability at most $\exp(-sb/n)$, since all those lines must be missed. A union bound gives the required simultaneous load bound with probability at least $3/4$. Markov's inequality gives a simultaneous choice with the claimed deletion bound. Every assigned label meets the open cell at the chosen abscissa. Retain the assignment upon restoring the original coordinates. $\square$

**Corollary 2.** We may discard rows retaining fewer than half their original labels, at most doubling the loss. A cell using $b$ labels has at most $\binom b2$ rows of size at least two, since no pair can belong to two different rows.
