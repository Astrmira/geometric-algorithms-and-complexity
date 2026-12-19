# 753　不翻转任何三点朝向的极射线也保留全部晚期尺度

2026-12-19 · [English proof](#english) · [早期矩阵的谱隙](751_a_single_positive_singular_direction_carries_all_late_errors.md#spectrum) · [选早期方程的版本](752_one_basis_of_exact_early_chords_for_all_late_error_ratios.md#main)

<a id="main"></a>

## 1　可以改为保留全表的弱符号

用 751、752 的标号、$M_0,L_0,Y,D=L_0(Y)$ 和晚期三点。记 $\mathcal A=\operatorname{span}(1,x)$。将任一有序三标号的朝向写成高度 $Z$ 的线性式
$$
             C_{ijk}(Z)=(x_j-x_k)Z_i+(x_k-x_i)Z_j+(x_i-x_j)Z_k .
$$
此处中间点在弦上方取正。允许横坐标并列。称 $Z$ 保留一个线性式在 $Y$ 上的弱符号，若原值为零则仍为零，原值非零则允许变成零或保持原符号。

**定理 1。** 存在 $Z$ 保留全体 $C_{ijk}$ 的弱符号，并有 $L_0(Z)=D$。在 $Z$ 上为零的朝向式中可取 $N-3$ 个线性无关者，记其矩阵为 $R$。有
$$
  \ker R=\mathcal A+\mathbb R Z,\qquad
  \left| L_P(Z)/L_P(Y)-1\right|\le Q^{-B_0}
                        \quad\text{对每个晚期三点组 }P.               \tag{1}
$$
特别地，晚期保留链仍严格凹，所有其余早期链仍弱凹。用 752 的两个单点行和末行读出，$\Delta_R(L_P)/\Delta_R(L_0)=L_P(Z)/D$ 仍然成立。

这一次 $R$ 允许使用整个表的朝向式。若只要求早期各行弱凹，可改用**早期相邻三点式**作为全部 $N-3$ 个等式。两种选择均未断言 $R$ 具有 752 的条件数。

<a id="ray"></a>

## 2　一条极射线足够

在 $\mathcal A^\perp$ 上作计算，先减去 $Y$ 的仿射正交分量。考虑有限族 $\mathcal L$，包括 $M_0$ 的各行和 $L_0$，再加上全体朝向式。所有形式消去 $\mathcal A$，公共核由 751 恰为 $\mathcal A$。要求保持它们在 $Y$ 上的弱符号，得到一个无直线的闭多面锥。把原来非零各式乘原符号后相加，所得 $p$ 在锥中任一非零向量上严格正。因此 $p=1$ 的截面紧，维数至多 $N-3$。

在截面上把 $Y/p(Y)$ 写成至多 $N-2$ 个顶点的凸组合。具体地，可沿当前面的直线取两端点反复降低维数得到有限顶点组合，再按仿射相关消去多余项。乘回 $p(Y)$ 并吸收各系数，得到
$$
               Y=Z_1+\cdots+Z_s\pmod{\mathcal A},\qquad s\le N-2 .
$$
每个 $Z_j$ 都在一条极射线上。因没有抵消，对所有 $L\in\mathcal L$ 有 $|L(Z_j)|\le|L(Y)|$。取一个满足 $L_0(Z_j)\ge D/(N-2)$ 的分量，令 $Z=D Z_j/L_0(Z_j)$。则
$$
             L_0(Z)=D,\qquad \|M_0 Z\|_2\le (N-2)\|M_0Y\|_2.       \tag{2}
$$
截面顶点的活动齐次条件在 $\mathcal A^\perp$ 上的秩恰为 $N-3$，否则还可在 $p=1$ 上双向移动。$L_0$ 不活动，早期端点式都与某个朝向式成比例，故可用朝向式给出所需 $R$。

<a id="compare"></a>

## 3　用早期谱隙把一个标定值传到所有三点

取 $M_0$ 的第三个单位右奇异向量 $v$，与 $\mathcal A$ 正交。模去 $\mathcal A$ 写
$$
          Y=c v+y,\qquad Z=c' v+z,\qquad y,z\perp v .
$$
由 (2) 和 751 所用的早期第四奇异值下界，
$$
                  \|y\|_2+\|z\|_2\le A^{O(1)}\tau .
$$
因 $D>Q^{10B_0}\tau/32$ 且 $A^{O(1)}=Q^{o(B_0)}$，两份标定等式给
$$
            cL_0(v)=D+O(A^{O(1)}\tau),\qquad
            c'L_0(v)=D+O(A^{O(1)}\tau).
$$
故 $c\ne0$ 且 $|c'/c-1|\le Q^{-8B_0}$。这一步不要求 $|L_0(v)|$ 本身有固定下界。对每个晚期式，
$$
          |L_P(Z)-(c'/c)L_P(Y)|\le 2(\|z\|_2+|c'/c|\|y\|_2) .
$$
用 $L_P(Y)>Q^{10B_0}\tau_1/32,\ \tau_1\ge\tau$ 即得 (1)。

若只用早期相邻三点，取 $\mathcal L$ 为这些式、$M_0$ 的行及 $L_0$。原链严格凹，保留弱符号使相邻段斜率非增，故每个端点内插式是相邻三点式的非负线性组合。也可直接看活动条件，若内部一点落在端点弦上，整条弱凹链必共线。此时该行端点式属于本行活动相邻式的张成空间，因为本行所有相邻式的共同核恰是仿射高度。于是仍可取 $N-3$ 个活动相邻式。$\square$

**没有推到的结论。** $Z$ 可以产生新的共线三点。这里保留的是符号的单向条件和指定晚期误差，未证明整个原输入的弱网最优值在该变换下不变。

<a id="check"></a>

## 4　有理数复核

[复核程序](../experiments/verify_one_direction_and_orientation_rays.py)检查 15,625 对二次多项式的朗斯基判零、165 组三方向插值和 219,580 组二进指数。九张格点表有三张早期核为三维，另六张扰动后为二维。对固定三处高度补方的子式，检查 432 次换行和 756 个三点比，其中 648 个若漏掉横距因子即错误。另在有横坐标并列及无并列的表上分解极射线，共检查 340 个活动秩和 840 次朝向无抵消。有限核验没有测试渐近谱隙，也没有用固定三处高度的补方代替 752 证明中的奇异子空间。

<a id="english"></a>

## English proof

Keep the notation of 751 and 752, put $D=L_0(Y)$ and let $\mathcal A=\operatorname{span}(1,x)$. The form
$$
       C_{ijk}(Z)=(x_j-x_k)Z_i+(x_k-x_i)Z_j+(x_i-x_j)Z_k
$$
measures orientation with a positive sign for a middle point above its chord in increasing horizontal order. Allow repeated abscissae. Preserving a weak sign means that a zero stays zero and a nonzero value can either keep its sign or become zero.

There exists $Z$ preserving all weak orientation signs, with $L_0(Z)=D$ and $N-3$ independent orientation forms vanishing on $Z$. Their matrix $R$ has kernel $\mathcal A+\mathbb R Z$. Every retained late triple satisfies $|L_P(Z)/L_P(Y)-1|\le Q^{-B_0}$. In particular all those chains stay strictly concave. The cofactor ratios of 752 again give $L_P(Z)/D$. Here $R$ may use any orientation forms. If only weak concavity on the early rows is required, the independent equations can all be chosen from consecutive triples of early rows. Neither choice claims a conditioning bound for $R$.

Work on $\mathcal A^\perp$ by removing the affine part of $Y$. Take the forms of $M_0$, the calibration $L_0$ and all orientations. Their common kernel before restriction is $\mathcal A$ by 751, so preserving their weak signs defines a pointed closed polyhedral cone. Sum the initially nonzero forms after multiplying each by its original sign. This sum $p$ is positive at every nonzero point of the cone. Thus the section $p=1$ is compact of dimension at most $N-3$. Express $Y/p(Y)$ as a convex combination of at most $N-2$ vertices by splitting along lines in faces to reach vertices and eliminating affine dependencies. Absorb weights and scale back to get $Y=\sum_{j=1}^s Z_j$ modulo $\mathcal A$, with $s\le N-2$ and each component on an extreme ray.

There is no cancellation in any listed form. Choose a component with $L_0(Z_j)\ge D/(N-2)$ and scale it to $Z=D Z_j/L_0(Z_j)$. Then $L_0(Z)=D$ and $\|M_0 Z\|_2\le (N-2)\|M_0Y\|_2$. The active homogeneous forms at a vertex have rank $N-3$ on $\mathcal A^\perp$, since otherwise motion in both directions within the section is possible. The calibration is inactive. Every endpoint form is proportional to an orientation, giving the asserted choice of $R$.

Let $v$ be the third unit right singular vector of $M_0$ perpendicular to $\mathcal A$. Write $Y=cv+y,Z=c'v+z$ modulo $\mathcal A$, with the remainders perpendicular to $v$ in $\mathcal A^\perp$. The fourth singular value bound of 751 gives $\|y\|_2+\|z\|_2\le A^{O(1)}\tau$. Both $c L_0(v)$ and $c'L_0(v)$ equal $D+O(A^{O(1)}\tau)$. As $D>Q^{10B_0}\tau/32$ and $A^{O(1)}=Q^{o(B_0)}$, we have $c\ne0$ and $|c'/c-1|\le Q^{-8B_0}$. No separate lower bound on $|L_0(v)|$ is needed. Now
$$
  |L_P(Z)-(c'/c)L_P(Y)|\le 2(\|z\|_2+|c'/c|\|y\|_2).
$$
Use $L_P(Y)>Q^{10B_0}\tau_1/32$ and $\tau_1\ge\tau$ to conclude.

For the early-row version replace the list of orientations by consecutive early triples. Their weak signs give nonincreasing consecutive slopes. An internal point of a weakly concave chain touching the endpoint chord forces the whole chain to be collinear. Thus each active endpoint form lies in the span of the active consecutive triples of its row since their common kernel there consists of affine heights. This proves the second choice of equations. $\square$

New collinearities are possible. This argument does not assert invariance of the original optimal weak net size.

The rational verifier in Section 4 checks quadratic Wronskians, interpolation in three directions, the exponent inequalities, row replacements and determinant ratios on nine grids, and extreme ray decompositions with or without horizontal ties. On the grids the checks use three coordinate anchors for the finite determinant identities. They do not establish the asymptotic singular value gap or replace the spectral subspace in 752.
