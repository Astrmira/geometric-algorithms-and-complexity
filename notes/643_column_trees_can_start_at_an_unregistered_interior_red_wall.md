# 643　列树的根可以从一条没有逐行标记的内部红墙出发

2026-12-18 · [English proof](#english) · [闭层传播](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sides) · [查表](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main) · [红弦](640_any_coarsening_of_the_selected_endpoints_on_one_red_side.md#chord) · [列树](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#schedule) · [移动一侧](642_a_moving_red_side_can_be_tested_without_nested_conflict_lists.md#test)

<a id="main"></a>

## 1　只在起始侧允许额外接触

用 641 的列树。现在不要求它是整个分支。允许根的左侧与未处理的列或另一棵树的根侧相配，这些接触全部打开，称该侧为起始侧。右侧的接触规则不变，每条继续项仍为完整孩子，每条终止行右侧仍然外露。各树使用互不重复的完整长列。左右是从各自的根向外读。

**定理 1。** 下列各类树合计用期望 $O(N)$ 只四面体即可切完其余层，开内部两两不交，避开 $L$ 且满足 $n/r$ 的冲突预算。

* 根侧本来外露，可以用 641。
* 根侧在直接墙上。后面任意混用直接墙、横墙与格内平行切片。
* 根侧在平行切片上，且树内用来连接列的红缝全都平行于根侧。根侧可以在横墙上。外缘不受平行限制。

因此若把任意多棵树沿各自直接墙根侧两两分段接合，允许两岸的端点错开，仍能用上述界。此处只对真正相接的子段作断开。若一条原极大行横过这种切口，在两侧各自从真高度开始，不要求沿竖缝使用相合四面体。

<a id="full"></a>

## 2　只为原边而找回块的全宽

用 641 的压缩和二分。设一次蓝并在第 $t$ 列末端有下、中、上三条蓝线。所用母矩形记 $K$。最后一步若跟红拆，仍记拆线为 $d$。令
$$
     Y(K)=
       \begin{cases}
              [V_K,U],&\text{无红拆},\\
              [V_{K_1},U]\cup[V_{K_2},U],&\text{沿 }d
                                \text{ 拆为 }K_1,K_2.
       \end{cases}
$$
写 $u(K)$ 为有原边碰到 $Y(K)$ 的非真面标签数。按 629，$Y(K)$ 包含 641 的全部 $X_K$ 且无标记原边。

记 $s_1,s_2$ 为蓝并旧图在 $t$ 处的红弦，$f_1,f_2,f_3$ 为三道蓝边。则逐步有
$$
           \omega(X_K)\le p u(K)+\omega(s_1)+\omega(s_2)
                                      +\sum_{a=1}^3\omega(f_a).      \tag{1}
$$
确实，若一张实际面碰到 $X_K$ 却没有原边碰到 $Y(K)$，按 629 沿片到旧图的路径全在 $Y(K)$ 中。跟在蓝并后的红拆也能追溯。旧图上的接触若碰不到蓝边，按 637 必贯穿两条红侧。右端弦足够。这个论证对没有入样的短截痕同样成立，因为已把可能截停它的原边列入 $u(K)$。

沿 641 第 3 节逐档处理，红弦用 640 **全部输入**的版本。外端蓝边用 633，内端蓝边用 615、630。树虽只占部分行，这里的蓝边重数仍有界。涉及的是同一真实位置局部出现的单位小段，一份合并线只在一棵树里延续。各树的第一列和最后一列都按整列计。故 (1) 右侧除首项外，在每档合计的指数矩为 $O(N)$。

<a id="probe"></a>

## 3　删去根侧的读取指令

在 641 第 4 节的读法中，保留 $t$ 处三个点和必要时从 $t$ 到 $d$ 的走法，**不再从合并点去找 $0$**。这样保留的有序查询仍有 639 的重数界。同一份读法在给定的一对样本中只用常数次，因为末列合并点和两端决定实际的两组连续项及其局部侧向。在本树中合并点只撤去一次；不同树沿同一空间侧接触时按局部入射计。

另用 633 定理 2 保住根的第一整列。在小表中它有至多九列的记录。只要求它在表中，**不需要报出哪一项**。给定大样本，每份对象成功的条件概率仍有统一正下界。现在给定小样本和一份右端读法，按 642 第 3 节分别试直接类和平行类。旧矩形是一只合格候选。若有 $d$ 则已知它的直线。读到的三道蓝线必须横贯相应候选。

令 $s\ge1$。同一份右端读法虽然可能列出许多左侧，存在合格的旧矩形且 $p u(K)\ge s$ 的条件概率由 642 式 (1) 界为 $e^{-s/4}$。把这个数代替 639 证明中的二项下尾，宽度秩超过 $k$ 的读法仍只计 $O(L/k)$ 份，其中 $L$ 在此指小表长。因此每档有
$$
                       \mathbb E\sum_{K\text{ 在本档}}
                                      e^{c p u(K)}=O(N).
$$
由 (1) 得到同档的实际闭层矩。块数仍有 641 的几何下降，因为树中各行都在末端外露，式 (1) 的总项数估计按所有树合计仍成立。由 639 第 2 节降指数求和，再用 635、641 的切割，得定理。$\square$

这里将查出整个左端改为检验一份候选名单。若所有输入三角形都按先后出现在各横线上的次数计，横穿者可能在许多步被重复使用。式 (1) 中使用的是本步右弦和真实蓝边。

<a id="check"></a>

## 4　精确复算

[复算程序](../experiments/verify_nested_column_trees.py)对二至九行、每行一至四列的宽度向量，按每层极大连续段取列，穷举其中不含单格列者。再加一例相邻同宽孩子分开的情形。共检查 17,200 棵树、129,024 次蓝并、51,991 次归还。逐项核对合并线的唯一性、同档重数、起终态的完整覆盖。

在 113 例有理数屋面上，按公共片的 24,148 个顶点检验降面，按逐列独立积分检验体积。有 12,085 次完整平面测试在两条蓝边以外用到指定右弦。移动一侧时另测 720 份旧缝下方的线段，均避开截短闭层。还构造了 180 份只接触短块闭层的竖直测试段，说明靠名单嵌套的推法不能直接旋转。这里竖直线段仅为严格高差的测试，联动删样和一般位置由正文论证。

<a id="english"></a>

## English proof

Take disjoint full-column trees of 641. Their roots may now start at interior red walls. Open any extra contacts on these starting sides. All contacts on the right are unchanged, with whole children and genuinely exposed ending rows.

**Theorem.** The following trees together admit a cutting of their layers with the expected $O(N)$ size and conflict guarantees of 641. A root can be exposed. It can also be on a direct wall, with arbitrary wall types farther on. Finally it can be on a parallel cut, including a transverse wall, if all internal red seams of the tree are parallel to it. Thus junctions along direct starting sides can use partial contacts and staggered endpoints. No matching tetrahedral faces are required.

Use the operations of 641. At a binary merger let $K$ be the combined rectangle, and when there is an immediate red split at $d$ let its children be $K_1,K_2$. Set $Y(K)=[V_K,U]$ without a split and $Y(K)=[V_{K_1},U]\cup[V_{K_2},U]$ otherwise. It contains the whole closed step $X_K$ and avoids marked original edges by 629. Write $u(K)$ for the number of nonreal labels with an original edge meeting $Y(K)$. With $s_1,s_2$ the right chords of the old graphs at $t$ and $f_1,f_2,f_3$ the bottom, middle and top blue sides,
$$
           \omega(X_K)\le p u(K)+\omega(s_1)+\omega(s_2)
                                        +\sum_{a=1}^3\omega(f_a).
$$
A triangle without an edge in $Y(K)$ can be followed back to an old graph within that volume by 629, also through the subsequent red split. If it misses the blue sides it crosses to the right by 637. All terms but the first have summed exponential moments $O(N)$ per class by 641 §3 using 640 for actual contacts and 633, 615 and 630 for blue segments. The internal blue segments still have bounded depth because a merger division extends in just one of the trees at any given unit.

Keep the readings of 641 §4 at $t$ and the optional walk to $d$. Omit the walk from the merger point to $0$. These readings retain bounded interval depth per class and bounded multiplicity for a given pair of samples. The right merger point and endpoints locate the actual groups, each division is removed once, and distinct trees have bounded local incidence. Additionally retain the root's first full column as a union of at most nine small columns by 633. It suffices that the record exists. Its index need not be specified. Simultaneous retention has probability bounded below.

Given the small sample and a right reading, test the two types separately in 642 §3. The actual rectangle is eligible, the line $d$ is known when needed, and the three blue lines traverse the candidate. The conditional probability that any eligible old rectangle has $p u(K)\ge s$ is at most $e^{-s/4}$. Substitute this for the binomial tail in 639. The long walks still cost $O(L/k)$ with $L$ the small table size. This gives an $O(N)$ summed exponential moment for $pu(K)$ per class. The number of blocks has the same geometric decay because the rows of all trees end in exposed units. Combine the estimates and use 639 §2, 635 and 641. $\square$

The [rational check](../experiments/verify_nested_column_trees.py) covers 17,200 trees with 129,024 mergers and 51,991 returns. It verifies the division count, class depths and terminal cover. For 113 roofs it compares 24,148 common-piece vertices and independently sums volumes by columns. There are 12,085 tests of the chosen right chord away from both blue sides. All 720 test segments below old seams avoid the truncated layer. Another 180 vertical probes witness a strict height difference and meet only the shorter layer. These finite checks do not establish the sampling claims.
