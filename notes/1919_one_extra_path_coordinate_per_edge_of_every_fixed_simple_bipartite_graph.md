# 1919　任意固定二部图上的三步路径，每条边都再贡献一个独立的代数检验坐标

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [二退化情形](1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#main) · [小值切片](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main) · [实数存储](1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md#main) · [有限核验](../experiments/handbook_20261223/thin_cells_terminal_projections_and_path_information.py) · [English proof](#english)

<a id="main"></a>

## 1　包括两个方向都没有低度顶点的图

考虑 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) 的实图，$|P|,|J|\le m^{3+o(1)}$，$g,D=m^{o(1)}$。另要求任意两行至多有 $m^{o(1)}$ 个共点，所有顶点度数至少 $m^{1-o(1)}$。坐标有固定界，旗误差至多 $m^{-2}$。在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 使用的真实早段这些条件都成立。

给任意固定的有限简单二部图 $G$，顶点数 $n\ge1$，边数 $e_G$。在相应侧给每个顶点选一个标号，不要求不同顶点的标号互异。每条边另有一张表，对每对端点标号 $(p,j)$ 列出若干条 $p\to i\to q\to j$ 的三步路，可为空。每边在自己的表中选一条路。称这些选择为一份记录。读出

* 全部顶点各自的两个仿射坐标；
* 每条边的 $s_i$ 或 $x_q$，选择哪一项按边预先指定。

得到 $W\in\mathbb R^{2n+e_G}$。记 $N_\rho Z(F)$ 为多项式实零集的闭 $\rho$ 邻域，用最大范数。

**定理。** 对任意固定 $\epsilon>0$ 存在 $\sigma>0$。若每边每对端点的清单长度至多 $m^\sigma$，则对任意次数至多 $m^\sigma$ 的非零实多项式 $F$，
$$
       \boxed{\qquad
          \#\{\text{记录}:W\in N_{m^{-\epsilon}}Z(F)\}
                             \le m^{3n-\sigma} .\qquad}              \tag{1}
$$
这里的独立性指 (1) 的几何不集中性，不对单份记录作超越性断言。相对 [1905](1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#main)，精度要求采用较窄的带，图可取任意 $K_{a,b}$ 或其子图，不再要求二退化。

若两侧规模均为 $m^{3+o(1)}$，可对每对可达的端点只选一条路，各边使用同一清单。这时总记录数为 $m^{3n+o(1)}$。确实总路径数为 $m^{6+o(1)}$，由 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) 和 Cauchy 至少有 $m^{6-o(1)}$ 个可达对。将 $G$ 补成完全二部图即可给记录数下界。独立均匀抽一侧的所有标号，则共同邻居数的期望至少为对侧大小乘以密度的相应次幂，再用凸性选择对侧标号。空侧时直接计数。

<a id="edge"></a>

## 2　边数归纳，保留所有端点

只须排除沿序列有次数、清单长度均为 $m^{o(1)}$ 且命中 $m^{3n-o(1)}$ 的情形，否则取 $\sigma\downarrow0$。对边数归纳，每一步同时处理任意固定正的邻域指数。

先证没有边时的情形。单个行标号 $(s_j,b_j)$ 落入任一上述二元零集邻域的个数至多 $m^{3-c}$，$c>0$。事实上固定行 $i$，走 $i\to q\to j$。令 $\gamma=\min(\epsilon,1)/4$，$|s_i-s_j|\le m^{-\gamma}$ 的路径至多 $m^{2-\gamma+o(1)}$ 条。其余用
$$
              b_j=b_i+(s_i-s_j)x_q+O(m^{-2}).
$$
将邻近的零点代入逆式 $x=(b-b_i)/(s_i-s)$，与 $x_q$ 相差 $O(m^{-\epsilon+\gamma}+m^{-2+\gamma})$。故 $(x_q,s_j)$ 落在相应非零拉回式的 $m^{-\gamma}$ 邻域内，次数至多翻倍，非零性由有理逆保证。由 [1902 的网格推论](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main) 仍有固定幂节省。求和所有 $i$，每个被计的 $j$ 至少为 $m^{2-o(1)}$ 条两步路的末端，得到所称估计。单个点用对偶。独立选择多个顶点时，反复用 [1902 式 (1)](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main) 将最后两个坐标切出，例外前缀及其余切片分别用归纳及单标号估计即可。

