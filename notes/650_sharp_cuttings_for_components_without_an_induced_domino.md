# 650　行列关联无诱导多米诺时，合并和拆分同时达到三维目标阶

2026-12-19 · [English proof](#english) · [旧图计费](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sides) · [保留端点](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [换轴](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main) · [两种端点](648_the_two_blue_ends_of_a_graph_can_be_paid_on_different_red_sides.md#main) · [交集树](649_a_tree_of_intersections_from_laminarity_inside_each_column.md#main)

<a id="main"></a>

## 1　同时选两种方向的主侧

按 633 取长列曲面。考虑整列接触图为树且满足 649 式 (1) 的整个分支。换言之，在此树条件下，只须行列关联二部图无诱导多米诺。

**定理 1。** 这些分支的所有余层和 631 的中间凸体，合计可以切成期望 $O(r^2+mp^3)$ 只四面体。开部两两不交，避开全部标记三角形，且各遇到至多 $1/p=n/r$ 张实际输入。墙的方向、交集树深度和一个节点的父集数均无限制。

两条列不必互相包含。特别是从左列的中间开始并延伸到左列另一端以外的右列，允许保留交叠区间，直接向左右同时交还四角图。没有把交叠区间当成一条原先已选的列。

按 649 的次序，对每个 $I$ 先将孩子按行的次序平衡二分并倒序作蓝并，再将父集与单独整列按列的次序平衡二分作红拆。两种操作各有自己的二分树，按母块项数在 $[2^j,2^{j+1})$ 分档。每种的第 $j$ 档期望共 $O(N2^{-j})$ 步，其中 $N=r^2+mp^3$。这由 649 的总项数和同档路径至多两次得到。一次操作的 $X$ 包括新旧图与本次取出闭层。单行上的红拆无体积，可略去其费用。

<a id="records"></a>

## 2　两岸的端点可以放到同一条有序轴上

在一条长列的某条红侧上，取其中一道蓝线和红侧的相交点。若它是自己或对岸的选中端点，就称此处有记录。用 633 的小表，每个端点除在自己的排侧外，还在所有经过该空间点、同墙同端而共享真高度的入射排侧记位置，保留其真实支撑对与红侧直线。只记录相对该排侧有定义的点。一个端点只到常数处，见 627 的局部入射界。每项也在两张真面交段的轴上有坐标。总表长期望 $O(N)$。在一次操作中，只须保住常数个端点及所用的原格，按 633 可以同时以常数概率读到。这里不要求小样本仍有相同的交集树。

**引理 2。** 在 $K(I)$ 的两条外红侧上，孩子间每道内分界和 $I$ 的上下两端都有记录。在第二份分割的每道内部红拆线上，$I$ 的两端也都有记录。

**证明。** 在一条外红侧上，设本岸整列为 $D$。在相应的长列区间中，对岸同排，由若干长列与已删单格列依次组成。若还向外延续到 $E$，则
$$
                           I_D\cap I_E\subsetneq I .
$$
确实该交集与 $I$ 都包含在 $I_D$ 中，相交则嵌套，若包含 $I$ 则还在 $C(I)$ 内。故这样的 $E$ 不可能跨过孩子间的分界，否则该交集同时碰到两个孩子。已删单格列也不能跨过。因此孩子间的分界在对岸有记录。

在 $I$ 的上端或下端，若 $D$ 正好终止，用本岸端点。否则 $D$ 还有下一行。若对岸也没有端点，跨过该端的两小边属于同一条对岸长列 $E$。相邻位置在两岸均在长列内，紧靠真实高度下方的邻格不变，两条红小边都相配。于是 $I_D\cap I_E$ 还含紧邻 $I$ 以外的一行，矛盾。

在内部红拆线上，紧邻的两列 $D,E$ 满足 $I_D\cap I_E=I$。在任何一头，若两列都继续，仍由同一邻格和同一直通性得到再一条公共行。因此每头必有至少一条本次相邻的整列在这里终止，两头可以取不同列。$\square$

<a id="merge"></a>

## 3　一次蓝并

在 649 的无向树选根并使用其第 4 节的红主侧。对同档的全部蓝并，旧图的每一条蓝外边在主侧都有引理 2 的端点，根据具体情况取任一岸。所占红区间重数有绝对界。事实上对每个本岸单位，按 649 只有一个 $I$ 在此选主侧，同一节点中同档重数有界。对岸同一开单位贴着相同真高度的本岸唯一，同一空间端点按局部扇区合计仍为常数。对岸用于作证的排覆盖本侧整个区间，见 641 第 3 节。因此 648 和 629 给出
$$
                 \mathbb E\sum_{X\text{ 在本档}}
                                   e^{c_0|G(X)|}=O(N).         \tag{1}
$$

从主侧合并点读起，沿主侧到旧图的两道外端，在同一条轴上读出三条蓝线。沿合并线找到另一外红侧的合并点。四角位置全由这些直线确定。红向走法已核对。蓝向的合并线在所有合并中只撤去一次，因任何原蓝小边上的合并一旦发生就不会再插入蓝缝。按空间局部入射，走法重数有绝对界。完整读法给出唯一的合并线、两岸和旧图，撤线唯一性也给出有界使用次数。

<a id="split"></a>

## 4　一次红拆

看本次二分块的中间拆线。它是 649 第二份分割的一道分界，紧邻两列都在旧块内。由引理 2，旧图两条蓝边各有一条在此处终止的整列。用 648 的**列端**版本。一条整列的每个蓝端在每一侧最多给一道中间拆线作证，因为紧靠这一角的小边只在一次接触中，该接触整段只拆一次。于是本档再次有 (1)。

取 649 指定的蓝主侧。从拆线在蓝主侧上的端点出发，沿红线到另一个端点。再沿蓝主侧向两边各走到本次二分块的红端。无论红端是 $C(I)$ 外侧还是另一道内分界，引理 2 都有记录。红向走法只在当前撤开的一段接触上，按 649 式 (2)、(3) 只用一次。蓝向走法在同一节点的同档内深度有界，在不同节点间按 649 引理 2 每岸每单位最多用一次。故完整读法仍满足 639。它给出中间线、两道外红侧及两条蓝线，因而确定整次操作。无需让前一步的蓝并记录继续保留到本步。

<a id="finish"></a>

## 5　按原参数切割

两类操作分别用 639 式 (2)，再相加得到
$$
                       \mathbb E\sum_X e^{c\omega(X)}=O(N).
$$
按 629，每次正体积降面用常数只常数面数凸体，按 635 第 4 节切开。起态覆盖各极大行，终态恰为各完整长列，故各竖线的区间填满，连同 631 即得定理。$\square$

树上出现诱导多米诺时，第 2 节的两组分割可能同时需要互相交错的孩子。这里尚未处理这种情形，也尚未去掉列接触图的树条件。

<a id="check"></a>

## 6　组合与有理数复算

[复算程序](../experiments/verify_intersection_tree_cuttings.py)在四行四列、五行三列、六行三列的方格内枚举每个横向位置的全部非空长列排布，允许同一横向位置放几条长列、端点相接或留间隙。另用 3,200 个有共同行的随机列序列。共得到 20,459 个接触树实例，5,122 个含诱导多米诺。其余 15,337 个中有 12,905 个不满足 647 的全局层流条件。

直接求交和覆盖关系，得到 165,208 个节点，有 20,785 个节点有多个父集。程序在 138,980 种定根下核对主侧逐单位占用，并逐步检查 86,292 次蓝并和 52,371 次红拆的记录、入块、交还及终态。另核对 646 的 30,944 个二进项、648 的 3,196 次异岸延长及 644 的 2,016 个斜缝位置，其中 662 个碰到移动面板。组合复算不假定每个抽象方格都能由三角形实现，局部有理数检验也没有代替删样估计。

<a id="english"></a>

## English proof

Take entire components of the surface of 633 whose column contact multigraph is a tree and whose row-column incidence graph has no induced domino, equivalently 649 (1).

**Theorem.** The residual layers of all these components and the middle bodies of 631 admit a cutting with expected size $O(N)$, $N=r^2+mp^3$. The open interiors are disjoint, avoid $L$ and meet at most $1/p$ actual input triangles each. Wall directions, depth and the number of parents per node are unrestricted.

Use the procedure of 649 in increasing set size. At $I$ merge the child blocks in reverse ordered balanced bisection and then split by ordered balanced bisection of the parent and individual column items. For each operation type use dyadic classes of mother item counts in $[2^j,2^{j+1})$. There are $O(N2^{-j})$ steps in expectation in each class by the total item count and at most two occurrences on a bisection path. Write $X$ for both graphs and the closed layer of a step. Single-row splits have zero volume.

On a red side call a meeting point with a blue line recorded when it is selected on either bank. In the small table of 633 index a terminal also on every incident chain side along the same wall with the same true height and roof end. Keep its supporting pair and red line. Local incidence in 627 bounds the number of entries per point. Each is also indexed on the real pair axis. The table has expected length $O(N)$ and a bounded number of requested terminals and cells can be retained simultaneously with probability bounded below by 633. The small sample need not have the same intersection tree.

**Record lemma.** On both exterior red sides of $K(I)$ the internal child divisions and the two ends of $I$ are recorded. On each interior red division between parent or individual column items both ends of $I$ are recorded.

On an exterior side of column $D$, an opposite long column $E$ touching this interval has $I_D\cap I_E\subsetneq I$. Indeed both sets lie in $I_D$ and intersect, and a superset would extend $C(I)$. Hence $E$ cannot cross an internal child division. Neither can a deleted singleton. At an end of $I$ use $D$ if it terminates there. Otherwise the next unit still lies in $D$. In the absence of an opposite terminal, the opposite column would continue too. The common neighbor near the true roof is unchanged and both units are matched, producing a row outside $I$ in the intersection. For an internal red division the two incident columns have intersection exactly $I$ by 649. The same continuation argument forces at least one to terminate at each end, possibly different columns. $\square$

For a merger use the primary red side given by 649 §4. Each blue end of each old graph has a record there, on either bank. In one class the intervals have bounded depth on each witnessing chain side by the choice of primary ends and bisection depth. Opposite units have unique neighbors at the given true height and endpoints have bounded local incidence. The opposite chain covers the side interval by 641 §3. Apply 648 and 629 to get
$$
                    \mathbb E\sum_{X\text{ in class}} e^{c_0|G(X)|}=O(N).
$$
Read along the primary red side from the merger line to the two extreme blue ends, and along the merger line to the other red side. This determines all corners. The red walks have the depth just proved. Each blue division is removed only once, since no operation reinserts a blue seam. This also bounds multiplicity of a complete reading.

For a red split use the two columns adjacent to its middle division inside the old block. Each blue end of the old graph is witnessed by an actual ending column there. Use the column case of 648. A column end on a specified side supplies at most one such division, since the unit at its corner is in only one contact and that contact is split only once. We get the same ghost estimate. Start on the primary blue side of 649 at the middle division. Walk along the middle red line to the other blue end, and on the primary blue line to both red ends of the block. All these points are recorded, whether internal or external. Each red walk uses a contact only once by 649 (2) and (3). Primary blue walks have bounded depth by the side choice and bisection. The two blue and three red lines recover the step with bounded multiplicity.

Apply 639 (2) to both types and add to obtain $\mathbb E\sum_X e^{c\omega(X)}=O(N)$. Cut the constantly many bounded-complexity pieces at each step by 635 §4. By 629 the layers fill from the actual rows to the full columns. Finish with 631. $\square$

Interleaving children in the presence of a domino and components with cycles require further arguments.

The [exact check](../experiments/verify_intersection_tree_cuttings.py) includes exhaustive column profiles on grids of height and width $(4,4),(5,3),(6,3)$ with each horizontal position nonempty, plus 3,200 random sequences with a common row. Of 20,459 contact trees, 15,337 pass the local test, including 12,905 beyond global laminarity. It verifies 165,208 intersection nodes including 20,785 with multiple parents, 138,980 rootings, 86,292 mergers and 52,371 splits. Additional rational tests cover 30,944 dyadic items, 3,196 opposite-bank chord extensions and 2,016 sloping seam cases with 662 panel contacts. These are combinatorial and local checks, not realizability or probabilistic proofs.
