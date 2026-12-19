# 673　折返的列带也可以用外露边支付边界抽样

2026-12-19 · [English proof](#english) · [保留整列](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [分组](666_random_boundaries_and_a_common_fold_in_monotone_strips.md#choice) · [单调带的边界记录](672_boundary_records_and_reading_all_monotone_strips_without_a_step_bound.md#tickets)

<a id="main"></a>

## 1　取消两端的方向约束

在 633 的长列曲面上，取整个列接触分支是一条路径、在每条中间列从一侧入另一侧出的情形。对齐相邻行号。两端都相同的连续列合成一块。记
$$
 I_i=[a_i,b_i),\qquad h_i=b_i-a_i\ge2,\qquad 1\le i\le m.
$$
相邻区间有公共行，因配对在两岸都继续时不先断，全部公共行都配对。允许两条端点序列独立折返。特别允许相邻区间严格包含。一条行离开这条带后，同号行再出现时应当另计。$m$ 只计块，$P$ 计边界小边。

令
$$
 L_i=1+|a_{i+1}-a_i|+|b_{i+1}-b_i|,\quad
 v_i=L_i/\min(h_i,h_{i+1}),\qquad L_0=h_1,\quad L_m=h_m .
$$
内间隙沿用 666 的选择，带端必选。给定分组后，在组内各列的公共区间中均匀选一道严格内部折线 $f$。仍有

1. $\sum_i L_i=O(P)$。任一组 $[l,r]$ 最小高度为 $H$ 时，$\sum_{l\le i<r}L_i\le H/4$，有至少 $H/4$ 种 $f$。每次选择的结果都满足 $\sum H=O(P)$。
2. 不同边界被选中的联合概率不超过各自概率之积。每道内边界的概率至多 $C\min(1,v_i)$。

确实每个移动单位仍对应一条外露红小边。666、668 只用到 $|h_i-h_{i+1}|\le L_i$、累积的总变差和分批的权和，故证明不变。这里没有使用单调带的行密度平方和估计。

<a id="mass"></a>

## 2　同一条外露边可以向任一岸报告

每道内间隙有 $L_i$ 份凭据，一份为相邻两极端原列的基本配对，其余各为一道外露小边。带端只用外露小边。某边界入选后，在其所有凭据中均匀取一份，各边界独立。一次使用这份凭据时，指定从边界的哪一侧报告一条极端原列 $E$。我们要从 $G$ 减半后的小样本读到 $E$、该侧直线、方向及凭据。这条列的高度记为 $h_E$。

**引理 1。** 有一张小样本候选表，每项给定正权 $w$，总权的期望为 $O(N)$，其中 $N$ 恢复为空间参数 $r^2+mp^3$，$m$ 计原三重交。任意常数份指定的大样本记录可以统一正概率同时读到。给定两份样本，确切的一项用于某一边界的概率至多
$$
                              C w/h_E .                         \tag{1}
$$
对两个不同边界的确切使用，概率上界可取两份右式之积。还可以另乘 $C/h_D$，若要指定某个实际块 $D$ 所在组选中的内部折线。概率取在辅助随机选择上，无须小样本本身按同一方式分组。

<a id="count"></a>

## 3　按高度分配候选质量

小样本中同排至多九列之并称为候选列。每个单位在各自的墙和真高度上属于常数份同岸候选。对岸先按实际相邻排和配对单位定位，局部入射也只有常数份。

* **基本配对。** 枚举有非空接触的候选对。每对权一。接触的一头至少有一条列终止，从这个端点和接触内的邻接单位枚举另一岸的列，仅有常数种。只列在两岸都有普通直通、接触延至至少一条列端的候选。这已包括全部需要的基本配对。
* **本岸小边。** 从对岸单格列找配对单位，在本岸取包含它的候选列 $E$，给权一。带端也如此。本岸小边的记录无需知道间隙另一边的长列。
* **另一岸小边。** 仍从单格列找配对单位，记包含它的候选列为 $D$。本次需要报告的 $E$ 在 $D$ 的对岸，与 $D$ 在同一侧有非空接触。枚举这些候选 $E$，给每项权
$$
                         w=\min(1,h_E/h_D).                     \tag{2}
$$
  只取整个接触占满两列行区间交的情形。若 $E$ 超出 $D$ 的范围，必占到 $D$ 的首个或末个单位，只有常数种。完全落在 $D$ 内的候选 $E$，高度之和至多 $C h_D$，按 $D$ 的每个单位上的候选重数相加即可。故一个指定小边及 $D$ 支出的总权仍为常数。

所有记录均按真实侧、入射和方向列，试有限种身份。总权界由 633 给出。保留凭据中实际用到的至多两条原列和一条对岸单格即可。小样本上不用检查相邻列之间其余外露单位是否全留住。

一份确切记录在大样本中只给出常数种可能的使用位置。对本岸小边，即使未报邻列，在大样本该侧也只有一个相邻块或一个带端。内间隙取到指定一份的概率至多
$$
        \frac{C}{L_i}\min(1,v_i)
       \le \frac{2C}{\max(h_i,h_{i+1})}.
$$
最后一步用两高之差至多 $L_i$。带端直接得 $1/h_E$。对于 (2)，恰有 $w/h_E=1/\max(h_E,h_D)$，其余记录用 $w=1$ 足够。两个位置不同就用第 1 节的两点估计和独立取凭据。再给定分组后取指定公共线，条件概率至多 $C/h_D$。这就证明了引理。$\square$

一条很高的列旁边，在小表里可能同时出现很多很短的候选。它们未必都贴到这条高列的两端。(2) 利用的是这批候选的总高度，所以没有为识别真正的短列多付一个关于高度的因子。

<a id="english"></a>

## English proof

Consider a full path component of the long columns of Note 633, traversing every intermediate column from one red side to the other. Align the integer row intervals and contract consecutive columns with the same two ends into blocks $I_i=[a_i,b_i)$ of height $h_i\ge2$. All rows of an adjacent overlap match. Both endpoint sequences may reverse direction independently. An integer row index occurring again across a gap represents a different row.

**Grouping.** Use $L_i=1+|a_{i+1}-a_i|+|b_{i+1}-b_i|$ and $v_i=L_i/\min(h_i,h_{i+1})$, with $L_0=h_1,L_m=h_m$ at the mandatory ends. Each unit of displacement accounts for one exposed red unit. Thus $\sum L_i=O(P)$ for boundary length $P$. Select gaps as in Note 666 and, given the groups, choose a uniform strictly interior common fold $f$ per group. For minimum height $H$ in a group, the sum of internal $L_i$ is at most $H/4$, there are at least $H/4$ choices of $f$, and $\sum H=O(P)$ deterministically. The marginal probabilities at interior gaps are at most $C\min(1,v_i)$, with joint probabilities for distinct gaps at most the product of the marginals. The proofs in Notes 666 and 668 use only total variation, the batch weights and $|h_i-h_{i+1}|\le L_i$.

**Boundary records.** An interior gap has one basic record for the pair of incident extreme original columns and one record per exposed unit. An end has only the latter records. At every selected boundary choose one of its $L_i$ records uniformly, independently given the partition. Either side can use this choice to report its own incident column $E$, its wall and direction.

There is a table after thinning $G$ with expected total weight $O(N)$, where $N=r^2+mp^3$ in the original spatial notation. Any bounded number of prescribed records are recovered simultaneously with uniformly positive probability. Given both samples, the probability of using an exact entry of weight $w$ is at most $Cw/h_E$. For two distinct boundaries the product bound holds. Specifying the common fold in the group of a given block of height $h$ gives an additional factor $C/h$.

Indeed use unions of at most nine consecutive small columns in one chain as candidates. Each unit has bounded candidate multiplicity on either bank. Basic pairs cost one each. Enumerate from a contact end where one column terminates, using the adjacent matched unit to locate the other column. Require the actual ordinary continuation to that end. For a unit on the reported side, find $E$ via the opposite singleton and pay one, without reporting the other long column. This includes strip ends.

For a unit on the other side, first locate its containing candidate $D$ by its opposite singleton. List every candidate $E$ on the opposite bank of this same side of $D$ with nonempty contact filling the intersection. Pay
$$
                         w=\min(1,h_E/h_D).
$$
Those extending beyond $D$ occupy its first or last unit, with bounded multiplicity. Those contained in $D$ have total height at most $Ch_D$ by summing the multiplicities of its units. Thus the cost per singleton remains bounded. All actual entries survive by retaining at most two original columns and one opposite singleton as in Note 633.

Each exact entry has bounded use multiplicity in a fixed large sample. Even when the opposite column is omitted, a path side determines its sole neighbor or strip end. A specified record at an interior gap is chosen with probability at most $C\min(1,v_i)/L_i\le 2C/\max(h_i,h_{i+1})$. An end gives $1/h_E$. These imply the claimed bound, including the case $w/h_E=1/\max(h_E,h_D)$. Use the two-gap estimate and independent choices for simultaneous reports. The fold probability follows conditionally on the entire partition. This controls the total mass even when a tall column has many short interior candidates after thinning.
