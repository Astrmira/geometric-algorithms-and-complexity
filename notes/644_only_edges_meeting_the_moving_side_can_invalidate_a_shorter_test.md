# 644　混合方向的移动检验只会在切口本身失效

2026-12-18 · [English proof](#english) · [开列与邻格](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local) · [长列避边](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [移动侧](642_a_moving_red_side_can_be_tested_without_nested_conflict_lists.md#test) · [未知起点](643_column_trees_can_start_at_an_unregistered_interior_red_wall.md#probe)

<a id="main"></a>

## 1　只从上沿往下看第一个真面

取 642 第 3 节的资料。以下对原边逐条计，一张标签至多有三条。用 $W$ 表示候选左侧在投影中的闭线段，$J$ 表示到固定右端为止的候选四边形，$U$ 为实际屋面。记
$$
 Y(J)=[V_J,U],\qquad
 \Gamma(J)=Y(J)\cap\pi^{-1}W .
$$
给定内部固定拆线时，$Y$ 用拆后两块闭层之并，$\Gamma$ 仍用其在左侧的截面。对 642 的候选再作以下可直接判读的检验，
$$
       Y(J)\cap\bigcup_{i\in R}T_i
           \ \subseteq\ \operatorname{graph}U .                  \tag{1}
$$
固定 $R$ 即可检验。每一只真实的旧矩形 $K$ 都合格。事实上在它穿过的每只原列上，所用小带的四角都在真实屋面上，且该格在四角的厚度**严格为正**。两条红侧处在正厚边开部，排的原投影角不在长列上。凸下沿严格低于四角上壳，因任一点可用四角的凸组合。$V_K$ 又不低于小带四角上壳。开投影内从下沿到上沿没有别的真面。若在侧面上有别的真面严格夹在上下沿之间，或可进入开格，或有一条真实原边在此。后一项已被 629 排除。故 (1) 成立。拆后逐块同理。

<a id="seam"></a>

## 2　一条留下的原边如何碰到更短的块

**引理 1。** 设 $J$ 与一只实际旧矩形 $K$ 具有同一右端及两条蓝线，$J\subseteq K$，在重叠处使用同一屋面，若有指定拆线也相同。假设 (1)。允许 $W$ 横越任意条旧列缝。对大样本 $L$ 的每条原边 $e$，
$$
                    e\cap Y(J)\ne\varnothing
          \quad\Longrightarrow\quad e\cap\Gamma(J)\ne\varnothing.    \tag{2}
$$
更具体地，出现左项的边沿一条实际列缝贯穿旧块，且这条缝横穿 $W$。

**证明。** 先不拆。上沿避开 $L$ 原边。取原边在 $Y(J)$ 内的一点，投影为 $x$。它在 $U(x)$ 以下。按 (1)，从 $U(x)$ 直到这一点之间没有别的实际真面，连此点也没有。在 $K$ 上覆盖 $x$ 的每只旧列都在本处有正厚度，竖直下端在真实面或外框上。外框严格包住输入。故接点严格在这些列的上下沿之间。

接点不能在原列投影开部，因没有 $L$ 原边进入开格。若在两条蓝外边，$Y(J)$ 在此只有真高度，也不可能。固定右侧上图高的红弦与原矩形相同。若在旧左侧，$J$ 的左侧与之或重合或只在蓝端相遇。两种情形都无接触。故接点在一条内部红缝上。沿这道缝，接点两侧有格且刚才的严格不等式在局部保持。原边若不沿缝，在至少一岸进入开格，矛盾。于是该缝是直接墙，原边沿缝。由 629 第 2 节，闭侧上没有标记原顶点或原边与真面相遇的分点。原边在侧面中的区间若有端点也会给出分点。因此在 $K$ 的两条蓝外边间，它沿整段缝存在，高度 $h_e$ 严格低于 $U$。

若 $W$ 不横穿该缝，则缝在 $J$ 中要么没有开段，要么仍从一条蓝边走到另一条。后一情形 $V_J$ 在缝两端都等于真高度，由凹性，整段都严格高于仿射的 $h_e$。否则缝在 $J$ 中从 $W$ 到一条蓝边。$V_J-h_e$ 沿它凹，在蓝端严格为正，在所取接点非正，故在 $W$ 端必非正。此端原边仍低于 $U$，得到 (2)。

若给了固定拆线，右块就是实际右块，没有接触。在左块应用刚证的情形即可。$\square$

在 (1) 中只删去压到更低真面以下的候选。若遗漏这项检验，就不能在接点处断定原边落在所用两岸的高度间隙中。

<a id="test"></a>

## 3　每份右端资料只检验一张名单

令 $J$ 的名单 $I^-(J)$ 收录满足下式的非真面标签，
$$
       \text{有一条原边 }e\text{ 满足 }
        e\cap Y(J)\ne\varnothing,\qquad e\cap\Gamma(J)=\varnothing .
$$
两个条件必须由同一条原边给出。不要求另两条边也避开切口。右端资料、内部拆线的读法仍按 643。

**定理 2。** 给定小样本和固定资料，存在本次可恢复的实际旧矩形 $K$ 使 $p|I^-(K)|\ge s$ 的条件概率，按每种起始侧类型计，至多 $e^{-s/4}$。此处 $s\ge1$。允许任意混合的内部红缝。

**证明。** 依 642 的次序，取满足 (1) 且 $p|I^-(J)|\ge s$ 的第一只候选。若无则事件为空。若所求 $K$ 存在，则这一只 $J$ 被 $K$ 包含。由引理 1，它的整份名单与 $L$ 不交。名单本身只取决于小样本和固定资料。用 619 的恢复率即得结论。$\square$

于是 643 的树一律有
$$
               \mathbb E\sum_K \exp(c p|I^-(K)|)=O(N) .         \tag{3}
$$
这是同一份查表，逐档用 639，再按项数求和。完整的 $u(K)$ 还要加上在 $\Gamma(K)$ 有实际交点的标签。以下只能对压缩后的列树作计数，单个交点可能属于从叶到根的许多祖先。

<a id="example"></a>

## 4　斜缝确实会穿过移动面板

在单位方形上取 $U(x,y)=\min(y,1-y+\beta x)$，$0<\beta<1$。两条蓝端是 $y=0,1$。旧上壳是 $\beta\min(x,y)$。在斜缝 $x=l+(r'-l)y$ 上放高度为 $\beta r'y-\delta$ 的线段，$0<l<r'<1$，$\delta>0$。两端严格低于旧上壳，全段亦然。将左侧移动到 $x=t$，$l<t<r'$。新左弦为 $\beta t y$。在 $y_*=(t-l)/(r'-l)$ 处，原线段高于这条弦的量为
$$
                      \beta(r'-l)y_*(1-y_*)-\delta .
$$
取足够小的正 $\delta$ 即得到严格接触。这是两张四角图的局部计算，只用于检验删去面板名单这一步，未要求把方形指定成抽样算法实际输出的一整格。

<a id="english"></a>

## English proof

Use the candidates of 642 with a fixed right end, two fixed blue lines, an optional fixed splitting seam and a moving left side $W$. Write $Y(J)=[V_J,U]$ for a candidate $J$, using the union of the two child layers after a split. Put $\Gamma(J)=Y(J)\cap\pi^{-1}W$. Require in addition
$$
                   Y(J)\cap\bigcup_{i\in R} T_i
                                  \subseteq \operatorname{graph} U .
$$
This test uses fixed data. An actual old rectangle $K$ passes. On its substrip of each old column the four corners have positive thickness since the red sides avoid projection corners. The convex floor is strictly below the upper corner hull by convex combinations. The hull is at most $V_K$ by concavity and equality on the blue sides. No real face can occur in the open gap, even on a red side within the layer. A face there would enter the cell or have a real original edge in the layer, excluded by 629. Apply this to the two parts when split.

**Lemma.** Suppose $J\subseteq K$ with the same roof and fixed data. Every original edge of $L$ meeting $Y(J)$ also meets $\Gamma(J)$, even if $W$ crosses old seams.

Consider an unsplit candidate. At a contact the edge lies strictly below $U$ by 629. The vertical interval down to and including that point contains no other real face by the extra test. Every incident old column has positive thickness and ends below at a real face or the outer frame. Thus the point lies strictly between its bounds. The edge cannot enter an open old cell. The blue sides have only true height. The fixed right chord is unchanged and the old left side can meet the candidate only at a blue end or on a coincident left side. These possibilities give no contact. Therefore the point lies on an internal seam. It has a cell on each side with strict slack in height. The edge must follow this seam since otherwise it would enter an open cell. The seam is direct. As in 629 §2, a projected endpoint of the edge's contact interval on the closed side would be a register. There is none. Hence the edge extends along the seam between the old blue ends, strictly below $U$.

On a full seam in $J$ the concave difference $V_J-h_e$ is positive at both ends, hence everywhere. A seam giving contact is therefore crossed by $W$. Its remaining segment runs from $W$ to a blue end. The same concave difference is positive at the blue end and nonpositive at the contact. It must be nonpositive at $W$, giving the asserted contact there. With a split the right part is unchanged and the left part has the preceding proof. $\square$

Let $I^-(J)$ contain every nonreal label with some edge meeting $Y(J)$ and missing $\Gamma(J)$. Both conditions apply to the same edge. Given the small sample and a right reading, take the first eligible candidate with $p|I^-(J)|\ge s$ in the order of 642, separately for each starting type. If a recovered old rectangle reaches the threshold, it contains this candidate. The lemma makes the fixed list disjoint from $L$. Its conditional probability is at most $e^{-s/4}$ by 619. This proves, by 639 and the readings of 643, the unrestricted estimate
$$
                     \mathbb E\sum_K e^{c p|I^-(K)|}=O(N).
$$
The remaining labels have actual intersections on the starting panel. A single such position can be reused along a path of the compressed tree.

For a local test take $U(x,y)=\min(y,1-y+\beta x)$ on the unit square, $0<\beta<1$. An edge on $x=l+(r'-l)y$ at height $\beta r'y-\delta$, $0<l<r'<1$, $\delta>0$, stays below the old hull $\beta\min(x,y)$. At the new left side $x=t\in(l,r')$ its excess over the new chord $\beta ty$ equals $\beta(r'-l)y_*(1-y_*)-\delta$ at $y_*=(t-l)/(r'-l)$. It is positive for small $\delta$. This tests the local graph calculation without asserting the square is an actual sampled cell.
