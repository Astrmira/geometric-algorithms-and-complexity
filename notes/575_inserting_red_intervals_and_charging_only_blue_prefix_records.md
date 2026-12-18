# 575　逐条加入红间隔，只收蓝间隔上的前缀纪录

2026-12-18 · [English proof](#english) · [单向切口](203_one_sided_slits_and_nested_rectangular_grids.md#result) · [撤线计费](226_thinning_closed_polygons_below_a_fixed_roof.md#sweep) · [空间填充](204_nested_roofs_for_exact_spatial_subdivisions.md#step)

<a id="main"></a>

## 1　可以逐段指定先后次序

取 [193 第 2 节](193_filling_rectangular_patches_and_exact_cuttings.md#grid) 的红蓝图册和四角上壳。原底格为凸多边形，有凸下界。红边是格界，蓝边为局部凹上界的真折棱。写 $A$ 为一加特殊角出现次数。按 [192](192_rectangular_patches_in_two_overlaid_subdivisions.md#result) 取出全部含特殊角或非四边形的面，边数之和 $O(A)$。余下好面区沿边界切开，边界顶点称缺口，各扇区分别记。还可预先指定普通横穿为缺口，计入 $A$，此时将它周围全部边按下文切口规则处理，**不删除**其四个角。

在好面区沿同色直线走到缺口就停。两边都有好面的极大开段称为间隔，按颜色分成红、蓝两类。间隔的内部没有缺口，端点是缺口。因普通点直通，投影严格前进，内部不会成环，红蓝各只有 $O(A)$ 个间隔。每个开部的横穿是一对间隔的交点，同一对至多交一次。

给所有红间隔一个全序 $\pi$。每条蓝间隔按两个方向分别列出其开部遇到的红间隔，得到有向表族 $\mathcal W$，空表省去。对一张表 $W=(e_1,\ldots,e_d)$，定义
$$
           R_\pi(W)=\#\{j:\ \pi(e_j)=\min_{1\le i\le j}\pi(e_i)\}.
$$
每条间隔独立排位。即使两个红间隔在同一堵墙上，跨过缺口后也可用不同的排位。

**定理 1。** 这端取出的四面体数和各原底格最后的仿射片数合计可做到
$$
                  O\left(A+\sum_{W\in\mathcal W}R_\pi(W)\right). \tag{1}
$$
各格内最后的上界凹，不低于原凸下界。对三维一般位置输入，两端可各自排位，$A$ 的原始合计为 $O(N)$，其中 $N=1+n^2+m$。将两端表放在一起，(1) 加 $O(N)$ 也界住零冲突分割数 $\tau_0$。这是确定次序的充分上界。

<a id="schedule"></a>

## 2　从全部蓝缝走向全部红缝

始终切开原边界。红间隔依次整条加入。每个时刻，从每个缺口沿每个可用的内部蓝方向直走，到下一个缺口或第一条已加入的红间隔为止。起点处即使已有红线也先走一步。蓝切口取这些射线的并。于是红切口单调增加，蓝切口单调减小。

每个时刻得到 $O(A)$ 只完整交叉块。事实上在缺口处所有蓝方向已切开，扇区至多含相邻两角。在其他切口端点有整条红线通过。故 [192 的展开论证](192_rectangular_patches_in_two_overlaid_subdivisions.md#develop) 给出凸四边形块和两组完整直弦。块角只在缺口和蓝射线终点处，数目为 $O(A)$。这也解释了为何允许在缺口处给一条红直线重新排位。

开始时每块只含一条蓝带，原上界仿射。终了每块只含一条红带。下面计算中途改变的块。

<a id="record"></a>

## 3　先拆分，再合并

加入一条红间隔 $e$。先保留全部旧蓝切口并切出 $e$，再撤掉现在不用的蓝切口。令 $a$ 为新红缝穿过的旧块数，$b$ 为第二步撤去的整条公共蓝侧边数。

在每只旧块内，$e$ 的开部若进入就沿完整红弦横穿。$e$ 内部没有缺口，也不遇旧红缝。在两个连续所穿块之间，它遇到一条旧蓝切口。那里的某条蓝射线在加入前已经到达 $e$，故在这条有向表的相应前缀里，$e$ 先于其余所有项加入。这给出一次纪录。每次交点只用一次，所以
$$
                      a\le 1+\#\{\text{这一步的纪录}\}.
$$
即使相反方向的蓝射线仍覆盖一段，致使蓝缝没有缩短，纪录仍可用于这次拆分。

全部红间隔现已按新状态切好。在每只新块内部，共同细分只多出旧蓝切口。它们贯穿新块，因为只可能在缺口或已留红缝处停止。可以依次撤掉，沿整条公共蓝侧边两两合并。故若块数由 $p$ 变为 $p'$，有
$$
                         p'=p+a-b .
$$
**只在全过程求和**，得到 $\sum b\le p_{\rm start}+\sum a$。不要求一条蓝射线在一次缩短时只消失一个小边，也不重复计入没变过的块。

<a id="height"></a>

## 4　切口次序与高度次序

每只块的当前高度取原上界在四角的上凸壳。红弦拆分时新角在旧蓝侧上，旧高度在那里等于原值。蓝侧合并时两块在公共侧等于原高度，且两侧都不超过原局部凹上界，拼接后仍凹。两种操作的新四角上壳均不高于旧高度。每一红带的四角在块的两条蓝外侧上，按 [193 第 3 节](193_filling_rectangular_patches_and_exact_cuttings.md#chord) 始终压得住该原格的凸下界。每次拆分或合并只涉及常数片，付常数只四面体。保留下来的蓝缝处在原格内仍可凹地接回。加上例外面和终态各块即得 (1)。

两端相继操作时，第二次翻转后以第一次得到的格内凹上界的负值作凸下界。剩余各凸格按约束数取锥，依 193 第 5 节总费用如上。$\square$

若均匀随机排列，则长 $d$ 的表期望有 $\sum_{j=1}^d1/j\le 1+\ln d$ 次纪录。因此可以按每条**蓝间隔**的实际长度单独付对数。后续会按同一对真实标签汇总，也会使用非均匀排列。

<a id="english"></a>

## English proof

Use the two-colour atlas and the convex floors of Note 193 before triangulating the projected cells. Red edges are cell sides and blue edges are genuine folds. Let $A$ be one plus the number of special angle incidences. Set aside faces with a special corner and all nonquadrilaterals, of total size $O(A)$ by Note 192. Treat boundary vertices of the remaining good faces as notches, separating sectors. Additional ordinary crossings can be declared notches at unit cost without discarding their faces.

In each colour, follow internal edges straight between notches. The resulting open intervals have good faces on both sides. They cannot close up because their projections advance strictly on a line. There are $O(A)$ intervals of either colour, and two opposite-colour intervals cross at most once. For each blue interval, list the red intervals crossing its interior in both orders, omitting empty lists. Call the resulting family $\mathcal W$. Give red intervals distinct priorities $\pi$, allowing separate priorities after a notch on the same wall. Let $R_\pi(W)$ count left-to-right minima of the priorities on $W$.

**Theorem.** The total cost of lowering the roof and counting the final affine pieces in the original cells is
$$
                      O\left(A+\sum_{W\in\mathcal W}R_\pi(W)\right).
$$
The new roof is concave in each cell and dominates its convex floor. For the two ends of a generic spatial input, use independent orders. The original $A$ totals $O(N)$ with $N=1+n^2+m$, and adding $O(N)$ to the combined bound suffices for the exact subdivision.

**Proof.** Keep the exterior seams. Insert entire red intervals in order. At each stage extend blue slits from all notches to the next notch or the first inserted red interval, ignoring a red cut at the starting point. Take the union of these extensions. Red cuts grow and blue cuts shrink. At notches all blue directions are cut. Elsewhere a slit can end only on a full red cut. By the development argument in Note 192 every component is a complete quadrangular grid. Corners occur only at notches and slit ends, so each stage has $O(A)$ blocks. Initially each has one blue strip. Finally each has one red strip.

Insert one red interval while keeping all old blue slits. It splits each visited block along a full chord. Every transition between consecutive visited blocks crosses an old blue slit reached by an oriented extension. The inserted interval comes first in the corresponding prefix, even if the opposite extension will keep the slit covered. Distinct transitions use distinct crossings. The number $a$ of splits is at most one plus the number of new records. Inside a new block the common refinement has only old blue cuts, all spanning the block since they end only at notches or retained red cuts. Remove them by $b$ pairwise merges along full blue sides. The block count changes by $a-b$, whence $\sum b\le p_{\rm start}+\sum a$ over the entire process.

Use the upper hull of the four original lifted corners. On splitting, new corners lie on the old blue sides where the height is unchanged. On merging, both heights agree with the original roof on the common side and lie below it, so their union remains concave. Thus each operation only lowers heights. In each red strip the four corners lie on the two outer blue sides, giving the floor comparison of Note 193. Each change costs constantly many tetrahedra and untouched blocks cost nothing. Retained blue seams preserve concavity within each original cell. Include the exceptional faces and final pieces. For the second end use the negative of the first modified roof as convex floor, then cone the remaining convex cells as in Note 193. $\square$

A uniform random order charges a list of length $d$ an expected $\sum_{j=1}^d1/j\le1+\ln d$ records.
