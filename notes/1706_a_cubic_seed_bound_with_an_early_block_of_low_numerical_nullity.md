# 1706　立方分母的种子界，以及起步子图的少量剩余方向

2026-12-26 UTC · 手册第 2 问 · [共同切分](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [子图生成](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#main) · [局部数值秩](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md#main) · [有限核验](../experiments/handbook_20261223/small_dense_sets_and_local_rank.py) · [应用](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 简单双向割线图 $H$ 有 $n$ 个顶点、$nd$ 条边，$d\ge2$，任一占顶点比例 $x$ 的集合至多含 $x^{11/10}$ 比例的边。写
$$
                        M=1+n/d^3,\qquad Z=\log_2(2n).
$$
按两邻居规则，可以选一个子图 $P$ 和其中 $S$ 个种子，先在 $P$ 内用 $h_0$ 轮生成 $P$ 的全部顶点，随后生成 $H$，总轮数 $h$ 满足
$$
                    S(1+h_0)\le CM,\qquad h\le CZ^4.                \tag{1}
$$
此外，若 $P\ne H$，对于 1695 定理中放在 $P$ 上的任意端点二元线性系统 $D$，在该定理的系数及行列式条件下，令 $B\ge2n$，有
$$
  \min\left\{S,\ \#\{\text{右奇异值}\le B^{-n^K}\text{ 的方向}\}\right\}
                              \le C M^{19/20} .                      \tag{2}
$$
包括右核。这里 $C,K$ 均为绝对常数。$P=H$ 时 $h=h_0$，不需要 (2)。

构造只需把**第一个完整生成的块**当作 $P$。若该块尺度大，种子数本身有节省。若尺度小，块中没有很小又很稠密的顶点集，故小奇异值方向不多。式 (2) 的指数有余量。

## 1　分层时允许一块提前结束

下文的对数取底二。取足够大的绝对常数 $t_0$，令 $t_{j+1}=t_j^{11/10}$。使用所有 $t_j<d$ 的层，上面另加一个根 $H$，根尺度改为 $d$。若 $d\le t_0$，取 $P=H$ 且全取即可。层 $j$ 的尺度简记作 $t$。在非根层写
$$
             a=t^{99/100},\quad b=t^{19/20},\quad
             \beta=t^{-1/4},\quad \lambda=(\log t)^{-3}.
$$

按 [1690 第 2 节](1690_a_single_logarithm_in_the_cubic_seed_bound_up_to_iterated_logs.md#main) 用 1652 在原图上一次切分，两侧各补到 $n$，两参数同取 $n^{1/3}t/d$，截尾参数为固定大常数加 $10j$。参数至少为一，由割线界 $d\lesssim n^{1/3}$ 及 $t_0$ 足够大可知。各级按本级及以上各级名字分组。切分损失至多 $nd/8$，因为非指数项之和为 $O(nd/t_0)$。单块顶点数和本层顶点副本总数分别至多
$$
                  C(j+1) M t^3,\qquad C(j+1)nd/t .                  \tag{3}
$$
根也满足这两个上界。切分时丢的边只影响根的子块，根本身使用原图。

从上到下，在已保留的父块内处理各个分组，断开割之前总先剥至最小度合格。先剥去度小于 $a$ 的点，空块跳过。以 $Q$ 记所得图，$v=|V(Q)|$。反复从余图取大小至多 $\beta v$、最小度至少 $b$ 的非空子图并移去它的全部顶点。用 $U$ 记已取顶点的并，检测的是 $Q$ 中与 $U$ 相接的边数。

* 一旦此边数达到 $v t^{3/4}$，保留整个 $Q$ 作为**终块**，记下所取的不交子图，到此停止向下分组。最后一次之前相接边数至少 $a|U|/2$，故当时 $|U|<2v t^{-24/100}$。最后一次再加至多 $\beta v$，得到
$$
                              |U|\le 3v t^{-24/100}.                \tag{4}
$$
* 若取不到而尚未达到门槛，永久删除 $U$。再剥去度小于 $a$ 的点，遇到下式失败的割便断开，重复剥离及断开直至稳定。体积是当前图中度数的和。割条件为
$$
       |\partial A|\ge\lambda\min(\operatorname{vol} A,
                                   \operatorname{vol} A^c).          \tag{5}
$$
所得非空块称为普通块。其顶点数改记为 $w$，最小度至少 $a$，且
$$
             |W|\le\beta w\quad\Longrightarrow\quad
                              e(W)\le b|W| .                        \tag{6}
$$
否则剥去度小于 $b$ 的点仍有非空子图，与取不到的条件矛盾。由 (6) 对 $\lfloor\beta w\rfloor$ 元随机子集取平均，普通块总体积至多 $C t^{6/5}w$。这里 $w\ge a$，所以 $\beta w$ 充分大。

核对总损失。额外断开只将一个顶点分到其中一侧，不增加按较粗名字计的副本界。所有剥离及未达到门槛时删除 $U$ 的费用，按 (3) 合计至多
$$
             Cnd\sum_j(j+1)(t_j^{-1/100}+t_j^{-1/4}).
$$
对每次断开按**顶点数较少**的一侧收费，(5) 失败保证每个边端付 $\lambda$ 即够。这一侧的顶点数至多为断开前的一半。对固定 $Q$，断开前已剥至最小度 $a$，且余块均大于 $\beta v$，否则已经有合格小图。所以每个边端被收费至多 $1+\log(1/\beta)$ 次，包括最后一次。各层断开合计损失至多 $Cnd\sum_j(\log t_j)^{-2}$。增大 $t_0$ 后，终块及最低层非终块合计至少保留 $nd/2$ 条边。

将终块和非空底块都标作可用。从下往上，若某普通块或根的可用直接子块至少保有其边的 $\rho_j=1/(20(j+1)^2)$ 比例，也标作可用。根必可用，否则按所保留各边向上首次遇到的不可用块计，它们合计至多 $nd\sum_j\rho_j<nd/2$。

## 2　向上只要求带回体积

根的最小度至少 $d$，因为可去掉单个顶点使用比例条件。对顶点数较少的一侧 $A$，写 $x=|A|/n\le1/2$，则跨边数至少 $nd(x-x^{11/10})\gtrsim d|A|$，而 $\operatorname{vol} A\le 2d|A|+|\partial A|$。故根也满足 (5)，此处 $t=d$，总体积为 $2nd$。

普通块或根有 $w$ 个顶点时，若已知体积至少
$$
                              k=8w/\lambda ,
$$
则 $O((\log t)^4)$ 轮内可使未知顶点数至多 $w t^{-4}$。确实，已知侧体积较小时，跨边数至少 $8w$。未知侧体积较小时，跨边数至少为未知点数的 $\lambda a\ge8$ 倍。终止在已知邻居不足两个的未知点上的跨边至多为未知点数。故每轮转移体积至少为较小体积的 $\lambda/2$ 倍。由总体积上界 $Ct^{6/5}w$，先增至一半，再将未知体积压至 $w t^{-4}$ 即可。此时已知体积至少 $w t^{3/4}$。根上再用 $O(Z/\lambda)$ 轮可令未知体积小于一。

规划时每个可用块只需带回本块顶点数乘 $t^{3/4}$ 的已知体积。终块由所取子图达到。普通块或根在第 $j\ge1$ 层时，记子层尺度为 $u=t_{j-1}$，有 $u\le t\le u^{11/10}$。

* 若有可用子块顶点数至少 $k/u^{3/4}$，只进入这一个。带回的体积在父块内不会减少，因此父块可以启动。
* 否则不再下行。在可用子块中取顶点不交的子图，直到顶点并在父块中体积至少 $k$。此前并的相接边数小于 $k<\rho_j |E(\text{父块})|/4$，由 $\rho_j\lambda a\gg1$。总能在删去该并后还有至少一半边的可用子块内剥到最小度 $u^{99/100}/4$，因为原子块最小度至少 $u^{99/100}$。所取子图总顶点数至多
$$
                        k/a+k/u^{3/4}\le 2k/u^{3/4}.                \tag{7}
$$
这些子图都可独立生成。

以下只用 [1701 定理末行](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#main) 的固定 $\epsilon=1/100$。最小度至少 $D$ 的 $v'$ 个顶点可以用 $C v'/D^{299/100}$ 个种子和 $O((\log(2D))^2)$ 轮全部生成。由 (3)、(4)，一个尺度 $u$ 的终块生成所取子图的种子费用至多
$$
             CM(j+1)u^{3-24/100-(19/20)(299/100)}
                     = CM(j+1)u^{-161/2000}.
$$
这里 $j$ 可取父层编号。若在父层用 (7)，费用至多
$$
       CM(j+1)(\log t)^3 u^{33/10-3/4-(99/100)(299/100)}.
$$
两个指数都严格小于 $-7/100$。

## 3　只补齐第一次的余点

若沿单个大子块走到普通底块，就以此块为 $P$，全取为种子，$S\le CM$，$h_0=0$。其余情形，$P$ 是终块的直接父块，或使用 (7) 的块。前节的子图都在 $P$ 内。以 $t$ 记 $P$ 的尺度，在达到 $k$ 后按第 2 节生成，预先把最后剩下的至多 $w t^{-4}$ 个顶点也加入种子。单调性保证清单仍然有效。由 (3) 这次补入至多 $CM(j+1)t^{-1}$ 个。故全部情形均有
$$
             S\le CM t^{-1/20},\qquad h_0\le C(\log t)^4 ,           \tag{8}
$$
常数允许吸收固定的 $t_0$。这里用了 $t\le u^{11/10}$ 和层号只按尺度的二重对数增长。此后每级只带回所需体积，无须再补点。各层对数的四次方沿链求和为 $O(Z^4)$，根的扫尾也在此限内。得到 (1)。

## 4　块内的小奇异值方向

若 $P$ 为普通块，仍记 $w=|V(P)|$。取右奇异值至多 $B^{-n^K}$ 的方向所张子空间。先完全照 [1695 第 1 节](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md#main) 取正则副本、限制复制并平衡系数。副本数 $N\le2w$，共同度数 $a/8<g\le a/4$（取二次幂），映射单射，维数不变。副本边单射投回，所以任一至多 $\beta w$ 个副本仍满足 (6)。这里可以放宽 $g$ 的下端常数到 $1/16$ 以容许取整。

对平衡后的单位向量 $z$，令 $h_i=\|z_i\|^2/g$。由 1695 第 2 节取 $\delta=1/2$，每个 $h_i\ge N^{-8}$ 的顶点至少有 $g/16$ 个邻居满足 $h_j\ge h_i/4$。其中残差估计可统一使用 $B^{-n^K}$，增大绝对 $K$ 即可。所有副本不能都落在 (6) 的大小范围内，否则 $g/2\le b$，矛盾。因此 $N>\beta w$。

写 $h_*=\max h_i$，$U_l=\{i:h_i\ge4^{-l}h_*\}$。只要 $|U_{l+1}|\le\beta w$，即有
$$
                b |U_{l+1}|\ge g |U_l|/32,\qquad
                  |U_{l+1}|\ge t^{1/50}|U_l|.
$$
故至多 $L=1+\lceil 50\log w/\log t\rceil$ 步就有超过 $\beta w$ 个副本。沿途 $4^L\le16 w^{1/8}$，且 $h_*\ge1/(Ng)$，$N>\beta w$，$w\ge a$，故上述门槛始终大于 $N^{-8}$。由能量和为一得
$$
              \max_i\|z_i\|^2\le 4^L/(\beta w).
$$
每个分量映射的秩至多二，将 Hilbert–Schmidt 范数平方求和得维数至多 $C w^{1/8}t^{1/4}$。若 $t\le M$，代入 (3) 即至多 $CM^{19/20}$。若 $t>M$，直接用 (8) 中的种子界。故 (2) 成立。$\square$

<a id="english"></a>

## A cubic seed bound with an early block of low numerical nullity

**Theorem.** Let $H$ be a simple two-sided secant graph as in [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english), with $n$ vertices and $nd$ edges, $d\ge2$. Assume any fraction $x$ of the vertices spans at most a fraction $x^{11/10}$ of the edges. Set $M=1+n/d^3$ and $Z=\log_2(2n)$. Under simultaneous activation by two known neighbors, there is a subgraph $P$ with $S$ seeds which generate $P$ inside itself in $h_0$ rounds and then generate all of $H$ in $h$ rounds overall, where
$$
                  S(1+h_0)\le CM,\qquad h\le CZ^4.
$$
If $P\ne H$, put any two-coordinate endpoint system $D$ satisfying the coefficient and determinant hypotheses of [1695](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md#english) on $P$, with $B\ge2n$. Write $r_0$ for the number of right singular directions at values at most $B^{-n^K}$, including the right kernel. Then
$$
                            \min(S,r_0)\le CM^{19/20}.
$$
Here $C,K$ are absolute. If $P=H$, take $h=h_0$.

### 1. Blocks that can stop early

Use base two logarithms. Start with a sufficiently large absolute $t_0$ and use $t_{j+1}=t_j^{11/10}$ as long as the scale is strictly below $d$, then append the root $H$ of scale $d$. If $d\le t_0$ take all vertices as seeds. At a nonroot level $j$ of scale $t$ put
$$
       a=t^{99/100},\qquad b=t^{19/20},\qquad
       \beta=t^{-1/4},\qquad \lambda=(\log t)^{-3}.
$$
Apply 1652 once to the whole graph with both sides padded to $n$ and both parameters $n^{1/3}t/d$. These parameters are at least one by the secant bound. Use a large fixed truncation constant plus $10j$. Group by all block names at this and coarser levels. As in [1690, Section 2](1690_a_single_logarithm_in_the_cubic_seed_bound_up_to_iterated_logs.md#english), the partition loss is at most $nd/8$, since the nonexponential part is $O(nd/t_0)$. The size of an individual block and the sum of sizes at level $j$ are bounded respectively by
$$
                   C(j+1) M t^3,\qquad C(j+1)nd/t .                  \tag{9}
$$
The root retains the original edges for its own use.

Work from the top down within the surviving parent blocks. Peel vertices of degree below $a$ in a group, ignoring empty results. Call the resulting graph $Q$ and write $v=|V(Q)|$. Repeatedly take a nonempty subgraph of the remainder of size at most $\beta v$ and minimum degree at least $b$, removing its vertices. Let $U$ be the union of all vertices taken.

* If the number of edges of $Q$ incident to $U$ reaches $v t^{3/4}$, save all of $Q$ as a terminal block with the list of disjoint subgraphs and stop descending there. Before the last choice the incident count is at least $a|U|/2$ and below the threshold. Adding at most $\beta v$ more vertices gives $|U|\le 3v t^{-24/100}$.
* If no further choice is possible before that threshold, permanently remove $U$. Peel below $a$ and split any cut failing
$$
        |\partial A|\ge\lambda\min(\operatorname{vol} A,
                                       \operatorname{vol} A^c).
$$
Volume is the current sum of degrees. Finish peeling before each split. Call the final nonempty pieces ordinary blocks. With $w$ the size of such a block, it satisfies
$$
                 e(W)\le b|W|\qquad (|W|\le\beta w).                 \tag{10}
$$
Otherwise peeling below $b$ would give another eligible set. Averaging over subsets of size $\lfloor\beta w\rfloor$ bounds total volume by $Ct^{6/5}w$, since $w\ge a$.

The additional splits never allocate one vertex to both pieces, so the copy count is still bounded by (9). All peeling and permanent removals of $U$ cost at most $Cnd\sum_j(j+1)(t_j^{-1/100}+t_j^{-1/4})$. Charge each failed cut to the side smaller by vertex count. Charging $\lambda$ to each edge end there suffices. Its vertex count is at most half the previous size. Before a split the current piece has minimum degree at least $a$ and size above $\beta v$, by the stopping rule for small subgraphs. Thus each end pays at most $1+\log(1/\beta)$ times within $Q$. The total splitting loss is at most $Cnd\sum_j(\log t_j)^{-2}$. For large $t_0$, terminal blocks and ordinary bottom blocks retain at least $nd/2$ edges together.

Declare all such leaves usable. Moving upwards, declare a parent usable if its usable children retain at least a fraction $\rho_j=1/(20(j+1)^2)$ of its edges. The root is usable. Otherwise charge each surviving leaf edge to the first unusable ancestor, bounding their total by $nd\sum_j \rho_j<nd/2$.

### 2. Passing volume up the chain

The root has minimum degree at least $d$ by deleting one vertex in the hypothesis. For a side $A$ with $x=|A|/n\le1/2$, there are at least $nd(x-x^{11/10})\gtrsim d|A|$ crossing edges and its volume is at most $2d|A|+|\partial A|$. This gives the same cut bound with $t=d$, and its total volume is $2nd$.

In an ordinary block or the root of size $w$, known volume $k=8w/\lambda$ suffices to leave at most $w t^{-4}$ unknown vertices within $O((\log t)^4)$ rounds. When known volume is the smaller, the boundary has at least $8w$ edges. Otherwise it has at least $\lambda a\ge8$ times as many edges as there are unknown vertices. At most one edge per unknown vertex fails to contribute to an update. Each round thus transfers at least $\lambda/2$ times the smaller volume. Use the total volume bound $Ct^{6/5}w$ to reach half and then push unknown volume below $w t^{-4}$. Known volume now exceeds $w t^{3/4}$. At the root a further $O(Z/\lambda)$ rounds suffice for completion.

Each usable block need only return known volume at least its size times $t^{3/4}$. A terminal block does this by generating the subgraphs on its list. In an ordinary parent or root of level $j\ge1$, let $u=t_{j-1}$, so $u\le t\le u^{11/10}$. If there is a usable child of size at least $k/u^{3/4}$, descend only there. The volume returned cannot decrease in the parent, so this suffices to start the parent.

Otherwise stop descending. Collect disjoint subgraphs from usable children until their union has parent volume at least $k$. Before reaching that volume, fewer than $k<\rho_j |E(\text{parent})|/4$ edges meet the union, by $\rho_j\lambda a\gg1$. Some usable child retains at least half of its edges off the union. Peel there to minimum degree $u^{99/100}/4$, which is possible by the original minimum degree of that child. The total size of the subgraphs taken is at most $k/a+k/u^{3/4}\le2k/u^{3/4}$ by the size of the last choice.

Use the last line of [1701](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#english) with $\epsilon=1/100$. For minimum degree $D$ on $v'$ vertices it takes at most $C v'/D^{299/100}$ seeds and $O((\log(2D))^2)$ rounds. Generate the selected graphs in parallel. At a terminal child the cost is at most
$$
          CM(j+1)u^{3-24/100-(19/20)(299/100)} .
$$
For the alternative with small children the cost is at most
$$
          CM(j+1)(\log t)^3 u^{33/10-3/4-(99/100)(299/100)} .
$$
Both exponents are below $-7/100$.

### 3. Complete just the first block

If the chain reaches an ordinary bottom block take that block as $P$ and seed it entirely. Otherwise take as $P$ the immediate parent of the chosen terminal block, or the block using the small children. All initial subgraphs lie in $P$. With $t$ its scale, after reaching $k$ and running the growth above, add the remaining at most $w t^{-4}$ vertices to the original seed set. This works by monotonicity. They cost at most $CM(j+1)t^{-1}$. In all cases, with an absolute constant allowed to depend on the fixed $t_0$,
$$
                  S\le CM t^{-1/20},\qquad h_0\le C(\log t)^4 .
$$
Here $t\le u^{11/10}$ and the level number grows only as a double logarithm. At later levels just return the required volume and add no seeds. The fourth powers of the logarithms sum to $O(Z^4)$, including the final work at the root. This proves (1).

### 4. Directions of small singular value

For an ordinary $P$ of size $w$ apply the regularization, copying and coefficient balancing of 1695, Section 1, to the indicated subspace. There are $N\le2w$ copies with common degree $a/16<g\le a/4$, and the map is injective. The edges project injectively, so (10) holds for any set of at most $\beta w$ copies. In particular $N>\beta w$ since $g/2>b$.

For a unit vector $z$ of the transformed subspace write $h_i=\|z_i\|^2/g$. By 1695, Section 2, with $\delta=1/2$, each $h_i\ge N^{-8}$ has at least $g/16$ neighbors with $h_j\ge h_i/4$. Increasing the absolute $K$ makes the initial error bound sufficient for all these estimates. Let $h_*=\max h_i$ and $U_l=\{i:h_i\ge4^{-l}h_*\}$. As long as $|U_{l+1}|\le\beta w$ we have
$$
                b |U_{l+1}|\ge g |U_l|/32,\qquad
                |U_{l+1}|\ge t^{1/50}|U_l|.
$$
Thus $L=1+\lceil50\log w/\log t\rceil$ steps suffice to exceed $\beta w$. Indeed $4^L\le16w^{1/8}$, $h_*\ge1/(Ng)$, $N>\beta w$ and $w\ge a$, so all thresholds used exceed $N^{-8}$. Unit total energy gives $\max_i\|z_i\|^2\le4^L/(\beta w)$. Each coordinate block has rank at most two. Summing squared Hilbert–Schmidt norms bounds the dimension by $Cw^{1/8}t^{1/4}$. For $t\le M$ equation (9) gives at most $CM^{19/20}$. For $t>M$ use the seed count directly. This proves (2). $\square$
