# 809　列接触为树时，全部行片达到三维目标阶

2026-12-19 · [English proof](#english) · [归并次序](795_merge_the_new_rows_before_extending_the_old_prefix_on_a_path.md#recursion) · [下部](804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#main) · [固定见证](805_one_fixed_lower_witness_pays_the_positive_exits_of_a_whole_chain.md#main) · [已知弦](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [行片](807_row_sweeps_from_red_contacts_in_a_column_tree.md#main) · [继承链](808_assembling_the_side_intervals_of_a_row_sweep.md#main) · [有限核验](810_finite_checks_for_extremal_splits_and_branching_row_sweeps.md#check)

<a id="main"></a>

## 1　取完行片内的全部高度

三维 $n$ 张三角形有 $m$ 个三重交，$1\le r\le n$，$p=r/n$，$N=r^2+mp^3$。用 782 的输出，对全部列接触为树的分支应用 807。上、下端分开处理。

**定理 1。** 在全部行片的投影范围内，从真实上沿 $U$ 到各自原列图 $b_D$ 的完整层可分成开内部两两不交的四面体，开内部避开 $L$ 且各遇至多 $1/p$ 张实际输入。总数的期望是
$$
                        \boxed{O(r^2+mp^3).}                     \tag{1}
$$
树的深度、分支数、长列的包含方向和行片两端的伸出长度均不受限。此处只取行片，807 的列片及单独根列另计。

<a id="schedule"></a>

## 2　同一端继承到底

按 808 处置独立节点及所有旁项。写一条下端继承链，用该篇的 $P_i,u_i,X_i,s,d_i,F_i$。行片基边为右墙 $W$，$u_i$ 是 $P_i$ 最右一列。令 $q_i$ 为 $u_i$ 在该侧的 $d_i$ 端线记录，$q_0$ 取最外终止行的对岸单格上端。令 $q_s$ 为 808 第 1 节的链顶下端见证。

按 $|P_i|$ 为权，在 $1,\ldots,k$ 上造 794 第 1 节的连续区间二叉树。对每只 $I=[l,r]$ 令
$$
 \begin{aligned}
  D_I&=P_l\cdots P_r,& e_I&=\max_{D\in D_I}a_D\le s,\\
  v&=d_{l-1},& w&=d_r,\\
  B_I&=V_{D_I}(e_I,v),& A_I&=V_{X_{r+1}}(v,w).
 \end{aligned}                                                     \tag{2}
$$
$[a_D,b_D^{\rm end})$ 为原列实际行区间，用 $b_D^{\rm end}$ 区分于列图。$A_I$ 在 $v=w$ 时省去。实际在 $s$ 以上取体。归纳输入是 $B_I$ 及 $F_l,\ldots,F_r$，输出是 $P_l,\ldots,P_r$ 的处置及 $A_I$。

* 先将最外终止行沿列界分给 $D_{[1,k]}$ 和 $X_{k+1}$。它是单行，真实高度不变。前者从 $s$ 改到 $e_{[1,k]}$，即得初始 $B$。后者留待最后。
* 叶 $i$ 把 $F_i$ 分给 $P_i$ 和 $X_{i+1}$，后者即 $A_{\{i\}}$。前者与 $B_{\{i\}}$ 蓝并成 $V_{P_i}(e_{\{i\}},d_i)$。它正是 $P_i$ 的最大公共四角图，因为 $u_i$ 的上端是 $d_i$。在 $[s,d_i]$ 上用 804 降到每列 $b_D$。
* 两个孩子为 $J=[l,m]$ 和 $K=[m+1,r]$ 时，先将 $B_I$ 红拆。左边改下端到 $e_J$ 后递归，交出 $A_J$。将它分给 $D_K$ 和 $X_{r+1}$，存下后一份。在 $D_K$ 上把前一份接到拆 $B_I$ 后留下的右图，同时改下端到 $e_K$，即得 $B_K$。右递归交出 $A_K$ 后与存下的一份蓝并，得到 $A_I$。
* 最后在 $X_{k+1}$ 上，把最初留下的单行接到 $A_{[1,k]}$ 下方。于是交出 $[s,d_k]$ 的图，它是母节点 808 列表中的一项。若母节点继承同一端，链本应更长，故它不会被略过。

所有步骤跳过空高。对 $j\in[l,r]$，$P_j$ 在本次递归中实际收到 $[s,d_{l-1}]$ 及按次序补上的各段，恰到 $d_j$。更靠基边的列只交出 $[d_{l-1},d_r]$。这证明递归契约和投影覆盖。操作只下降，红拆和改端向完整图追溯，蓝并兼改下端时用两旧图拼接而成的上界，向不动的上端追溯。即使越过 $s$ 仍在未裁的比较层内。详见 795 第 3、4 节。

<a id="out"></a>

## 3　不让同一端价按链长重复

按 $2^j\le |D_I|<2^{j+1}$ 分档。每一块在同档只用常数次，节点数期望 $O(2^{-j}N)$，因为按权取中位后至多两步重量减半，孤立中位块即为叶子。全部链权之和是参与的原列数。

$B_I$ 从紧邻左侧的 $q_{l-1}$ 用 800。其下端见证在 $D_I$ 内，上端用 $q_{l-1}$，即使该列本身没有延伸到 $e_I$，整排也覆盖所需墙侧。故
$$
          x(B_I)+\omega(B_I)
           \le C\big(1+j+Z_{q_{l-1}}+C_{q_{l-1}}+D_{i(I)}\big),
$$
这里 $i(I)$ 是给出 $e_I$ 的原列，$D_{i(I)}$ 指 802 的列价。每次出现的 $q_{l-1}$ 由包含 $l$ 的节点给出，故同档重数有界。

对非空 $A_I$，$w$ 在紧邻左侧的 $u_r$ 处有见证。从 $q_{l-1}$ 沿 $v$ 横穿 $D_I$，$u_r$ 必含朝 $w$ 的第一行，且有实端 $w$。故 806 的宽度读法可取 $H$ 为 $A_I$ 的左侧。为给纯标记定价，在 805 中用下列图。
$$
   A=A_I,\qquad B=V_{X_{l-1}}(s,v),\qquad C=V_{X_r}(s,w).
$$
当 $l=1$，$B$ 为最外终止行在 $X_1$ 上的图。三图共用基边 $W$，$q_{l-1}$ 在 $B$ 中或紧邻，$q_s$ 在 $C$ 中或紧邻。故
$$
 x(A_I)+\omega(A_I)\le C'\big(1+j+Z'_{q_{l-1}}
           +C_{q_{l-1}}+C_{q_r}+R_s(v,w)\big),                  \tag{3}
