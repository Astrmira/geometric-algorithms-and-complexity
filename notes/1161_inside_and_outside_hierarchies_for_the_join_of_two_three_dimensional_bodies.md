# 1161　先比较内部与外部，再对两张三维面的凸包作真正不重叠的划分

2026-12-24 UTC · [两套删角的覆盖](1160_simultaneous_cap_changes_on_two_three_dimensional_faces_in_four_space.md#main) · [三维分层](1150_linear_size_tetrahedra_with_logarithmic_line_stabbing_inside_a_convex_polytope.md#delete) · [English proof](#english)

<a id="main"></a>

## 1　一个既能填里侧也能填外侧的结论

记 $J(A,B)=\operatorname{conv}(A\cup B)$。给定四维紧大单形 $W$。说一份 $W$ 的闭单形划分判别一个集合 $K$，指每只单形的开内部都在 $K$ 内或都在其外。边界点不要求单独占一格，所有单形的内部两两不交。

**定理 1。** 给四维空间内两只三维凸多胞体 $A,B$，分别有 $a,b$ 个顶点。有一份判别 $J(A,B)$ 的划分，满足
$$
\begin{aligned}
   \text{单形数}&\le (2+a+b)^{C},\\
   \#\{\Delta:\Delta^\circ\cap L\ne\varnothing\}
                  &\le C\log(2+a)\log(2+b)
                                     \quad\text{对每条直线 }L.    \tag{1}
\end{aligned}
$$
$C$ 是绝对常数。这里保留多项式规模，不主张 1160 的 $O(ab)$ 规模。若 $W$ 包住整个凸包，取开部在其内的单形就给出凸包自身的划分（假定凸包满维）。

<a id="outer"></a>

## 2　三维凸体也有向外的删角层次

在三维凸体 $A$ 的仿射包内取内点为原点，以下只在该空间取极。对极体 $P=A^*$ 的顶点作 1150 的低度独立集删除。保住常数只顶点使其凸包包含原点为内点。例如在 $P$ 内取包住原点的小四面体，将四个点各表示为至多四只顶点的凸组合，保留所用顶点。大于等于 64 个顶点时度至多 11 的点至少占一半，扣掉至多 16 个保护点后仍能按固定比例删除。余下常数个顶点时停止。由三维 Euler 公式，初始极体顶点数为 $O(a)$。

取极得到从 $A$ 向外扩张的 $O(\log(2+a))$ 层，每层之差也是相对开且互不相交的常复杂度角的并。具体地，设极体一层保留 $P'$，删除独立集 $I$。对 $x\in(P')^*\setminus P^*$，满足 $u\cdot x>1$ 的旧顶点全在 $I$，且沿棱上升得到连通性，故只有一个 $u$。这一角由
$$
                  u\cdot x>1,\qquad
             w\cdot x\le1\quad\text{对 }w\in N_P(u)               \tag{2}
$$
给出。若另有一位超过 1，从它到 $u$ 的高值顶点连通路上就有超过 1 的邻点。连通性可先稍扰动线性函数而保持所选阈值以上的顶点集不变，或用最高面的连通性。故 (2) 确有常数复杂度。闭角与小体的交也有常数复杂度。外扩到最后得到常复杂度的有界大体。

连同 1150 的内缩层次，可以从一只小体逐层扩张到 $A$，再扩到一只大体。每一步 $A_-\subset A_+$，差为互不相交的相对开角 $U$ 的并，$\bar U$ 与 $D_U=\bar U\cap A_-$ 都是常数个常复杂度闭凸块的并。层数对数，所有层的角数之和为 $O(a)$。同样结论适用于 $B$。

<a id="difference"></a>

## 3　只改变一岸时，差集按角严格分开

取任意固定的非空凸体 $B$。令
$$
             M=J(A_+,B)\setminus J(A_-,B).
