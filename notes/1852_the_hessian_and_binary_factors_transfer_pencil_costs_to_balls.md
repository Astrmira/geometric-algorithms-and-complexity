# 1852　用曲线的 Hessian 排除近线分量，把线束费用转回小球费用

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [系数高度](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#curve) · [选取](1850_selecting_point_clusters_at_one_place_and_depth_from_large_heights.md#pick) · [剩余线束](1851_many_clusters_per_line_force_a_near_projective_plane.md#main) · [有限核验1](../experiments/handbook_20261223/veronese_and_hessian_costs.py) · [有限核验2](../experiments/handbook_20261223/balanced_cuts_and_exact_fits.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

**定理。** 在 [1850 第 1 节](1850_selecting_point_clusters_at_one_place_and_depth_from_large_heights.md#main) 的假设下，$H=m^{o(1)}$。

反设 $H\ge m^\gamma$。按 1850 第 2 节先保留标号，下面要在选取 $(v,t)$ **以前**给出该篇的例外集合 $Z$。若线侧为 A，取空集就与 [1851](1851_many_clusters_per_line_force_a_near_projective_plane.md#main) 矛盾。故只考虑线侧为 B。每个线侧分量视为对偶射影平面中的曲线。记其齐次式为 $F$，次数 $d\le m^{1-\delta}$，总次数至多 $m^{1+o(1)}$，且 $h_0(F)\le CdH$。后者来自 1848 式 (4)。

## 2　非线性分量能在多少处几乎含有一条直线

设 $d\ge2$，令 $J_F$ 为三元齐次式 $F$ 的二阶偏导矩阵的行列式，$e=3d-6$。以两个三维变量 $A,B$ 定义多项式
$$
        R_F(A,B)=\operatorname{Res}_{X,Y}
        \big(F(XA+YB),J_F(XA+YB)\big).                              \tag{1}
$$
右侧为两个二元齐次式的结式，第二式为常数时取该常数的 $d$ 次幂。$R_F$ 对 $A,B$ 总次数为 $2de$，对 $F$ 的系数齐次次数为 $r=e+3d$。

有 $R_F\ne0$。先嵌入复数。在一个光滑点选坐标，使点为 $[0:0:1]$，切线为第二坐标零。Euler 恒等式给出在该点
$$
                     J_F=-(d-1)^2 F_2^2 F_{11}.
$$
故若 $F$ 整除 $J_F$，局部光滑图的二阶导数处处为零。这里可在同一仿射图内对每点平移并减去切线斜率，此举只给 Hessian 行列式乘非零因子。该图是一段直线，与不可约且 $d\ge2$ 矛盾。于是共同零点只有有限多个，取一条避开它们的直线即使 (1) 非零。另一方面，任一有线性因子的 $d$ 次式 $G$ 都使 $R_G$ 恒为零。沿这个因子为零的直线，Hessian 矩阵是两个秩一矩阵之和，所以 $J_G$ 也含这个因子。

令 $S_v$ 为线侧当地矩阵，$F_v=F\circ S_v^{-1}$。设
$$
       q_v(F)=\log^+\frac{\|F_v\|_v^r}{\|R_{F_v}\|_v}.
$$
则
$$
                       \sum_v w_v q_v(F)\le C d^2 H.                \tag{2}
$$
确实，对三阶矩阵 $U$，
$$
               R_{F\circ U}(A,B)=(\det U)^{2d}R_F(UA,UB).
$$
该式由链式法则及结式的齐次性得到。取 $U=S_v^{-1}$。上估分子系数范数，用 $U^{-1}$ 反向上估 $R_F$ 的范数。标量因子因 $rd=6d+2de$ 消去。由 [1848 式 (2)](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#main) 所余的换基代价求和为 $O(d^2 H)$。原系数给出 $r h_0(F)-h_0(R_F)\le C d^2 H$。取正部的费用只在无穷处出现，至多 $O(d^2)$。事实上 (1) 的 Sylvester 矩阵只有 $O(d)$ 行，每个条目作为 $F,A,B$ 系数的多项式，其系数绝对值之和至多 $\exp(Cd)$，由二项展开和三阶行列式直接可见。所以整个结式的这一和至多 $\exp(Cd^2)$，足以给出 (2)。有限处一切多项式均为整系数。

在无穷处要求 $t>m^{2-\delta}$。若当地有一条直线，使 $F_v$ 限制在该线上的系数范数至多 $e^{-t/2}\|F_v\|_v$，则
$$
                                q_v(F)\ge t/4 .                      \tag{3}
$$
限制用酉基或整可逆基把该线移到末坐标零。以原系数范数归一，删去末坐标次数为零的项，得到含线性因子的式子。有限处换回原坐标，所有系数改动至多 $e^{-t/2}$，整系数多项式 (1) 的改动也至多如此。无穷处换基至多多付 $e^{Cd}$，代入 (1) 后至多多付 $e^{Cd^2}$，用上段的绝对系数和及 $r=O(d)$ 即知。因 $d^2\le m^{2-2\delta}$，这些代价可吸收。由含直线时的消失性得 (3)。

## 3　事先指定的例外集合

把以下所有 $(v,t)$ 放入 $Z$。

1. 无穷处 $t\le m^{2-\delta}$。
2. 某个非线性分量有 $q_v(F)\ge t/4$。
3. 至少 $m^{3/2}$ 对不同的一次分量，其所代表的线束中心在当地距离至多 $e^{-t/4}$。

第一项测度至多 $m^{2-\delta}$。第二项由 (2) 至多
$CH\sum d^2\le m^{2-\delta+o(1)} H$。第三项中每个中心的通常高度为 $O(H)$，再用 1848 式 (1)、(2)，每对的接近积分至多 $CH$，故此项测度至多 $m^{1/2+o(1)} H$。合计满足 1850 式 (1)。

按 1850、1851 取 $(v,t)\notin Z$，有 $D=m^{2+o(1)}$，$K\le m^{1+o(1)}$。保留的 $K m^{-o(1)}$ 个点组中，每个有 $m^{2+o(1)}$ 条指派线，各过组中一个实际点。指派在各组间不交，且每条线都在该组中心的 $e^{-t}$ 线束条件内。对偶地说，这些线标号靠近同一条对偶直线 $T_X$。

每组可忽略在 $T_X$ 上限制太小的一次分量，即限制范数至多 $e^{-t/2}$ 倍的分量。它们对应的所有线束中心与组中心的距离至多 $e^{-t/2}$，故两两距离至多 $e^{-t/4}$，由 $Z$ 的第三条，每组至多有 $O(m^{3/4})$ 个。每个一次分量至多贡献 $|X|\le m^{1+o(1)}$ 条指派线，因为它的中心已从实际点中删除，过该中心和实际点的直线唯一。总损失至多 $m^{7/4+o(1)}$。非线性分量由 (3) 没有这种例外。

## 4　由二元因式计入较粗精度的球

固定一组和一个所余分量。归一 $F_v$ 的系数范数为一，在适配 $T_X$ 的坐标中记限制为二元式 $G$。有 $\|G\|>e^{-t/2}$。将所指派的单位线标号投到 $T_X$ 并归一，得 $z$。末坐标模原来至多 $e^{-t}$，且标号是 $F_v$ 的零点，故
$$
                      |G(z)|\le e^{-t}
$$
在有限处成立，无穷处右边再乘 $e^{Cd}$ 即可。将 $G$ 在当地代数闭包中写成常数乘 $d$ 个单位线性因子，根为 $z_j$，计重数。有限处常数的模等于系数范数，由整式约化的乘法性即得。无穷处常数的模至少为 $e^{-Cd}\|G\|$。线性因子在单位列的取值模正是它到根的射影距离。因此
$$
             \sum_{j=1}^d \min\{t,-\log d_v(z,z_j)\}\ge t/3 .      \tag{4}
$$
根可以在扩域中，作球中心时会改用原标号。

舍掉小于 $t/(6d)$ 的项，再二进分组，可取 $2\le s\le 24d$ 的二次幂，使至少 $c s/\log(2m)$ 个根的距离至多 $e^{-2t/s}$。在全部指派中取同一个 $s$，仍有 $K m^{-1-o(1)}$ 线质量满足这一条，且 $s\le m^{1-\delta+o(1)}$。每个 $X$ 分别取这些线标号的极大 $e^{-t/s}$ 分离子集。同一组内各所选标号对应的根清单不交，按分量和重数计根。确实，若共用一个根，两个标号都在该根的 $e^{-2t/s}$ 邻域中，计及到 $T_X$ 的距离仍小于间距。有限处用超度量且可取严格大于该半径的分离，无穷处用 $t/s\gg\log m$。故每组至多取 $m^{1+o(1)}/s$ 项。

将标号分给所取中心，只用了至多 $K m^{1+o(1)}/s$ 个半径 $e^{-t/s}$ 的球，所得各组标号不交。至少一半质量在组质量 $b\ge s m^{-2-o(1)}$ 的球中，用总质量除以两倍球数即可。这些组都有 $e(U)=1-o(1)$。由 $k_0=m^{1-o(1)}$，
$$
          g_{k_0}(b)/b=\min(\sqrt b,k_0 b)\ge \sqrt s\,m^{-1-o(1)}.
$$
在 1850 式 (5) 中比较，得到
$$
                 K\sqrt s\,m^{-2-o(1)}\le K s\,m^{-3+o(1)} .
$$
这要求 $s\ge m^{2-o(1)}$，与 $s\le m^{1-\delta+o(1)}$ 矛盾。定理得证。$\square$

---

<a id="english"></a>

# The Hessian excludes near line components and transfers the cost of pencils to balls

## 1. Result

**Theorem.** Under the assumptions of [Note 1850, Section 1](1850_selecting_point_clusters_at_one_place_and_depth_from_large_heights.md#english), $H=m^{o(1)}$.

Suppose $H\ge m^\gamma$. Retain labels as in Note 1850, Section 2. We will prescribe the exceptional set $Z$ before choosing $(v,t)$. With lines of type A the empty set already contradicts [Note 1851](1851_many_clusters_per_line_force_a_near_projective_plane.md#english). Assume lines have type B. View each line-side component as a curve in the dual projective plane, with equation $F$ of degree $d\le m^{1-\delta}$. The total degree is at most $m^{1+o(1)}$ and $h_0(F)\le CdH$ by Note 1848, (4).

## 2. Where can a nonlinear curve nearly contain a line?

Let $d\ge2$ and write $J_F$ for the Hessian determinant of the ternary form $F$, with $e=3d-6$. In two vector variables $A,B$ of dimension three put
$$
        R_F(A,B)=\operatorname{Res}_{X,Y}
        \big(F(XA+YB),J_F(XA+YB)\big).                              \tag{1}
$$
This is the resultant of binary forms, with the $d$-th power of the second form as convention when it is constant. The total degree in $A,B$ is $2de$. The homogeneous degree in the coefficients of $F$ is $r=e+3d$.

We have $R_F\ne0$. Embed in the complex numbers. At a smooth point choose coordinates with point $[0:0:1]$ and tangent given by the vanishing of the second coordinate. Euler's identity gives there
$$
                     J_F=-(d-1)^2 F_2^2 F_{11}.
$$
Thus if $F$ divides $J_F$, any local smooth graph has identically vanishing second derivative. In a common affine chart one can translate each point to the origin and subtract its tangent slope, changing the Hessian determinant only by a nonzero factor. The graph would contain a line segment, contrary to irreducibility and $d\ge2$. Thus there are only finitely many common zeros, and a line avoiding them makes (1) nonzero. On the other hand every degree $d$ form $G$ with a linear factor has $R_G$ identically zero. On that line the Hessian matrix is a sum of two matrices of rank at most one, so $J_G$ shares the linear factor.

Let $S_v$ be the local matrix on lines, $F_v=F\circ S_v^{-1}$. Put
$$
       q_v(F)=\log^+\frac{\|F_v\|_v^r}{\|R_{F_v}\|_v}.
$$
Then
$$
                       \sum_v w_v q_v(F)\le C d^2 H.                \tag{2}
$$
Indeed, for any invertible three by three matrix $U$,
$$
               R_{F\circ U}(A,B)=(\det U)^{2d}R_F(UA,UB)
$$
by the chain rule and homogeneity of the resultant. Take $U=S_v^{-1}$. Bound the numerator from above and use $U^{-1}$ to bound the original norm of $R_F$ from the transformed one. Scalar factors cancel since $rd=6d+2de$. By [Note 1848, (2)](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#english) the remaining changes of frame cost $O(d^2 H)$ in total. The original coefficients contribute $r h_0(F)-h_0(R_F)\le C d^2 H$. Taking positive parts costs only $O(d^2)$ at infinity. Indeed the Sylvester matrix in (1) has $O(d)$ rows. The sum of absolute coefficients of each entry as a polynomial in the coefficients of $F$ and the variables $A,B$ is at most $\exp(Cd)$ by binomial expansion and the three by three determinant. Hence the analogous sum for the resultant is at most $\exp(Cd^2)$. At finite places all the polynomials have integral coefficients.

At infinity require $t>m^{2-\delta}$. If the coefficient norm of the restriction of $F_v$ to some local line is at most $e^{-t/2}\|F_v\|_v$, then
$$
                                q_v(F)\ge t/4 .                      \tag{3}
$$
Use a unitary or integral invertible basis taking the line to the vanishing of the last coordinate. Normalize the original coefficient norm to one and drop the terms of degree zero in the last coordinate. The resulting form has a linear factor. At finite places after changing back the coefficients have changed by at most $e^{-t/2}$, hence so has (1). At infinity the change of basis costs a factor at most $e^{Cd}$ and evaluating (1) costs at most an extra $e^{Cd^2}$ by the preceding absolute coefficient sum and $r=O(d)$. Since $d^2\le m^{2-2\delta}$ these costs are absorbed. Vanishing for a line factor proves (3).

## 3. The prescribed exceptional set

Include all the following $(v,t)$ in $Z$.

1. The archimedean range $t\le m^{2-\delta}$.
2. A nonlinear component has $q_v(F)\ge t/4$.
3. At least $m^{3/2}$ pairs of distinct linear components have pencil centers at local distance at most $e^{-t/4}$.

The first range has measure at most $m^{2-\delta}$. By (2) the second has measure at most $CH\sum d^2\le m^{2-\delta+o(1)}H$. Each pencil center in the third has ordinary height $O(H)$. By Note 1848, (1), (2), each pair has proximity integral at most $CH$, so the third range has measure at most $m^{1/2+o(1)}H$. This verifies Note 1850, (1).

Apply Notes 1850 and 1851 to get $(v,t)\notin Z$ with $D=m^{2+o(1)}$ and $K\le m^{1+o(1)}$. Each of the $K m^{-o(1)}$ retained point groups has $m^{2+o(1)}$ assigned lines through actual points of the group. The assignments are disjoint across groups and each such line satisfies the $e^{-t}$ pencil condition at the group center. Thus in the dual plane they are close to a line $T_X$.

For each group we can ignore the linear components whose restriction to $T_X$ has norm at most $e^{-t/2}$ times their coefficient norm. All their pencil centers are within $e^{-t/2}$ of the group center and therefore within $e^{-t/4}$ of one another. By the third condition defining $Z$ there are $O(m^{3/4})$ such components. Each contributes at most $|X|\le m^{1+o(1)}$ assigned lines because its pencil center was removed from the actual points and the join with an actual point is unique. This loses at most $m^{7/4+o(1)}$ lines per group. Nonlinear components have no such exceptions by (3).

## 4. Binary factors give coarser balls

Fix a group and one remaining component. Normalize $F_v$ to coefficient norm one. In coordinates adapted to $T_X$ its binary restriction $G$ has $\|G\|>e^{-t/2}$. Project a unit representative of an assigned line label to $T_X$ and normalize to get $z$. The original last coordinate has absolute value at most $e^{-t}$ and the label is a zero of $F_v$. Thus
$$
                      |G(z)|\le e^{-t}
$$
at finite places, with an extra $e^{Cd}$ at infinity. Over a local algebraic closure factor $G$ as a scalar times $d$ unit linear forms, with roots $z_j$ counted with multiplicities. The scalar has absolute value equal to the coefficient norm at finite places by multiplicativity after reduction and at least $e^{-Cd}\|G\|$ at infinity. A unit linear form on a unit column has absolute value its projective distance to the root. Consequently
$$
             \sum_{j=1}^d \min\{t,-\log d_v(z,z_j)\}\ge t/3 .      \tag{4}
$$
The roots may be in an extension. We use original labels as ball centers.

Omit terms below $t/(6d)$ and group dyadically. For a power of two $2\le s\le24d$, at least $c s/\log(2m)$ roots have distance at most $e^{-2t/s}$. Choose the same $s$ over all assignments, retaining line mass $K m^{-1-o(1)}$ with this property. We have $s\le m^{1-\delta+o(1)}$. For each $X$ take a maximal $e^{-t/s}$ separated subset of these line labels. The lists of roots used by its members are disjoint, with roots counted by component and multiplicity. Indeed two labels using the same root would be closer than the separation, even allowing for their distances to $T_X$. Use the ultrametric at finite places and $t/s\gg\log m$ at infinity. Thus there are at most $m^{1+o(1)}/s$ representatives per group.

Assign the labels to these centers. We have at most $K m^{1+o(1)}/s$ balls of radius $e^{-t/s}$ with disjoint groups of labels. At least half the retained mass lies in groups of mass $b\ge s m^{-2-o(1)}$, by dividing total mass by twice the ball count. All these groups have $e(U)=1-o(1)$. Since $k_0=m^{1-o(1)}$,
$$
          g_{k_0}(b)/b=\min(\sqrt b,k_0 b)\ge \sqrt s\,m^{-1-o(1)}.
$$
Comparison in Note 1850, (5), gives
$$
                 K\sqrt s\,m^{-2-o(1)}\le K s\,m^{-3+o(1)} .
$$
This requires $s\ge m^{2-o(1)}$, contradicting $s\le m^{1-\delta+o(1)}$. $\square$
