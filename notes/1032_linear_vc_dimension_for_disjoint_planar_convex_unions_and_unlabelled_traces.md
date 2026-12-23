# 1032　平面内凸包互不相交的迹，连分组一同计数仍有线性 VC 界

2026-12-23 UTC · [Fejes Tóth 的多边形覆盖，Pocchiola 与 Vegter §1](https://www.di.ens.fr/reports/1996/liens-96-16.A4.pdf#page=5) · [Miller 的加权圈分隔定理，定理 1](https://www.cs.cmu.edu/~glmiller/Publications/Papers/millerSimple86.pdf#page=3) · [English proof](#english)

<a id="main"></a>

## 1　连划分一起留下

平面里的 $m$ 个点组成 $P$。设 $\mathcal F$ 为 $P$ 上的集合系，VC 维至多 $v$，取 $v\ge1$。对 $k\ge1$，计数
$$
    \mathcal H_k(P)=\left\{
       \{A_1,\ldots,A_s\}:s\le k,\quad
       \varnothing\ne A_i\in\mathcal F,\quad
       \operatorname{conv}A_i\cap\operatorname{conv}A_j=\varnothing
                              \ (i\ne j)\right\}.
$$
允许空族。所选各块没有外加编号。$P$ 中未选点可以位于所选块的凸包内部。

**定理 1。** 有绝对常数 $C$ 使
$$
       \boxed{\displaystyle
           \log|\mathcal H_k(P)|
                \le Ckv\log\!\left(2+\frac{m}{kv}\right).}           \tag{1}
$$
故平面任一 VC 维至多 $v$ 的凸范围族，其至多 $k$ 只两两不交范围之并的 VC 维为 $O(kv)$。特别地，至多 $k$ 只开部两两不交的开三角形之并，VC 维为 $\Theta(k)$。对这个上界不要求三角形共用一条横截线，也不要求各边取自预定方向。

[593 定理 1](593_compressing_disjoint_planar_polygons_by_boundary_witnesses.md#main) 已按多边形总边数给出压缩，包含开三角形的结论。本篇按底层 VC 维计价，连允许每块为非凸点迹的情形一并处理，只要求不同块的凸包分离。这里的覆盖多边形仅为分隔提供辅助图，不用来还原所选的点迹。

### 所需的两个平面事实

对 $s$ 只两两不交的紧凸集，存在分别包含它们、开部两两不交的凸多边形，总边数 $O(s)$。仅用 Fejes Tóth 覆盖定理的这个版本。为避免开闭约定，可先把各紧凸集略加厚，仍互不相交；覆盖多边形必要时截于一个大三角形，再各自略为缩小，余下的多边形两两有正间距，原紧凸集严格在内。小于三只时直接用一条分隔线和外框。

对有 $O(s)$ 个顶点的平面直线三角剖分，连外面也为三角形，给其中 $s\ge2$ 个面各权 $1/s$。Miller 定理给一条由 $O(\sqrt{s})$ 条剖分边组成的简单圈，开内侧和开外侧的面权各不超过 $2/3$。所用剖分是二连通的，最大面度三。

<a id="encode"></a>

## 2　每一步只编码少数被切开的块

给定一份选择，当前还有 $s$ 只非空块和 $t$ 个点。对这些块的凸包取上述多边形，加入大三角形外框，保留所有多边形边，补成直线三角剖分。可在更大的外框内取所有顶点一般位置，避免任意两顶点连线碰到当前有限点集。因为块凸包严格在内且多边形两两分离，所需扰动可以同时完成。给每个多边形内的一只小三角形面等权。取上述分隔圈。

若圈进入一只覆盖多边形的内部，它就沿一条在其开部行走的剖分边走过。因此进入的多边形至多 $O(\sqrt{s})$ 只。将其所代表的**整块**单独登记，去掉这些块的全部点。其他多边形的内部各在圈的一侧，内外两批各至多 $2s/3$ 只。把所有剩余点按圈的两侧分给孩子，两份点集互不相交。$s=1$ 时直接登记这一块。

对给定的 $t$ 个点，可用 $O(\sqrt{s}\log(2+t))$ 位记录这条圈在点集上的内外划分。确实一般位置的水平射线奇偶规则把圈内判定写成逐边模二相加。每条直段对所有点只给 $(2+t)^{O(1)}$ 种射线命中模式。可事先固定竖直坐标方向，扰动使每条边非水平且其顶点纵坐标避开所有点。命中向右的水平射线等价于纵坐标位于端点之间并在支撑直线一侧。前一条件至多 $(t+1)^2$ 种，后一条件至多 $O((1+t)^3)$ 种。

按 Sauer 引理，单块在这 $t$ 点上至多给
$\exp(C_0 v\log(2+t/v))$ 种迹。在本节点逐一交出所有被切块的迹，用任一顺序即可。计入编码长度、孩子块数、是否停止等开销，每节点条件编码长度至多
$$
                  C_1 v\sqrt{s}\log(2+t/v).                         \tag{2}
$$
这里 $\log(2+t)$ 和 $\log(2+s)$ 都被 $O(v\log(2+t/v))$ 吸收，因为 $s\le t$。给定父节点编码，两份子点集已知。分隔圈不需要重建。用每个当前有限表中的编号、对整数用自定界码，即可由编码恢复所选的无编号分组。

<a id="sum"></a>

## 3　按剩余块数相加

在 $2^j\le s<2^{j+1}$ 的一档中，每条根叶路至多有两个节点，因为每步乘至多 $2/3$。分成两批互不为祖先的节点。每批的 $t$ 之和至多 $m$，$s$ 之和至多 $k$。由对数凹性，一批内 (2) 之和至多
$$
        C_2 v k\,2^{-j/2}\log\!\left(2+\frac{2^j m}{kv}\right).
$$
若批内实际条数小于 $k/2^j$，可补权为零的空点表或用
$x\log(2+c/x)$ 对 $x>0$ 递增。用
$\log(2+2^j z)\le j\log 2+\log(2+z)$
即得 (1)，根部表长和空选择已含在内。$\square$

若 $m$ 点可打散，则 $m\log 2\le Ckv\log(2+m/(kv))$，强制 $m=O(kv)$。三角形的 VC 维有常数上界，而在 $k$ 个不同点上给所选各点一只很小的开三角形即得下界。这里也可处理互不相交的闭范围或彼此只在边界相接而只读取开部的凸范围。若两块能在同一个样本点上同时取值，不可照搬无编号分组的断言。

<a id="english"></a>

## English proof

For polygons Note 593 already counts by total side complexity. Here the parameter is VC dimension. Count unordered collections of at most $k$ nonempty traces on $m$ planar points, with pairwise disjoint convex hulls. The underlying trace family has VC dimension at most $v\ge1$. At a node with $s$ traces on $t$ points, enclose their convex hulls strictly in pairwise separated convex polygons of total complexity $O(s)$. Apply the polygonal cover theorem of Fejes Tóth to slightly thickened hulls, then shrink the covers. Triangulate in a triangular frame, preserving their sides, with no edge line through a data point. Give one triangle in each polygon equal weight. For $s\ge2$ Miller's weighted cycle separator gives a simple cycle of $O(\sqrt{s})$ edges with at most $2s/3$ weighted triangles on either side.

Only $O(\sqrt{s})$ polygon interiors meet the cycle, since each such polygon contains the relative interior of a cycle edge. Record their whole traces separately. An uncut polygon interior is on a single side. Encode the split of the remaining data by ray parity. A single segment has polynomially many ray patterns, determined by a height interval and a halfplane test. The cost at this node, including the separately recorded traces by the Sauer bound, is (2). A singleton node simply records its trace.

In the bin $2^j\le s<2^{j+1}$ at most two nodes occur on a path. On either antichain the sum of data sizes is at most $m$, with at most $k/2^j$ nodes. Concavity bounds its cost by $O(vk\,2^{-j/2}\log(2+2^j m/(kv)))$. Summation gives (1). The union class is a projection of these unordered collections, hence has VC dimension $O(kv)$.
