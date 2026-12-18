# 530　以弦为顶点的扫描森林及其解散费用

2026-12-18 · [English proof](#english) · [共同在场时的次序](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#word) · [四步间隔](525_two_kinds_of_repetition_on_the_laminar_contact_forest.md#fork) · [以串为顶点](528_the_graph_of_repeated_centres_has_unique_directed_paths.md#main)

<a id="main"></a>

## 1　每条出现过而尚未结束的弦占一个结点

按 525 第 2 节删减，只取一个方向、一个颜色，可以再任取子表。把同一接触 $t$ 的记录合成一行，按中心的左端点 $a$ 递增排列，即上链从右往左读。即便来自同一张面的不同串，也合为一行。两端点依次严格递增。令 $R$ 为记录数，$m$ 为非空行数，$n$ 为原始弦数。

在接触发生时更新，在弦越过右端点时删除。在扫描位置 $T$，给已经有过记录且 $b_j>T$ 的每个中心弦 $j$ 置
$$
                  D_j(T)=[a_j,\tau_j(T)],
$$
其中 $\tau_j(T)$ 是不晚于 $T$ 的最后一次记录的接触。即使以后不再用 $j$，也要等到 $b_j$ 才删除。区间按包含关系成林，外侧为根。

**定理 1。** 上述区间确实层流，真包含 $D_j\supsetneq D_k$ 必有 $b_j<b_k$。每行更新前，该行已出现过的中心全是根。每行更新后，把这一行按左端点顺序写为 $j_1,\ldots,j_p$，则
$$
                  j_1\to j_2\to\cdots\to j_p
$$
是森林中从根出发的一条父子链。把这 $p-1$ 条父子边作标记。每条标记边一直存在到父亲的右端点，期间不会移位或再次被标记。每次删除的是根。

给根 $j$ 在删除时直接释放的有标记孩子数记为 $c_j$。未曾出现的弦取零。于是有精确等式
$$
                            R=m+\sum_j c_j .                        \tag{1}
$$
这里的费用允许一个根直接释放多个先后不同的行给它留下的孩子。

<a id="proof"></a>

## 2　证明

先看两条同时保留的弦，设 $a_j<a_k$ 且 $a_k<\tau_j$。弦 $k$ 在 $\tau_j$ 已在场。若 $b_k<b_j$，则 $k$ 严格嵌在 $j$ 内，$j$ 不可能获胜。故 $b_j<b_k$。若 $\tau_j<\tau_k$，就会在共同在场的两个接触先见 $j$ 后见 $k$，违反 522 第 2 节的次序。于是 $\tau_k\le\tau_j$。若 $a_k>\tau_j$，两个区间分离。端点不是接触。由此得层流、包含时的右端点次序以及删除时必为根。

处理新接触 $t$。一个要出现的 $k$，即使是首次出现，也不可能有仍在森林中的 $h$ 满足
$$
                            a_h<a_k<\tau_h<t.                       \tag{2}
$$
否则 $k$ 在 $\tau_h$ 已在场，$h$ 在 $t$ 还在场。包含和交错两种情形分别被上段的两个论证排除。于是要更新的旧结点都是根。把这一行的 $\tau$ 同时置为 $t$，各区间成链。其他结点的右端都小于 $t$，不能插入链间，也不能包含链首。故这是一条从根开始的直接父子链。

若 $j\to k$ 已标记，在 $b_j$ 以前两者均在森林中。$j$ 的右界 $\tau_j$ 只会增加。$k$ 不能再出现，因为会违反 (2)。任何 $a_j<a_h<a_k$ 的结点也不能在其间更新或新加入，理由仍是 (2)。所以没有新结点插入这条父子边。其他结点的删除不会分开父子。标记一直保持到 $j$ 删除，且每个标记仅计一次。按行和按删除各数一遍标记即得 (1)。$\square$

<a id="release"></a>

## 3　同一根多次留下的标记

设 $k_1,\ldots,k_c$ 是根 $j$ 直接释放的标记孩子，按各自的标记接触 $u_1<\cdots<u_c$ 排列。则
$$
       a_j<a_{k_1}<u_1<a_{k_2}<u_2<\cdots<a_{k_c}<u_c
                    <a_j+s_j/K,\qquad b_{k_r}>b_j.                \tag{3}
$$
事实上下一次标记时，$k_{r+1}$ 不可能有 $a_{k_{r+1}}<u_r$，由 (2) 即知。最后的界来自 $j$ 仍有一个宽度缩小超过 $K$ 倍的出邻弦，见 517 第 4 节。

若 $k=k_r$ 后来又在余表中出现，任意一次这样的进入距离 $d'$ 都满足
$$
                   d'>129(b_j-a_k),\qquad A(t')>b_j.              \tag{4}
