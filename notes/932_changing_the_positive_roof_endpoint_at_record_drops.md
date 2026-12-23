# 932　沿真实屋面传递弦，只在前缀最低点更换正端

2026-12-23 · [长列闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [对岸的整排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [严格负端](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#main) · [一次截短](676_shortening_a_chord_once_at_its_positive_end.md#one) · [旧的行距代价](680_an_averaged_escape_cost_for_strips_with_unbounded_excursions.md#main) · [整数复算](../experiments/handbook_20261223/roof_routes.py) · [English summary](#english)

**适用范围。** 这里在 633 的抽样和未截短曲面上提取局部换端工具。另用 782 的抽样时，[796](796_sharp_three_dimensional_cuttings_for_all_straight_through_paths.md#main) 已处理全部直通路径，[819](819_the_three_dimensional_cutting_for_all_column_trees.md#main) 已处理整树。本篇的路径充分条件不扩大该整树定理的覆盖范围。

<a id="main"></a>

## 1　任意四边形曲面上的一条路

沿用 633 中未经额外截短的长列曲面和 612 的抽样。真面为 $R$，纯标记为 $G$，$p=r/n$，$N=r^2+mp^3$。朝上写出一端，朝下的一端翻转。以下在一般位置下作估计，最后的普通切割可以取极限。每张纯标记三角片在本投影上以仿射高度 $g$ 代表其**平面**。只有验证落在原片后才计实际接触。

使用 [676 引理 1](676_shortening_a_chord_once_at_its_positive_end.md#main) 的固定半径价格。每条极大行 $\rho$ 有一份 $B_\rho$，包括行图、两条蓝边的整段以及两端对岸单格的价格。每个选中端线记录 $q$ 有一份 $C_q$，包括其普通真交整段 $\widehat f$ 及 671 的 $J_Q(f)$。允许放大常数。记所有价格为 $P_v$，则
$$
                    \mathbb E\sum_v\exp(cP_v)=O(N).                \tag{1}
$$
只在长列的接缝或末端使用上述记录，不指定某条未选择的内部折线有同样的价格。

给任意完整矩形 $K$，其行范围为 $[s,t)$。称 $V_K$ 为四角的上凸壳图。已接触两端蓝整段的标记由两端相邻的极大行支付。其余接触由 [637 引理 2 的横贯论证](637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through) 分成两个方向。先看 $s$ 为负端，即 $g<U$ 在下端，$g>U$ 在上端。这里只说在矩形两条蓝边上，$U$ 为真高度。令 $\rho$ 为首行，向左或向右沿这条极大行走到头。只在实际相配的长列间移动，沿路对齐行号。起步取 $K$ 在该方向的最外列，初值 $u=t$。

在一条缝上，从本列走入邻列时，件件都按首行 $\rho$ 的实际配对读。令 $b$ 为邻列在此处的上端。若 $b\ge u$，保持 $u$。若 $b<u$，把**邻列在这条缝上选中的上端**加入表，并作 $u\gets b$。下端始终是 $s$，故每次都有 $s+1\le b$。到首行的末端停止。表记作 $D_s^\to(K)$ 或 $D_s^\leftarrow(K)$。它只收严格刷新最小值的上端，若取另一方向的符号则反转行号。

**定理 1。** 对每个负号方向各任选一路，有
$$
 |G(V_K)|\le C\left(
       B_{\rho_s}+B_{\rho_t}
       +\sum_{q\in D_s(K)}C_q+\sum_{q\in D_t(K)}C_q\right).       \tag{2}
$$
左右两路可以分别取较便宜者。标签层面还可将同一个负端的两条路所给的名单取交集。与沿途通过的列数和每步下降的行数无关。只需极大行沿途所属的实际列和缝，无须整张列接触图为路径或为树。

<a id="proof"></a>

## 2　截短处为什么仍在真实三角片上

按 [676 §2](676_shortening_a_chord_once_at_its_positive_end.md#main) 或横贯论证，从 $K$ 的外侧得到红弦上的实际接触，两端严格异号。每经过一列，保持如下事实，或者已经由一份所列价格支付。

1. 红弦连接同一侧上 $s,u$ 的两个真实高度点。标记在弦上有实际接触，$s$ 为严格负端，$u$ 为严格正端。
2. $s$ 的蓝整段已由 $B_{\rho_s}$ 覆盖，$u$ 的蓝整段由 $B_{\rho_t}$ 或最近一次换端线的 $C_q$ 覆盖。沿同一行的普通接头不会经过第三张真面，故一直用同一整段。

最重要的是 $b<u$ 的情形。由 [641 §3](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends)，紧靠本列真上沿之下，对岸是同一个开格 $Q'$ 的同一排，**覆盖整个本列侧区间**。对岸的长列虽止于 $b$，该排仍覆盖旧弦的 $[s,u]$，其上可以还有别的列或单格。$b$ 是对岸的一条选中端线。这里若只知两侧在首行接触，推理就不成立。

由于 $Q'$ 的下沿凸、上沿凹且端点取真高度，旧弦在闭 $Q'$ 内。原弦接点在原片的相对内部，因为 [629 定理 1](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) 排除了标记边在整个闭层里出现。取接点两侧很近的异号点，略向开格推入，连段上仍有原片内的交点。这证明原片进入 $Q'^\circ$。其相对边界不进这个开格，故平面与闭 $Q'$ 的整个截面都在原片内，见 [671 引理 2](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#strip)。

先排除新端线或旧正端线有等高的情况，等高就是实际接触，由相应蓝整段支付。否则新端线在 $Q'$ 这一排上严格同号，旧正端线严格为正。

* 若新端线为负，则标记属于 $J_{Q'}(b)$。用 $u$ 作该定义中的那条正线，支付 $C_q$ 后结束。特别地，没有逐行支付 $[b,u)$。
* 若新端线为正，把旧弦换成 $[s,b]$ 的弦。新弦仍在闭 $Q'$ 中，严格异号，故它与平面的交点是**真实**接触。正端改为 $b$，用 $C_q$ 记住新蓝整段。

若没有换端，旧弦本身仍可使用。过邻列时，对 $[s,u)$ 这一整只单列矩形用 637 横贯。弦接点在它的图上，由闭层避边，接触要么到达某条蓝边，要么到达另一红侧，仍是原来的两种严格符号。只有一行也可如此做，或直接用首行价格。沿途次数再多都没有新收费。极大行必有端点，因为展开后沿同一方向在一条直线段上严格前进，有限格不能构成回路。末端对岸的已删单格在 $s$ 有选中端线，其所在整排覆盖最后的 $[s,u]$。应用同一个完整截面论证和 671 负端名单，由 $B_{\rho_s}$ 支付。上端为负对称，合并即得 (2)。$\square$

<a id="cost"></a>

## 3　路径分支上可以计算的充分条件

取 [675 的全套步骤](675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#schedule)，两端任意折返。对每一步 $X$ 的一张或两张**旧图**，各用 (2)。可改用 676 §2 的本处选线价，或保留 680 的单次按行截短作为备选，任选能证明覆盖的名单。把得到的行记录、选线记录记为多重集 $A_X$。真行直接记其行价。可在看完全表后选路线。给定抽样后，对辅助随机选择 $\xi$ 取期望，置
$$
  d_v=\mathbb E_\xi\sum_X |A_X|^2\,{\rm mult}_v(A_X).
$$

**推论 2。** 这些路径分支与 631 中间体合计有期望大小
$$
       O\left(N+\mathbb E\sum_v d_v\log^3(2+d_v)\right)           \tag{3}
$$
的普通切割，还可避开全部标记。用列端序列及固定择路规则时，附加量不需要知道谁是实际横穿的三角片。

**证明。** 由 [629 式 (3)](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sides)，一步所遇的纯标记可由旧图的接触支付，故 $g_X\le C\sum_{v\in A_X}P_v$。立方后用 Hölder，不丢掉各项的重数。条件求和得到 $C\sum_v d_vP_v^3$。由
$$
              d y^3\le C_c(d\log^3(2+d)+e^{cy}),\qquad d,y\ge0,
$$
及 (1)，代入 [675 式 (2)](675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#main)。此处路线只估计已由该篇转移到原输入的那批步骤，不用于决定删样的候选几何。终态整列拆分沿用 635。$\square$

## 4　行距与换端数可以任意分离

在路径列的行号模型里取
$$
         [0,H),\quad[0,2H),\quad[0,H),\qquad H\ge 2 .
$$
对中央列的 $[0,2H)$，若坚持把上端先一次退到首行任一端，须退 $H$ 行，途中只刷新一次。该图的下端恰是选中点，所以它还有更简单的支付方法。若改成 $[1,2H-1)$，$H\ge4$，相同行距是 $H-1$。还可改成 $[\lfloor H/2\rfloor,\lfloor 3H/2\rfloor)$，两个端点都远离本列的两个选中点。这里比较的是两种**路费中的离散参数**，不宣称排除全部先前的切割方法。

任意长的严格下降链依然可能产生很多次换端，很多矩形也可能同时选用同一条缝。未证明 (3) 的附加项对所有路径都是 $O(N)$，也没有由 675 得到非路径分支上的全输入删样转移。

<a id="english"></a>

## Proof in brief

Follow the maximal row at the negative end of a roof chord. Keep the positive end until a neighboring column has a strictly lower top. Across a seam, the opposing cell covers the entire old side even if the opposing long column ends earlier. The old chord lies in that closed cell by convexity and concavity. The actual intersection enters its interior by a small perturbation of the sign-changing segment, and the absence of marked boundaries makes the supporting section complete there. At a record drop the newly selected endpoint either pays for the crossing or supplies a new positive end. This proves (2) in either direction. In a path, cubing the total lists and averaging with multiplicities gives the weights $d_v$. The exponential moments absorb the residual cubic costs at the price in (3).
