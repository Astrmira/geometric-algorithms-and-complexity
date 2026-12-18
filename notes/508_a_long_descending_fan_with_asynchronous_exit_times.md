# 508　按位反转安排底点退出，比较两种分块的费用

2026-12-18 · [English proof](#english) · [固定底链费用](472_a_synchronized_run_bound_for_actual_surface_fillings.md#main) · [可缩短的底链](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#main)

<a id="main"></a>

## 1　退出时刻可以任意指定

给整数 $r,p\ge1$，置 $b=2p+2$。对 $j=1,\ldots,p$，指定时刻 $d_j\in\{1,\ldots,r\}$。构造一份满足 505 的下降块，在第 $d_j$ 次变更时删去 $B_{2j}$，其余底点不删。每步使用不同的扇心，且所有新片与旧心取锥均有正体积。

令 $x_i=i/(p+1)-1,\ \bar B_i=(x_i,x_i^2)$，水平扇心为 $a=(0,2)$，令
$$
                    A_t=(0,2,Z_t),\qquad Z_t=r+1-t
                         \qquad (0\le t\le r).
$$
永久底点的高度为零。记 $\ell_j$ 为 $y$ 减去过 $\bar B_{2j-1},\bar B_{2j+1}$ 的弦线高度。取
$$
                z(B_{2j})=
        (Z_{d_j}+1/2)\,\ell_j(\bar B_{2j})/\ell_j(a)<0.            \tag{1}
$$
凸多边形依次为 $a,\bar B_0,\ldots,\bar B_b$，在 $a$ 处张角小于 $\pi$。第 $t$ 态保留 $d_j>t$ 的活动底点和全部永久底点。每次只补互不嵌套的一层耳片。

<a id="verify"></a>

## 2　逐条边核对凹性

活动底点 $B_{2j}$ 与两邻点的平面在 $a$ 处取 $Z_{d_j}+1/2$，严格小于此态扇心高度。因而在该活动辐条两侧局部凹。永久内部底点处，邻点高度均不大于零，通过三点的平面在 $a$ 处高度也不大于零。确实，永久底点在邻点弦的外侧，投影可用两个邻点的正系数和 $a$ 的负系数作仿射表示，见 [504 式 (1)](504_global_support_for_a_fan_and_all_its_removed_ears.md#inside)。故这些辐条也满足凹性。已补耳片处，扇心低于耳片平面，故公共弦两侧也局部凹。由凸域上线段逐边比较，每一态都是凹图，扇面支撑全链。

每次旧扇心在全部新片平面严格上方。对新扇面用 $Z_{t-1}>Z_t$，对新耳片用 $Z_{t-1}>Z_t+1/2$。每一条从 $a$ 发出的射线，以终点参数为一，旧图在射线上为仿射函数，终点与新图等高。按 [471 §2](471_persistent_fixed_edges_in_the_two_star_reductions.md#rays)，新片向旧心取锥恰好填满两图之间，开内部两两不交。这里只在变更前的扇形区域用该计算，已留下的耳片在外面。各时刻的层间也不重叠。

若要求扇心投影都不同，作整体仿射变换 $(x,y,z)\mapsto(x+\xi z,y,z)$，$\xi>0$ 取充分小的有理数。有限个严格的投影定向关系都保留。对每个面，其他点在平面上、上方或下方由有向体积和面投影定向决定，故原支撑关系及等号均保留。体积与不交性也不变。

<a id="reverse"></a>

## 3　旧的固定底链费用可以大得多

令 $r=2^k\ge2,\ p=r^3$。将 $1,\ldots,p$ 每 $r$ 项分一组，取
$$
             d_j=1+\operatorname{rev}_k((j-1)\bmod r),
$$
其中 $\operatorname{rev}_k$ 反转恰好 $k$ 个二进位。用 505 一整块的费用为 $O(p+r^3)=O(p)$。

现在只对从一步的开头到结尾一直存在的底边记一次扇心变更。使用 472 式 (1) 的**数值费用**，即每份未分组的记录付一，每组 $l$ 条相接不变的底边、连续 $h$ 步共同变更，付 $\min\{lh,l+h^3\}$。这里扇心每步都变且投影都不同。任何这样的分组，包括全不分组，费用都至少为
$$
                              \Omega(p r^{3/4}).                  \tag{2}
$$

**证明。** 任意连续 $h$ 步包含一个长度 $s>h/4$ 的对齐二进区间。这里将步号减一，用从零开始的对齐区间。可取不超过 $h/2$ 的最大二的整数次幂，$h=1$ 直接取一。相应退出下标 $j$ 按位反转构成模 $r/s$ 的一个剩余类。因此每 $r/s$ 个连续位置中就有一个底点在这 $h$ 步内退出。这一位置原来的两条边都不能贯穿全段，新的弦也不能贯穿。故每组满足 $l=O(r/h)$，计入首末端边只多常数。

每份组内记录的平均费用为
$$
       \min\{1,1/h+h^2/l\}\ \ge\
                       \min\{1,1/h+c h^3/r\}\gg r^{-1/4}.
$$
按 $h\le r^{1/4}$ 与否分别用两项。全退后仍有 $p+2$ 条边，每步结束时至少有这么多条边，其中只有 $p/r$ 条是当步新添的弦。因此每步有至少 $p/2$ 条边从头到尾一直存在。合计有 $\Omega(pr)$ 份记录，得到 (2)。$\square$

这里比较的是同一局部换心表上两种分组公式的值。没有把 (2) 当作几何填充的下界。也未要求该例来自某个给定全局删星次序或手册的三维三角形输入。

<a id="english"></a>

## English proof

For integers $r,p\ge1$ put $b=2p+2$ and prescribe any $d_j\in\{1,\ldots,r\}$ for $1\le j\le p$. A descending block of [505](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#english) removes $B_{2j}$ at step $d_j$, keeping all other points. All new cones have positive volume.

Put $x_i=i/(p+1)-1$, $\bar B_i=(x_i,x_i^2)$, $a=(0,2)$, $A_t=(0,2,Z_t)$ and $Z_t=r+1-t$ for $0\le t\le r$. Permanent points have height zero. Let $\ell_j$ be $y$ minus the chord line through $\bar B_{2j-1},\bar B_{2j+1}$. Set
$$
                   z(B_{2j})=(Z_{d_j}+1/2)
                                 \ell_j(\bar B_{2j})/\ell_j(a)<0 .
$$
The polygon $a,\bar B_0,\ldots,\bar B_b$ is convex with angle less than $\pi$ at $a$. At stage $t$ retain the permanent points and those with $d_j>t$. Only one layer of independent ears is needed.

At each still active even point the plane of the consecutive triple has height $Z_{d_j}+1/2<Z_t$ at $a$. At an internal permanent point the analogous height is nonpositive. Indeed, that point has height zero, the neighboring heights are nonpositive, and in projection it is an affine combination with positive coefficients on the neighbors and a negative coefficient on $a$, as in [504](504_global_support_for_a_fan_and_all_its_removed_ears.md#english). These are precisely the concavity tests on the spokes. For a removed even point the current apex is below its ear plane, giving concavity across the chord as well. Concavity along segments in the convex domain now gives global support.

The old apex is strictly above every new face, since $Z_{t-1}>Z_t+1/2$. On the previous fan domain the old height is affine along each ray from $a$ and coincides with the new height at its endpoint. By the ray argument of [471](471_persistent_fixed_edges_in_the_two_star_reductions.md#english), coning the new pieces to the old apex fills the layer without interior overlap. Earlier ears are outside this fan. The layers are also interior-disjoint. Apply a common shear $(x,y,z)\mapsto(x+\xi z,y,z)$ with a sufficiently small positive rational $\xi$ to make apex projections distinct. All strict projected orientations persist. The signs relative to face planes, including equality, follow from those orientations and signed volumes. Interior disjointness is preserved.

Take $r=2^k\ge2$, $p=r^3$, and $d_j=1+\operatorname{rev}_k((j-1)\bmod r)$ by reversing exactly $k$ binary digits. The single-block cost of 505 is $O(p)$. For comparison count records on edges present at both ends of a step. In the numerical expression of [472](472_a_synchronized_run_bound_for_actual_surface_fillings.md#english), a block of $l$ consecutive unchanged edges over $h$ successive steps costs $\min\{lh,l+h^3\}$, and an ungrouped record costs one. Every such grouping costs $\Omega(p r^{3/4})$.

Indeed every interval of $h$ steps, numbered from zero, contains an aligned dyadic interval of length $s>h/4$. Take the largest power of two at most $h/2$, or one for $h=1$. The corresponding removals form one residue class modulo $r/s$. At each such position neither the old pair of edges nor the new chord survives the full time interval. Thus $l=O(r/h)$ including the two end edges. Average cost per record in a block is at least
$$
           \min\{1,1/h+c h^3/r\}\gg r^{-1/4}
$$
by splitting at $h=r^{1/4}$. At each step at least $p+2$ edges remain at its end, only $p/r$ of them new. Hence there are $\Omega(pr)$ records, as desired. $\square$

This lower bound compares grouping expressions on a local fan table. It is neither a lower bound on geometric filling size nor a realization by a specific global deletion sequence or original triangle input.