$$
因为在 $u_r$ 处 $k$ 的原始出邻弦右端至少为 $b_j$，即使两条中心分属不同的串也是如此。由 518 式 (3)，在原表中往后数两次，进入位置已超过 $b_j$。再向后两次，进入距离扩大超过 $129$ 倍。保留的同色记录至少隔四步，且 $A(t')\ge a_k+127d'/128$，故得 (4)。

下一篇用 (3)、(4) 证明一个根释放的不同标记孩子在以后的表中各占一整段不相交的接触范围。仅由任何时刻的森林都只有线性多条边，不能推出历次解散费用之和线性。

<a id="english"></a>

## English proof

Work in one orientation and one residue class of the table in §2 of Note 525. Further deletions are allowed. Combine all records at a contact into a single row, including records from different runs. Read a row from right to left along the ceiling, so both endpoints of the centres increase strictly. Let $R$ count records and $m$ nonempty rows.

At sweep position $T$ keep each previously recorded chord $j$ until its right endpoint $b_j$, even after its last record. Give it the interval $D_j=[a_j,\tau_j]$, with $\tau_j$ the latest recorded contact up to $T$.

**Sweep theorem.** The intervals are laminar. A strict inclusion $D_j\supsetneq D_k$ implies $b_j<b_k$. Immediately before a row, its previously seen centres are roots. Immediately afterwards the entire row forms a direct parent-child path starting at a root. Mark the edges of that path. Each mark survives unchanged until its parent is deleted, and every deletion removes a root. Consequently, with $c_j$ the number of marked children released directly at $b_j$ and zero for unused labels,
$$
                               R=m+\sum_j c_j .
$$

**Proof.** Suppose $a_j<a_k<\tau_j$ for two retained nodes. Chord $k$ was active at $\tau_j$. If $b_k<b_j$, strict nesting prevents $j$ from winning there. Thus $b_j<b_k$. If $\tau_j<\tau_k$, we see $j$ before $k$ at two contacts with both active, contradicting the common-activity order in §2 of Note 522. Hence $\tau_k\le\tau_j$. For $a_k>\tau_j$ the intervals are disjoint. This proves laminarity and the deletion order.

When $k$ occurs at $t$, even for the first time, no retained $h$ can satisfy $a_h<a_k<\tau_h<t$. Otherwise $k$ was active at $\tau_h$ and $h$ is still active at $t$, in contradiction to one of the preceding two comparisons. Thus the old nodes of this row are roots. Updating the right endpoints of the entire row to $t$ creates the asserted path. Every other right endpoint is strictly smaller, so no other node can contain its head or intervene on the path.

For a marked edge $j\to k$, both nodes survive until $b_j$ and $\tau_j$ can only increase. Neither $k$ nor any label with start strictly between $a_j$ and $a_k$ can occur again before $b_j$, by the same comparison with $h=j$. No other deletion separates these two nodes. Counting the marks by creation and by release proves the identity. $\square$

For the marked children $k_1,\ldots,k_c$ of $j$ ordered by marking contacts $u_r$, we have
$$
       a_j<a_{k_1}<u_1<a_{k_2}<u_2<\cdots<a_{k_c}<u_c
                   <a_j+s_j/K,\qquad b_{k_r}>b_j .
$$
Indeed $a_{k_{r+1}}<u_r$ is excluded by the comparison with $h=j$. The last bound follows from the outgoing neighbour of $j$ in the original run. For $k=k_r$, the outgoing neighbour of $k$ at $u_r$ has right endpoint at least $b_j$, even across different runs. Two steps later in the original list the entry lies beyond $b_j$, by (3) in Note 518. Two more steps multiply the entry distance by more than $129$. Thus every later retained record of $k$ has $d'>129(b_j-a_k)$ and $A(t')\ge a_k+127d'/128>b_j$.

The next note separates the future contact spans of all the marked children of a fixed root. A linear bound on the number of edges present at any one time leaves the sum of all release costs open.
