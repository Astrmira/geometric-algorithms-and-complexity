# 1656　近似关联表的代数高度与整表精确化门槛

2026-12-26 UTC · 手册第 2 问 · [密度生成集](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) · [复方基](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main) · [消元](1306_an_elementary_height_bound_at_regular_roots_of_sparse_chart_equations.md#english) · [English proof](#english)

<a id="main"></a>
## 1　密度和精度分别怎样进入

简单二分图两侧各至多 $m^3$ 个顶点，至少 $\Delta m^4$ 条旗，$0<\Delta\le1$，有[两向割线区间表示](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main)。它们只用于图的切分。原图有 $n$ 个顶点，另给一份实或复近似画法
$$
    |x|,|y|,|s|,|b|\le B,\qquad |y-sx-b|\le\tau
           \quad\text{于每条指定旗}.
$$
每行邻居的横坐标及每束邻居的斜率在任一半径 $\omega\in(0,1]$ 的闭盘内至多各有 $g\ge1$ 项，$B\ge2n/\omega$。写
$$
      \ell=1+\log\log(4m),\quad P=(Cg/\Delta)^C,\quad
                  W=e^P(\log(4m))^C .
$$

**定理 1。** 有绝对 $C$ 使得若 $m\ge P,\ \tau\le B^{-2C\ell}$，则可在第 1653 篇选定的诱导图 $G$ 上，用四个实际点定一个共同射影标架，得到以下结论。$G$ 两侧规模至少 $(\Delta/C)^C m^3$，旗数至少 $(\Delta/C)^C m^4$。标架矩阵与逆的范数至多 $B^C$。

1. 在各点及行原向量的最大分量图中，全部标号与一份代数模型的逐坐标差至多 $B^{C\ell}\tau$。模型坐标在一个次数至多 $e^P$ 的共同数域内。实画法有实模型。
2. 模型中任一非零的归一化点线读数或三个归一化点的行列式，其模在 $[e^{-W},e^W]$ 中。这些数以及各归一化坐标各有非零整系数定义多项式，次数至多 $e^P$，系数绝对值的对数至多 $W$。
3. 只要 $B^{C\ell}\tau<e^{-W}$，模型满足 **$G$ 的全部指定关联**。这里允许额外关联，未要求无共同邻居的标号不重合。若原画法精确，在同一标架中模型就是原画法。

$C$ 可随事先固定的有理求值复杂度增大，从而将第 2 项扩至任一这种有定义的整系数有理式。对固定密度和重数，域次数有常数界，定义多项式的对数高度有多对数界。并未假定近似画法预先来自任何数域。

## 2　在最小块解一次

在第 1653 篇的链中取 $T=(A g/\Delta)^A$，$A$ 为充分大的绝对常数，最终 $C$ 更大。在底层按第 1654 篇第 2 节再选一张图 $H$。两侧规模在 $[(\Delta/C_1)^{C_1}T^3,C_1 T^3]$ 内，旗数至少 $(\Delta/C_1)^{C_1}T^4$，最大度至多 $(C_1/\Delta)^{C_1}T$。$C_1$ 与 $A$ 无关。$H$ 满足 $11/20$ 的相对矩形界及割线关联界。

这里可以取固定 $A$ 并统一应用第 1655 篇的方基结论。若对任意大 $A$，即使用 $B^{A(1+\log\log(4T))}$ 作放大上界、$B^{-2A(1+\log\log(4T))}$ 作输入误差门槛，仍有失败例，取这样的序列。此时 $T\to\infty$，$1+\log(g/\Delta)=o(\log T)$，各项规模偏差因子都是 $T^{o(1)}$，故与第 1655 篇矛盾。标架与逆范数的 $B^A$ 界同理。选取固定可用的 $A$，使 $H$ 每侧至少 $T^{2.7}$ 个顶点。

解出该图的正则方基后，按第 1653 篇生成其余全部顶点。误差分析先用实际标架的逆回到原图。在每步选取两个原邻居，参数差大于 $\omega$。其方向的夹角正弦至少 $\omega/(4B^2)$。精确叉积给出的新方向距实际目标至多前一误差加 $\tau$ 再乘 $B^{O(1)}$，由两列的最小非零奇异值下界得到。初始误差至多 $B^{O(\ell)}\tau$，仅有 $O(\ell)$ 轮，故各次输入保持独立，误差至多 $B^{O(\ell)}\tau$。变回标架并选实际向量的最大分量归一，仍有同阶误差。只在首尾用标架变换。实际计算模型时始终在标架图做齐次叉积，实输入保持实数。每条旗的模型读数至多 $B^{C\ell}\tau$，已将各固定因子吸收进 $C$。

## 3　长表达式只增大求值的次数

方基用 $r=2|V(H)|-8=O(T^3)$ 个未知分量，方程次数至多二，系数一范数至多常数。正则性与第 1306 篇给出共同域次数至多 $3^r$，也可用下述计算直接得到。标架图中从方基根出发，各次叉积不作中间除法。展开后的叶数至多 $q=2^{O(\ell)}=(\log(4m))^{O(1)}$。因此每个所需值均是该根上两个整系数多项式 $U,V$ 的商，每一项的次数及系数一范数的对数至多 $C_2 q$，$V$ 的求值非零。

设方程为 $F_i(Z)=0$。对 $U,V$ 使用同一次形变 $s Z_i^3=F_i(Z)$ 和同一组 $3^r$ 个各变量次数小于三的单项式。乘以 $U$ 或 $V$ 再逐项降次，固定归约顺序，每条路径至多 $2r+C_2q$ 步。乘以对应的同一幂次的 $s$ 清分母，所得矩阵 $M_U,M_V$ 各行的系数一范数至多 $\exp(O(r+q))$。

取 $U$ 分量的单值多项式时用 $\det(s^{2r+C_2q}X\,{\rm Id}-M_U)$，取整指数。该式非零。沿正则根的隐函数分支，最低非零 $s$ 次项的系数多项式在原根的 $U$ 值上为零。$V$ 同理。对所有坐标及能分离任意给定有限根集的整数线性形式也适用，故正则根和每根的域次数至多 $3^r$。为处理商，**分别**取 $U,V$ 的单值多项式，去掉零根因子后由初等根界得到非零商的上下界。若 $U$ 值为零，直接用 $X$。否则用两多项式的非零根之比构造定义式，等价地对 $P_U(XY)$ 和 $P_V(Y)$ 就 $Y$ 作结式。最高次数至多 $9^r$。原行列式的系数对数界至多 $O(3^r(r+q+1))$，展开结式后至多 $\exp(O(r+1))(q+1)$。增大 $C$ 得第 2 项。比较非零下界与第 2 节的读数上界即得第 3 项。$\square$

给分母另加一个高次数方程再用统一最高次数消元会多付依赖 $q$ 的域次数。上述处理使 $q$ 只出现在高度估计中。

<a id="english"></a>
# Algebraic height and an exactness threshold for approximate incidence tables

**Abstract.** On a common large induced graph, one regular system at a small scale yields an algebraic model for the full approximate drawing. At fixed density and local multiplicity the field degree is bounded and the logarithmic heights are polylogarithmic. An explicit comparison of precisions guarantees every prescribed incidence on this graph.

## 1. Statement

A simple bipartite graph has at most $m^3$ labels on each side, at least $\Delta m^4$ edges, $0<\Delta\le1$, and [two secant interval representations](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english). The latter are used only to cut the graph. For $n$ original vertices consider a real or complex approximate drawing with
$$
    |x|,|y|,|s|,|b|\le B,\qquad |y-sx-b|\le\tau\quad\text{on edges}.
$$
On each row or pencil any closed disk of radius $0<\omega\le1$ contains at most $g\ge1$ neighboring abscissae or slopes, respectively. Assume $B\ge2n/\omega$. Put
$$
      \ell=1+\log\log(4m),\quad P=(Cg/\Delta)^C,\quad
                  W=e^P(\log(4m))^C .
$$

**Theorem 1.** For an absolute $C$, if $m\ge P$ and $\tau\le B^{-2C\ell}$, the induced graph $G$ of [Note 1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english) has the following properties. Its side sizes are at least $(\Delta/C)^C m^3$ and it has at least $(\Delta/C)^C m^4$ edges. Choose a common frame of four actual points, with matrix and inverse norms at most $B^C$.

1. Normalize each point and line column by a largest component of the actual vector in this frame. All coordinates are within $B^{C\ell}\tau$ of one algebraic model over a common field of degree at most $e^P$. Real input permits a real model.
2. Each nonzero normalized point-line reading and each nonzero determinant of three normalized points in the model has modulus in $[e^{-W},e^W]$. Each such value and each normalized coordinate satisfies a nonzero integer polynomial of degree at most $e^P$ and log coefficient bound at most $W$.
3. If $B^{C\ell}\tau<e^{-W}$, the model satisfies **all prescribed incidences of $G$**. Extra incidences are allowed. Labels without common neighbors need not remain distinct. For exact input the model equals the original drawing in this frame.

Part 2 extends to any fixed complexity of defined rational evaluations with integer coefficients by increasing $C$. At fixed density and multiplicity the field degree is bounded and the logarithmic coefficient bound is polylogarithmic. The input coordinates have no arithmetic restrictions.

## 2. One solve in the smallest group

Take $T=(Ag/\Delta)^A$ in the chain of Note 1653 for a sufficiently large absolute $A$, taking the final $C$ larger. Within the bottom graph choose $H$ as in [Section 2 of Note 1654](1654_a_density_only_bound_for_complex_drawings_and_their_coordinate_fields.md#english). Its side sizes lie between $(\Delta/C_1)^{C_1}T^3$ and $C_1T^3$, its edge count is at least $(\Delta/C_1)^{C_1}T^4$ and its maximum degree at most $(C_1/\Delta)^{C_1}T$, with $C_1$ independent of $A$. It has the relative rectangle exponent $11/20$ and the secant incidence bound.

A fixed $A$ suffices for the [regular basis theorem](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#english) on $H$. Indeed suppose arbitrarily large $A$ admit counterexamples even with amplification bound $B^{A(1+\log\log(4T))}$ and input threshold $B^{-2A(1+\log\log(4T))}$. On this sequence $T\to\infty$, $1+\log(g/\Delta)=o(\log T)$, all size losses are $T^{o(1)}$, and that theorem gives a contradiction. Include the $B^A$ bound for matrix and inverse in the same argument. Fix an admissible $A$ large enough to have at least $T^{2.7}$ vertices per side of $H$.

From the regular root on $H$ generate the remaining vertices by Note 1653. For error analysis undo the frame first. At each step choose two true neighbors separated by more than $\omega$ in their parameter. The sine of their angle is at least $\omega/(4B^2)$. The exact cross product of the two approximations gives a direction within $B^{O(1)}$ times the previous error plus $B^{O(1)}\tau$ of the actual target, by the lower bound on the smaller singular value of the two unit columns. The initial error is at most $B^{O(\ell)}\tau$. In $O(\ell)$ rounds all inputs stay independent and the resulting error is at most $B^{O(\ell)}\tau$. Return to the frame and normalize by the largest components of the actual vectors, keeping the same form of bound. Only the two ends use frame changes. Compute the algebraic model entirely in the frame by homogeneous cross products, preserving reality for real input. Every prescribed model reading is at most $B^{C\ell}\tau$ in modulus, absorbing constant factors into $C$.

## 3. Degree of the evaluation versus degree of the system

The square system has $r=2|V(H)|-8=O(T^3)$ unknowns, degree at most two and bounded coefficient one-norms. Its regular root has joint field degree at most $3^r$ by the [deformation argument](1306_an_elementary_height_bound_at_regular_roots_of_sparse_chart_equations.md#english) detailed below. From these coordinates take homogeneous cross products without intermediate division. The unfolded trees have at most $q=2^{O(\ell)}=(\log(4m))^{O(1)}$ leaves. Every required value is thus a quotient of integer polynomials $U,V$ at the root, of degrees and log coefficient one-norms at most $C_2 q$, with nonzero denominator.

For the equations $F_i(Z)=0$ deform to $sZ_i^3=F_i(Z)$ and use the $3^r$ monomials of individual degrees below three. Multiply by $U$ or $V$ and reduce termwise in a fixed order. Every branch takes at most $k=2r+\lceil C_2 q\rceil$ steps. Multiply by $s^k$ to clear denominators. The resulting matrices $M_U,M_V$ have row coefficient one-norms at most $\exp(O(r+q))$.

The polynomial $\det(s^k X\,{\rm Id}-M_U)$ is nonzero. On the implicit branch of the regular root the monomial vector with a constant entry one gives an eigenvector for $s\ne0$. Taking the coefficient of the lowest nonvanishing power of $s$ gives an integer polynomial vanishing on the original value of $U$. The same works for $V$. Applying this also to coordinates and integer linear forms separating any specified finite root list bounds the number of regular roots and each joint field degree by $3^r$. Treat the two evaluations separately. After removing zero root factors, elementary root bounds in both directions give the required bounds on the nonzero quotient. If the numerator vanishes use $X$ directly. Otherwise take the resultant of $P_U(XY)$ and $P_V(Y)$ in $Y$, using the two equations without zero roots. This is nonzero, with degree at most $9^r$ in $X$. The initial determinant gives log coefficient bound $O(3^r(r+q+1))$ and expansion of the resultant gives at most $\exp(O(r+1))(q+1)$. Increase $C$ to obtain Part 2. Comparing its nonzero lower bound with the reading bound of Section 2 gives Part 3. $\square$

The separate evaluations keep the expression size $q$ in the height estimate, with no dependence on $q$ in the field degree.
