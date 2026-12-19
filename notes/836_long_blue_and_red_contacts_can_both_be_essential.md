# 836　错位孔排可以横向打开，也可以同时留下两种方向的长接触

2026-12-19 · [English proof](#english) · [区间条件](656_shortening_horizontal_contacts_even_when_both_rows_continue.md#main) · [切口限制](828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#limit) · [同步开缝](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#main) · [行图定理](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#main)

<a id="main"></a>

## 1　同时检验三种条件

以下只比较**抽象方格曲面**上的充分条件。取整数 $q\ge4$，从宽 $2q+1$、高 $6q$ 的阵列开始，坐标从零计。取走下述单位格。

* 行 $[0,q)$ 的最右一格，行 $[2q,3q)$ 的最左一格。
* 对 $0\le i<q$，在行 $4q+i$ 取走横坐标 $2i+1$ 的一格。

列按竖直最大连续段计，极大行按横向计。

**命题 1。** 这批曲面有以下性质。

1. 列图有 $q$ 个独立环。每道红接触都至少长 $q$，且至少有一条完整行在任何随机红反馈集下的期望穿越次数不小于 $q/2$。先做任意固定行数的纵向截短，充分大的 $q$ 仍有同一阻碍。
2. 656 式 (1) 对任意固定 $s$ 在充分大的 $q$ 处都失败。
3. 835 的 $\mathcal A_{0,1}$ 已是森林。

**证明。** 第一列被分成两条，最右列只失去开头 $q$ 行。每个单孔所在奇数列分成两条长列，分别与两侧的偶数列相接。孔区的列图仍为首尾共点的 $q$ 个四环，左端空缺只另挂一条叶边。最短接触在上方的最左列与第一条奇数列下段之间，长度为 $q$。在行 $3q+\lfloor q/2\rfloor$ 和 $5q+\lfloor q/2\rfloor$ 上的两条行路径恰好将所有四环边分成两批，故总共至少遇到 $q$ 道切口。两端各截 $k$ 行时，若 $q\ge 2k+2$，每条列与接触保留，路径也保留，见 653。取 $q=2k+1$ 时，最后一只孔上方恰只剩单格，会被略去。

在行 $[q,2q)$ 取中间一条完整行，竖直向下至第一组行，向上至第三组行。两条路径的可通行区间分别为 $[0,2q)$、$[1,2q+1)$，交错宽度 $2q-1$。这给出第 2 项。

去掉长度不超过二的蓝接触和短行。相继的两条单孔行，右段到下一行左段只共用一个单位；左段到下一行右段没有公共单位。其余只有同侧接续。第一条单孔行的左段及最后一条单孔行的右段均只长一。因此孔区只余两条不相连的链，分别接到上、下方完整行链，未在两头同时接通。其余行区本来就是路径。故剩下森林。$\square$

第 1 项的阻碍针对 827 按行控制切口次数的判据，第 2 项针对 656 的附加要求。新条件可以一次处理这两项。第 1 项中允许在看到整份阵列后选择切口。

<a id="scale"></a>

## 2　同步开缝仍然有尺度限制

把以上每个保留格换成 $d\times d$ 个格，缺口也按同一比例扩大。两种方向上的跨段接触原来至少一个单位，放大后至少 $d$ 个单位。同一放大条内部相继的行或列共享完整条宽或条高。

固定 $k,s$，取 $d>2k+2s+2$。纵向截短后，原来每个竖直条段的内部仍有完整的行，所有原列之间的接触都保留。由 653 或直接计数，列图只是将每一条原列换成含 $d$ 个顶点的一条路径，原接触连在相应端点，秩仍为 $q$。截短只改变各竖条的上下界，横坐标仍全是 $d$ 的倍数。因此所有非空行及蓝接触的宽度仍至少为 $d$。835 的 $\mathcal A_{k,s}$ 仍有一只秩为 $q$ 的分支。

这些例子说明一个固定尺度能消除某些集体穿越，也说明不能只靠选择一个更大的固定常数覆盖所有方格。三维样本还具有原面支撑、投影和概率条件；这里没有给出额外费用的几何下界。

<a id="english"></a>

## English proof

### 1. Separation of the criteria

Consider abstract unit grids only. For $q\ge4$ start with width $2q+1$ and height $6q$, using zero-based coordinates. Remove the rightmost cell on each row of $[0,q)$ and the leftmost on each row of $[2q,3q)$. On row $4q+i$ remove the cell at $2i+1$, for $0\le i<q$.

The first column splits in two. The last loses its first $q$ units. Each odd column with a hole gives two vertical intervals adjacent to the even columns on either side. The column graph consists of $q$ four-cycles sharing consecutive even vertices and an extra leaf on the left. Each red contact has length at least $q$. The two full rows at $3q+\lfloor q/2\rfloor$ and $5q+\lfloor q/2\rfloor$ partition the cycle edges between their paths. Every red feedback set therefore gives at least $q$ crossings in total. For any distribution on feedback sets one row has expected count at least $q/2$. By 653 a trim of $k$ rows at each end retains both paths and the cycle edges for $q\ge 2k+2$. At $q=2k+1$ the last column above a hole would leave only a singleton, which is dropped.

From a full row in the middle of $[q,2q)$ follow the row graph down into the first group and up into the third. The two passage intervals $[0,2q)$ and $[1,2q+1)$ interleave with overlap $2q-1$. This violates (1) of 656 for any fixed $s$ and sufficiently large $q$.

Yet $\mathcal A_{0,1}$ of 835 is a forest. Between successive perforated rows the right stretch overlaps the next left stretch by one unit, and the left stretch has no overlap with the next right stretch. Only same-side continuations survive. The first left and last right stretch have length one. The two remaining chains in the perforated part attach at opposite ends, neither connecting both ends. The other rows form paths. This proves the separation from both the red path criterion of 827 and the auxiliary restriction of 656.

### 2. A fixed scale need not suffice

Replace each unit by a $d\times d$ square, scaling holes as well. Fix $k,s$ and take $d>2k+2s+2$. The vertical trim preserves every original column adjacency and a full row inside each surviving vertical strip. Each old column becomes a path on $d$ vertices with the original contacts attached at the corresponding ends. The rank stays $q$. All horizontal interval endpoints still have coordinates divisible by $d$, since vertical trimming changes only the top and bottom of each strip. Each nonempty row and each blue contact therefore has length at least $d$. The row graph $\mathcal A_{k,s}$ retains a component of rank $q$.

These comparisons concern abstract grids. They give no lower bound on the probability or geometric cost of such patterns for actual triangle samples.
