# 314　柱面板片与平行窗口的切割，及一类重复下界的限制

2026-12-17 · [English proof](#english) · [平面窗口费用](313_triangulating_a_segment_arrangement_for_convex_windows.md#main) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [位反转下界](216_superlinear_cover_below_a_concave_roof.md#result)

<a id="main"></a>

## 1　空间结论

在坐标 $(x,y,z)$ 中考虑以下两类有标号的输入。

- 第一类分别含在 $N$ 个竖直柱面 $s_a\times\mathbb R$ 上，其中 $s_a$ 是平面闭线段。允许一个柱面容纳多张有界板片，甚至可以直接把整个柱面当作禁区。
- 第二类是 $W_i\times\{z_i\}$，其中 $W_i$ 为至多 $c$ 边的闭凸多边形。允许同高、重合及投影深度任意大。标签数为 $q$。

记
$$
 J=\#\{a<b:s_a\cap s_b\ne\varnothing\},\qquad
 M=\sum_i\#\{a<b:s_a\cap s_b\cap W_i\ne\varnothing\}.
$$
这里的交点只按平面原段和窗口计。对于截短的竖直板片，$M$ 可能计入实际三元组中没有的项。

**定理 1。** 给定整数 $K\ge0$，有覆盖空间、内部两两不交的四面体分割，每只开内部避开全部第一类，遇到的第二类至多 $K$ 张，规模为
$$
 \boxed{\displaystyle O_c\left(1+N+J+
           \frac{(1+N)q}{K+1}+\frac{q^2}{(K+1)^2}
                         +\frac{M}{K+1}\right).}                 \tag{1}
$$
对无限柱面，结论限定在任意给定的有界单形外框内。全空间版本的输入取有界板片。

**证明。** 先取一般平面位置。在包含所有投影的三角形内用 [313](313_triangulating_a_segment_arrangement_for_convex_windows.md#main)，每个窗口取权 $1/(K+1)$。在每只底三角形上作直棱柱，截在两个足够远的水平面之间。其开内部避开所有柱面。只看与本底三角形有正面积重叠的窗口，按高度排序。从低到高每第 $K+1$ 项的高度作水平切割，同高只切一次。任意相邻切割高度严格之间及两外段内都至多有 $K$ 项。离开每个窗口边界的相对内部点在其平面上稠密，故没有正面积重叠也不会贡献开内部冲突。

所得每个小棱柱只需常数只四面体。总费用为底三角形数加上 $\sum z_i'/(K+1)$ 的常数倍，$z_i'$ 是第 $i$ 个窗口访问的底三角形数。代入 313 得 (1)。固定外框为任意有界单形时可再裁剪，无界外部按 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) 补齐。

退化时只需在平面内取一般位置逼近。先前没有公共点的任意两原段、或两原段和一窗口，在充分小扰动后仍没有公共点，由紧性可见。可保持凸窗口的边数上界，竖直方向和水平高度不用扰动。把柱面在共同外框内当作全部禁区。取四面体顶点的收敛子列，弃去退化项。开内部冲突由严格内点及输入点的逼近传回，有限个非退化闭块的并覆盖外框。$\square$

<a id="budget"></a>

## 2　何时就是手册预算

**后续。** [319](319_lifting_cuttings_through_parallel_windows.md#main) 使两族都能使用冲突预算。[320](320_truncated_vertical_triangles_and_tilted_windows.md#main) 在三维平行窗口情形还去掉了投影三元组的限制，允许任意截短。下面保留本篇自身的推论。

考虑共 $n$ 张真实三角形，$m$ 为有交的三元组数。若每个计入 $M$ 的三元组都在两块相应柱面所给的真实输入和窗口中实现，则 $M\le m$。这里要求不同柱面的输入标签分开。以下默认去掉无标签的柱面，故 $N\le n$。一个具体实现是取覆盖全部窗口高度的竖直矩形板，每块用两张三角形拼成。只需在相交竖线上选包含该高度的一张三角形，来自不同原段对或不同窗口的三元组都不同。

- 令 $K=0$。只要 $M=O(n^2+m)$，即有 $O(n^2+m)$ 的零冲突分割。这允许两类规模都线性，允许第二类任意相互遮挡。
- 令 $p=r/n$、$K=\lfloor1/p\rfloor$。若 $(1+N+J)+(1+N)qp=O(r^2)$ 且 $p M=O(r^2+mp^3)$，便有所需的 $O(r^2+mp^3)$。例如只要 $N=O(r)$ 且 $M=O(nr)$ 即可。若每张柱面板由至少 $b$ 套互异标签的完整覆盖给出，$b\gtrsim 1/p$，则 $N\le n/b$，$b^2 M\le m$，也在预算内。

后一情形用的是原标签数。不能在只有一套时把 $M/(K+1)$ 擅自换成 $M/(K+1)^3$。本篇在所有尺度都把第一类当作零冲突处理。

## 3　对反面构造的约束

把任意平面线段排列沿同一个方向平移成板，再在不同参数处用三角形给出障碍，正是本篇的模型。即使单个平面排列沿某条参考线有很多同侧换面，且各窗口可单独选择形状和截面次序，只要 $M=O(n^2)$，整体仍然有二次精确分割。这排除了把这种装置重复放置来获得超二次下界的办法。它允许自由选择分割，未要求保住任一可见墙或单独填充预先给出的地形间区域。

尤其，[216](216_superlinear_cover_below_a_concave_roof.md#result) 的一个局部实例确实需要超线性代价。若试图把多处这样的费用相加，使用全程共用的平移板和与平移方向横截的平行窗口来节约输入标签，就要同时检查 $M$。在真实三角形覆盖全部所计交点的情形，增大 $M$ 会同步增大手册允许的 $m$ 项。若改变切片时允许线段端点或斜率移动，平面分割不再自动沿整段平移，(1) 没有处理这种自由度。

<a id="english"></a>

## Vertical plates and parallel windows

Let the first obstacles be bounded subsets of $N$ vertical sheets $s_a\times\mathbb R$ over closed planar segments. Let the second family be $q$ labeled horizontal copies $W_i\times\{z_i\}$ of convex polygons with at most $c$ sides. Let $J$ count intersecting segment pairs, and let $M$ count triples of a pair of segments and a window with a common projected point. For each integer $K\ge0$ there is a tetrahedral partition avoiding all first obstacles in open interiors, with at most $K$ second labels per open tetrahedron and size
$$
        O_c\left(1+N+J+\frac{(1+N)q}{K+1}+
                     \frac{q^2}{(K+1)^2}+\frac M{K+1}\right).
$$
Inside a bounded frame the first obstacles can be the entire sheets.

**Proof.** Apply Note 313 with weight $1/(K+1)$ for each window. Extrude the base triangles between distant horizontal planes. Each open prism is free of the first obstacles. In each prism sort the windows overlapping the base triangle in positive area by height. Cut horizontally at every $(K+1)$st height, merging ties. The open slabs between cuts, including the two end slabs, meet at most $K$ labels each. A window point in an open base triangle would imply positive-area overlap by density of the relative interior. Triangulating each slab at constant cost gives the claimed bound by the two estimates of Note 313. Clip to a large simplex and complete the exterior for bounded input. For degeneracies perturb the planar data. Compactness prevents new nonempty pair and triple intersections for sufficiently small perturbations. Take convergent subsequences in a common frame and pass open-interior witnesses to the approximations, discarding flat tetrahedra as in Note 151.

For $n$ actual triangles and $m$ intersecting triples this gives the exact target $O(n^2+m)$ at $K=0$ whenever $N+q=O(n)$ and $M=O(n^2+m)$. In particular $M\le m$ for vertical rectangular plates triangulated into two labels and spanning all window heights, using disjoint labels for different plates. For $p=r/n$ and $K=\lfloor1/p\rfloor$ the desired bound holds if $N=O(r)$ and $pM=O(r^2+mp^3)$. One example has at least $b\gtrsim1/p$ disjoint labeled full covers per vertical plate, whence $N\le n/b$ and $b^2 M\le m$.

Thus one cannot obtain a superquadratic exact lower bound at quadratic triple count by repeating difficult planar traces as parallel extrusions with arbitrary parallel transverse windows covering only a quadratic number of projected crossings. The argument permits arbitrary choices of triangulation. Moving the planar traces with the slicing parameter, or allowing false projected triples without a bound, lies outside this conclusion.
