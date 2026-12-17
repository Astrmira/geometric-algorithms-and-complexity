# 323　每片都能保留任意比例的净空，填满两张地形之间仍要付对数

2026-12-17 · [English proof](#english) · [位反转填充下界](216_superlinear_cover_below_a_concave_roof.md#result) · [原边上的相对净空](247_relative_clearance_along_input_edges.md#plane) · [一份输入上的全部门槛](324_one_disjoint_input_for_all_cutting_scales.md#main)

<a id="main"></a>

## 1　把上界直接插值到底面剖分上

令 $0<\epsilon\le1/2$。在矩形上给两张连续分片仿射地形 $b<u$，上界 $u$ 凹。把下界的剖分原样保留，将它的每个顶点抬到 $u$ 上，逐三角形仿射插值，记所得函数为 $v$。

**定理 1。** 对每个 $s=2^k\ge2$，有各用 $O(s)$ 个三角形的此类地形，满足
$$
           (1-\epsilon)(u-b)\le v-b\le u-b                         \tag{1}
$$
在每个下界三角形的**全域**成立。尽管如此，任何用中间区域内的闭四面体覆盖 $b\le z\le u$ 的方案，至少用
$$
                              s\log_2 s/4                           \tag{2}
$$
只。允许交叠，允许任意附加点。还可同时要求

- 上界只依赖 $y$，斜率绝对值至多 $\epsilon/32$，下界各片梯度范数不超过四。
- 所有主带的中心等距。两图都在 $-2<z\le0$，每个坐标只用 $O(\log(2s)\log(2s/\epsilon))$ 位有理数。

故在 [247](247_relative_clearance_along_input_edges.md#plane) 的相对净空估计之后，单靠把各条边上的常数比例近似接成一张连续下方折面，不能推出线性填充。这里的计量单位是这两张地形的片数。它与第 7 问一般三维输入的二次预算不同。

<a id="keys"></a>

## 2　每个二叉子树只用一个截面测试点

取 $\delta$ 为不超过 $\epsilon/32$ 的最大二负幂。在 $s$ 个按序叶上作完全二叉树，根深度为零。记
$$
 d_0=1/8,\qquad d_{h+1}=\frac{\delta d_h}{4096s^2},\qquad
 e_h=\frac{\delta d_h}{8s},\qquad \rho=\frac{e_{k-1}}{128s}.
                                                                    \tag{3}
$$
从根的坐标 $1/4$ 开始，深度 $h$ 的节点坐标为 $a$ 时，左右孩子坐标分别为 $a,a+d_h$。叶坐标递增，记为 $y_1,\ldots,y_s$。它们都在 $[1/4,1/2]$。每个节点与它最左叶的坐标相同。

对深度 $h+1$ 的节点 $C$，把它也看作叶指标的整数区间，写 $a_C$ 为其坐标。令
$$
 \begin{split}
  f(y)&=-\frac{\delta}{s}\sum_{j=1}^s |y-y_j|,\qquad 0\le y\le1,\\
  J_C&=(a_C-d_h/2,\ a_C+d_h/2),\\
  q_C&=(a_C,f(a_C)-e_h),\\
  g_j(y)&=f(y_j)-\rho-|y-y_j| .
 \end{split}                                                       \tag{4}
$$
以下三点将反复使用。

1. $C$ 中叶坐标都在 $[a_C,a_C+2d_{h+1}]$，其余叶到 $a_C$ 的距离至少 $d_h/2$。兄弟的两个开区间 $J_C$ 不交，子节点的区间包含在父节点的区间中。故不交的节点给出不交的开区间。以上直接由 (3) 的等比和得到。
2. 若 $t\notin C$，则 $q_C$ 严格高于 $g_t$，因为 $f$ 是 $\delta$-Lipschitz，$(1-\delta)d_h/2>e_h$。若 $t\in C$，且 $y$ 在 $C$ 中叶坐标的凸包内，则
$$
           0<f(y)-g_t(y)\le 2(1+\delta)d_{h+1}+\rho
                                      <\frac{e_h}{8s}.              \tag{5}
$$
3. 在 $z\le f(y)$ 之内，若有限点的凸包含有 $q_C$，必有一个点的 $y$ 坐标在 $J_C$ 内。确实，每个 $y$ 不在 $J_C$ 的点对 $f$ 中以 $a_C$ 为中心的绝对值项至少损失 $\delta d_h/(2s)$。其余项用凹性，故取 $y$ 均值为 $a_C$ 时，高度均值至多 $f(a_C)-4e_h$。

<a id="witnesses"></a>

## 3　哪些测试点不能共用一个凸集

取 $x_i=2i$，令 $t_i=1+\operatorname{rev}_k(i-1)$，其中 $\operatorname{rev}_k$ 逆读补齐到 $k$ 位的二进制字。对每个内部节点及每个 $t_i$ 属于它的时刻 $i$，取**不含** $t_i$ 的那个孩子 $C$，放置
$$
                           w(i,C)=(x_i,q_C).                         \tag{6}
$$
共有 $sk$ 个。固定一个父节点，按 $i$ 的自然次序只看属于该父节点的 $t_i$，它们在两个孩子间严格交替。这是因为固定了 $i-1$ 的若干最低位，再下一位交替。

**引理 2。** 若两个不同测试点的节点相同或严格嵌套，连接它们的线段上必有一点满足
$$
             x=x_j\pm1/2,\qquad -1<z<g_{t_j}(y)                    \tag{7}
$$
且线段横穿该平面。在相同节点 $C$ 时，可取两个时刻严格中间的 $j$，满足 $t_j\in C$。在严格嵌套 $C'\subsetneq C$ 时，取较小节点的时刻 $j$。

**证明。** 相同节点时，由交替性找到 $j$。线段在 $(y,z)$ 上恒为 $q_C$，用 (5)。嵌套时，$t_j$ 属于 $C'$ 的父节点，故在 $C$ 中。大节点的时刻 $i$ 与 $j$ 不同。在线段上从 $x_j$ 向 $x_i$ 走半个单位。此处大节点测试点的权重为 $1/(2|x_i-x_j|)\ge1/(4s)$。两个端点的横截面坐标 $y$ 都在 $C$ 的叶坐标凸包内。由 $f$ 凹，线段在这里低于 $f$ 至少 $e_h/(4s)$，再用 (5)。两种情况高度均大于 $-1$。$\square$

## 4　连续、严格分开且斜率有界

矩形取 $[x_1-1/2,x_s+1/2]\times[0,1]$，上界为 $u(x,y)=f(y)$。在每个主带 $|x-x_i|\le1/2$ 取 $b=g_{t_i}$，在折点处分成两矩形，各以对角线分开。过渡带宽一。在每个过渡带从左上角连到右下角，把两侧三角形分别从斜边端点中不在对应竖边上的那个端点，连到该竖边上已有的折点。逐片仿射插值。这样只使用两类顶点。高点在 $y=y_{t_i}$，高度为 $f(y_{t_i})-\rho$。低点在 $y=0,1$，高度不超过 $f(y)-(1-\delta)/4-\rho$。每片的高点若不止一个，它们的 $y$ 坐标相同。

主带上的斜率绝对值为一。在过渡片上沿 $y$ 斜率也为 $\pm1$，因为每片含有原来一段竖边。沿 $x$ 的斜率由横距为一的两个顶点计算，绝对值不超过三。所有高度在 $(-2,0]$。坐标位数界由 (3) 的公分母和 $k=\log_2s$ 得到。

给一片上任一点，以 $\lambda$ 记低点重心权重之和。有
$$
   v-b\ge\rho+\lambda(1-\delta)/4,\qquad
   0\le u-v\le 2\delta\lambda .
$$
第二个上界是将 $f$ 在该点及各顶点的值同高点所在列比较。没有高点时取任一列即可。由 $\delta\le\epsilon/32$ 得到 (1) 和严格分离。

每个 (6) 由 §2 位于两张图之间。由引理 2，一只完全位于中间的四面体若含若干测试点，它们的节点必两两不交。由 §2 第三点，每个节点要用不同的四面体顶点。故每只至多含四点，得到 (2)。$\square$

**还有一项。** 即使只填 $v\le z\le u$ 的正厚度部分，仍有同一个下界。主带上 $v$ 是在 $0,y_{t_i},1$ 处对 $f$ 的插值。在 $a_C$ 处，插值所用区间一端是 $y_{t_i}$，距离 $D\ge d_h/2$，另一端是 $0$ 或 $1$，距离 $E\ge1/4$。单看以 $a_C$ 为中心的那一项，插值损失就有 $\delta(2DE/(D+E))/s\ge 4e_h$。其余项损失非负。故测试点严格高于 $v$。引理 2 给出的阻挡原来就在 $b$ 以下，仍然适用。

<a id="english"></a>

## English proof

**Theorem.** Fix $0<\epsilon\le1/2$. For each $s=2^k\ge2$ there are continuous piecewise affine terrains $b<u$ over a rectangle with $O(s)$ triangles each. The roof $u$ is concave and depends only on $y$. Interpolate the values of $u$ at all vertices of the floor triangulation on its original triangles, obtaining $v$. Inequality (1) holds everywhere, including in the interiors of the floor triangles. Every cover of the region between the two terrains by closed tetrahedra contained in it has size at least $s\log_2s/4$. Overlap and arbitrary Steiner points are allowed. The same bound holds for the closure of the positive volume between $v$ and $u$.

**Proof.** Let $\delta$ be the largest power of two at most $\epsilon/32$ and use (3). On a perfect binary tree with $s$ ordered leaves give the root coordinate $1/4$. At depth $h$ give the children of a node at $a$ coordinates $a,a+d_h$. The leaf coordinates $y_1<\cdots<y_s$ lie in $[1/4,1/2]$. Identify each node with its interval of leaf indices. For a node $C$ at depth $h+1$, its coordinate $a_C$ is that of its first leaf. Define $f,J_C,q_C,g_j$ by (4).

All leaves in $C$ lie within $2d_{h+1}$ to the right of $a_C$, including the left endpoint. Every other leaf is at distance at least $d_h/2$. The open intervals $J_C$ of siblings are disjoint and the intervals are nested down the tree. These assertions follow by summing the displacements. The function $f$ is concave and $\delta$-Lipschitz. Thus $q_C$ lies strictly above $g_t$ for $t\notin C$, by $(1-\delta)d_h/2>e_h$. For $t\in C$ and $y$ in the convex hull of the leaf coordinates of $C$, Lipschitz continuity gives (5). If $q_C$ belongs to the convex hull of finitely many points below or on $f$, at least one of their ordinates $y$ belongs to $J_C$. Otherwise the term with center $a_C$ in (4) incurs loss at least $\delta d_h/(2s)=4e_h$ at the mean $a_C$, and the other terms incur nonnegative losses by concavity.

Set $x_i=2i$ and let $t_i$ be one plus the reversal of the $k$ bits of $i-1$. For each internal node and each time $i$ with $t_i$ in the node, take the test point (6) for the child $C$ missing $t_i$. There are $sk$ points. In the subsequence of times belonging to any one parent, the two children alternate since a fixed prefix after reversal prescribes the lowest bits before reversal.

**Segment obstruction.** For two distinct test points whose nodes are equal or nested, their joining segment crosses one of the planes in (7) strictly between its endpoints, with the indicated strict height inequalities. In the equality case take an intermediate time $j$ with $t_j\in C$ by alternation. The transverse coordinates are constantly $q_C$, so (5) applies. If $C'\subsetneq C$, take $j$ to be the time of $C'$. Then $t_j$ belongs to the parent of $C'$, hence to $C$. The time $i$ of $C$ differs from $j$. Move half a unit in $x$ from $x_j$ toward $x_i$. The weight of the point for $C$ is now at least $1/(4s)$. Both ordinates lie in the convex hull of the leaves of $C$. By concavity the deficit below $f$ is at least $e_h/(4s)$, so (5) again proves (7). All test heights exceed $-1$.

On $[x_1-1/2,x_s+1/2]\times[0,1]$ take $u=f(y)$. In each band $|x-x_i|\le1/2$ take $b=g_{t_i}(y)$. Triangulate both rectangles on either side of the peak by diagonals. In each intervening strip of width one draw the diagonal from the upper left to the lower right. In each of the resulting triangles connect the extra vertex on its vertical edge to the opposite corner. Interpolate the floor heights on these triangles. Every high vertex lies at the peak of a band. All high vertices in any one triangle have the same ordinate. Low vertices have $y=0,1$. At the high vertices the deficit is $\rho$, and at the low vertices it is at least $\rho+(1-\delta)/4$.

If $\lambda$ is the total barycentric weight at low vertices, then $v-b\ge\rho+\lambda(1-\delta)/4$. Comparing $f$ to its value at the high ordinate, or any ordinate when all vertices are low, gives $0\le u-v\le2\delta\lambda$. This proves strict separation and (1). The absolute $y$-slope of each floor piece is one, by its vertical edge. The absolute $x$-slope is at most three, by the strip widths and the height range $(-2,0]$. The roof has slope at most $\delta$ in absolute value. The common dyadic denominator in (3) yields $O(\log(2s)\log(2s/\epsilon))$ bits per coordinate.

Every test point lies strictly between the terrains. By (7), points in any one admissible tetrahedron have pairwise disjoint nodes. Each needs its own vertex by the convex hull argument, proving (2). Finally, on the band of $i$, the interpolant $v$ is the chord interpolation of $f$ at $0,y_{t_i},1$. At $a_C$ the two bracketing endpoints have distances $D\ge d_h/2$ and $E\ge1/4$. Just the term centered at $a_C$ incurs interpolation loss $2\delta DE/(s(D+E))\ge4e_h$. Thus all the test points are strictly above $v$. The obstruction (7) remains below $v$, which proves the last assertion. $\square$
