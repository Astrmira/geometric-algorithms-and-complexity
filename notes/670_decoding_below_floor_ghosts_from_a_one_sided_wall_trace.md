# 670　从墙的一侧看，低于下沿的标记可以从首次封口逐张读回

2026-12-19 · [English proof](#english) · [平面通道](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#decode) · [起点表](627_recovering_the_first_roof_changes_from_boundary_points.md#read) · [闭侧](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local)

<a id="main"></a>

## 1　一个选中位置可以对所有远端同时使用

固定 633 的一只格 $Q$，把所看端翻到上方。取一条正厚投影侧边上的点 $x_0$，由下列任一种记录给出。

* 627 的一个出发点，在本侧投影到 $x_0$。
* 从这种出发点沿本侧所取的前两次换面之一，位置为 $x_0$。

对每个位置试沿同一侧的两个方向，只取在所给侧上确有开段的方向。按出发点、格、方向和固定次序保留重数。沿所选方向以 $x$ 为参数，直至本侧末端 $b$。记本格下、上界为 $L_Q,U_Q$。开段上 $L_Q<U_Q$，端点允许相等。

记 $P(x_0)$ 为下列纯标记 $i$ 的数目。要求 $T_i$ 在 $Q$ 中给出完整平面截面，即其支撑面与 $Q$ 的交都在实际三角形上，且这张面进入 $Q^\circ$。高度 $g_i$ 还须满足
$$
        g_i(x_0)<U_Q(x_0),\qquad
        g_i(z)>U_Q(z)\quad\text{对某个 }x_0<z\le b.             \tag{1}
$$

**定理 1。** 对绝对常数 $c>0$，$N=r^2+mp^3$，
$$
                   \mathbb E\sum_{x_0} e^{c P(x_0)}=O(N).       \tag{2}
$$
两个方向一起计。每张标签可有自己的 $z$，不必提前给出。若 $g_i(x_0)\ge L_Q(x_0)$，由 627 的整列估计已足够。余下部分在出发位置与完整竖列**没有交点**。

<a id="side"></a>

## 2　用单侧极限处理支撑墙的原边

给定投影侧的直线 $\ell$ 和本格所在的开半平面 $H$。对每张真实输入，在 $\ell$ 上只用
$$
               \overline{T_i\cap\pi^{-1}(H)}\ \cap\ \pi^{-1}(\ell)
$$
这条迹，空集略去；框面也照此处理。它们是实际闭段或点，全部由 $\ell,H$ 和真面表决定。投影沿墙且只往对岸张开的原边没有迹。对开段 $x_0<x<b$，$L_Q(x),U_Q(x)$ 都是迹高，二者严格之间没有真迹。

确实每个上、下沿点都可用本格开投影内的支撑点逼近。若两高度间有迹，从 $H$ 侧逼近该点时，近旁投影必在本格开投影中，正厚开高度仍有余量，于是实际真面进入开格，矛盾。对在 $Q$ 中给出完整截面的纯标记，若 $L_Q<g_i<U_Q$，该高度也在它的单侧迹上。因为截面进入开格，闭截面每点都可由一条到开截面点的线段从 $H$ 侧逼近。这些性质不要求对岸的间隙与本格一致。

<a id="collapse"></a>

## 3　已知上沿的第一小段就能读到封口

固定一张迹表、$x_0$、方向和紧接 $x_0$ 的一张上沿支撑。沿此方向看一对连续的下、上高度，要求在一个开前缀上严格分开，都是迹高，中间无迹，且上沿从指定支撑起步。这样的开间隙若存在，在共同前缀上唯一。最先一小段中，指定高度正下方的间隙唯一，因有限多仿射段的次序和存在性在那里固定。以后两份间隙若在一点相同，在近旁仍交叠，故仍相同；相等也相对闭。因而它们不可能分叉。可沿全部迹的端点和交点列出有限个区间来追踪。允许追踪失败，只有存在连续延伸直至两界相遇时才读封口。

取满足 (1) 且在 $x_0$ **严格低于** $L_Q$ 的任一非空子集 $J$。把它们从纯标记改作真面，计算单侧迹，不重建任何墙。对每个 $i\in J$，由凸性，$g_i-U_Q$ 从严格负变严格正，只有一个零点 $t_i$，它在 $(x_0,z)$ 内。置 $t=\min_{i\in J}t_i$。在 $x_0<x<t$，新的间隙恰为
$$
               \left(\max\{L_Q(x),\max_{i\in J}g_i(x)\},\
                                                 U_Q(x)\right).    \tag{3}
$$
事实上高于旧下沿的新增值一定在实际单侧迹上，低于它的延长平面不起作用。最初一小段两界均未变，开前缀上仍有正厚度。到了 $t$，旧间隙严格正厚，新间隙首次封口。紧靠封口以前，**新下沿的最后一张支撑必来自 $J$**。可固定投影的一般位置使不同输入平面在该墙内无共同直段，见 632 第 2 节。有限方向中沿原边和沿平行切片的情形都符合这一条件。

故只给放回后的表和出发资料，读出首次封口前的下支撑，删去这一张。只要仍有 $J$ 中的面，就可重复同一规则。给定 $q=|J|$，先后 $q$ 次恢复整个 $J$。每一步都只使用原来同一份上沿起步资料。没有沿重建分割追赶旧格的要求。

<a id="moment"></a>

## 4　从一个固定起步读法回到全表

固定 $A,S$，将 $B$ 独立减半为 $B'$，给定小表后，其余可恢复标签各独立以 $1/3$ 放回。用 627 第 2、3 节的小表，给每个起步列墙直线、所用半平面、方向、$x_0$ 和紧接的上沿真支撑。在换面位置保留向前的那张支撑。在出发点投影处沿竖列试前常数张支撑，保留向前的上沿，见 627。小表数期望 $O(N)$。每个实际起步以绝对正常数概率在表中读到，且同一记录的使用重数有界。若不同出发点给同一换面，沿用小表原来的出发点身份。

给定小表和一个起步记录，要求起始支撑是常驻的或已保留的。对每种恢复结果，在指定正厚连续间隙上，计从 $x_0$ 下沿以下出发、在仍正厚的开前缀内升过上沿的未恢复标签，只计在间隙内的高度确有本身单侧迹的标签。取这样的全部标签数为 $Z$。可具体要求每张面在它的首次上沿等高点以前严格低于上沿，在初始一小段严格低于下沿，在等高点附近原间隙正厚；在这段上每当高度严格高于下沿时都在单侧迹上。间隙不存在时取零。这一较宽的定义也使 (3) 和删去规则成立。

从任一恢复结果再放回这 $Z$ 张中的 $q$ 张。给定所得表及 $q$，上述删除规则唯一恢复所选子集及原结果。前后概率比为 $2^q$。按所有结果求和，
$$
              \mathbb E\left[\binom{Z}{q}\mid A,S,B'\right]
                   \le 2^q,\qquad
              \mathbb E\left[(1+u)^Z\mid A,S,B'\right]
                   \le(1-2u)^{-1}\quad(0<u<1/2).              \tag{4}
$$
这里的条件只固定小表，未给定该起步会在大分割中使用。实际读回成功时，低于旧下沿的名单全被 $Z$ 覆盖。按成功率和重数转回大样本，再与竖列一项合并即得 (2)。$\square$

<a id="english"></a>

## English proof

### 1. One start and arbitrary targets

Work on a positive side of a cell $Q$ of 633, reflecting the chosen end to the top. Let $x_0$ be the projection of a starting point of 627, or one of the first two changes reached from such a point. Keep the start, cell, direction and rank as part of the record. Try both directions with a nonempty forward interval on the side. Parametrize it by $x_0<x<b$. Write $L_Q,U_Q$ for its lower and upper heights, strictly separated in the open interval.

Count in $P(x_0)$ ghosts whose planes enter $Q^\circ$, whose full closed sections of $Q$ are on the actual triangles and whose heights satisfy
$$
        g_i(x_0)<U_Q(x_0),\qquad g_i(z)>U_Q(z)
                    \quad\text{for some } x_0<z\le b .
$$

**Theorem 1.** For some absolute $c>0$, $\mathbb E\sum_{x_0}e^{cP(x_0)}=O(r^2+mp^3)$. Each label may have its own target. The case $g_i(x_0)\ge L_Q(x_0)$ is already covered by the vertical column bound of 627.

### 2. Traces from the cell side

Let $\ell$ be the line of the side and $H$ the open half-plane containing the interior of the projection. For every real input and frame face take the trace
$$
                 \overline{T_i\cap\pi^{-1}(H)}\cap\pi^{-1}(\ell).
$$
These are closed segments, points or empty sets. An edge in the wall belonging to a triangle extending only to the opposite side contributes nothing. On the open interval both boundary values are trace heights by approximation from the cell interior. A real trace strictly between them would enter the open cell on approximation from $H$, since we are in the relative interior of the projected side. For a ghost with a full section, every value strictly within this gap is on its trace. Join the point to an interior point of the section to approach it from $H$.

### 3. The last lower support

Fix the traces, start, direction and first upper support. Follow a continuous open gap of positive thickness, with both heights on traces and no intervening trace. It is unique on any common prefix. Just after the start the order of the finitely many segments is fixed and the gap immediately below the specified support is unique. Two positive gaps agreeing at a point still overlap nearby and must agree there. Equality is also relatively closed. This determines continuation up to a failure or a first collapse, using only the endpoints and crossings of the traces.

Take any nonempty subset $J$ of the counted ghosts starting strictly below $L_Q(x_0)$. Restore these as real and use their traces on the same wall. Convexity of $g_i-U_Q$ gives a unique zero $t_i$ before its positive target. Let $t=\min_{i\in J}t_i$. Before $t$ the gap is
$$
                  \left(\max\{L_Q(x),\max_{i\in J}g_i(x)\},U_Q(x)\right).
$$
Every new value strictly above the old floor there is on its actual trace. Values below it are immaterial. The initial gap is unchanged for a short interval. At $t$ the new gap first collapses while the original gap has positive thickness. Its last lower support just before collapse must be in $J$. General position excludes a common segment of two input planes in the wall as in Section 2 of 632.

Read that support from the augmented table and remove it. Repeat with the same start until the prescribed number $|J|$ has been removed. No intermediate reconstruction of the spatial cells is used.

### 4. Conditional counting

Hold $A,S$ fixed and thin $B$ to $B'$ by half. Remaining labels are restored independently with probability $1/3$. Sections 2 and 3 of 627 supply a small table of expected size $O(N)$ for $N=r^2+mp^3$. Include the wall line, chosen side, direction, $x_0$ and the forward upper support. Retain that support at a change, or use the first boundedly many real heights in the starting vertical scan. Every actual start is read with probability bounded below by a positive constant and readings have bounded multiplicity. Keep the original starting record even when several reach the same change.

Fix one small reading, with its upper support permanent or retained. For any restoration follow the specified positive gap. Count in $Z$ the unrestored labels starting strictly below its lower height on an initial interval, strictly below its upper height until first equality with that upper height inside a still positive gap, and with actual one-sided trace wherever strictly above the floor before that equality. Set $Z=0$ if there is no initial gap. This larger class still satisfies the maximum formula and the deletion rule of Section 3.

Restore any $q$ of these $Z$ labels. The resulting table and $q$ uniquely determine the subset and the original restoration by successive deletion. The ratio of old to new probability is $2^q$. Consequently
$$
       \mathbb E\left[\binom{Z}{q}\mid A,S,B'\right]\le 2^q,\qquad
       \mathbb E[(1+u)^Z\mid A,S,B']\le(1-2u)^{-1}
                    \quad (0<u<1/2).
$$
Only the small data were fixed here. A successful reading covers all actual counted labels strictly below the floor at the start. Sum over the table, use bounded multiplicity and the lower bound on success, and combine with the initial vertical count. $\square$
