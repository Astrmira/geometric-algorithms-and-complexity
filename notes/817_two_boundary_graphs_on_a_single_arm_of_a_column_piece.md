# 817　按未沿用子树的首链长度加权，同时控制一臂的接入图和交出图

2026-12-19 · [English proof](#english) · [邻排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [列端](815_turning_paths_in_the_cartesian_tree_of_a_column_piece.md#read) · [共墙](815_turning_paths_in_the_cartesian_tree_of_a_column_piece.md#shared) · [归组](816_merging_consecutive_new_rows_on_the_two_sides_of_a_pivot.md#main)

<a id="main"></a>

## 1　每组去掉一个列块

固定 815 的链，及其一条非空臂。按从外到内，将 816 的组依次记为 $1,\ldots,b$。原指标中的第 $j$ 组为 $[\rho_{j-1}+1,\rho_j]$，$\rho_0=0$。记
$$
 z_j=d_{\rho_j},\quad z_0=d_0,\qquad
 Y_j=P_j\cdots P_b,\qquad F'_j=V_{Y_j}(z_{j-1},z_j).
$$
这里 $Y_j$ 改按组编号，$P_j$ 是本组末尾从臂上去掉的列块。$Y_{b+1}$ 为空。

* 若 $\rho_j<k$，写 $P_j=O_j u_{\rho_j}$。$O_j$ 是这次停止时未沿用的孩子，可以为空。停止列有真实上端 $z_j$。
* 若 $\rho_j=k$，则 $j=b$，写 $P_j=O_j$。这是 $C$ 的一个非空孩子，停止列 $C$ 在紧邻处，不属于 $P_j$。它给出高度 $z_j$。

在最后一次本臂停止已将本臂删空时，$\rho_b$ 可以小于 $k$。即使 $z_{j-1}=z_j$ 也保留 $P_j$。对非空 $O_j$ 用 $H'_j$ 表示以它为根的**第一条链**的 815 权，空时取零。赋予第 $j$ 组权
$$
                   \lambda_j=1+z_j-z_{j-1}+H'_j .               \tag{1}
$$
全体臂的总权有期望 $O(N)$。确实每链的组数及增量各至多收两遍，每条未沿用孩子的首链只作为孩子收一遍。没有重复计入整棵子树。

<a id="graph"></a>

## 2　只对第二组以后造树

第一组的入口可能在另一臂，先将它留出。对 $2,\ldots,b$ 按 (1) 作 815 的中位二叉树。任一节点 $I=[l,r]$ 写
$$
 \begin{aligned}
 D_I&=P_l\cdots P_r,\qquad e_I=\max_{D\in D_I}a_D\le s,\\
 v&=z_{l-1},\qquad w=z_r,\\
 B_I&=V_{D_I}(e_I,v),\qquad A_I=V_{Y_{r+1}}(v,w).
 \end{aligned}                                                    \tag{2}
$$
$A_I$ 空高或空宽时略去。此外对**所有**单组，含第一组，记
$$
               e_j=\max_{D\in P_j}a_D,\qquad L_j=V_{P_j}(e_j,z_j).
                                                                    \tag{3}
$$
各列在上端到达时才被去掉，因而所有图的区间合法。$e_I$ 以下不取体，$[e_I,f]$ 也只用于比较。

**定理 1。** 对全部 (2)、(3) 中非空图 $V$，
$$
                    \mathbb E\sum_V e^{c(x(V)+\omega(V))}=O(N).    \tag{4}
$$

**证明。** 先看 $A_I$。非空时 $u_{\rho_r}$ 是臂内停止列，$Y_{r+1}$ 正好在它与 $C$ 之间。因此用 815 式 (3) 的第二种图，原指标区间为 $[\rho_{l-1}+1,\rho_r]$，前一位置的端价在 $u_{\rho_{l-1}}$ 处。各组不重叠，故同档原指标重数有界，且 $w-v\le\sum_{j=l}^r\lambda_j$。由该篇第 4 节可求和。

对 $B_I$，$v$ 由紧邻 $D_I$ 外侧的 $u_{\rho_{l-1}}$ 给出。它所在的整排覆盖 $[e_I,v]$，即使该停止列本身下端较高，见 641 第 3 节。要给另一端及原边定价，选一组 $j\in I$ 使 $e_j=e_I$。取一列 $D$ 给出 $e_j$。

* 若可用组末本臂停止列，取它。其上端为 $z_j$。
* 否则在 $O_j$ 中达到最大下端者取该孩子首链的选定列。其上端是该首链的末停止高度，介于 $z_j$ 和 $z_j+H'_j$ 之间。

于是 $D$ 的一端就是 $e_I$，另一端距 $v$ 至多
$$
                  z_j-v+H'_j\le \sum_{a=l}^r\lambda_a.          \tag{5}
$$
由 815 式 (2) 和 710，$B_I$ 的费用只用两端记录价、$D$ 的读取余项以及节点权的对数。对 (3) 同样从这条 $D$ 读到 $z_j$，距离至多 $H'_j$。其上端在本臂停止列处或最后的相邻 $C$ 处有见证。

同档中每条这样的 $D$ 按所属组只用有界次。在所有链间，它仅能以本链的一次停止列及其为孩子时的一次选定列参与。每份前一位置的端线按下一组的同档重数计，最后一列 $C$ 可在两臂各作一次相邻停止列。所有这些都是有界重记录。对 (2) 用 815 第 3 节。对 (3) 可把第一组也视为单独的叶，以 (1) 的总和吸收对数，得 (4)。$\square$

直接按组高分档时，(5) 中的 $H'_j$ 不受控制。把与 $e_j$ 对应的子树首链计一次，即可避免沿高度很长的孩子反复读回整组。

<a id="english"></a>

## English proof

Fix a nonempty arm on a chain of 815. Number its groups of 816 from outside inward by $1,\ldots,b$. Write the original index blocks as $[\rho_{j-1}+1,\rho_j]$, $\rho_0=0$, and set
$$
 z_j=d_{\rho_j},\quad z_0=d_0,\qquad
 Y_j=P_j\cdots P_b,\qquad F'_j=V_{Y_j}(z_{j-1},z_j).
$$
Here $Y_j$ is indexed by groups, $Y_{b+1}$ is empty and $P_j$ is the prefix removed at the end of the group. If $\rho_j<k$, then $P_j=O_j u_{\rho_j}$, where $O_j$ is a possibly empty off-chain child. If $\rho_j=k$, then $j=b$ and $P_j=O_j$ is a child of $C$, with $C$ adjacent and witnessing $z_j$. The arm can also end before $k$. Keep the blocks even at zero increments.

Write $H'_j$ for the weight of the first chain rooted at $O_j$, zero if absent. Assign weight
$$
                       \lambda_j=1+z_j-z_{j-1}+H'_j.
$$
Over all arms the total has expectation $O(N)$. Group counts and increments cost at most twice the chain weights, and each child contributes its first chain only once.

Leave out the first group, whose entry could be on the other arm. Build the weighted median tree of 815 on groups $2,\ldots,b$. At each node $I=[l,r]$ set
$$
 \begin{aligned}
 D_I&=P_l\cdots P_r,\qquad e_I=\max_{D\in D_I}a_D\le s,\\
 v&=z_{l-1},\qquad w=z_r,\\
 B_I&=V_{D_I}(e_I,v),\qquad A_I=V_{Y_{r+1}}(v,w).
 \end{aligned}
$$
Omit empty outgoing graphs. For every group, including the first, set $e_j=\max_{D\in P_j}a_D$ and $L_j=V_{P_j}(e_j,z_j)$. All these graphs are defined because columns reach the relevant upper ends before removal. Use the part below $f$ only for comparisons.

We claim $\mathbb E\sum_V e^{c(x(V)+\omega(V))}=O(N)$ for all these nonempty graphs. For a nonempty $A_I$, the remaining arm lies strictly between its last stop $u_{\rho_r}$ and $C$. Use the second case of (3) of 815 on original indices $[\rho_{l-1}+1,\rho_r]$. These intervals have bounded multiplicity per bin and the height difference is bounded by the node weight, as required there.

For $B_I$ the preceding stop $u_{\rho_{l-1}}$ is immediately adjacent. Its run covers $[e_I,v]$ by Section 3 of 641 even if the stop itself begins higher. Choose a group $j\in I$ attaining $e_I=e_j$. If the stop in $P_j$ attains this end, use that column $D$. Otherwise use the pivot $D$ of the first chain rooted at $O_j$. Its upper end is the final stop of this chain. In either case $D$ has lower end $e_I$ and its upper end lies within
$$
                        z_j-v+H'_j\le\sum_{a=l}^r\lambda_a
$$
of $v$. Apply (2) of 815 and 710, paying the endpoint records, the reading excess of $D$ and a logarithm of the node weight. For $L_j$ use the same column with distance at most $H'_j$ from $z_j$, witnessed by the stop or the adjacent final $C$.

A chosen column is used boundedly often per bin on its group. Between chains it can be a stop on its own chain and a pivot as a child. The preceding record is charged by multiplicity on the following group. The last $C$ can be an adjacent stop once per arm. Apply the summation rule of 815, treating the first group as an extra singleton for $L_j$. This proves the claim. $\square$
