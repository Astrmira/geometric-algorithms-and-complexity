# 664　沿单行追到第一次断开，两行的公共边短就够了

2026-12-19 · [English proof](#english) · [已删单格](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#main) · [反向唯一](658_a_triangle_has_at_most_one_regular_continuation_across_each_side.md#unique) · [传送](660_transferring_chords_across_whole_blocks_and_reading_one_coarse_roof.md#main) · [按带切割](661_sparse_interpolation_removes_the_product_of_edge_load_and_roof_size.md#main) · [两条公共行](663_regular_crossings_require_two_consecutive_common_rows.md#main)

<a id="main"></a>

## 1　按块计行权，允许整行任意长

取 658 的分组和 663 的极大蓝接触 $F$。在所取的完整分支中，假定 $d(F)\le d$，只数一次接触横过的块数。记 $w_{K,j}$ 为 661 的实际行权，含原边未标记的三角形。$N=r^2+mp^3$。

**引理 1。** 有 $c_d>0$ 使
$$
              \mathbb E\sum_{K,j}\exp(c_d w_{K,j})=O_d(N).       \tag{1}
$$
同一行可以在这个和中出现任意多次。每次只计它在当前块上的实际接触。

<a id="runs"></a>

## 2　先付蓝线和本块例外

每块的两条外蓝线用本块的 $E_K$。每条内部蓝线使用所在接触 $F$ 的一端记录，见 656 第 2 节。该记录和本线在同一普通真交段上，故由 633、648 的整段矩支付。每条 $F$ 至多供应 $2d$ 张行图，端点的局部使用重数有绝对界。删去这些实际蓝线接触后，逐个行图考察其余三角形。

一张三角形若在该行真实仿射四边形上留下接触，又没有碰到其蓝侧，则或有原边碰到这张行图，或等高直线从一条开红边横穿到另一条开红边。确实两平面不同，等高段不能在四边形内部无故停止。沿红侧重合会到达蓝端或碰到三角形原边。

若标签已在本块 $E_K$ 中，只把它记给实际出现的这些行图。单张标签至多给常数个行图使用。每条原边在整块真上沿上至多有两个孤立接点，因为沿原边比较凹高度与仿射高度。与真面片重合的线段由一般位置排除。横穿两条红侧的情形，只取其中固定一侧。$g_i-U$ 在这条侧上凸，在一个开单位上严格换号的次数合计至多二。由 658 和 630 式 (2)，本块例外权按上述分配仍有可求和的指数矩。本段计数也覆盖原边未标记的标签。

<a id="follow"></a>

## 3　实际横穿时沿负号蓝侧前进

余下标签 $i$ 在本块常规，且等高段横穿两条开红边。在红侧开边上，$g_i-U$ 严格换号。因整个行图上两函数都仿射，没有蓝边接触也没有原边接触，横贯线两侧的真角分属正负。一整条蓝边上严格为负。该边不能是本块的端线。事实上在红边换号点附近存在严格夹在 $V_K,U$ 之间的实际三角形点。换号点处不在 $V_K$，近旁负号一侧也仍在三角形上。因此 658 引理 2 适用。

从这条负号蓝线沿该行向固定一端走，跟随实际等高直线。每次进入下一块时按以下规则停止或继续。

* 若本行红侧外露，等高点在对岸已删单格的真上沿上。用 630 的单格图。
* 否则进入本行在下一块的一格。若标签属于下一块的 $E$，用该名单。
* 若在下一块常规，等高直线从刚才的开红边进入。若实际碰到蓝边，用第 2 节的蓝线记录。否则继续横穿，负号蓝侧不变。

在最后一种情况，原边不能截停直线，因为整张行图在下一块的 $Z$ 中。实交在开红边上，过墙前后同一仿射式直通。若实际碰到蓝边，可能是另一条蓝边，故在每个到达位置预列本行的两条蓝线。若负号蓝侧恰在过墙处失去公共配对，继续本行的下一块必以这侧为端线。进入点在红边开部，负号取向不变，且在该红边两端仍是严格异号。若常规，658 引理 2 会要求这条端线的入射角严格偏高，矛盾。故最迟在这一步停止。整条路线只用当前 $F$ 涉及的至多 $d$ 块和一个出口。允许同一行继续很远。

<a id="sum"></a>

## 4　一次停止可替多少行图作证

一张出发图只用两种负号蓝侧选择，各预列上述路线的 $O(d+1)$ 份名单，无须知道标签才决定下一块。蓝线名单及外露单格名单都按行和位置列。沿本行反走至多 $d$ 块，每份这类名单只供应 $O(d+1)$ 张出发图。按实际单位和局部扇区计，固定接触末端记录的使用次数也有只依赖 $d$ 的上界。

一个出口块的 $E$ 可能面向许多出发图。只把其中实际停在这里的标签分给各图。固定标签 $i$ 及停止块，从所经墙反走。在刚离开的前一块，$i$ 是常规标签，在接触开部的等高点附近有实际点低于 $U$ 且高于前一块的 $V$。因此 658 定理 3 在每一反向步都适用。从出口块的一侧开始，每个固定长度至多一条反向块路，不依赖该块度数。给定终止的反向块路，在出发块中原来的横穿直线必须穿过指定红侧的一个开单位。按第 2 节的凸性至多两个这种单位。每个出口标签因而只分配 $O(d+1)$ 次。

应用 630 式 (2) 把每张 $E$ 内已分配的小名单的指数减一求和，常数项按 663 式 (1) 和每张图预列的份数计。对每张图用有界项的凸性，合计得 (1)。$\square$

<a id="result"></a>

## 5　把经过块数的要求全部移到蓝接触

**定理 2。** 在 633 的曲面上，所有满足 $d(F)\le d$ 的完整分支的余层及中间凸体，合计只须期望 $O_d(r^2+mp^3)$ 只四面体。开部两两不交、避开 $L$，各遇至多 $1/p$ 张实际输入。单行长度、整列长度、一个块的原列数、分叉度和圈数都无需给定上限。

**证明。** 662 的三项求和中，实际对改用 663，行权改用 (1)。还须核对粗屋面的读取。660 引理 1 中，每个子带端点若在本块外端，已有旧记录。否则就在某段蓝接触中，向该段一头走，在至多 $d$ 块内遇到 656 的旧记录。路径内部所用小行都相配，原传送证明适用。在规定步数下反查一个开单位，沿该行回去的位置仍然唯一，哪怕整行很长。每个蓝接触端的记录最多供应 $O(d)$ 个带端，故该引理及以后的固定 $q$、自选 $q_K$ 估计均成立。依次应用 661、635 和 631 即得结论。$\square$

本篇仍允许一条蓝线在同组内穿过任意多条红墙。若沿一段未断开的蓝接触反复改变整列两头，现有常数仍会依赖这些改变的次数。

<a id="check"></a>

## 6　有限复算的范围

[复算程序](../experiments/verify_block_contacts_and_sparse_interpolation.py)按单位边恢复蓝接触，核对 6,305 组组合阵上的恒等式。交替反复取 $[0,2),[1,3)$ 时，中间行穿过所有块，每段内部蓝接触却只有一块。在按高度分段线性插值的负平方屋面上，以实际仿射平面测试常规去向、相邻公共行与逐行停止。再取横线斜率各异的有理屋面，直接裁剪 3,808 条空间线段，其中 1,956 条进入两只上带。此项只核对 661 的到访数和拼接凹性。程序不检验任意输入上的抽样尾界。

<a id="english"></a>

## English proof

Use the blocks of 658 and blue contacts of 663. On the whole components under consideration suppose $d(F)\le d$, counting blocks per uninterrupted blue contact. A maximal row may run much farther. Let $w_{K,j}$ be the actual weight on its portion in $K$ as in 661, including triangles with unmarked edges.

**Lemma 1.** For some $c_d>0$,
$$
            \mathbb E\sum_{K,j}\exp(c_d w_{K,j})=O_d(N),
                    \qquad N=r^2+mp^3 .
$$

**Blue sides and local exceptions.** Pay outer blue sides by the list $E_K$ of the block and internal ones by a record at one end of their blue contact $F$ from Section 2 of 656. Use 633 and 648 on the same real run. Each $F$ supplies at most $2d$ row portions, with bounded local incidence at its ends. Remove these actual blue contacts from consideration.

A remaining triangle meeting a true row quadrilateral either has an original edge meeting that graph or has an equality segment crossing from one open red edge to the other. The two planes are distinct. Coincidence along a red side leads to a blue corner or an original edge. For labels in $E_K$, distribute only to the remaining portions actually met. Each original edge has at most two isolated intersections with the true roof on the block by concavity along the edge. Contained segments are excluded by general position. For crossings of both red sides use one fixed side. The convex difference $g_i-U$ changes sign strictly in at most two open units. Each label therefore has bounded multiplicity. Apply 658 and inequality (2) of 630, also for unmarked original edges.

**Follow the negative side.** A remaining label $i$ is regular on the starting block and crosses both open red edges. The affine equality segment separates the true corners, with $g_i-U$ strictly negative on one full blue side. This cannot be a terminal side. Near the strict sign change on a red edge there are actual points strictly between $V_K$ and $U$, since equality at $V_K$ and an incident original edge are excluded. Lemma 2 of 658 applies.

Follow the actual equality line towards one fixed end of the row, along the negative blue side.

* At an exposed red unit use the true graph of the opposite omitted singleton from 630.
* Otherwise enter the next block along this row. If the label is in its $E$, use that list.
* When regular in the next block the equality line enters at the same open red edge. If it actually hits a blue side, use its record. Otherwise continue across the row, keeping the negative side.

An original edge cannot stop the line in the last case since the row graph is in the new $Z$. Across a red wall the affine function is unchanged. Prelist both blue sides at an arriving position, since the opposite one could be hit. If the negative side ceases to be a common contact at a crossing, a next block continuing the row must have that side as a terminal one. The incoming open red edge still has strictly opposite end signs. Regularity would require the corner on the negative side to have strictly positive difference by Lemma 2 of 658. Thus the route stops at the latest here. It uses at most the $d$ blocks of the starting blue contact and one exit.

**Multiplicity.** For each row portion prelist the $O(d+1)$ possible payments on each of the two choices of negative side. The geometric continuation is independent of the label. Blue and singleton records are indexed by row and position. Tracing backwards along that row for at most $d$ blocks bounds their use by $O(d+1)$ per position and a function of $d$ per contact end.

An exit list $E$ can face many incoming routes. Distribute each label only to starts that actually stop there. Fix that label and exit block. In the preceding block it is regular, with actual points strictly below the roof and above that block's lower graph near the open contact. Thus Theorem 3 of 658 applies backwards at each step. From one exit side at each fixed length there is at most one reverse path regardless of degree. For a fixed reverse path its starting graph in the original direction must cross a specified red side in an open unit, with at most two possibilities by convexity. Each exit label is distributed $O(d+1)$ times.

Use inequality (2) of 630 on exponential moments minus one for the portions of each list. Count constant terms by (1) of 663 and the bounded number of possible payments per graph. Convexity gives the lemma. $\square$

**Theorem 2.** The residual layers of all whole components satisfying $d(F)\le d$, together with the middle bodies, admit expected $O_d(r^2+mp^3)$ tetrahedra with disjoint interiors avoiding $L$ and meeting at most $1/p$ actual inputs each. No bound on individual row lengths, column lengths, original columns per block, branching or cycle rank is required.

In the proof of 662 use 663 for actual pairs and Lemma 1 for row weights. In Lemma 1 of 660 an outer end already has a record. An internal end reaches a record of 656 along its contact in at most $d$ blocks. Both incident rows are paired inside this route. For a fixed number of steps an open unit still has a unique predecessor along the row even if the row is very long. Each contact end record supplies $O(d)$ strip ends. Hence the transport, fixed $q$ and adaptive $q_K$ estimates of 660 still hold. Apply 661, 635 and 631. $\square$

The dependence left here is on changes of column ends along a single uninterrupted blue contact. The number of red walls inside an aligned block is unrestricted.

### Finite checks

The [verifier](../experiments/verify_block_contacts_and_sparse_interpolation.py) reconstructs blue contacts from unit edges on 6,305 arrays. Alternating $[0,2),[1,3)$ gives an unbounded middle row with every internal blue contact visiting one block. On a piecewise linear interpolation of a negative square it tests regular continuations, the common rows and the row charge with affine planes. On rational roofs with tilted folds it clips 3,808 segments, of which 1,956 enter two upper strips. The last test addresses visits and concavity in 661. These checks do not establish the sampling tails.
