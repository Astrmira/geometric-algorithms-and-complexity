# 808　行片的继承链与旁边各项的归并

2026-12-19 · [English proof](#english) · [行片](807_row_sweeps_from_red_contacts_in_a_column_tree.md#tree) · [同墙读法](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#axis) · [宽度读法](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [下部](804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#main)

<a id="main"></a>

## 1　把继承同一端的节点连成链

使用 807 第 3 节的区间树。根和相对母区间两端都缩进的节点称为独立节点。其余节点恰继承一端。下端继承的节点沿继承下端的孩子接起来，上端继承者同样作。于是它们分成若干极大链。每个独立节点单独处理。所有单位按子树先于母节点的次序处理，把同一链当作一个单位。

写下端继承的一条链，顺序是从最外边倒回基边。各节点依次为 $1,\ldots,k$，相应的列块是 $P_i$，区间为 $[s,d_i)$，令
$$
    X_i=P_i\cdots P_k X_{k+1},\qquad d_0=s+1.
$$
这里列的书写顺序从外向内，$X_{k+1}$ 是链顶的母节点到基边的列串，非空。$u_i$ 是 $P_i$ 中最靠近基边的一列。它的实际上端为 $d_i$。从最外节点的下端项走出的一行必直接终止，否则仍有继承同一下端的孩子。因此这项是真实的单行 $[s,d_0)$，其外侧单格给出 $d_0$ 端线，在最外节点只有一行时也如此。$d_0\le d_1<\cdots<d_k$。

链顶的母节点在 $s$ 处有以下见证。若为独立节点，用其首列或在根时用基边的任一合格岸。否则它继承上端，$s$ 正是其首列实际下端。见证在 $X_{k+1}$ 内或紧邻基边，覆盖直到 $d_k$。这样的见证只按链取一次。每道记录在所有链顶和独立节点中只用有界次，因为一节点每端至多有一个紧贴该端的孩子。来自基边对岸时，同一列一侧一端只能给紧邻的那一行所属基边使用。

<a id="groups"></a>

## 2　每个节点只先处理不再继承的部分

独立节点 $A$ 取全部项。在链上，节点 $i$ 去掉继承下端的第一项，在最外节点去掉上述终止行。余下的项在 $X_i$ 上恰好铺满 $[d_{i-1},d_i)$。若为空就略去。上端继承链反向。以下对这些列表按项数平衡二分，再自下而上跨蓝线合并。输入叶是终止行的真图，或孩子处理完所交回的四角图。每个节点的合并始终在一份固定宽度 $X_A$ 上。链上最后得到
$$
                F_i=V_{X_i}(d_{i-1},d_i).
$$

**引理 1。** 对上述各列表的二叉树中全部图 $V$，含叶、根及单项列表，记 $x(V)$ 为相应闭层的原边费。有
$$
         \mathbb E\sum_V e^{c(x(V)+\omega(V))}=O(N).             \tag{1}
$$
上端继承链和下端继承链一起计。此处只计这些实际列表中的图，不计把继承项也并回去时可能反复出现的整节点图。

**证明。** 在 $P_A$ 的最外侧称一个端点为内分点，若它是原节点相邻项的公共分界。按 807，它在对岸为实际端线，沿对岸整排覆盖所用区间。链上去掉一项以后，留下的新端点也是这种内分点。其余可能用到的端点都是本节点首列 $u$ 的真实端线，或在根时为基边对岸的真实端线。后者的见证在整段的紧邻排，见 641。全都符合 710。

按二叉节点所含项数在 $[2^j,2^{j+1})$ 分档。原列表总项数期望 $O(N)$，每档节点数期望 $O(2^{-j}N)$。一项或一个实际分界在同一列表同一档用有界次。固定最外侧原列只属于一个 $P_A$，故在相同的实际墙侧区间上同档重数有界。内分点的对岸记录也按空间点和扇区只用常数次。

* 两头均为内分点时，按 806 第 3 节同侧读取。故逐档原边费有期望 $O(N)$ 的指数和。
* 只有一头为内分点时，从它在最外侧的记录向基边走，经过 $P_A$ 至首列 $u$，读另一端。若根用 $D_0$，再经过共墙读 $D_0$。所读列含有从内分点朝该端的第一行，符合 806 定理 2 的宽度读法。令 $H$ 为这条首列的一侧或基边，原边费只需起步价格及 $C\log(3+|P_A|)$。
* 两头均不是内分点时，必为独立节点的整个区间，两条蓝端都在首列朝基边的一侧有实际记录，含对岸。用 806 第 3 节。

每档中第二种图在每个列表至多常数份。$\sum_A |P_A|$ 为非根原列总数，此处非根指整分支的原根列之外。因此 $e^{cC\log(3+|P_A|)}$ 在 $c$ 充分小时也有逐档期望 $O(N)$ 的和。用 710 加入两个端价和相应图权。将各项以凸性合并，逐档得较大指数的 $O(N)$ 上界。再将指数减半，与节点数用柯西不等式后按 $j$ 求和，得 (1)。$\square$

<a id="independent"></a>

## 3　归并费用及独立节点的交接

每次蓝并，按 629 式 (3)，遇到夹层的实际标签由两张旧图及目标闭层的原边名单支付。图为常数片，故 (1) 足以按 635 第 4 节切完这些夹层。独立节点再将整个区间的图按 $P_A$ 和前往基边的其余列红拆。前者的原边费用 804 的根，因其最大公共区间包含实际所用区间。后者若有，恰好是母节点列表中的一项，按 (1) 计算。确实若这项被母节点去掉，就应当继承一端，与独立节点的定义矛盾。

在 $P_A$ 内用 804 降到原列图。非根独立节点的首列已给两端，故区间就是最大公共区间。根若有一端或两端人为截短，截短端来自基边对岸，正好可用 804 带接口的版本，临时图由红拆的旧图和目标原边费支付。根在这里指行片的根。由 803、804、(1)，总费用的期望为 $O(N)$。余下须说明的是整条继承链如何接回其所辖各项并交给链顶的母节点。

<a id="english"></a>

## English proof

### 1. Chains inheriting the same endpoint

Use the interval tree in Section 3 of 807. Call its root and every node losing both parent endpoints independent nodes. Each other node inherits exactly one endpoint. Link lower-inheriting nodes through the child inheriting the lower endpoint, and similarly for upper inheritance. This partitions them into maximal chains. Process the resulting units after all descendant units, treating each independent node separately.

List a lower-inheriting chain from the outside back toward the base as $1,\ldots,k$. Its blocks $P_i$ carry intervals $[s,d_i)$. Write
$$
 X_i=P_i\cdots P_k X_{k+1},\qquad d_0=s+1.
$$
Columns are displayed from outside to inside. The string $X_{k+1}$ from the chain top's parent to the base is nonempty. The column $u_i$ closest to the base in $P_i$ has actual upper endpoint $d_i$. The lowest item of the outermost node must terminate, since otherwise the chain continues. It is the single true row $[s,d_0)$, with $d_0$ supplied by its opposite singleton even for a one-row node. We have $d_0\le d_1<\cdots<d_k$.

At $s$ use the first column of the chain top's parent, or either eligible bank of the base for a root parent. Indeed a nonindependent parent inherits the upper end, so $s$ is its actual new lower endpoint. The witness is in $X_{k+1}$ or immediately across the base and covers through $d_k$. We use it once per chain. Incidence over chains and independent nodes is bounded since each end of a node has at most one child against it. An opposite base witness serves only the base containing the adjacent row of that column end on that side.

### 2. Merging the other items

Take every item at an independent node. At chain node $i$ omit the continuing lower item, or at the outermost node omit the terminating row just described. The remaining items fill precisely $[d_{i-1},d_i)$ on $X_i$. Skip empty lists. Reverse for upper inheritance. Bisect each list by item count, merging over blue folds from leaves to root. The leaves are true terminating rows or the four-corner graphs returned by children. All merges in one list use a fixed width $X_A$. A chain list yields $F_i=V_{X_i}(d_{i-1},d_i)$.

**Lemma 1.** For all graphs $V$ in these binary trees, including leaves, roots and singleton lists, write $x(V)$ for the edge cost of its layer. Then
$$
 \mathbb E\sum_V e^{c(x(V)+\omega(V))}=O(N)
$$
over both orientations. This counts just the stated lists. Full node graphs obtained by merging the inherited item back at every step are excluded.

**Proof.** An inner division on the outer wall of $P_A$ is a boundary between two original consecutive items. By 807 it is an actual terminal in the opposite run covering the required interval. The new endpoint left by omitting one item is also such a division. The other possible ends are actual terminals of the first column $u$ or, at the root, of the opposite base column. These meet the witness requirement of 710 by 641.

Bin binary nodes by item count in $[2^j,2^{j+1})$. The expected total list length is $O(N)$ and the expected bin size is $O(2^{-j}N)$. Each item or division occurs boundedly often in one list per bin. Each outermost column belongs to only one $P_A$, so the actual side intervals have bounded depth per bin. The opposite division records have bounded multiplicity by position and sector.

* For two inner divisions, Section 3 of 806 gives an expected $O(N)$ exponential sum for the edge costs in each bin.
* With one inner division, walk from it across $P_A$ to $u$ and read the other end. For a root using $D_0$, read across the shared wall into $D_0$. The indicated column contains the first row from the division toward that end. Use the width case of Theorem 2 of 806 with $H$ on the first column or the base. Charge the starting price plus $C\log(3+|P_A|)$.
* With neither endpoint an inner division we have the full interval of an independent node. Both ends are registered on the base-facing wall of the first column, allowing the opposite bank. Apply Section 3 of 806.

Only boundedly many graphs of the second type occur per list per bin. The sum of $|P_A|$ counts the original columns outside the component roots, so $e^{cC\log(3+|P_A|)}$ has expected sum $O(N)$ per bin for small $c$. Add endpoint prices and graph weights by 710 and combine by convexity. Halve the exponent and apply Cauchy–Schwarz with the bin size, then sum over $j$. $\square$

### 3. Cost of merging and the independent nodes

By (3) of 629 the two old graphs and the target edge list pay for contacts of each blue merge layer. Lemma 1 permits the bounded-facet cutting of Section 4 of 635. An independent node splits the full graph between $P_A$ and the remaining string toward the base. For $P_A$ use the root edge cost of 804 since the maximal common interval contains the one used. The other graph, if present, is an item on its parent's list, hence paid by Lemma 1. An omitted item would inherit an endpoint, contradicting independence.

Apply 804 within $P_A$. At a nonroot independent node both endpoints come from the first column, giving the maximal common interval. At the row-piece root any truncated endpoints come from the opposite base bank, so the additional starting option in 804 applies. The previous red split pays for the received graph by its parent graph and target edge list. By 803, 804 and Lemma 1 these steps cost an expected $O(N)$. The chain merges and their return to the top's parent remain.
