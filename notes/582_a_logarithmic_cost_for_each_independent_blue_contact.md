# 582　每个独立蓝接触只付自己的对数

2026-12-18 · [English proof](#english) · [整排稀疏](581_thinning_red_seams_by_splitting_only_the_ends_of_blue_contacts.md#main) · [整条路径](329_reducing_the_logarithmic_charge_to_independent_cycles.md#through) · [圆盘](328_linear_roof_filling_on_quadrangulated_disks.md#schedule)

<a id="main"></a>

## 1　按权从大到小加入蓝接触

取 581 的曲面 $S$，$G$ 为行与蓝接触的多重图，$w_b$ 为蓝接触的内部红横穿数。令
$$
       h(t)=\beta_1\big(G[\{b:w_b>t\}]\big),
$$
其中保留全部行，只按条件保留边。对图的秩用独立回路数 $|E|-|V|+c$。

**定理 1。** 从整列到整行的拆并步数，加上首尾块数，可以做到
$$
                \boxed{O\left(P+\sum_{a\ge0} h(2^a)\right).}     \tag{1}
$$
若 $T$ 是按 $w_b$ 从大到小贪心加入边的生成森林，则 (1) 括号内的量同阶于
$$
                        P+\sum_{b\notin T}\log_2(2+w_b).          \tag{2}
$$
从而可以按**每一条**未进入森林的接触付费。两色也可互换，倒放所得操作即可。在 328 的高度条件下，同一费用界住四面体和各原列最后仿射片的总数。

事实上，每个前缀上的森林都是该前缀的生成森林，所以 $h(t)$ 恰为 $w_b>t$ 的落选边数。又 $e=O(P)$，因为每条接触有两个边界端点，每个边界小边端点只有常数个方向。这就给出 (2) 与 (1) 的比较。对数凹性及 $\sum_b w_b=O(F)$ 可恢复 329 的总面积估计，$F$ 为格数。

<a id="compress"></a>

## 2　先把行数收至回路数

每轮开始记周长为 $P_i$，行图秩为 $\beta_i$。先作以下整理，费用至多 $C P_i$，$C$ 为绝对常数。剩余曲面周长至多 $C P_i$，行与蓝接触的个数均为 $O(\beta_i)$。这一阶段不缩小剩余区的**横向**尺度。

交换 [329 第 2–3 节](329_reducing_the_logarithmic_charge_to_independent_cycles.md#trees) 的横竖。沿树与二核的接触开缝，按原边界付费。二核标出度至少三的行和每个纯圈的一行。度二路径中在同侧折返的行付另一侧露出长度，把路径切开，再取走只连一个标记行的树。每条剩余通路把全部接触区间对齐，取公共部分 $J$。按 329 式 (2)，两端不在 $J$ 中的长度由中间行暴露的部分支付。若 $J$ 为空，整条取走。否则沿 $J$ 的两端竖切，取走两侧，路径中间部分只留一只贯穿矩形。所取走的是盘，总周长和真正切开的小边数均为 $O(P_i)$。这一步只使用 329 的切缝计数，不用该篇最后的高度估计。

切开后处理盘用 328 的操作，若只给出分段的起终态，开头可从整列按段拆开，末尾把行段合回整行，费用仍按周长。对余下部分，**每只贯穿矩形把全部中间行暂作一行**。它的两个竖侧都是边界，两个横侧各自整段接在一个标记行上。它的每个小列一直从一条横侧通到另一条，故压成一行不改变整列起态。所有内部竖分隔保留。在压缩图中从整列走到整行后，沿隐去的蓝线把这只矩形拆回原行，每条一次。全体恢复费用至多原行数。开缝只需在开头补蓝拆，在末尾补红合，均按所开小边数计。于是整轮整理与恢复可以放在递归操作的两侧。每步在展开后仍沿原完整矩形作一次操作。

整理对行图的影响只有删去一些行和接触、缩短保留的接触，以及把度二路径中的连续行缩为一点。没有把同一行分给两个尚待递归的部分，也没有把一条旧接触变成两条待处理的接触。缩成一点的行在旧图中连成**一条路径**，即使这条路径的两个外邻恰是同一个标出行也成立。

<a id="random"></a>

## 3　周长的收缩与回路的存活

整理后按 581 以固定概率 $0<p<\min(1/4,1/(2C))$ 独立留下各红接触，下一轮处理所得曲面。若 $\beta_i=0$，本轮已全为盘，后面各量均取零。条件于本轮起态，由 581 式 (2) 得
$$
 \mathbb E[P_{i+1}\mid S_i]\le \tfrac12 P_i+C_p\beta_i,\qquad
 \mathbb E[\text{本轮费用}\mid S_i]\le C_p P_i.                   \tag{3}
$$
本轮费用含本轮最后的恢复，递归另计。这里要在每次抽样**之前**重新删树与压缩路径。否则 581 式 (2) 中的行数可很大。

以下全用原图的边名。任一时刻将被压缩的行按其旧路径展开，在各点内部保留这些路径边，在点之间只保留仍有接触的边。所得为原图的子图，回路秩与当前图相同。严格说，若一次又压缩了若干旧点，每个新点内是若干旧树与其间一条路径的并，仍是一棵树。展开后只需这个树性质，不要求它仍为简单路径。

给每条原边 $b$ 在轮首一个数 $W_i(b)$。作为点间可见边时，取当前蓝接触的内部横穿数。若已收到一点内，取该点所代表的**当前整行的内部红分隔数**。已经不在展开图中的边取零。初始 $W_0(b)=w_b$。

* 整理不增加这个数。可见接触只会缩短或消失，若被收进一点，则新行宽取自全部接触的公共部分。旧点内的边若进入更长的行串，公共部分也包含于它原有的横向范围。
* 稀疏时每条可见边的新权至多入选数。已收进一点的边按 581 第 3 节的整行估计。故 $\mathbb E W_i(b)\le p^i w_b$。
* 稀疏后，任何仍在展开图某个回路上的原边，在本轮整理完时权都至少为一。对可见边，需要至少两次入选才保得住接触。对点内的树边，回路必须经由该点的一条保留外接触进出，否则完全留在一棵树内。这条外接触在该行上至少有两个入选的内部交点。故该行在稀疏前至少有一个内部红分隔。

所以第 $i+1$ 轮展开图的回路中出现原边 $b$ 的概率至多 $\min(1,p^i w_b)$。这个论证同时处理了权为零的边，以及被压缩后仍在某个回路中的旧边。

<a id="sum"></a>

## 4　按边求和

第 $i+1$ 轮展开图先删掉不在任何回路上的边，再去掉 $w_b\le2^i$ 的边。首步不变秩，第二步每边至多降一，余图秩至多 $h(2^i)$。因此
$$
             \mathbb E\beta_{i+1}\le h(2^i)+e(2p)^i .            \tag{4}
$$
$\beta_0=O(P)$，且 $2p<1$。把 (3)、(4) 在有限前缀上求和，再取极限，得到
$$
                 \sum_i\mathbb E P_i=O\left(P+\sum_{i\ge0}h(2^i)\right).
$$
每个非空曲面周长至少一，故以概率一在有限步终止。总费用的期望有同样上界，取一份不超过期望的次序。最后倒放，用 [328 第 5 节](328_linear_roof_filling_on_quadrangulated_disks.md#geometry) 的四角上壳比较即得高度结论。压缩只用于选择操作，所有高度比较都在展开后的原网格上。$\square$

判据可直接用于任意一批方格曲面。若对每个整数 $i\ge0$ 都能删掉总权 $E_i$ 的蓝接触，令余图秩至多 $d_i$，则
$$
                      h(2^i)\le d_i+2^{-i}E_i .                  \tag{5}
$$
每个尺度可另选一批，无须嵌套。这里的图是**实际参与拆并的方格行图**。三维分室给出的真交段与桥的图有不同的顶点，不能直接当作该行图。

<a id="english"></a>

## English proof

In the setting of Note 581 let $h(t)$ be the cycle rank of the subgraph of the row graph $G$ on all vertices and just the blue contacts with $w_b>t$. The number of operations from full columns to full rows, including the initial and final block counts, is at most a constant times
$$
               P+\sum_{i\ge0}h(2^i)\asymp
               P+\sum_{b\notin T}\log_2(2+w_b).
$$
Here $T$ is a greedy spanning forest in nonincreasing weight order. Indeed its restriction spans each threshold subgraph, and $e=O(P)$ since each contact ends at boundary vertices of bounded valence. Reversing the operations gives the same bound for the filling and final pieces under the height hypotheses of Note 328. Either color may be used to obtain the bound.

**Preprocessing.** At the start of round $i$ write $P_i,\beta_i$ for perimeter and cycle rank. At cost $C P_i$ reduce to perimeter at most $C P_i$ and $O(\beta_i)$ rows and contacts, for an absolute $C$. Use Sections 2–3 of Note 329 with the directions exchanged. Open attachments of trees to the two-core, paying with their opposite exposed ends. Mark vertices of degree at least three and one per pure cycle. Cut both contacts of a degree-two row turning back on one side, paid by the other side, and discard the resulting trees. Along each through path align the contacts and take their common interval $J$. By (2) there the losses at the two ends are paid by exposed parts along the path. Open those losses and cut along the two vertical sides of the through rectangle. If $J$ is empty remove the entire intermediate path. The pieces taken away are disks of total perimeter $O(P_i)$ and the total length of all cuts is $O(P_i)$.

Use Note 328 on those disks, splitting initial columns and merging final rows as necessary to use full columns and rows. Temporarily make each through rectangle one row, retaining every vertical separator. Both vertical sides are exposed and each horizontal side is attached to a marked row. Each small column runs all the way through, so the initial columns are unchanged. Upon reaching full rows in the compressed problem, split the rectangle along its suppressed blue lines once each. Initial blue splits and final red merges across our cuts cost at most the total cut length. Thus the preprocessing and restoration can bracket the recursive operations. Every recursive step still uses complete old rectangles after expansion. The surviving row graph only loses vertices and edges, restricts contacts and contracts intermediate paths. No row is divided between surviving parts and no blue contact gives two surviving contacts.

**One round.** Following this preprocessing apply Note 581 with a fixed probability $0<p<\min(1/4,1/(2C))$. If no cycles remain one may simply solve all disks and pad subsequent rounds with zeros. Conditional on the input of the round,
$$
 \mathbb E[P_{i+1}\mid S_i]\le P_i/2+C_p\beta_i,\qquad
 \mathbb E[\text{round cost}\mid S_i]\le C_pP_i .
$$
Here the cost includes restoration, excluding recursion.

Expand all contracted row vertices inside the original graph. Each represents a tree, since each new contraction joins old trees along a path. Keep the original edges between vertices still in contact. The expanded graph is a subgraph of the original, of the current cycle rank. For each original edge $b$ let $W_i(b)$ be its current number of interior crossings if visible, the number of internal red separators of its current row if contracted inside a vertex, and zero if absent. Initially $W_0(b)=w_b$. Preprocessing never increases this number, since a through interval is contained in each participating row and contact. Sampling gives conditional expectation at most $p$ times the number just before sampling, using the full-row observation of Note 581 for contracted edges. Hence $\mathbb E W_i(b)\le p^i w_b$.

If $b$ lies on a cycle in the expansion of round $i+1$, its number just before sampling was at least one. For a visible edge this follows from the two required retained reds. A contracted tree edge on such a cycle needs some surviving contact incident to its row, since no cycle is contained in that tree. The contact required at least two retained interior crossings in the row. The probability of cycle participation is therefore at most $\min(1,p^i w_b)$.

**Summation.** Discard edges outside cycles and then remove all edges with original $w_b\le 2^i$. The rest has rank at most $h(2^i)$ and each of the latter deletions costs at most one unit of rank. Thus
$$
         \mathbb E\beta_{i+1}\le h(2^i)+e(2p)^i .
$$
Sum the perimeter recurrence over finite prefixes and pass to the limit, using $\beta_0=O(P)$ and $2p<1$. The sum of expected perimeters, and hence the expected cost, has the asserted bound. Every nonempty surface has positive perimeter, so termination is almost sure. Choose an outcome within the expectation. Apply the four-corner argument of Note 328 only after expanding all operations into the original grid.

In particular if deleting contacts of total weight $E_i$ leaves rank at most $d_i$, then $h(2^i)\le d_i+2^{-i}E_i$. Choices at different scales need not be nested. Applying this to spatial subdivisions requires the estimate for the actual row graph of the quadrangulation used for the operations. A graph of true creases linked by bridges is not automatically that graph.
