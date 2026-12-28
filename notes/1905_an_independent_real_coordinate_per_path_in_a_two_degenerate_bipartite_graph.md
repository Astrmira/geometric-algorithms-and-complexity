# 1905　任意固定的二退化二部图，每条三步路都增加一个可独立检验的实数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [切片](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main) · [双路径](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main) · [读数下界](1906_one_more_real_at_the_terminal_line_cannot_recover_the_intermediate_slope.md#main) · [有限核验](../experiments/handbook_20261223/paired_three_step_paths_and_algebraic_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　把小图的每条边换成一条路

在 [1904](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main) 的图上另要求最小度至少 $m^{1-o(1)}$。对每对点行标号 $(p,j)$ 给出一份三步路清单，允许为空。取一个固定简单二部图 $D$，有 $n$ 个顶点、$e$ 条边。称它**二退化**，若它可以逐次删掉当前度数至多二的顶点，直至空图。包括所有偶圈和 $K_{2,k}$，$k$ 为任意固定正整数。

在相应侧为每个顶点选一个标号，允许重复，为每条边选一条所给清单中的路。一个这样的选择称为一条记录。读出全部 $2n$ 个端点坐标，再对每条边
$$
                     p\longrightarrow i\longrightarrow q\longrightarrow j
$$
读出 $s_i$ 或 $x_q$，每条边的选择预先固定。得 $W\in\mathbb R^{2n+e}$。

**定理。** 设 $D$ 二退化。对每个固定 $\epsilon>0$ 存在 $\sigma>0$。若每份清单至多有 $m^\sigma$ 项，则对任意非零实多项式 $F$，$\deg F\le m^\sigma$，有
$$
       \boxed{\qquad
          \#\{\text{记录}: W\in N_{m^{-\epsilon}}Z(F)\}
                                    \le m^{3n-\sigma}.\qquad}        \tag{1}
$$
所有系数允许依赖整个输入与选路。结论还适用于每条边分别有自己的清单。可将多项式换成任意一个落在这种零集里的集合。

对照总量，若两侧各有 $m^{3+o(1)}$ 个标号，且共用的非空清单位置至少有 $m^{6-o(1)}$ 个，则记录总数至少为 $m^{3n-o(1)}$。事实上将 $D$ 补成完全二部图，随机独立选择一侧的全部标号，其共同邻居数的均值由凸性至少为对侧大小乘密度的该侧顶点数次幂。再对对侧的选择次数用凸性。若一侧为空则直接计数。上述清单在 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 的图中可取，甚至每个可达位置只选一条路即可。

<a id="order"></a>

## 2　选定删点顺序

反设有 $\sigma\downarrow0$ 的反例列。清单长、次数均至多 $m^{o(1)}$，记录数的上界是 $m^{3n+o(1)}$。只须排除 $m^{3n-o(1)}$ 个命中。先用以下约定。若一条边先删的是行端 $j$，读 $s_i$。先删的是点端 $p$，读 $x_q$。于是每次都从留下的邻居出发，读出靠近该邻居的中间参数。