$$
其中 $Z'$ 为 806 的价格。这里不必检验辅助图 $B,C$ 的原边或全部接触。

在同链同档中，$(v,w)$ 的深度有界，因每个非空基本段 $[d_{a-1},d_a]$ 只用于包含 $a$ 的区间。按 805 式 (2)
$$
           \sum_{I\text{ 同链同档}}R_s(v,w)\le C''C_{q_s}.
$$
所以，取充分小的 $\eta>0$，用 $\sum_i(e^{\eta z_i}-1)\le e^{\eta\sum_i z_i}-1$ 对非负 $z_i$，以及 808 的链顶重数，可得
$$
             \mathbb E\sum_{I\text{ 同档}}(e^{\eta R_s(v,w)}-1)
                         =O(N).
$$
其余记录均同档有界重。像 803 第 3 节，对价格部分用较大指数，再与节点数作柯西估计，取小指数吸收 $j$。得到全部 $B_I,A_I$ 的图权及原边费有可求和的指数矩。

<a id="cost"></a>

## 4　总费用

808 已给 $F_i$、母节点收到的图以及终止行的费用。最外终止行若未在 808 的列表内，按 807 第 2 节及 630 的极大行估计，使用次数有界。804 给出各 $P_i$ 的最大共同图及下部。

每个临时红拆的闭层及临时图由旧图和**各边随后目标**的原边费支付。具体地，拆 $B_I$ 用两孩子的 $B$ 原边费，拆 $A_J$ 用 $B_K,A_I$ 原边费，拆 $F_i$ 用 $P_i$ 最大共同图和 $A_{\{i\}}$ 的原边费。因为子区间改变之前只短不长，临时层包含在相应目标层内。蓝并、改端依第 2 节只用旧图、新图和目标原边费。每份已列费用都只用常数次。故所有这些常面数步骤的立方费有期望 $O(N)$，按 635 第 4 节切割。上端继承链翻转行序。沿每条一般竖线逐次拼接，闭覆盖如 629，得 (1)。$\square$

