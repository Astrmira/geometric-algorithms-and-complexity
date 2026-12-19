# 719　任意路径的新界只向重复作证的极值列收费

2026-12-19 · [English proof](#english) · [分组](673_weighted_records_for_boundaries_with_contained_columns.md#main) · [旧界](709_no_extra_cost_for_group_crossings_or_repeated_rows_on_any_path.md#consequence) · [裁开](711_clipping_two_independent_sweeps_at_a_shared_fold.md#order) · [整路径特例](714_sharp_cuttings_from_the_reuse_of_opposite_extrema.md#main) · [根](717_the_entire_common_band_of_every_group_at_target_cost.md#main) · [新增行](718_one_random_pivot_pays_for_the_whole_run_of_exposed_new_rows.md#main)

<a id="main"></a>

## 1　判据

取 673 的任意整条路径分支和随机组，包括可选的 653 初次有界截短。无需整条路径有公共行。每组使用 711 的两棵中位树。上树节点 $X$ 取走一块达到 $\min_X b_i$ 的中位块，以另一个选择 $j(X)\in\arg\max_X a_i$ 作反端见证。允许二者是同一块。下树交换方向。对块、方向分别计数，设
$$
               m_j=\#\{X:j(X)=j\},\qquad
               \mathcal M=\sum_j m_j\log^3(2+m_j).
$$
共用 $m$ 作输入三重交数时，带下标的 $m_j$ 只指复用次数。可在并列见证中取最省的指派。

**定理 1。** 所取路径余层和所有中间部分有期望规模
$$
             \boxed{\displaystyle
                 O\big(r^2+mp^3+\mathbb E\mathcal M\big)}          \tag{1}
$$
的三维切割。四面体开内部不交、避开 $L$，各遇原输入至多 $1/p$ 张，$p=r/n$。特别地，当 $\mathbb E\mathcal M=O(r^2+mp^3)$ 时达到目标阶。无需支付新增行批数、退回行数或一行通过多少组。若某些整条路径已有共同严格内部折线，可对它们直接用一个整组，仍有 (1)。

更精确地，记 $C_j$ 为 710 在反端见证块固定一条极端原列上的端价，则 (1) 中 $\mathbb E\mathcal M$ 可用
$$
                            \mathbb E\sum_j m_j C_j^3            \tag{2}
$$
代替。求和可依分组和样本而变。原始端价的指数和只按每块每端一次计，这个性质本身不能消去 (2) 中的 $m_j$。

<a id="edges"></a>

## 2　整张终图用一次检验

在上树记 $s_X=\max_X a_i$，$t_X=\min_X b_i$，$V_X=V_X(s_X,t_X)$，$x_X=x(Y_X(s_X,t_X))$。节点含全部共同高度。根用 717 式 (1)。非根的 $t_X$ 轴从两条外墙读，未知 $s_X$ 用 712 的名单检验。若该墙在组内，邻块在 $t_X$ 以前终止就用对岸单格，恰在 $t_X$ 终止就用邻块端线。若为组界，用 673 的 $w/h_E$。这些记录及其保留率与 718 第 2 节相同，增加的邻块端线仍为每列常数份。按本节点最小值的出现次数分二进档，包括零新增行的节点。按 712 第 2 节每档区间重数有界，节点数期望 $O(2^{-j}N)$，$N=r^2+mp^3$。有质量检验逐档给 $O(N)$ 指数和，减半指数并按节点数求和。下树同理。因此
$$
                         \mathbb E\sum_X e^{c x_X}=O(N).
$$
本节点中位块的相应端价记为 $C'_X$，每块只被取走一次。由 710，
$$
              \omega(V_X)\le x_X+C'_X+C_{j(X)} .
$$
于是全部完整终图的立方和期望至多 $O(N+\mathbb E\sum_j m_jC_j^3)$。这里没有给同一节点的反端价格乘上它的行数或对数批数。

<a id="steps"></a>

## 3　每个非根只接一次

先用 717 一次取完整根公共带，按该篇的 $f$ 把**同一张**全高图分给两棵树。各根分别按自己的中位块红拆，仅取本方向的半边。以后上树节点 $X$ 从父亲收到 $V_X(s_{\rm parent},d)$，$d=t_{\rm parent}$，实际只取 $[f,d)$ 部分。新行 $[d,t_X)$ 用 718 单独取到 $V_X(d,t_X)$，空时略去。

把收到的图与新行图拼在 $d$，一次降到 $V_X(s_X,t_X)$，只取 $[f,t_X)$。确实在 $s_X$ 至 $s_{\rm parent}$ 间为比较补上真屋面，拼合在两条真高度边处保持凹性。四个外角都达真高度，故拼合图不低于目标图。这一步只有常数个面。接触夹层的标签，沿其平面向 $t_X$ 的共同高度走，至迟在该端遇到新旧图之一，或途中遇原边。整个比较在 $Y_X(s_X,t_X)$ 内，故只须收到图、新行图、终图以及 $x_X$。再按中位块两侧拆开，止块在本半改到整块目标图。

每次红拆和随后的止块改端按 713 第 2 节，用终图、孩子的 $x_D$ 和止块的 $x_i^*$，一并支付收到图。每节点至多两个孩子。新增图权由 718 式 (1) 支付。于是常面数操作由 635 第 4 节按上述立方和切开。下树反向做，终态两边在同一整块图上，归还原列用 635。开投影及分界上的覆盖按 711。得到 (2) 的版本。用 714 第 2 节的指数截断即得 (1)。

若一条路径只用一个整组，两侧外墙始终可用单格读到，不必用凭据。根用 717 的证明，整组高度按路径外端计，组界处实际相交对项为空。也可直接对根应用 718 的一次内分，两侧均外露。$\square$

<a id="model"></a>

## 4　可以逐项计算最小复用代价

对一个固定方向和给定的两侧并列处理，固定中位树。不同节点的反端选择不改变树。令 $\phi(k)=k\log^3(2+k)$。把每个节点赋一个单位的流，允许送到本节点的任何反端极值块。每块向汇点给至多节点数条单位容量边，第 $k$ 条费用 $\phi(k)-\phi(k-1)$。因 $\phi$ 凸，这些费用不减。一个整数最小费用流的总费用恰为 $\mathcal M$ 在该方向的最小值。确实每块都可先用最便宜的前缀，费用望远镜相消，反向从整数流逐节点读出即可。这里只给有限优化的等价式，不需要实数对数费用的精确比较作为切割证明的步骤。

例如每组的两端次序都满足 $a_i<a_j\Rightarrow b_i\ge b_j$，且反向的严格次序条件也成立时，各组区间按包含排序。若再无单端并列，中位块可兼作反端，$m_j=1$。更一般地只需各节点反端极值块中能选出负载有界的代表。714 第 3 节给出具有厚交错、两向退回都大的例子。

新界尚未证明所有路径的 (2) 都是 $O(N)$。例如 714 的平移序列中一个反端可以被整棵树反复使用，尽管另有 709 的证明。手册第七问一般三维及高维情形仍开放。

<a id="check"></a>

## 5　有限复算

[复算程序](../experiments/verify_transversal_scan_balance.py)在 60 组有理平面上遍历九个可恢复身份，保留两墙支撑相同、起步固定且无等号的 2,681 份真列。直接从平面求下包络，在相同、平行及交叉截线上做 46,075 次双向比较，逐标签核对 716 式 (3) 的集合包含。有 8,935 次墙上遗漏和 1,623 次正向重叠。另验 715 的截短判据及 718 的随机分界乘子。有限复算不承担概率尾界的证明。

<a id="english"></a>

## English proof

Use arbitrary paths and the random groups of Note 673, optionally after the bounded trim. Each group uses the two median trees of Note 711. At every upper node $X$ remove a median occurrence of the minimum upper end and choose any opposite witness $j(X)$ attaining the maximum lower end, possibly the same block. Reflect for the lower tree. Count the directions separately. For
$$
     m_j=\#\{X:j(X)=j\},\qquad \mathcal M=\sum_j m_j\log^3(2+m_j)
$$
the path layers and middle parts have a cutting of expected size
$$
                            O(r^2+mp^3+\mathbb E\mathcal M).
$$
Open interiors are disjoint, avoid $L$ and meet at most $1/p$ original inputs. No common fold of the whole path is required. If a path does have one, it can be used as a single group. One may replace $\mathbb E\mathcal M$ by $\mathbb E\sum_j m_j C_j^3$ with the end price of Note 710 at one fixed extreme column of each witness block.

At an upper node use the full rectangle on $[s_X,t_X)$ with $s_X=\max_X a_i$, $t_X=\min_X b_i$. Its scaled edge count $x_X$ has summable exponential moments. Use Note 717 for the roots. Elsewhere read the $t_X$ axis from both exterior walls, with the unknown $s_X$ handled by the nested test of Note 712. An earlier stop supplies an opposing singleton, an equal stop its end record, and a group boundary the mass $w/h_E$ of Note 673. These are the readings of Note 718 supplemented by a constant number of end records per column. Classify by dyadic multiplicity of the node minimum. This includes nodes with no new rows. In class $j$ the lookup intervals have bounded depth and the expected number of nodes is $O(2^{-j}N)$ by Note 712. Apply the weighted estimate in each class and halve the exponent to sum. Reflect for the lower nodes. The median end is used only once per block. Note 710 now bounds the expected sum of cubes of the full terminal graph weights by $O(N+\mathbb E\sum_j m_j C_j^3)$.

Process the whole common band once by Note 717 and divide its final graph between the trees at the same $f$. Each root makes its own red splits on its half. The upper nonroot $X$ inherits $V_X(s_{\rm parent},d)$ with $d=t_{\rm parent}$, used on $[f,d)$ only. Process the new rows $[d,t_X)$ separately to $V_X(d,t_X)$ by Note 718, skipping empty runs. Concatenate at $d$ and lower once to the terminal graph on $[f,t_X)$. For the comparison extend by $U$ on $[s_X,s_{\rm parent})$. The concatenation is concave, reaches all four true corners, and dominates the target. Follow a contacting plane towards the common end $t_X$ to reach one of the bounding graphs or an original edge in the full terminal layer.

Red splits, inherited graphs and final changes on the removed blocks use Section 2 of Note 713. Each node has at most two children. The new graphs use Note 718. Apply Note 635 to the constant-facet operations, reflect the argument, and restore the individual columns. This gives the price version of the result. Truncate at $(2/c)\log(2+m_j)$ as in Note 714. For a whole path taken as one group both sides have singleton readings, the root height is paid by the path ends, and there is no intergroup crossing term.

For a fixed tree the minimum load cost is exactly an integral minimum-cost flow value. Give each node one unit to assign to any of its opposite extremizers. From each block to the sink use unit capacities with successive costs $\phi(k)-\phi(k-1)$, where $\phi(k)=k\log^3(2+k)$. Convexity makes these nondecreasing, and taking prefixes telescopes. This finite characterization needs no comparison of logarithms in the cutting proof. Strictly nested intervals without one-sided ties permit the median itself as witness. The five-block example in Note 714 also allows bounded reuse despite thick crossing and large losses in both directions. A translated sequence may repeatedly use one opposite extremizer. Note 709 handles that particular sequence. The general path bound at target order and the full handbook question are still open.

### 5. Finite checks

[The check](../experiments/verify_transversal_scan_balance.py) enumerates restorations of nine labels in each of 60 rational plane families. It keeps 2,681 columns with the same supports on both walls, fixed starts and strict comparisons. It computes the envelopes from the planes and tests the inclusions in 716 (3) label by label in 46,075 comparisons on coincident, parallel and crossing transversals. There are 8,935 wall omissions and 1,623 forward overlaps. It also checks truncation in 715 and the pivot multiplier in 718. The probability tails are proved separately.
