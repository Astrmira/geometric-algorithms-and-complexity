# 307　保留底面角点，逐层消去局部凹屋面的其余顶点

2026-12-17 · [English proof](#english) · [两色图册的非对称费用](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main) · [三维精确分割](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact) · [原图册](191_gluing_caps_after_shortening_vertical_walls.md#result) · [有理数复算](../experiments/verify_concave_star_simplification.py)

<a id="main"></a>

## 1　保留什么，允许越过什么

取若干平面闭凸多边形 $D$，称其边为红边，允许在直边上指定分点。沿一部分整段红边作两两粘合，配对段在平面中重合，两多边形分处两侧。只在所指定的地方粘合。分开的两张图即使投影相同也分别计数。在红顶点只按相邻扇区粘合，不相通的扇区分开。写
$$
                 R=1+\sum_D|\partial D|,
$$
这里边数包含分点。各 $D$ 的角点和分点称为固定点。

给连续分片仿射高度 $u$，在每个 $D$ 上凹，在配对边相对内部两侧合起来局部凹。**未配对边允许有折点**，不要求相邻的其他图与它对齐。取一份与 $u$ 相容的三角剖分，允许跨越红边，要求每个固定点都是顶点，未配对边相对内部允许有非固定顶点。相容指每片在自己的平面坐标内是一只非退化直边三角形，$u$ 在其上仿射，公共边上剖分一致。三角形的开内部没有固定点，投影在每只三角形上单射。记三角形数为 $F$。再给各 $D$ 分别指定一个凸下界 $l_D\le u$，不要求它们在红边上相等。

定义 $Y$ 为 $1+R+F$ 加上红边与各闭剖分三角形的正长接触段数。按每条红边在每个三角形中的连通部分计重，重合段也计入。只算在同一张图上实际相遇的部分。扇区在一个点相碰不单独计费，全部红边和剖分的顶点度数之和本来就是 $O(R+F)$。

**定理 1。** 存在仍与固定点高度相同的连续分片仿射上界 $v$。它满足与 $u$ 相同的局部凹性条件，且
$$
       l_D\le v|_D\le u|_D,\qquad
       F_{\rm end}=O(R),\qquad
       Y_{\rm end}\le C Y(1+F/R)^c.                           \tag{1}
$$
$C,c$ 是绝对常数。$v\le z\le u$ 中有厚度的部分可以用总共 $O(F)$ 只四面体填满。所有结论先按图册计数。若原来的各块 $l_D\le z\le u$ 的开内部在空间中相互不交，所得四面体也有此性质。

这里不要求原图册能单值投影到一个凸域。采用凸多面体层次中逐批删除低度顶点的思路，可比较 [Chazelle 与 Shouraboura 的两凸体问题](https://doi.org/10.1007/BF02570716)。下面要处理非凸的邻域、可重叠的投影，以及删点后红边的交叠费用。这三件事都由局部证明给出。

<a id="star"></a>

## 2　非凸星形邻域的替换

设 $o$ 是非固定的内部顶点，度为 $k$。它不在任何未配对边上。围绕它有完整的平面邻域，三角形的方向角依次拼成一整圈，角度均在 $(0,\pi)$ 内。把坐标平移到 $o=0$，其邻点按环序记为 $p_1,\ldots,p_k$。每片 $0p_ip_{i+1}$ 的开部都在相应的开角内，下标按模 $k$。所以整个闭星投影为以原点为核点的简单多边形 $P$，允许有凹角。这个论证只用一圈，图册外部的投影即使落在同一位置也不参与。

设 $h_i=u(p_i)$，第 $i$ 片的仿射函数为 $a_i$。有
$$
                  a_i(p_j)\ge h_j\quad\text{对所有 }i,j.        \tag{2}
$$
在原点的小圆盘上 $u$ 凹，故每个 $a_i$ 都是该圆盘上的上支撑。沿 $0p_j$ 用仿射性把这个比较延长到端点。这一步没有在非凸多边形上直接调用全局支撑定理。

只用邻点，取函数
$$
  g(x)=\max\left\{\sum_i\lambda_i h_i:
       \sum_i\lambda_i p_i=x,\ \sum_i\lambda_i=1,\ \lambda_i\ge0\right\}
                         \quad (x\in\operatorname{conv}P).
$$
这是凹的分片仿射函数。由 (2)，在 $P$ 上 $g\le u$。沿原边 $p_ip_{i+1}$ 用这两个点本身插值，得到 $g=u$。只在 $P$ 内换成 $g$，不使用凸包在 $P$ 外多出的部分。

**不添顶点。** $g$ 的上凸壳顶点都来自邻点。一条真折线不可能横穿多边形边的内部，否则 $g$ 在这条边上不能仿射。沿边重合时在已有邻点处截断即可。故 $P$ 内的真折线只是端点在原邻点中的不交对角线，先在共线的原邻点处拆开。它们把简单多边形分成简单多边形。把每块仿射区域按原顶点三角化，保留直行分点，一共得到 $k-2$ 只三角形。共面时直接对 $P$ 作同样的三角化。这一步适用于原邻点不成凸位置的情形。

**边界点。** 若 $o$ 是未配对直边内的非固定顶点，只有半圈。此时 $k$ 是相接三角形数，两端邻点 $p_1,p_{k+1}$ 与 $o$ 共线且在其两侧。用小半圆盘和各径向段证明 (2)。闭星是由邻点链和线段 $p_{k+1}p_1$ 围成的简单多边形。在邻点链上仍有 $g=u$。最后一条直边上改成两端的弦。实际上全部邻点都在这条支撑直线同侧，只有两个端点落在直线上，所以 $g$ 在此恰为弦。这里没有相邻图要匹配。其余证明不变，重剖后只用 $k-1$ 片。

**局部凹性。** 沿星与其余图相接的边界，新旧高度相等，内侧只降低。对横穿该边的一般直线，入星处的新右斜率不大于旧右斜率，出星处的新左斜率不小于旧左斜率。两处斜率都不增加。在每个有平面邻域的点用一般线段取极限，仍局部凹。在每个原 $D$ 上，对其内部线段作同一论证再取闭包，故全域凹。固定点高度没有改变。因此对 $D$ 中任一点取其由角点给出的凸组合，新高度至少是角点旧高度的插值，进而至少是 $l_D$。即使一只星越过许多红边，也不需要按红边切开。

**填回去。** 当 $k$ 有绝对上界时，把新旧两份平面三角剖分叠加，只看 $P$。每个正面积交块都是凸多边形，上下高度各为仿射函数。夹层是常复杂度凸体，只需常数只四面体。零厚度部分略去。若有厚度，取相邻满维块的闭包即可。整次替换只在当前上界以下取出体积。

<a id="rounds"></a>

## 3　总费用和红边次数

每个非固定顶点周围的三角形角度之和为 $\pi$ 或 $2\pi$。固定点周围的角度总和至多为全部原多边形角度之和，故非固定顶点数 $v_0$ 满足
$$
                  \pi v_0\le\pi F\le 2\pi v_0+\pi R .
$$
若 $F>4R$，则 $v_0>3F/8$。顶点度数按三角形角计，合计为 $3F$。至少 $F/4$ 个非固定顶点度数不超过 $24$。每个候选至多有 $25$ 个邻点，按相邻关系贪心，可取出至少 $F/120$ 个两两不共三角形的这种顶点。它们的开星互不相交，与别片相接处的高度不变，可依次或同时作上述替换。每删除一点至少少一片。若星边相接，两侧都只降低且边上相等，凹性仍成立。

一轮后 $F$ 至多为原来的 $119/120$，直至 $F\le4R$。因此总删除数及填回的四面体总数为 $O(F_{\rm initial})$，轮数为 $O(1+\log(1+F_{\rm initial}/R))$。

每只被替换的星只产生常数片。它与红边的每段旧接触在新剖分里至多分成常数段，因为这只星投影单射，各新三角形凸。切口两侧分开算也只增加常数倍。各旧三角形在同一轮至多属于一只开星。未改部分照计，故每轮 $Y$ 至多乘一个绝对常数。代入轮数得到 (1)。不同轮取出的高度区间内部不交。若原图册在空间中内部不交，沿避开边界的一般竖线检查即可得到几何不交。$\square$

[精确有理数复算](../experiments/verify_concave_star_simplification.py)独立寻找邻点的支撑三角形，对 81 只内部整星和 81 只边界半星检查 2,303 个正面积交块的覆盖、上下次序和体积差，其中 120 只邻域非凸。另在 511 份墙端选择上检查 581 只外片的面积及 4,608 条两端在墙上的弦。有限样例只检查局部步骤。

<a id="english"></a>

## 4　Removing vertices while preserving the corners of the base

Glue convex polygons $D$ in the plane in pairs along some of their edges. Glued edges coincide in projection and the two incident polygons lie on opposite sides. Keep unrelated sheets separate even if their images overlap. Separate disconnected fans at vertices. The polygon edges are red. Designated subdivision points count as corners. Let $R=1+\sum_D|\partial D|$ count edge occurrences plus one, and protect all corners.

A continuous piecewise affine function $u$ is concave on each polygon, locally concave across the relative interiors of glued edges and allowed to bend on unglued edges. A compatible triangulation may cross red edges. It is conforming in the glued surface and projects injectively and linearly on each triangle. The function is affine on every triangle. All protected points are vertices and additional vertices on open unglued edges are allowed. Let $F$ count the triangles. Let $Y$ be $1+R+F$ plus the number of positive-length components of intersections between red edges and closed triangles, counted for each edge and each triangle, including coincidences. Only actual incidences on the surface count. Isolated point contacts are unnecessary since the sum of vertex degrees of both subdivisions is $O(R+F)$. On each $D$ let $l_D\le u$ be convex. Adjacent lower bounds need not agree.

**Theorem 1.** There is a new roof $v$ with the same protected values and the same local concavity properties, satisfying
$$
  l_D\le v|_D\le u|_D,\qquad F_{\rm end}=O(R),\qquad
        Y_{\rm end}\le CY(1+F/R)^c
$$
for absolute constants $C,c$. The closure of the positive-thickness part between the roofs has a subdivision into $O(F)$ tetrahedra, interpreted sheet by sheet. If the original solid pieces between $l_D$ and $u$ have disjoint interiors in space, so do these tetrahedra.

The use of successive independent sets of low-degree vertices is related to convex polyhedral hierarchies. Compare [Chazelle and Shouraboura on two convex polyhedra](https://doi.org/10.1007/BF02570716). We give the local argument for possibly nonconvex stars and overlapping projections, including the cost of crossing the prescribed subdivision.

### Replacing a star

Translate an unprotected interior vertex to the origin. Its neighborhood is planar. The angles of the incident triangles are strictly between zero and $\pi$ and make one complete turn. Thus the entire star projects to a simple polygon $P$ with vertices $p_1,\ldots,p_k$ in circular order around the origin, with each open triangle in its own open sector. The polygon can be nonconvex.

Put $h_j=u(p_j)$ and let $a_i$ be the affine function on $0p_ip_{i+1}$, cyclically. Each $a_i$ supports the concave function from above on a small disk about the origin. By affinity on each radius $0p_j$, this gives $a_i(p_j)\ge h_j$ for every $i,j$. Form the upper hull using the neighbors alone,
$$
 g(x)=\max\left\{\sum_j\lambda_j h_j:
       \sum_j\lambda_j p_j=x,\ \sum_j\lambda_j=1,\ \lambda_j\ge0\right\},
       \qquad x\in\operatorname{conv}P .
$$
It is concave. It lies below each $a_i$, hence below $u$ on $P$. On every edge $p_i p_{i+1}$ interpolation gives equality. Replace the surface only over $P$.

All upper hull vertices are neighbors. A genuine crease cannot cross an open boundary edge transversely because $g$ is affine on that edge. Split any collinear overlaps at the given vertices. The remaining creases inside $P$ are noncrossing diagonals between original vertices. They cut $P$ into simple polygons. Triangulate these affine pieces using their vertices, retaining straight subdivision points. This gives exactly $k-2$ triangles, including in the coplanar case.

For an unprotected vertex in the interior of a straight unglued side use a half disk. Now $k$ incident triangles have a path of $k+1$ neighbors whose extremes are on opposite sides of the center on the boundary line. The same radial proof gives the supporting planes. Close the path by the segment joining the two extreme neighbors. On the path the height is unchanged. On the closing segment the upper hull interpolates just the two endpoints, since all other neighbors are strictly on the inner side. No other surface has to match along this outside edge. Retriangulation uses $k-1$ triangles.

On a generic segment entering the star the new right slope at entry can only decrease. At exit the new left slope can only increase. The slopes therefore remain nonincreasing. By limits within a small planar neighborhood this preserves local concavity across all required seams. Applying the same argument to segments inside each $D$ and passing to its closure preserves concavity on $D$. At every point of $D$ the new value is at least the interpolation of the old corner values in any convex representation by those corners. Convexity of $l_D$ gives the desired lower bound. This works across arbitrarily many red edges.

For bounded $k$, overlay the old and new triangulations within this star. Over each positive-area overlap polygon the two bounds are affine. The solid between them is convex of bounded complexity and takes a bounded number of tetrahedra. Omit zero-volume pieces.

### Rounds and intersections

With $v_0$ unprotected vertices the angle sum satisfies
$$
             \pi v_0\le\pi F\le 2\pi v_0+\pi R .
$$
The protected sectors contribute at most the sum of the original polygon angles. When $F>4R$ we have $v_0>3F/8$. Total degree counted by triangle corners is $3F$, so at least $F/4$ unprotected vertices have degree at most $24$. Each has at most $25$ neighbors. Greedily take at least $F/120$ of them, no two incident with a common triangle. Their open stars are disjoint and the heights along shared boundaries are unchanged. The replacements can be made in any order, including for stars sharing a boundary edge. Each saves at least one triangle, giving a reduction factor of at most $119/120$ per round until $F\le4R$.

Each old positive-length piece of a red edge within a replaced star meets at most a constant number of new triangles, in intervals, since projection is injective on this star. Pieces along the perimeter may be counted on both sides. Each old triangle pays for at most one replacement per round. Thus $Y$ grows by at most an absolute factor per round. There are $O(1+\log(1+F_{\rm initial}/R))$ rounds and $O(F_{\rm initial})$ deletions, proving the estimates. The extracted intervals of heights have disjoint interiors through all rounds. Checking generic vertical lines suffices for the assertion about disjoint interiors in space. $\square$