这些步骤每次可先分成常数只常面数凸父体。进入这些开父体的实际标签权加一后的立方和，期望也是 $O(N)$。这一加强只用于行片，便于在相邻的列片上统计穿过红接缝的实际交对。

<a id="english"></a>

## English proof

### 1. Full layers on the row pieces

For $n$ triangles in three dimensions and $m$ triple intersections take $1\le r\le n$, $p=r/n$, $N=r^2+mp^3$. Apply 807 to all column contact tree components of the output of 782 in each roof orientation.

**Theorem 1.** Over all row pieces, the entire layers from the true roofs $U$ down to the respective original column graphs $b_D$ admit a cutting with pairwise disjoint open tetrahedra avoiding $L$, each meeting at most $1/p$ inputs in its interior. The expected size is $O(r^2+mp^3)$. This allows arbitrary tree depth, branching, containment directions and overhangs. Column pieces and the isolated root columns of 807 are treated separately.

### 2. A chain inheriting one end

Use 808 for independent nodes and side lists. Take a lower-inheriting chain with its notation $P_i,u_i,X_i,s,d_i,F_i$. The row-piece base is the right wall $W$. Write $q_i$ for the $d_i$ terminal on the right of $u_i$, the rightmost column of $P_i$. For $q_0$ use the upper end of the opposite singleton of the outermost terminating row. Use the witness $q_s$ at the chain top from Section 1 of 808.

Form the ordered binary tree of Section 1 of 794 on $1,\ldots,k$ with weights $|P_i|$. For $I=[l,r]$ put
$$
 \begin{aligned}
 D_I&=P_l\cdots P_r,& e_I&=\max_{D\in D_I}a_D\le s,\\
 v&=d_{l-1},& w&=d_r,\\
 B_I&=V_{D_I}(e_I,v),& A_I&=V_{X_{r+1}}(v,w).
 \end{aligned}
$$
Here $a_D$ is the original lower endpoint. Omit $A_I$ when $v=w$. Take bodies only above $s$ in row order. The inputs are $B_I$ and $F_l,\ldots,F_r$. The outputs are completion of $P_l,\ldots,P_r$ and graph $A_I$.

* Split the outermost terminating row between $D_{[1,k]}$ and $X_{k+1}$. The true height of this single row is unchanged. Move the lower endpoint on the former from $s$ to $e_{[1,k]}$ to obtain the initial $B$. Save the latter.
* A leaf $i$ splits $F_i$ between $P_i$ and $X_{i+1}$, the latter yielding $A_{\{i\}}$. Merge the former with $B_{\{i\}}$ to obtain $V_{P_i}(e_{\{i\}},d_i)$. This is the maximal common graph of $P_i$ because $u_i$ ends at $d_i$. Apply 804 over $[s,d_i]$ to reach each $b_D$.
* For children $J=[l,m]$ and $K=[m+1,r]$ split $B_I$. On the left move the lower endpoint to $e_J$ and recurse, returning $A_J$. Split this between $D_K$ and $X_{r+1}$ and save the latter. On $D_K$ append the first portion to the right part retained from $B_I$ and move the lower endpoint to $e_K$ to obtain $B_K$. Recursion on the right returns $A_K$, which joins the saved portion to give $A_I$.
* On $X_{k+1}$ append $A_{[1,k]}$ to the initially saved row. The resulting graph on $[s,d_k]$ is an item on the parent's list in 808. A parent inheriting this same end would have extended the chain, so the item is present.

