# 845　任意预选一批红缝，把两岸完全重合的相继行一次压成矩形

2026-12-19 · [English proof](#english) · [两岸](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [短秩](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [截线](812_opposite_scans_for_a_row_band_with_two_selected_witnesses.md#main) · [插值](814_sparse_interpolation_with_a_linear_cost_for_the_coarse_graph.md#main) · [出入](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#exit) · [行费](825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#sum) · [立方以下的矩](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#height) · [第一步的限制](843_sparse_long_contacts_and_compatible_red_orders.md#limit)

<a id="main"></a>

## 1　第一批红缝不必断开任何圈

取 841 的原曲面。先任意选红接触集 $F$，在各极大行中沿 $F$ 分段。在同一侧两段行之间，若蓝接触盖满双方，便把它们相接。这里及下文先在原曲面上配对，再沿 $F$ 断开，故蓝接触在 $F$ 的横穿处分成小段。相接要求一段接触同时覆盖两个行段的整侧。沿此规则取极大串，单行也算，每串一只矩形 $E$。$h_E$ 为原行数。$A(c),Q(c)$ 用 825、824 的原费用，
$$
    \mathcal B_F=N+\mathbb E\sum_{c\in F}\big(A(c)+Q(c)\big).
$$
$F$ 可依赖全部样本和几何。

**引理 1。** 这些矩形将全部格分组。每只 $E$ 有原长列上或紧邻的两份端线见证，合计每份记录只用常数次。并有
$$
  \mathbb E\sum_E h_E\le C\mathcal B_F,\qquad
  \mathbb E\sum_E\left((1+x_E)^{12}+
                   \omega(V_E)^2+\sum_{j=1}^{h_E}w_{E,j}^2\right)
                  =O(\mathcal B_F).                              \tag{1}
$$
这里用 811 的记号，$w_{E,j}$ 计第 $j$ 个行段真屋面的闭接触权。

**证明。** 一个行段的每道蓝侧至多有一个整侧邻居。相接时所有内部红分隔同时贯穿这两行，沿一条原列即可定序，不能成圈。所有相接行段均展开为完整矩形。

在一只矩形的一端，如果有一条原列在该端停止，取它的记录。否则沿整个宽度都有原蓝配对，且所有内部红分隔在对面仍穿过同一接触。若两侧都在该蓝接触的内部，两侧必为 $F$ 中的红缝，对面也止于同一对红缝，故应再接一行。于是至少一侧到达原接触端点，按 656、641 取紧邻见证。这个说明从未把 $F$ 的横穿自动当作原端点。给定原记录、侧和局部入射后，相应的端行单位已确定，归属唯一，故重数有界。

行段数为原行数加 $\sum_{c\in F}|c|$，行权平方按 825 式 (1)。取一份见证从相应原列侧按秩 $h_E$ 读 806，再用 710，得 $x_E+\omega(V_E)\le C(\log(2+h_E)+H_E)$，其中 $\mathbb E\sum_E e^{c H_E}=O(N)$。用 $\log^{12}(2+h_E)=O(h_E)$，即得 (1)。$\square$

<a id="fill"></a>

## 2　从原屋面降到全部矩形图

**定理 2。** 全部 $[V_E,U]$ 可按 841 的开冲突和避让要求用期望 $O(\mathcal B_F)$ 只四面体切完。

**证明。** 先用 811 的开层和实际相交对权 $I_E^\mu$。这些开层不交并在 $\Omega_R$ 中。对 632 的每个实际交段，在某只开层至多有两次到访。段端和 $V_E$ 上的端点由 632 及 (1) 付费，蓝侧厚度零。红外侧的严格中间高度若在 $\Omega_R$，按 824 第 2 节必在两条长列的共墙 $\Sigma_c$ 内，对岸不可能为被删单格。因为每个行段都走到原行端或 $F$，这时必有 $c\in F$。每个实际对在一面墙至多一个点，每个方向至多一次。故
$$
                        \mathbb E\sum_E I_E^\mu=O(\mathcal B_F).
$$

用引理 1 的原见证在各矩形上作 812 的两次相反扫描。共同排、相应第一行和有界使用次数都已具备。按 826 第 2 节将真实行权单列，所有整宽子区间的最大图权 $B_E^*$ 满足
$$
          (B_E^*)^{3/2}\le C\left(1+h_E+
                       \max_j w_{E,j}^2+Z_E^3\right),
          \qquad \mathbb E\sum_E e^{cZ_E}=O(N).
$$
由 (1) 可以求和。现在 814 的稀疏插值逐只适用。其合计式见 826 第 3 节，所需各项已一一给出，631 的全局项只计一次。$\square$

本篇的高度输出是各 $V_E$，还要降到原列图。以下直接在相接后的行上做插入。

<a id="english"></a>

## English proof

Choose any set $F$ of original red contacts after sampling. Split all maximal rows there. On each blue side join two row intervals if a single blue contact piece covers both entire sides, splitting contacts at crossings of $F$ first. Stack maximal chains, including single rows, into rectangles $E$ of heights $h_E$. Put $\mathcal B_F=N+\mathbb E\sum_{c\in F}(A(c)+Q(c))$ as in 825 and 824. No cycle condition is imposed.

**Lemma.** These rectangles partition the cells. Both ends have original or adjacent witnesses of bounded multiplicity, and (1) holds.

Each side has at most one full match. All internal red separators continue across it. An original column orders the chain and prevents a cycle. At an end, use an original column stopping there if one exists. Otherwise the pairing spans the entire width in the original surface. If both sides are interior to this contact, they must both be in $F$, so the opposite interval stops at exactly the same separators, contradicting maximality. At a genuine contact end use 656 and 641. A crossing of $F$ alone never serves as a witness. The original record, side and incidence fix a first row unit, which belongs to only one rectangle.

The number of row intervals is the original row count plus $\sum_{c\in F}|c|$. Their squared roof weights satisfy (1) of 825. From an endpoint read rank $h_E$ on the corresponding original wall by 806 and apply 710. This bounds $x_E+\omega(V_E)$ by $C(\log(2+h_E)+H_E)$ where $\mathbb E\sum_E e^{cH_E}=O(N)$. Now $\log^{12}(2+h_E)=O(h_E)$ proves (1). $\square$

**Theorem.** All layers $[V_E,U]$ admit the required cutting in expected size $O(\mathcal B_F)$.

Use the open layers and pair weights $I_E^\mu$ of 811. The layers are disjoint in $\Omega_R$. Each segment of 632 visits one layer at most twice. Segment ends and exits on $V_E$ cost 632 and (1). Blue sides have zero thickness. A strict red-side exit inside $\Omega_R$ must lie on $\Sigma_c$ by Section 2 of 824. The opposite column cannot be a removed singleton. The row interval ends at an original row end or a cut of $F$, so here $c\in F$. A pair crosses the wall at only one point with at most one visit in each direction. Thus $\mathbb E\sum_E I_E^\mu=O(\mathcal B_F)$.

Use the two scans of 812 from the witnesses just proved. The supporting runs, first rows and bounded record multiplicity suffice. Section 2 of 826 isolates the true row weights. It gives $(B_E^*)^{3/2}\le C(1+h_E+\max_j w_{E,j}^2+Z_E^3)$ with $\mathbb E\sum_E e^{cZ_E}=O(N)$ for the maximum graph weight of all full-width subintervals. These terms sum by (1). Apply the interpolation of 814 as summarized in Section 3 of 826. The global term of 631 is counted once. $\square$

The output is the collection of graphs $V_E$. We still have to descend to the original column graphs.
