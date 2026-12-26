# 1686　双向割线图上按平均度的三次方计算生成成本

2026-12-26 UTC · 手册第 2 问 · [同时切分](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [此前的密度多项式界](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) · [割边及生成核验](../experiments/handbook_20261223/secant_seed_cost.py) · [English proof](#english)

<a id="main"></a>

在简单二分图上，从一批已知顶点出发，每轮同时加入有至少两个已知邻居的顶点。只计出发时给的顶点，称为种子。双向割线表示的定义见 1652 第 1 节。它对子图封闭。本文用到的单尺度推论如下。

**切分。** 两侧各至多 $v$ 个顶点，$1\le r\le v^{1/3}$。至多 $C r^4$ 个块可保留除 $C r v+|E|/8$ 条以外的边，每块两侧合计至多 $C v/r^3$ 个顶点。确实，补孤点至两侧各 $v$ 个，在 1652 定理 1 取 $a=m=v^{1/3}$，两参数同取 $v^{1/3}/r$，取足够大的固定截尾参数即可。

## 1　可只用一个子图，也可在扩张图上生成全部顶点

**定理 1。** 图有 $n$ 个顶点、至少 $nd$ 条边，$d>0$，置 $Z=\log_2(2n)$。存在非空诱导子图 $H$，记 $v=|H|$，有 $|E(H)|\ge vd/2$，可在其中用
$$
                S\le C\frac{v}{d^3} Z^C                              \tag{1}
$$
个种子在 $O(Z^3)$ 轮内生成整个 $H$。这里 $C$ 绝对。若原图每个顶点集占比 $x$ 时其内部边占比至多 $x^{1+1/Z}$，可取 $H$ 为原图。

**要点。** 在多次切分中，下一层只需有足够多的已知顶点引起整图增长。为此在尚未使用的顶点上反复找子块。子块即使自行缩到很小的稠密部分，其种子花费也按照这个缩小后的大小计。

### 1.1　扩张和门槛

在原图以及下文的递归输入中共用初始的 $Z$。递归输入顶点数 $n'\le n$、边数至少 $n'd'$。取 $\sigma=1/Z$，在所有非空顶点集上最大化内部边数除以顶点数的 $1+\sigma$ 次方，取所得诱导图为 $H$。写 $D=|E(H)|/v$。则
$$
            D\ge d'(v/n')^\sigma\ge d'/2,\qquad
                    |E(H[A])|\le Dv(|A|/v)^{1+\sigma}.              \tag{2}
$$
若全图已满足所需条件，全图本身可取。去掉一个顶点可知最小度至少 $D$。当 $|A|\le v/2$，(2) 用于两侧给
$$
       e(A,A^c)\ge D|A|(1-2^{-\sigma})\ge D|A|/(2Z).               \tag{3}
$$
这里的两侧指割的两侧。记体积为顶点度数之和，割的较小顶点数一侧的体积至多 $2D|A|+e(A,A^c)$。故割边数至少为两侧较小体积的 $1/(5Z)$。

设 $d'\ge C_0 Z^2$，其中 $C_0$ 足够大。取
$$
                       r=(d')^{1/6},\qquad k=v/r^3 .
$$
一旦已知至少 $k$ 个顶点，可在 $O(Z^2)$ 轮内生成整个 $H$。确实 $k\ge20Zv/D$ 且 $D\ge20Z$。若已知体积较小，割边数至少 $Dk/(5Z)\ge4v$。若未知体积较小，割边数至少为未知顶点数的四倍。两种情形下，终止于只有一个已知邻居的未知顶点的边合计不超过割边数的四分之一。因此每轮转移的体积至少为两侧较小体积的 $1/(10Z)$。先使已知体积增至一半，再使未知体积降至一以下，总体积小于 $n^2$，轮数如称。

### 1.2　只补到门槛，容许最后一块超出

仍在 $d'\ge C_0 Z^2$ 的情形，令 $U$ 初始为空。若 $U$ 加上从它出发**一轮**能生成的顶点已达 $k$，就停止选块。否则 $|U|<k\le v/8$。设这一轮后的集合为 $U^+$。从 $U$ 到 $H\setminus U^+$ 至多 $v$ 条边。其余与 $U$ 相接的边全在 $U^+$ 内，至多 $Dv/8$ 条。所以删去 $U$ 后至少还有 $Dv/2$ 条边。

在余图上用开头的切分，容量仍为 $v$。因 $r\le v^{1/3}$，且 $Crv\le Dv/8$（增大 $C_0$），有一块至少含 $c Dv/r^4$ 条边，顶点数至多 $C_1 v/r^3$。在这块上递归调用定理，传入的度数下界为
$$
                     d''=c_1d'/r=c_1(d')^{5/6},
                     \qquad 0<c_1<1
$$
且 $c_1$ 足够小。将返回的整个非空子图的顶点添到 $U$。下一次从删去新 $U$ 的图重新切分。因每次添入至少一个新顶点，必会停止。各返回集 $U_j$ 两两不交，合计
$$
                        \sum_j |U_j|\le (1+C_1)v/r^3 .              \tag{4}
$$
这些选择只用图。生成时各子图可同时开始，并行结束后做一轮到 $U^+$，再用第 1.1 节。并行不依赖任何尚未生成的坐标。

### 1.3　总成本

$d'<C_0 Z^2$ 时直接以全部 $v$ 个顶点为种子，至多为 $(v/(d')^3)C_0^3 Z^6$。其余情形，由 (4) 得
$$
                \sum_j \frac{|U_j|}{(d'')^3}
                      \le (1+C_1)c_1^{-3}\frac{v}{(d')^3}.          \tag{5}
$$
递归只跟随传入下界，哪怕块的实有密度远大于要求。因 $d''\le(d')^{5/6}$，深度至多 $O(1+\log Z)$，(5) 的固定倍数累乘仅为 $Z^{O(1)}$。每级再用 $O(Z^2)$ 轮。归纳即得 (1) 及轮数。$\square$

## 2　从一个小块返回原图

**定理 2。** 设图有双向割线表示，两侧数 $N,J=m^{3+o(1)}$，令 $I=(NJ)^{2/3}$，$0<\Delta\le1$，有至少 $\Delta I$ 条边。设任意两侧比例 $x,y$ 之间的边占比至多 $(xy)^{11/20}$。只要 $\Delta=m^{-o(1)}$，全图可用
$$
             S\le C\Delta^{-3}D_0^C,\quad h\le C(D_0^3+\ell),\quad
      D_0=\log(2/\Delta),\quad \ell=1+\log\log(4m)                \tag{6}
$$
个种子和轮数生成。常数绝对。两侧大小及密度中的 $o(1)$ 不要求有对数速度。

取 $T=(C_2/\Delta)^{1000}$，$C_2$ 是充分大的绝对常数。于是 $I T^{-0.01}$ 前乘所需绝对常数后仍可取在 $\Delta I/8$ 以内。对 1652 定理 1 取两参数同为 $s=T,T^{5/4},T^{(5/4)^2},\ldots$，不超过 $\min(I/N,I/J)$，截尾参数为充分大的固定数加十倍层号。各级按该级及更高级的块名元组分块。由该定理的可加副本界，逐级同时剥到最小度 $s^{0.99}$ 的损失合计 $O(I T^{-0.01})$。切分本身的指数尾至多用总边数八分之一，其余损失 $O(I/T)$。最底层副本数 $O(I/T)$，再剥到最小度 $c\Delta T$ 花费至多总边数八分之一，取 $c$ 足够小即可。各级单块两侧均至多 $s^{3.01}$ 个顶点，底层合计至多 $C T^3$。这里不必先把两侧改成一样大。

沿一条余边选出各级嵌套块。底层用定理 1，传入 $d=c\Delta T/2$，所得种子数至多 $C\Delta^{-3}(\log(2T))^C$。返回图的较大一侧至少有 $c'(\Delta T)^3$ 个顶点，因为若两侧合计为 $v$，则 $c\Delta T v/4\le O(v^{4/3}+v)$，这里用 [1303 的割线界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main)。故可从一侧带回至少 $T^{2.7}$ 个已知顶点。

回到父块用 [1653 第 3 节](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 的两轮计算。尺度 $s$ 下，已知同侧 $u\ge s^{2.16}$ 个。丢掉终止于只有一个已知邻居的顶点的至多 $s^{3.01}$ 条边后，用割线界得到至少 $c\sqrt u\,s^{1.485}$ 个可生成顶点。两轮依次超过 $s^{2.56},s^{2.7}$。最后一级大于 $\min(I/N,I/J)^{4/5}$，所以进入原图时同侧已知至少 $m^{2.16-o(1)}$ 个。

最后用原图的比例界。每个顶点度至少为本侧平均度的 $p_0=11/20$ 倍。已知一侧比例 $x\ge m^{-0.9}$ 时，至多 $m^{3+o(1)}$ 条边因已知邻居不足而无用，故对侧更新后比例 $y$ 满足 $(xy)^{p_0}\ge p_0 x/2$，即 $y\ge c x^{9/11}$。两侧达到固定正比例只用 $O(\ell)$ 轮。对两侧已知比例 $x,y$，没有跨越已知和未知的边所占比例至多 $(xy)^{p_0}+((1-x)(1-y))^{p_0}$。两侧已知均有正下界且至少一侧未知仍有固定正比例时，此式以固定余量小于一。去掉不足以更新的边后，比例界迫使至少一侧有固定增长。最后若较大的未知比例为 $z$，下一轮任一侧仍未知的比例 $w$ 满足 $(p_0/2)w\le(wz)^{p_0}$，由最小度扣去每个顶点至多一条边即得。故 $w\le C z^{11/9}$，从足够小的固定常数出发，$O(\ell)$ 轮后全部已知。总轮数满足 (6)。$\square$

<a id="english"></a>

# A cubic seed bound for two-sided secant incidence graphs

In each round add every vertex with at least two already known neighbors. Count only the initially known vertices as seeds. The two-sided secant property in [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) passes to subgraphs. We need one immediate consequence of its cutting theorem. If both classes have at most $v$ vertices and $1\le r\le v^{1/3}$, at most $Cr^4$ blocks retain all but at most $Crv+|E|/8$ edges, each block having at most $Cv/r^3$ vertices in total. Pad both classes to $v$, use both parameters $v^{1/3}/r$ and a sufficiently large constant truncation parameter.

**Theorem 1.** Given $n$ vertices and at least $nd$ edges, $d>0$, some induced nonempty subgraph on $v$ vertices has at least $vd/2$ edges and can be generated using $Cvd^{-3}Z^C$ seeds in $O(Z^3)$ rounds, where $Z=\log_2(2n)$. If each vertex set of fraction $x$ spans edge fraction at most $x^{1+1/Z}$, the entire graph can be used.

Keep the original $Z$ in every recursive call. For a call on $n'\le n$ vertices with at least $n'd'$ edges, maximize induced edge count divided by vertex count to the power $1+\sigma$ for $\sigma=1/Z$. Write $H$ for the maximizer, $v$ for its size and $D$ for its number of edges divided by $v$. Then (2) holds, since $(v/n')^\sigma\ge1/2$. In the stated special case the full graph is a maximizer. Deleting one vertex gives minimum degree at least $D$. Applying (2) to both sides of a cut gives (3) for its smaller side $A$, with $1-2^{-\sigma}\ge\sigma/2$. Volume means sum of degrees. The volume of $A$ is at most $2D|A|$ plus the cut size, so the cut contains at least $1/(5Z)$ times the smaller volume.

When $d'\ge C_0 Z^2$ for a sufficiently large constant, take $r=(d')^{1/6}$ and $k=v/r^3$. Once $k$ vertices are known, $O(Z^2)$ more rounds suffice. Indeed $k\ge20Zv/D$ and $D\ge20Z$. If the known volume is smaller there are at least $4v$ crossing edges. Otherwise there are at least four times the unknown vertex count. At most one quarter of these edges can end at unknown vertices having just one known neighbor. Each round transfers at least $1/(10Z)$ times the smaller volume. The known volume first grows to half the total, then the unknown volume decays below one, within the stated time since the total is below $n^2$.

Start with $U$ empty. Stop selecting blocks if $U^+$, the set obtained from $U$ by one round in $H$, has size at least $k$. Otherwise $|U|\le |U^+|<k\le v/8$. At most $v$ edges join $U$ to the complement of $U^+$. All other edges touching $U$ lie inside $U^+$, hence number at most $Dv/8$. Deleting $U$ therefore leaves at least $Dv/2$ edges. Apply the cutting consequence with capacity still $v$. Since $Crv\le Dv/8$ and $r\le v^{1/3}$, a block has at least $cDv/r^4$ edges and at most $C_1 v/r^3$ vertices. Recurse in this block with lower parameter $d''=c_1 d'/r$ for a small absolute $0<c_1<1$. Add the entire returned vertex set to $U$ and repeat in the new remainder. These nonempty returned sets are disjoint and the last overshoot gives (4). Selection only uses the graph. All returned pieces can be generated in parallel, followed by the one round to $U^+$ and the expansion just proved.

For $d'<C_0 Z^2$ take all $v$ vertices as seeds at cost at most $C_0^3Z^6 v/(d')^3$. Otherwise (4) implies (5). Each level multiplies the normalized cost by at most an absolute constant. The passed lower parameter drops to at most $(d')^{5/6}$, regardless of actual densities, so there are $O(1+\log Z)$ levels. The accumulated factor is $Z^{O(1)}$ and the time is $O(Z^3)$. This proves Theorem 1.

**Theorem 2.** If the two classes have sizes $N,J=m^{3+o(1)}$, there are at least $\Delta I$ edges with $I=(NJ)^{2/3}$, and rectangles of side fractions $x,y$ have edge fraction at most $(xy)^{11/20}$, then (6) holds for the full graph with absolute constants whenever $0<\Delta\le1$ and $\Delta=m^{-o(1)}$.

Use $T=(C_2/\Delta)^{1000}$ with a sufficiently large absolute constant $C_2$ and both parameters equal to $s=T,T^{5/4},\ldots$ up to $\min(I/N,I/J)$ in [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main). Truncation parameters start at a large constant and increase by ten per level. Group at each level by the current and all coarser names. By the additive copy bound the simultaneous pruning to minimum degree $s^{0.99}$ costs $O(I T^{-0.01})$. The cuts cost at most one eighth of the edges plus $O(I/T)$. The bottom has $O(I/T)$ vertex copies, so raising its minimum degree to $c\Delta T$ costs at most another eighth. Both block sizes are bounded by $s^{3.01}$, and the bottom has at most $CT^3$ vertices.

Follow any surviving edge. Use Theorem 1 on its bottom block with $d=c\Delta T/2$. The seed count is at most $C\Delta^{-3}(\log(2T))^C$. In the returned graph $c\Delta T v/4\lesssim v^{4/3}+v$ by [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main). Thus one side supplies at least $c'(\Delta T)^3\ge T^{2.7}$ known vertices. In each parent at scale $s$ there are at least $u\ge s^{2.16}$ known on one side. Discard at most $s^{3.01}$ edges ending at vertices having only one known neighbor. The incidence bound yields at least $c\sqrt u\,s^{1.485}$ vertices on the opposite side, giving more than $s^{2.56}$ and $s^{2.7}$ in two rounds. The last scale exceeds $\min(I/N,I/J)^{4/5}$, so the original graph has at least $m^{2.16-o(1)}$ known vertices on one side.

Use the original rectangle condition with $p_0=11/20$. Minimum degrees are at least $p_0$ times their side averages. From known fraction $x\ge m^{-0.9}$, losing at most $m^{3+o(1)}$ edges with insufficient neighbors, the next opposite fraction satisfies $(xy)^{p_0}\ge p_0x/2$, hence $y\ge c x^{9/11}$. In $O(\ell)$ rounds both fractions reach a positive constant. The noncrossing fraction is at most $(xy)^{p_0}+((1-x)(1-y))^{p_0}$, bounded away from one until both unknown fractions are small. Thus after the negligible edge loss at least one known fraction increases by a fixed amount. Finally if $z$ is the larger unknown fraction, the next unknown fraction $w$ on either side satisfies $(p_0/2)w\le(wz)^{p_0}$ by minimum degree, discarding at most one known neighbor per vertex. This gives $w\le C z^{11/9}$ and finishes in $O(\ell)$ additional rounds. This proves (6).
