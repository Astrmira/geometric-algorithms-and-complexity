# 839　按到原端点的距离选归并顺序，每次只延长所需的行区间

2026-12-19 · [English proof](#english) · [红拆后的分批](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#bank) · [原见证](656_shortening_horizontal_contacts_even_when_both_rows_continue.md#ends) · [固定延长](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#extend) · [传回小图](804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#main)

<a id="main"></a>

## 1　距离条件

取 838 第 3 节新缝 $e$ 右侧一只要归并的块 $K$，宽 $D$。逐个记下待撤的蓝分界 $z$ 及距离 $\delta_z$，即从 $e$ 数到左方蓝接触原端点的原列数。给 $K$ 的两端赋距离零，各取 838 引理 1 在 $K$ 上的见证。对内部 $z$ 取左方原端点的旧记录。它在最后一道墙的对岸，来自继续侧的相邻列或被删单格。需要时取同一位置两侧行各自的入射。

令 $I=[a,b]$ 是有正行数的区间，两端取自上述分界和外端。记
$$
   h_I=\max(\delta_a,\delta_b).
$$
若所有严格在内的待撤分界都满足 $\delta_z\ge h_I$，称满足延长条件。无内分界时自动满足。

**引理 1。** 满足条件时，$K[I]$ 能越过 $e$ 向左整体延长 $h_I$ 列，给出原长列上的一只完整矩形 $J_I$。两份指定见证都在 $J_I$ 内或紧邻，符合 710。即使 $I$ 只含一行也成立。

**证明。** 沿 $e$ 看红拆前相继的旧块。在 $I$ 的每一段上，旧块含 $K$ 的这一段，并且只要邻接一条分界 $z$ 就向左至少继续 $\delta_z$ 列，见 838 式 (1)。若 $I$ 只有一段，两端给出的最大值足够。若至少两段，每段都邻接一条内部待撤线，故能伸到 $h_I$。各内部待撤线上从 $e$ 向左的前 $h_I$ 个蓝单位本来就是原配对，虽在当前状态开着，估价时用原曲面。两侧原列分隔由共享的行逐步对齐，故延长得到一只完整矩形。

在一条内部端线 $a$ 上，向左经过 $\delta_a$ 列后恰到原接触端。若还要再延长，沿 $I$ 内的第一行走过这道墙，其所在原列一定在 $a$ 停止，否则原蓝接触还会继续。故相应端线已在矩形内。若到这里为止，则适用 656 的紧邻见证。对 $b$ 同理。若用 $K$ 本身的外端见证，只有原来紧邻 $e$ 左侧且现在被收入矩形的情形需要核对。此时跨墙的第一行在该端也必停止。确切地，若本岸列已停止，预先优先取本岸见证。否则邻岸在此没有对应蓝配对，延长一旦走到该行，含这一行的列必以该线为端。对岸覆盖用 641。$\square$

这里没有要求各分界距离相同。延长经过的旧块即使在相反方向还有别的切口，也只用其在 $I$ 中的部分。

<a id="order"></a>

## 2　相同的最短距离取中位

从全区间开始。若仍有内分界，在距离最小的内分界中按行序选中位者 $z$，分成上下两个子区间，分别建树。实际归并自下而上，最后才撤 $z$。

**引理 2。** 每个节点都满足引理 1 的条件。对内节点设 $d=\delta_z$，$m$ 为该节点内距离为 $d$ 的内分界数。该节点及其两个孩子的延长宽度均至多 $D+d$。固定 $d$ 和 $j=\lfloor\log_2 m\rfloor$，同组节点的开区间互不相交。对一批 $M$ 条分界有
$$
                       \sum_z (1+\log m_z)^3=O(M).               \tag{1}
$$

**证明。** 根两端距离零。递归下去，外端距离不超过本次最小距离，两孩子的端距至多 $d$，内距至少 $d$。同一 $d$ 的下一次出现至多保留一半最小项，因为选了中位数。最小距离一旦变大就不会再降。故固定 $d,j$ 的节点不嵌套。令 $M_d$ 计初始距离为 $d$ 的分界数，则在这一组至多有 $M_d/2^j$ 个节点。对 $j$ 再对 $d$ 求和即得 (1)。$\square$

<a id="english"></a>

## English proof

Consider a block of width $D$ to be merged on the right of the new seam $e$ in 838. Give each released boundary $z$ its distance $\delta_z$ to the original blue contact endpoint on the left. Use the terminal at that endpoint, with the incidence facing the relevant first row. Give the two outer ends distance zero and use the witnesses of 838 on the block itself.

**Extension lemma.** For an interval $I=[a,b]$ of one or more rows between these boundaries set $h_I=\max(\delta_a,\delta_b)$. If every strictly internal released boundary has distance at least $h_I$, the interval extends as a full rectangle $J_I$ by $h_I$ original columns to the left across $e$, with both witnesses inside or immediately adjacent as in 710.

In each constituent piece, the old block covers the required part on the right and extends on the left at least as far as any incident release by (1) of 838. For one piece take the larger of its endpoint distances. For two or more pieces each has an internal incident release. The first $h_I$ units to the left on every internal release are originally paired. The common rows align all separators, proving the assertion for the full interval.

At an internal end $a$ the original contact ends after $\delta_a$ columns. If the rectangle continues farther, the original column of the first row across this wall must stop at $a$, or the contact would continue. If it stops here use the adjacent witness of 656. The argument at $b$ is identical. At an outer end of the whole block prefer an inside terminal when available. The only change to check is an adjacent witness just left of $e$ now inside the extension. In the absence of an inside terminal on the original block the opposite bank lacks the blue pairing, so the column of the continuing row ends on that line. The opposite run covers the necessary side by 641. $\square$

**Order lemma.** Starting with the whole interval, split at a median in row order of the internal boundaries of minimum distance. Recurse on both children and perform the actual merges in reverse, releasing that median last. Each node satisfies the extension lemma. If $d$ is the minimum at a split and $m$ is its multiplicity, all three rectangles there extend to width at most $D+d$.

Indeed the outer distances are initially zero, and both child endpoints have distance at most the current minimum. Internal distances are at least that minimum. The minimum never decreases on descent. While it stays at $d$, the number of minima at least halves at every step. For fixed $d$ and $j=\lfloor\log_2 m\rfloor$ the node interiors are disjoint. If the initial number at distance $d$ is $M_d$, the group has at most $M_d/2^j$ nodes. Thus $\sum_z(1+\log m_z)^3=O(\sum_d M_d)$, as claimed. $\square$
