# 823　继承链的首项可以是任意高度的终止带

2026-12-19 · [English proof](#english) · [闭层追溯](804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#cost) · [同墙分摊](805_one_fixed_lower_witness_pays_the_positive_exits_of_a_whole_chain.md#main) · [两种读法](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [项表](808_assembling_the_side_intervals_of_a_row_sweep.md#groups) · [继承链](809_the_cutting_for_every_row_sweep_in_a_column_tree.md#schedule) · [开接触](822_stopping_a_row_sweep_on_an_entire_removed_contact.md#main)

<a id="main"></a>

## 1　暂时把终止带当作一张图

在 822 中，为每条终止带交给行片一张 $V_E$，单行仍交出真高度。先只从这些图降到每列 $b_D$。高度不超过真屋面，等于或高于目标列图。

**定理 1。** 这部分可以分成开内部互不相交的常面数凸父体 $\mathcal P$。用 $\omega$ 计非真面实际闭接触权，有
$$
                    \boxed{\mathbb E\sum_{P\in\mathcal P}
                               (1+\omega(P))^3=O(N_F).}          \tag{1}
$$
$N_F$ 用 822 的定义。尤其无需把一条长切口上的每个蓝内点都登记成选线。

**证明。** 保留 808 的独立节点和单端继承链。只有一个继续项且占整段时仍压缩。只有一个终止项时它可以占多行。一个独立节点仍保留全部项。对一条下端继承链，按 809 由最外向基边书写
$$
               X_i=P_i\cdots P_k X_{k+1},\qquad [s,d_i).
$$
每个节点去掉继承下端的孩子，在最外节点去掉其贴下端的那个终止项。令该项为 $[s,d_0)$。现在允许 $s+1\le d_0\le d_1$，该项交出
$$
                         V_0=V_{X_1}(s,d_0).
$$
终止带用 822 式 (2)，真实单行用 630 的旧极大行。后一种情况每个旧红外露单位只用一次，一条旧极大行只有两个真实端。单行的原边费不超过其闭屋面权。

在各节点的剩余列表中继续用 808 引理 1。内部端点是紧邻对岸的实际端线，因打开的接触只在整段两端换项。继承下端去掉以后，若还有项，剩余的下端正是内部端点。上端 $d_i$ 仍出自 $P_i$ 内最靠近基边的 $u_i$。因此 808 第 2 节的三种读取及分档估计都成立。只有一个终止项的独立节点也可直接用上述终止图界。每批列表的总项数有期望 $O(N_F)$，各档记录价仍有原先的 $O(N)$ 指数和界。按 808 第 3 节处理独立节点及其交接。

<a id="chain"></a>

## 2　首项上端从哪里读

对 809 第 2 节的 $q_0$，区分两种情况。

* $d_0<d_1$ 时，用最外端两项分界处的对岸端线。它在 $P_1$ 外紧邻。
* $d_0=d_1$ 时，用 $u_1$ 在 $d_1$ 的真实端线，即 $q_1$。该记录在 $P_1$ 中。它的排覆盖该列全高。

对所有含首项的节点 $I=[1,r]$，这两种见证都可给 $B_I=V_{D_I}(e_I,d_0)$ 定价。在第二种情形，$e_I$ 是 $D_I$ 中最大下端，故不低于 $u_1$ 的下端。由 $q_0$ 沿 $d_0$ 读到 $u_r$ 所用的列数至多 $|D_I|$。若 $d_r>d_0$，$u_r$ 含朝 $d_r$ 的第一行。当 $d_0=d_1$ 而 $r>1$ 时，$d_0$ 从 $u_1$ 向基边仍直通，因为共用紧贴 $d_0$ 下方的一行。于是 806 的宽度读取仍成立。

给 $A_I$ 用 805 时，$l=1$ 的辅助图直接取 $V_0$，它在 $d_0$ 有上段的见证。其余 $l$ 不变。各个 $q_0$ 只给一条链使用，按同档包含第一块的节点计。因此 809 第 3 节的整笔估计仍成立，且不含 $d_0-s$ 的重复费。

<a id="split"></a>

## 3　首项现在也可能需要取体

起步时在 $V_0$ 上作一次真正的红拆，给 $D_{[1,k]}$ 和 $X_{k+1}$ 各一份。第一份随后放开下端到 $e_{[1,k]}$，目标是 $B_{[1,k]}$。第二份暂存，最后接到 $A_{[1,k]}$ 上，目标是
$$
                        V_{X_{k+1}}(s,d_k).
$$
这是母列表的一个保留项，因继承链已经极大。故拆分取出的闭层及两份临时图用 $V_0$ 和这两个目标的原边费支付，见 804 第 3 节。接入和最后的蓝并各只用常数次。若 $d_0=d_1$，第一份新行为空，仍按 809 做叶的降面。其间的二叉递归不变，区间计数从 $d_0$ 开始，不依赖它与 $s$ 的距离。上端继承作行序翻转。

各步仍按 811 第 3 节计闭接触。临时图、首项及列表价均只用有界次，降到每列的部分仍用 804，得 (1)。$\square$

该定理的父体不包括从 $U$ 降到各 $V_0$ 或其他终止图的费用。后者会在 824 中先计交对。

<a id="english"></a>

## English proof

In 822 give every terminal band its graph $V_E$, and every genuinely exposed single row its true height. Consider the descent from these graphs to each column graph $b_D$ within the row pieces. There are bounded-facet convex parents $\mathcal P$ with disjoint interiors and
$$
                     \mathbb E\sum_{P\in\mathcal P}
                                (1+\omega(P))^3=O(N_F)
$$
for actual closed nontrue contacts.

Use the independent nodes and one-end inheritance chains of 808. A sole continuing child occupying the entire interval is still compressed. A sole terminal item can have many rows. Keep all items of an independent node. Write a lower inheritance chain from outside toward the base as in 809, with $X_i=P_i\cdots P_k X_{k+1}$ and intervals $[s,d_i)$. Remove the child inheriting the lower endpoint, or at the outermost node the first terminal item $[s,d_0)$. Now $s+1\le d_0\le d_1$ and this item returns $V_0=V_{X_1}(s,d_0)$. Use (2) of 822 for a terminal band. A truly exposed unit is used once, with only two true ends per original maximal row, so 630 suffices for these single rows and their edge charges.

The other lists satisfy Lemma 1 of 808. Interior boundaries are adjacent selected ends since an opened contact changes items only at an end. Once an inherited item is removed, any remaining lower endpoint is interior. The upper end still belongs to the innermost column $u_i$ of $P_i$. Thus all three readings and the bin argument of Section 2 of 808 apply. An independent node consisting of one terminal item can use its terminal bound directly. The expected item count is $O(N_F)$ and the per-bin record prices retain their $O(N)$ exponential sums. Handle independent nodes as in Section 3 of 808.

For $q_0$ of 809, when $d_0<d_1$ use the opposite terminal at the outer item boundary. When $d_0=d_1$ take $q_1$ on $u_1$ itself. In either case this witnesses $B_I=V_{D_I}(e_I,d_0)$ for every $I=[1,r]$. In the latter case $e_I$ is at least the lower end of $u_1$. The walk along $d_0$ to $u_r$ uses at most $|D_I|$ columns. For $d_r>d_0$ this stop contains the first row toward $d_r$. Even if $d_0=d_1$ and $r>1$, continuation toward the base holds via the row just below $d_0$. Thus the width reading of 806 applies. For $A_I$ use $V_0$ as the first auxiliary graph of 805 when $l=1$. The other cases are unchanged. The initial records have bounded use per bin by membership of the first block. This proves the bounds of Section 3 of 809 without a repeated charge for $d_0-s$.

The initial red split of $V_0$ can now take volume. On $D_{[1,k]}$ change the lower end to $e_{[1,k]}$ to obtain $B_{[1,k]}$. Save the part on $X_{k+1}$ and finally join it with $A_{[1,k]}$ to obtain $V_{X_{k+1}}(s,d_k)$. This last graph is a retained parent item by maximality of the chain. The two temporary graphs and closed split layer thus cost $V_0$ and the two target edge charges by Section 3 of 804. When $d_0=d_1$ skip the empty increment but still process the leaf. The binary recursion of 809 starts from $d_0$ independently of its distance from $s$. Reverse rows for upper inheritance.

Count closed contacts as in Section 3 of 811. All temporary, initial and list costs have bounded use and 804 still handles the descent to the individual columns. This proves the assertion. The layers above the terminal graphs remain separate. $\square$
