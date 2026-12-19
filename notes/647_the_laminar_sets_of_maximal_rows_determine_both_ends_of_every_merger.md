# 647　按极大行集合取包含树，一次确定每个合并块的两岸

2026-12-19 · [English proof](#english) · [列接触树](328_linear_roof_filling_on_quadrangulated_disks.md#tree) · [查表](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main) · [对岸弦](640_any_coarsening_of_the_selected_endpoints_on_one_red_side.md#one) · [单向列树](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#main) · [路径费](646_mixed_column_trees_with_an_explicit_charge_for_the_longest_path.md#main)

<a id="main"></a>

## 1　允许从同一组整列的两侧伸出分支

用 633 的整张长列曲面。极大行指跨红缝直通到两端为止的行，**以实际的行作标号**。即使两行在方格展开图中处于同一高度，只要没有直通就用不同标号。对每条长列 $D$，记
$$
                   I_D=\{\rho:\rho\text{ 为经过 }D\text{ 的极大行}\}.
$$
考虑满足以下两个条件的整个分支。

1. 以整列作节点，按极大连续红接触区间作边，得到树，重边不合并。在圆盘上由 328 自动成立。
2. $I_D$ 构成层流族，即有公共行的任两列，它们的行集合总有一个包含另一个。允许集合相等。

**定理 1。** 所有这样的分支上的余层连同中间凸包，可以用期望 $O(r^2+mp^3)$ 只四面体切完。开部两两不交，避开 $L$ 且遇原输入至多 $n/r$ 张。墙的方向、包含树深度以及各次缩短量都没有限制。

例如可在两条整侧贴合的等高列的左侧和右侧分别放置两棵单向列树，只要两岸使用的行区间合起来仍然层流。两边可以轮流缩进。直接将两树分开处理时，切断的红侧可能既不外露也不在直接墙上。这里不会在这道墙上分别起步。

<a id="sets"></a>

## 2　所有包含同一组行的列恰好排成一个矩形

添入每条极大行的单点集，去掉重复集，按包含作树。列接触图连通，相邻列有公共行，故只有一个最大集。每个非叶 $I$ 的孩子是互不相交且覆盖 $I$ 的极大真子集，至少两个。每个非叶至少有一列 $D$ 使 $I_D=I$。

对任一节点 $I$，令
$$
                C(I)=\{D:I\subseteq I_D\},\qquad
                K(I)=C(I)\times I .
$$
乘号表示只取这些行与列相遇的小格。

**引理 2。** $C(I)$ 是一条连续路径，$K(I)$ 是一个矩形。孩子在 $I$ 中为连续项。若父集为 $P$，则 $C(P)$ 是 $C(I)$ 的一个子段，其余两端恰好是所有满足 $I_D=I$ 的列，允许一端为空。

**证明。** 每条行沿列接触树不回头，因进入列后从相对侧穿出，不可能沿同一段接触折返。故是一条简单路径。共同经过若干路径的列构成连通子路径。取一条 $I_D=I$ 的列作起点。经过共同路径的每一段接触时，全部这些行都经过这一段，因树上的连接唯一路径。直通保留次序及连续性。故 $I$ 所占各列小段排成矩形，见 328 第 5 节。单点集用整条行即可。对孩子应用同一论证，所占各行也在父亲的每一列上连续。最后，严格包含 $I$ 的列集合必包含它的父集，反向也成立，得子段断言。$\square$

<a id="both"></a>

## 3　孩子的分界在两岸都有记录

**引理 3。** 在 $K(I)$ 的任一端过红侧向外看，每一条孩子间的分界都是对岸的选中端点。在 $I_D=I$ 的极端列一侧，上下两端也都是对岸的选中端点。

取一侧的极端列 $D$。按 641 第 3 节，对岸同一只格的同一排依次放着长列或被删的单格列。若某一内部分界没有被选中，贴着它的两条行在对岸经过同一条长列 $E$。$I_E$ 与 $I$ 交于至少两个不同的孩子。由层流性及孩子的极大性，$I_E\supseteq I$。于是 $E\in C(I)$，与极端性矛盾。

若 $I_D=I$，对岸长列只要与 $I$ 有公共行，按同样的极端性就必须是真子集。因此它不可能跨过 $I$ 的上端或下端。更具体地，若它沿对岸直侧越过端点，则多出的一行也经过 $D$ 才可能属于 $I$。它和 $D$ 之间只有这一段接触，最后那一行不由这段接触经过 $D$，在树上也无别路。两端因此都是所选端点。单格列的一端本来就选中。这证明引理。$\square$

<a id="algorithm"></a>

## 4　只让新列承担重复使用的横线

叶给出单条极大行并取真实高度。按包含树由下到上。处理非叶 $I$ 时，孩子已经各交来 $C(I)$ 全宽上属于自己的四角图。选一侧具有 $I_D=I$ 的极端列，称为主侧。这样的侧总存在，根两侧均可。

* 将各孩子按次序平衡二分，倒序作蓝并，得到 $V_{K(I)}$。
* 若有父集 $P$，沿 $C(P)$ 的边界作至多两次红拆。将 $C(P)\times I$ 的四角图递给父亲。两端剩下的组只含整列，按 635 做到终态。根将全宽直接分到整列。

令 $X$ 包含一次蓝并的闭层及新旧图，最后一次蓝并再含本节点随后的至多两次红拆。一个块在每个竖线上的高度顺序由 629 保证。按二分块的孩子数分二进档，每档中同一项的重数有常数界。

两张旧图在主侧的弦都由引理 3 给出。在同一档内，各主侧属于不同的整列，同一对岸的开段没有无界重复，故可用 640。蓝线位于 $I$ 端部时，用主侧整列的 633 式 (1)。若是内部分界，在全树中只可能作为这一个节点的内部孩子分界。事实上经过两条相邻行的这一小段，只在两行的最小公共祖先处第一次合并；同档内作为子块外缘的重数亦为常数。按局部扇区即可用 615 的真实交段估计。由 629 向旧图追溯，两个连续红拆也由这两张旧图支付。故每档
$$
                        \mathbb E\sum_X e^{c_0|G(X)|}=O(N).
$$

固定真面减半 $G$。用 641 的表，在主侧对岸读出下、中、上三条蓝线。**沿中间线到另一侧，那里也有一个记录**，见引理 3。它给出另一侧直线。这段走法只沿本次合并分界走，重数有界。若要从一头拆出新增整列，沿这头的一条外端蓝线，从外向内找到新增整列中最靠近 $C(P)$ 者的同一端点。只在这次拥有的整列上行走，最多从两头各走一次。另一侧若需要外端记录，则该侧确有新增整列，仍可从本侧对岸的中间点沿红侧读到该端点，见引理 3。各端点同时保留由 633 给出，所需标签数有常数界。

主侧及必要时另一侧的红线走法每档仍有界重，原因同第 3 节的对岸归属。没有新增整列的一端只取中点换轴，不在那条红侧上来回走。三条蓝线与两侧及拆线给出 $X$。每份读法只供应常数次，因为主侧中间点和局部方向给出撤掉的行分界。第 $j$ 档的期望块数为 $O(N2^{-j})$，所有孩子数之和不到行数两倍。用 639 得
$$
                           \mathbb E\sum_X e^{c\omega(X)}=O(N).
$$
各步按 635 第 4 节切割，最后用 631、635，证毕。$\square$

若两列行集交叠却互不包含，区间在两岸的分界可能交错。此时第 3 节的双端记录不能直接沿用。

<a id="english"></a>

## English proof

Use the long-column surface of 633. Label each maximal row across red seams by its actual identity, even when disjoint rows have the same coordinate in a development. Let $I_D$ be the set of rows through column $D$. Consider entire components in which the column contact multigraph of 328 is a tree and these sets form a laminar family. Thus intersecting sets are comparable and equal sets are allowed.

**Theorem.** The layers of all such components and the middle bodies have a cutting of expected size $O(r^2+mp^3)$ with disjoint open interiors avoiding $L$ and meeting at most $1/p$ original triangles each. The directions, depth and amounts of shrinkage are unrestricted. For instance the two sides can both branch from a full central strip when the combined intervals are laminar.

Add the singleton rows, remove duplicates and form the inclusion tree. There is a unique maximum by connectivity and common rows at every contact. The children of a nonleaf partition it into at least two parts. Each nonleaf $I$ occurs as $I_D$. Put
$$
                C(I)=\{D:I\subseteq I_D\},\qquad K(I)=C(I)\times I .
$$
A row is a simple path in the contact tree since it exits a column on the opposite side. The common columns of these paths form a connected path. Start at a column with set $I$. Every row of $I$ crosses every contact along the common path by uniqueness in a tree. Their consecutive order is preserved, so $K(I)$ is a rectangle by 328 §5. A singleton gives the full row. The same reasoning makes each child consecutive on the parent's columns. For parent $P$ of $I$, every proper superset of $I$ contains $P$. Thus $C(P)$ is a subpath of $C(I)$ and the remainders at its ends are precisely the new columns with row set $I$.

At either end of $K(I)$ the opposite bank has a selected endpoint at each internal division between children. Indeed the adjacent units are matched to one chain in the same opposite cell by 641 §3. Without a selected endpoint they continue in one long column $E$. Its row set meets two children and by laminarity and maximality must contain $I$, contradicting extremality. At an end where the extreme column $D$ itself has $I_D=I$, the two outside ends of $I$ are also selected on the opposite bank. A long opposite column meeting $I$ has row set properly contained in $I$. If it continued past either end, the extra row could not reach $D$ through that contact and the tree offers no other route. Deleted singletons already have both ends selected.

Process from the leaves up, starting with each true maximal row. At $I$ the children supply their four-corner graphs on the full width $C(I)$. Choose as primary an end with an extreme column of set $I$. Merge the children by balanced ordered bisection. For a nonroot use up to two red splits to return the graph on $C(P)\times I$ to the parent. Apply 635 to the remaining groups of full columns, including the whole width at the root.

Include in $X$ the closed step of a binary merger with its old and new graphs, and in the final merger the up to two subsequent splits. Classify by the dyadic size of the item group. In each class the primary chords of the two old graphs have bounded depth on opposite chain sides and use selected ends. Primary columns belong to distinct nodes. Apply 640. For blue sides on the ends of $I$ use 633 (1) on the primary column. For internal divisions the adjacent rows first merge at their unique least common ancestor. The divisions, also used as outer lines of subblocks, have bounded local depth per class and use 615. By 629 both splits trace back to the two old graphs. This gives $\mathbb E\sum_X e^{c_0|G(X)|}=O(N)$ per class.

Thin $G$ as in 641 and read the bottom, merger and top lines on the primary opposite chain. Follow the merger line to the opposite end, which also has a record. This locates both supporting sides. For each end having new columns to split off, walk along an outside blue line as far as the final new column next to $C(P)$, taking its terminal there. This stays on new columns only. If needed the secondary end also has the outside terminal and the merger point on the opposite chain, since it then has new columns. These constantly many retentions use 633. Red walks have bounded depth per class on the ends with new columns. At an end without new columns only the merger point is used. Each merger division is removed once and the new columns at each end belong to a single node. Thus the blue walks have bounded depth too. The lines and split positions determine $X$ with bounded multiplicity by the primary merger point and local side. The class counts have expectation $O(N2^{-j})$ since the sum of child counts is less than twice the row count. Apply 639 to obtain $\mathbb E\sum_X e^{c\omega(X)}=O(N)$. Finish by 635 §4 and 631. $\square$

When row sets overlap without containment the two end partitions can interleave. In that case the common division record used here need not exist.