$$
对 $x\in M$，把它写为 $x=t u+(1-t)v$，其中 $u\in A_+$、$v\in B$、$0<t\le1$。所有表示的 $u$ 必在同一角 $U$ 中。与 1160 相同，对 $(t,tu,(1-t)v)$ 作线性插值，$u$ 不能进入 $A_-$。沿 $M$ 内的任一线段，所用角也不变。

用 $[P,B]$ 表示两岸本身及它们之间的所有线段，$P$ 可非凸。该角在 $M$ 中的部分精确为
$$
                    [\bar U,B]\setminus[D_U,B].                 \tag{3}
$$
右边的点有用闭角的表示。若还能用 $A_-$ 表示，插值第一次离开角时该侧落在 $D_U$，或 $t$ 降为零，后一情形已在 $B$。反向包含直接。每个 $[P,B]$ 都是对 $P$ 的常数个凸块 $D$ 取 $J(D,B)$ 的并。由于同一条直线遇 $M$ 至多两个区间，至多需要其中两只角。

<a id="fixed"></a>

## 4　先让一岸很小

若 $D$ 是常复杂度非空闭凸块，判别 $J(D,B)$ 只需 $O(b)$ 只单形，每线至多穿过 $O(\log(2+b))$ 只。用第 2 节的由小到大、经过 $B$ 的完整层次。对每一步应用 (3)，变化的一岸现在是 $B$。因为另一岸 $D$ 复杂度有界，每个角只需对常数个常复杂度多胞体求布尔组合。这在固定维数可用所有支撑面的排列再作单形化，限于 $W$。最小体的凸包内部、最大体凸包的外部也只用常数只。处于 $B$ 以前的层属于内侧，之后的层属于外侧。每层一条线至多遇两处角的开部，给出对数界。

这里只取各布尔区域所含的满维开单形再取闭包。各差集和端部已分开，遗漏的低维部分由稠密性补回。若待判别的整个凸包维数不足四，在包住它的超平面上切一次就够。

<a id="overlay"></a>

## 5　用共同细分比较两个大体

现在用 $A$ 的完整层次，固定大体 $B$ 不动。在每个角的 (3) 中，只有常数个 $J(D,B)$ 需要比较，$D$ 均为常复杂度块。分别调用第 4 节，再取这些划分的共同细分，选出开部属于 (3) 的格。每个交格是常数只四维单形的交，至多给常数只新单形。沿一条直线，所有开交格都由各份开单形相交得到。其区间数至多为所用各份直线区间端点总数加一，故该角内仍只有 $O(\log(2+b))$ 次。若直线在某张墙上而未进开格，只会少计。

同一步不同角的开部不交，不同层差的开部也不交。最小体凸包及最大体凸包的外部用第 4 节判别。按第 3 节每层至多两角、层数 $O(\log(2+a))$，得到 (1)。总数量是 $O(a)$ 个角各自叠加常数份 $O(b)$ 只单形的划分，故为多项式。整个构造没有将 1160 中不可比较的层对直接叠在一起。$\square$

<a id="english"></a>

## English proof

Use both an inner and an outer hierarchy for a three-dimensional body. For the outer one remove a bounded-degree independent set in the polar while keeping the origin in the interior. A point newly admitted by relaxation violates exactly one deleted inequality, by connectivity of the upper part of the polar graph. The neighbours of that vertex suffice to describe its cap. Both hierarchies have logarithmic depth, linear total cap count and bounded local complexity.

Change only one shore of the join at a time. Each line meets a difference of two nested joins in at most two intervals. Perspective interpolation assigns each interval to a single cap, with the exact formula (3). With a fixed bounded-complexity other shore this gives a linear-size decision partition, inside and outside, of logarithmic stabbing number. For two large shores, each cap now requires a Boolean combination of constantly many such decisions. Intersect their partitions. Along a line the interval counts add. Across all levels this gives (1), with disjoint open interiors and polynomial total size.
