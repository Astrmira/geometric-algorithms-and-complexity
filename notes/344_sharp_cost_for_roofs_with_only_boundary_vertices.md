# 344　上下两图都没有内部顶点时，按独立回路数计费的紧阶

2026-12-17 · [English proof](#english) · [位反转](216_superlinear_cover_below_a_concave_roof.md#result) · [剥离](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) · [相对同调](332_paths_between_marks_and_the_remaining_homology_rank.md#main) · [真实曲面](337_the_intrinsic_surface_of_actual_triangle_intersections.md#main)

<a id="main"></a>

## 1　孔和把手各自都能产生全部对数

取 [334](334_tilted_maxima_and_removing_interior_constraints.md#main) 中的一张连通带边界曲面。在每只三角形中投影非退化，内部为一圈平面邻域，边界按扇区记录，允许投影重叠。给定连续逐片仿射 $b\le u$，其中 $u$ 内部局部凹，沿每条下图三角形边也凹。沿曲面的整个边界要求 $b=u$。两份剖分都只用边界顶点。空间中各开体积不重叠，待填集为正厚部分的闭包。允许某些面上厚度恒为零。

记两图三角形总数为 $M'$，第一同调维数为 $\beta$，两色边内部的普通横穿数为 $X'$，重合边不算横穿。给预算
$$
                 M'\le M,\qquad \beta\le B,\qquad X'\le X ,
                 \qquad 0\le B\le M\le X .
$$
$M$ 足够大。允许任意附加点，分别考虑闭四面体覆盖和内点不交的填充。各四面体必须在待填集中。

**定理 1。** 这两个最小数各自的最坏阶均为
$$
 \boxed{\displaystyle
    \Theta\!\left(M+B\log(2+\min\{B,X/B\})\right).}             \tag{1}
$$
$B=0$ 时第二项为零。下界在以下两类中分别成立。

1. 曲面亏格为零，允许多个边界圈。
2. 曲面只有**一条**边界圈，允许多个把手。

两类中均没有内部严格极大点，连减去任意仿射函数后也没有。第一类可取一只带直裂缝的矩形，加上用于连接多个例子的平坦片。第二类的把手由额外接合的面片产生。结论关于抽象曲面，不声称用很少的真三角形就能在实际竖直间隙强制这笔费用。

<a id="upper"></a>

## 2　上界

取原下图三角形为红色凸底格，原上图为蓝色剖分。边界重合处同步分点。内部只有普通横穿，没有内部特殊点。确实，三角形开边在曲面内部或整条属于边界。内部共线重合不能在一条边的中途出现端点，因为全部端点在边界。特殊角数 $O(M)$。由 [332 式 (1)–(2)](332_paths_between_marks_and_the_remaining_homology_rank.md#main)，删去特殊点后的第一同调维数至多 $\beta$。用 [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 并在各末态红三角形上取锥，得
$$
                         O(M+B\log(2+X'/B)).
$$
任两条开边至多一次普通横穿，因为各自投影直且单射，故 $X'=O(M^2)$。对 $B>0$，
$$
             B\log(2+M^2/B)\le B\log(2+B)+2B\log(M/B).
$$
最后一项 $O(M)$。与直接用 $X$ 的结果取小即得 (1) 上界。

<a id="slits"></a>

## 3　开裂缝而不动正厚部分

取 $s=2^k\ge2$，用 [216 §§2–5](216_superlinear_cover_below_a_concave_roof.md#points) 的矩形、柱形凹上界 $u=f(y)$ 及下地形 $b$。为免与回路预算混淆，这里把该文的基数 $64$ 记为 $d$。写 $Y_t=d^{2t}$，有 $f(Y_t)=d^t$。第 $i$ 个主带 $[X_i,2X_i]$ 中的峰线为
$$
               [X_i,2X_i]\times\{Y_{t_i}\},\qquad
               t_i=1+\operatorname{rev}_k(i-1).
$$
在峰线上 $b=u$，峰线下方的本主带内 $b=d^{-t_i}y$。全部下图内部顶点就是这些峰线的端点。原外边界上也有 $b=u$。

沿这 $s$ 条互不相交的内部闭线段切开，各段的两岸分别保留，端点为角度 $2\pi$ 的裂缝尖端。每条裂缝增加一个边界圈，连通性不变，曲面仍为亏格零，$\beta=s$。下图全部顶点现都在边界。上图沿各水平折线剖开，每个 $Y_t$ 上恰有一道裂缝，加入其两端，逐条带三角化。所有顶点均在原边界或裂缝端点。每图只有 $O(s)$ 只三角形，$X'=O(s^2)$。

裂缝只经过零厚处。正厚部分及其空间闭包完全没变。故 [216 的 $sk$ 个测试点](216_superlinear_cover_below_a_concave_roof.md#count) 仍要求至少 $sk/28$ 只四面体，允许交叠。这里是把原先内部的障碍移到了曲面边界，原空间坐标和四面体限制均未改变。

<a id="handles"></a>

## 4　只留一个边界圈

在 §3 的同一片上，用一只新多边形圆盘连接每条裂缝与原底边。令 $X_i=x$，$t_i=t$。取下列三个闭矩形的并
$$
 \begin{aligned}
     &[x,2x]\times[-2,Y_t],\\
     &[x/2,3x/4]\times[-2,0],\\
     &[x/2,2x]\times[-2,-1].
 \end{aligned}
$$
这是一只简单多边形。将第一条臂的顶边接到裂缝的上岸，即原图位于 $y>Y_t$ 的一侧。第二条臂的顶边接到原矩形的底边。两次接合均使内侧投影在公共边相反侧。各底边接合区间互不相交，且处于相应主带前的过渡带内。所接的是不同边界圈上的两段。每次加入圆盘令欧拉示性数减少一，边界圈数减少一，保持连通和定向，所以亏格增加一。最后只有一个边界圈，亏格 $s$，$\beta=2s$。

新片上令上下界都等于
$$
              h(x',y)=
              \begin{cases}
                  y/d,&y\le0,\\
                  d^{-t}y,&y\ge0 .
              \end{cases}
$$
这在本片内部局部凹。在第一条臂顶边，从下往上，斜率由 $d^{-t}$ 变成 $1/(d^t+d^{t+1})$，若 $t=s$ 则变为最末负斜率。在第二条臂顶边，两侧斜率均为 $1/d$。因此原上界跨接缝局部凹。新片为零厚。其投影落在原矩形内部的部分恰在原下地形上。原空间待填集不变。

沿第一条臂上 $y=0$ 的横段切分，端点均在新片外侧。每片只须常数只三角形。两条粘合边的开部都不需顶点，底边接合区间的两端可用相邻三角形的对顶点接入。粘合端点仍在边界。因而两图仍只用边界顶点，三角形总数 $O(s)$，相交数 $O(s^2)$，覆盖下界不变。

<a id="budgets"></a>

## 5　同时调节三个预算

若需多份例子，将原矩形沿横轴隔开平移。把相邻矩形底边上预留的两个小区间用一只平坦圆盘连接。在 $y<0$ 放一条矩形带，顶边的最左、最右两小段分别接到两底边，其余顶边不配对。取相邻副本右端和左端的空段，避开 §4 的臂。取高度 $y/d$，上下相等。接合端点仍为边界点。每次连接两张原来分开的曲面，只使边界圈总数少一，亏格和第一同调维数均相加。各正厚闭包分处横向隔开的盒子，任何在其并中的凸体只能使用一盒，故费用相加。

线性项也可单独实现。用横向分离的单位正方形，四角 $(0,0),(1,0),(1,1),(0,1)$ 高度为 $0,0,1,0$。取上、下凸包边界为 $u,b$。每只正厚闭包是一只四面体。照上段沿底边内部接合，接片高度取局部坐标 $y$，与 $u=\min(x,y)$ 在底边内侧的斜率相符。总规模及横穿数均线性，$\beta=0$，缩小副本数常数即可满足 $M,X$ 两项预算。

最后令 $b_0=\min(B,X/B)$。$B=0$ 或 $b_0$ 小于固定常数时只需线性例。否则取二次幂 $s$ 与 $b_0$ 相差一个足够大的固定比例，取 $\Theta(B/s)$ 份 §3 或 §4 的例子。可具体先固定足够小的 $c>0$，取 $c b_0/2<s\le c b_0$，用 $\lfloor c B/s\rfloor$ 份。总三角形数 $O(c B)$，总回路数至多 $2c B$，横穿数 $O(c B s)$。常数选好后同时满足预算，覆盖费用为 $\Omega(B\log(2+b_0))$。两项下界取大足够。$\square$

[有限核验](../experiments/verify_slit_handle_topology.py)对 $s=2,4,8,16,32$ 及各自的 $0$ 至 $s$ 个接片逐一检查。共 67 个实例、13,102 个顶点、18,093 条小边和 2,919 个平坦片。核对的是接合、边界圈及亏格，覆盖下界沿用 216 的证明。

<a id="english"></a>

## English proof

**Theorem.** Work on a connected surface with boundary as in [334](334_tilted_maxima_and_removing_interior_constraints.md#main), with nondegenerate projected triangles, one full turn at interior points and possibly overlapping projection. The continuous heights $b\le u$ are affine on separate meshes with all vertices on the boundary. Assume $u$ locally concave inside, concave on every floor edge, and $b=u$ on the entire boundary. Open volumes do not overlap in space. Fill the closure of the positive-thickness part, allowing identically zero thickness on some patches. With combined triangle budget $M$, first Betti budget $B$ and ordinary proper crossing budget $X$, $0\le B\le M\le X$, the worst minimum numbers for both closed tetrahedral cover and interior-disjoint filling are
$$
                 \Theta\!\left(M+B\log(2+\min\{B,X/B\})\right)
$$
for sufficiently large $M$, reading the second term as zero for $B=0$. The lower bound holds separately in genus zero and with a single boundary circle.

**Upper bound.** Use the floor triangles as red polygons and the upper mesh as blue. Synchronize boundary subdivisions. All special points are on the boundary since interior intersections are ordinary transverse crossings or coincident edges without interior ends. The special angle count is $O(M)$. By [332](332_paths_between_marks_and_the_remaining_homology_rank.md#main) deleting these marks leaves first Betti number at most $B$. Apply [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) and cone within the final red triangles. This gives $O(M+B\log(2+X'/B))$ for the actual crossings $X'$. Two straight edges cross at most once properly, hence $X'=O(M^2)$. Use $B\log(2+M^2/B)\le B\log(2+B)+2B\log(M/B)$ for $B>0$ and absorb the last term into $O(M)$.

**Slits.** Take the rectangular example of [216 §§2–5](216_superlinear_cover_below_a_concave_roof.md#points) with $s=2^k\ge2$, writing $d=64$ and $Y_t=d^{2t}$. The concave cylindrical roof $f(y)$ has value $d^t$ there. The floor in strip $[X_i,2X_i]$ meets that roof along the peak segment at $Y_{t_i}$, $t_i=1+\operatorname{rev}_k(i-1)$, and below it equals $d^{-t_i}y$. The only interior floor vertices are the ends of these segments. Slit along all $s$ segments, retaining both banks and one boundary tip of angle $2\pi$ at either end. This gives genus zero and first Betti number $s$. Triangulate each horizontal roof strip using the two slit endpoints on its respective crease and the outer boundary. Both meshes now have only boundary vertices, $O(s)$ triangles and $O(s^2)$ crossings. The positive part is unchanged, so [216](216_superlinear_cover_below_a_concave_roof.md#count) still forces $sk/28$ tetrahedra even for a cover.

**One boundary.** Write $x=X_i$, $t=t_i$. For each slit attach the disk given by the union of
$$
 [x,2x]\times[-2,Y_t],\quad [x/2,3x/4]\times[-2,0],
                   \quad [x/2,2x]\times[-2,-1].
$$
Attach the top of the first arm to the bank whose original sheet lies above $Y_t$ in projection. Attach the top of the second arm to the original bottom edge in the preceding transition strip. Both seams have opposite projected sides. The intervals on the original bottom are disjoint. Each attachment joins two boundary circles, decreases Euler characteristic by one and increases genus by one. The final surface has a single boundary, genus $s$ and first Betti number $2s$.

Use identical heights $y/d$ for $y\le0$ and $d^{-t}y$ for $y\ge0$ on the added disk. They are locally concave. At the first seam the slope drops from $d^{-t}$ to $1/(d^t+d^{t+1})$, or to the last negative slope for $t=s$. At the second seam both slopes are $1/d$. The part projecting into the original rectangle lies on the old floor. The added disk has zero thickness. Triangulate using the segment at $y=0$ on the first arm and only boundary vertices. Open attached intervals have no vertices, and their ends remain boundary points. This adds constant size per slit without changing the set to fill.

**Budgets.** Translate copies apart horizontally. Connect neighboring lower boundaries by a zero-thickness rectangular band below $y=0$, with its extreme top intervals glued to free bottom intervals and the rest unpaired. Its height is $y/d$. This joins components, adds their first Betti numbers and genera, and preserves the single-boundary property when present. Positive parts remain in disjoint boxes and their costs add. The linear term alone follows by joining separated unit squares with cyclic heights $0,0,1,0$ starting at the lower left, using the upper and lower hulls. Each closure is a tetrahedron. Use height $y$ on connectors to match $u=\min(x,y)$ locally inside the bottom edge in square coordinates.

For $B>0$ and $b_0=\min(B,X/B)$ sufficiently large choose a small fixed $c>0$, a power of two $c b_0/2<s\le c b_0$, and $\lfloor c B/s\rfloor$ copies of either construction. Total size $O(c B)$, first Betti number at most $2c B$ and crossings $O(c B s)$ meet all budgets. The cover cost is $\Omega(B\log(2+b_0))$. Take the larger of this and the linear lower bound. $\square$

These are abstract charts. No claim is made that few actual input triangles force the same cost in their physical gaps.
