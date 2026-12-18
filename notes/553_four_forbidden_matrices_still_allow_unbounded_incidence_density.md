# 553　同时排除行列两个方向的四个小矩阵仍允许无界密度

2026-12-18 · [English proof](#english) · [原表间距](544_private_contact_times_for_intervals_of_repeated_chords.md#spacing) · [复制树](550_nested_queues_defeat_the_subtree_exclusion_test.md#build) · [共用标记](551_the_previous_components_of_a_shared_mark_cannot_mix_two_with_one.md#main)

<a id="main"></a>

## 1　直接在原表上检查两个方向

取 544 的一种颜色，允许再删任意记录。为与矩阵文献对照，这里用中心弦作行，按 $a_j$ 递增，用接触作列，按 $t$ 递增。记录填一。禁形只指定一的位置，零位任意。行列均保序。参见 [Tardos 的综述定理 8](https://real.mtak.hu/115962/1/084.pdf#page=8) 对单独一对禁形的讨论。

**引理 1。** 两行至多有一列共同为一。矩阵同时避开
$$
  \begin{pmatrix}1&0&1\\1&1&0\end{pmatrix},\qquad
  \begin{pmatrix}0&1&1\\1&0&1\end{pmatrix},\qquad
  \begin{pmatrix}1&1\\0&1\\1&0\end{pmatrix},\qquad
  \begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}.                         \tag{1}
$$

若 $a_i<a_j$ 且两弦共现于 $t$，则该上链先读 $j$ 后读 $i$，有 $b_i<b_j$。由 [522 的共同在场次序](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#word)，$i$ 在此以前的记录都早于 $a_j$，$j$ 在此以后的记录都晚于 $b_i$。这排除第二个共同列和前两个禁形。注意共同列在最右边时，两个较早的记录允许按 $i,j$ 排列。

若 $t<T$ 共享中心 $j$，则 $T$ 的其他中心起点都在 $t$ 的全部中心起点的闭包区间之外。在 $T$ 中比 $a_j$ 大的上链起点不小于进入 $j$ 的那条弦的起点，由 [518 式 (2)](518_expiration_and_nesting_in_the_inner_zone_of_convex_graphs.md#reuse) 它大于 $t$。比 $a_j$ 小的保留中心 $h$ 满足
$$
       a_j-a_h\ge 127d_{h,T}/128-d_{j,T}>126d_{j,T}.
$$
这里用了 544 第 2 节的跨串估计。又 $d_{j,T}>129(t-a_j)$，在 $t$ 的所有中心 $r$ 都满足 $t-a_r<1.02l_t\le1.02(t-a_j)$。故 $a_h$ 严格在它们左侧。由此排除后两个禁形。$\square$

<a id="example"></a>

## 2　任意大的平均行重和平均列重

**定理 2。** 给定 $k\ge 2$ 和 $B\ge 2$，有非空矩阵满足引理 1，且每行恰有 $k$ 个一，每列至少有 $B$ 个一。

只取 [550 的构造](550_nested_queues_defeat_the_subtree_exclusion_test.md#build) 一轮，每片叶子给一项任务。用叶子的从左到右次序作行，用内部结点的后序作列，填入所有标记。每行 $k$ 个标记，每个内部结点至少有 $B$ 个标记。

同列出现两行时，较早叶子的先前标记全部早于较晚叶子的开始，较晚叶子的以后标记全部晚于较早叶子的终结。这直接来自 550 第 3 节的读序和终结次序，也可看该列合并的各副本，按从左到右做完各自的后续任务。于是没有第二个共同列且避开前两个禁形。对同一行的两次标记 $x<y$，在 $y$ 处的其他来源都不在 $x$ 的子树中，由 550 式 (1) 对 $y$ 的前一标记即得。该子树的叶子连续，含有 $x$ 的全部来源，所以后两个禁形也不存在。$\square$

取 $B=k$，一的总数至少是行列数之和的 $k/2$ 倍。补零为方阵仍得到无界密度。这个反例还保留共同在场的两字母次序、整段子树排斥和一列中前驱子树的分离。它没有实现 551 要求的起点距离。下一篇从真实的**接纳边**恢复来源的左右次序和间距，不必在两个标记点已经共用后才比较。

<a id="english"></a>

## English proof

**The two orders.** Keep one color of 544 and any subtable. Index rows by centers in increasing order of their left endpoints and columns by increasing contacts. A pattern specifies its ones only. Compare [Tardos, Theorem 8](https://real.mtak.hu/115962/1/084.pdf#page=8) for pairs of related patterns. Two rows have at most one common one, and all four matrices in (1) are forbidden simultaneously.

Suppose $i,j$ meet at $t$ with $a_i<a_j$. The ceiling reads $j$ before $i$ and $b_i<b_j$. By 522 every earlier occurrence of $i$ precedes $a_j$ and every later occurrence of $j$ follows $b_i$. This gives uniqueness and excludes the first two patterns, including the indicated orientation at a common last column.

For $t<T$ sharing $j$, every other row of $T$ is outside the entire span of the rows of $t$. Indeed a larger start on the ceiling at $T$ is at least the start of the chord entering $j$, which exceeds $t$ by 518. A smaller retained start $a_h$ satisfies $a_j-a_h\ge127d_{h,T}/128-d_{j,T}>126d_{j,T}$ by 544, even across runs. Also $d_{j,T}>129(t-a_j)$ and all rows $r$ at $t$ have $t-a_r<1.02l_t\le1.02(t-a_j)$. This excludes the last two patterns.

**Unbounded density.** For any $k,B\ge2$, take a single round of 550 with one task per leaf, $k$ marks per task and batches of size at least $B$. Use leaves from left to right as rows and internal nodes in postorder as columns. For two tasks in a common batch the earlier leaf's preceding marks precede the later leaf's birth, and the later leaf's remaining marks follow the earlier leaf's completion. This follows from the copy order of 550, Section 3. Thus the first two exclusions hold and there is no second common column. For marks $x<y$ of one task, every other source at $y$ is outside the subtree at $x$, by the exclusion applied to the mark just before $y$. The leaves below $x$ form an interval containing its entire batch. This gives the two vertical exclusions. For $B=k$, the weight is at least $k/2$ times the sum of the dimensions. Padding with zeros gives square examples. The construction only concerns the incidence and order tests. It supplies no metric realization.
