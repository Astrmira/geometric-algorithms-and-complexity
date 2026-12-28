# 1970　少投影三维时，每个锚点可以放在一条空间曲线上

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [盒棱与偏导](1969_box_edges_and_two_directions_in_a_three_dimensional_fiber.md#main) · [投影代表](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [有限核验](../experiments/handbook_20261223/fiber_edges_and_augmented_orders.py) · [English proof](#english)

<a id="main"></a>

## 1　带一个公共实参数的锚点

取 $t\ge1,\ d=t+3$。输入为 $n$ 个标号
$$
       (a,y),\qquad a=(1,x),\quad x\in\mathbb R^t,\quad y\in\mathbb R^3.
$$
以下在分割所需的一般位置工作，有限输入可先作一般扰动。[1379 第 5、12 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 的分割与扰动只作用于工作表。取
$$
                      (t+1)/d<\beta<1.
$$
全维分割基数 $b$ 充分大，节点次数上界 $B=O_d(b)$。随后给定常数 $c>0$ 和正整数门槛 $k$。用深度 $J=J(d,b,\beta,c)$ 的全维分割树及参数 $r\ge2$ 的 $t$ 维投影连通室。假定一份目标 $S$ 在全维任一叶内不足 $k/b^{d\beta J}$ 个标号，在任一投影室内不足 $\lambda k/r^{t-1}$ 个标号，$\lambda>0$ 对上述常数充分小。分割与这些门槛的作用同 1379。

给定目标中的若干组，每组至少 $ck$ 项。假定有一个 $3\times(t+1)$ 矩阵 $\Lambda$、一组物理基 $p_\nu$ 以及每组一个正线性读数 $U_i(a)$ 和正数 $h_{i\nu}$，在本组满足
$$
         y-\Lambda a\in U_i(a) B_i,\qquad
           B_i=\sum_{\nu=1}^3[-h_{i\nu},h_{i\nu}]p_\nu .                 \tag{1}
$$
$U_i$ 只需在本组为正。另可要求 $a$ 满足本组固定复杂度的半代数测试。假定 [1969 式 (1)](1969_box_edges_and_two_directions_in_a_three_dimensional_fiber.md#frame) 的最大下标相同，物理 $e_1,e_2$ 为前两标准向量。

**定理。** 可以在目标给出以前预选 $O(r^t)$ 个代表，每个附常数份多项式对
$$
        P(Y),Q(Y)\qquad\text{或}\qquad
        P(Y),\ (\partial_2-\theta\partial_1)P(Y).                        \tag{2}
$$
对所有组用同一个实数 $\theta$。各组可各选一位代表 $a_i$ 和其一份多项式对，得到一处公共实零点 $\zeta_i$，使投影测试成立，$U_i(a_i)>0$，且
$$
                  \zeta_i-\Lambda a_i\in 12 U_i(a_i) B_i.             \tag{3}
$$
每对次数至多 $B$，对所有实 $\theta$ 均无公共复因子。代表只需来自全表，不必在 $S$ 中。式 (2) 也容许 $Q=\partial_1P$。候选的数量常数可依赖 $J$，但次数界在选 $c,J$ 以前就已固定。

<a id="partition"></a>

## 2　弱符号不改变穿过数的指数

按 1379 取节点的严格符号分割，至多 $C_d b^d$ 个子节点，每个至多父节点标号数除以 $b^d$ 再上取整。在输入处保留严格符号，稍扰全部节点多项式。可把它们的最高次改成同一个 $B\ge2$，使限制到 $Y$ 的最高次齐次部分各定义光滑不可约的复射影平面曲线，且任两份不成比例。这是有限个非空开稠密条件。光滑性用判别式，例子为三个 $B$ 次幂之和。可约平面曲线的两个正次分量由 Bézout 相交，重因子也导致奇点。这个最高次部分与 $a$ 无关，因而投影代表怎样选都不影响条件。

任一非零常方向的偏导在该最高次部分上不恒为零。否则换线性坐标后它只含两元，在第三坐标轴处奇异。于是每个 (2) 在最高次部分就已经互素。由此也知实际多项式互素。

对仿射 $(t+1)$ 维平坦子空间 $L$，计入存在一点弱实现沿途符号、且整条路径至多一次取零的叶。从一个节点进入下一层时，把正号、负号和零号一同计入，可能的符号型至多 $C_d' b^{t+1}$。例如对每个已实现的三值符号型留一个样点，以足够小的同一 $\epsilon>0$ 改测每个 $P\pm\epsilon$ 的严格符号，即可用 1379 的连通分量界。至多一项零只使子节点的选择再乘二。逐层相乘给出
$$
                         (2C_d' b^{t+1})^J .                        \tag{4}
$$
上界允许沿途改变见证位置。实际应用只用一个位置。

## 3　将纤维证据送到代表

按 [1969 引理 2](1969_box_edges_and_two_directions_in_a_three_dimensional_fiber.md#frame) 取 $Z_i$。当投影 $a$ 变化时，$\Lambda a+U_i(a)Z_i$ 的每类棱都落在一个仿射维数至多 $t+1$ 的平坦子空间。确实两项固定端点贡献为 $a$ 的线性函数，余下一项是一个固定方向的任意倍数。由 (4)，对一组的十二类棱，可能在棱上弱实现路径且至多一次取零的目标标号总数至多
$$
                 12(2C_d' b^{t+1-d\beta})^J k<ck/2 .               \tag{5}
$$
先取 $b$ 再取 $J$ 即可。各组单独使用，不要求同一平坦子空间适用于所有组。

每个其余标号提供一个严格符号路径及盒内点。在这个标号的投影处对路径多项式应用 [1969 引理 1](1969_box_edges_and_two_directions_in_a_three_dimensional_fiber.md#main)。由 (5) 所排除的情形外，必有一路上两式相交或一式与指定偏导同时为零。把路径限制在这对多项式以前就可停止。树是固定有限的，故本组有至少 $c'k$ 个标号用同一对，$c'>0$ 与 $n,k,r$ 无关。它们的投影满足给定测试、$U_i>0$ 及在 (3) 的盒内有公共零点的测试。最后一个测试只须量化三个实数，参数取实际的 $\Lambda,U_i,B_i,\theta$。

投影室的代表照 1379 在每个有标号的连通室中取一个。上述测试在至多 $O(r^{t-1})$ 个室中可能与代表不合。用固定维实消元后，差异必经至少一个非恒零的定次多项式的零集。由投影门槛，只需取 $\lambda$ 充分小就损失不到 $c'k$ 项。因此有一位代表通过全部测试。在代表处把所有全树多项式限制到纤维，预列所有不同多项式的对以及两种偏导对，即得结论。$\square$

**尺寸。** 若以 $R^p$ 作弱网归纳的主项，全维叶的严格余量需 $\beta<1-1/p$，故此步可取的范围为 $p>d/2$。投影室另需 $p\ge t$，等号时要另付次幂损失。这里得到的是三维纤维中的曲线约束，尚无从该约束读回所需各行的结论。

---

<a id="english"></a>

# Curve constraints for projected anchors with three omitted coordinates

## 1. Statement

Let $d=t+3$, $t\ge1$, and write an input as $(a,y)$ with $a=(1,x)$, $x\in\mathbb R^t$, $y\in\mathbb R^3$. Use general position for the working data in the partitions of [Note 1379, Sections 5 and 12](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english). Fix $(t+1)/d<\beta<1$ and a sufficiently large partition base $b$. Node degrees are at most $B=O_d(b)$. Given $c>0$, choose depth $J=J(d,b,\beta,c)$ and use the full partition tree and a projected component partition of parameter $r\ge2$. Suppose a target $S$ has fewer than $k/b^{d\beta J}$ labels per full leaf and fewer than $\lambda k/r^{t-1}$ per projected component, with $\lambda$ sufficiently small.

Consider groups of at least $ck$ target labels for which
$$
   y-\Lambda a\in U_i(a) B_i,\qquad
   B_i=\sum_{\nu=1}^3[-h_{i\nu},h_{i\nu}]p_\nu .
$$
Here $\Lambda$ is a common matrix, the $p_\nu$ form a common basis, the $h_{i\nu}$ are positive, and $U_i$ is a linear form positive on group $i$. Assume a common maximizing index as in [Note 1969, Lemma 2](1969_box_edges_and_two_directions_in_a_three_dimensional_fiber.md#frame) with the first two standard directions. Each group may impose additional bounded-complexity semialgebraic tests on $a$.

**Theorem.** Before seeing the target we can choose $O(r^t)$ projected representatives with a bounded number of polynomial pairs per representative. Each pair is either
$$
                    P(Y),Q(Y)\quad\text{or}\quad
                    P(Y),(\partial_2-\theta\partial_1)P(Y).
$$
The first type includes $Q=\partial_1 P$. Degrees are bounded by $B$, fixed before choosing $c,J$. Each pair is coprime over $\mathbb C$ for every real $\theta$. One common real $\theta$ allows every group to select a representative $a_i$ passing its tests with $U_i(a_i)>0$ and a common zero $\zeta_i$ of one of its pairs satisfying
$$
                       \zeta_i-\Lambda a_i\in 12U_i(a_i)B_i.
$$
A representative can come from outside $S$. Menu constants may depend on $J$.

## 2. The full tree

At each node use the strict sign partition of Note 1379, with at most $C_d b^d$ children of size at most the ceiling of the parent size divided by $b^d$. Perturb the node polynomials preserving all strict input signs. We may require their highest homogeneous parts in $Y$ to have the same degree $B\ge2$, be smooth as projective plane curves over $\mathbb C$, and be pairwise nonproportional throughout the tree. These are finitely many open dense conditions on the top coefficients. Smoothness follows generically from the discriminant and the example of a sum of three $B$-th powers. Smoothness implies irreducibility by Bézout, including exclusion of repeated components. The highest parts are independent of $a$. No nonzero constant directional derivative vanishes identically on such a form, since a form in only two variables is singular on the third axis. Thus the highest parts of both members of each pair are coprime. This also gives coprimality of the polynomials themselves.

On any affine $(t+1)$-flat, at most $(2C'_d b^{t+1})^J$ leaves can have their path signs weakly realized with at most one zero along the path. Indeed each node has at most $C'_d b^{t+1}$ ternary sign patterns on the flat. To use the strict sign bound of Note 1379, take a witness per pattern and test both $P\pm\epsilon$ for a sufficiently small common $\epsilon>0$. A single zero gives at most two choices of child. Multiply over levels.

## 3. Transferring a pair to a representative

Use the boxes $Z_i$ of Note 1969. Each of the twelve edges of $\Lambda a+U_i(a) Z_i$ sweeps a subset of an affine flat of dimension at most $t+1$. Two endpoint contributions depend linearly on $a$, and the remaining contribution is in one fixed direction. Thus in each group at most
$$
                  12(2C'_d b^{t+1-d\beta})^J k<ck/2
$$
target labels have paths that can be weakly realized on these edges with at most one zero. Choose $b$ first and then $J$.

For every other label use Lemma 1 of Note 1969 on the path polynomials at its projection. A pair as in the statement vanishes in the enlarged box. By finiteness of the tree at least $c'k$ labels in the group use the same pair, for a fixed $c'>0$. Existence of a zero in the enlarged box is a bounded-complexity test on the projection with three quantified reals and the actual parameters. Together with positivity and the group tests it disagrees with component representatives in at most $O(r^{t-1})$ components. Indeed after real elimination a discrepancy requires a zero of some nonidentically zero test polynomial. Take $\lambda$ sufficiently small to lose fewer than $c'k$ labels. Some representative passes all tests. Enumerate the pairs at every occupied component representative in advance. $\square$

For a recursive bound with exponent $p$, the full leaves require $\beta<1-1/p$, possible for $p>d/2$. The projected components also need $p\ge t$ with a separate loss at equality. The theorem supplies curve constraints. Recovering the required ordered rows needs an additional argument.
