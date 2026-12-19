# 855　用长段作列时的行片、终止带与继承链

2026-12-19 · [English proof](#english) · [区间树](807_row_sweeps_from_red_contacts_in_a_column_tree.md#main) · [列表](808_assembling_the_side_intervals_of_a_row_sweep.md#main) · [链](809_the_cutting_for_every_row_sweep_in_a_column_tree.md#out) · [开缝](822_stopping_a_row_sweep_on_an_entire_removed_contact.md#main) · [首项](823_transfers_when_the_first_terminal_strip_has_arbitrary_height.md#chain) · [记录](851_opening_a_blue_contact_between_two_original_stops.md#wall) · [两端](852_both_endpoint_records_on_either_outer_wall_of_a_stack.md#main) · [行权](853_the_middle_layer_after_splitting_stacks_at_shared_stops.md#remain) · [宽度](854_a_fourth_log_charge_for_reading_across_wide_groups_of_columns.md#main)

<a id="main"></a>

## 1　分片和行高

取 851 的长段作列。两段间用红接触多重图，任选一批整道接触 $F$，打开后为森林。原来在一只段内的红分隔不在图中。令
$$
      N_F=N+\mathbb E\sum_{c\in F}|c|,\qquad
      T_B=\mathbb E\sum_{b\in B}(1+\log |b|)^4 .
$$
$|c|$ 仍按行数计。以下两端一齐算。

按 822 各取单独根列、行片和列片，行片遇开缝仍留一整只终止带。每条长段至多有一段行片和上下各一段列片。每条森林行至多有三个行段。全部批次 $E$ 指列片新行、单独根和终止带。以下仍成立，
$$
  \mathbb E\sum_E\left(h_E+
      \exp(c_0(x_E+\omega(V_E)))\right)=O(N_F)                    \tag{1}
$$
其中 $c_0>0$ 为绝对常数。

**理由。** 822 的分片只需树、直通性、每列两个端及外露的单行单位。由 851，长段有这些性质。计数按段，原组内分隔不影响极大行在森林中的断开。分片用的每个端角在指定侧有实际原记录，包括基边对岸及紧邻新单行段。每份记录重数有界，因每个侧向只有一个相邻单位，且每段只在常数只片中出现。列片新行的停止段每次只取走一次，给自己及至多两个孩子供端点。终止带的端头中，贴基边的用进入记录，内部的用本段或对岸分界，见 822 引理 1。故行高总和按 822，$x_E$ 从相应原侧走 $h_E$ 步按 852 引理 1，图权按 710。求指数和时取小指数，以 $h_E$ 支付对数，得 (1)。

<a id="transfer"></a>

## 2　只在两处需要横向读回另一端

**定理 1。** 从终止图及真实终止行降到各长段的 $V_D$，在行片范围内取体，常面数闭凸父体 $P_0$ 可满足
$$
                   \mathbb E\sum_{P_0}(1+\omega(P_0))^3
                                     =O(N_F+T_B).                 \tag{2}
$$

**证明。** 操作次序用 808、809、823，按长段数计算组合树的权。记一串 $P$ 的原宽 $\ell(P)=\sum_{D\in P}d_D$。

**独立列表及链上去掉继承项后的列表。** 两端都在最外墙时用 852 引理 1，同档覆盖深度和 808 相同。两端都在首段的内侧或基边时同理。若一端在外墙，另一端在首段 $u$ 的基边侧，在外墙起步，横过 $P_A$。所求端角若来自首段原端，用 $u$ 靠基边的一条原列。若来自新切口，朝基边邻接的段必在公共行上有这个原端，见 851。即使是根也有基边两岸，若端原来自基边对岸，可取该岸的原列，或在新端时换成本岸。两岸都含实际列表的整段高度，故目标原列含所需第一行。852 的宽度读法取共享墙，至多走 $\ell(P_A)+1$ 列。这里进紧邻的一只原列即可。所有图均有两端见证，用 710。

按列表子树项数 $[2^j,2^{j+1})$ 分档。每列表每档只有常数次触及这样的外端，故宽度项只收 $O(1+\log^3(1+\ell(P_A)))$。为精确应用 854 式 (1)，若 $|P_A|>2^j$，则另按这一类单独计算。同一列表每档至多常数次，$j<\log_2 |P_A|$。其中按 $1+\log |P_A|$ 的三次方合计至多 $C |P_A|$，因为 $\log^4(2+n)=O(n)$。最大 $\log d_D$ 的部分若超过 $1+\log |P_A|$，仍至多收该段 $(1+\log d_D)^4$。不同 $P_A$ 不重用段。若 $|P_A|\le2^j$，直接用 854 式 (1)。同档端价、原边余项和同墙估计均有指数和，期望节点数 $O(2^{-j}N_F)$，按 854 第 1 节可求和。独立节点下部用 854 第 3 节。

**继承链。** 用 809 的 $D_I=P_l\cdots P_r$、$A_I,B_I$。分档仍按 $D_I$ 的段数。给 $B_I$ 用 800 沿一端走 $\ell(D_I)$ 列，见证在紧邻墙或首段内。给非空 $A_I$ 从 $q_{l-1}$ 沿 $v=d_{l-1}$ 走到 $u_r$ 基边侧的墙。求 $d_r$ 时取此墙两岸中在该处有原端的那一条原列。两岸均含 $[v,d_r]$，因为 $u_r$ 朝基边的邻段在 $X_{r+1}$ 中，或恰在基边另一岸，覆盖该行片所用的这部分高度。由 851 可取原端，故 806 的宽度读法用 $\ell(D_I)+1$ 即够。首项按 823 第 2 节，若 $d_0=d_1$ 则从 $u_1$ 的基边侧起步，紧贴 $d_0$ 下方的行给出向内的直通。这里要读目标列，不要求起步岸本身含整个目标高度。

给纯标记用 809 式 (3) 的三张图，仍过同一基边。分摊项 $R_s$ 在每链同档的总和仍受 $C_{q_s}$ 的常数倍控制，因为所选最外端角是同一原记录，开高度区间的同档覆盖不变。各 $D_I$ 逐档有界重，按 854 式 (1) 吸收 $\log(2+\ell(D_I))$ 的三次方。原端价与余项仍按 854 第 1 节。终止带首图用 (1)，真实外露首行用 853 引理 2，每条切 $F$ 前的极大行只有两个原外端。

余下各拆并及临时图按 809 第 4 节和 823 第 3 节由这些图及目标原边费支付，每份只用有界次。所有最大公共带归还用 854。得到 (2)。$\square$

(2) 包含与闭父体的接触，便于下一步控制实交线在相邻批次的重复进入。

<a id="english"></a>

## English proof

Use the long pieces of 851 as columns. Open a set $F$ of whole contacts between them leaving a forest. Internal group separators are absent from this graph. Let $N_F=N+\mathbb E\sum_{c\in F}|c|$ in row units and $T_B=\mathbb E\sum_{b\in B}(1+\log |b|)^4$ in original column units.

Use the roots, row pieces, column pieces and terminal bands of 822. Each long piece contributes to at most one row piece and at most one column piece at either end. A forest row still contributes at most three intervals. For batches $E$ consisting of the new rows of column pieces, single roots and terminal bands, (1) holds. Indeed 822 uses the tree, straight continuation, two ends per column and exposed single rows. All hold by 851. Each corner on a specified wall has an original record, including base neighbors and adjacent height-one pieces. Reuse is bounded by incidence and the number of pieces per column. A stopping column supplies its own batch and at most two children. Terminal bands use the entering witness or an internal division as in Lemma 1 of 822. Count heights by 822, read $x_E$ at rank $h_E$ by 852, and apply 710. A small exponent absorbs the log term into $h_E$.

**Theorem.** In row pieces descend from terminal graphs and true terminal rows to the piece graphs $V_D$. The expected sum of $(1+\omega(P_0))^3$ over closed convex parents of bounded complexity is $O(N_F+T_B)$.

Use 808, 809 and 823 in piece units. Write $\ell(P)=\sum_{D\in P}d_D$.

**Lists.** When both ends are on the outermost wall, or both on the inward wall of the first piece or the base, use Lemma 1 of 852 with the same overlap as 808. In the mixed case start on the outer wall and cross $P_A$ toward the base. At the first piece $u$, use its original end if present. At a new end, 851 gives the original end in the neighboring piece toward the base. At the root the base also has two banks. An end supplied by the opposite bank can be read there or, if new there, on the near bank. Both banks cover the list interval. Thus the target original column contains the required first row. Use the width read at this common wall with $\ell(P_A)+1$ original columns, then 710.

Group the list subtrees by item count $[2^j,2^{j+1})$. Each list needs the mixed read a bounded number of times per scale. If $|P_A|\le2^j$ apply (1) of 854. For $|P_A|>2^j$ there are only $O(1+\log |P_A|)$ such scales. The contribution from the cube of one plus the log of the piece count totals $O(|P_A|)$ since $\log^4(2+n)=O(n)$. If the largest log width exceeds $1+\log |P_A|$, charge its fourth power plus a constant to the attaining piece. The strings $P_A$ are disjoint. Other per-scale prices have summable exponential bounds and expected count $O(2^{-j}N_F)$, so use Section 1 of 854. Return independent nodes by Section 3 of 854.

**Chains.** Retain $D_I=P_l\cdots P_r$, $A_I,B_I$ from 809, grouping by piece count. Read $B_I$ by 800 over $\ell(D_I)$ columns. For nonempty $A_I$ start at $q_{l-1}$ on $v=d_{l-1}$ and reach the base-facing wall of $u_r$. To read $d_r$ take the bank with the original terminal. Both contain $[v,d_r]$ since the neighbor toward the base belongs to $X_{r+1}$ or is the opposite bank at the base. Use 851 and 806 within $\ell(D_I)+1$ columns. For the first item follow Section 2 of 823. When $d_0=d_1$ start at the inward side of $u_1$ and use the common row just below $d_0$ to continue. It is the target column that must contain the first row in the required direction.

The three comparison graphs for (3) of 809 still use the same base. The shares $R_s$ sum to a bounded multiple of $C_{q_s}$ per chain and scale since the same original record is used with bounded overlap of open height intervals. The strings $D_I$ have bounded multiplicity per scale. Apply (1) of 854 to the log widths and its first section to the other prices. Use (1) here for the initial terminal band and Lemma 2 of 853 for a truly exposed first row. A maximal row before cutting $F$ has only two original exposed ends.

All remaining transitions and temporary graphs use these prices and target edge charges a bounded number of times by Section 4 of 809 and Section 3 of 823. Use 854 for all maximal common bands. This proves the stated bound, including closed contacts. $\square$
