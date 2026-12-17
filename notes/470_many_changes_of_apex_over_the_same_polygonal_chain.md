# 470　一排底边连续换扇心，可以把乘积费用分开

2026-12-18 · [English proof](#english) · [两凸体与少数侧片](469_separating_a_few_side_patches_between_convex_bodies.md#main) · [边界的迭代对数](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)

<a id="main"></a>

## 1　两条折线之间

给空间折线 $B_0,\ldots,B_b$ 和 $A_0,\ldots,A_r$，$b,r\ge1$，取第三坐标作高度。记 $\bar p$ 为平面投影。假设每个 $\bar A_i$ 都在每条有向边 $\bar B_j\bar B_{j+1}$ 的严格左侧。过 $B_j,B_{j+1},A_i$ 的平面是仿射函数 $f_{ij}$ 的图。作以下假设。

1. 对每条边，扇心由低到高，即 $A_{i+1}$ 在 $f_{ij}$ 的图上或上方。
2. 首末两个扇形中，每个面支撑整条底链，即对 $i=0,r$ 及所有 $j,l$ 有 $z(B_l)\le f_{ij}(\bar B_l)$。
3. $br$ 个凸包
   $$
                      [A_i,A_{i+1},B_j,B_{j+1}]
                            \quad(0\le i<r,\ 0\le j<b)
   $$
   中的满维者内部两两不交。记这些满维者的并为 $J$。

**定理 1。** 允许附加点且不要求公共面上的剖分相合。$J$ 有内点不交的填充，四面体数为
$$
                        \boxed{O(\min\{br,\ b+r^3\}).}            \tag{1}
$$
不需要中间扇形的各面支撑整条折线。在 $r\le b^{1/3}$ 时，一个长底链不再每次换扇心都付一次。扇心不必在同一竖线上。

<a id="boundary"></a>

## 2　确认哪些面会在外面

若全部凸包退化则结论显然。一般情形下，$\partial J$ 包含在以下四批三角形的并中：
$$
 [A_0,B_j,B_{j+1}],\quad [A_r,B_j,B_{j+1}],\quad
 [A_i,A_{i+1},B_0],\quad [A_i,A_{i+1},B_b].                      \tag{2}
$$
给所有四面体以上述顶点顺序。由严格左侧和条件 1，所有非零体积的符号一致。每个内部小面按相邻下标出现两次，符号相反。退化四面体也可以参加这个相消。事实上对任意光滑向量场，四个面的定向通量之和等于体积分，取极限可见退化时和为零。因非退化者的开内部不交，得到的边界通量正是 $J$ 的边界通量，至多差整体符号。若有边界点不在 (2)，可在避开 (2) 的邻域找到一块开边界平面，用支撑在其附近的向量场得矛盾。这里只用到有限个满维多面体的并，其边界为二维开片的闭包。

<a id="two"></a>

## 3　两张平面分离全部短侧

把 $f_{ij}$ 写成 $a_j+\lambda_{ij}\ell_j$。其中 $a_j$ 沿投影底边给定高度，$\ell_j$ 在底边所在直线上为零，在左侧为正。条件 1 等价于每个 $j$ 上 $\lambda_{ij}$ 随 $i$ 不减。故每个扇心对**全部底边**都满足
$$
          f_{0j}(\bar A_i)\le z(A_i)\le f_{rj}(\bar A_i).          \tag{3}
$$

取一只包含所有顶点于开内部的大盒子，用 $z\le f_{rj}$ 的全部半空间截出 $C$，再用 $z\le f_{0j}$ 的全部半空间截出 $K\subseteq C$。两多胞体的总复杂度是 $O(b+1)$。条件 2 和 (3) 保证所有顶点都在 $C$ 内，且 $B_l,A_0$ 在 $K$ 内。因此 (2) 的第二批在 $\partial C$，第一批在 $\partial K$。每只满维四面体都在 $z\ge f_{0j}$ 一侧，故 $J$ 不遇 $K^\circ$。

最后两批侧片只是 $2r$ 只三角形。它们都在 $C$ 内。含 $B_0$ 的一批全位于 $z\ge f_{0,0}$，含 $B_b$ 的一批全位于 $z\ge f_{0,b-1}$，这正是 (3) 在第一、末底边上的结论。用 [469 定理 1](469_separating_a_few_side_patches_between_convex_bodies.md#main)，只需两张分离平面，得 $O(b+r^3)$。与原来的 $br$ 取小即可。$\square$

<a id="example"></a>

## 4　一个有 $br$ 只真四面体的例子

取 $0=x_0<x_1<\cdots<x_b=1$，$0\le u_i\le1$ 任意，令
$$
              B_j=(x_j,0,-x_j^2),\qquad A_i=(u_i,1,4i).
$$
沿 $x$ 将各底点高度分段线性插值得 $g$。它凹，斜率绝对值至多二，所以条件 2 成立，条件 1 严格成立。用 $y=t$ 截每只四面体，$0<t<1$。所得是两条线段的加权和，一条是底链第 $j$ 段乘 $1-t$，另一条是第 $i$ 条扇心边乘 $t$。故总截面是映射
$$
  (x,s)\longmapsto
             \big((1-t)x+t u(s),\ (1-t)g(x)+4t s\big),
      \qquad 0\le x\le1,\quad 0\le s\le r
$$
的像，其中 $u(s)$ 对 $u_i$ 作分段线性插值。若第一坐标相同，则 $(1-t)|\Delta x|\le t|\Delta s|$，第二坐标之差绝对值至少 $2t|\Delta s|$。映射单射，参数矩形各小格的开像不重叠，条件 3 成立。故 $r=\lfloor b^{1/3}\rfloor$ 时可从 $\Theta(b^{4/3})$ 降到 $O(b)$。

**适用限制。** 若若干底边在中途退出，或相邻底边的扇心变更历史不同，则第 2 节会留下更多侧片。还须证明如何组合这样的区块才能在任意长的删点次序中线性计费。

<a id="english"></a>

## English proof

Take polygonal chains $B_0,\ldots,B_b$ and $A_0,\ldots,A_r$ in space, $b,r\ge1$, with every projected $A_i$ strictly to the left of each directed projected edge $B_jB_{j+1}$. Write $z=f_{ij}$ for the plane through $A_i,B_j,B_{j+1}$, using bars for projection. Assume the following.

1. $z(A_{i+1})\ge f_{ij}(\bar A_{i+1})$ for every step and edge.
2. For $i=0,r$, each plane supports the full base chain from above, so $z(B_l)\le f_{ij}(\bar B_l)$ for all $j,l$.
3. The full-dimensional tetrahedra $[A_i,A_{i+1},B_j,B_{j+1}]$ have disjoint interiors. Denote their union by $J$.

Then $J$ has an interior-disjoint filling by $O(\min\{br,b+r^3\})$ tetrahedra. Extra vertices are allowed. The middle fans need no supporting condition.

Orient the tetrahedra by the displayed order. All nonzero volumes have the same sign by the left-side and monotonicity assumptions. Internal indexed triangles cancel in opposite pairs. Degenerate tetrahedra may be included since the sum of oriented fluxes of a smooth vector field over their faces vanishes by continuity and the divergence theorem. By disjointness the boundary flux of $J$ is therefore supported, up to overall sign, on
$$
        [A_0,B_j,B_{j+1}],\quad [A_r,B_j,B_{j+1}],\quad
        [A_i,A_{i+1},B_0],\quad [A_i,A_{i+1},B_b].
$$
These triangles cover $\partial J$. Otherwise a small open planar boundary patch away from them would admit a test vector field with nonzero flux there.

Write $f_{ij}=a_j+\lambda_{ij}\ell_j$ with $a_j$ interpolating the base edge and $\ell_j$ vanishing on the projected edge line and positive to its left. Each $\lambda_{ij}$ is nondecreasing in $i$. Consequently
$$
             f_{0j}(\bar A_i)\le z(A_i)\le f_{rj}(\bar A_i)
$$
for every $i,j$. In a large box intersect all halfspaces $z\le f_{rj}$ to form $C$, then intersect $C$ with all $z\le f_{0j}$ to form $K$. Their complexity is $O(b+1)$. Every vertex is in $C$, and the base vertices and $A_0$ belong to $K$. The first two boundary families are on $\partial K$ and $\partial C$ respectively. Every tetrahedron with base edge $j$ lies in $z\ge f_{0j}$ and thus misses the interior of $K$. The $2r$ side triangles are in $C$. Those at $B_0$ lie in $z\ge f_{0,0}$ and those at $B_b$ in $z\ge f_{0,b-1}$. Apply [469](469_separating_a_few_side_patches_between_convex_bodies.md#english) with two separating planes, and take the smaller of this cost and $br$.

For example, take $B_j=(x_j,0,-x_j^2)$ with $0=x_0<\cdots<x_b=1$ and $A_i=(u_i,1,4i)$ with arbitrary $u_i\in[0,1]$. The interpolant $g$ of the base heights is concave and $2$-Lipschitz, which gives support and strict monotonicity. At $y=t$ for $0<t<1$ the tetrahedra are the images of the parameter grid under
$$
           (x,s)\mapsto\big((1-t)x+t u(s),\ (1-t)g(x)+4t s\big)
$$
with $u(s)$ the piecewise linear interpolant of $u_i$. Equality of first coordinates gives $(1-t)|\Delta x|\le t|\Delta s|$, forcing a difference of at least $2t|\Delta s|$ in the second coordinates. Thus the map is injective. For $r=\lfloor b^{1/3}\rfloor$ this replaces $\Theta(b^{4/3})$ nondegenerate tetrahedra by $O(b)$.

If base edges leave midway or change apices differently, the cancellation may leave many more side triangles. A general linear accounting over such histories remains open.
