# 1918　末端存任意固定个实数，起点单独设计半代数读法，仍猜不中三步路的第一个斜率

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [先前的三个实数](1906_one_more_real_at_the_terminal_line_cannot_recover_the_intermediate_slope.md#main) · [任意分组](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#main) · [实公式](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#cad) · [任意小图](1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md#main) · [有限核验](../experiments/handbook_20261223/thin_cells_terminal_projections_and_path_information.py) · [English proof](#english)

<a id="main"></a>

## 1　只要求猜中一个数

用 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) 的实图，$|P|,|J|\le m^{3+o(1)}$，$g,D=m^{o(1)}$。每条末行 $j$ 存任意向量 $z_j\in\mathbb R^h$。对每个起点 $p$，独立选一个含实系数的公式 $\Phi_p(z,v)$。公式由实多项式符号条件、布尔运算和实量词组成，复杂度为多项式个数与最高次数的最大值，量词变量总数至多 $l$。只要求各实际输入 $z_j$ 的容许输出集合至多有 $K$ 个元素。

**定理。** 固定 $h,l$ 及 $\epsilon>0$，有 $\sigma>0$ 使下列结论成立。复杂度及 $K$ 均至多 $m^\sigma$ 时，满足
$$
             \exists v\quad\Phi_p(z_j,v),\qquad |v-s_i|\le m^{-\epsilon}
                                                                         \tag{1}
$$
的三步路 $p\to i\to q\to j$ 至多有 $m^{6-\sigma}$ 条。各起点的常数、公式和读法可以看过全图后再选。无需同时猜中 $s_j,b_j$。给公式直接附上这两个数只增加两个输入。若任意两行的共邻数也至多 $m^{o(1)}$，可交换两侧，猜 $x_q$。

