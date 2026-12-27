# 1761　最短量级的传播轮数下仍能先用一批短方程

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [起步图与层次](1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#main) · [快速部分生成](1708_partial_activation_of_overlapping_minimum_subgraphs.md#main) · [带下限的平衡](1760_a_floor_in_the_local_matrix_weights_and_a_short_precision_bound.md#main) · [代数应用](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#main) · [有限核验](../experiments/handbook_20261223/floored_edge_weights.py) · [English proof](#english)

<a id="main"></a>

设简单双向割线图 $H$ 有 $n$ 个顶点、$nd$ 条边，$d\ge2,\ n\le d^4$。任一比例为 $x$ 的顶点集内部至多有 $x^{11/10}$ 比例的边。置
$$
                 M=1+n/d^3,\qquad Y=1+\log\log(4n).
$$
每轮同时生成所有已有两位已知邻居的顶点。

**定理。** 可取子图 $P$ 和 $P$ 内的 $S$ 个种子，先在 $P$ 内用 $h_0$ 轮生成 $P$，再生成全图，共用 $h$ 轮，满足
$$
                S(1+h_0)\le CM,\qquad h\le CY.                       \tag{1}
$$
若 $P\ne H$，给 $P$ 上任一 [1760](1760_a_floor_in_the_local_matrix_weights_and_a_short_precision_bound.md#main) 的端点二元系统 $D$，$B\ge2n$，则
$$
  \min\{ S,\ \#\{\text{右奇异值}\le B^{-CY}\}\}
                      \le C(M^{19/20}+M/Y^2).                       \tag{2}
$$
$C$ 为绝对常数。这里 $P$ 可以只含一部分内部边，系统须使用其全部边。和 [1709](1709_sharp_simultaneous_seed_and_round_bounds_for_two_sided_secant_graphs.md#main) 单独的轮数与种子数相比，(1) 同时限制了第一批方程的长度。(2) 是在同一个精度范围内的估计。

## 1　只对小尺度作割分解

可设 $d$ 足够大，否则全取。用 [1706 第 1 节](1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#main) 的尺度 $t_{j+1}=t_j^{11/10}$，最后为根 $d$，并沿用该节的切分与可用块规则。尺度 $t$ 的顶点数至多 $C(j+1)Mt^3$，参数为
$$
  a=t^{99/100},\quad b=t^{19/20},\quad\beta=t^{-1/4},
                 \quad\lambda=(\log t)^{-3}.
$$
称 $t\le Y^{40}$ 为小尺度，根比它大。非根剥至最小度至少 $a$，在此时的 $v$ 个顶点内反复取出大小至多 $\beta v$、最小度至少 $b$ 的不交子图。相接边达到 $v t^{3/4}$ 时用原图作终块，所取子图总大小至多 $3v t^{-24/100}$。否则删这些子图、剥低度，只在**小尺度**按原规则断开稀疏割。大尺度省去断开，仍保留小集估计
$$
              |U|\le\beta w\quad\Longrightarrow\quad e(U)\le b|U| \tag{3}
$$
于每个非根普通块，$w$ 为它的现有大小。剥离、删除及割边损失仍由 1706 各项上界控制，故终块和普通底块保留至少一半边。从根向下可照该文选择可用块，普通父块的可用子块保留至少 $\rho_j=1/(20(j+1)^2)$ 比例的边。

## 2　每个大尺度只带回足够的已知体积

各子块的目标均为已知体积至少为其大小乘 $t^{7/10}$，体积按本块度数和计算。普通父块的启动体积取为
$$
              k=8w/\lambda\quad(t\le Y^{40}),\qquad
              k=8w\quad(t>Y^{40}).
$$

小尺度用 1706 第 2 节的割估计，在 $O((\log t)^4)$ 轮后未知数至多 $w t^{-4}$。非根大尺度从体积 $V\ge8w$ 出发，一轮后已知点内部有至少 $(V-w)/2$ 条边。若已知数超过 $\beta w$，体积已超过 $w t^{74/100}>w t^{7/10}$。否则按 (3) 新体积至少 $a(V-w)/(2b)\ge c t^{1/25} V$，常数轮足够。

根起动后，若本轮前已知体积 $V\ge8n$，下一轮已知比例至少 $((V-n)/(2nd))^{10/11}$。根最小度至少 $d$，故 $O(Y)$ 轮内达到常数比例。按 1706 的根割估计，当未知比例也有固定正下界时，每轮增加固定比例的总体积，直到未知比例 $x$ 充分小。下一轮未知比例至多 $2dx^{11/10}/(d-1)$，因为每个仍未知者原有至少 $d-1$ 个未知邻居。再用 $O(Y)$ 轮全部生成。

## 3　返回目标降低后仍有费用余量

沿一条可用链向下。父块尺度 $t$，直接子块尺度 $u$，$u\le t\le u^{11/10}$。若有可用子块大小至少 $k/u^{7/10}$，只进入这一块。否则按 1706 式 (7) 的办法，在可用子块内取顶点不交、最小度至少 $u^{99/100}/4$ 的子图，直到在父块内体积达到 $k$。并的体积未达 $k$ 时只损失至多 $k<\rho_j e(\text{父块})/4$ 条边，还能找到至少留下一半边的可用子块。总大小至多 $2k/u^{7/10}$。此时停止下行。若进入终块，则用其已记录的不交子图。

两种不交子图均用 [1708 引理 2](1708_partial_activation_of_overlapping_minimum_subgraphs.md#main) 从零轮并行生成，种子上界分别为
$$
 \begin{array}{ll}
 C M(j+1)(1+\log t)^3 u^{33/10-7/10-(99/100)(299/100)}
                  &\text{在父块停止},\\
 C M(j+1)u^{3-24/100-(19/20)(299/100)}
                  &\text{在尺度为 $u$ 的终块停止}.
 \end{array}
$$
前一指数为 $-3601/10000$，后一为 $-161/2000$。设首次由此启动的普通父块（含根）尺度为 $t$。因为 $t\le u^{11/10}$，费用均至多 $CMt^{-1/20}$，包括吸收层号和对数。若直达普通底块，则全取为种子，底块为第一块，仍有同一估计。

若第一块是大尺度，取 $P=H$，此时 $S\le CM/Y^2$。若第一块是小尺度，就取该块为 $P$，将第一块按上述办法更新后所剩的至多 $w t^{-4}$ 个未知点预补为种子，费用至多 $CM(j+1)t^{-1}$。于是
$$
               S\le CM t^{-1/20},\qquad h_0\le C(1+\log t)^4
                         \quad(P\ne H).                              \tag{4}
$$
生成不交子图只有一次，轮数为 $O(Y)$，在小尺度第一块内只用 $O(1+\log\log(4t))$ 轮。各小尺度所用轮数之和为 $O((1+\log Y)^4)=O(Y)$。非根大尺度每级常数轮，共 $O(Y)$ 级。加上根得 (1)。

## 4　数值方向

若 $P\ne H$，对 (3) 用 1760。$B^{-CY}$ 足够小。第二项由 $w\le C(j+1)Mt^3$ 得 $O(M/Y^2)$。若 $t\le M$，第一项至多
$$
                C((j+1)Mt^3)^{1/8}t^{1/4}\le C M^{19/20}.
$$
若 $t>M$，直接用 (4)。这就给出 (2)。$\square$

<a id="english"></a>

## A short initial subsystem at the optimal activation depth

Let $H$ be a simple two-sided secant graph with $n\le d^4$ vertices and $nd$ edges, $d\ge2$, in which sets of vertex fraction $x$ span at most edge fraction $x^{11/10}$. Write $M=1+n/d^3$ and $Y=1+\log\log(4n)$.

**Theorem.** Under simultaneous activation by two known neighbors, a subgraph $P$ with $S$ seeds inside it can be generated internally in $h_0$ rounds and then all of $H$ in $h$ rounds in total, satisfying (1). When $P\ne H$, every two-variable endpoint system on its edges as in 1760 with $B\ge2n$ satisfies (2). Thus at the same precision one only needs a small number of equations from beyond the first block.

**Proof.** We may take $d$ large. Use the scales $t_{j+1}=t_j^{11/10}$ followed by the root $d$ and the simultaneous cuts of 1706 §1. A scale $t$ block has size at most $C(j+1)Mt^3$. With $a=t^{99/100}$, $b=t^{19/20}$, $\beta=t^{-1/4}$ and $\lambda=(\log t)^{-3}$, peel nonroots to minimum degree $a$. In the resulting $v$ vertices extract disjoint subgraphs of size at most $\beta v$ and minimum degree $b$. If their union meets $v t^{3/4}$ edges, retain the original block as terminal and record the subgraphs, of total size at most $3v t^{-24/100}$. Otherwise delete the extracted subgraphs and peel, splitting sparse cuts as in 1706 only at small scales $t\le Y^{40}$. Nonroot ordinary blocks of current size $w$ retain (3). The same bounds on losses apply and terminal and ordinary bottom blocks retain at least half the edges. Use the same usable chain with children retaining fraction $\rho_j=1/(20(j+1)^2)$ at each usable ordinary parent.

The return target is known volume at least $w t^{7/10}$ in the block. Start an ordinary block at $k=8w/\lambda$ for small scales and $k=8w$ otherwise. At small scales 1706 §2 leaves at most $wt^{-4}$ unknowns in $O((\log t)^4)$ rounds. At larger nonroots a known volume $V\ge8w$ gives at least $(V-w)/2$ internal edges after one step. Either the known size exceeds $\beta w$ and the volume exceeds $w t^{74/100}$, or (3) raises the volume to at least $a(V-w)/(2b)\ge c t^{1/25}V$. This costs a constant number of rounds per scale.

At the root $V\ge8n$ gives known fraction at least $((V-n)/(2nd))^{10/11}$ after one step. The minimum degree is at least $d$, so a constant fraction is reached in $O(Y)$ rounds. While both sides of the cut have fraction bounded below, the root cut bound of 1706 gives a constant fraction of the total volume in each step. For sufficiently small unknown fraction $x$, the next unknown fraction is at most $2dx^{11/10}/(d-1)$, as each remaining unknown had at least $d-1$ unknown neighbors. This finishes in $O(Y)$ rounds.

At a parent of scale $t$ with child scale $u\le t\le u^{11/10}$ descend into a single usable child of size at least $k/u^{7/10}$ if one exists. Otherwise stop and take vertex-disjoint subgraphs of the usable children with minimum degree at least $u^{99/100}/4$ until parent volume $k$ is reached. Before that point the loss of at most $k<\rho_j e(\text{parent})/4$ edges leaves a usable child with half its edges, as in 1706 (7). The total size is at most $2k/u^{7/10}$. At a terminal child use its recorded disjoint subgraphs instead.

Activate all these disjoint subgraphs in parallel by 1708 Lemma 2. The exponents of $u$ in the seed costs, after removing $CM(j+1)(1+\log t)^3$, are at most $33/10-7/10-(99/100)(299/100)=-3601/10000$ and $3-24/100-(19/20)(299/100)=-161/2000$, respectively. Thus for the first ordinary parent activated, of scale $t$, the cost is at most $CMt^{-1/20}$. If an ordinary bottom block is reached, seed it entirely and take it as first block, with the same bound.

If the first block has large scale, take $P=H$ and $S\le CM/Y^2$. Otherwise use the first block as $P$ and add the at most $wt^{-4}$ final unknowns in it to the initial seeds. This costs at most $CM(j+1)t^{-1}$ and gives (4). The parallel step costs $O(Y)$ rounds and only $O(1+\log\log(4t))$ in a small first block. Small scale rounds sum to $O((1+\log Y)^4)=O(Y)$, larger nonroots take a constant each over $O(Y)$ scales, and the root costs $O(Y)$. This proves (1).

For $P\ne H$, apply 1760 to (3). Its second term is $O(M/Y^2)$ by the block size bound. For $t\le M$ the first term is at most $C((j+1)Mt^3)^{1/8}t^{1/4}\le CM^{19/20}$. For $t>M$ use (4) directly, proving (2). $\square$
