# 322　向上射线的无界面总复杂度与有真实横截边的空间切片

2026-12-17 · [English proof](#english) · [同一直线起步](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) · [原边墙面](163_visible_edge_walls_and_segment_envelopes.md#model) · [通道的口径](267_inserting_crossings_in_convex_slice_channels.md#setup)

<a id="main"></a>

## 1　射线本身可以几乎平行

**定理 1。** 平面上 $n$ 条向上射线的排列，其所有无界面的边界复杂度之和最坏为 $\Theta(n\alpha(n))$。即使要求射线的方向都在竖直方向旁任意预定开角内，每条射线都穿过同一条水平直线，且只计接触该直线的无界面，仍有同阶。计边和顶点时按面计重。这里是**多张面之和**，单张面的线性上界见[射线排列综述，第 20 页](https://users.cs.duke.edu/~pankaj/publications/surveys/ds-survey.pdf#page=20)。

**证明。** 对 [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) 的下界输入，将横轴统一压缩使所有起点 $s_i$ 都在 $(0,\epsilon)$，纵向可按同一倍数压缩。取半平面 $z>0$ 上的变换
$$
                          (u,v)=(x/z,1/z).
$$
第 $i$ 条原段的正高部分恰映到
$$
                u=s_i v+1/a_i,\qquad v\ge 1/(a_i(b_i-s_i)).
$$
每个真换线点 $(x_*,z_*)$ 正下方的开竖段映为从对应交点向无穷远的开射线 $u=x_* v$，它不遇任何输入射线。故该顶点接触一张无界面，且此面遇到任意充分高的水平直线。一次取足够大的高度，可以同时穿过每条射线和所有用到的面。上述变换单射，所有真换线点各自计数。

反向，以大圆截短所有射线，圆内含全部有限交点、端点，以及在各无界面通向无穷远的路径上所需的有限部分。截短后每个原无界面都在截短线段排列的同一个外面中，原来接触这些无界面的交点仍在该外面边界上。一般位置下按面的重数有常数界。用[线段排列的单面上界](https://arxiv.org/abs/2512.11445)和端点数得上界。若允许非简单交点，可直接按截短后外面在各顶点的角出现计数，每个原来的无界角仍在外面上。沿重线部分只计排列的几何边，方向相同且共线的射线取并，方向相反时至多给两段或整线，原端点另加 $O(n)$。$\square$

<a id="ground"></a>

## 2　参考段穿过每条真截段，仍可看见超线性次换面

给一般位置的平面线段和额外的参考段 $e$，从各真段端点竖切到首次遇到其他段，不把 $e$ 当作障碍。按照 267，计开内部遇 $e$ 的各凸通道上下界的同侧换线，写 $X_e$。其中沿同一列可从 $e$ 直接到达的计 $D_e$。

**推论 2。** 即使 $e$ 在相对内部横穿每条真段的相对内部，且所有真段斜率在同一个任意窄的正开区间内，也能有
$$
                       X_e\ge D_e=\Omega(n\alpha(n)).
$$
将 321 的每个起点向左沿原支撑线延长一小段，取横轴上覆盖全部端点横坐标的 $e$。取延长量充分小，各真换线及其开竖段不受影响。换线列上没有端点竖线，也避开其他横穿的横坐标。在正下方贴近换线的通道内，直至 $e$ 的整段及 $e$ 上对应点都没有障碍。于是每次真换线均被计入。

这一条件中所有真段确有一条公共横截段。若先将这条横截段画进排列中，再只取一张面，和把它拿掉、计一切被它遇到的通道，是两种不同计数。尤其不能直接把 [183](183_dominating_segments_and_single_face_complexity.md#result) 中一条支配段的好处代入第二种计数。

<a id="space"></a>

## 3　所有参考边都遇到全部板片，且每张板片在框内只有一条截断边

**定理 3。** 有 $2n$ 张三角形，其中 $n$ 张为竖直板片，$n$ 张在不同水平面上，各有一条指定的参考边。每条参考边在其相对内部穿过全部板片的相对内部，真实三重交数为零。它们满足

1. 对一个固定方向，仅在这 $n$ 条参考边上要求 [163 的首障碍墙](163_visible_edge_walls_and_segment_envelopes.md#model)，就迫使精确四面体分割使用 $\Omega(n^2\alpha(n))$ 个单元。
2. 自由分割在所有尺度都有 $O(r^2)$ 上界，精确端为 $O(n^2)$。其中一个包含全部下界见证和参考边的公共局部框内，每张板片的域可只由它在支撑面内的一个半平面裁出。

**坐标和证明。** 采用 $(x,y,z)$ 坐标，板片的竖直方向取 $y$，强制墙的方向取 $z$。用 321 的线段数据，令第 $j$ 张板片的支撑为
$$
                            z=a_j(x-s_j).
$$
各板片沿 $y$ 延伸，底面坐标取 $(x,y)$，以 $x=b_j$ 作一条边，底面三角形放在 $x\le b_j$ 一侧。选择 $L<\min s_j$ 和 $U>\max b_j$。每个底面三角形可取到覆盖 $[L,b_j]\times[-2,2]$，除 $x=b_j$ 上的点外都在其内部。具体可把尖端放到 $(L-1,0)$，将 $x=b_j$ 上的边向两侧取得足够长。在公共框 $[L,U]\times[-1,1]\times[-H,H]$ 内取 $H$ 足够大，只有 $x=b_j$ 这道截断。左端以外延长的部分均在 $z<0$，不妨碍从上方看见原真换线。

取 $n$ 个不同的 $y_i\in(-1,1)$，每张参考三角形都在 $y=y_i$ 内，取
$$
                         e_i=[L,U]\times\{y_i\}\times\{0\}
$$
为底边，第三点取在很窄的 $-\epsilon<z<0$ 内。每条板片支撑与 $e_i$ 横截于 $x=s_j$，处于双方的相对内部。三张板片不能相交，因为平面模板支撑不三线共点。两张参考三角形也不相交。两张板片支撑若相交，其共同直线上 $z$ 是一个非零常数，因为 $s_j$ 互异。取 $\epsilon$ 小于全部这些常数的绝对值，便无真实三重交。

在每个 $y_i$ 上方，任一真换线正下方沿 $z$ 方向的开段没有其他输入。从 $e_i$ 发出的墙因此在换线点附近、两板片下方完整存在。为看清为何每处都需要一个剖分顶点，在换线点附近取开扇区
$$
              y>y_i,\qquad z<a_j(x-s_j),\qquad z<a_k(x-s_k)
$$
中的一般点列趋向该点。取一只闭四面体覆盖子列，点列可避开全部单元边界。该四面体在点的邻域内只能位于上述扇区闭包内。穿过任一完整板片会产生内部真冲突，而在两板片以下越过 $y=y_i$ 会穿过所要求的墙。三条紧支撑法向独立，扇区闭包在该点处为尖锥，故该点只能是四面体顶点。不同层、不同换线给不同点。除以四即得第一项。第二项由 [320 定理 1](320_truncated_vertical_triangles_and_tilted_windows.md#main) 对 $y$ 方向直接给出。

**方向与范围。** 这里特意用了两种方向。下界只约束预先固定的 $z$ 方向。若想同时限制许多方向，应另看 163、[257](257_a_saddle_grid_for_arbitrary_preliminary_walls.md#result)。本篇单独表明，将三角形在局部化后限制为只有一条截断边的板片，并使每条查询边都横穿所有板片，仍不能直接用首障碍墙得到二次界。它没有否定手册第 7 问。$\square$

<a id="english"></a>

# Upward rays and slices with an actual transversal

**Unbounded faces.** The total complexity of the unbounded faces of an arrangement of $n$ upward rays is $\Theta(n\alpha(n))$ in the worst case, even when all directions are in a prescribed small open cone about vertical and one counts only unbounded faces met by one horizontal line meeting all the rays. This concerns the sum over faces. The [single-face bound](https://users.cs.duke.edu/~pankaj/publications/surveys/ds-survey.pdf#page=20) for rays is linear.

Scale the construction of [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) to have all starts in $(0,\epsilon)$. The projective transformation $(u,v)=(x/z,1/z)$ on $z>0$ maps each positive-height segment to the ray $u=s_i v+1/a_i$ starting at $v=1/(a_i(b_i-s_i))$. The open interval vertically below each proper switch maps to an unobstructed ray out to infinity. Choose one horizontal line high enough to meet all these unbounded faces and all input rays. For the upper bound truncate the rays outside a disk containing all finite vertices and starts. Every old unbounded face is contained in the outer face of the segment arrangement, with its incident angles still on that face. Use the single-face bound for segments. Collinear overlaps may first be merged and the original endpoints counted separately.

**A transversal.** Extend all starts in 321 a sufficiently small distance backwards on their supports. A horizontal reference segment $e$ on the axis now properly crosses every input segment. All selected switches and the vertical visibility immediately below them remain unchanged. No endpoint cut has their abscissa. Thus the open convex channels of 267 met by $e$ have $X_e\ge D_e=\Omega(n\alpha(n))$ same-side switches, even counting only those directly visible from $e$. Keeping the transversal as a barrier and counting one face would give a different problem.

**Space.** Use $n$ plates supported by $z=a_j(x-s_j)$, extending in the $y$ direction. For $L<\min s_j$ and $U>\max b_j$ choose the triangle in the $(x,y)$ coordinates of plate $j$ with apex $(L-1,0)$ and base on $x=b_j$ long enough to contain $[L,b_j]\times[-2,2]$, strictly off the base. Inside a common box $[L,U]\times[-1,1]\times[-H,H]$ only that base clips the supporting plane. The extension to the left of $s_j$ is below height zero.

At $n$ different $y_i\in(-1,1)$ put thin triangles in $y=y_i$ with base $e_i=[L,U]\times\{y_i\}\times\{0\}$ and third vertex slightly below zero. Each base properly crosses every plate. The plate supports have no concurrent triple. Each intersection of two supports has a fixed nonzero height by distinct starts. Keep the thin triangles closer to zero than all these absolute heights, so there is no actual triple.

For walls in the fixed $z$ direction, each proper switch over each base is approached by a wall patch below the two plates. In a small neighborhood take a sequence of generic points tending to the switch in the open sector $y>y_i$ below both plates. A tetrahedron containing a subsequence must locally remain in that closed sector. Crossing a plate would violate exactness, and crossing the plane $y=y_i$ below both would violate the wall. The sector is pointed by independence of the three normals, forcing the switch to be a vertex. All these points are distinct, so the walls force $\Omega(n^2\alpha(n))$ tetrahedra.

Free partitions have size $O(r^2)$ at every scale by [320](320_truncated_vertical_triangles_and_tilted_windows.md#main) with the $y$ direction, including zero conflicts at the exact end. The lower bound used only one prescribed wall direction. It does not contradict the Handbook bound. $\square$