若图有边，取任意一条边，先设读取 $t=s_i$，其余情况整图对偶。写 $W=(X,t)$，删去这条边仍保留它的两端，因此 $X$ 正好为少一条边的记录。取固定大盒，令
$$
  E_X=\{t:(X,t)\text{ 在盒内且属于 }N_{m^{-\epsilon}}Z(F)\},
          \qquad \eta=\epsilon/(4(2n+e_G)).
$$
在 [1902 第 3 节](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main) 的证明中，$E_X$ 含半径 $m^{-\eta}$ 开区间的所有 $X$ 已被一个低次非零式的 $m^{-\eta}$ 邻域覆盖。这样的少边记录有固定幂节省，添回一条边只多 $m^{o(1)}$ 种选择。

<a id="lists"></a>

## 3　与被删边相交的其他边只用一端的数据

对其余 $X$，以 $E_X$ 自身为预测集合。为使所有输入都合格，遇到含上述开区间的切片就返回空集。整个规则是固定变量数、复杂度 $m^{o(1)}$ 的实公式。由 [1902 第 2 节](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#cad)，非空输出是至多 $m^{o(1)}$ 个长度至多 $2m^{-\eta}$ 的区间或单点的并。直接使用切片避免了逐个 $X$ 任取覆盖多项式时读法可能不统一的问题。

现在固定除被删边两端以外的全部标号，另将所有其他边所选的清单序号固定，若超出表长即不计。共有至多 $m^{3(n-2)+o(1)}$ 种固定法。因为 $G$ 简单，其他每条边至多有一个端点仍在变动。故 $X$ 的每一项现在只依赖 $p$，或只依赖 $j$，或已固定。只依赖 $p$ 的项可由每个起点作为实常数直接使用，其余依赖 $j$ 的项组成末行的定长实数表。清单缺项可在对应端另加一位标识。

用 [1918 的区间变体](1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md#main)，取任意小于 $\eta$ 的固定正指数，对这条边即使计入全部路径也至多命中 $m^{6-c'}$ 条，$c'>0$ 一致。乘以固定法数即与反设矛盾。$\square$

每次都能删一条边，因此顶点度数不再进入限制。不同边共用同一对抽象顶点时，上述分离会失效。实际上两条平行边若逐次选同一条路，两个读数恒等。

---

<a id="english"></a>

## One additional algebraic test coordinate per path for every fixed simple bipartite graph

Use the real graph in [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#english), with $|P|,|J|\le m^{3+o(1)}$, $g,D=m^{o(1)}$, dual codegree at most $m^{o(1)}$ and all degrees at least $m^{1-o(1)}$. Coordinates are bounded and the flag errors are at most $m^{-2}$. These hypotheses hold for the actual early configuration in [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english).

Fix any finite simple bipartite graph $G$ on $n\ge1$ vertices with $e_G$ edges. Choose a label on the corresponding side for each vertex, allowing repetitions. Each edge has its own list of paths $p\to i\to q\to j$ for each endpoint pair $(p,j)$, possibly empty. Choose one listed path per edge. Such a choice with all its labels is a record. Read both affine coordinates at each vertex and one of $s_i,x_q$ per edge, the choice of coordinate prescribed separately for each edge. Write $W\in\mathbb R^{2n+e_G}$ for the result.

**Theorem.** For fixed $\epsilon>0$ there exists $\sigma>0$ such that, with list lengths at most $m^\sigma$ per edge and endpoint pair, every nonzero real polynomial $F$ of degree at most $m^\sigma$ satisfies
$$
     \#\{\text{records}:W\in N_{m^{-\epsilon}}Z(F)\}
                              \le m^{3n-\sigma}.
$$
Here $N_\rho$ is the closed neighborhood in the maximum norm of the real zero set. This is geometric nonconcentration. It makes no transcendence claim for an individual record. Compared with [1905](1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#english), we use a narrower incidence tolerance and allow every fixed complete bipartite graph or subgraph without a degeneracy assumption.

For side sizes $m^{3+o(1)}$ one can use the same list giving a single path for each reachable pair. Then there are $m^{3n+o(1)}$ records. Indeed $m^{6+o(1)}$ paths give at least $m^{6-o(1)}$ reachable pairs by 1916 and Cauchy–Schwarz. Complete $G$ to a complete bipartite graph for a lower bound. Sample the labels on one side independently and uniformly. The expected common neighborhood size is at least the opposite side size times the appropriate power of the density. Apply convexity again to choose the opposite labels. Empty sides are immediate.

**Proof.** By taking $\sigma\downarrow0$ it suffices to rule out a sequence of degrees and list lengths $m^{o(1)}$ with $m^{3n-o(1)}$ hits. Induct on edges for every fixed positive neighborhood exponent.

For the edgeless case start with one line coordinate pair $(s_j,b_j)$. At most $m^{3-c}$ such labels lie near a prescribed bivariate zero set as above for some $c>0$. Fix a line $i$ and walk $i\to q\to j$. Put $\gamma=\min(\epsilon,1)/4$. There are at most $m^{2-\gamma+o(1)}$ paths with $|s_i-s_j|\le m^{-\gamma}$. Otherwise use $b_j=b_i+(s_i-s_j)x_q+O(m^{-2})$. Applying $x=(b-b_i)/(s_i-s)$ to a nearby zero changes $x_q$ by $O(m^{-\epsilon+\gamma}+m^{-2+\gamma})$. Thus $(x_q,s_j)$ lies in the $m^{-\gamma}$ neighborhood of the pullback zero set. The degree at most doubles and the rational inverse ensures a nonzero polynomial. The grid corollary of [1902](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#english) saves a fixed power. Sum over $i$ and use at least $m^{2-o(1)}$ two-step walks ending at each $j$. The point case follows by duality. Slice off the last coordinate pair repeatedly using 1902, applying induction on vertices to exceptional prefixes and the one-label bound on other slices.

Choose any edge. By duality we may assume it contributes $t=s_i$. Write $W=(X,t)$, keeping both endpoints on deleting the edge. Then $X$ is a record with one fewer edge. In a fixed large box put
$$
  E_X=\{t:(X,t)\text{ is in the box and in }N_{m^{-\epsilon}}Z(F)\},
       \qquad \eta=\epsilon/(4(2n+e_G)).
$$
The proof in 1902 covers all $X$ for which $E_X$ contains an open interval of radius $m^{-\eta}$ by the $m^{-\eta}$ neighborhood of one nonzero polynomial zero set of subpower degree. The induction hypothesis gives a power saving here, and restoring the edge costs at most $m^{o(1)}$ choices.

Use $E_X$ itself for prediction, returning the empty set if it contains such an open interval. This is a real formula of subpower complexity with a fixed number of variables. By 1902 it returns at most $m^{o(1)}$ intervals or singletons, each of length at most $2m^{-\eta}$. Using the fibers directly keeps the formula uniform in $X$.

Fix all labels except the endpoints of the deleted edge, and fix the list indices on all other edges, omitting out-of-range choices. There are at most $m^{3(n-2)+o(1)}$ ways to do this. By simplicity each other edge has at most one endpoint still varying. Each entry of $X$ is therefore fixed, depends only on $p$, or depends only on $j$. Use the entries depending on $p$ as constants at the start, and store the entries depending on $j$ as a fixed-length vector there. A missing entry can be flagged by one extra bit at the corresponding endpoint. The interval version of [1918](1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md#english) with a positive exponent below $\eta$ saves a fixed power even on all paths on the deleted edge. Multiplying $m^{6-c'}$ by the number of fixings proves the claim. $\square$

Deleting one edge at a time removes any restriction on vertex degrees. Parallel edges could repeat the same selected path and give identical readings.