[1906](1906_one_more_real_at_the_terminal_line_cannot_recover_the_intermediate_slope.md#main) 曾同时要求三项输出并给末行三个任意实数。这里允许任意固定的存储维数。特别地，若先在固定个起点到各 $j$ 的路上选出某些中间坐标，存入 $z_j$，也适用。只计成功的路径，不要求推断时判定哪些端点对可达。

<a id="compress"></a>

## 2　只抽少量起点就能给所有末行分组

先在 [1917](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#main) 的任意局部分类上给一个抽样论证。每个 $(p,j)$ 给出一张猜测表 $A(p,j)$，列出至多 $K$ 个局部类别。给 $\delta>0$，取至多 $\lceil m^{2\delta}\rceil$ 个起点，可以使任意两条在这些起点的猜测表完全相同的末行，在所有起点上也只差至多 $|P|m^{-\delta}$ 处。事实上独立均匀抽样，漏过一对相差更多的表的概率至多 $\exp(-m^\delta)$，全部末行对只有多项式个。空侧时结论直接成立。

若样本上的表型至多有 $d$ 种，将同型末行都换成该组某一条实际末行的猜测表。改动涉及至多 $|P||J|m^{-\delta}$ 对端点。将 [1917](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#main) 用于改动后的表，原表的命中数至多为
$$
 m^{6+o(1)}\left(
      \sqrt K\big((d/m^3)^{1/6}+a^{1/6}\big)+m^{-\delta/2}\right).    \tag{2}
$$
最后一项来自 Cauchy。事实上记 $n_{pj}$ 为三步路重数，则
$$
        \sum_{p,j} n_{pj}^2
                =m^6\sum_k\sigma_k(T)^6\le m^{6+o(1)}
$$
由 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main)，$T$ 取全旗权 $1/m$。因而高重数端点对也已计入。

## 3　少量起点上的表型数

若结论不成立，沿反例列令 $\sigma\downarrow0$，则复杂度及 $K$ 为 $m^{o(1)}$，命中至少 $m^{6-o(1)}$ 条路。取固定 $\delta>0$ 充分小，$\delta<\min(\epsilon,1)$。按宽度 $m^{-\delta}$ 的区间给斜率分类。由间距条件，每点每类至多有 $Cgm^{1-\delta}$ 项，故可用 $a=m^{-\delta}$。猜测表列出距某个容许输出至多 $m^{-\epsilon}$ 的区间，最多 $3K$ 个。输出不在斜率范围内也按此定义。

每个抽中的起点、每个有关区间，对是否列入给出一个以 $z$ 为自由变量的实公式，只添固定个量词，复杂度 $m^{o(1)}$。抽样后总共有 $O(m^{3\delta})$ 个公式。用 [1902 第 2 节](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#cad) 的实柱状分解，全部真值向量数至多为
$$
                         m^{C_{h,l}\delta+o(1)} .
$$
具体地，各公式先用相同的局部变量名，各自把量词移到前面，再合并所用多项式作一次分解，自由变量在前。每个自由格上的每个公式都可沿其自身的量词序列判定。所有符号格都计入，输入没有幅值或离边界的限制。

先选 $\delta$ 使 $C_{h,l}\delta<2$。在 (2) 用 $d\le m^2$ 及候选数 $3K$ 就有固定幂节省，矛盾。对偶时以 $(s,-b)$ 为点、$(x,-y)$ 为行。$\square$

**有限精度的变体。** 证明只需要每个 $(p,j)$ 能触及 $m^{o(1)}$ 个宽度 $m^{-\delta}$ 的区间。输出允许为 $m^{o(1)}$ 个长度小于 $m^{-\epsilon}$ 的区间或单点的并。只要命中条件由相同预算的实公式判定，以上序列结论仍成立。

---

<a id="english"></a>

## Predicting a single slope from a fixed number of reals per terminal

Use the real graph of [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#english), with $|P|,|J|\le m^{3+o(1)}$ and $g,D=m^{o(1)}$. Give each terminal line $j$ an arbitrary vector $z_j\in\mathbb R^h$. Each starting point $p$ independently chooses a formula $\Phi_p(z,v)$ using real polynomial signs, Boolean operations and real quantifiers. Its complexity bounds the number and degrees of the polynomials and there are at most $l$ quantified variables. At each actual input $z_j$ allow at most $K$ outputs.

**Theorem.** For fixed $h,l$ and $\epsilon>0$, some $\sigma>0$ has the following property. When complexity and $K$ are at most $m^\sigma$, at most $m^{6-\sigma}$ paths $p\to i\to q\to j$ have some output within $m^{-\epsilon}$ of $s_i$. All parameters and formulas may be chosen after seeing the graph. One may supply $s_j,b_j$ as two additional inputs. There is no need to recover them, and the predictor need not decide reachability. With the dual codegree bound $m^{o(1)}$ one can reverse the role of the sides and predict $x_q$.

This extends [1906](1906_one_more_real_at_the_terminal_line_cannot_recover_the_intermediate_slope.md#english), which used three stored reals and asked for all three outputs. One can store intermediate coordinates from paths to $j$ chosen from any fixed number of reference starts.

**Sampling the starts.** For arbitrary local classifications as in [1917](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#english), let the prediction list $A(p,j)$ have length at most $K$. Sample $\lceil m^{2\delta}\rceil$ independent uniform starts. Any two terminal columns differing at more than $|P|m^{-\delta}$ starts agree on the sample with probability at most $\exp(-m^\delta)$. A union bound over the polynomially many terminal pairs gives a sample detecting all such differences. Empty sides are trivial.

If there are at most $d$ list patterns on this sample, replace all columns of each pattern by one actual representative. At most $|P||J|m^{-\delta}$ endpoint pairs change. With $n_{pj}$ denoting path multiplicities and $T$ having flag weights $1/m$, [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#english) gives
$$
        \sum_{p,j}n_{pj}^2=m^6\sum_k \sigma_k(T)^6\le m^{6+o(1)} .
$$
Cauchy–Schwarz on the changed pairs and 1917 on the new lists bound the original hits by
$$
      m^{6+o(1)}\left(
           \sqrt K\big((d/m^3)^{1/6}+a^{1/6}\big)+m^{-\delta/2}\right).
$$

**Counting patterns.** Otherwise take a counterexample sequence with $\sigma\downarrow0$, complexity and $K$ of order $m^{o(1)}$, and at least $m^{6-o(1)}$ hits. Choose a small fixed $0<\delta<\min(\epsilon,1)$. Use slope bins of width $m^{-\delta}$. At a point each bin contains at most $Cgm^{1-\delta}$ neighbors, giving $a=m^{-\delta}$. List all bins within $m^{-\epsilon}$ of any output, at most $3K$ bins.

Each sampled start and bin gives a membership formula in the free variables $z$, with constantly many extra quantifiers and complexity $m^{o(1)}$. There are $O(m^{3\delta})$ such formulas. The cylindrical decomposition in [1902](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#english) bounds the number of joint truth patterns by $m^{C_{h,l}\delta+o(1)}$. Use the same local variable names in separate prenex formulas, then decompose for their pooled polynomial lists with the free variables first. Each formula is decided over a free cell by its own quantifier sequence. All cells are included, even on boundaries or at unbounded inputs. Choose $\delta$ so $C_{h,l}\delta<2$. The preceding bound with $d\le m^2$ and $3K$ candidates saves a fixed power, a contradiction. For duality use $(s,-b)$ as points and $(x,-y)$ as lines. $\square$

The sequence argument also allows a union of $m^{o(1)}$ intervals of length below $m^{-\epsilon}$ or individual outputs. It only needs a membership formula of the stated complexity and $m^{o(1)}$ relevant bins per pair.