Skip empty heights. For $l\le j\le r$ the recursive input on $P_j$ covers $[s,d_{l-1}]$ and the successive increments reach exactly $d_j$. Columns farther toward the base return only $[d_{l-1},d_r]$. This proves the recursion and coverage. All steps lower heights. Trace red splits and endpoint changes on the full graphs. For a blue join with a lower endpoint change use the joined old upper bound and trace toward its unchanged upper end. The route stays inside the full comparison even when crossing $s$. See Sections 3 and 4 of 795.

### 3. Avoiding a charge proportional to chain length

Bin by $2^j\le |D_I|<2^{j+1}$. Each block occurs boundedly often per bin and the expected bin size is $O(2^{-j}N)$ by weighted median splitting, which halves weight within two steps except for the isolated median leaf. Total chain weight counts participating original columns.

For $B_I$ apply 800 from the immediately adjacent $q_{l-1}$. Use an internal lower witness and the upper witness $q_{l-1}$. Its entire run covers the required side even if the column starts later than $e_I$. Thus
$$
 x(B_I)+\omega(B_I)\le C(1+j+Z_{q_{l-1}}+C_{q_{l-1}}+D_{i(I)}),
$$
where $i(I)$ is the column attaining $e_I$ and $D_{i(I)}$ its price in 802. Uses of $q_{l-1}$ correspond to nodes containing $l$, so their bin multiplicity is bounded.

For nonempty $A_I$, $u_r$ supplies $w$ immediately to the left. Walking from $q_{l-1}$ along $v$ across $D_I$ reaches $u_r$, which contains the first row toward $w$ and ends there. Apply the width test of 806 with $H$ the left side of $A_I$. For the pure count apply 805 with
$$
 A=A_I,\qquad B=V_{X_{l-1}}(s,v),\qquad C=V_{X_r}(s,w),
$$
using the outermost terminating row on $X_1$ for $B$ when $l=1$. All three use the base wall $W$. The record $q_{l-1}$ is in or adjacent to $B$, and $q_s$ in or adjacent to $C$. Hence
$$
 x(A_I)+\omega(A_I)\le C'(1+j+Z'_{q_{l-1}}+C_{q_{l-1}}+C_{q_r}+R_s(v,w))
$$
with $Z'$ from 806. The auxiliary graphs $B,C$ require no edge or full-contact test.

Within a chain and bin the intervals $(v,w)$ have bounded depth since a nonempty elementary interval $[d_{a-1},d_a]$ is used only by nodes containing $a$. Equation (2) of 805 gives $\sum R_s(v,w)\le C'' C_{q_s}$ in that chain and bin. For nonnegative $z_i$, use $\sum_i(e^{\eta z_i}-1)\le e^{\eta\sum_i z_i}-1$. Bounded multiplicity of the top records in 808 now gives
$$
 \mathbb E\sum_{I\text{ in bin }j}(e^{\eta R_s(v,w)}-1)=O(N)
$$
for small $\eta>0$. All other records have bounded multiplicity per bin. Apply Cauchy–Schwarz with the bin count and decrease the exponent to absorb $j$ as in Section 3 of 803. This proves summable exponential moments for graph and edge costs of all $B_I,A_I$.

### 4. Total cost

Note 808 pays for $F_i$, the graphs returned to the parent and terminating rows on its lists. Use Section 2 of 807 and the maximal row estimates of 630 for the omitted outermost terminating rows. Note 804 pays for the maximal common graphs and lower layers of the $P_i$.

For every temporary red split charge the old graph and the edge costs of the two subsequent targets. Splitting $B_I$ uses the two child $B$ lists, splitting $A_J$ uses $B_K,A_I$, and splitting $F_i$ uses the maximal common graph of $P_i$ and $A_{\{i\}}$. The shorter intervals before enlargement give temporary layers contained in the target layers. Blue merges and endpoint changes use old and new graph weights and the target edge cost by Section 2. Each listed cost occurs boundedly often. Thus the expected cubic cost for all these bounded-facet steps is $O(N)$. Apply Section 4 of 635. Reverse rows for upper inheritance and take closed coverage along generic vertical lines as in 629. $\square$

Before cutting, these steps give bounded-facet convex parent bodies for which the expected sum of cubes of one plus the weight of actual labels entering each interior is also $O(N)$. This will allow counting intersecting pairs across red seams from adjacent column pieces.
