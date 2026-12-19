# 760　一个实系数的正则关联方程组必须同时产生近线性多层行列式

2026-12-19 · [English proof](#english) · [固定标架](759_a_projective_frame_and_one_coordinate_for_near_critical_tables.md#main) · [共同横窗](571_common_horizontal_windows_with_long_subchains_after_recovery.md#quantile) · [长行的全部误差](751_a_single_positive_singular_direction_carries_all_late_errors.md#main) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　只在齐次坐标中看答案

若平面凸集弱网上界没有任何固定幂次改进 $O(R^{3/2-\epsilon})$，取 758、759 的序列、$A,Q,\tau,B_0$。$A\le Q^{O(\log^4(2m))}$。固定任意整数 $k\ge1$。

**定理 1。** 可取一份 759 的整数关联方程组，含一个附加的实系数 $\theta$。在该篇指定的精确正则解中，有 $m^{3+o(1)}$ 个标号向量 $p_u$，有 $m^{3+o(1)}$ 行，各行三组标号，每组 $m^{1-o(1)}$ 项。两行至多共用一个标号。行被分到一列正闭区间，满足

* 依次相邻区间的下端与前一区间上端之比至少 $\exp((\log m)^k)$。每区间每标号用至多 $m^{o(1)}$ 次，至少有 $m^{1-o(1)}$ 个非空区间。
* 从一行三组各取任意一项 $u,v,t$，全部
$$
                           |\det(p_u,p_v,p_t)|                       \tag{1}
$$
落在本行指定区间，行列式的符号在所有这些选择和行中相同。每区间可取标号不交的三元组，总数 $m^{4+o(1)}$。
* 在精确解的无穷范数 $Q^{-B_0}\tau_1$ 邻域中，上述行列式相对于中心的改变量至多 $Q^{-B_0}$。这里 $\tau_1$ 为 758 中另一个早于目标的高度，不要求扰动后仍为方程的解。

判断这些行列式的数值只用解本身。相对于回到原平面重新计算内插误差，这里无需再给一个实射影变换。各列的区间可从数值取极值得到，不作方程输入。

<a id="windows"></a>

## 2　先使所有长弦的横距可比

用 751 的 $F$ 段长行。每行三组之间的横距至少为 $w=8/Q$。在原始横坐标上用 [571 §3](571_common_horizontal_windows_with_long_subchains_after_recovery.md#quantile) 的方法，各组可再留 $m^{1-o(1)}$ 项，保留 $m^{3+o(1)}$ 行，使第一与第三组间的全部横距在同一 $[d,2d]$ 内。这里说明该方法的条件。

* [370 命题 1](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) 给出以任意抽中标号为中心的二进档，除 $m^{o(1)}$ 项外至多 $m^{o(1)}$ 个有符号档。删项及共同横向正仿射变换仍保留此性质。758 的纵向变化不动横坐标。
* 设各组先剪到 $d_1=m^{1-o(1)}$。取 $b=m^{o(1)}\to\infty$ 覆盖档数和例外数，取 $t=\lceil d_1/b^4\rceil$。按 571 的估计，把全表按横序均分为 $G=m^{o(1)}$ 块，可使除 $o(J')$ 行外任何块在任一行都少于 $t$ 项，$J'$ 为此处行数。该估计对行和块用 397，例外行数至多 $O(N\log m/t+N^2\log m/(Gt^3))$，足以选 $G$。
* 每档再切为常数个小区间，使直径小于最短档距的 $1/100$。固定一组中的一点作中心，另一组中不能落在含该组至少 $t$ 项的小区间的点至多 $b+O(bt)=o(d_1)$。故可在首尾两组各选一代表，彼此均满足这个要求。各自保留相应区间中的 $t$ 项。每区间都含某个全表块首项的横坐标，按这两个首项选行数最多的一类即可。两端区间长度均至多代表间距的 $1/100$，所以统一后的最大最小横距比小于二。中间组直接保留。

<a id="charts"></a>

## 3　坐标图的三个缩放因子

用 759 式 (3)，每个标号有一个分量 $j(u)$，且
$$
               p_u^0=\lambda_u G P_u,\qquad
               \lambda_u=\gamma_{j(u)}/\beta_{u,j(u)},\qquad
               1/3\le|\beta_{u,j(u)}|\le1 .
$$
这里 $G$ 改指射影矩阵。每行每组只留 $(j(u),\operatorname{sgn}\lambda_u)$ 最多的一类，再选三组类别组合相同的最多行。只损失常数倍。于是有一个全表共用的正数 $C_*$，使
$$
             C_*\le |\det G|\,|\lambda_u\lambda_v\lambda_t|
                         \le 27 C_*,\qquad C_*^{\pm1}\le A^{O(1)}.
$$
作实际代入，
$$
   |\det(p_u^0,p_v^0,p_t^0)|
        =|\det G|\,|\lambda_u\lambda_v\lambda_t|\,(x_t-x_u)L_{uvt}(Y).
$$
符号由三类和 $\det G$ 决定，因为 $L_{uvt}(Y)>0$。从真实变换点到精确解再到第 1 节的邻域，每一行列式的改变量至多 $A^{O(1)}(\tau+Q^{-B_0}\tau_1)$。原值至少 $A^{-O(1)}Q^{10B_0}\tau_1/32$，其中已用 $x_t-x_u\ge 8/Q$。故符号保留，两次相对损失都小于 $Q^{-B_0}$。

把 751 的区间 $[a,b]$ 换成 $[C_*d a/2,108 C_*d b]$ 可容下对应行列式。原相邻区间分开至少两倍，故按原区间次序模
$$
                  1+\lceil\log_2(216\exp((\log m)^k))\rceil
$$
取行数最多的一类，仍有 $m^{3+o(1)}$ 行，达到所需分离。每区间关联数至多 $Nm^{o(1)}$，而所留总关联数为 $m^{4+o(1)}$，给出区间数。逐行配出各组互不重复的三元组，再在每个区间贪心取匹配，仅损失 $m^{o(1)}$ 倍。$\square$

<a id="algebraic"></a>

## 4　实数输入和代数次数

这一个正则解的全部坐标都代数于 $\mathbb Q(\theta)$。否则对它们生成的有限生成域选相对超越基，对一个基元取导数一、其他基元取零，再按 755 延拓至代数部分。方程两侧求导，雅可比可逆迫使所有解坐标导数为零，矛盾。

这一步没有把坐标表示成 $\theta$ 的有界次有理函数。变量数仍为 $m^{3+o(1)}$，方程的选支及消元后的次数仍需控制。单看一个实系数和逆范数，不能排除许多尺度。

<a id="english"></a>

## English proof

Suppose there is no fixed power improvement on exponent $3/2$ for planar weak nets. Use 758 and 759, so $A\le Q^{O(\log^4(2m))}$. Fix any integer $k\ge1$. A single exact regular solution of the system in 759 with one extra real coefficient $\theta$ has $m^{3+o(1)}$ label vectors $p_u$ and $m^{3+o(1)}$ rows, each with three groups of $m^{1-o(1)}$ labels. Distinct rows share at most one label. The rows have assigned positive closed intervals separated by factors at least $\exp((\log m)^k)$. Each label occurs at most $m^{o(1)}$ times per interval and at least $m^{1-o(1)}$ intervals are nonempty. For every choice of one label $u,v,t$ from each group in order, the determinant has the same sign across all rows and choices, and its absolute value belongs to the assigned interval. One can select $m^{4+o(1)}$ triples in total, disjoint within intervals. In the sup ball of radius $Q^{-B_0}\tau_1$ around this solution all these determinants change by a relative amount at most $Q^{-B_0}$ even without imposing the equations on the perturbations.

Use the late rows in $F$ from 751. Different groups have horizontal gaps at least $w=8/Q$. We first make all first-to-last distances lie in one interval $[d,2d]$ using 571 §3. By 370, relative to any sampled label, signed horizontal differences within each row occupy at most $m^{o(1)}$ dyadic bins outside $m^{o(1)}$ exceptions. Deletion and common positive affine normalization preserve this property. Truncate groups to $d_1=m^{1-o(1)}$ entries and let $b=m^{o(1)}\to\infty$ dominate both counts. Put $t=\lceil d_1/b^4\rceil$. Split the full label set into $G=m^{o(1)}$ nearly equal consecutive blocks in horizontal order. By 397 as in 571, the number of rows meeting some block in at least $t$ labels is at most $O(N\log m/t+N^2\log m/(Gt^3))$. Choose $G$ large enough to lose a vanishing fraction.

Split each signed bin into a constant number of intervals of diameter at most one hundredth of the minimum distance in the bin. With a center in one group at most $b+O(bt)=o(d_1)$ positions of the other group are exceptional or in intervals with fewer than $t$ positions of that group. Choose representatives in the first and last groups good in both directions and keep $t$ entries in each resulting interval. Each interval contains the abscissa of a first label of a global block. Pigeonhole on the two first labels. The interval diameters are at most one hundredth of the representative separation, giving a common distance ratio below two. Keep the middle group.

Now $G$ denotes the projective matrix of 759. We have $p_u^0=\lambda_u G P_u$ with $\lambda_u=\gamma_{j(u)}/\beta_{u,j(u)}$ and $1/3\le|\beta_{u,j(u)}|\le1$. In each row and group retain a largest class by index and multiplier sign, then keep the largest common triple of classes across rows. For a common $C_*>0$,
$$
             C_*\le |\det G|\,|\lambda_u\lambda_v\lambda_t|
                      \le27 C_*,\qquad C_*^{\pm1}\le A^{O(1)} .
$$
The absolute determinant before correction is this multiplier times $(x_t-x_u)L_{uvt}(Y)$, with a common sign by strict concavity. From these points to the exact solution and then throughout the stated ball the changes are at most $A^{O(1)}(\tau+Q^{-B_0}\tau_1)$. The initial magnitude is at least $A^{-O(1)}Q^{10B_0}\tau_1/32$ by 751 and $x_t-x_u\ge8/Q$. This gives the claimed relative bounds.

Enlarge the old intervals $[a,b]$ to $[C_*da/2,108 C_*db]$. In the original order take a heaviest residue class modulo $1+\lceil\log_2(216\exp((\log m)^k))\rceil$ by row count. Since the original gaps are at least two, this gives the required separation with $m^{3+o(1)}$ rows. Each interval carries at most $Nm^{o(1)}$ incidences, proving the interval count. Form disjoint triples in each row and greedily match within intervals, losing a factor at most $m^{o(1)}$. These determinant evaluations use the solution itself and require no inverse projectivity. $\square$

All solution coordinates are algebraic over $\mathbb Q(\theta)$. Otherwise choose a transcendence basis of their finitely generated extension and differentiate with respect to one basis element, extending as in 755. Differentiating the equations and using the invertible Jacobian forces all coordinate derivatives to be zero, a contradiction. This gives no bounded-degree rational representation. The number of variables is still $m^{3+o(1)}$ and the branch and elimination degrees matter.
