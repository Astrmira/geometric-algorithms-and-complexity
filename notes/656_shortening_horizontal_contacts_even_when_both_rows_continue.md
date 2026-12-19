# 656　横向截短要同时截行和接触，允许两行都在延伸时接触先断

2026-12-19 · [English proof](#english) · [两种接触树](328_linear_roof_filling_on_quadrangulated_disks.md#tree) · [纵向条件](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#main) · [临时分列](655_temporary_blue_cuts_with_nearby_witnesses_and_a_return_to_the_original_columns.md#main)

<a id="main"></a>

## 1　行接触也可从原曲面直接检验

从 655 的原列出发，仍可先作有界纵向截短。以极大行为点，每一次连续的蓝接触为边，得到行接触图。只有经过内点才合并相邻的蓝小边。图中保留重边。设固定整数 $s\ge0$。留下长度至少 $2s+1$ 的行和长度至少 $2s+1$ 的接触，得到图 $A_s$。

取原图中一条有向简单路径 $P$，把每次接触左右的整数列坐标对齐。若在中间行从同一侧进出，则记 $W(P)=\varnothing$。否则 $W(P)$ 是首行上可以沿这些接触依次直通的单位位置区间。特别地，要同时落在每段所选接触上。单行路径取全行。两条从同一行出发的路径都在这条行上读。

**定理 1。** 若 $A_s$ 为森林，且对其中从同一行出发的任意两条路径 $P,P'$，原区间相交又互不包含时都有
$$
                         |W(P)\cap W(P')|\le 2s ,                 \tag{1}
$$
则相应分支与中间部分合计可按 655 以期望 $O_s(r^2+mp^3)$ 只四面体切完，满足同样的避让与冲突要求。条件 (1) 等价于下面这种操作后各分支无诱导多米诺，等价性以 $A_s$ 为森林为前提。

<a id="ends"></a>

## 2　接触端点必有旧记录

从每行的两头各拿走 $s$ 格，短行不足时取并集。同时从每次蓝接触的两头各打开 $s$ 条小边，短接触全部打开。两种操作各对原对象做一次。靠近行端的格，其每条仍在配对的蓝边必在相应接触的同端前 $s$ 条内，故拿走的格都已分成单格列。留下来的单格列一律保留。

任一次蓝接触的端点都有一岸的旧记录。若有一行在此终止，该处有外露红单位，按 633、652，对岸是已删单格列，两头有记录。若两行均继续，下一列位置若还有配对的公共蓝小边，则这一接头的四个局部扇区和四次相配全在，仍是同一次接触的内点。于是下一位置没有这次蓝配对。通过当前接头，两行各自在同一真高度过墙。在另一岸它们紧靠这条折线分属两条列，折线是相应旧端线。这里也可直接看接触末端所在的长列，在其闭红侧上对岸为同一排，见 641 第 3 节。对岸的一道已选横线可以使接触先于两行结束。

所以每条打开的蓝小边沿同一真实折线退回至多 $s$ 列就有见证。途中没有第三真面。以上操作全为 655 所准许的临时分列和单格删去，没有在列内部任意取消红配对。

<a id="paths"></a>

## 3　保留每条接触的实际区间

原来一段接触在两行上各占一个连续区间。按接触对齐坐标，设该段为 $[a,b)$。同时缩短两行时，$[a+s,b-s)$ 必包含在两个剩余行内。只对接触再作一次规定的开缝，恰留下这个区间。右端不大于左端时取空。保留的行内部没有红配对被取消，故每行留下的就是一行。开缝不连通原来不同的接触，剩余连续段内部的每一接头仍有四次相配。新图正好是 $A_s$。

沿路径按次序对齐，把经过的行和经过的**接触**全部列成区间 $[a_i,b_i)$。中途从一侧进另一侧出时，
$$
             W(P)=[\max_i a_i,\min_i b_i),\qquad
             W_s(P)=[\max_i a_i+s,\min_i b_i-s).                \tag{2}
$$
若同侧进出，两者都空。在接触可以先断的情形，单取行区间的交会给出错误的第一式。这里只在一条路径上展开坐标，原曲面可以有孔。

若 $A_s$ 是森林，每个新分支沿行接触树粘成圆盘，按扇区分开只在角上相接的部分。也可直接数边。设 $F$ 为格数、$B,R$ 为已配对的蓝、红单位数，$v$ 为四次相配的内点数。每条行、列都是一段，故
$$
           (F-R)-(B-v)=(F-B)-(R-v).
$$
左边是行数减行接触数，在一个新分支内为一。右边是列数减列接触数，故连通的列接触图也是树。见 328 引理 2。

两行相交的列在行树上必经唯一路径，因而正由 (2) 给出。按 653 第 2 节的区间比较，截短后两区间交错，当且仅当截短前交错且公共长度大于 $2s$。在行列关联图中，某一行内有两份交错的交集，等价于有三行三列恰差一对相对角的两个关联。这一条件对转置不变。于是 (1) 恰好排除全部诱导多米诺。应用 655 得定理。$\square$

行长度和列长度在这里有不同的保留门槛。纵向改变中间凸包时，余列要有至少两格。横向只临时断开，保留一个格的行或列都可以。

<a id="english"></a>

## English proof

**Theorem.** Start with the original columns of 655, optionally after bounded vertical trimming. The row contact graph has maximal rows as vertices and maximal continuous blue contacts as edges, joining consecutive units only through interior vertices. Keep parallel edges. Fix an integer $s\ge0$ and let $A_s$ retain rows and contacts of length at least $2s+1$. For a directed simple path $P$, align integer column coordinates across its successive contacts. Let $W(P)$ be the interval on its first row that can pass straight through the specified contacts. Use the empty set for entry and exit on the same side of an intermediate row and the full row for a trivial path. Suppose $A_s$ is a forest. If any two paths in it starting on the same row, whose original intervals intersect with neither containing the other, satisfy
$$
                            |W(P)\cap W(P')|\le 2s,
$$
then the components in question and the middle part admit the cutting of 655 in expected $O_s(r^2+mp^3)$ tetrahedra. Under the forest assumption the interval test is equivalent to the absence of an induced domino after the operation below.

**Witnesses.** Remove the first and last $s$ cells of every row. Also open the first and last $s$ units of each blue contact. Take unions at short lengths and do each operation once on the original objects. A paired blue edge of any removed cell already belongs to the opened part of its contact. Thus every removed cell has become a singleton column. Keep all other singleton columns.

Each end of a blue contact has an old record on one bank. If a row stops, the exposed red unit faces an omitted singleton with both ends recorded by 633 and 652. If both rows continue and the next two cells are paired across a blue edge, all four pairings are present and the junction was interior to the same contact. Thus at such an end the next pairing is missing. The two rows cross the wall at the same true fold. In the opposite chain on the closed red side of the last column, as in Section 3 of 641, a selected end separates the next two cells. This explains why a contact can stop before both rows. Each opened edge can therefore reach an old record in at most $s$ steps on its real run, without a third real face. The operation is permitted by 655.

**Intervals.** A contact $[a,b)$ in aligned coordinates leaves exactly $[a+s,b-s)$, interpreted as empty when the right end is no larger than the left. This interval is inside both shortened rows. The remaining rows are unbroken, no contacts are joined, and each interior junction of a remaining contact still has all four pairings. The new graph is precisely $A_s$. Aligning along a path, list the intervals $[a_i,b_i)$ of all rows and all specified contacts. For opposite-side passage at each intermediate row we obtain
$$
           W(P)=[\max_i a_i,\min_i b_i),\qquad
           W_s(P)=[\max_i a_i+s,\min_i b_i-s).
$$
For same-side passage both are empty. Using only row intervals would overlook a contact ending early. These coordinates are local to a path, even on a surface with holes.

Each component with a row contact tree is a disk by gluing along the contacts, separating sectors meeting only at corners. Alternatively let $F$ count cells, $B,R$ paired blue and red units, and $v$ interior vertices with all four pairings. Rows and columns are segments. Thus
$$
                       (F-R)-(B-v)=(F-B)-(R-v).
$$
The left side counts rows less row contacts and is one per component. The right side counts columns less column contacts, so the connected column contact graph is a tree too, as in Lemma 2 of 328.

Common columns of two remaining rows pass along their unique path and are given by the shortened interval formula. By the comparison in Section 2 of 653 two intervals cross after shortening precisely when they crossed before and shared more than $2s$ units. Two crossing intersections inside one row are equivalent to three rows and three columns with exactly two opposite incidences missing, an induced domino. This criterion is invariant under transposition. The theorem follows from 655. $\square$

The two directions have different length thresholds. Vertical trimming changes the middle hull and keeps residual columns of length at least two. Temporary horizontal cuts allow rows or columns of length one.
