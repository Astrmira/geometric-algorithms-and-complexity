# 507　把底链中途变短的区块代回两层填充

2026-12-18 · [English proof](#english) · [全轮记录](471_persistent_fixed_edges_in_the_two_star_reductions.md#records) · [固定底链](472_a_synchronized_run_bound_for_actual_surface_fillings.md#main) · [下降区块](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#main) · [上升区块](506_shortcuts_of_a_rising_fan_cancel_the_entire_ear_history.md#main)

<a id="main"></a>

## 1　新造的边和固定耳片也可以一起使用

完全采用 471 的两份实际删星填充，取 [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) 的 $M,P,s,\beta,Y$ 及参数
$$
                 L=\log_2(2+Y/M),\qquad
                 W=1+\log^*(2+L),\qquad \lambda=\max(2,L).
$$
两种颜色分别按实际时间读。选取若干互不重复使用原四面体的区块，包括可退化的取锥。每块可以是 472 的固定底链块，也可以是下列两种。

* 蓝图上取 505 的下降块。原扇形在同一扇心旁连续，张角小于 $\pi$。每次换成同一只新扇形，并在被跳过的固定底点间留下全部固定耳片。首末初始边一直保留。
* 红图上取 506 的上升块。每一态在当前扇心旁的扇形连续，张角小于 $\pi$，首末两个扇形满足支撑。中途可以只有升高而不更换顶点。始终保留首末底点。每次更换时子列与耳片的要求同前。

底点必须是 471 中两端高度不变的固定点。要求每次从旧星心向本块的新扇形和本次耳片所作的锥都属于所选填充，未选择的区域原样保留。区块可以只取完整星的一部分。固定耳片一旦出现一直保留。只要在不同颜色和区块间不重复取锥，无需最后边界网格相合。

<a id="bound"></a>

## 2　替换后的费用

记 $U$ 为 471 定理 2 的记录中未选入区块的数目。定义
$$
  T=U+\sum_{\text{固定块}}\min\{br,b+r^3\}
       +\sum_{\text{蓝块}}\min\{\textstyle\sum_{i<r}|S_i|,b+r^3\}
       +\sum_{\text{红块}}\min\{b'r,b'+r^3\}.
$$
$b$ 是初始边数，$b'$ 是末态边数，$r$ 只数块内步骤。各记号逐块取值。

**推论 1。** 两层之间的正厚部分可用下列数量的四面体填满：
$$
                      O\left(M+(s+\beta)L+\min\{P W,T\}\right).
$$

**证明。** 蓝色初态扇面和末态扇面的支撑来自当时整个蓝图在内点的局部凹性。若在边界，在所选凸角内的足够小邻域取支撑，沿各辐条延长。插入耳片的公共边是曲面内边，后续局部凹性给出 505 需要的所有父子比较。旧心和新片的比较由 [471 §2](471_persistent_fixed_edges_in_the_two_star_reductions.md#rays) 给出。红色在删星后得到同一只星内的连续扇形时，支撑可在凸角内同样检查。若任一端只经过纯升高，须另验支撑，或将端部拆出。红图的新高度在旧星上局部凹，沿从旧心至新片一般内点的线段凹，因此把新片的仿射式延到旧心，得到至少为旧心高度的值。纯升高也满足这个方向。于是 505、506 可分别使用。

这些块同时吸收了一些新底边第一次出现的取锥和全固定三角形第一次出现的取锥。两类本就包括在 471 的 $O(M)$ 项中，余下未选取的非记录部分仍可用同一上界。满维部分按各块所占的同一空间并替换，开内部不相交。低维接触允许不同剖分。未选记录逐只计费。终态两图保持不变，按 [472 §3](472_a_synchronized_run_bound_for_actual_surface_fillings.md#finish) 的估计再用 $O(M+(s+\beta)L)$。另外独立使用 [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main) 取两者中较小的界即可。$\square$

若余下记录 $O(M)$，且所选区块的初始边数和与 $r^3$ 之和均为 $O(M)$，就能把边界项消去。此处不要求每次变更时所有底边都保留。一般输入的上述分组仍未证明存在。即使分组成功，还需处理 $s+\beta$ 以及任意冲突门槛，才能用于第 7 问的完整上界。

<a id="english"></a>

## English proof

Use the actual two star-removal fillings of [471](471_persistent_fixed_edges_in_the_two_star_reductions.md#english), with $M,P,s,\beta,Y$ of [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#english), $L=\log_2(2+Y/M)$, $W=1+\log^*(2+L)$ and $\lambda=\max(2,L)$. Read each color in actual time. Take blocks that do not reuse any cones, including degenerate ones. Allow [472](472_a_synchronized_run_bound_for_actual_surface_fillings.md#english) fixed chains and the following additional blocks.

For blue use descending blocks as in [505](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#english). The initial fan is consecutive with angle less than $\pi$. Each step passes to a consecutive fan and retains all fixed ears between skipped nodes. The two original end edges persist. For red use [506](506_shortcuts_of_a_rising_fan_cancel_the_entire_ear_history.md#english) rising blocks. Each current fan is consecutive with angle less than $\pi$ and the initial and final fans satisfy support. Pure raises are allowed. The end base vertices persist. The nesting and ear requirements at changes are as before. Base points are fixed vertices of 471. All cones on each new fan and its newly formed ears have to belong to the selected part of the filling. A block can use part of a star. Fixed ears persist.

Let $U$ count unselected records of Theorem 2 of 471. Put
$$
 T=U+\sum_{\rm fixed}\min\{br,b+r^3\}
       +\sum_{\rm blue}\min\{\textstyle\sum_{i<r}|S_i|,b+r^3\}
       +\sum_{\rm red}\min\{b'r,b'+r^3\},
$$
using initial edge count $b$, final edge count $b'$ and number of steps $r$ per block. Then the filling bound is
$$
                    O\big(M+(s+\beta)L+\min\{P W,T\}\big).
$$

Indeed the blue supports at both ends follow from local concavity at the center, extending the comparison along the spokes. At a boundary center use the small convex sector. Parent-child concavity holds across all internal ear edges at all later stages. The old apex comparison is that of 471. Red support holds for a consecutive fan in a convex sector just produced by one retriangulation. If an end has only undergone a pure raise, check it separately or split off that part. For a new red face, along a segment from the old center to a generic interior point of that face the new graph is concave. Its face plane extended to the center is at least the old center height. Pure raises obey the same orientation.

Apply 505 and 506. Some cones used are first appearances of new fixed base edges or of all-fixed triangles. They already belong to the $O(M)$ allowance of 471, so unselected nonrecords still cost $O(M)$. Each block replaces the same spatial union and does not require a matching boundary subdivision. Count unselected records directly. The terminal graphs are unchanged and cost $O(M+(s+\beta)L)$ by 472. Take the better bound with [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#english) used separately. $\square$

Linear total initial edge counts, linear total cubes of block lengths and $U=O(M)$ suffice to remove the boundary term. Existence of this grouping in general remains open, as do control of $s+\beta$ and passage to arbitrary conflict thresholds for Problem 7.
