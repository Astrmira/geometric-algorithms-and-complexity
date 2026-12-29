# 1959　八步起的闭游走，全部点坐标联合避开逐路短方程

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [森林](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) · [七步路](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#main) · [有向和](1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#main) · [有限核验](../experiments/handbook_20261223/inverse_branches_seven_steps_and_polygon_coordinates.py) · [English proof](#english)

<a id="main"></a>

## 1　闭合以后还能检验哪些坐标

假设一般平面弱网主幂为 $3/2$，取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图。固定偶数 $l=2n\ge8$。在全图取有起始位置和方向的闭游走，允许回退、重复顶点或重复边。读出依次经过的 $n$ 个点的两坐标，合成
$$
                     Z=(x_1,y_1,\ldots,x_n,y_n).
$$
这里的下标按点的次序。第 2、3 节对七步片段改用沿路位置作下标。

**定理。** 固定非负整数 $b_0$。存在 $C,\sigma>0$ 使当 $m$ 充分大且
$$
    2\le D\le m^\sigma,\quad H\ge1,\quad
    B=D^C(H+\log(2m))\le L
$$
时，对任意至多 $m^\sigma$ 组的公共表，每组至多 $b_0$ 个任意实数，满足
$$
                P\ne0,\qquad |P(Z)|\le e^{-B}\|P\|_\infty           \tag{1}
$$
的闭游走至多 $m^{l-\sigma}$ 条。每条闭游走可以单独选择一组参数及一个整式，代入前总次数至多 $D$、系数绝对值和至多 $e^H$。非零性和系数范数在代入后检验。也可改读全部行坐标。

全部这类闭游走有 $m^{l+o(1)}$ 条。上界由 [1942 式 (3)](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split) 取起止相同再求和。下界将所有 $n$ 步路按两端分组，对组大小用二次均值，再将同组两路正反相接。$n\ge3$ 时路径数为 $m^{3+n+o(1)}$，端点对至多 $m^{6+o(1)}$。

六步时任选一条三步路再原路返回，已有 $m^{6+o(1)}$ 条，两个点位置重合，满足固定非零一次式。因此在容许回退的口径下八步是最小的偶数起点。未由此处理无回退六圈。

<a id="forest"></a>

## 2　更一般地，在森林上添若干七步路

固定一个二部森林，有 $c$ 个连通分量和 $e$ 条边，可含孤立点。指定 $r$ 对异侧顶点，每对之间各添一条有六个新内部顶点的七步路。新增内部顶点彼此不重合，也不同于原顶点。指定的端点可在不同对中重用，端点对也可重复。映到早图时只要求保边。取下列坐标。

* 每个原分量选一个根，取根的两坐标，以及每个非根顶点的第一坐标。
* 各新增路按从行到点的方向取 [1958 式 (1)](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#main) 的五坐标。

**引理。** 总映射数至多 $m^{h+o(1)}$，$h=3c+e+4r$。对上述 $2c+e+5r$ 个坐标，定理的结论成立，例外上界改为 $m^{h-\sigma}$。常数还可依赖森林与所加的路。这里不需要对一般图断言映射总数的下界。

**证明。** 森林至多有 $m^{3c+e+o(1)}$ 份映射，每条新增路在固定端点间至多有 $m^{4+o(1)}$ 种。由 [1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main)，$r=0$ 时坐标检验成立。对 $r$ 归纳，取 $C\to\infty,\sigma\downarrow0$ 的反例列，将每份映射所选整式按末路五个坐标展开。代参后有一项的系数多项式包含最大系数。若在前面读数处所有系数均至多 $e^{-S}$ 倍该最大系数，其中 $B\gg_*S$ 合格，则用归纳假设检验上述系数多项式。这类前缀至多 $m^{h-4-\delta}$ 份，$\delta>0$ 固定，可任意延伸末路。归纳假设可用，因为 $D$、表长均为 $m^{o(1)}$，且 $S$ 最终超过所需的固定预算门槛。

其余情形在前缀处得到非零五元式，归一化残差至多 $e^{-B+S}$。把全部前缀坐标加到每组中。对每个固定前缀，按 1958 给末路使用这张表。该定理的例外端点与具体表无关。去掉至多 $m^{3-\delta'}$ 个例外端点，末路至多 $m^{4-\delta'}$ 种，$\delta'>0$ 固定。若端点例外，原森林含指定顶点落入这个集合的映射至多 $m^{3c+e-\delta'+o(1)}$ 份，在相应分量改以它起步即可。此时允许所有新增路任取。三种上界均有固定幂节省，矛盾。$\square$

<a id="coordinates"></a>

## 3　闭路上的有理坐标变换

取一条 $l-7$ 步路作森林，再添七步闭合。$h=l$，引理给 $l$ 个坐标的检验。取 $u=x_1,v=s_6$，七步片段记作
$$
                  i_0,p_1,i_2,p_3,i_4,p_5,i_6,p_7 .
$$
先由森林读数逐边算出森林的全部坐标，误差 $O_l(\tau)$。在七步片段上按精确关联重建。

* $p_1$ 由 $x_1$ 和行 $i_0$ 给出。$p_3$ 由 $x_3$ 和行 $i_4=(s_4,b_4)$ 给出。$i_2$ 为 $p_1,p_3$ 的连线。
* $i_6$ 由 $s_6$ 和点 $p_7$ 给出。$p_5$ 为 $i_4,i_6$ 的交点。

分母 $x_1-x_3$ 或 $s_4-s_6$ 为零时，由引理对这两个一次式的检验可忽略这些路。否则由星上间距，两者绝对值均至少 $1/m$。因而上述固定有理映射在实际读数处给出误差至多 $m^{O_l(1)}\tau$ 的点坐标。作为有理映射，它的像含开集。确实任取相邻点横坐标不同且相邻边斜率不同的多边形，取其边线，读出本节的输入，重建正好返回原多边形。这里可自由选择一个开集中的多边形，无需它来自早图。

说明非零性和系数范数都能传回。将代参后的任一 $P$ 与这个有理映射复合，乘以固定公共分母的 $D$ 次方。该操作在次数至多 $D$ 的系数空间上为单射整数矩阵，因像含开集。行列数至多 $D^{O_l(1)}$，条目模至多 $\exp(D^{O_l(1)})$。取满列秩方阵子式，行列式绝对值至少一。伴随矩阵给出变换后系数范数至少为原来的 $\exp(-D^{O_l(1)})$ 倍。代参前的复合及清分母只用短预算。实际归一化残差至多
$$
                 \exp(D^{O_l(1)})\big(e^{-B}+m^{O_l(1)}\tau\big).
$$
若定理失败，沿 $C\to\infty,\sigma\downarrow0$ 的反例列这仍可忽略，与第 2 节矛盾。对偶变换 $(s,-b,x,-y)$ 给全部行坐标的结论。$\square$

这里对每条路允许不同短方程。若一条方程可以选任意实系数且各路完全独立，单次检验没有这样的结论。公共实参数的个数和整数预算是必要的表述条件。

---

<a id="english"></a>

# Joint short equations on all point coordinates of a closed walk from eight steps on

Assume exponent $3/2$ for general planar weak nets and use the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Fix an even $l=2n\ge8$. Take oriented closed walks with a starting position, allowing backtracking and repetitions. Read both coordinates of each successive point to give $Z=(x_1,y_1,\ldots,x_n,y_n)$.

**Theorem.** Fix $b_0\ge0$. There exist $C,\sigma>0$ such that for sufficiently large $m$, $2\le D\le m^\sigma,H\ge1,B=D^C(H+\log(2m))\le L$, and any common list of at most $m^\sigma$ groups of at most $b_0$ arbitrary reals, at most $m^{l-\sigma}$ walks satisfy
$$
                        P\ne0,\qquad |P(Z)|\le e^{-B}\|P\|_\infty.
$$
Choose a group and an integer polynomial per walk, with degree at most $D$ and coefficient sum at most $e^H$ before substitution. Test nonvanishing and the coefficient norm after substitution. One may instead take all row coordinates.

The total is $m^{l+o(1)}$ by [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english) summed over equal ends for the upper bound. For the lower bound group the $m^{3+n+o(1)}$ paths of length $n$ by at most $m^{6+o(1)}$ endpoint pairs and apply Cauchy, reversing the second path of each pair. At six steps the $m^{6+o(1)}$ walks retracing a three-step path already have two coincident point positions satisfying a fixed linear equation. Eight is the first possible even starting length with backtracking allowed. The nonbacktracking six-cycle case remains open here.

**Forest extension.** Start with a fixed bipartite forest with $c$ components and $e$ edges, allowing isolated vertices. For each of $r$ prescribed opposite-side vertex pairs add a seven-step path with six fresh internal vertices. Pairs may repeat. Maps into the early graph need only preserve edges. Read two coordinates per original root and the first coordinate of each other original vertex. For each added path oriented from row to point read the five entries of [1958](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#english). There are at most $m^{h+o(1)}$ maps for $h=3c+e+4r$, and the theorem holds for these $2c+e+5r$ entries with exceptional bound $m^{h-\sigma}$.

Indeed each forest map has at most $m^{4+o(1)}$ choices per added path. For $r=0$ use [1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#english). Induct on $r$ and suppose counterexamples exist with $C\to\infty,\sigma\downarrow0$. Expand in the last five variables. After substitution one coefficient polynomial contains a maximal coefficient. If all coefficient values on the prefix are at most $e^{-S}$ times the full norm for admissible $B\gg_* S$, use induction on that polynomial. At most $m^{h-4-\delta}$ prefixes occur for fixed $\delta>0$, with unrestricted extensions. The degree and list length are subpower, and $S$ eventually exceeds the required fixed budget threshold.

Otherwise the specialized five-variable polynomial is nonzero with normalized residual at most $e^{-B+S}$. Append the prefix coordinates to each group and apply 1958 separately per prefix. Its excluded endpoints are independent of the list. Off at most $m^{3-\delta'}$ endpoints there are at most $m^{4-\delta'}$ choices of the last path for fixed $\delta'>0$. If an endpoint is exceptional, at most $m^{3c+e-\delta'+o(1)}$ forest maps have this prescribed vertex in the excluded set, by starting its component there. Allow all added paths freely in this case. Each bound saves a fixed power, proving the extension.

**Coordinate change.** Start with a path of length $l-7$ and close it with seven steps. Then $h=l$, and the extension gives $l$ tested coordinates. Index the added segment by positions $i_0,p_1,i_2,p_3,i_4,p_5,i_6,p_7$, choosing $u=x_1,v=s_6$. First recover all forest coordinates with error $O_l(\tau)$ by exact incidence along the path. Recover $p_1$ from $x_1,i_0$ and $p_3$ from $x_3,i_4=(s_4,b_4)$, and join them for $i_2$. Use $s_6,p_7$ for $i_6$, and intersect $i_4,i_6$ for $p_5$. Zero denominators $x_1-x_3,s_4-s_6$ cost a power saving by the linear tests just proved. Otherwise their moduli are at least $1/m$ by separation. This fixed rational map recovers the point coordinates within $m^{O_l(1)}\tau$. Its image contains an open set since any polygon with consecutive abscissae distinct and consecutive slopes distinct reconstructs exactly from its corresponding input and edge lines.

Compose the specialized polynomial with this map and multiply by a fixed common denominator to power $D$. This is an injective integer matrix on the coefficient space by the open image. Its dimensions are at most $D^{O_l(1)}$ and entries at most $\exp(D^{O_l(1)})$ in modulus. A nonsingular full-column minor has absolute determinant at least one. Its adjugate bounds the new norm below by $\exp(-D^{O_l(1)})$ times the old. Before substitution the operation stays within the short budget. The normalized residual is at most
$$
                   \exp(D^{O_l(1)})\big(e^{-B}+m^{O_l(1)}\tau\big).
$$
Along counterexamples with $C\to\infty,\sigma\downarrow0$ this is negligible, contradicting the extension. Duality gives the row version. $\square$
