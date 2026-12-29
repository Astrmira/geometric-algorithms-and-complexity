# 1963　反复把长路接到旧图内部，逐次换式的坐标判据

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [固定端点](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#main) · [森林加路](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#forest) · [混合项](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split) · [偶环判据](1964_four_exceptions_to_the_coordinate_capacity_rule_on_even_cycles.md#main) · [有限核验](../experiments/handbook_20261223/fixed_end_paths_and_cycle_selections.py) · [English proof](#english)

<a id="main"></a>

## 1　新路的端点可以取自之前加入的路

假设平面一般弱网主幂为 $3/2$，取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图。固定一个按下列规则生成的二部图 $G$，各顶点侧别给定。

* 新添一个孤立顶点，或者从旧顶点出发接一条边到新顶点。
* 在任意两个旧顶点之间接一条长度 $l\ge7$ 的路，内部顶点全新。两端可以相同，须与侧别相容。以往的内部顶点也可以作端点。

把 $G$ 保边地映入早图，允许不同顶点映到同一标号。记
$$
             h=3|V(G)|-2|E(G)|,\qquad r=2|V(G)|-|E(G)|.
$$
按构造顺序读一列 $Z$。孤立顶点取两坐标，添叶取新顶点第一坐标，添长路取 [1961](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#main) 的 $l-2$ 项，最后七步用 $u=x_1,v=s_6$。于是 $|Z|=r$。

**定理。** 总映射数至多 $m^{h+o(1)}$。对 $Z$ 成立 [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) 的短方程检验，例外上界用 $m^{h-\sigma}$。即固定每组实参数个数，有 $C,\sigma>0$，对至多 $m^\sigma$ 个公共组、$2\le D\le m^\sigma,H\ge1$ 及
$$
                          B=D^C(H+\log(2m))\le L
$$
逐映射选组和整式，次数至多 $D$、系数绝对值和至多 $e^H$。代参后 $P\ne0$ 且 $|P(Z)|\le e^{-B}\|P\|_\infty$ 的映射至多 $m^{h-\sigma}$ 份。任一指定顶点落在任意至多 $m^{3-\delta}$ 个标号内的映射也至多 $m^{h-\sigma'}$ 份，其中 $\delta>0$ 固定，$\sigma'>0$ 可依赖它。

若另选任意一列顶点坐标，由第 4 节的有理雅可比判定哪些列也能满足上述检验，前提是总映射数有完整主幂。若总数本身已有固定幂节省，计数结论自然成立。

<a id="small"></a>

## 2　保护新加入的内部顶点

总数逐步相乘即可。三种操作对 $h$ 的增量依次为 $3,1,l-3$，长路用 [1942 式 (3)](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split)。先对构造归纳证明顶点落入小集的断言。旧顶点的结论由总数上界保持。孤立点直接计数。新叶落入小集 $S$ 时，除至多 $m^{3-\delta/2+o(1)}$ 个父标号外，每个父标号只有至多 $m^{1-\delta/2}$ 条边进入 $S$，按最大度即得。对例外父标号用归纳假设即可。

考虑一条新长路的任意内部位置。可从其中一端数起，使位置 $j\le l-4$，因为 $\lfloor l/2\rfloor\le l-4$。写 $t=l-4\ge3$。进入 $S$ 的前 $j$ 步路总数至多 $m^{3+j-\delta+o(1)}$，由倒走和最大度得到。故除至多 $m^{3-\delta/2+o(1)}$ 个起点外，各合格起点至多有 $m^{j-\delta/2}$ 条这样的路。例外起点已由归纳控制。取两端固定，起点合格。

令 $a_z$ 是前 $t$ 步在该位置进 $S$ 且终止于 $z$ 的路数除以 $m^{t-3}$，$b_w$ 是从另一端倒走三步到 $w$ 的路数。由上段和 [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split)，
$$
     \sum a_z\le m^{3-\delta/2+o(1)},\qquad
     \sum a_z^2,\ \sum b_w^2\le m^{3+o(1)} .
$$
要数的路数为 $m^{t-3}\sum_{z\sim w}a_z b_w$。只需考虑 $0<\delta\le1$。对非零项作二进分档。$a$ 档支撑数 $s\le m^{3-\delta/4}$ 时，用 [1958 第 3 节](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#sample) 的关联估计。设 $b$ 档支撑数为 $u$，该对档的加权和至多
$$
                  m^{3+o(1)}((su)^{1/6}+O(\sqrt m))
                                   \le m^{4-\delta/24+o(1)} .
$$
若 $s>m^{3-\delta/4}$，由一范数界该档的二范数至多 $2\sum a_z/\sqrt s\le m^{3/2-3\delta/8+o(1)}$。邻接矩阵算子范数至多 $m^{1+o(1)}$，与 $b$ 的二范数相乘仍有固定幂节省。只有 $O_l(\log^2 m)$ 档对。乘回 $m^{t-3}$ 得严格低于 $l-3$ 的幂。故对新增内部位置也成立。该证明不要求两端互异。

<a id="tests"></a>

## 3　归纳短方程

按构造顺序，若结论失败取 $C\to\infty,\sigma\downarrow0$ 的反例。将整式按新坐标展开，取合格 $B\gg_*S$。若代入旧坐标后所有系数模至多 $e^{-S}$ 倍原范数，则含最大系数的系数式已在旧图上失效，用归纳假设，再按总数界延伸。初始空图只需非零常数式。否则对新坐标得到归一化残差至多 $e^{-B+S}$ 的非零式。各组可添入全部旧坐标，下面是对**固定一份旧映射**的计数。

* 新孤立点用 [1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) 的孤立顶点结论。
* 新叶用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的逐中心检验。如 [1961 第 2 节](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#induct) 按中心取最大，得到一份不依赖旧映射选表的例外父标号集。
* 新长路用 1961，排除集同样不依赖旧映射选表。

两种例外集都有固定幂节省，用第 2 节对旧图的结论，再任意延伸。其余旧映射的延伸数已有固定幂节省。所有次数和表长沿反例列为 $m^{o(1)}$，合格门槛足够，矛盾。

<a id="criterion"></a>

## 4　哪些坐标可以替换

把 $Z$ 当成自由变量，沿构造按精确关联逐步重建所有坐标。长路先逐边重建前 $l-7$ 步，再用 [1959 第 3 节](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#coordinates) 重建七步。每次除法的分母是本次直接读出的 $x_1-x_3$ 或 $s_4-s_6$。零分母由第 3 节排除到有固定幂节省。其余映射上间距至少 $1/m$，固定步数给坐标误差 $m^{O_G(1)}\tau$。

另选 $k$ 个顶点坐标，写出重建的有理映射 $\Phi(Z)$。若雅可比在有理函数域上有行秩 $k$，某实邻域的像有内点，按 1959 的整数子式论证得所选坐标的联合检验。若秩较小，各分量代数相关。简证如下。若代数独立，在这些分量之外补入若干个 $Z$ 分量至超越基。有理函数域对该基生成的域是有限代数扩张。在特征零下，对基元素求偏导可延拓，逐次加入一个代数元时微分其最小多项式即可，根处导数非零。将这些导子作用到 $\Phi$ 并用链式法则，便给出雅可比的右逆，矛盾。故存在固定非零整式关系。实际坐标归一化残差至多 $m^{O_G(1)}\tau$，若总映射数沿某子列有完整主幂，取足够大的固定 $D,H$ 就否定统一检验。$\square$

---

<a id="english"></a>

# Attaching long paths repeatedly at old internal vertices

Assume exponent $3/2$ and use the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Build a fixed bipartite graph $G$ by adding an isolated vertex, adding a leaf, or joining any two old vertices by a path of length $l\ge7$ with fresh internal vertices. Ends can coincide when parity permits, and may be internal vertices of earlier additions. Maps into the early graph need only preserve edges. Put $h=3|V|-2|E|$, $r=2|V|-|E|$. In construction order take both coordinates per new isolated vertex, the first coordinate per leaf and the $l-2$ readings of [1961](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#english) per new path, using $u=x_1,v=s_6$ on the final seven steps. This gives $r$ coordinates $Z$.

**Theorem.** There are at most $m^{h+o(1)}$ maps. The short polynomial test of [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#english) holds on $Z$ with exceptional bound $m^{h-\sigma}$. For fixed group dimension one can choose $C,\sigma>0$ for lists of at most $m^\sigma$ common groups, $2\le D\le m^\sigma,H\ge1,B=D^C(H+\log(2m))\le L$. Per map choose a group and polynomial with integer coefficients, degree at most $D$ and coefficient sum at most $e^H$ before substitution. The test is $P\ne0,\ |P(Z)|\le e^{-B}\|P\|_\infty$ after substitution. For fixed $\delta>0$, maps sending any specified vertex into any set of at most $m^{3-\delta}$ labels also save a fixed power, possibly depending on $\delta$.

**Proof.** The successive increments of $h$ are $3,1,l-3$, giving the total bound by the fixed-end count of [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english). First induct on the small-set assertion. Old vertices inherit it and isolated vertices are immediate. For a leaf, outside at most $m^{3-\delta/2+o(1)}$ parents there are at most $m^{1-\delta/2}$ edges into the small set, by maximum degree. Use induction for exceptional parents.

For an internal position of a new path, orient from the nearer end so its index $j$ is at most $t=l-4\ge3$. By reversing, at most $m^{3+j-\delta+o(1)}$ prefixes of length $j$ enter the set. Outside at most $m^{3-\delta/2+o(1)}$ starts there are at most $m^{j-\delta/2}$ such prefixes per start. Use induction for exceptions. Fix both ends with a good start. Let $a_z$ count length $t$ prefixes entering the set at position $j$ and ending at $z$, divided by $m^{t-3}$. Let $b_w$ count reverse three-step suffixes ending at $w$. By [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english),
$$
    \sum a_z\le m^{3-\delta/2+o(1)},\qquad
    \sum a_z^2,\ \sum b_w^2\le m^{3+o(1)}.
$$
The desired count is $m^{t-3}\sum_{z\sim w}a_z b_w$. Reduce to $0<\delta\le1$. On dyadic bins of support sizes $s,u$ with $s\le m^{3-\delta/4}$, the incidence estimate in [1958](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#english) bounds the weighted sum by $m^{3+o(1)}((su)^{1/6}+O(\sqrt m))\le m^{4-\delta/24+o(1)}$. For larger $s$ the first bin has Euclidean norm at most $2\sum a_z/\sqrt{s}\le m^{3/2-3\delta/8+o(1)}$. Use the adjacency norm bound $m^{1+o(1)}$ and the norm of $b$. Summing the $O_l(\log^2 m)$ bin pairs and restoring $m^{t-3}$ saves a fixed power against $m^{l-3}$. Equal ends cause no change.

For the equation test induct along the construction, taking counterexamples with $C\to\infty,\sigma\downarrow0$. Expand in the new entries. For admissible $B\gg_*S$, if all specialized coefficients at the old readings are at most $e^{-S}$ times the original coefficient norm, test the coefficient polynomial containing a maximal coefficient by induction, using unrestricted extensions. The empty graph only needs a nonzero constant test. Otherwise the new tuple has a nonzero test of normalized residual at most $e^{-B+S}$. Append the old coordinates to each group. For each fixed old map use [1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#english) for a new isolated vertex, [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english) for a new leaf and 1961 for a long path. For a leaf maximize per parent as in 1961. Both endpoint exclusions are independent of the lists chosen for old maps. Use the small-set assertion on the old graph and allow arbitrary extensions from excluded labels. All other extensions save a fixed power. The budgets fit as in 1961.

**Replacing the coordinates.** Treat $Z$ as free and reconstruct exactly in order. For a path reconstruct its prefix followed by the rational seven-step construction of 1959. Divisors $x_1-x_3,s_4-s_6$ use newly read entries. The established test excludes zeros with a power saving. Otherwise separation bounds them below by $1/m$ and the reconstruction error is $m^{O_G(1)}\tau$.

For any selected $k$ coordinates let $\Phi(Z)$ be their rational reconstruction. If its Jacobian has row rank $k$ over the rational function field, the image has interior. The integer minor argument of 1959 gives the joint test. Lower rank implies algebraic dependence. Indeed if independent, complete the entries of $\Phi$ to a transcendence basis by some of the variables. The rational function field is a finite algebraic extension of the field generated by this basis. In characteristic zero the basis derivatives extend by differentiating minimal polynomials successively, with nonzero derivative at each root. Acting on $\Phi$ and using the chain rule would give a right inverse to its Jacobian. Thus lower rank gives a fixed nonzero integer relation, with normalized residual at most $m^{O_G(1)}\tau$ on actual coordinates off the denominator exceptions. If the total reaches full exponent on a subsequence, sufficiently large fixed $D,H$ refute the uniform test. $\square$
