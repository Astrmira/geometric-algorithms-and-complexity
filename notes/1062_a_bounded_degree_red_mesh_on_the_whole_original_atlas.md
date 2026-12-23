# 1062　整张图册有有界度红网，每片同时负担凸包和柱内原边

2026-12-23 UTC · [逐点价格](1061_arbitrary_pairs_of_marked_fibres_and_the_projection_of_entering_rims.md#main) · [早期平衡剖分](984_balanced_boundary_triangulations_with_full_fiber_conflict_moments.md#triangulation) · [连续中间面](985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md#main) · [向角追踪](997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md#proof) · [English proof](#english)

<a id="main"></a>

## 1　一圈窄梯形

给凸多边形 $D$ 的一圈依次标出的互异点 $v_1,\ldots,v_k$，包括每个真正拐角，允许任意多点共线。对任意小的 $\eta>0$ 都可在内部取严格凸的 $k$ 边形 $w_1\ldots w_k$，使 $|v_i-w_i|<\eta$，且对应边之间的环带由严格凸四边形 $v_iv_{i+1}w_{i+1}w_i$ 铺满。

先取内点为中心，等比内缩一小量。此时所有环带四边形严格凸，各在相应扇区内。固定真正拐角的内缩像。在每条含分点的内缩直边上，把归一参数为 $s$ 的内分点向外法向移动 $\delta s(1-s)$。每一原直边上的新点列严格向外弯。拐角处的严格转向和环带四边形的严格凸性在充分小扰动下保持。沿原中心的辐条与各连接边组成的有限直边剖分也保持嵌入，因无关闭边有正距离，公共端点的不同射线次序不变。得到所需多边形。

每只环带四边形切成两三角形，内部凸多边形交替从两端取耳。所得三角形数为 $3k-2$，每个点的度有绝对上界。令 $w_i$ 依附于 $v_i$，每个原点及附点的合计使用次数仍有常数界。无需按边长或一边上分点数分尺度。

<a id="lists"></a>

## 2　接触和原边进入同时受控

对 1061 的各只 $Q$ 用其同步边界点，不加排内横线。用上节剖分 $\pi Q$，上下用同一张网。记 $a_-,U$ 为 $Q$ 的真实下、上界。对红三角形 $\Delta$ 记
$$
 \begin{split}
 C_\Delta&=\operatorname{conv}\bigcup_{v\in\operatorname{vert}\Delta}
                      \{(v,z):a_-(v)\le z\le U(v)\},\\
 V_\Delta&=\{(x,z):x\in\Delta,\ a_-(x)\le z\le U(x)\}.
 \end{split}
$$
前者只用三根列，后者保留全部真实换面。取一份名单 $I_\Delta$，含接触 $C_\Delta$ 的实际三角形及**实际原边接触 $V_\Delta$** 的标签。记 $c_\Delta$ 为其 $\mu$ 权，$\mu_i=p+{\bf1}_{i\in L}$。

**定理 1。** 可使
$$
          \boxed{\displaystyle
             \mathbb E\sum_\Delta e^{c c_\Delta}=O(N).}        \tag{1}
$$
所有比较都在原有格上作，不需要先把非条格切成梯形。各端沿正厚侧面按紧邻真实面的间隙接回后，三角网顶点度仍有绝对上界。

**证明。** 在一只格上让 $\eta$ 递减到零，每个新顶点趋向其原点，剖分的组合选择固定。真端高连续，故碰到 $C_\Delta$ 的标签必在相应极限三列凸包上留下接触，条件是 $\eta$ 对固定输入和本表已取得充分小。确实极限处不接触的紧集合有正距离，只有有限组。进入 $Q^\circ$ 且在该开部中有原边投影遇 $\Delta$ 的标签，也可以用**有效竖切**计。在非条格若其线和极限投影凸包不相交，充分小扰动后仍不相交；余者严格分离附属原点或经过其中一点，直接按 1061 第 3 节。这里不要求开部的进入点在极限时仍进入开部。带格则用每一附属原点的四角名单。

还须检查原边与 $V_\Delta$ 只在 $\partial Q$ 相遇的情况。若在投影内点且该横标也在 $\Delta^\circ$，对无关支撑的接触只能在一张实际上、下片相对内部横穿，沿原边略走即入开格；原顶点或两面开棱上的偶然相遇由一般位置排除。在 $\Delta$ 边界上可能刚走出 $\Delta$，只要该原边曾进入 $Q^\circ$ 且投影支撑交 $\Delta$，仍已由上一段的**支撑线**估计支付。若根本不进入 $Q^\circ$，不涉及格支撑的偶然擦碰仍不存在。对于 $L$ 的原边，按 1057 不会在 $\pi Q$ 内点接触。

最后在 $\partial\pi Q$ 上，三角形只能沿它的边或在角点接触该凸多边形的周界。角列接触已经在 $C_\Delta$ 内。若在三角形的整条边上，沿支撑投影走的原边至多一条。横穿边内的 $L$ 原边在实际高度已经列为标点，不可能投在同步小边内部；新内点本身不在周界。其余原边在相对开侧面内横穿会进入 $Q^\circ$，涉及上、下轮廓边的无关共点由一般位置排除。直接支撑的强制关联均由上述共线或标点覆盖。故每片只另加常数。由 1061 及原点有界使用次数得 (1)。同一投影列上各支撑的可能入射和重叠传递次数有常数界，故接回不增至无界度。$\square$

<a id="atlas"></a>

## 3　完整曲面上的用途

按 983 的公共细分检查，两份同步图册仍是 335 的上、下图册。可以直接对第 2 节的红网用 335 的同步插值和 985 的选高。内点 $w_i$ 是各格内的普通自由点。在不固定额外纯标记边时，指定可能的内部严格峰只有 $O(1+|R|)$ 个。每片所取的中间凸体包含在对应的 $C_\Delta$ 内，故有原预算下的中间切割。这是 1058 之外的另一种选高，**不能同时假设**此处每个中间体已达特殊片的整个真实高度。

给 $Q$ 内每片完整柱体 $V_\Delta$。这些是开内部两两不交的凸多胞体，可能有很多真实换面。对上层任一可直边实现的三角形 $D$，若用旧红顶点且仿射的 $h$ 在初始分隔面 $a$ 和 $U$ 之间，则
$$
     \{i:T_i\text{ 遇 }x\in D^\circ,\ a(x)<z<h(x)\}
          \subseteq\bigcup_{\Delta:\ \Delta^\circ\cap D^\circ\ne\varnothing}
                                                        I_\Delta . \tag{2}
$$
交叠按图册计。照 997，从真实片上严格命中点向一只仍满足严格高度差的角走；先遇底面、实际原边或到达角点，分别由 $C_\Delta$、$V_\Delta$ 内的原边、完整角列支付。穿过红边时可任选从 $D^\circ$ 接近的红片。这里名单没有把整只 $Q$ 的原边数复制给每一个 $\Delta$。对不是旧红顶点的新角仍应另计角列。

<a id="english"></a>

## English proof

Given any marked convex polygon with all genuine corners present, shrink it slightly about an interior point. Bulge the inner copy of each subdivided side outward by a sufficiently small multiple of $s(1-s)$ in normalized edge position. The inner polygon is strictly convex, and the annular quadrilaterals stay strictly convex and embedded. Split the quadrilaterals and triangulate the interior in zigzag order. Each original point and its approaching copy have bounded total incidence.

Use the synchronized boundary marks of Note 1061. For every resulting triangle list actual contacts of the three-fibre hull and actual rim contacts of the full column. Under sufficiently small perturbation, compactness charges hull contacts to the limiting hull. An entering projected edge on a nonband gives an active vertical plane. Its line meets the limiting projection, so it separates two old corners or passes through one. A band uses the repeated core estimate. No openness at the limit is required. Unrelated rim tangencies are excluded by general position. A marked rim can only meet the projected boundary. A transverse hit there is marked, and collinear support costs a single edge. Triangle corners use the closed fibre. Thus (1) follows with bounded incidence.

Apply the simultaneous interpolation on the full atlases. Each middle prism lies inside the corresponding three-fibre hull. Without additional marked-edge constraints the allowed internal peak count is $O(1+|R|)$. For an affine lift on an old-corner triangle, follow an actual hit to a corner with positive height difference. Hitting the initial floor, a rim or the terminal fibre is paid by the indicated local list. This gives (2) with no copy of a large parent rim list.
