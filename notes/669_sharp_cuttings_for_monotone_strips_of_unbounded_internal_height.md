# 669　单调带两端逐步移动时，内部高度和连续通过次数都可无界

2026-12-19 · [English proof](#english) · [保住原列](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [分到单列](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main) · [乘积质量](665_weighted_decoding_of_random_intervals_with_one_short_lookup.md#main) · [单调带](666_random_boundaries_and_a_common_fold_in_monotone_strips.md#main) · [两次推进](668_two_sweeps_sharing_a_random_fold_and_their_marked_conflicts.md#main)

<a id="main"></a>

## 1　结论

**定理 1。** 在 633 的分解中，取所有 666 的单调带。设带首末高度至多 $k$，每步各端移动至多 $k$，其中 $k\ge2$ 固定。令 $p=r/n$，$m$ 计输入实际三重交，$N=r^2+mp^3$。这些分支的全部余层与 631 的中间凸体可用期望
$$
                               O_k(N)
$$
只四面体切完。各只开内部互不相交、避开 $L$，且各遇至多 $n/r$ 张实际输入。允许任意高的内列，任意多的原列共用两端，任一行及任一次蓝接触都可连续穿过无界多个两端不同的块。

证明所需的费用是对 668 的**整项**取矩。对与 $X$ 的闭集接触的非真面数记 $w_X$，纯标记数记 $g_X$。下面证明
$$
                 \mathbb E\sum_X e^{c_k(pw_X+g_X)}=O_k(N).     \tag{1}
$$

<a id="table"></a>

## 2　一条高为 $h$ 的原列只给常数质量

给定 $A,B$，把 $G$ 独立减半。采用 633 的小表，保留同格同排中至多九个连续小列的并，称为候选列。表长期望 $O(N)$。每只候选列都给出其两道端线、整条红侧和所有内部真折线。只列高度 $h\ge2$ 的候选。每道内部折线在普通真交段上的支撑对和位置均已确定，略去不合条件的横线。以下以这条真交段为轴。给上下、左右的定向各试常数种。先说上半。

* **第一项。** 取第 $i$ 块的最左原列。在其左墙与所取内部折线 $f$ 交点记位置。若报告分列项，每个 $f$ 给 $1/h$。若报告非组首的添行项，每个 $f$ 对末端的 $k$ 种可能高度 $t$ 各给 $1/h$。若报告组首的添行项，给每对 $f,t$ 以 $1/h^2$，这里 $f<t\le b_i$，$t$ 用候选列中的相对行号表示。
* **第二项。** 取本组末块的最右原列。每个 $f$ 在右墙记位置，给 $1/h$。
* **辅助项。** 第 $i$ 块本身可能很宽。沿 $f$ 从第一项到该块最右原列的右墙。在同轴、同高度 $h$ 的子表中查这一项。子表含所有候选列的这类右墙位置，每项付 $1/h$。

位置都用实际空间交点，允许排序同位。每种记录对每只候选列合计 $O_k(1)$，故 665 的 $M$ 满足 $\mathbb E M=O_k(N)$。下半左右、上下反向再列一份。

对每一份实际大项，只须保住上述至多三条原列为小表中的候选列，由 633 定理 2 同时成功的条件概率有正下界。所用内部折线仍是同一条，因为真面表不动。第一项给出 $f$、$t$ 或分列用途、$a_i,b_i$ 和起始红线。第二项给出另一端红线，辅助项给出第 $i$ 块最右红线。蓝线在所需各段上均为已知真面交线的直通，另一端角点由交点求出。对添行只须 $f,t-1,t$，空旧图由行号辨认。分列若已到本组末块，右墙相同即可辨认。上半分列并计的最后一次合并由第 $i$ 块的两端和 $f$ 确定。故这些项足以恢复 $X$ 及其实际名单，不必从小样本恢复整个分组。

<a id="mass"></a>

## 3　两侧概率为何能相乘

固定一对大小样本，以下只对 666 的辅助选择取期望。给定确切读法，只可能指定常数种实际块 $i$、组末块 $j$ 及用途。候选列的整条空间侧、端线和入射已给定。若确为旧列，其开部贴着真上沿只有一份对应，按局部扇区取常数种。即使不能确定组首，仍可直接按下列必要条件估计。

设 $h=h_i,\ h'=h_j$。组末须在 $j$ 后断开，该事件的概率至多 $C_k/h'$，用到带末高度有界。给定所有断开位置后，实际块 $i$ 所在组取指定 $f$ 的概率至多 $C/h$。于是分列和非组首添行的确切使用概率至多 $C_k/(hh')$。非组首添的行总在顶端 $k$ 行之内。

若报告组首添行，还要在 $i$ 前断开。两处边界不同，即使 $i=j$ 也成立。666 的两点估计给出**同时**断开的概率至多 $C_k/(hh')$，再乘给定边界后的取线概率，得到 $C_k/(h^2 h')$。这恰好是 665 要求的乘积质量上界。下半同理。这里只用了两点概率，没有给定某个组后再认为其端点独立。

<a id="rank"></a>

## 4　长区间与辅助区间分开计深度

主区间从当前块外侧贯穿至组末，沿所选折线。固定真交段的一点。按局部入射，可能的几何位置有常数种。先给定分组，每种位置只属常数个组，含组端同位。组内每项至多用这一主区间一次，有 $O(H)$ 项。给定分组后，若覆盖指定点，须用指定的折线，概率为 $O(1/H)$。故主区间深度期望有常数界。

对同轴同高 $h$ 的辅助表，一个点在常数个实际块内。只有当前块恰为其中一块才用到。每块至多一份上半分列，非组首添行至多 $k$ 次；若是组首，最多 $h$ 次，但组首事件概率至多 $C_k/h$。给定分组后，命中指定横线还须乘 $C/h$。所以辅助区间深度期望至多 $C_k/h$。按 665 第 3 节给出短查秩条件。整段在同一真实交线上，不要求用到的两列在小表中仍相邻。

现在 665 的条件全部满足。由 668 定理 2 得 (1)。对每步按 635 第 4 节用常数只常复杂度凸体和局部平面切割，费用 $O((1+pw_X+g_X)^3)$。在每块内由全块图降到单列图另用 635 定理 1，再加 631。由 668 的逐竖线次序合起来，得到定理 1。$\square$

<a id="family"></a>

## 5　同时长且高的一族

从 $[0,2)$ 开始，上端逐次加一至 $H$；再作 $H$ 步，每步两端同时加一；最后只加下端，直到 $[2H-2,2H)$。取 $H\ge4$。任一块可先复制成任意多个整侧相配的原列。这一族取 $k=2$。中段的中央内蓝线经过 $\Omega(H)$ 个不同块。对于任何预定的两向截短，中段仍可取宽、高均为 $\Omega(H)$ 的缺角阵，在阵中出现诱导多米诺。因此 657 和 664 的两个充分条件都不覆盖全族。这里举的是配对曲面，不附加它们在任意指定输入上的实现断言。

<a id="english"></a>

## English proof

### 1. Statement

**Theorem 1.** In the decomposition of 633 take all monotone strips of 666 with first and last heights and the two displacements at each step bounded by a fixed $k\ge2$. With $p=r/n$, $m$ the input triple count and $N=r^2+mp^3$, their remaining layers and the middle bodies of 631 admit a cutting of expected size $O_k(N)$. Open tetrahedra are disjoint, miss $L$ and meet at most $n/r$ actual inputs. Interior heights, numbers of aligned original columns and numbers of distinct blocks on one row or one uninterrupted internal blue contact are unrestricted.

For each whole entry $X$ of 668 let $w_X$ count actual nonreal triangles meeting its closed set and $g_X$ count the ghosts among them. We prove
$$
                     \mathbb E\sum_X e^{c_k(pw_X+g_X)}=O_k(N).
$$

### 2. A bounded mass per candidate column

Hold $A,B$ fixed and thin $G$ by half. Use the small table from 633 of unions of up to nine consecutive columns within a cell and chain. Its expected length is $O(N)$. Each candidate gives its two ends, red sides and internal folds. Keep heights $h\ge2$. Each ordinary internal fold specifies a real intersection run as an axis. Omit ineligible folds. Try boundedly many orientations. For the upper sweep use these records.

* The first record is the leftmost original column of block $i$, positioned where its left wall meets the selected internal fold $f$. Give a split record mass $1/h$ per fold. For a row added away from the group start give each of the last $k$ possible levels $t$ mass $1/h$ per fold. For an addition at the group start give each pair $f,t$ with $f<t\le b_i$ mass $1/h^2$. Use relative row indices within the column.
* The second record is the rightmost original column in the last block of the group. Use its right wall position on $f$ with mass $1/h$ per fold.
* The auxiliary lookup goes on the same axis from the first record to the right wall of the rightmost original column of block $i$. Use the sublist of right wall positions at the same height $h$, charging $1/h$ per entry.

Allow ties. The total per candidate column is $O_k(1)$, so the mass in 665 has expectation $O_k(N)$. Reverse both orders for the lower sweep.

For each large entry it suffices to preserve these at most three columns as candidates, with uniformly positive probability by Theorem 2 of 633. The real faces are fixed. The first record gives $f$, the addition level or split type, the two ends of block $i$ and the starting red line. The second and auxiliary records give the other outer line and the right boundary of block $i$. Continue the necessary straight blue lines to these walls. An addition only needs $f,t-1,t$ and an empty preceding graph is recognized from the indices. Equality of the two right walls detects the last block. The final merge included in the upper split uses both ends of the same block and $f$. Thus the closed set and the actual list are determined.

### 3. Joint probabilities

Fix both samples and average only over the choices of 666. An exact reading gives boundedly many possible actual blocks $i$, last blocks $j$ and types. Candidate columns specify whole spatial sides, end folds and incidences. An actual column with these data is fixed up to bounded local sectors by the gap just below the true roof. There is no need to recover the group start.

Let $h=h_i$, $h'=h_j$. The boundary after $j$ has probability $O_k(1/h')$, including the last endpoint by its bounded height. Conditional on all boundaries, the specified fold for the group of $i$ has probability $O(1/h)$. Thus a split or a noninitial addition has use probability $O_k(1/(hh'))$. Noninitial additions are among the last $k$ rows.

An initial addition also needs the boundary before $i$. These two boundaries are distinct even for $i=j$. Their joint probability is $O_k(1/(hh'))$ by 666. Conditional fold selection gives $O_k(1/(h^2 h'))$. These are exactly the product mass bounds of 665. The same holds in reverse.

### 4. Long and short intervals

Fix any point of a real run. Conditional on the grouping, only boundedly many groups can contain it in the relevant local incidences, including endpoint ties. Each group has $O(H)$ entries and must choose the prescribed fold to cover the point, with probability $O(1/H)$. The principal intervals thus have bounded expected depth.

For auxiliary lookups at fixed height $h$ only boundedly many actual blocks can cover the point and the current block must be one of them. There is one upper split per block and at most $k$ noninitial additions. Up to $h$ initial additions require a group start of probability $O_k(1/h)$. Conditional on the grouping, coverage requires the fold of probability $O(1/h)$. Thus expected auxiliary depth is $O_k(1/h)$ and Section 3 of 665 gives the rank bound. No adjacency in the small table is needed.

Apply 665 and Theorem 2 of 668 for the stated exponential estimate. Each operation uses a bounded number of constant complexity convex bodies, cut for $O((1+pw_X+g_X)^3)$ by Section 4 of 635. Lower each whole block graph to its individual column graphs by 635 and include 631. The order along vertical lines from 668 completes the proof. $\square$

### 5. An example

Start with $[0,2)$, raise the upper end by steps of one to $H$, then raise both ends for $H$ steps, then raise just the lower end until $[2H-2,2H)$. Take $H\ge4$ and allow arbitrary repetitions of each aligned column. Here $k=2$. An interior fold in the middle portion crosses $\Omega(H)$ distinct blocks. That portion has arrays missing opposite corners of both height and width $\Omega(H)$, leaving a domino after any fixed two trims as $H$ grows. Neither sufficient condition in 657 and 664 covers this entire family. These are examples of paired surfaces.
