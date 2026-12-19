# 649　只在单列内部要求层流，全部非空交集仍给出一棵树

2026-12-19 · [English proof](#english) · [整列接触](328_linear_roof_filling_on_quadrangulated_disks.md#tree) · [全体列的行集层流](647_the_laminar_sets_of_maximal_rows_determine_both_ends_of_every_merger.md#sets)

<a id="main"></a>

## 1　把条件从全局挪到每一列

仍取整列接触图为树的一个分支。记列数 $w$、极大行数 $h$，每列 $D$ 经过的实际行标号集为 $I_D$。本篇只要求
$$
      \boxed{\quad\text{对每一列 }D,\quad
        \{I_D\cap I_E:E\text{ 为任意整列}\}\text{ 是层流族。}\quad}       \tag{1}
$$
空集可以不列。这里须检查远列，只看相邻接触不够。若对任意两列的行集已有 647 的全局层流性，显然满足 (1)。但两列分别经过第 $1$ 至 $5$ 行和第 $3$ 至 $7$ 行，沿第 $3$ 至 $5$ 行接合，也满足 (1)，却不满足 647。

列出所有列行集的非空交集，允许只取一列，再添入各单行集合并去掉重复，所得为 $\mathcal F$。按严格包含将相邻层连接，即当 $I\subsetneq J$ 且没有严格夹在两者之间的集合时连一条边，称 $J$ 是 $I$ 的父集，$I$ 是 $J$ 的孩子。**一个集合可以有多个父集。** 写
$$
             C(I)=\{D:I\subseteq I_D\},\qquad K(I)=C(I)\times I.
$$

**定理 1。** $\mathcal F$ 的上述无向图为树。每只 $K(I)$ 是矩形。对 $I$ 有两份分割。

* 非单行 $I$ 由孩子分成连续项，至少两项。
* $C(I)$ 由各父集 $J$ 的 $C(J)$ 以及每条满足 $I_D=I$ 的单独整列分成连续项。

把这两份分割中的总项数相加，得 $O(w+h)$。因此由整行出发，按集合大小递增，逐个节点作蓝并，再作红拆，把图交给所有父集，最后恰得到所有整列。

<a id="interval"></a>

## 2　为什么没有多出来的项

每条行在列接触树上是一条简单路径。经过两列 $D,E$ 的全部行，在 $D$ 中占一个连续区间。事实上沿唯一路径前进，每走一步就在已到达的连续区间里再与接触区间取交，并保持相邻次序。这也适用于不同分支在展开图上重叠的情形。

任何 $I\in\mathcal F$ 在含它的 $I_D$ 中连续。若 $I$ 为若干列行集的交，在 $D$ 内与这些列逐一取交，得到一批都有公共行的区间。由 (1) 它们嵌套，故 $I$ 也是其中之一。特别地，**所有包含于同一 $I_D$ 的集合仍成层流族**，添入单行不改变这项性质。$C(I)$ 是若干行路径的非空交集，形成一条路径。沿其全部接触，$I$ 连续直通，给出 647 意义的矩形。

固定非单行 $I$。孩子都在任取的一只 $I_D\supseteq I$ 中，故两两不交。每条行由单点集开始，向上总能走到 $I$ 的某个孩子。于是孩子给出第一份分割。固定一列 $D\in C(I)$。若 $I_D\ne I$，在 $I_D$ 内包含 $I$ 的严格超集排成一条链，最小者为唯一包含在 $I_D$ 内的父集。故分到 $D$ 的第二份项也唯一。各父集所分到的列成路径，证明第二份分割。

<a id="count"></a>

## 3　每道接触恰给一次红拆

记 $a_I$ 为父集个数，$c_I$ 为满足 $I_D=I$ 的整列数。在 $C(I)$ 的第二份分割里，相邻项之间有 $a_I+c_I-1$ 条分界。分界两边紧邻的列 $D,E$ 必有
$$
                          I_D\cap I_E=I .                      \tag{2}
$$
否则交集严格包含 $I$，两列会归给同一父集。反过来，一次相邻接触所用的行，恰为两列的行集交，因树上没有别的路。这份交集有自己的节点 $I$，在这个节点上两列不能同属一个父集项，故确为分界。由 (2) 只计一次。于是
$$
             \sum_{I\in\mathcal F}(a_I+c_I-1)=w-1,
             \qquad \sum_I a_I=|\mathcal F|-1 .                \tag{3}
$$
图连通。相邻两列的集合经其交集相连，每个节点又包含在某一列的集合中。由 (3) 得树。

从所有单行开始，按大小递增。节点 $I$ 的每个孩子在自己的红拆后留给它整个 $C(I)$ 宽度上的一块，恰与别的孩子拼成 $K(I)$。对单行用原来的极大行。蓝并后在第二份分割的项间红拆，含有父集的交出去，单独整列终结。每次都沿整边，内部不重叠，且按 629 只降不升。故总共恰有 $w-1$ 次红拆。初态 $h$ 块、终态 $w$ 块，蓝并恰有 $h-1$ 次。每个非单行至少蓝并一次，故 $|\mathcal F|\le2h-1$，两份分割总项数亦如所称。$\square$

<a id="ends"></a>

## 4　任取一个根，同时给两色指定不反复使用的一侧

给第 1 节的无向树任选一个根。这个定向只用来选边，不改变按包含的处理顺序。

**引理 2。** 对每个非单行节点 $I$ 可以在 $K(I)$ 选一条红侧，使每条原红小边按单岸最多被选一次。对每个需要红拆的节点，可以选一条蓝侧，使每条原蓝小边按单岸也最多被选一次。

**证明。** 若 $I$ 不是根，令 $J$ 为走向根的相邻节点。一个方向上 $I,J$ 的行区间严格嵌套，另一个方向上列路径反向嵌套。对红侧，选一端使两条路径**在该端不齐**，即公共行通过 $K(I)$ 该侧的位置并非 $K(J)$ 的同端位置。若路径相等，选任一端。对蓝侧则用行区间不齐的一端。根任取。次序可沿公共带比较，不依赖全局的左右命名。

固定一个红侧单位和本岸列 $D$ 及所在行 $\rho$。在 $D$ 中含 $\rho$ 的节点成一条全序链，连续两项是图中相邻节点。它们的列路径反向嵌套，均沿 $\rho$ 经过 $D$。以指定侧为一端的那些节点在链上连续，因该端不能退回。去掉不作蓝并的单行，仍为一路径或空。两相邻的非单行节点不能有相同列路径，因为每个非单行节点都是它所用全部列行集的交。在这条路径中，除离根最近的唯一节点外，朝根的下一步仍在路径中，必在指定端对齐，因而不会选择该端。故至多一次。

固定一条蓝小边及所属小格，照样沿含本格的链看。包含本行的行区间在指定端取到这条边的节点连续。相邻行集严格嵌套，因此即使某些节点没有红拆，也只有离根最近的节点可能选这条边。这就证明另一方向。$\square$

式 (1) 在组合上可以直接检测。它失败恰好需要一列 $D$、两列 $E,F$ 及三条经过 $D$ 的行，分别只去 $E$、两边都去、只去 $F$。由连续性，在 $D$ 上三行按这个次序排列或整体反向。中间那条行是一条简单路径。若从 $D$ 看 $E,F$ 同在一个方向，则它要先经过其中一列才能到另一列，两个交集嵌套。因此它们分居 $D$ 两侧。行列关联二部图在这六个顶点上恰为一个诱导多米诺图，即两个四圈共一边。

<a id="literature"></a>

## 5　与已有图论结果的关系

不添多余的单行集时，节点是行列关联二部图的极大完全二部子图，取行一岸的包含序。确实，另一岸恰是 $C(I)$，再取所有这些列的公共行就回到 $I$。新增的非闭单行只有一个父集，即该行经过各列之交，所以只是叶。由此可直接对照 Apollonio、Caramia 和 Franciosa 的 [On the Galois Lattice of Bipartite Distance Hereditary Graphs，定理 1](https://arxiv.org/pdf/1406.0154#page=3)。该文刻画了连通二部图上这张覆盖图何时是树。本篇为需要保留几何次序和两类单位边的应用给出直接数边证明。第 4 节的一次使用性质将用于同时控制合并和拆分的查表费用。

<a id="english"></a>

## English proof

Suppose the column contact multigraph is a tree. Write $w,h$ for the column and maximal row counts and $I_D$ for the actual rows traversing $D$. Require only that for every $D$ the intersections $I_D\cap I_E$ over **all** columns $E$ form a laminar family. This allows, for example, two columns on rows $1$ through $5$ and $3$ through $7$ sharing the middle three rows. Failure is exactly an induced domino in the row-column incidence graph. At a crossing of two intersections choose a row in each difference and one in the intersection. They and the three columns induce two four-cycles sharing an edge. Conversely a domino supplies these sets. The middle row is a simple path, so the two witness columns must be on opposite sides of $D$ lest the intersections be nested.

Take all nonempty intersections of one or more column sets and add the singleton rows, removing duplicates. Order the resulting $\mathcal F$ by inclusion. A parent is an immediate proper superset. Set $C(I)=\{D:I\subseteq I_D\}$ and $K(I)=C(I)\times I$.

**Theorem.** The undirected cover graph is a tree even though a node may have several parents. Each $K(I)$ is a rectangle. The children partition a nonsingleton $I$ into consecutive items, and the parent paths $C(J)$ and individual columns with $I_D=I$ partition $C(I)$ into consecutive items. The two partitions over all nodes have $O(w+h)$ items in total.

The common rows of two columns form an interval. Along the unique connecting path one successively restricts the current interval to a contact interval, preserving order. In a column $D$ containing $I$, intersect $I_D$ with each defining column of $I$. The resulting intervals contain $I$ and hence are nested. Their minimum is $I$. All members contained in $I_D$ are therefore laminar, including singletons. The common columns form a connected path, since maximal rows are simple paths. Consecutive rows traverse all of it, proving the rectangle property. Children partition by local laminarity and inclusion of the singletons. Each $D\in C(I)$ with $I_D\ne I$ has a unique least strict superset of $I$ inside $I_D$, hence belongs to just one parent item.

Write $a_I$ for the parent count and $c_I$ for the number of columns equal to $I$ in row set. The $a_I+c_I-1$ divisions along $C(I)$ have adjacent columns $D,E$ with $I_D\cap I_E=I$. A larger intersection would put them in one parent item. Conversely each original contact has as common rows exactly the rows crossing it since the tree has no other route. The contact is a division at that intersection and nowhere else. Hence
$$
                  \sum_I(a_I+c_I-1)=w-1,\qquad \sum_I a_I=|\mathcal F|-1.
$$
The cover graph is connected via the column sets and their intersections, proving the tree claim. Process nodes in increasing size. Each child supplies its block on $C(I)$ after its own red splits. A singleton starts as a true row. Merge across the child divisions and split between the parent or individual column items. There are exactly $w-1$ red splits and therefore $h-1$ blue mergers by the initial and final sizes. Each nonsingleton needs a merger, so $|\mathcal F|\le 2h-1$.

**Choice of sides.** Root this undirected tree arbitrarily, without changing processing order. For each nonsingleton choose a red end of $K(I)$ at which its path and that of the next node toward the root are not aligned. If the paths coincide, or at the root, choose either. For each node with a red split choose a blue side by the same rule for the two nested row intervals. Each original unit of the chosen color on a specified bank is used at most once.

Indeed fix one cell on a row $\rho$ in column $D$. Members contained in $I_D$ and containing $\rho$ form a saturated chain. Their column paths are nested in reverse order along $\rho$. Those ending at a prescribed red side of $D$ are consecutive in the chain, still a path after dropping a possible singleton. Distinct nonsingletons have distinct column paths since each is the intersection of the sets on its path. Except at the unique closest node to the root on this subpath, the next step to the root preserves that end and forces selection of the other one. For a blue end use the same argument with the nested row intervals, which are strictly nested even for singletons. Keep the whole subpath in this argument, including any nodes without a split. $\square$

Without the extra singletons these nodes are the maximal bicliques of the incidence graph ordered on the row side. A nonclosed singleton is an added leaf whose only parent is its closure. The general tree characterization for connected bipartite graphs is due to Apollonio, Caramia and Franciosa, [On the Galois Lattice of Bipartite Distance Hereditary Graphs, Theorem 1](https://arxiv.org/pdf/1406.0154#page=3). The direct count here also gives the ordered partitions and the two side choices needed for the geometric application.
