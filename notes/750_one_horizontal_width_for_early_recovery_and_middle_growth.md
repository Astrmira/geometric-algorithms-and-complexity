# 750　用同一横距控制早期插值和两个中间阶段的高度增长

2026-12-19 · [English proof](#english) · [行段与双侧密度](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#main) · [按窄带收费](579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#growth) · [唯一方向](751_a_single_positive_singular_direction_carries_all_late_errors.md#main)

<a id="main"></a>

## 1　取五段，先不动行内横坐标

采用 749 的条件，$x\in[0,1]$，行号按 $H_i>0$ 非降排列。另设删边前有 [378 式 (3)](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) 的割线误差和竖直带宽，并有 [373 式 (1)](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) 的使用次数界，写 $L=\log(2m),\ T=m^{o(1)}\ge1$。即对任意仿射函数 $g$、半宽 $v\ge0$、整数 $t\ge1$，第 $i$ 行被该带覆盖且此前至少有 $t$ 次高度不小于 $16v$ 的出现的标号数至多 $C(TmL^2/t+L)$。删边后可继续用此界，参数仍取原值。

**定理 1。** 可取依次排列的五个行段
$$
                        E,\quad B_1,\quad W,\quad B_2,\quad F ,
$$
以及标号集 $U$、宽度 $0<w\le1$、$Q=8/w$ 和 $B=m^{1-o(1)}$，满足

1. 在 $U$ 和 $E$ 中的一批行之间有满足 749 式 (2) 的早期子表。两侧各有 $m^{3+o(1)}$ 项，最小度至少 $m^{1-o(1)}$，并有 746 的横距条件，参数 $w$ 和某个 $\rho=o(1)$。
2. 在 $W,F$ 中各有 $m^{3+o(1)}$ 行，每行可在 $U$ 中留相同的 $l=m^{1-o(1)}$ 项，使其任意至少 $l/L^4$ 项的跨度至少为 $w$。
3. 写 $\tau=\max_E H_i,\ \tau_1=\max_W H_i$，取整段最大值。则
$$
                \min_W H_i\ge Q^{10B}\tau,\qquad
                \min_F H_i\ge Q^{10B}\tau_1.                        \tag{1}
$$

这里允许 $w$ 比任何预定负幂都小。两个中间段 $B_1,B_2$ 专门用来证明 (1)。

<a id="width"></a>

## 2　先从标号定宽度，再清除过密的行

用 749 前两条引理，取五段和共同标号 $U_0$。取 $H=m^{o(1)}\to\infty$ 充分大，同时满足 749 引理 3 的上界、$H\ge L+T$、$|U_0|\ge m^3/H$，且每个 $U_0$ 中标号在每段次数至少为 $m/H$。$H$ 只用于记账，与高度 $H_i$ 无关。定义
$$
       k=\lfloor m^3/H^{5000}\rfloor,\qquad d=m/H^{200}.
$$
令 $w$ 为含 $k$ 个 $U_0$ 标号的最短闭横区间的长度。若在某行的 $U_0$ 部分能以跨度严格小于 $w$ 的区间装下至少 $d$ 项，称该行为坏行。

按 $U_0$ 横序每 $k$ 项切一块。每个坏区间所含标号落在至多相邻两块内。对每行指定一次见证，再指定含至少 $d/2$ 个见证项的一块。设某块大小除以 $m^3$ 为 $a$，所指派的行数除以 $m^3$ 为 $b$。则 749 式 (1) 给
$$
               b/(2H^{200})\le H(ab)^{3/5},
         \qquad b\le (2H^{201})^{5/2}a^{3/2}.
$$
用 $\max a\le H^{-5000},\sum a\le H$，坏行数至多 $m^3/H^{1900}$。若 $w=0$，先把确定 $w$ 的 $k$ 个同横坐标标号放在一起。它们在任一段合计有至少 $km/H$ 条关联，而每行只允许一个，超过 $H m^3$ 行的总容量，因为 $m/H^{5002}\to\infty$。故 $w>0$。

<a id="retain"></a>

## 3　先选早期子表，再看另外两段

从 $E$ 到 $U_0$ 原有至少 $m^4/H^2$ 条边。丢去坏行后仍有至少 $m^4/(2H^2)$ 条。用 749 引理 3 取早期表及标号侧 $U$。最小行长至少 $m/H^{96}$，故可取 $\rho=H^{-104}$。有 $|U|\ge m^3/H^{145}$。

在 $W$ 或 $F$ 中，$U$ 仍各给至少 $m^4/H^{146}$ 条边。去坏行及在 $U$ 中少于 $l=\lfloor m/H^{150}\rfloor$ 项的行，损失至多 $m^4/H^{1900}+H m^3 l$。故各有 $m^{3+o(1)}$ 条可用行。各留 $l$ 项即可，因为 $l/L^4>d$。此处对 $E$ 的选择没有删去 $W,F$ 中任何关联。

<a id="growth"></a>

## 4　两个中间段都用原来的集中标号

回到确定 $w$ 的 $k$ 个标号，即使没有一个进入 $U$ 也可照用。在每个 $B_j$ 中，这些标号共给至少 $km/H$ 次出现。只数每行至少 $D=m/H^{5004}$ 次的行，其余行合计至多 $Hm^3 D$ 次。故每个中间段至少有 $m^3/H^{5004}$ 条这样的行。

取 $P=\max(2,1/(160w))\ge Q^{1/12}$。在同一档 $[z,Pz)$ 的此类行中，集中项在半宽
$$
                          v_i=H_i\min(10w,1/100)
$$
的某仿射带内，依次用过集中点的方向线或整行带。于是 $16v_i\le z$。取 $t=\lceil C' T m L^2/D\rceil$，常数足够大。按第 1 节，集中项中至多 $D/2$ 个在档内已有 $t$ 次先前使用。对其余项计入各标号在档内最早的 $t$ 次使用。每档可容纳的此类行数至多
$$
                2H m^3 t/D\le m^2 H^{10014}.
$$
所以每一中间段至少占 $m/H^{15018}$ 个不同档。把档从前一段最高值开始连续排列，取 $B=m/H^{20000}$ 即得 (1)。所有指数均为保留余量的选择。$\square$

<a id="english"></a>

## English proof

Take the ordered tables of 749 with $x\in[0,1]$ and nondecreasing positive heights $H_i$. Assume the secant and strip errors of (3) in 378 and the history bound (1) in 373 before deletion, with $L=\log(2m),1\le T=m^{o(1)}$. For any affine strip of vertical half-width $v$ at most $C(TmL^2/t+L)$ of its labels on row $i$ have $t$ earlier uses at heights at least $16v$. We can always count with the original parameters.

We obtain five successive blocks $E,B_1,W,B_2,F$, a label set $U$, a width $0<w\le1$, $Q=8/w$ and $B=m^{1-o(1)}$. The early table on $U$ and some rows of $E$ has both density bounds in (2) of 749, both side sizes $m^{3+o(1)}$, minimum degrees $m^{1-o(1)}$ or larger and the spread condition of 746 for $w$ and some $\rho=o(1)$. Both $W$ and $F$ have $m^{3+o(1)}$ rows allowing the same number $l=m^{1-o(1)}$ of labels in $U$, with any $l/L^4$ or more of them spanning at least $w$. Finally
$$
     \min_W H_i\ge Q^{10B}\max_E H_i,\qquad
     \min_F H_i\ge Q^{10B}\max_W H_i .
$$

Use the first two lemmas of 749 with five blocks and common labels $U_0$. Choose $H=m^{o(1)}\to\infty$ satisfying the bounds in Lemma 3 there, $H\ge L+T$, $|U_0|\ge m^3/H$ and at least $m/H$ incidences per label of $U_0$ in each block. Put $k=\lfloor m^3/H^{5000}\rfloor$ and $d=m/H^{200}$. Let $w$ be the shortest width containing $k$ labels of $U_0$. It is positive since $km/H>H m^3$ incidences on a single abscissa in one block are impossible.

Call a row bad if it has at least $d$ labels in $U_0$ on an interval shorter than $w$. Split $U_0$ into consecutive groups of $k$ in horizontal order, allowing a final smaller group. Each witnessing interval meets at most two groups. Assign each bad row to one group with at least $d/2$ witnesses. For a group and its assigned rows of sizes $a m^3,b m^3$, (1) of 749 gives
$$
                b/(2H^{200})\le H(ab)^{3/5},\qquad
                b\le(2H^{201})^{5/2}a^{3/2}.
$$
Since $\max a\le H^{-5000}$ and $\sum a\le H$, at most $m^3/H^{1900}$ rows are bad.

Between $E$ and $U_0$ there are at least $m^4/H^2$ incidences and at least half remain after removing bad rows. Use Lemma 3 of 749 for the early table and denote its label set by $U$. The minimum row size is at least $m/H^{96}$, so take $\rho=H^{-104}$. Now $|U|\ge m^3/H^{145}$ and $U$ contributes at least $m^4/H^{146}$ edges to each of $W,F$. Removing bad rows and rows of degree below $l=\lfloor m/H^{150}\rfloor$ into $U$ costs at most $m^4/H^{1900}+H m^3 l$ edges per block. Retain $l$ incidences per remaining row. We have $l/L^4>d$.

In each $B_j$ use the original $k$ labels defining $w$, irrespective of membership in $U$. They contribute at least $km/H$ incidences. Rows with fewer than $D=m/H^{5004}$ such labels contribute at most $H m^3 D$. Hence at least $m^3/H^{5004}$ rows have at least $D$ of them. Set $P=\max(2,1/(160w))\ge Q^{1/12}$. Within any bin $[z,Pz)$, these labels on a row lie in a strip of half-width $v_i=H_i\min(10w,1/100)$ by the secant estimate or the full strip. Thus $16v_i\le z$. With $t=\lceil C'TmL^2/D\rceil$ for a large constant, at most $D/2$ of them have $t$ previous uses within the bin. Charge the others to the first $t$ uses per label there. The number of such rows per bin is at most $2H m^3 t/D\le m^2H^{10014}$. Each intermediate block occupies at least $m/H^{15018}$ bins. Start the bins at the preceding block maximum and take $B=m/H^{20000}$. This proves both growth inequalities. $\square$
