# 818　从列片各批新行的四角图降到原列图

2026-12-19 · [English proof](#english) · [红拆与并改](795_merge_the_new_rows_before_extending_the_old_prefix_on_a_path.md#cost) · [改端](804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#cost) · [上部](814_sparse_interpolation_with_a_linear_cost_for_the_coarse_graph.md#main) · [选定列](815_turning_paths_in_the_cartesian_tree_of_a_column_piece.md#main) · [分臂](816_merging_consecutive_new_rows_on_the_two_sides_of_a_pivot.md#main) · [接入与交出](817_two_boundary_graphs_on_a_single_arm_of_a_column_piece.md#graph)

<a id="main"></a>

## 1　链的入口和第一组

**定理 1。** 对 811 的所有列片，从 814 交出的各 $V_E$ 到相应原列 $b_D$ 的正厚部分可以分成常面数凸父体，开部两两不交。以 $\omega$ 计闭接触的非真面权，有
$$
                  \mathbb E\sum_P(1+\omega(P))^3=O(N).           \tag{1}
$$

**证明。** 用 815 的链。所有图的实际取体在 $f$ 以上。链根接收
$$
                       V_{X_1}(e,d_0),\qquad s\le e\le f.
$$
从母链交来时在 $[f,d_0]$ 上有效，$e$ 由母链的整个列块决定，费用在下文归还。初始链的 $d_0=f$，无须已有图。将下端改到 $s$，得到 $T=V_{X_1}(s,d_0)$。初始链把它当作零实际高度的比较图。端点 $s,d_0$ 分别由 $C$ 及进入端的见证给出，按 815 式 (2) 从 $C$ 读，$d_k-d_0\le H_{\mathcal C}$，再用 710。

把 $T$ 沿 $C$ 两侧红拆为中央列和至多两臂。在中央列接上 816 的中央组 $[d_0,d_k]$，蓝并为 $V_C(s,d_k)=b_C$。在每臂 $Y_1$ 上，接上该臂的第一个 $F'_1$，蓝并为
$$
                           T_1=V_{Y_1}(s,z_1).
$$
上端见证是 $u_{\rho_1}$，下端见证在紧邻的 $C$。红拆出 $P_1$ 和余臂 $Y_2$，相应将下端改到 $e_1$ 及 $e_{[2,b]}$，分别得到 817 的 $L_1$ 和 $B_{[2,b]}$。无余臂时只改前者。

费用如下。拆 $T$ 时，中央列及两臂各自的原边费均可由 $C$ 用 815 式 (2) 读，另一端到 $d_k$ 的秩不超过 $H_{\mathcal C}$。$T_1$ 也一样，见证如上。这里只为每条链用常数次，故由 815 式 (1) 取小指数后可求和。拆 $T_1$ 后用 $L_1$ 和 $B_{[2,b]}$ 的原边费。第一组以前的进入记录无须在本臂出现。

<a id="tree"></a>

## 2　臂内只用连续区间树

对 817 的树，一个节点 $I=[l,r]$ 接收 $B_I$ 和第 $l,\ldots,r$ 组的 $F'_j$，交出各组的 $L_j$，另有 $A_I$ 在余臂 $Y_{r+1}$ 上。

* 叶 $j$ 将 $F'_j$ 红拆给 $P_j$ 和 $Y_{j+1}$。前者接上 $B_{\{j\}}$ 蓝并为 $L_j$，后者即 $A_{\{j\}}$。空高时 $B_{\{j\}}=L_j$，不交余臂图。
* 两孩子 $J=[l,m]$、$K=[m+1,r]$ 时，把 $B_I$ 拆给 $D_J,D_K$。左边下端改到 $e_J$，递归交出 $A_J$。把 $A_J$ 拆给 $D_K$ 及 $Y_{r+1}$，后一份留存。在 $D_K$ 上将前一份与拆 $B_I$ 后的旧图蓝并，同时改下端到 $e_K$，得到 $B_K$。右递归交出 $A_K$ 后，在 $Y_{r+1}$ 上与留存图蓝并为 $A_I$。

缺少一份新行时只作需要的改端，余臂为空就不留存。拆 $B_I$ 用两个孩子的 $B$ 原边费，拆 $A_J$ 用 $B_K,A_I$ 原边费，拆 $F'_j$ 用 $L_j,A_{\{j\}}$ 原边费。每次临时图和实际闭层都由拆前图权和所列费用支付，因为同宽的目标所用行区间包含临时区间，按 804 第 3 节。蓝并兼改下端只须从实际夹层走向共同上端，途中遇旧图、新图或目标原边，按 795 第 4 节。每份费用只用常数次。

<a id="children"></a>

## 3　将各组接回孩子而不再占用母链

$L_j$ 在 $P_j=O_j u_{\rho_j}$ 上时，拆给两边。停止列将下端改到 $a_{u_{\rho_j}}$，到达其原列图。非空 $O_j$ 收到 $V_{O_j}(e_j,z_j)$，以它为根另开一链。它的 $s'$ 满足 $s'\le e_j<f$，进入高度恰是 $z_j$。当 $P_j=O_j$ 时不拆，直接交给孩子。临时子图的闭接触权及拆分费用由 $L_j$ 及停止列完整原边费、孩子的 $T$ 原边费控制。若无孩子只用停止列。整列两端取 710 及 806 第 3 节，或直接用 804 中单列根的费用。孩子从 $e_j$ 改到 $s'$ 时，有刚才的临时图及孩子 $T$，不会向上追溯多层。

检查投影和高度。对 $P_j$ 上一列，进入此臂时有 $[f,d_0]$，以后需要第 $1,\ldots,j$ 组恰好补出 $[d_0,z_j]$。在节点 $I$ 内，$P_j$ 若属节点，前缀到 $z_{l-1}$，实际接收的新增高度到 $z_j$；若在余臂，所得正是 $[z_{l-1},z_r]$。两个孩子在右孩子宽度上以前一份交出图增长前缀，在余臂宽度上则接续两个交出区间。故这些区间无遗漏无重叠。离开该臂后，只有未沿用的孩子还有高于 $z_j$ 的部分，正由它自己的新行补足。中央列则已到 $d_k$。

红拆、蓝并和放开下端都只降不升，比较时缺口在 $f$ 以下以真图补上，实际取体时裁去。每次沿新图仿射片分开，旧图在所用部分只有常数张仿射片，得常数只常面数凸体。于是沿一般竖线各取体恰好首尾相接，按 629 取闭覆盖。由 811、815、816、817 及上述有界次使用得 (1)。$\square$

<a id="english"></a>

## English proof

Over all column pieces of 811 the positive-thickness regions from the graphs $V_E$ of 814 down to the original graphs $b_D$ admit bounded-facet convex parents with disjoint interiors and
$$
                     \mathbb E\sum_P(1+\omega(P))^3=O(N)
$$
for closed nontrue contacts.

### Entry and first group

Use the chains of 815, taking volume only above $f$. A chain receives $V_{X_1}(e,d_0)$ on $[f,d_0]$ with $s\le e\le f$, priced at the parent handoff below. Change the lower end to $s$, giving $T=V_{X_1}(s,d_0)$. For the initial chain $d_0=f$ this is just a comparison graph with zero active height. Both ends are witnessed at $C$ and the entry record. Read from $C$ by (2) of 815 with rank at most $H_{\mathcal C}$ and apply 710.

Split $T$ at both sides of $C$. On $C$ join the central group of 816 to obtain $V_C(s,d_k)=b_C$. On each arm join the first $F'_1$ to obtain $T_1=V_{Y_1}(s,z_1)$. Its witnesses are $u_{\rho_1}$ and the adjacent $C$. Split off $P_1$ from $Y_2$ and change the lower ends to $e_1$ and $e_{[2,b]}$, obtaining $L_1$ and $B_{[2,b]}$ of 817. Omit an empty remainder.

For the split of $T$ the center and both arms have edge charges readable from $C$ by (2) of 815 with rank at most $H_{\mathcal C}$. The same holds for $T_1$. These are boundedly many uses per chain, summable at a small exponent by (1) of 815. After splitting $T_1$ use the edge charges of $L_1$ and $B_{[2,b]}$. The initial entry witness need never appear on this arm.

### Interval recursion on the arm

A node $I=[l,r]$ of 817 takes $B_I$ and the graphs $F'_j$ of these groups and returns their $L_j$ together with $A_I$ on the remaining arm $Y_{r+1}$.

At a leaf split $F'_j$ between $P_j$ and $Y_{j+1}$. Join the former with $B_{\{j\}}$ into $L_j$. The latter is $A_{\{j\}}$. For zero increment $B_{\{j\}}=L_j$.

For children $J=[l,m]$, $K=[m+1,r]$, split $B_I$ into the two widths. Change the left lower end to $e_J$ and recurse to obtain $A_J$. Split this graph between $D_K$ and $Y_{r+1}$, saving the latter part. On $D_K$ join the former to the right part of the split of $B_I$, simultaneously changing the lower end to $e_K$. This is $B_K$. Recurse and join $A_K$ to the saved part on $Y_{r+1}$ to obtain $A_I$. Skip empty widths or heights, making any needed change of an end.

For splitting $B_I$ use the edge charges of the two child inputs. For splitting $A_J$ use those of $B_K,A_I$, and for splitting $F'_j$ those of $L_j,A_{\{j\}}$. Each temporary height interval is contained in the indicated target interval of the same width. By Section 3 of 804 the temporary graph and closed split layer are charged to the preceding graph and these edges. For a join with a lower-end change, move toward the common upper end until meeting an old graph, the new graph or a target edge, as in Section 4 of 795. Each cost is used boundedly often.

### Off-chain children and coverage

If $P_j=O_j u_{\rho_j}$ split $L_j$ accordingly. The stop changes its lower end to its true lower end and is finished. A nonempty $O_j$ receives $V_{O_j}(e_j,z_j)$ as the input to its own chain, whose pivot starts at $s'\le e_j<f$ and whose entry height is $z_j$. If $P_j=O_j$ simply hand it over. Pay the temporary child graph and split by $L_j$, the full edge charge of the stop when present, and that of the child's $T$ when present. Use 710 and Section 3 of 806 for a whole column, or the singleton root estimates of 804. The change from $e_j$ to $s'$ now uses the temporary graph and the child's $T$ without repeated ancestor charges.

On $P_j$ the initial prefix $[f,d_0]$ needs groups $1,\ldots,j$ to add exactly $[d_0,z_j]$. Inside $I$ a member starts with a prefix to $z_{l-1}$ and receives new rows through its own $z_j$. A later block receives exactly $[z_{l-1},z_r]$. The left output extends the prefix on the right child and joins the right output on the remaining arm. Only the off-chain child can need rows above $z_j$, which its own subtree supplies. The center has already reached $d_k$.

All steps only lower the graphs. Fill any comparison gap below $f$ by the true graph and clip it away when taking volume. Splitting along the affine pieces of the new graph gives boundedly many bounded-facet convex bodies, since the old graphs on the active portion have boundedly many pieces. Generic vertical intervals concatenate exactly, and closed coverage follows as in 629. Combine 811 and 815–817 with the bounded uses above. $\square$
