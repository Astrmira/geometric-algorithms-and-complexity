# 863　只在缺见证的外侧补一只原列组

2026-12-19 · [English proof](#english) · [原价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [三张图](805_one_fixed_lower_witness_pays_the_positive_exits_of_a_whole_chain.md#main) · [传回](832_the_pure_mark_charge_from_an_enlarged_rectangle.md#main) · [单侧条件](860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#main) · [读法](862_retention_with_variable_horizontal_and_vertical_search_lengths.md#main)

<a id="main"></a>

## 1　补宽度时回到横切以前

取由 860 的完整段宽组成的矩形 $K$，可只取各段的一个公共行区间。给一道蓝端指定该高度的段端角，在矩形内或紧邻的外侧，紧邻端角可来自单行段。在共墙作证时，朝矩形内的第一行属于所用墙上的同一原排；若需跨到对岸，仍取对应的普通真折线入射。记 $o(q)$ 为实际段端角 $q$ 的原记录来源。在本墙能取原记录时直接取它；否则来源在该端角所属组的另一面墙上。

**引理 1。** 给矩形两端各一份这样的见证时，可在原曲面上仅向左右各补至多一个原组的宽度，形成完整矩形 $K^+$，两份来源在其中或外侧紧邻，均为 710 的原见证。若只有一份，结论对这一份仍成立。

**证明。** 端角所属段在矩形内时，整组宽度已经在 $K$ 内，沿端线到所用来源即可。紧邻外侧且在本墙有原记录时不用补。余下令 $G$ 为提供端角的紧邻原组，$J$ 为矩形的行区间。原接触经过该共墙而没有停止，故紧贴所用端的第一行在 $G$ 中有原配对。矩形在这一侧的最边原列包含 $J$，860 的外侧条件保证沿墙在 $J$ 全部配对。整个 $G$ 内部也沿 $J$ 连续。补入这条完整带，就到达来源墙。这里即便选线后 $G$ 在 $J$ 内被分成许多段，也使用选线前的完整 $G$。

同侧若有第二份紧邻见证，所加原组相同。确实在这一面墙上，只要一份需补，就已由上述配对覆盖 $J$，第一行及最后一行的对岸原组因而相同。原来就在墙上的记录仍在补后图中，所用排仍覆盖 $J$。若记录落在端点，取面向 $J$ 的入射。左右两侧各补一次，沿整条带仍是同一真高度和直通配对。$\square$

<a id="price"></a>

## 2　实际三角形及固定的标记名单

设 $q_a,q_b$ 分别给两端作证。存在非负价格 $C'_q$，使
$$
     \omega(V_K)\le x_K+C'_{q_a}+C'_{q_b},\qquad
              \mathbb E\sum_q e^{c C'_q}=O_\eta(M_\eta).         \tag{1}
$$
若只给一端，从其位置按 800 读一道蓝边上的两角，按原列数 $w$ 计整个所需路线，则
$$
                      x_K\le C'_q+C\log(2+w).                    \tag{2}
$$
这里 $w$ 可以从实际端角而非来源算起。

**证明。** 对迫使补入的每只 $G$，在 $J$ 上的补带有一道宽为 $d_G$ 的蓝边在原来源处得到见证。由 800，该带原边费至多 $Z_{o(q)}+C\log(2+d_G)$。如 832 第 1 节，红拆 $K^+$，先付 $K$ 及补带的原边并集。其余接触由 629 追到 $V_{K^+}$，再由 710 的两份原端名单支付。每原记录只供有界次；将原价、余项和 $C\log(2+a_{D(q)})$ 并入 $C'_q$，按 860 式 (2) 调小指数得 (1)。单端读取在原端起步，增加的横向距离至多 $d_G$，由 $2+w+d_G\le(2+w)(2+d_G)$ 得 (2)。$\square$

在 805 所需的三张图 $A,B,C$ 上，分别只补到能用各自指定见证为止。仍在同一道原墙 $W$ 比较固定位置 $s<v<w$ 的符号。由 629，碰到 $A$ 的纯标记必碰补宽图。按 832 式 (3)，有
$$
    |G(A)|\le C'_{q_v}+C'_{q_w}+R_s(v,w),\qquad
                   \sum R_s(v,w)\le d C'_{q_s}
$$
其中 $d$ 为固定起点与共墙上开区间的覆盖深度。名单用固定的 $o(q_s)$，与各子区间如何补宽无关。若从同一段端的两侧使用两份不同原记录，在固定墙、固定链上取两表的并，只增加常数倍。

<a id="english"></a>

## English proof

Let $K$ use complete piece widths of 860 on a common interval $J$. A witness at a blue end is an incident piece corner at the required level inside the rectangle or immediately adjacent, possibly on a height-one piece. Use the run and regular fold incidence facing the first row of $J$. Write $o(q)$ for its original source, on the same wall when possible and otherwise on the other wall of its group.

**Extension.** Given one or both witnesses, extend $K$ on the original surface by at most one original group on either side to make the sources original witnesses in or immediately adjacent to $K^+$.

For a piece inside, its whole group width is already included. A genuine witness on an adjacent wall needs no extension. Otherwise the original contact crosses that wall, so the first row of $J$ is paired there. The extreme original column of $K$ contains $J$. By the exterior condition of 860 it is paired across the wall on all of $J$. Thus the opposite group $G$ supplies the full band up to the source wall, even when subsequent cuts split it into many pieces.

If another witness uses this same side, the full pairing just proved identifies the same opposite original group at both the first and last rows of $J$. A witness already on this wall remains valid, taking the incidence facing $J$. Repeat on the other side. $\square$

**Prices.** There are prices with $\mathbb E\sum_q e^{c C'_q}=O_\eta(M_\eta)$ such that
$$
             \omega(V_K)\le x_K+C'_{q_a}+C'_{q_b}.
$$
Each added band has an original witness at an end on its source wall and hence edge charge at most $Z_{o(q)}+C\log(2+d_G)$ by 800. As in 832 split $K^+$, paying the union of the edge lists of $K$ and the added bands. By 629 the remaining contacts are on $V_{K^+}$, and the two original lists of 710 suffice. Include the source prices, remainders and $C\log(2+a_{D(q)})$ in $C'_q$. Apply (2) of 860 with bounded source multiplicity. For the one-end read of 800 starting at the actual corner, add at most $d_G$ columns to the travel $w$. Thus $x_K\le C'_q+C\log(2+w)$.

Extend the three graphs of 805 separately as needed for their assigned witnesses. All comparisons still occur at the same positions $s<v<w$ on the original wall $W$. Marks on $A$ transfer to its extension by 629. As in (3) of 832,
$$
       |G(A)|\le C'_{q_v}+C'_{q_w}+R_s(v,w),\qquad
                       \sum R_s(v,w)\le d C'_{q_s}
$$
for overlap depth $d$ at a fixed start and wall. Use the fixed list of $o(q_s)$ regardless of the extensions. If two original records are used from the two sides at a piece end, their union on the chain costs only a constant factor.
