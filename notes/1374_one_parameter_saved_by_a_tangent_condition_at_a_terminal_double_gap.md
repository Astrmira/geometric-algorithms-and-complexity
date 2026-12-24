# 1374　末端双缺口的平行切线约束少用一个参数

2026-12-24 UTC · 手册第 2 问 · [平行切线](1373_two_repeated_cancellations_after_rescaling_force_a_pair_of_parallel_tangents.md#main) · [单项读数](1372_reading_a_hidden_coordinate_from_a_polynomial_and_its_first_derivatives.md#read) · [移动锚点](1371_interpolating_projected_anchors_and_testing_a_single_omitted_curve.md#perturb) · [有限锥覆盖](1369_a_finite_cone_cover_for_polynomial_tests_at_the_parameter_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　带公共切向的点对只有一次函数空间增长

给定两份次数不超过 $B$ 的非零平面多项式。考虑各取一个实光滑零点组成的点对，要求两条曲线在相应点都有非零曲率且切线平行。点对集合上总次数至多 $e$ 的多项式限制空间维数为
$$
                               O_B(1+e).                             \tag{1}
$$
这里不计重数，对曲线是否不可约没有预设。

**证明。** 在每个光滑零点，原多项式恰有一个消失的实不可约因子，它的重数为一。其他因子都不消失。逐对处理这些不可约因子 $F,G$，只需处理确有相应点对的情形。取过这一对点的两小段光滑弧。单条弧上消失的多项式必被相应因子整除。可先转到使弧的第一坐标非常数的坐标系。若不整除，则由高斯引理，两多项式在以第一变量有理函数为系数域的第二变量多项式环里互素。清分母后得到一个非零的第一变量多项式在整条弧上消失，矛盾。

两份分次首项约简后的单项式分别在两条弧上线性无关，其乘积在弧的直积上线性无关，先固定第二点再固定第一点即可验证。于是按两个多项式的分次首项分别约简，次数至多 $e$ 的余式空间维数记为 $H(e)$，这也是在弧直积上限制的维数。每个精确次数至多有 $O_B(1)$ 个单曲线标准单项式，故
$$
                     H(e)-H(e-c)=O_{B,c}(1+e)
$$
对固定非负整数 $c$ 成立，负次数取零。

令 $T=\det(\nabla F,\nabla G)$，两行分别在两点上取值。$T$ 在弧直积上不恒零，事实上固定一点，另一点的切向在所取点附近严格变化。缩小弧使不平行的点对稠密。乘 $T$ 在上述余式空间中是单射，因为乘积在弧直积上为零则原函数在稠密子集为零。所有这些乘积在**全部**满足 $F=G=T=0$ 的点对上为零，而两份约简同样在全部点对上有效。故目标维数至多 $H(e)-H(e-\deg T)=O_B(1+e)$。对有限因子对求和即得 (1)。若原多项式之一为非零常数则集合为空。$\square$

<a id="end"></a>

## 2　两条末端测试同时失去主项时

令两行均在末尾缺失。固定两个不同的左侧锚点，例如最后两个。在较前的一批工作组上，用 1371–1372 各做一次空出一条曲线的测试。倍率取充分大，$\epsilon$ 取 1373 的值。先去掉各实际锥的异常标号以及 1372 的有界个例外组。

若足够多组中至少一半余下标号有至少一个测试满足 $|A_i|\ge\epsilon M_i$，由 1372 的有限种选择可在所需组上读出 $g$ 或 $h$。否则，从任意 $N(B)$ 个两份测试同时失去主项的不同组各取一个标号。这两种情况由取足够多的前批组保证。

对所取标号 $v_s=(a_s,y_s)$，以 $\ell_{is}=\lambda_i(a_s)$、$g_s=\widetilde g(v_s)$、$h_s=\widetilde h(v_s)$ 用 1373。1371 式 (1)、(2) 保证分母的符号、相对比值界及增长条件。将这两锚点移到 1373 保证的两个光滑点，其余不动。按 1371 第 3 节，对严格较后、预留的另一批工作组，
$$
             y-\sum_i\lambda_i(a)\zeta'_i=p g'(v)+q h'(v),\qquad
             g'/g=1+O_m(1/H),\quad h'/h=1+O_m(1/H).                \tag{2}
$$

<a id="menu"></a>

## 3　把移动后的残量加入预选单

导数阶数只有固定种选择，偏导方向是已知物理方向。对每种选择，把相应两条导数零曲线上的光滑、曲率非零且切向平行的点对，和其余 $m-2$ 条原曲线取直积。由 (1) 及 1368 的单曲线约简，参数集合上总次数至多 $e$ 的函数空间维数至多
$$
                             C_{m,B}(1+e)^{m-1}.
$$
只保留导数多项式不恒零的选择。对 (2) 左端两个物理坐标一起应用 1369。于是与空出一个参数时一样，只有 $O(s^{m-1}\log^{O(1)}(2s))$ 张异常表，各含至多 $2n/s$ 个标号。这里枚举的是一对导数阶数，**没有枚举所取的工作标号**。

以欧氏坐标的最大范数比较 $\|p\|_\infty g'$ 与 $\|q\|_\infty h'$。两大小之比逐组下降至少 $H/2$ 倍，故至多一组中有标号满足两者在四倍内。舍去该组，两向量之和的范数与较大者之比在 $[3/4,5/4]$ 中。按较大者、取范数的坐标及该坐标在 1369 中的最大项分类。非异常标号上总有一份已知读数与 $g$ 或 $h$ 只差固定倍数及一个共同单位。保留正比例的组与组内标号即可固定读法。

只要各实际异常表删去的项数小于各组质量的一小部分，上述论证给出任意预定常数个可用工作组。若两行在开头缺失，则同时反转组序及两套坐标次序，交换两缺失行的顺序。$\square$

<a id="english"></a>

## English proof

For two fixed nonzero plane polynomials of degree at most $B$, take pairs of smooth real zeros where both curvatures are nonzero and the tangents are parallel. Polynomial functions of total degree at most $e$ on these pairs have dimension $O_B(1+e)$.

Indeed, at a smooth zero just one real irreducible factor vanishes and it occurs simply. Work with a pair of factors $F,G$ admitting such a pair of points. On a small arc of either factor, any vanishing polynomial is divisible by that factor. Otherwise choose coordinates with first coordinate nonconstant on the arc and apply the Euclidean algorithm over the rational function field of that coordinate. Clearing denominators gives a nonzero univariate polynomial vanishing on an interval. Graded monomial remainders for the two factors are therefore separately independent on the arcs, and their products independent on the product of arcs. For the dimension $H(e)$ of these remainders up to degree $e$ we have $H(e)-H(e-c)=O_{B,c}(1+e)$ for fixed $c$, since each curve has only $O_B(1)$ standard monomials in any exact degree. Multiplication by $T=\det(\nabla F,\nabla G)$ is injective on the remainder space as functions on the product of arcs. Nonparallel pairs are dense there by nonzero curvature after shrinking. These multiples vanish on all pairs with $F=G=T=0$. Reductions by $F,G$ hold on all such pairs as well. Hence the desired dimension is at most $H(e)-H(e-\deg T)$. Sum over factor pairs.

For a terminal double gap choose two different anchors. On an early batch of working groups use the two omitted-curve tests of 1371 with the threshold from 1373. If enough groups have at least half the remaining labels passing at least one test in 1372, the finite alternatives there read a row. Otherwise choose one simultaneous cancellation in each of $N(B)$ different groups. Condition (1) of 1373 on the ratios of denominators follows from (2) of 1371 since all anchors are on the same side. The growth hypotheses hold for the two residuals. Apply 1373 and move the two anchors to the indicated smooth zeros of the two derivatives. On the reserved later groups (2) above holds by the movement estimate in 1371.

For each choice of derivative orders use the parameter space of the indicated pairs with parallel tangents and nonzero curvature, times the remaining $m-2$ original curves. Its function growth is $O_{m,B}((1+e)^{m-1})$ by the first paragraph. Apply 1369 to both physical components of the residual in (2). This gives at most $O(s^{m-1}\log^{O(1)}(2s))$ exception lists of size at most $2n/s$. No working labels have to be guessed. On all but one later group, $\|p\|_\infty g'$ and $\|q\|_\infty h'$ differ by a factor greater than four. Thus the maximum norm of the residual reads a row after fixing the larger term, the maximizing component and a largest summand in the cone decomposition. Each is a finite choice. Provided the actual exception lists remove only small fractions, retain positive fractions making the same choices. Reverse the group and coordinate orders for an initial gap. $\square$
