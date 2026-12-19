# 653　短接触可以断圈，薄的多米诺可以同时消去

2026-12-19 · [English proof](#english) · [单列交集条件](649_a_tree_of_intersections_from_laminarity_inside_each_column.md#main) · [同时达到目标阶](650_sharp_cuttings_for_components_without_an_induced_domino.md#main) · [两端截短](652_trimming_both_ends_of_every_column_preserves_the_cutting_estimates.md#main)

<a id="main"></a>

## 1　只看原分支上的路径

从 633 的曲面出发，允许有孔。以 $|D|$ 记整列 $D$ 的小格数，以 $|c|$ 记一次极大连续红接触 $c$ 的单位数。固定 $k\ge0$。在原接触图中只留
$$
                     |D|\ge 2k+2,\qquad |c|\ge 2k+1          \tag{1}
$$
的节点及两头都留下的边。仍保留重边。记该图为 $H_k$。

对有向简单路径 $P$，在第一列上记 $J(P)$ 为能按该路径逐次直通到末列的行位置集。它是按小格数计的区间，可能为空。中途若从同一侧进出，直接记空。单列路径取全部位置。用的是**沿这条路径**的延续，即使两个端点另有路径相连也不沿别路认同行。称两区间交错，当它们相交且互不包含。

**定理 1。** 下列两个条件足够使原分支达到三维目标阶。

1. $H_k$ 是森林。
2. 在 $H_k$ 中，从任意同一列起步的两条路径 $P,P'$，若原区间交错，则
$$
                        |J(P)\cap J(P')|\le 2k.                \tag{2}
$$

所有满足条件的分支及中间部分合计，期望只用 $O_k(r^2+mp^3)$ 只四面体，开部两两不交、避开 $L$ 且每只至多遇 $1/p$ 张输入。条件 (2) 不限制每边独有的延伸长度，交错次数也可以无界。原来有多少圈都可以，只要每个圈在 (1) 中被打断。

<a id="erosion"></a>

## 2　取交与两端同时缩短可交换

沿着一对相配的红侧，若两列都在所取方向还有下一行，配对就继续。因为两列都在长列闭侧内部，紧靠真高度的邻格没有切换，下一片又在同一普通折线处以同一支撑继续。两条小边均在长列内，实际按同一整边相配。见 633 及 650 引理 2。因而接触在任一方向结束时至少有一列也结束。

沿一次接触把两列的整数行坐标对齐。它们的公共接触正好是两只行区间的交。再沿一条直通的简单路径依次搬运行坐标，起点的选择及整体反向无关紧要。设途中各列的区间为 $[a_i,b_i)$，一个单位格占长度一，则
$$
                J(P)=[\max_i a_i,\min_i b_i) .
$$
若右端不大于左端，读为空。沿这条路径单独对齐，不需要在有孔曲面上选取一致的全局坐标。

按 652 从每条列两端各截去 $k$ 个单位。只要路径上的各列长度满足 (1)，它的新通行区间为
$$
   J_k(P)=\bigcap_i[a_i+k,b_i-k)
          =[\max_i a_i+k,\min_i b_i-k).                        \tag{3}
$$
特别地，原接触在新图中恰好按 (1) 留下，长度减去 $2k$，没有新增接触，也没有把同一接触截成两次。新图正是 $H_k$。

两个非空区间同时这样缩短，所有左端的相对次序与所有右端的相对次序都不变。嵌套不会变成交错。原先交错时，缩后仍交错当且仅当原公共长度严格大于 $2k$。故当 $H_k$ 为森林时，(2) **等价于**新分支中各列内部的交集层流条件。确实，树中经过两列的行必经唯一连接路径，按 (3) 给出整个交集，不能绕路。由 650 和 652 得定理。$\square$

等价的是这一种截短之后的组合条件。若某个多米诺较厚，并不能推出相应分支需要超出目标阶的切割。

<a id="choice"></a>

## 3　每个端点还可以各自选择

**推论 2。** 固定 $k$，允许对每一端分别从 $0,\ldots,k$ 中任选截短量。可以看完样本及原输入再选。将取下的单位全变成单格列。对剩余长度不足二者同样处理。如果这样能够使剩余接触图成为森林且满足 649 式 (1)，仍有定理 1 的切割界。

**证明。** 全部可能选中的横线都在 652 的总表中，故 652 式 (1)、(2) 对实际子表同时成立。每只原格中对原来端线只增不减，余层仍包含在原闭层内。每道实际切出的红端弦、每条终态图和中间凸包用实际子表按 630、631、640 计费。单格列与长列相接的地方仍供一条外露红边。

固定真面删纯标记时，不要求自选的规则再给出同一结果。只要保住原来的端线与整列，所选的新端点就可在小样本的**全部候选**表中读到。每条原长列在小表中由至多九份旧列组成，加入所有候选后仍只需 $O(k+1)$ 份连续的小列就能读回指定的部分。列这些相邻并，表长期望 $O_k(N)$。本岸与对岸的原格和入射方向按 633 同时保留。650 的走法与 639 的重数仅对实际成功的对象要求，故任意选择也成立。$\square$

<a id="english"></a>

## English proof

Start with a component of the original surface of 633, possibly with holes. Retain in the column contact multigraph only columns of length at least $2k+2$ and contacts of length at least $2k+1$ with both ends retained, calling the graph $H_k$. For a directed simple path $P$ let $J(P)$ be the original interval of positions in its first column extending along that particular path. A route entering and leaving on the same side has empty interval.

**Theorem.** For fixed $k\ge0$ suppose $H_k$ is a forest. Whenever $P,P'$ in $H_k$ start at the same column and the original intervals intersect without containment, require
$$
                              |J(P)\cap J(P')|\le2k .
$$
All such components and the middle parts admit a cutting of expected size $O_k(r^2+mp^3)$ with the open conflict and mark guarantees of 650. Both the number of original cycles and the number of crossings can be unbounded.

A matched red contact continues whenever both columns continue. The neighbor immediately next to the roof is unchanged on the closed long sides, the next pieces share the same support at the ordinary switch and the next units are matched, as in 633 and 650 Lemma 2. Thus every contact ends at a column end on at least one bank. Align integer row coordinates successively along a straight-through path. Each contact is exactly the intersection of the two column intervals and $J(P)$ is the intersection of the intervals $[a_i,b_i)$ along that path. Alignment is pathwise, with no global development needed.

Trim $k$ units at each end by 652. For columns long enough to remain the new interval is
$$
                 J_k(P)=[\max_i a_i+k,\min_i b_i-k).
$$
Read inverted or zero width intervals as empty. This gives precisely $H_k$ with each surviving contact shortened by $2k$. Relative orders of left ends and of right ends are unchanged. Nested intervals cannot start crossing. An old crossing survives exactly when its overlap exceeds $2k$. In a forest common rows are precisely the rows traversing the unique path. Thus the overlap condition is equivalent to local laminarity after this particular trimming. Apply 650 and 652. $\square$

**Corollary.** One may choose each end's trimming amount separately between $0$ and $k$ after seeing the sample and the entire input. If this leaves a forest with local laminarity the same bound holds. The selected crossbars are a subset of the full table in 652 and all the cost estimates apply to that subset. Each omitted unit becomes a singleton and the original terminals remain. Upon thinning $G$ it suffices to list all small candidates. The adaptive rule need not repeat its decision. Each old column can be read as at most nine old small columns and thus any specified surviving portion needs only $O(k+1)$ consecutive pieces after adding the candidate cuts. The table including these unions has expected size $O_k(N)$. The incidence and depth conditions of 639 and 650 concern only the actual successful readings. $\square$

Failure of the trimming condition is not a cutting lower bound.
