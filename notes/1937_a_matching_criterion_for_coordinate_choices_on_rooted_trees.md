# 1937　树上任选坐标的完整判据，三步路允许同时给出两端坐标

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [树的自由坐标](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#main) · [固定实曲面](1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md#main) · [有限核验](../experiments/handbook_20261223/grouped_closures_and_coordinate_assignments.py) · [English proof](#english)

<a id="main"></a>

## 1　每条边找一个未读坐标

在 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#main) 的早段、树映射、精度预算和根私表下工作。每个非根顶点任选两个仿射坐标中的零个、一个或两个，选择方式预先固定。记所选坐标的有序表为 $Z$，长度 $k$。根坐标另给。考察如下条件。

> 可把每条边交给一个端点，每个端点收到的边数不超过它的未选坐标数。根的容量为零。

**定理。** 这恰好是树上能排除普遍短关系的条件，具体有以下两项。

* 条件成立时，[1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#main) 的定理对 $Z$ 成立。即使每份映射单选参数组和带参数的整式，代入参数与根坐标后，只要 $P$ 在 $k$ 个变量上非零，
$$
                      |P(Z)|\le e^{-B}\|P\|_\infty                   \tag{1}
$$
也只能覆盖至多 $m^{3+e-\sigma}$ 份映射，其中 $B=D^C(H+\log(2m))\le L$。
* 条件不成立时，每份映射都有只用根坐标的有界次、有界整数系数的关系。代入根后多项式非零，归一化残差至多 $O(\tau)$。可从固定有限清单选取，特别对固定的充分大 $D,H$ 及相应的固定 $C$，全部映射都满足 (1)。

例如三步路 $p,i,q,j$ 以 $p$ 为根时，可以同时选 $s_j,b_j$ 和 $s_i,x_q$ 之一。取 $s_i$ 时，两条经过 $q$ 的边都交给 $q$，第一条边交给 $i$。取 $x_q$ 时，前两条边给 $i$，末边给 $q$。由此，即使给出两个端点的真实坐标、起点的私人表、每条路径都换短整数方程，仍不能使几乎完整主幂的路径满足归一化关系。与 [1919](1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md#main) 的固定实系数曲面不同，这里约束方程的整数预算，允许逐次变化。

<a id="jacobian"></a>

## 2　行列式的分解

根坐标固定，令每个非根顶点的第一坐标为独立变量，合记 $T$。从根逐边精确解出第二坐标，用 $b=y-sx$ 或 $y=b+sx$。所得坐标是 $T$ 和根坐标的有界次整式，系数有固定界。实际映射的 $T$ 代入后，所得坐标与真实坐标相差 $O_e(\tau)$。所选分量组成映射 $F(T)$。

写 $e$ 条边的方程为 $y_p-s_i x_p-b_i=0$。用条件中的分配，从非根顶点的 $2e$ 个变量中取 $e$ 个未选变量作列，每个顶点取它收到的边数那么多。收到一条边且两个坐标都未选时，优先取第二坐标。所取雅可比子式按顶点分解。确实，展开时每条边要取其端点上的一个变量，各顶点所收边数已定。在树上这种定向唯一，从叶往内逐个确定即可。因此子式绝对值是下列数的乘积。

* 只收一条边时，若所取为第二坐标则因子为一，若是第一坐标则为邻点或邻行第一坐标的绝对值。
* 收两条边时，因子为这两邻居第一坐标之差的绝对值。

除掉根第一坐标模小于 $1/m$ 的映射。每个邻居处这种根至多常数个，按根的最小度反推，损失至多 $m^{2+e+o(1)}$ 份。其余情况下，令所有非根第一坐标取彼此间隔一、超过根坐标绝对值上界加一的固定整数，子式绝对值至少 $m^{-e}$。

把上述 $e$ 列的补集记为 $W$，包含全部所选坐标。在刚取的参数处，$T$ 到 $W$ 的导数行列式绝对值就是上述子式的绝对值。为看出这一点，将边方程的导数下方分别接上 $T$ 和 $W$ 的取坐标矩阵。前一个方阵行列式绝对值为一，因沿树解第二坐标是对角元为 $\pm1$ 的三角系统。后一个绝对值为所取子式。两者相除即为沿边方程零集的换元行列式。

<a id="norm"></a>

## 3　换元不能抹掉系数

参数位置和像有界，导数及邻域内二阶导数有界，故 $T$ 到 $W$ 的导数的逆范数至多 $A=O(m^e)$，可令 $A\ge1$。像中含边长 $m^{-O(1)}$ 的立方体。具体地，在参数球半径 $c/A$ 内，将线性化余项左乘中心逆导数，所得 Lipschitz 常数至多 $1/2$，取 $c$ 充分小即可。像点偏移至多 $c/(2A^2)$ 时，反解为这个球内的压缩映射不动点。投影到 $Z$ 后仍含相应立方体。

因而任意实系数的 $P$，次数至多 $D$，均有
$$
               \|P\circ F\|_\infty
                   \ge \exp(-O(D\log(2mD)))\|P\|_\infty.            \tag{2}
$$
在上述 $k$ 维立方体各边等距取 $D+1$ 个节点，逐变量用拉格朗日公式，每个基多项式的系数和至多 $(C_0 D m^{C_0})^D$。所有节点在有界参数球中有原像。其函数值至多为合成多项式的最大系数模乘 $\exp(O(D))$，即得 (2)。

沿反例令 $C\to\infty,\sigma\downarrow0$。由实际坐标的 $O(\tau)$ 误差和 (2)，(1) 给出
$$
           |(P\circ F)(T)|\le e^{-B/2}\|P\circ F\|_\infty.
$$
这里在固定有界盒内 $P$ 的梯度以 $\exp(O(D))\|P\|_\infty$ 控制，且 $B\le L$。合成在代入根和参数**之前**进行，仍为次数 $O(D)$、对数系数和至多 $H+O(D)$ 的整式。合成后非零，门槛足够，由 1936 矛盾。空选择直接用常数式。

<a id="defect"></a>

## 4　分配失败时

给每个端点按容量复制位置，应用婚配定理。失败时有非空边集，其端点的总容量小于边数。取其中仍有亏损的一个连通分量，设有 $r$ 条边。若含根，它有 $r$ 个非根顶点，故所选数 $k'>r$。若不含根，则 $k'>r+2$。在前一种情形用根坐标和 $r$ 个第一坐标参数化此子树，在后一种情形任选一个顶点自由给出两坐标，再取 $r$ 个第一坐标。

固定根坐标后，把这 $k'$ 项的次数至多 $d$ 的单项式代入。所得多项式属于至多 $r$ 或 $r+2$ 个变量，次数 $O(d)$。取固定 $d$ 足够大，列数大于系数矩阵行数。选实际最大阶非零子式，再添一列作子式核向量。各项是给定根坐标上的固定整式，在实际根处不全为零，选择总数有限。不含根时不需实参数。相应的关系在精确参数化上消失。对其按代入后的最大系数模归一化，坐标扰动 $O(\tau)$ 只引入 $O(\tau)$ 残差。$\square$

---

<a id="english"></a>

# A criterion for arbitrary coordinate selections on a tree

Use the early graph, tree maps, precision and private root tables of [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#english). At each nonroot vertex select zero, one or both affine coordinates in advance. Let $Z$ be the ordered list of $k$ selected coordinates. Supply the root coordinates separately. Consider the following condition.

> Assign every edge to an endpoint so that each vertex receives at most as many edges as it has unselected coordinates. The root has capacity zero.

**Theorem.** This characterizes when one can exclude universal short relations.

* If the assignment exists, the theorem of 1936 holds for $Z$. Even with a separate group and integer polynomial per map, after specialization of the parameters and root, the condition
$$
                P\ne0,\qquad |P(Z)|\le e^{-B}\|P\|_\infty            \tag{1}
$$
holds for at most $m^{3+e-\sigma}$ maps, with $B=D^C(H+\log(2m))\le L$.
* Otherwise every map admits a relation using only the root coordinates, with bounded degree and bounded integer coefficients. It remains nonzero after specialization and has normalized residual $O(\tau)$. A fixed finite list suffices. In particular with sufficiently large fixed $D,H$ and fixed $C$ all maps satisfy (1).

For a three-step path $p,i,q,j$ rooted at $p$, take both $s_j,b_j$ and either $s_i$ or $x_q$. For $s_i$, assign both edges at $q$ to $q$ and the first edge to $i$. For $x_q$, assign the first two edges to $i$ and the last to $q$. Thus supplying both actual endpoints and a private initial table still precludes a normalized relation on a full-exponent family of paths even with a fresh short integer equation per path. The fixed real hypersurfaces of [1919](1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md#english) have a different quantifier order.

**Jacobian.** Fix the root coordinates, take the nonroot first coordinates $T$ as independent variables and solve exactly along edges via $b=y-sx$ or $y=b+sx$. The resulting coordinates are integer polynomials in $T$ and the root coordinates of bounded degree and coefficients. Evaluating at actual $T$ gives errors $O_e(\tau)$. Let $F(T)$ be the selected components.

Write the edge equations as $y_p-s_ix_p-b_i=0$. From the $2e$ nonroot columns of their Jacobian take $e$ unselected columns according to the assignment, one per received edge at each vertex. When one edge is received with two coordinates available take the second coordinate. In the determinant expansion every edge uses an endpoint and the numbers received are fixed. On a tree this determines the orientation uniquely by stripping leaves. Thus the absolute minor factors over vertices. A vertex receiving one edge contributes one for a second coordinate, or the absolute first coordinate of the neighbor for a first coordinate. A vertex receiving two edges contributes the absolute difference of the two neighbors' first coordinates.

Discard maps whose root first coordinate has magnitude below $1/m$. Each neighbor has only boundedly many such roots. Using the minimum root degree, this costs at most $m^{2+e+o(1)}$ maps. For all remaining roots evaluate at distinct fixed integral nonroot first coordinates spaced at least one apart and exceeding the bound on the root coordinates by at least one. The minor has absolute value at least $m^{-e}$.

The complementary columns $W$ contain all the selected coordinates. The absolute Jacobian determinant from $T$ to $W$ at this parameter point equals the absolute minor. Indeed, append to the edge derivatives the coordinate rows for $T$ and separately for $W$. The first determinant has absolute value one by the triangular solution for second coordinates with diagonal entries $\pm1$. The second has absolute value equal to the minor. The quotient gives the change of variables on the edge locus.

**Coefficient bound.** The parameter point and its image are bounded and so are first and second derivatives nearby. Hence the inverse derivative norm is at most $A=O(m^e)$, taken at least one. The image contains a cube of side $m^{-O(1)}$. On a parameter ball of radius $c/A$ multiply the linearization remainder by the central inverse derivative. Its Lipschitz constant is at most $1/2$ for small fixed $c$. Target displacements at most $c/(2A^2)$ thus give a contraction on this ball. Project to $Z$.

Every real polynomial $P$ of degree at most $D$ therefore satisfies
$$
                 \|P\circ F\|_\infty
                     \ge \exp(-O(D\log(2mD)))\|P\|_\infty.           \tag{2}
$$
In the $k$-dimensional cube take $D+1$ equally spaced nodes on each axis. Each univariate Lagrange basis polynomial has coefficient sum norm at most $(C_0Dm^{C_0})^D$. The nodes have preimages in a bounded ball, so values there are bounded by the maximum coefficient of the composition times $\exp(O(D))$. Interpolate in each variable.

Along counterexamples let $C\to\infty,\sigma\downarrow0$. The $O(\tau)$ errors and (2) turn (1) into
$$
               |(P\circ F)(T)|\le e^{-B/2}\|P\circ F\|_\infty.
$$
On bounded boxes the gradient is at most $\exp(O(D))\|P\|_\infty$ and $B\le L$. Compose before specializing the root and parameters. This gives an integer polynomial of degree $O(D)$ and logarithmic norm at most $H+O(D)$. It remains nonzero and the threshold suffices for 1936, a contradiction. An empty selection uses only constants.

**Failure of assignment.** Make copies according to vertex capacities and use the marriage theorem. There is a nonempty set of edges with total endpoint capacity less than its size. Take a deficient connected component with $r$ edges. If it contains the root, more than $r$ coordinates are selected on its $r$ nonroot vertices. Otherwise more than $r+2$ are selected. Parameterize the first case by $r$ first coordinates given the root, and the second by both coordinates of an arbitrary vertex and $r$ first coordinates.

Substitute into all monomials of degree at most $d$ in the selected components, fixing the root when present. The resulting polynomials have degree $O(d)$ in at most $r$ or $r+2$ variables. For large fixed $d$ the coefficient matrix has more columns than rows. Take a maximum-order nonzero minor at the actual root and an extra column to obtain a kernel vector by minors. Its entries are fixed integer polynomials in the root coordinates, not all zero upon specialization, with finitely many choices. No real parameters are needed for a component omitting the root. This relation vanishes on the exact parameterization. Normalize by the maximum absolute specialized coefficient. The $O(\tau)$ perturbations cost only $O(\tau)$ in residual. $\square$
