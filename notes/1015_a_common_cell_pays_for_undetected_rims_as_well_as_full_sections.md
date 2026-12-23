# 1015　各角通到一个公共块，未穿棱的冲突也能按单角支付

2026-12-23 UTC · [平均迹数](1013_expected_trace_prices_and_sampled_binary_rank.md#main) · [沿列的前缀](1014_moving_tetrahedra_in_a_vertical_atlas_with_local_holes_and_rims.md#column) · [单一凸包](999_charging_full_sections_by_unpaired_point_records_and_boundary_cones.md#main) · [English proof](#english)

<a id="main"></a>

## 1　通往同一处的不同区域

在固定维 $d\ge2$ 使用 1013 的条件模型。余维一闭单形和整超平面均可，每点至多落在 $d$ 张支撑上。可删去小资料已知的真标签。以下凡称预定，均只依赖小资料。

每名 $a$ 给一个固定点 $x_a$ 和经过它的一条直线。实际角 $v$ 可以在该线上移动。给定一批公共块 $C$，每块有一点 $o_C$。为允许的组合 $(a,C)$ 预定一个紧多面体集合 $Y_{aC}$，可以非凸。定义
$$
 B_{aC}=\{i:\partial_{\rm rel}T_i\cap Y_{aC}\ne\varnothing\},
 \qquad
 k_{aC}=\dim H_1(Y_{aC};\mathbb F_2)+\sum_{i\in B_{aC}}q_i .
$$
可将 $Y$ 换成有给定连续分片仿射空间映射的紧多面复形，上式的相交在像中判定，路须有给定端点的连续提升。给各名下的组配正权 $\pi_{aC}$，对固定 $a$ 的和至多一。

大资料里任选开部避开全部真面的满维单形 $\sigma$、其各角的名字及同一公共块 $C$，满足

* 有一点 $y\in\sigma^\circ$，对每个角，三段路 $[x_a,v]+[v,y]+[y,o_C]$ 全在 $Y_{aC}$。最后一段各角相同。
* $\sigma^\circ\subseteq\bigcup_{v}Y_{a(v)C}$。只要求这些集合一起覆盖，不要求某一份包含所有角。

以 $b_v$ 为第一段上真单形的严格相对内点横穿数，不计端点。令 $w_\sigma$ 为实际进入开部的总权。

**定理 1。** 有每名一个价格 $U_a\ge1$，条件指数矩一致有界，使所有选择同时满足
$$
 \boxed{\displaystyle
 w_\sigma\le C_d\sum_{v\in{\rm vert}\,\sigma}
       \left[U_{a(v)}+b_v+\log\frac{1+k_{a(v)C}}{\pi_{a(v)C}}\right].}  \tag{1}
$$
$C_d$ 也可依赖 1013 的固定权界。式 (1) 不含棱未发现的原边界权。若 $[x_a,v]$ 留在一只满维真面空凸体的闭包内，可取 $b_v=0$。允许同名多次使用。

<a id="rim"></a>

## 2　看不到的原边界也只有多项式多种迹

固定 $(a,C)$，在 $B=B_{aC}$ 内取所有开单形的命中向量，表外置零，另加全零行。这是固定 VC 维的一个子类。事实上对 $j$ 张已给输入，开单形用 $d+1$ 个仿射不等式表示。与输入相遇可写成固定维线性可行性，未知量是输入内点的重心坐标（允许为零）。逐一消元，按系数正、负、零分支，保留严格性，得到有界项数、有界次数的符号检验。在 $|W\cap B|$ 个坐标上有至多 $C_d(1+|W\cap B|)^{c_d}$ 份限制。这里若把不同 $B$ 的类混合，不能直接断言仍有固定 VC 维。对**每份 $B$ 单独**应用 1013。限制坐标数的固定阶矩由独立性或 1013 第 4 节给出。实际 $\sigma$ 在观察位上全零，比较零行，得到
$$
    \sum_{i\in B:\ T_i\cap\sigma^\circ\ne\varnothing}\mu_i
             \le C_d\big(D_{aC}+\log(1+k_{aC})\big),                \tag{2}
$$
其中 $D_{aC}$ 条件指数矩有统一界。式中命中点不必在 $Y_{aC}$ 里，甚至不必在原边界附近。只需**标签**属于 $B$。由覆盖条件，任何相对边界进入开部的标签都由至少一项 (2) 支付。

<a id="full"></a>

## 3　共同末段逐位消去

采用 1014 的稳定穿越位，对每个 $(a,C)$ 取 $Y_{aC}$ 内全部允许三段路的奇偶记录。各对的起点、终点均固定。两条路的差是闭路，删去 $B_{aC}$ 后经 $Y_{aC}$ 的一维同调分解。因此由 1013 式 (3) 和 1014 第 2 节，一份表的平均迹数至多 $C_d(1+k_{aC})^{c_d}$。所有路表属于**同一个**有界段数的 VC 类。在 1013 式 (1) 中同时比较各表记录，不需要为伙伴另付价格。

对实际的两路，最后一段精确消去。中间段在真位上只有端点支撑例外，因为除原角外整段在单形开部。第一段真位只收 $b_v$ 和端点例外。故两路差的总权受两名价格、两个 $k$ 的对数及两个 $b$ 控制。为取回两条中间段的差，还需加回两个第一段的总权。每个名字只须沿固定直线向两头各用一次 1014 第 3 节，额外支付一个有条件指数矩的价格及 $O(b_v)$。稳定读数与严格横穿只在端点支撑上可能不同。

未由 (2) 支付而实际进入的输入，在 $\sigma^\circ$ 里是完整支撑截面。忽略过 $y$ 或顶点的常数个支撑，必有两个角严格异号，它们通到 $y$ 的两段恰有一段真正横穿。只比较一个固定角和其余各角已足够。各项合计给出 (1)，暂时价格按 $(a,C)$ 计。若一族 $D_{aC}$ 有统一的 $\mathbb E e^{cD_{aC}}\le M$，则
$$
 \exp\!\left(c\max_C\{D_{aC}-c^{-1}\log(1/\pi_{aC})\}\right)
             \le\sum_C\pi_{aC}e^{cD_{aC}} .
$$
添常数并合并有限种价格即可按单名计。第一段真横穿的消失同 1014。$\square$

<a id="english"></a>

## English proof

For each name fix an anchor on a line. An allowable common block $C$ has a fixed point $o_C$. A prescribed polyhedral region $Y_{aC}$ for each name and block may be nonconvex. A real-empty simplex is eligible if its open interior is covered by its names' regions and there is an interior point $y$ such that every route from anchor to actual vertex to $y$ to $o_C$ stays in the corresponding region. The vertex may move along the named line. The cost in (1) uses the log of one plus the region's first Betti number and conditional rim mass, plus the log inverse prior for the block, the observed anchor-connector crossings, and one exponentially integrable price per name.

For each region separately, restrict the class of open-simplex hit records to labels whose rims meet that region, also including zero. This class has bounded VC dimension by elimination in a fixed-dimensional system of linear inequalities, with sign cases for its coefficients. Its expected trace count on the independent sample is polynomial in one plus the expected number of selected rim labels. Apply Note 1013 against zero. This pays all actual hits of these labels even when the hit is elsewhere. The covering condition pays every rim entering the simplex.

Use stable crossing parities of the three-segment routes as in Note 1014. All routes for a fixed name and block have fixed ends. On nonrim labels their differences factor through first homology, so Note 1013 bounds the expected trace count by a polynomial in one plus $k_{aC}$. All route families belong to the same bounded-VC class. In pairwise comparisons the last segment cancels. The middle segment can have no strict real crossing. The first segment is a prefix on a named line, with total weight controlled by its real crossings and one exponential excess. End-support exceptions cost a constant. Every remaining actual hit is a full section, detected by comparing middle segments from vertices on opposite sides of the support. Finally take the prior-weighted maximum over blocks for each name. This proves (1).
