# 672　用外露小边分担跳幅，单调带不再限制首末和步长

2026-12-19 · [English proof](#english) · [单格见证](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [乘积质量](665_weighted_decoding_of_random_intervals_with_one_short_lookup.md#main) · [随机分组](666_random_boundaries_and_a_common_fold_in_monotone_strips.md#choice) · [两次推进](668_two_sweeps_sharing_a_random_fold_and_their_marked_conflicts.md#main) · [查表](669_sharp_cuttings_for_monotone_strips_of_unbounded_internal_height.md#table) · [每行两端](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#strip)

<a id="main"></a>

## 1　任意单调带

**定理 1。** 在 633 的分解中取所有 666 的单调带。各带首末高度、每步端点移动、每块宽度和行的长度均可任意。这些分支的余层与 631 的中间凸体合计有期望
$$
                            O(r^2+mp^3)
$$
只四面体的切割，$m$ 计输入实际三重交。开内部两两不交，避开 $L$ 且各遇至多 $1/p=n/r$ 张实际输入。这里及以下各估计合计两种翻转方向，每个实际分支只用一次。

继续用 666 的边界选择和 668 的实际次序。组 $[l,r]$ 内的最小高度记 $H$。仍有 $\sum H=O(P)$，每组 $O(H)$ 项。要改的是纯标记费用的重复次数和删样后的读法。

<a id="square"></a>

## 2　以跳幅加权也有平方和界

对每块置
$$
            d_i=\min(h_i,L_{i-1}),\qquad
            A_y=\sum_{i:y\in I_i}d_i/h_i.
$$
带首用 $L_0=h_1$。对任意整数行区间 $J$，有
$$
           \sum_{i:I_i\subseteq J} d_i\le C|J|,\qquad
                       \sum_y A_y^2\le C'\sum_i d_i=O(P).       \tag{1}
$$
确实包含在 $J$ 中的块连续。第一块至多付 $|J|$；以后两个端点的移动合计至多 $2|J|$，每步至少移动一格。故前一界成立。将 $I_i$ 向两侧各扩展 $h_i$，它包含所有与 $I_i$ 相遇且长度不超过 $h_i$ 的区间。按较长者展开平方，每一 $i$ 付至多
$$
                   2(d_i/h_i)\sum_{j:I_j\subseteq 3I_i}d_j
                                     \le C' d_i .
$$

行 $y$ 所遇组数期望至多 $1+C A_y$，按进入该行后一组的左边界计。于是 668 第 2 节原样成立，只须把 $D_y$ 换成 $A_y$，把 $B_y$ 换为 671 的 $\widetilde B_y$。一次加入许多行时，每一行仍只在该组添一次。各块分列仍用自己的列端。因此 668 式 (1) 的常数不依赖跳幅。

<a id="tickets"></a>

## 3　每处界线的 $L_i$ 份记录

对内间隙 $i$，取第 $i$ 块最右原列和第 $i+1$ 块最左原列。给出一份基本记录，另对它们在这道墙上露出的每一条红小边各给一份记录。左列下方露出 $a_{i+1}-a_i$ 条，右列上方露出 $b_{i+1}-b_i$ 条，所以恰好 $L_i$ 份。带端只对外露小边给记录，也是 $L_0$ 或 $L_m$ 份。每份都标明它共用的界线、入射原列、是否带端及所用小边（若有）。

**引理 2。** 固定真面，将 $G$ 独立减半。可在小样本中用期望 $O(N)$ 份候选记录，使任一指定的大记录与任意固定常数份别的指定记录以统一正概率同时读到。给定两份样本，固定候选只解释常数份大记录。

**证明。** 用 633 的同排至多九列之并。对相邻有向候选列对，要求左列末行和右列首行都相配。即左列的最后单位在右列上有对岸，右列的最初单位在左列上有对岸，且在同一次接触内。实际两列当然满足，因 $a_i\le a_{i+1}<b_i\le b_{i+1}$。对每条左列，从其末单位在对岸找到的候选列只有常数条，因为局部扇区有界且包含给定单位的至多九列之并只有常数种。由右列首单位反查也一样。

对带小边的记录，要求指定单位在小样本对岸是同高配对的已删单格列。按每只单格列、每一侧，先找包含本岸所配单位的候选列，再用上一段找邻列，或直接作带端候选。均只有常数种。基本记录按候选列对计，带小边的记录按单格列计，总数如所述。无需确认这对候选旁再没有其他接触，也不要求小样本的分支仍是一条带。

大记录所用至多两条极端列和一条外露红小边，633 的保留保证适用。试有限种方向和端的身份。每份候选的实际几何、列区间和入射已定，故大样本反查重数有绝对界。$\square$

<a id="product"></a>

## 4　用带小边的记录报告添行，每块只查一次内部长度

沿用 669 的两张主表和辅助表。以下按上半写，着重说明每份第一、第二记录的**质量**。每个候选的高度都用报告本次操作的那一列来算，邻列高度可以完全不同。

**第二项。** 若组末为 $j$，在 $j$ 后的 $L_j$ 份中均匀选一份。每份指定第 $j$ 块最右原列。小表为每份候选、每道该列的内部折线付 $1/h_j$。用 666 的单点概率，指定界线被选且用指定一份的概率至多 $C/h_j$，包括带末。

**第一项。** 设当前块为 $i$，均用其最左原列。

* 分列仍用普通候选列，每道内部折线付 $1/h_i$。
* 非组首添行时，$b_{i-1}<t\le b_i$。在前一道墙上，右列的第 $t-1$ 行小边恰好外露。用该小边的记录报告 $t$，每道内部折线付 $1/h_i$。只需这一个报告，即使本次添的行很多。
* 组首添行时，在 $i$ 前的 $L_{i-1}$ 份记录中均匀选一份，另报行号 $t$。每对内部折线和行号付 $1/h_i^2$。

辅助随机选择在给定大样本和分组后独立于减半，在两端独立。所有主表的总质量期望为 $O(N)$，由引理 2 及每份记录上各个选择的总质量有界。分列和非组首添行的每种确切读法使用期望至多 $C/(h_i h_j)$，用末端指定一份的概率和给定分组后的折线概率。组首添行时，两个间隙的两点估计再乘两份均匀记录的概率，得到 $C/(h_i h_j)$，然后还须选定折线，给 $C/(h_i^2 h_j)$。这就满足乘积质量要求。

**辅助项。** 只有分列项需要知道第 $i$ 块自身的另一端。添行从第 $i$ 块最左一直到第 $j$ 块最右，无须报告第 $i$ 块哪一列是末列。因此辅助查询每块上半只有一次，对任一同高子表位置的深度期望至多 $C/h_i$。仍给每个同高子表项付 $1/h_i$。主区间深度由组内总数 $O(H)$ 和折线选择概率 $O(1/H)$ 给出，完全不变。

所有读法只用常数份候选，按 669 第 2 节恢复真实闭集。下半左右、上下反向。665 给出 669 式 (1)，常数绝对。用该篇最后的平面切割、整列拆分和中间凸体即得定理 1。$\square$

例如 $[i,i+H)$ 自左向右平移，首末两侧均高达 $H$，或将若干次平移并成任意小于 $H$ 的正步长，均包括在内。原列可以按任意次数重复。若两端在路径中多次折返，667 所用的两个无截短方向未必存在。

<a id="check"></a>

## 5　有限核验

[有理数程序](../experiments/verify_monotone_strips_and_one_sided_gaps.py)检查 3,003 条带，包含高度突变、长段只变一头和一批中有多个可选间隙。在较小的带上逐组试遍可选分界，大带另取分界。共逐格核算 83,481 次组内双向推进、797,114 次添行，另用区间和实际小边两种方式计边界记录，对照两点选择与乘积质量。

对 670，按真实迹端点和全部直线交点分段，仅用相邻高度找连续间隙。对九份有短迹的输入，枚举 1,152 份样本及 1,680 种非空放回，单靠首次封口前的下支撑连续逆推，核对无重复来源和阶乘矩。这些有限计算不检验一般抽样下所有格的保留概率。

<a id="english"></a>

## English proof

### 1. Arbitrary monotone strips

**Theorem 1.** Take all monotone strips of 666 in the decomposition of 633. Their remaining layers and the middle bodies of 631 have a cutting of expected size $O(r^2+mp^3)$, where $m$ counts actual input triples. Open tetrahedra are disjoint, avoid $L$ and meet at most $1/p=n/r$ inputs. No restriction is imposed on end heights, displacements, block widths or row lengths.

Use exactly the grouping of 666 and the schedule of 668. Writing $H$ for the minimum height in a group still gives $\sum H=O(P)$ and $O(H)$ entries per group.

### 2. A weighted sum of squares

Set $d_i=\min(h_i,L_{i-1})$ and $A_y=\sum_{i:y\in I_i}d_i/h_i$, including $L_0=h_1$. For every integer interval $J$,
$$
      \sum_{i:I_i\subseteq J}d_i\le C|J|,\qquad
                       \sum_y A_y^2\le C'\sum_i d_i=O(P).
$$
The contained blocks are consecutive. Charge the first by $|J|$. Both ends together move by at most $2|J|$ thereafter, with at least one unit of movement per step. This proves the first bound. In the square expansion assign each pair to the longer interval. Enlarging $I_i$ by its length on each side covers every shorter intersecting interval, so the charge to $i$ is at most $2(d_i/h_i)\sum_{j:I_j\subseteq 3I_i}d_j=O(d_i)$.

A row meets at most $1+O(A_y)$ groups in expectation by counting left boundaries in its range. Section 2 of 668 now applies with $A_y$ in place of $D_y$ and the unrestricted row prices of 671. Each added row is still used once in its group, and splits use local column ends. This proves the ghost estimate with absolute constants.

### 3. Boundary records

At internal gap $i$ use the rightmost original column of block $i$ and the leftmost of block $i+1$. Give them a basic record and one further record per exposed red unit on that wall. The left column exposes $a_{i+1}-a_i$ units below and the right column $b_{i+1}-b_i$ above, giving $L_i$ records. At either end use only the exposed units, giving $L_0$ or $L_m$. Record the incident columns, the side and any specified unit.

**Lemma 2.** Holding the real faces fixed and thinning $G$ by half, a table of expected size $O(N)$ suffices to read any bounded collection of prescribed records with probability bounded below by a positive constant. A candidate serves boundedly many actual records for a fixed pair of samples.

Use unions of at most nine consecutive columns from 633. List candidate pairs requiring the last unit of the left column to have a mate in the right column and the first unit of the right column to have a mate in the left, in the same contact. The actual pair satisfies this by monotonicity. Each left candidate has boundedly many possible partners by looking across its last unit, using local incidences and the bounded number of unions containing any one unit. The reverse lookup at the first unit works as well.

For a specified exposed unit require a matching deleted singleton across that unit. From each singleton and each side first find the candidate containing the matching unit, then use the preceding lookup or use an outer end. There are boundedly many choices. Charge basic records to candidate pairs and unit records to singletons. No requirement on the other contacts or component type of the small sample is imposed. Preservation follows from 633 for up to two extreme columns and one exposed unit per record. Geometry and incidences give bounded multiplicity. $\square$

### 4. Reporting additions and splits

Use the axes and lists of 669. For the upper sweep let the current block be $i$ and the last one $j$. All heights for masses are those of the reporting column, regardless of its neighbor's height.

For the second record choose uniformly among the $L_j$ records following $j$. Use its rightmost original column, giving mass $1/h_j$ per record and internal fold. The probability that the boundary is chosen and this particular record is used is $O(1/h_j)$ by 666, including at the strip end.

For the first record use the leftmost original column of $i$.

* For a split use the ordinary column and mass $1/h_i$ per fold.
* For a noninitial addition $b_{i-1}<t\le b_i$ the unit of row $t-1$ on the preceding wall is exposed on the right column. Its record specifies $t$. Use mass $1/h_i$ per fold on that record.
* For an initial addition choose uniformly among the $L_{i-1}$ preceding records and report $t$ separately. Use $1/h_i^2$ per pair of fold and row index.

Make the uniform record choices conditionally independent across the two ends and independent of thinning. Each record contributes bounded total mass, giving expected mass $O(N)$. For splits or noninitial additions the probability bound for an exact use is $O(1/(h_i h_j))$ by the second record and the conditional probability of the fold. For an initial addition both distinct gaps must be chosen. Multiply their joint bound by the two uniform record probabilities to obtain $O(1/(h_i h_j))$ before choosing the fold. The latter gives $O(1/(h_i^2 h_j))$ as required.

Only a split needs the auxiliary lookup to report the far end of the current block. An addition covers the entire width from the first column of $i$ to the last of $j$. Thus there is only one upper auxiliary query per block and its expected depth per position on the equal-height list is $O(1/h_i)$. Use the same charge $1/h_i$ per auxiliary entry. The principal interval depth still follows from $O(H)$ entries and fold probability $O(1/H)$ per group.

A bounded number of candidates recovers each closed set as in 669. Reverse both orders for the lower sweep. Theorem 1 of 665 now gives (1) of 669 with absolute constants. The same local cutting, splitting and middle bodies finish the proof. $\square$

This includes translates $[i,i+H)$ with both outer heights equal to $H$, arbitrary positive shifts below $H$ and arbitrary repetitions of original columns. Repeated reversals can destroy the two extension directions of 667.

### Finite checks

The [rational verifier](../experiments/verify_monotone_strips_and_one_sided_gaps.py) tests 3,003 strips, including large jumps, repeated moves at just one end and batches with multiple eligible gaps. It enumerates fold choices within small groups, samples them in large groups and checks 83,481 two-way group sweeps with 797,114 row additions. It compares boundary records against exposed units and checks the joint probability bounds.

For 670 it reconstructs continuous gaps from neighboring heights between trace endpoints and crossings. Nine inputs including short traces give 1,152 samples and 1,680 nonempty restorations. Successive last lower supports recover the original subsets. The test also checks uniqueness and factorial moments. It does not verify retention probabilities on general spatial samples.
