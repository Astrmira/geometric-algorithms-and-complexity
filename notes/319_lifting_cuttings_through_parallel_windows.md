# 319　从底面切割提升到柱面与平行窗口的全部冲突门槛

2026-12-17 · [English proof](#english) · [按深度分割](318_cuttings_adapted_to_the_depth_of_windows.md#main) · [此前的零冲突构造](314_covering_vertical_plates_and_parallel_windows.md#budget) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md#sparse)

<a id="main"></a>

## 1　三维全部尺度

在平面给 $N$ 条闭线段 $s_a$，在三维中取柱面 $s_a\times\mathbb R$ 或其中的有界板片，每个标签计一次。另有 $q$ 个平行窗口 $W_i\times\{z_i\}$，底为至多 $c$ 边的闭凸多边形。记
$$
 J=\#\{a<a':s_a\cap s_{a'}\ne\varnothing\},\qquad
 M=\sum_i\#\{a<a':s_a\cap s_{a'}\cap W_i\ne\varnothing\}.
$$
不同标签可重合。取整数 $K_V,K_W\ge0$，写 $a_0=1/(K_V+1),\ b_0=1/(K_W+1)$，$R=1+a_0N+b_0q$。

**定理 1。** 存在四面体分割，每个开内部至多遇到 $K_V$ 个柱面标签和 $K_W$ 个窗口标签，规模为
$$
          \boxed{\displaystyle O_c(R^2+a_0^2 b_0 M).}           \tag{1}
$$
有界板片时分割覆盖整个空间，无界柱面时可在任意有界单形内要求结论。各单元开内部两两不交。比 [314](314_covering_vertical_plates_and_parallel_windows.md#main) 的进步在于 $M$ 项还得到两个柱面标签的抽样因子。若要求全部柱面零冲突且 $J$ 很小，314 的非齐次形式仍有用。

**手册口径。** 对 $n$ 张三角形，第一族每张的竖直投影为线段，第二族水平，令 $p=r/n$，取 $K_V=\lfloor 1/(2p)\rfloor$ 及 $K_W=\lfloor 1/p\rfloor-K_V$。于是 $R=O(r)$，规模为
$$
                         O(r^2+p^3M).                            \tag{2}
$$
若各柱面是一块竖直矩形板，由两张三角形给出，则对每块板只用一个底面标签，把 $K_V$ 改为 $\lfloor1/(4p)\rfloor$，$K_W=\lfloor 1/p\rfloor-2K_V$，仍有 (2)。更一般地每块由常数张给出时同理。当每个所计投影三元组在对应两块板与窗口上确有交点时，不同三元组可各选一组不同的输入标签，$M\le m$。例如所有板跨过全部窗口高度时，**第 7 问在此族上对每个 $r$ 都成立**，无须 $N=O(r)$ 或 $M=O(nr)$。一般只需 $p^3(M-m)_+=O(r^2+p^3m)$。若板片在不同高度截断，$M$ 可以远大于 $m$，所以这不是一般三维结论。[320](320_truncated_vertical_triangles_and_tilted_windows.md#main) 改在相邻图之间画真实迹段，在三维处理了任意截短的竖直板片。

<a id="lift"></a>

## 2　逐维提升

设底面维数 $k\ge2$，以闭 $(k-1)$ 单形代替线段，闭凸 $k$ 多胞体窗口至多有 $c$ 个面。$J$ 和 $M$ 改数 $k$ 个不同底面标签的公共交及再与一个窗口的公共交。

**命题 2。** 假设在维数 $k$，对 $u$ 个底面单形、$j$ 个有交的 $k$ 元组、任意整数 $K\ge0$，开内部冲突至多 $K$ 的切割可用
$$
          O_k\left((1+\lambda u)^{k-1}F(1+\lambda u)
                            +\lambda^k j\right),\qquad
                  \lambda=1/(K+1) ,                            \tag{3}
$$
其中 $F\ge1$ 不减。在维数 $k+1$ 的柱面和平行窗口问题中，规模为
$$
               O_{k,c}\left(R^k F(R)+a_0^k b_0 M\right).         \tag{4}
$$
各维数常数可依赖 (3) 的常数。只需在有界框内证明。手册形式蕴含 $F=1$ 的 (3)，因为 $1\le K<u$ 可用 $r=u/K$，$K=0$ 可复制一份输入按 [151 §4](151_handbook47_cuttings_and_exact_subdivisions.md#sparse) 处理。反过来 (3) 在 $F=1$ 时也给手册形式。

**证明。** 先取底面一般位置，使每个有交的 $k$ 元组有唯一交点。取包含各投影的大单形 $B$。用 [318 定理 1](318_cuttings_adapted_to_the_depth_of_windows.md#main)，每个底面标签给一个支撑平面，权 $a_0$，无窗口。每个窗口标签给它的面支撑及本窗口，权 $b_0$。指定位置取全部 $J$ 个交点，各权一，$h=1$。对选出的单形 $\Delta$，令 $u_\Delta$ 为遇其开内部的底面单形数，$w_\Delta$ 为遇其开内部的窗口数，$j_\Delta$ 为在其开内部有公共点的底面 $k$ 元组数。于是
$$
\begin{aligned}
 \sum_\Delta(1+a_0u_\Delta+b_0w_\Delta)^k & =O(R^k),\\
 \sum_\Delta (1+b_0w_\Delta)j_\Delta & =O(J+b_0M).
\end{aligned}                                                     \tag{5}
$$
第一行由两族标签不交得到。第二行只需 $D(y)=b_0\#\{i:y\in W_i\}$。没有把同一交点按相邻格的闭包反复计算。

在 $\Delta$ 内对底面输入使用 (3)，冲突门槛 $K_V$，费用至多
$$
             C\left((1+a_0u_\Delta)^{k-1}F(R)+a_0^k j_\Delta\right).
                                                                    \tag{6}
$$
为严格得到开内部的 $j_\Delta$，可先把 $\Delta$ 同心缩小到原开内部，裁剪各输入。各片为常数复杂度凸多胞体，拆成常数个单形，遇到低维接触可选避开临界位置的一列缩放。拆分后 $k$ 元组若用不同原标签，以常数倍 $j_\Delta$ 计。若原标签重复，则总数 $O_k(u_\Delta^{k-1})$，乘 $a_0^k$ 后并入首项。为免 $F$ 的自变量因拆分而增大，可把 (3) 的门槛先扩大到 $C_k(K_V+1)-1$，再对输出单元内至多 $C_k(K_V+1)-1$ 个实际冲突标签作常数参数的超平面补切，$K_V=0$ 时直接画常数个支撑。这样取 $C_k$ 不小于每标签拆分片数，(3) 的自变量不超过 $1+a_0u_\Delta$。把分割裁回小单形，取极限即得 (6)，开内部冲突有原输入点作见证，最终在小单形内。

在每只所得细单形上作直棱柱，高度取覆盖全部输入的有界区间。只看与原 $\Delta$ 开内部有交的 $w_\Delta$ 个窗口，按高度排序，每第 $K_W+1$ 项处作水平切割，同高只切一次。每个开层至多遇 $K_W$ 个窗口，所得每只棱柱只需常数个单形。所以 (6) 只需乘 $O(1+b_0w_\Delta)$。对第一项用 (5) 第一行，对第二项用第二行，并用 $a_0^k J\le R^k$，即得 (4)。

框外补齐和极限见 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general)。退化时在底面扰动，固定窗口高度。对任一空交的标签组，紧性保证充分小扰动后仍为空交，故 $M$ 不会增加。柱面可在共同外框内按整张禁区计。取满维极限单元后，任何原冲突在近似分割中仍有见证。$\square$

<a id="base"></a>

## 3　底面为平面时不需额外假设

给出 (3) 在 $k=2$、$F=1$ 时的论证。令 $\lambda=1/(K+1)$。在一般位置的三角外框内将各线段独立以概率 $\lambda$ 入样。画入样真线段的排列，从原端点和真交点向上、下作竖线到首次遇到排列或外框边界为止，外框顶点也相应处理。每个顶点只新增常数条竖线，故所得梯形及三角形数的期望为
$$
                        O(1+\lambda u+\lambda^2 j).
$$
每只梯形在保留其上下界及发出左右竖边的顶点所用的入样标签时，删去其余任意入样标签仍存在。上下边在左右界之间没有被删点以外的新断点，竖边终点仍由所保留上下界阻挡。也不会有新竖线穿进来，因为竖线的起点只会消失，且在梯形横坐标内部从外部进入须穿过未删的上界或下界。可先在更大框内使所有输入端点严格在内部，再裁回原框。

将入样标签再独立减半。与 [318 §3](318_cuttings_adapted_to_the_depth_of_windows.md#local) 相同，保留上述常数个标签与反向补回给出
$$
 \mathbb E\#\{T:\lambda l_T\ge v\}
        \le C e^{-v/2}(1+\lambda u+\lambda^2 j),
$$
其中 $l_T$ 为进入开梯形的原输入数。对尾部积分控制 $1+(\lambda l_T)^2$ 的总和。若 $l_T>K$，用冲突支撑直线的普通切割，成本 $O(1+(\lambda l_T)^2)$，$K=0$ 时精确排列。这里普通直线切割只用 [151 §3 引用的超平面结果](151_handbook47_cuttings_and_exact_subdivisions.md#general)。其余梯形直接三角化。取一份不超过期望的实现，极限去掉一般位置，即证 (3)。代入命题 2 得定理 1。$\square$

在 $k\ge3$ 时也可代入 [182](182_single_logarithm_cuttings_in_all_dimensions.md#result) 的 $F(t)=1+\log(2t)$。此时多出的因子只乘第一项。三维底面还可用 [210](210_three_logarithmic_factors_in_the_sparse_cutting.md#result) 的一般密度形式。

<a id="english"></a>

# Lifting cuttings through parallel windows at every conflict threshold

In three dimensions take $N$ cylinders over closed planar segments, or bounded plates contained in them, and $q$ horizontal windows over convex polygons with at most $c$ sides. Multiplicities are allowed. Let $J$ count intersecting segment pairs and $M$ count such pairs with a window containing a common point. Write $a_0=1/(K_V+1), b_0=1/(K_W+1)$ and $R=1+a_0N+b_0q$.

**Theorem.** There is a tetrahedral partition of size (1) whose open cells meet at most $K_V$ cylinder labels and $K_W$ window labels. For unbounded cylinders work in any prescribed bounded frame. For bounded inputs the partition covers all space.

In particular, for $n$ triangles projecting to vertical plates over segments or to horizontal windows, set $p=r/n$ and split $\lfloor1/p\rfloor$ between the two budgets as in §1. A vertical rectangle represented by two triangles uses two units per cylinder hit. This gives (2). If all counted tuples are realized by the actual plates at the window heights, $M\le m$ by choosing distinct actual triples for distinct projected tuples. This gives the Handbook bound at every scale in this family. The projected count may overestimate $m$ for truncated plates.

**Dimension lift.** In base dimension $k\ge2$ replace the segments by closed $(k-1)$-simplices and use convex windows of at most $c$ facets. Count intersecting base $k$-tuples in $J$ and count these with one window in $M$. Suppose the base admits (3) for every budget, with $F\ge1$ nondecreasing. Then the lifted system admits (4). The Handbook bound in the base implies (3) with $F=1$, using duplication at zero budget as in [151](151_handbook47_cuttings_and_exact_subdivisions.md#sparse).

First work in simple base position. Apply [318](318_cuttings_adapted_to_the_depth_of_windows.md#main) to a large base simplex. Supply the base supports with weight $a_0$, and the windows with their facet supports and weight $b_0$. Use all $J$ intersection points as unit atoms and $h=1$. For a terminal simplex $\Delta$ let $u_\Delta,w_\Delta$ count base labels and windows meeting its interior, and $j_\Delta$ count base tuples with their intersection in its interior. The two conclusions are exactly the estimates needed for (5), since at each atom $y$ the depth is $b_0$ times the number of windows containing $y$.

Apply (3) inside each simplex at budget $K_V$ to obtain (6). To use only interior intersections, first shrink the simplex into its interior, avoiding critical tangencies, and clip the inputs there. Split each piece into at most $C_k$ simplices. Tuples from different labels contribute $O_k(j_\Delta)$ and tuples with repeated original labels contribute $O_k(u_\Delta^{k-1})$, absorbed by the first term after multiplication by $a_0^k$. To keep the argument of $F$ at most $R$, first use budget $C_k(K_V+1)-1$ on the pieces, then refine with the actual conflicting supports at constant relative parameter or exactly at zero budget. Clip to the smaller simplex and pass to a limit. Any interior conflict has a witness eventually inside the smaller simplex.

Over every resulting fine simplex form a vertical prism. Sort all $w_\Delta$ windows of the parent by height and cut at the height of every $(K_W+1)$-st label, merging ties. Each open layer meets at most $K_W$ labels. Triangulating the subprisms multiplies (6) by $O(1+b_0w_\Delta)$. Sum using (5) and $a_0^k J\le R^k$. This proves (4). Perturb in the base only, keeping heights fixed. Empty projected intersections remain empty by compactness. In a common bounded frame pass to full-dimensional limits and use [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) for the exterior.

**Planar base.** For $k=2$ take each segment independently with probability $\lambda=1/(K+1)$ in a large triangular frame. Decompose the true sampled arrangement into trapezoids by vertical rays from endpoints, crossings and frame vertices to their first hits. The expected size is $O(1+\lambda u+\lambda^2 j)$ by counting vertices. A trapezoid persists under deletion when its top, bottom and the labels defining the sources of its two vertical sides are kept. The retained boundaries still stop the sides. No new source appears, and no ray from outside at an interior abscissa can penetrate a retained top or bottom. Use general position and a sufficiently large frame before clipping.

Thin by half independently. Retention of the bounded defining set and independent restoration, as in 318 §3, give expected count at most $C e^{-v/2}(1+\lambda u+\lambda^2 j)$ for trapezoids with $\lambda l_T\ge v$, where $l_T$ counts true original conflicts. Integrate for the second moment. If $l_T>K$ use an ordinary line cutting on those supports of cost $O(1+(\lambda l_T)^2)$, or the exact arrangement at zero budget. Otherwise just triangulate. Taking a realization and passing to limits proves (3) with $F=1$. The lift gives (1). $\square$
