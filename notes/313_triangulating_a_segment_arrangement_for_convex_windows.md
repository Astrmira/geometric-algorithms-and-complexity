# 313　线段排列对一批凸窗口的三角剖分费用

2026-12-17 · [English proof](#english) · [同边弦端的合并](312_coalescing_chord_ends_along_polygon_sides.md#main) · [三维板片](314_covering_vertical_plates_and_parallel_windows.md#main) · [可见墙的困难样例](257_a_saddle_grid_for_arbitrary_preliminary_walls.md)

<a id="main"></a>

## 1　同时控制穿过的边和完全盖住的块

大三角形内部有 $N$ 条闭线段，真横穿数为 $J$。另外给出凸窗口 $W_i$，为至多 $c$ 条边的闭凸多边形，也在大三角形内部。窗口权 $\lambda_i>0$，总权 $L$。记窗口内的原段横穿数为 $j_i$。先取一般位置，包括窗口边的支撑直线和下文端点所发的平行射线都没有额外关联。对开内部不交的三角形分割 $\mathcal T$，以 $z_i$ 记有正面积部分在 $W_i$ 中的三角形数。

**定理 1。** 可以使每个开三角形避开全部原段，同时
$$
 \begin{split}
   |\mathcal T|&=O_c(1+N+J+L(1+N)),\\
   \boxed{\displaystyle\sum_i\lambda_i z_i
          \le C_c\left(1+N+J+(1+N)L+L^2+\sum_i\lambda_i j_i\right).}
                                                               \tag{1}
 \end{split}
$$
不要求三角形之间面面相合。权任意，可以小于一。若所有权为一且窗口数为 $O(N)$，总访问量是 $O_c(1+N^2+\sum_i j_i)$。关键在于窗口可以盖住平面小格。只控制沿窗口边的访问数，未必能控制里面整片的访问数。

## 2　先做一张与窗口无关的凸分割

把原段画入外框。自其每个端点沿选定的一般方向正反各延伸到第一个原段或外框。只在端点做这件事，横穿处不延伸。所得面均凸。确实，端点发出的整条局部直线消除自由端点的凹角，射线终点和真横穿也无凹角。亦可沿射线的法向扫，连续空隙的上界只取小，下界只取大，竖侧边在端点处将受影响的空隙分开，见 [267 §1](267_inserting_crossings_in_convex_slice_channels.md#setup)。保留直行分点，所有凸格的边数之和 $O(1+N+J)$。新增辅助段只有 $O(N)$ 条，没有互相横穿。

固定一只窗口，有
$$
 \sum_P s_P(W_i)=O_c(1+N+j_i),                               \tag{2}
$$
其中 $P$ 遍历凸格，$s_P$ 计被窗口遇到的格边。遇到窗口边界的小边可按该边界与整条原段或辅助段的交点支付。整个包含在窗口里的小边按窗口内的分割顶点支付。除窗口内真横穿外，端点、射线落点及框角总共 $O(1+N)$ 个，每点度数有界。每条小边至多用两次。

## 3　再按所有窗口边的支撑直线放弦

每只窗口各边所在的整条直线均赋权 $\lambda_i$。在每只凸格 $P$ 内取这些线的弦，局部总权 $L_P$，横穿权积和 $X_P$。有
$$
                \sum_P L_P=O_c((1+N)L),\qquad
                \sum_P X_P=O_c(L^2).
$$
第一式只数这些线沿途换过多少只格，每条原段和射线只给常数次。第二式按两条直线唯一交点。用 312 定理 1 各自三角化。三角形数满足 (1) 首式。按支撑线走，所有弦的带权访问量合计
$$
                      O_c(1+N+J+(1+N)L+L^2).                  \tag{3}
$$
即使一个窗口完全在某三角形内部，它也已经由支撑线访问。更一般地，凡被窗口以正面积遇到但未被包含的三角形，内部必遇到窗口边界，可由 (3) 支付。

还要数完全包含的三角形。固定 $W_i$，只为数点把它向外作充分小的相似扩大，避开全部弦端，保持原格顶点名单。按 (2) 控制该扩大窗口所遇的格边。若一条格内弦一端在扩大窗口里一端在外，该弦的支撑线真穿过扩大窗口边界。沿同一条支撑线，至多两只开格能各自含有这样的穿越，故
$$
                        \sum_P b_P(W_i^+)=O_c(L).
$$
这里 $b_P$ 用 312 的端点口径。同一份局部剖分对所有窗口都有效。由 312 得窗口内新分点数按格相加为 $O_c(1+N+j_i+L)$。原格角点出现数也在该界内。各格中完全包含的非退化三角形只用这些顶点，数目由平面图计数线性控制。乘权求和再加 (3)，得到 (1)。$\square$

这里的三角化可随所给窗口族及权改变。没有对事后任意一条查询线断言线性最大穿越数。

<a id="english"></a>

## Triangulating a segment arrangement for a family of convex windows

In a triangular frame let $N$ segments have $J$ proper crossings. Let convex windows $W_i$ of at most $c$ sides have weights $\lambda_i>0$ of sum $L$, and let $j_i$ denote the number of crossings in window $i$. Assume general position, including the supporting lines of the window sides. A partition into triangles with disjoint interiors avoiding every input segment in their interiors exists with
$$
 |\mathcal T|=O_c(1+N+J+(1+N)L),\qquad
 \sum_i\lambda_i z_i=O_c\left(1+N+J+(1+N)L+L^2+
                                      \sum_i\lambda_i j_i\right),
$$
where $z_i$ counts triangles overlapping $W_i$ in positive area. Neighboring subdivisions need not agree on their common boundary.

**Proof.** Shoot parallel rays both ways from segment endpoints only, stopping at the first obstruction. This removes the reflex angles at free ends and produces convex cells, also seen by following the concave and convex bounding chains between events. Their total side count is $O(1+N+J)$. Only $O(N)$ auxiliary segments have been used. For each window the number of cell sides met, with multiplicities, is $O_c(1+N+j_i)$. Count sides crossing its boundary against the original and auxiliary segments, and sides contained in it against their endpoints. Apart from true crossings there are only $O(1+N)$ vertices and all degrees are bounded.

Give the whole supporting line of each window side weight $\lambda_i$. Across all cells the resulting chord weights sum to $O_c((1+N)L)$ because each line meets each original or auxiliary segment at most once. The sum of local crossing products is $O_c(L^2)$ by uniqueness of line intersections. Apply Note 312 separately in each cell. This gives the size bound and a weighted line visit bound $O_c(1+N+J+(1+N)L+L^2)$. Every positive-area overlap with a triangle not contained in the window gives a boundary visit through the open triangle.

For the remaining triangles slightly enlarge the fixed window for counting vertices, avoiding chord ends on its boundary and keeping the same list of old vertices. The side count above still applies. A chord with one end inside and one outside gives a crossing of the enlarged window boundary, with at most two such crossings per supporting line across all cells. The added-point bound of Note 312 gives $O_c(1+N+j_i+L)$ new vertices inside, with cell multiplicities. The old vertices also obey this bound. The contained triangles use only these vertices, so planarity bounds their number linearly in each cell. Weight and sum to finish the proof. $\square$
