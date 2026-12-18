# 581　只在蓝接触的两端拆开，整排稀疏红缝

2026-12-18 · [English proof](#english) · [方格曲面](328_linear_roof_filling_on_quadrangulated_disks.md#main) · [分层](203_one_sided_slits_and_nested_rectangular_grids.md#result) · [逐条次序](575_inserting_red_intervals_and_charging_only_blue_prefix_records.md#main)

<a id="main"></a>

## 1　把操作倒过来看

用 328 的直通条件，允许曲面有孔、有把手或不连通，按 329 在顶点处分开不相邻扇区。约定每个边界点副本也至多有四个格角。这在 192 的好面上自动成立。下文只开启接缝或合并成块，不会把已分开的边界扇区重新识别为新曲面的一个点。每格为凸四边形，红为竖，蓝为横。过红边接成极大行，过蓝边接成极大列。每行、列都是一只直的凸四边形。每条两侧有格的极大蓝缝从一个边界点到另一个，中途只过内点，称为蓝接触。红接触同理。沿同色直线在投影中严格前进，两色的一对接触至多有一个内部交点。

把极大行作顶点、蓝接触作边得多重图 $G$。写 $v,e,c$ 为点、边、分支数，$u$ 为极大列数，$P$ 为未配对小边数。记 $w_b$ 为蓝接触 $b$ 的内部横穿数，即其小边数减一。由 [329 第 1 节](329_reducing_the_logarithmic_charge_to_independent_cycles.md#main) 及换色，
$$
 P=2(u+v),\qquad \beta=e-v+c=\beta_1(S),\qquad
 \#\{\text{红接触}\}=u-c+\beta .
$$
保留孤立行。以后从**整列**出发，到**整行**结束。一步沿整条蓝线拆开矩形，或沿整条公共红侧合并两只矩形。把所得操作倒放就是 328 的高度次序。全程可让其他矩形的边端点停在本矩形的侧边上。

<a id="thin"></a>

## 2　稀疏一次

选任意一批红接触 $R$。对每个蓝接触 $b$，按次序看它内部遇到的 $R$，个数为 $a_b$。

* 若 $a_b\le1$，将整条 $b$ 打开。
* 若 $a_b\ge2$，只保留从第一次到末次所遇交点之间的接触，打开两端。保留段的两个端点已在新边界。

设打开部分有 $D$ 条蓝小边。切开时只去掉相应配对，按扇区记录。再在每行中撤掉所有不在 $R$ 中的内部红边。横向并成的大格各作一格。

**引理 1。** 所得 $S'$ 仍是同类曲面。它有原来的 $v$ 行，接触图仅删去 $a_b\le1$ 的边。令删边后的权为零，则
$$
                  w'_b=(a_b-2)_+ .
$$
$a_b=2$ 时保留一条权为零的边。新周长满足
$$
                P'\le 2v+2|R|+4e+2v .                         \tag{1}
$$
从原整列到 $S'$ 的整列只需 $O(P+D)$ 步。以后在 $S'$ 上操作，可以逐步搬回原曲面，终态整行也就是原来的整行。

**证明。** 先只看某一旧行。在相邻的保留红边或原行端之间横向合并，所得一格的每条蓝侧要么整个露出，要么恰与邻行的一格整侧相配。确实，每段保留蓝接触的两个端点都由保留红边给出，中间的各保留红边又同时穿过两行。没有保留接触可以停在合并后蓝侧的内部。沿蓝侧被抹去的直行点若在外边界，另一岸无须同步。原来属于不同扇区的点也不重新识别。合并后仍有凸格和两端直通，每个大格在原图中就是一条完整横带。越过配对蓝侧，所携的原红分隔一一对齐，故整列和后续矩形均可原样展开。一个仍有接触的区间内部恰剩 $a_b-2$ 条红线。

保留红接触只可能在新开的蓝缝端点或与完全打开的一条蓝缝相遇处断开。每条蓝接触至多造成两个断点。故新红接触数至多 $|R|+2e$。新列数至多新红接触数加新分支数，后者至多 $v$，得到 (1)。

从原整列开始，每打开一条蓝小边就在相应列上拆一次。剩下至多 $u+D$ 块。每只新整列由一组从头到尾对齐的这些块组成，因每次越过仍配对的蓝侧都保持整组红分隔。可以沿整侧合并到该列。以后沿新格界的每一步都在旧网格中使用一只完整矩形或两只整侧相接的完整矩形。被抹去的红线在每次合并的蓝侧两边均按旧格对齐。反向拆回时亦然。$\square$

<a id="cost"></a>

## 3　随机选择的两种费用

独立以概率 $p\in(0,1)$ 留下每条红接触。在给定本轮曲面后，有
$$
 \mathbb E D\le 2e/p,\qquad
 \mathbb E P'\le pP+O(v+e),\qquad
 \mathbb E w'_b\le p w_b.                                     \tag{2}
$$
沿一条蓝接触从一端数到第一次入选为止，所开小边数为截断的几何等待时间。没有入选时截在 $w_b+1$。两端合计覆盖所开部分。内部所遇红接触互异，故期望至多 $2/p$。再用 (1)、$\beta\le e$ 及 $w'_b\le a_b$ 即得 (2)。不同蓝接触之间可以相关。

对以后要用的整排矩形也有同样的估计。若一条完整行有 $w+1$ 格，下一轮内部红分隔数的期望就是 $pw$。这里按整行内部的各条红小边计，同一红接触不能在这一行出现两次，因为整行是一只凸四边形，每条分隔从一条蓝侧走到对侧。这条估计在把多行暂作一行后仍然适用。

若一直保留全部行，(2) 中的 $v$ 仍会重复付费。下一步在每次稀疏前先处理树与度二路径。

<a id="english"></a>

## English proof

Use the straight-through quadrangulated surfaces of Notes 328–329, with at most four incident corners per boundary vertex copy. This holds on the good faces of Note 192 and persists upon opening seams and compressing into larger cells since separated sectors stay separate. Rows run across red sides and columns across blue sides. The graph $G$ of the $v$ rows has one edge per maximal internal blue contact, stopped at every boundary vertex. Write $e,c$ for the edge and component counts, $u$ for the column count and $P$ for the number of exposed small sides. Thus $P=2(u+v)$, $\beta=e-v+c=\beta_1(S)$ and there are $u-c+\beta$ internal red contacts, by the Euler count of Note 329 in both directions. A blue contact $b$ has $w_b$ interior crossings and $w_b+1$ small sides.

Work from full columns to full rows by blue splits and red merges. Reversal gives the height order of Note 328. Choose any set $R$ of red contacts. On $b$ count its $a_b$ interior crossings with $R$. Unpair all of $b$ if $a_b\le1$. Otherwise keep just the interval from the first to the last such crossing. Let $D$ count the blue small sides opened. Merge horizontally within each row across all red sides outside $R$, treating each resulting strip as one cell.

**One step.** This gives a surface of the same type with the same rows. Its graph deletes exactly the edges with $a_b\le1$. Its surviving weights are $a_b-2$, including zero for $a_b=2$. The new perimeter satisfies $P'\le 4v+2|R|+4e$. Going from the old full columns to the new full columns takes $O(P+D)$ operations. Each subsequent operation lifts to the old grid and full rows at the end are the original rows.

Indeed every surviving blue contact starts and ends at retained red separators. All retained separators in its interior run through both adjacent rows. Hence each merged cell has each blue side either fully exposed or paired to one entire side. Straight points suppressed along an exposed edge need no synchronization across an open cut. Separate sectors as usual. The cells remain convex with straight continuation. The old separators inside each new cell agree exactly along each paired blue side, so every new column and every rectangle used subsequently expands to a complete old grid. A retained red contact can be broken at most twice per blue contact in total over retained reds, since a fully opened blue contact meets at most one retained red and a partially opened one ends at two. The number of new columns is at most the number of new red contacts plus the component count, itself at most $v$. This proves the perimeter bound. Starting from old full columns, each unpaired small side takes one split. The at most $u+D$ resulting rectangles align in full groups from one end of each new column to the other, and can be merged along complete sides to form those columns.

**Sampling.** Retain reds independently with probability $p$. Conditional on the current surface,
$$
 \mathbb E D\le 2e/p,\qquad \mathbb E P'\le pP+O(v+e),\qquad
 \mathbb E w'_b\le p w_b
$$
with deleted weights set to zero. In either direction the wait for the first retained red is geometric, truncated at $w_b+1$, since two straight contacts of opposite colors cross at most once. The two waits cover all opened sides. Apply the perimeter estimate and $\beta\le e$ for the second inequality, and $w'_b\le a_b$ for the third. No independence across blue contacts is needed. A complete row of $w+1$ cells also has expected $pw$ remaining internal red separators. These separators belong to distinct red contacts, since within the convex row each crosses from one blue side to the other. This observation also applies to a full rectangular band temporarily represented as a single row.
