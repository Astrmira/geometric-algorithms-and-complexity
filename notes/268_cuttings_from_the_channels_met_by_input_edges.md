# 268　三维切割只需为原边穿过的通道付费

2026-12-17 · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [补回交点](267_inserting_crossings_in_convex_slice_channels.md#main) · [有序竖直空隙](166_three_stage_cutting_with_ordered_vertical_gaps.md#decay) · [计算与两类换面](269_pricing_slice_channels_and_lateral_switches.md)

<a id="result"></a>

## 1　结论

给三维中 $n$ 张有标号的闭三角形，$m$ 个无序三元组有公共点，$1\le r\le n$，$p=r/n$。先固定 [166 §1](166_three_stage_cutting_with_ordered_vertical_gaps.md#result) 的一般位置、竖直方向和大四面体 $Q$。对每条原边 $e$，竖直平面记为 $P_e$。在 $P_e$ 中画其他标签的真实截段，**不画 $e$ 自身**。取样本 $R$，每个标签独立以概率 $p$ 入样。用 [267 §1](267_inserting_crossings_in_convex_slice_channels.md#setup) 的端点竖线和参考段 $e$，数开内部遇到 $e$ 的通道，记其中的同侧换线总数为 $X_e(R)$。无论 $e$ 的标签是否在 $R$，都按上述办法排除自身。

**定理 1。** 存在单形切割，内点两两不交，覆盖全空间，每格开内部至多遇到 $1/p$ 张输入，大小为
$$
 \boxed{\displaystyle O\left(r^2+mp^3+p\sum_e\mathbb E X_e(R)\right).}       \tag{1}
$$
$p=1$ 时可要求零冲突。若有一般位置逼近列使右边有统一界，可按 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) 传回退化输入。这里数的是真实切片的通道，不用计算任一张先前的辅助墙，也不用保留能绕过端点才到达的部分。

**与直接竖墙的区别。** $e$ 从下方穿过一条横截段后，在交点右侧上方，紧贴横截段之上的间隙仍可能与左方相连。若只从 $e$ 向上到第一个障碍就停止，墙会沿过交点的竖线悬空。即使在 $e$ 的两个端点另外补墙也不能解决这个问题。下文对每个通道保留横穿点外侧的必要部分。

<a id="first"></a>

## 2　第一批真面和竖墙

先放入 $R$ 中的真面。以下只对 $R$ 的原边操作。给它们固定一个次序。给定 $e$ 和一条所选通道 $D$，把 $e\cap D$ 的相对开部分投到横轴得区间 $J$。它是一段，因为 $D$ 凸。沿所有 $x\in J$ 放满 $D$ 这一列的高度。向 $J$ 左右两端分别继续放满通道，直到通道终止或遇到较早的竖墙。只在 $J$ **严格外侧**遇到的阻挡才用于截短。每边取最近的一处，最后取闭包。只认在开通道内占有正长的阻挡。同一竖线上仅有一个退化端点时不另截断。

这种规则有两个性质。

1. 每张真三角形的每条边都在其竖墙上。沿该边在一般点向上、下到首次真实阻挡的开段也都在墙上。有限个例外坐标按相邻开段的闭包处理。
2. 在 $J$ 严格外侧，一道较早竖墙若在 $D$ 内给出正长阻挡，便覆盖该列在 $D$ 内的全部高度。两张不同竖直支撑只在一根竖线上相交，第三张竖直支撑不过该线。旧墙在这根线上的高度区间若有端点，只能是实际真面或外壁。作为旧墙侧界的竖缝本身也只有这样的上下端。在 $D$ 开内部没有其他真面，且这一列在 $D$ 内不遇 $e$ 本身。相邻原边的共同顶点列只在 $J$ 的端点出现，不作这种截短。

**局部凸性。** 在一条真面与真面、或真面与竖墙交线的一般点，至少一张局部完整的截面存在。须检查的自由真边处由性质 1 提供一张完整竖墙。两道竖墙的交线需另外核对。取其一般高度，避开真实面和外壁。

- 若一墙因遇旧墙而止，旧墙在这一高度贯穿，除非旧墙自己也在这里有竖直侧界。旧墙不能由第三张竖墙截停。
- 通道有正长的竖直侧界，只能由另一条真实截段的端点发出。该端点对应另一条原边 $f$。从该端点到所考察高度之间，在作通道的平面中没有其他真面，唯一可能被忽略的是自身原边 $e$。若其间无 $e$，$f$ 的直接墙在此高度贯穿。确实，沿 $f$ 在投影交点的两侧短距离内，直至该高度都不遇真障碍，此处不取竖线上任何真实截点的高度。若其间有 $e$，则 $e$ 的直接墙在此高度贯穿。这样也处理了旧墙恰有这种侧界的例外。
- 在同一三角形的两条邻边相接处，过顶点的竖线上，紧邻顶点的整个真实空隙在两个切片里都没有被其他端点截开。各边均向端点以外延长，在该空隙内贯穿。没有别的所选通道能在此列产生悬空侧界。

所以每条交线的一般点，只要有隔断就有一张完整截面。三支撑点用 [166 §2](166_three_stage_cutting_with_ordered_vertical_gaps.md#scheme) 的立方体论证。在三个局部仿射坐标的卦限图中，一个方形若连续两步可通，则整个方形都可通。沿可通行边移动时，可通行坐标集不变。因此分支为子立方体，局部开分支凸。外壁视作完整约束。用 [153 §3](153_convex_extensions_with_crossing_chords.md) 的最短路论证，各全局开格也凸。其闭包为简单凸多胞体。

<a id="later"></a>

## 3　未入样原边也只会用到所选通道

其余两批与 [166 §2](166_three_stage_cutting_with_ordered_vertical_gaps.md#scheme) 一致。

- 每一条不属于 $R$ 的原边有独立速率一的指数时钟，至时刻 $p$，第一次响铃时在每个开内部遇到本边的现有凸格中以整个竖直平面截开。
- 固定这些凸格，以概率 $p$ 从 $R$ 外独立选取标签得 $U$。在每个固定凸格内，同时加入所有 $U$ 原边所需的完整竖直截面，只根据是否遇到该父格开内部判定。随后加入 $U$ 真面。此时原边界不入任何竖直子格的开内部，故真面在子格内要么缺席，要么就是完整平面截面。

关键在于，对未入 $R$ 的 $e$，$P_e$ 上每一条样本截段的端点竖线都已经包含在第一批障碍内。截段端点来自一条样本原边，应用性质 1 即可。故后两批每次在 $P_e$ 上使用的开凸截面都在一条所选通道内。以后加墙只能缩小开格。此断言不要求重选样本后通道保持不变。

<a id="account"></a>

## 4　实际顶点的费用

给定 $e$，在其平面中沿用 267 的 $A_j,w_D$。写
$$
 B_e=\sum_{D\in\mathcal D_e(R)}(1+p\max w_D),\quad
 Z'_e=1+|R\setminus\{i(e)\}|+X_e(R)+pA_1+p^2 A_2+B_e,
$$
其中 $i(e)$ 为所属标签。在本式中排除 $i(e)$ 的一切作用。由 [267 定理 1](267_inserting_crossings_in_convex_slice_channels.md#main) 有
$$
                   \mathbb E Z'_e=O(1+r+\mathbb E X_e(R)).         \tag{2}
$$
以下估计均允许最后一批入样率减半。

外壁或至多两个原标签决定的顶点费 $O(1+r^2)$，三张真面费 $O(mp^3)$。对一墙两真面，给定墙所属原边 $e$。两个真标签都在 $R$ 时，交点在所选通道的闭包内，按换线或通道两端付费。有一个或两个在 $U$ 时，条件期望分别由 $pA_1,p^2A_2$ 控制。两个真标签都异于 $i(e)$。该墙有第一批入样、时钟响铃、最后一批入样三种来源，每种参与的概率至多 $p$，故总费用 $O(p\sum_e\mathbb E Z'_e)$。

下面处理两墙一真面。只考虑不同标签的两墙。沿交线将第一批真面和外壁间的开空隙 $I$ 赋权
$$
           W(I)=2+p\,\#\{j\notin R:T_j\cap I\ne\varnothing\}.
$$
取共同棱的一个内点。两个端点的旧真面及后加真面给出的顶点期望由此权的常数倍控制，另两指定标签只引起常数。若投影交点落在任一条实际原边投影上，且从这条原边的点到 $I$ 之间至多有常数个样本真面，称为近处。按 [166 式 (4)](166_three_stage_cutting_with_ordered_vertical_gaps.md#zone) 从固定点向两侧的几何分布，全部近处费用期望 $O(r^2)$。即使给定两个墙标签的状态，其他标签仍独立。

**有先后的远接触。** 按较晚的 $e$ 收费。在一条所选通道内，$J$ 上的接触是近处。在 $J$ 每侧，只有最先遇到的一根旧壁能接触所加墙。第一批如此规定。后两批中，旧壁在通道内部也是贯穿的竖列，故开凸截面不能越过它再到达 $e$。若接触发生在通道的竖直端面，只多左右两根列，正长侧界本身也来自另一条原边的端点竖线。每处只须查常数个空隙，因为通道内没有别的样本截段，在端列也至多多出常数个端点。费用总计 $O(B_e)$。再乘本边三种来源的入样概率并求和。

**最后同时加入的两墙。** 在时钟运行中，用 [166 §5](166_three_stage_cutting_with_ordered_vertical_gaps.md#decay) 的有序候选 $(e,f,I)$。要求两条未处理的异标签原边及整个远空隙同处一个开格。按第一条边 $e$、格及左或右分列。每条所选通道中，涉及 $J$ 左侧远列的开格至多一个，右侧也至多一个。因为通道被既有竖列切成贯通带，只有含 $J$ 一端的带才可能既遇 $J$ 又伸到该侧。候选的横坐标避开通道端列，两个标签均未入第一批。每个候选空隙即为通道在该处的开截面。因此，各列最大权之和不超过 $C\sum_{e:i(e)\notin R}B_e$，记此上界为 $B$。

给定第一批，设时刻 $t$ 全部候选权之和的条件期望为 $Y(t)$。在每列从近到远排序，排第 $j$ 的候选至少由本身及前 $j-1$ 条不同的第二边消去，故消失速率至少为 $j$。对总权 $L$ 和最大权 $M$ 的一列，权重按序号加权之和至少 $L^2/(2M)$。逐列、再对随机状态用 Cauchy–Schwarz 得 $-Y'\ge Y^2/(2B)$，从而 $Y(p)\le2B/p$，$B=0$ 时没有候选。末批两标签同时入样的概率至多 $p^2$。费用仍是 $O(p\sum_e\mathbb E B_e)$。

<a id="last"></a>

## 5　从凸格到冲突门槛

三张竖直支撑无共点。以上各项及 (2) 给出最终所有简单凸格的期望顶点总数
$$
               O\left(r^2+mp^3+p\sum_e\mathbb E X_e(R)\right).
$$
对各格作最低顶点取锥。固定前两批，只删最后一批。保留一只四面体四个顶点上的至多十二个末批紧支撑标签，它就仍在原取锥规则下出现，因为末批竖墙在固定父格中按原计划加入。细节见 [166 §7](166_three_stage_cutting_with_ordered_vertical_gaps.md#transfer)。若其开内部遇到 $w$ 个原输入，小样本中这只四面体在补回时全部避开这 $w$ 个标签的概率至多 $\exp(-pw/2)$。用末批减半的同阶上界求和，控制 $\sum_\sigma(1+(p w(\sigma))^3)$，对超标者再作局部超平面切割，即得 (1)。$p=1$ 时第一批已经避开全部输入。

**界限。** [163](163_visible_edge_walls_and_segment_envelopes.md) 的障碍仍适用。即使是本篇较小的通道族，原边直接可见的换面也可以有超二次总量。(1) 是一个充分条件，不能把它的最后一项误作任意单形切割的下界。

[竖向接缝核验](../experiments/verify_spatial_channels.py)从有理三角形出发，在 80 个原边顺序中检查 40,748 个出现隔断的正长竖向扇区，包含 1,127 次严格侧向截停。这里只核对局部几何，立方体上的闭合、全局凸性与概率估计见证明。

### English summary

For a sample of triangles in three dimensions, intersect the other sampled triangles with the vertical plane through each original edge. Shoot vertical segments only from the section endpoints to the nearest obstacles. Count the switches on the upper and lower chains of the resulting convex cells whose interiors meet the edge. For independent sampling with probability $p=r/n$, the resulting counts $X_e$ give a simplicial cutting of size $O(r^2+mp^3+p\sum_e\mathbb E X_e)$, where $m$ counts intersecting triples. The proof follows each such cell past the points at which the edge crosses a triangle. Reinserting the two segments defining a crossing controls the expected cost of this extension. [An example](271_separating_adjacent_faces_from_crossed_channels.md#result) separates the new bound from the adjacent-face estimate. The general sharp bound in Handbook Problem 7 remains open.