对每个固定邻居起步的三步路，[1904 式 (3)](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#one) 给出两个末端坐标和一个中间参数的三元检验，命中至多 $m^{3-c}$ 条。只检验一侧的两个坐标时，也至多有 $m^{3-c'}$ 个标号命中。确实，忽略清单，对全部起点相加，每个终点至少有 $m^{3-o(1)}$ 条进入的三步路。需要时用对偶。

对顶点数归纳，空图的非零常数没有零点。设先删顶点 $u$ 的度为 $h\le2$。将 $F$ 的变量分成余图记录 $a$ 和添回 $u$ 时新增的 $2+h$ 个数 $z$。余图非空时应用 [1902 式 (1)](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main)。若有 $m^{3n-o(1)}$ 个命中，例外 $a$ 由归纳假设可略，因为每条余图记录只有 $m^{3+o(1)}$ 种延伸。余下的 $z$ 离由 $a$ 决定的一个非零式的零集至多 $m^{-\eta}$，$\eta>0$ 固定，次数 $m^{o(1)}$。余图空时直接用 $F$。

若 $h=0$ 或 $1$，上面的二元或三元检验逐个 $a$ 给出幂次节省。若 $h=2$，两个邻居是不同的顶点。先固定除 $u$ 与第二邻居以外的标号，至多 $m^{3(n-2)+o(1)}$ 种。还要说明能在第二邻居标号变化时使用 [1904](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main)。

* 余图的每条边可按所选路在清单中的编号分档，共有 $m^{o(1)}$ 种编号组合。如此固定后，第二邻居标号 $p$ 一定，余图记录 $a$ 即确定。不合法的编号直接跳过。故允许的四元检验确实只随 $p$ 变化。
* 对从第一邻居 $p_0$ 到 $u$ 的路也固定清单编号，仍只多 $m^{o(1)}$ 种。于是各个末端至多有一条已选第一路，与 $p$ 无关。

现在用 1904 及其对偶，至多有 $m^{6-c''}$ 种第二邻居、末端和第二路选择。乘回已固定的选择数有幂次节省，矛盾。

<a id="switch"></a>

## 3　每条边可独立改换读数

由 [1904 式 (2)](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#one)，两种读数在端点给定时相互转换的式子是
$$
      x_q=\frac{b_j-y_p+s_i x_p}{s_i-s_j},\qquad
      s_i=\frac{b_j-y_p+s_j x_q}{x_q-x_p},                          \tag{2}
$$
误差为 $O(m^{-\kappa})$ 除以相应分母的模。取 $\gamma=\min(\kappa,\epsilon,1)/8$。有一条边 $|x_p-x_q|$ 或 $|s_i-s_j|$ 至多 $m^{-\gamma}$ 的记录，至多 $m^{3n-\gamma+o(1)}$ 条。对该边按三步路从一端开始计数即可，其余标号任选，余边用清单。

在剩下的记录上，若某组读数离零集至多 $m^{-\epsilon}$，取其附近零点。将零点按 (2) 改到第 2 节的读数，分母模至少为 $m^{-\gamma}/2$，所得点离该节实际记录至多 $m^{-\gamma}$。由逆代换清分母得到非零式，次数至多乘依赖 $e$ 的常数。非零性来自 (2) 在形式变量上的有理可逆性。第 2 节就以这个新的固定精度排除完整主幂的命中，得证。$\square$

---

<a id="english"></a>

# One additional real coordinate per three-step path in a fixed 2-degenerate bipartite graph

## 1. Replacing the edges of a small graph by paths

In the graph of [Note 1904](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#english) also require minimum degree at least $m^{1-o(1)}$. Give each point-line pair $(p,j)$ a list of three-step paths, possibly empty. Fix a simple bipartite graph $D$ with $n$ vertices and $e$ edges. It is **2-degenerate** if it can be emptied by repeatedly deleting a vertex of current degree at most two. Examples include all even cycles and $K_{2,k}$ for any fixed positive integer $k$.

For each vertex choose a label on its side, allowing repetitions. For each edge choose a path from the prescribed list. Call this a record. Read all $2n$ endpoint coordinates and for each edge
$$
                     p\longrightarrow i\longrightarrow q\longrightarrow j
$$
read either $s_i$ or $x_q$, as specified in advance for that edge. This gives $W\in\mathbb R^{2n+e}$.

**Theorem.** Suppose $D$ is 2-degenerate. For every fixed $\epsilon>0$ there exists $\sigma>0$ such that for lists of length at most $m^\sigma$ and any nonzero real polynomial $F$ of degree at most $m^\sigma$,
$$
       \boxed{\qquad
          \#\{\text{records}: W\in N_{m^{-\epsilon}}Z(F)\}
                                    \le m^{3n-\sigma}.\qquad}        \tag{1}
$$
The coefficients may depend on the entire input and the lists. Each edge may have its own system of lists. Any set contained in such a zero set can be tested as well.

For comparison, if there are $m^{3+o(1)}$ labels on each side and at least $m^{6-o(1)}$ nonempty entries of a common system of lists, the number of records is at least $m^{3n-o(1)}$. Complete $D$ to a complete bipartite graph. Choose all labels on one side independently and uniformly. By convexity the expected number of common neighbors is at least the size of the other side times the density raised to the number of chosen vertices. Use convexity again for the choices on the second side. An empty side is immediate. The graph in [Note 1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) supplies these lists even if one keeps just one path at each reachable entry.

## 2. Fixing a deletion order

Suppose there are counterexamples with $\sigma\downarrow0$. The list lengths and degrees are at most $m^{o(1)}$. At most $m^{3n+o(1)}$ records exist and we must exclude $m^{3n-o(1)}$ hits. Initially use the following convention. On an edge where the line vertex $j$ is deleted first, read $s_i$. Where the point vertex $p$ is deleted first, read $x_q$. Thus from the surviving neighbor we always read the first intermediate parameter.

For each fixed start [Note 1904, (3)](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#english) bounds any such test on the two terminal coordinates and one intermediate parameter by $m^{3-c}$ paths. A test on the two coordinates of one side also has at most $m^{3-c'}$ matching labels. Indeed ignore the lists and sum over all starting vertices. Each end receives at least $m^{3-o(1)}$ paths. Use duality as needed.

Induct on the vertex count. A nonzero constant for the empty graph has no zeros. Suppose the first deleted vertex $u$ has degree $h\le2$. Group the variables into the remaining record $a$ and the $2+h$ new numbers $z$ for restoring $u$. If the remaining graph is nonempty apply [Note 1902, (1)](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#english). In a family of $m^{3n-o(1)}$ hits, exceptional $a$ can be discarded by induction since each has at most $m^{3+o(1)}$ extensions. For the others $z$ lies within $m^{-\eta}$ of the zero set of a nonzero polynomial determined by $a$, of degree at most $m^{o(1)}$, for fixed $\eta>0$. With an empty remainder just use $F$.

For $h=0$ or $1$ the two- or three-variable test above gives a power saving for each $a$. For $h=2$ the neighbors are distinct vertices. Fix the labels except at $u$ and its second neighbor, with at most $m^{3(n-2)+o(1)}$ choices. We check that [Note 1904](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#english) can be used while varying the second neighbor's label.

* Fix the list index for each chosen path of the remaining graph. There are $m^{o(1)}$ index patterns. Now specifying the second label $p$ determines the record $a$. Skip invalid indices. Thus the four-variable test can indeed be chosen as a function of $p$.
* Fix also the list index on the path from the first neighbor $p_0$ to $u$, costing another factor $m^{o(1)}$. Each terminal label now has at most one specified first path, independent of $p$.

By Note 1904 or its dual at most $m^{6-c''}$ choices of the second neighbor, the end and the second path remain. Multiplying by the numbers of fixed choices still gives a power saving, a contradiction.

## 3. Switching the readings independently

By [Note 1904, (2)](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#english) the conversion rules with fixed endpoints are
$$
      x_q=\frac{b_j-y_p+s_i x_p}{s_i-s_j},\qquad
      s_i=\frac{b_j-y_p+s_j x_q}{x_q-x_p},                          \tag{2}
$$
up to $O(m^{-\kappa})$ divided by the modulus of the respective denominator. Put $\gamma=\min(\kappa,\epsilon,1)/8$. At most $m^{3n-\gamma+o(1)}$ records have $|x_p-x_q|$ or $|s_i-s_j|$ at most $m^{-\gamma}$ on some edge. Count three-step paths on that edge from one end, allow arbitrary other labels and use the lists on the remaining edges.

For any other record within $m^{-\epsilon}$ of the tested zero set, take a nearby zero. Convert its coordinates by (2) to the convention of Section 2. The denominators have moduli at least $m^{-\gamma}/2$ and the transformed point is within $m^{-\gamma}$ of the actual Section 2 record. Inverse substitution and clearing denominators give a nonzero polynomial with degree multiplied by at most a constant depending on $e$. Nonvanishing holds because (2) is birational in formal variables. Section 2 at the new fixed precision excludes a family of hits of full exponent. $\square$
