# 961　把对偶分表的全部层放在一起修剪

2026-12-23 · [小表给单端点](960_one_endpoint_from_a_smaller_table_and_one_from_the_parent.md#main) · [原平面分区](380_crossings_and_partitions_for_separated_affine_rows.md#cells) · [对偶分组](454_dual_cells_for_rows_with_disjoint_secant_intervals.md#main) · [两侧分散](954_simultaneous_power_spread_in_rows_and_pencils.md#main) · [English proof](#english)

<a id="main"></a>

## 1　原表和目标

取 $m^{3+o(1)}$ 个标号及 $m^{3+o(1)}$ 行的母表，每行 $m$ 项，行数至少是标号数。满足 380 定理 2 的割线区间条件。取母表的一张子关联表 $G$，允许删行、删点和单独删关联。两侧大小仍为 $m^{3+o(1)}$，各点各行的度为 $m^{1+o(1)}$，对所有点和行一致。给定 $G$ 上横坐标 $x_u$ 及行方向 $s_i$，要求对某个 $\omega>0$，行内任一长 $\omega$ 的横坐标区间、点束内任一长 $\omega$ 的斜率区间，都至多含 $m^{o(1)}$ 次关联。横坐标沿用母表，方向可另取。

一次连线使用一行的两个不同位置，要求横距至少 $\omega$。一次求交用过目标点的两条不同行，要求斜率差至少 $\omega$。这里先只决定读取次序，数值误差另计。

固定整数 $t\ge2$，设
$$
          \delta=1/(10^4t^2),\qquad s=m^{1/t},\qquad
          n_j=m/s^j\quad(0\le j<t).
$$
任意给一批至多 $m^{3-\delta}$ 个禁用标号。这些标号不能用作种子。

**定理 1。** 在母表上用 380 的原平面分块，参数 $s_0=\lfloor m^{1-\delta}\rfloor$，块数至多 $m^{2-2\delta+o(1)}$。从 $G$ 中去掉至多
$$
                         m^{4-\delta/2+o(1)}                       \tag{1}
$$
次关联后，余下标号都在块中，每个非空行块交的大小在 $m^{\delta/3}$ 和 $m^{3\delta}$ 之间。对每块 $D$，只要该块内至多
$$
                         m^{1/t+16t\delta}                        \tag{2}
$$
个不禁用的真实点，可用至多 $t-1$ 轮连线、求交读出本块全部剩余标号。每一处连线和求交都满足间距要求，且只用 $G$ 中真实存在的关联。

这里留出一个固定的幂次余量，以后可将缺失部分在固定轮数内补齐。指数中的 $o(1)$ 在固定 $t$ 下对全部禁用集一致。

<a id="primal"></a>

## 2　原平面和第一层行段

在母表上用 380 的分块，令 $D$ 也指块所处的连通开区域。按 [417 §3](417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#use) 用不经过标号的竖线分小块。各块至多有 $m^{1+2\delta+o(1)}$ 个标号，每块被至多 $m^{2+\delta+o(1)}$ 条母表延长折线穿过。

删掉禁用标号和抽样行上的标号涉及的 $G$ 关联。前者按最大度至多 $m^{4-\delta+o(1)}$ 次，后者按 380 每个抽样行至多损失 $m+J$ 次，其中 $J$ 是母表行数。总数仍至多 $m^{4-\delta+o(1)}$。

把母行在每块内余下的 $G$ 关联称为行段。非空行段至多 $m^{4-\delta+o(1)}$ 个，去掉少于 $m^{\delta/2}$ 项的行段最多损失 (1)。由共用标号的两行割线区间不交，任意标号对至多在一行中共现。故行段大小的平方和至多为总关联数加各块大小的平方和，至多 $m^{4+2\delta+o(1)}$。去掉大于 $m^{3\delta}$ 的行段至多损失 $m^{4-\delta+o(1)}$。

<a id="dual"></a>

## 3　逐层建立子表，行段不分叉

每块一张根表。每次从第 $j$ 层向第 $j+1$ 层，对该层每张表应用 454，参数 $\lceil s\rceil$。若表内标号数小于该值，原样传给一个子表。每行只保留分给同一子表的项，若留不到原来的一半就整行去掉。每步只处理还有至少两项的行。固定层数下，最初至少 $m^{\delta/2}$ 项，所以逐次减半后仍大于 $m^{\delta/3}$。每个存活的行段只有一条向下路径。删去的项在上层也不再使用。

第 $j$ 层的表数、每表大小和该层全部标号副本数上界依次为
$$
  \frac{m^{4-2\delta+o(1)}}{n_j^2},\qquad n_j m^{2\delta+o(1)},\qquad
  \frac{m^{4+o(1)}}{n_j}.                                           \tag{3}
$$
第一式每步多 $O(s^2)$ 倍，第二式每步除以 $s$ 再乘 $O(\log m)$，小表直接向下传也满足第二式，因为下一层 $n_{j+1}\ge s$。同一表在下一层的子表数不超过 $O(s^2)$。

若一表有 $b$ 个标号，当前总关联数至多 $b(b-1)$，因为各行不重对且行长至少二。由 454 定理 1 和推论 2，向下分表损失至多 $O(sb)$。第 $j$ 层损失至多 $m^{4+o(1)}s/n_j$，且使用这一步时 $j\le t-2$，故至多 $m^{4-1/t+o(1)}$。这样只对实际出现的副本计费，不把下一层有多少张表乘到前面去。

<a id="prune"></a>

## 4　同时修剪和读取

对每个仍存活的关联只记一次删除费。一旦删去，就从其根表至叶表的全部副本中同步去掉。反复执行以下两条操作，直至无法再删。

1. 如第 $j$ 层某表中一个标号的度非零但小于 $n_j m^{-\delta}$，在该表内删除这个标号所带的全部关联。
2. 如一条行段的剩余长度非零但小于 $m^{\delta/3}$，删除整条行段。

第一条每个位置至多执行一次，按 (3) 合计至多 $m^{4-\delta+o(1)}$。第二条按最初行段计，至多 $m^{4-2\delta/3+o(1)}$。即使不同层的操作相互触发，这两个预算也成立。若同一真实标号在同层另一个表有其他关联，不必一并删除。每个剩余行段在路径上各层的内容相同。所得总损失满足 (1)。

置 $H=m^{3\delta}$。对任一非叶表及其中任一剩余标号 $u$，把经过它的行段按方向排序。取最低和最高的各三分之一，取整向下。两份清单各至少有 $n_j/H$ 条，且跨清单斜率差至少 $\omega$，因为中间有远多于 $m^{o(1)}$ 项。每段去掉 $u$ 后取横坐标两端作 $v_i,w_i$，同样有横距至少 $\omega$。由 (3) 和修剪，960 引理 1 的全部条件满足。

从底层往上作 960 的构造。底层每表至多 $s m^{2\delta+o(1)}$ 个种子。每次上升至多取 $m^{15\delta+o(1)}$ 张子表和 $s m^{15\delta+o(1)}$ 个直接种子。共 $t-1$ 次，根表至多用 $s m^{(15(t-1)+2)\delta+o(1)}$ 个种子，得到 (2)。全程不使用禁用标号。$\square$

<a id="english"></a>

## English proof

Start with the parent arrangement of Note 380 and a subtable with both vertex counts $m^{3+o(1)}$, degrees $m^{1+o(1)}$, and subpower occupancy of intervals of length $\omega$ on rows and in pencils. Cut the parent at parameter $m^{1-\delta}$. The cells contain at most $m^{1+2\delta+o(1)}$ labels each and meet at most $m^{2+\delta+o(1)}$ extended rows each. Delete sampled and forbidden labels. Discard portions shorter than $m^{\delta/2}$ by counting nonempty row-cell pairs, and portions longer than $m^{3\delta}$ by counting pairs of labels. The total loss obeys (1).

Inside each cell apply Note 454 at parameter $\lceil s\rceil$ for $t-1$ levels. Every surviving portion follows a single path, losing at most half its labels per step. This gives (3). A table on $b$ labels has at most $b(b-1)$ incidences, so a split loses $O(sb)$ incidences. Summation gives at most $m^{4-1/t+o(1)}$ losses per split level.

Delete a flag throughout its path whenever its label has degree below $n_j m^{-\delta}$ in some level-$j$ copy, or its portion has size below $m^{\delta/3}$. Counting each label copy once by (3) and each original portion once bounds all cascades. Each surviving portion is identical throughout its path. Use the bottom and top thirds of each pencil, and on each row the extreme labels other than the target. All joins and meets are separated. Apply Note 960 with $H=m^{3\delta}$, paying at most $m^{15\delta+o(1)}$ child tables and $s m^{15\delta+o(1)}$ direct seeds per step. This yields (2) with $t-1$ rounds.
