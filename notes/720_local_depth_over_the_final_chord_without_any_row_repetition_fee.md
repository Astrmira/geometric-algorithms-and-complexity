# 720　只看止块内弦上方的深度，横线经过多少组不再收费

2026-12-19 · [English proof](#english) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [行边](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [组](673_weighted_records_for_boundaries_with_contained_columns.md#main) · [内墙](676_shortening_a_chord_once_at_its_positive_end.md#local) · [止块](693_only_one_turning_charge_per_stopping_block.md#charge) · [合批](709_no_extra_cost_for_group_crossings_or_repeated_rows_on_any_path.md#reduction) · [另一种费用](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#main)

<a id="main"></a>

## 1　单列、单线、单点

取 673 的任意路径分支。允许先作 653 有界截短。每块 $i$ 任选一条构成它的原列 $D_i$，在 $D_i$ 中任选一道贯穿的直横截线 $w_i$，可沿红侧。用截短后列的两条蓝端，取它们与这条线相交处的真高度，连成空间直弦 $l_i$。设本块行区间为 $[a_i,b_i)$，$h_i=b_i-a_i$。在每道内部真折线 $y$ 与 $w_i$ 的交点取竖直段
$$
                         l_i(y)<z<U(y).
$$
记 $d_i(y)$ 为实际遇此开段的纯标记数。用红侧时 $l_i$ 是整列四角图在这侧的限制。各选择可看全部标记。

在 673 的每组 $J$ 取公共内部折线 $f_J$，给定大样本及分组后，各线概率至多 $C/H_J$。令 $N=r^2+mp^3$。

**定理 1。** 各路径余层和中间部分合计有期望规模
$$
               O\left(N+\mathbb E\sum_J\sum_{i\in J} d_i(f_J)^3\right)
                                                                    \tag{1}
$$
的切割，开内部不交、避开 $L$，每只四面体开内部遇原输入至多 $1/p$ 张。特别地，取样本决定的截线，有
$$
          \boxed{\displaystyle
              O\left(N+\mathbb E\sum_i\frac1{h_i}
                              \sum_{a_i<y<b_i}d_i(y)^3\right).}     \tag{2}
$$
式 (1) 还允许每个位置另选 $w_i$。两式都没有 709 的 $D_\rho$ 项，也没有 719 的 $m_j$ 项。代价是保留了实际纯标记的局部深度。

<a id="blue"></a>

## 2　蓝线交点只在所在段收费

用 693 的两棵树与当时的完整半块图，不用 711 的全高图。对一组 $J$ 的每道公共内部折线 $y$，记 $T_J(y)$ 为纯标记与**这组内**该条真高度线段有交点的张数。则
$$
 \mathbb E\sum_J\sum_{y\ {\rm 公共内部}} T_J(y)^3=O(N),\qquad
 \mathbb E\sum_J |J|T_J(f_J)^3=O(N).                             \tag{3}
$$

确实，按 630 第 4 节，所用部分都落在 615 式 (3) 的普通真交间隔。每张纯标记在一根真交轴上至多有一个交点，该点在所有实际段内的重数有界，包括端点的局部扇区。故在每个普通间隔内，局部计数之和至多常数乘该间隔的纯标记交点数，先求和再立方即可。即使有自选的截短和分组，这一计数也逐样本成立。615 给第一式。又 $|J|\le 1+H_J/4$，取条件期望得第二式。把整段 $\widehat f$ 的名单复制给每个经过它的组会失去这个证明。

<a id="local"></a>

## 3　正号同时到达两头时才需要深度

令 $C_i$ 包含 $D_i$ 两端的 710 价格，若用有界截短也包含 676 引理 1 的相应费用。为下面的横截线，允许在两道蓝端上各计整个 $\widehat a_i,\widehat b_i$ 的实际纯标记。于是
$$
                             \mathbb E\sum_i e^{c C_i}=O(N).
$$

看一次上树红拆，取拆线旁一个止块 $i$。母矩形 $K$ 含该块全宽，区间为 $[f_J,b_i)$。记 $f=f_J$。有
$$
                   |G(V_K)|\le C_i+T_J(f)+d_i(f)                 \tag{4}
$$
其中 $C_i$ 允许乘固定常数。下树反向同理。

先除去实际遇到 $K$ 的两条蓝边的情况。这里对 $f$ **只除去本矩形的蓝边接触**，全由 $T_J(f)$ 支付。按 637 第 2 节，余下者的等高折线从一条红侧到另一条，蓝端严格异号。它必与 $w_i$ 在 $[f,b_i]$ 上的部分相遇，因后者从一条蓝边到另一条。即使取内截线也成立。于交点处有实际接触，且该平面在 $D_i$ 的格中具有完整闭截面。内截线情形下沿两端间的真高度弦有严格异号，故平面进入开格，在已知接触附近进入实际三角形内部。红侧情形同 710 第 3 节。这里用了 629 的闭层避边。整列两端间的直弦及其上到 $U$ 的竖段都在闭格内，由凸性即得。

若在 $b_i$ 为负，则在 $f$ 为正。检查完整的 $f$ 只须在 $D_i$ 两侧之间延续，整道原排横线在此列中。等高便触及 $K$ 的蓝边，已除去。故 671 的负端名单或蓝端整段足够。若在 $f$ 为负、$b_i$ 为正，再检查 $w_i$ 在 $a_i$ 的端点。若不高于真高度，由同一格的完整截面，用 $a_i$ 的负端名单或端线接触。若严格高于真高度，则在 $w_i$ 的两端都严格高于真高度，故在 $f$ 处严格高于 $l_i$。同时它严格低于 $U$，且截面完整，正是 $d_i(f)$ 的一个实际点。得 (4)。

由 629，一步红拆全部闭层只需母图的纯标记。每块在每树仅邻接至多两道止块拆线。最后两半归并仍用同一止块的 (4)。非根收到图和各节点终图由相邻拆并按常数重数支付，归还原列已经由 635 支付。故 (3)、(4) 代入 709 式 (2) 即给 (1)。再用 $h_i\le 5H_J/4$ 及条件概率界得 (2)。$\square$

<a id="residual"></a>

## 4　还要解决的量

若在 $D_i$ 的四角之一有非正号，且已知在一角严格正，则同一端的负号或两端整段接触已足够。因此在 (4) 中还可把 $d_i(f)$ 限制为只数**四个角全正、整条列内的 $f$ 都负**的实际截面。这样的标记在 $w_i$ 上有两次真高度接触，分别在 $f$ 的两侧。在各自完整的闭格中，等高处确有实际三角形。

这一步把问题留在一条长列自身。要用 (2) 完成任意路径，仍须按原预算控制平均深度三次矩，或在 (1) 中选一批概率合格而总深度可控的公共线。625 表明只看从一端数到给定次序的横线并不能给出这样的矩。

<a id="english"></a>

## English proof

Use arbitrary paths and the groups of 673, allowing the initial bounded trim. In each block $i$ on $[a_i,b_i)$ choose a constituent column $D_i$ and any straight transversal $w_i$ joining its blue ends, possibly a red side. Let $l_i$ interpolate the two true end heights along it. At an interior fold $y$ let $d_i(y)$ count ghosts actually meeting the open vertical interval between $l_i$ and $U$ at the crossing. Choose a common internal fold $f_J$ in each group $J$ with conditional point masses at most $C/H_J$. With $N=r^2+mp^3$, the path remainders and the middle parts admit a cutting of expected size
$$
      O\left(N+\mathbb E\sum_J\sum_{i\in J} d_i(f_J)^3\right).
$$
Open interiors are disjoint, avoid $L$ and each meet at most $1/p$ inputs. The transversals can be chosen separately at every fold. Fixing them given the main sample and using $h_i=b_i-a_i\le5H_J/4$ gives
$$
         O\left(N+\mathbb E\sum_i h_i^{-1}
                                 \sum_{a_i<y<b_i}d_i(y)^3\right).
$$

Use the original half graphs of 693. For each common interior fold $y$ let $T_J(y)$ count ghosts hitting the actual true segment in $J$. Then
$$
       \mathbb E\sum_{J,y}T_J(y)^3+
            \mathbb E\sum_J |J|T_J(f_J)^3=O(N).
$$
Indeed each ghost cuts a fixed true axis at most once. The actual segments have bounded multiplicity at that point by 630, including local sectors at ends. On each ordinary interval of the true axis, sum before cubing and use 615 (3). For the second term use $|J|\le1+H_J/4$ and the conditional point masses. This argument requires restricting the contact to its own segment.

At a red split in the upper tree choose a stopping block $i$ next to the split. The parent $K$ contains the block at full width and uses $[f_J,b_i)$. Let $C_i$ include both end prices of 710 for $D_i$ with the bounded supplements of 676 and contacts on both extended end lines. Their exponential moments are summable. We claim, up to a constant in $C_i$,
$$
                    |G(V_K)|\le C_i+T_J(f_J)+d_i(f_J).
$$
Remove hits on the two actual blue sides of $K$. For $f=f_J$ this uses only $T_J(f)$. Every remaining contact traverses the graph from red side to red side by 637, with strict opposite signs at the blue ends. It therefore meets the part of $w_i$ joining the two blue ends of $K$. The true end chord there gives both strict signs in the closed cell of $D_i$. Hence the plane enters the open cell. Near the actual contact it enters with triangle interior by closed edge avoidance in 629, also on a wall by 710. The whole closed section is actual. Convexity puts the full chord $l_i$ and the vertical intervals above it up to $U$ in the cell.

A negative sign at $b_i$ is paid by that end, since the positive sign on $f$ extends over the complete crossbar in the cell. An equality there would be an excluded contact on the blue side of $K$. Otherwise $f$ is negative and $b_i$ positive. Inspect $a_i$ on $w_i$. A nonpositive value is covered by its negative-end list or an extended end contact. For a positive value both endpoints are positive, so the plane lies strictly above $l_i$ at $f$ and strictly below $U$. This gives the claimed actual depth. Reflect for the other tree.

By 629 every split is paid by its parent. In each tree each stopping block supplies at most two splitting walls. The last join uses the estimates of the same block on both halves. Adjacent operations pay for received and terminal graphs with bounded repetition, and 635 handles the return to columns. Substitute in 709 (2).

In fact only ghosts strictly above all four corners of $D_i$ and strictly below the entire crossbar $f$ of that column need remain in the depth term. All other cases have an end contact or a negative end facing a positive one. The remaining ghosts meet the true roof on both sides of $f$ along $w_i$. A summable mean cubed depth or an admissible choice of common folds with a summable total still needs proof.
