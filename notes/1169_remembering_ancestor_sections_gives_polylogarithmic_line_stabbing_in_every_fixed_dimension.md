# 1169　保留祖先截面后，任意固定维数的直线穿越数降至多对数

2026-12-24 UTC · [表示的唯一符号](1166_routing_a_convex_hull_query_through_two_separator_sections.md#unique) · [外部次序](1167_a_single_order_of_removing_inequalities_changes_every_line_interval_only_logarithmically_often.md#main) · [内部与内外的归纳](1168_polynomial_size_simplicial_partitions_with_arbitrarily_small_power_line_stabbing_in_every_fixed_dimension.md#induction) · [English proof](#english)

<a id="main"></a>

## 1　结论

**定理 1。** 对固定 $d$，有常数 $a_d,b_d$。每一只有 $n$ 张面的紧凸 $d$ 维多胞体都可剖成内部不交的闭满维单形，满足
$$
     \#\Delta\le C_d(2+n)^{a_d},\qquad
     \sup_{L\ \text{直线}}\#\{\Delta:L\cap\Delta^\circ\ne\varnothing\}
                       \le C_d\log^{b_d}(2+n).                     \tag{1}
$$
允许新增顶点，不要求共形。给定外包单形时，可同时划分外部，仍满足 (1)。

同样，对至多 $m$ 只紧凸多胞体的共同凸包，在任意固定单形 $W$ 内可作内外判别。用每一分量的不等式条数上界 $N\ge 2$ 代替 $2+n$，各常数可依赖 $m,d$。这加强了 1168。需要改动的是同一条直线在整个内部递归树中所见的结点数。

<a id="memory"></a>

## 2　用根结点的两个端点

沿用 1168 的权重、内部优先归纳以及记号 $K=J(A,B)$。在一次同权内部递归中只切 $A$，固定 $B$。在 1168 式 (2) 固定 $t=4$，使沿路径的深度 $D=O_d(\log N)$。令 $A_u$ 是当前结点 $u$ 的闭格，等于根的 $A$ 按路径上的各个符号取闭半空间的交。所有这些格在 $\operatorname{aff}A$ 内均满维。

本结点取原定的常数张新分界。**对 1166 式 (1) 的判别，将路径上全部祖先的分界也加入本结点的表。** 用的都是当前截面 $A_u\cap H$。祖先的面即使已不再作为 $A_u$ 的必要不等式也一并测试。空截面可略。分界不包含 $\operatorname{aff}A$，所以截面维数仍严格下降。只增加 $O_d((1+D)^2)$ 份低权判别。子格仍由新分界分出，分支数没有改变。

**引理 2。** 给定一条直线，按最终开块确有到访计，在同一次同权内部递归的每一深度至多有两个结点有贡献。这里也计其下有贡献的祖先。

**证明。** 对根凸包和直线的整个交段取一次两端表示。作 1166 第 3 节的插值，得到随参数 $z\in[0,1]$ 的表示
$$
       x(z)=t(z)a(z)+(1-t(z))b(z).
$$
空交段无事可做。$t(z)=0$ 的点已经在 $B$ 中。若一端系数为零，正系数处的岸上位置 $a(z)$ 恒定。若两端系数均正，岸上路径是单调走过一段线段，允许恒定。单点交也可用恒定表示。

设 $x(z)$ 在结点 $u$ 子树输出的一只最终开块内。若 $u$ 非根，这个点在每个真祖先处都通过了全部否定判别。由根开始，用 1166 第 2 节逐步推得，**同一个根表示**的 $t(z)>0$，且 $a(z)$ 严格满足通往 $u$ 的所有分界符号。确实，在每个祖先处这个表示仍是该祖先凸包的表示，故必采用唯一的子格，不能落在分界上。

若岸上位置恒定，每层至多有一个这样的结点。否则令 $I_u$ 为根路径严格满足通往 $u$ 的所有符号的参数集，在 $[0,1]$ 中是非空的相对开区间。假如它的闭包不含 $0,1$，写其端点为 $z_-<z_+$。两个 $a(z_\pm)$ 都属于 $A_u$，各落在一张通往 $u$ 的分界上。**在 $u$ 的父结点**，这两张分界都在加长后的测试表内，且两个点均属于该父结点相应的截面。于是 $a(z)$ 属于两个截面的凸包，$x(z)$ 已在该父结点给出肯定答案，矛盾。

因此每个这样的 $I_u$ 都在闭包中触及根交段的首端或尾端。同一深度不同格的严格符号区间两两不交，并且各有正长度。每一端只能对应一个区间。这也涵盖端点本身恰在分界上的情形。$\square$

<a id="bound"></a>

## 3　直线费用、总规模与外部

写 $\lambda=\log(2+N)$。仍按 1168 归纳，设所有较低权的内外判别都有 $O(\lambda^b)$ 的直线界。这里取低权调用所需的有限多个分量数上界的最大常数。遇到常数规模的 $A_u$ 时，改用其顶点作单点分量，也在这一范围内。

在一条直线上，各个开交格的区间数按各份判别的区间端点相加。引理 2 只需计 $O(\lambda)$ 个结点，每个结点只用 $O(\lambda^2)$ 次低权判别。因此直线在最终单形化前至多遇 $O(\lambda^{b+3})$ 只开凸块。若某些墙包含该直线，仍仅对实际存在的开交区间取端点。对任何两个不同开块，或它们在某个共同结点的判别单形中已分离，或它们根本不同时贡献。没有额外延伸墙。

每条路径上总共至多 $O(\lambda^3)$ 份判别，每份对某只开块只贡献一只单形的面。对闭包作旗标单形化，费用是 $\lambda^{O_d(1)}$。例如 $O(\lambda^3)$ 道不等式在固定维数至多给 $O_d(\lambda^{3d})$ 个非空面，逐维取旗标可用指数 $3d^2$。故本权内部界仍为多对数。常数分支、对数深度、每结点多对数份低权调用，给出多项式张支撑面。按 1168 第 4 节以全排列满维室数上界最终开块数，得到多项式总规模。

外部完全沿用 1167 与 1168 第 5 节。每步的新增层由一次同权内部划分减去一个低权凸包。对直线只计 $O(\lambda)$ 个确有变化的层，两个划分的交区间仍按端点相加，每只交块面数有常数界。因而从权 $w-1$ 到 $w$，内外一起可将直线指数增加 $4+3d^2$。权零只需常数。初始内部、各层差及最终外部的闭包给出所需覆盖。$\square$

<a id="sections"></a>

## 4　任意截面的同层计数

只看同权递归的结点数时还有一般形式。设 $K\cap L$ 是任意仿射截面，有 $v$ 个顶点。把判别扩为至多 $1+\dim A$ 张分界的版本，归纳权的底数相应换为 $d+2$。每一层至多 $v$ 个结点贡献。

对截面顶点在根固定表示，取正系数的岸上点之凸包 $U$。在第 2 节的论证中，每个有贡献的非根结点 $u$ 都有一个 $a\in U$ 满足路径的所有严格符号。若所选岸上点中没有一个满足这些严格符号，$U\cap A_u$ 的所有顶点都在路径分界上。按 1166 第 4 节，$a$ 可由至多 $1+\dim A$ 个这样的分界点表示。它们全在父结点的加长测试表中，矛盾。故每个贡献结点都能指派给一个严格满足其路径符号的所选岸上点，同层不能重复。

这个计数只控制同权路径。对高维截面，低权辅助凸包的截面会产生新的顶点，各份划分在截面上的共同细分也不能直接按区间端点相加。故 (1) 本身没有给出手册第 7 问所需的全部高维穿越界。

<a id="english"></a>

## English proof

Keep the constant branching of Note 1168, taking $t=4$. At each internal node add all separators of its ancestors to the list used in the two-section tests. Take sections of the **current** component. The tests still have smaller weight and their number per node is quadratic in the depth.

On any line fix representations of the two endpoints of its intersection with the root join, once for the entire recursion on the varying component. Interpolate in perspective coordinates. At a point of an output open block every negative ancestor forces this very representation to satisfy all strict signs leading to the current node. The parameters satisfying these signs form an interval. If its closure avoids both original endpoints, its two ends are on path separators. Both sections were tested at the parent, and the varying point is a convex combination of points in these two sections. The parent would have answered positively. Thus the disjoint strict intervals of all visited nodes at the same depth touch one or the other original endpoint in their closures. There are at most two. Constant perspective paths satisfy the same bound.

Only logarithmically many nodes contribute to a line. The endpoints of their lower-weight decision intervals add. Each final block has at most cubically logarithmically many walls, hence costs a polylogarithmic factor to triangulate. Polynomially many supporting planes bound the total number of blocks by the size of their arrangement. The outer deletion order of Note 1167 incurs only another logarithmic factor. This proves (1) with Steiner points and without face-to-face requirements. For a higher-dimensional section the analogous node count follows by fixing representations of its vertices and testing up to $1+\dim A$ path sections, but the costs of the auxiliary sections and overlays still need separate control.
