# 671　按负号端线付一次，可以同时放开另一端和传送长度

2026-12-19 · [English proof](#english) · [截短列](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#bridge) · [端线矩](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#ends) · [对岸同排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [长带延长](667_one_sided_extension_to_the_two_row_ends_of_a_monotone_strip.md#extend) · [首次封口](670_decoding_below_floor_ghosts_from_a_one_sided_wall_trace.md#main)

<a id="main"></a>

## 1　让每个标签自己选另一道横线

在 633 的原格 $Q$ 内取一排，仍翻到上端。对每道选中端线 $f$，包括外缘，列纯标记名单 $J_Q(f)$。要求实际三角形的平面进入 $Q^\circ$，其在 $Q$ 的完整截面都属于实际三角形。以 $g$ 为平面高度，另要求

* 在整道闭横线 $f$ 上 $g<U_Q$。
* 存在同排另一道横线 $b$，使整道闭横线上 $g>U_Q$。允许 $b$ 是未经选择的内部真折线。

横线位置由各自平面选择，不计可选位置数。带格的原始零终端若用作负端，也计入。$N=r^2+mp^3$。

**定理 1。** 有绝对常数 $c>0$ 使
$$
                   \mathbb E\sum_{Q,f}e^{c|J_Q(f)|}=O(N).      \tag{1}
$$
同一排内可以有任意多道选中端线。无需控制从这些端线到各自另一端的区间深度。

<a id="source"></a>

## 2　按端线最初入选的原因读符号

没有标记原边进入开格，故名单所用实际标签无原边进入。对每道端线只选一个来源。

**原外缘和两头。** 梯形格的外缘用 623 的 $I_Q$，上方完整截面在该外缘下已有一处即足够。更明确地说，若未遇原角列凸包，则按 619，它在全部角列凸包上方或下方。前者由外缘付，后者在 $b$ 两端不可能高于 $U_Q$。带格原始零终端的端点是投影角，严格偏低也排除前者。每只格只有常数份这种来源。

**627 的前两次变化。** 取当初选中 $f$ 的那条红侧。两道横线 $f,b$ 都到达这条侧，记位置为 $y,z$。在 $y$ 严格低于上沿，在 $z$ 严格高于上沿。直接用 670 的两个方向。即使以后要用的是 $f$ 的另一头，在本定义中两个符号已能同时移到出发侧。

**对岸特殊片。** 只剩 628 第 3 节的情况。在给出这个来源的红侧，$f$ 的端点 $y$ 落在相邻出发分点间的开段 $(a_0,a_1)$，同排的 $b$ 在这条侧上的位置仍记为 $z$。令 $\lambda$ 为 $a_0,a_1$ 上端真实高度的直弦。

* 若 $g(y)\ge\lambda(y)$，则 $g(y)$ 不低于原角列凸包的下沿。因为该下沿凸且在两端不高于相应上端。在 $y$ 有实际竖列接触。这部分用 628 式 (3) 和 630 式 (3) 的截短列名单。
* 若 $g(y)<\lambda(y)$，则至少有一个 $a_j$ 满足 $g(a_j)<U_Q(a_j)$。从这一分点朝 $z$ 应用 670。$z$ 可以在原开段外。方向只按侧边取，$a_j=z$ 不可能。

每个分点的相邻开段至多两个，每段只产生常数道这种特殊片端线，见 628。633 的保留分点仍属于 627 的出发点表。合并各项即得 (1)。$\square$

<a id="transfer"></a>

## 3　从已有接触移到选线格

考虑 629 的长列矩形，行范围 $[s,t)$。假设可以保持全部行向某端延长至一条红侧，在本岸或对岸同排共享整段真高度，且 $s$ 是所用一岸在这里的选中端线。记这一岸的格为 $Q$，端线为 $f$。所用的两道横线从原矩形经延伸段直通至该排，均在同一普通真交段上，允许在最后一端遇第三真面。负号端为 $t$ 时定义相反的条件。

**引理 2。** 纯标记三角形若遇原四角图，在 $s$ 为负号端，又不遇两端的 $\widehat f_s,\widehat f_t$，则属于 $J_Q(f)$。

**证明。** 按 667 第 2 节，延伸矩形的末侧红弦上有实际接触。它在弦开部，且是三角形相对内点，因为原列闭层不含标记原边。两端高度差严格异号。红弦在 $Q$ 的闭侧面内。这里即使选线格在对岸，沿该侧真上沿仍相同，凸的下沿在两端都不高于真高度。

说明实际平面确实进入 $Q^\circ$。弦和三角形在触点处严格横穿。取触点两旁各一个很近的弦点，向 $Q^\circ$ 略推，仍分居平面两侧。连接它们在开格中给一个任意近的平面点，也在实际三角形上。由于纯标记原边不入开格，整张开平面截面在三角形内，闭包给完整截面。这个论证包括红弦本在上沿上的单行情形。

沿该排继续每道横线，若有等高，则由完整截面是实际接触。按普通真交段的延续性，它会落在所排除的两道整段之一。故负、正两种严格符号分别贯穿两道横线，正是 $J_Q(f)$ 的条件。$\square$

<a id="strip"></a>

## 4　去掉 667 的端部限制

在 666 任一单调带上，对行 $y$ 的两个外露端取对岸已删单格。用该单格两头的 (1) 名单，另加两条蓝整段的 633、648 费用，合为 $\widetilde B_y$。每个单格的局部使用重数有绝对上界。按 641 第 3 节，任何一条末列的整侧在对岸都对应同一排，故引理 2 所需的另一道横线确实到达该排。由 667 的无截短延长，
$$
         |G(V_K)|\le\widetilde B_s+\widetilde B_{t-1},\qquad
                 \mathbb E\sum_y e^{c\widetilde B_y}=O(N) .     \tag{2}
$$
允许任意跳幅和任意首末高度。只须一端用本引理，另一端仍可用 667 第 4 节的就近列端。

<a id="english"></a>

## English proof

### 1. One list per negative end

In a chain of a cell $Q$ of 633, reflect the chosen end upward. For every selected end fold $f$, including outer folds, form $J_Q(f)$ from ghosts whose planes enter $Q^\circ$ and whose complete sections of $Q$ are on the actual triangles. Require that the height $g$ is strictly below $U_Q$ on all of $f$ and strictly above $U_Q$ on all of some other transverse line $b$ of this chain. The latter can be an unselected internal fold and can depend on the label. Include original zero ends of bands if used.

**Theorem 1.** With $N=r^2+mp^3$ there is an absolute $c>0$ such that
$$
                    \mathbb E\sum_{Q,f} e^{c|J_Q(f)|}=O(N).
$$
There is no depth condition on intervals from the selected ends to the other lines.

### 2. Origins of the selected folds

Choose one origin for each selected line. Ghost edges miss the open cell.

For outer folds use $I_Q$ of 623. If the section missed the corner hull, 619 places it strictly above or below that hull. In the first case the negative outer fold is already counted, and in the second the signs at the two ends of $b$ are impossible. At an original zero end of a band its endpoints are projection corners, excluding the first case too. Each cell has boundedly many such origins.

For a line selected among the first two changes in 627, use the side on which it was originally found. Both $f$ and $b$ reach this side. The two strict signs there allow 670, in either direction. This works also when the intended side of application is the opposite one.

For a line supplied by an opposite special face as in Section 3 of 628, write $y$ for its position within the interval $(a_0,a_1)$ between consecutive starts on the supplying side, and $z$ for the position of $b$ on the same side. Let $\lambda$ interpolate the true upper heights at the two starts. If $g(y)\ge\lambda(y)$, it is at least the lower height of the original corner hull by convexity. There is actual contact with the vertical column at $y$. Use the truncated list of (3) in 628 and (3) in 630. Otherwise $g(a_j)<U_Q(a_j)$ for at least one endpoint. Apply 670 from that start toward $z$, which need not lie in the interval. Each start has two neighboring intervals at most, each with boundedly many such special lines by 628. The retained starts of 633 are still in the table of 627. Combining the estimates proves the theorem. $\square$

### 3. Transfer to the cell of selection

Suppose a rectangle on rows $[s,t)$ extends with its entire interval intact to a red side. On either bank let $Q$ have a single chain sharing the true height there throughout this interval, with a selected fold $f$ at $s$. The two transverse lines continue in their ordinary real runs through the extension and that chain, allowing a third real face at the final endpoint. Reverse the roles for a negative upper end.

**Lemma 2.** A ghost meeting the original four-corner graph, negative at $s$ and missing the two extended runs belongs to $J_Q(f)$.

By Section 2 of 667 an actual contact reaches the terminal red chord. It is in the open chord and in the relative interior of the triangle since the long column's closed layer misses all marked edges. The signs at the ends are strictly opposite. The chord belongs to the closed side of $Q$ even on the other bank, by the common upper height and the convex lower bound.

The plane crosses the chord strictly. Take two nearby points straddling the contact on the chord and perturb them slightly into $Q^\circ$ while keeping the signs. Joining them yields an interior plane point arbitrarily close to the original contact, hence on the actual triangle. As ghost edges miss $Q^\circ$, the whole open plane section lies on the triangle and its closure gives the closed section. This also covers a one-row chord on the roof.

Equality anywhere on either continued transverse line would now be actual contact on the corresponding excluded real run. Both signs therefore hold on the entire lines as required. $\square$

### 4. Row prices for all monotone strips

At the two exposed ends of each row use the opposite deleted singletons. Include the lists of Theorem 1 at their ends and the two extended real run prices of 633 and 648 in $\widetilde B_y$. Each singleton has bounded local multiplicity. The entire side of a final column sees one opposite chain by Section 3 of 641. The second transverse line therefore reaches that chain. By the extensions of 667 and Lemma 2,
$$
          |G(V_K)|\le \widetilde B_s+\widetilde B_{t-1},
          \qquad \mathbb E\sum_y e^{c\widetilde B_y}=O(N).
$$
Jumps and end heights are arbitrary. Either end can still be paid locally as in Section 4 of 667.
