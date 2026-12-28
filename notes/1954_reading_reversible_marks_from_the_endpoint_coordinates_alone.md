# 1954　可逆传递的标记能由各自的端点坐标读出

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [局部方程](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#main) · [近邻](1951_three_nearby_references_detect_noncollinear_rates.md#main) · [一阶相容](1952_first_order_compatibility_from_two_discrete_affine_fits.md#main) · [三步路](1953_reading_the_opposite_mark_along_a_three_step_path.md#main) · [逐旗多项式](1955_changing_the_polynomial_on_every_flag_with_arbitrary_vertex_potentials.md#main) · [有限核验](../experiments/handbook_20261223/reversible_marks_and_changing_polynomial_weights.py) · [English proof](#english)

<a id="main"></a>

## 1　从逐边传递到逐点读取

假设平面一般凸集弱网主幂为 $3/2$，取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图。标记是给每个点和每条行任意附加的固定维实向量。已知一面旗的三个坐标和一端标记，若能按固定的公共参数读另一端，能否去掉输入中的标记和另一端的坐标？

**定理。** 采用 [1949 第 4 节](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read) 的序列预算，$D=m^{o(1)}$。给 $m^{4-o(1)}$ 面旗，允许逐旗选择短单值公式 $F_e(x,s,b,v),G_e(x,s,b,u)$，共同使用固定个实参数。假设满足 [1951 第 1 节](1951_three_nearby_references_detect_noncollinear_rates.md#main) 的局部互逆与误差条件，并且相应邻域内为 $C^3$，一至三阶导数均有温和上界。标记大小任意。

可以保留 $m^{4-o(1)}$ 面旗，给全图增加固定个公共实参数，使每个余点及每条余行分别有短单值函数
$$
                    u_p\simeq h_p(x_p,y_p),\qquad
                    v_i\simeq g_i(s_i,b_i).                       \tag{1}
$$
误差统一可忽略。每个顶点只选一份读法，函数可以逐顶点变化。增加的参数只须一对参照标号的坐标、标记以及固定个统一门槛。允许先取子列。若初始表有 $m^{o(1)}$ 个参数组，每旗只查固定个组，可先固定一组下标组合，所留旗仍有完整主幂。

例如可取 $D,H=m^{o(1)}$，误差至多 $\exp(-m^c)$，$c>0$ 固定，温和上界为 $\exp(m^{o(1)})$（可在开始时放宽 $H$）。结论仍有某个固定正指数的精度。定理不给出全部原旗上的共同公式，也未断言临界早图存在。

<a id="enlarge"></a>

## 2　每次放大时只保留一个顶点读法

**证明。** 从 $t=m^{3/8}$ 的平衡块开始。[1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md#main) 给块内一阶相容，[1953](1953_reading_the_opposite_mark_along_a_three_step_path.md#main) 给每块一对参照标号及形如
$$
                       W(z,\theta(z))                             \tag{2}
$$
的读法。$z$ 是顶点的两坐标，$\theta$ 位于固定有界区间，$W$ 在选中输入处局部 $C^2$ 且一、二阶导数温和。各步均可只保留完整主幂的子族。

设当前平衡层 $t=m^a$ 已有此结论。设下一层 $t'=m^{a'}$，其中 $0<a'-a\le\zeta/20$，$\zeta$ 取 [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#main) 的常数并减至至多 $1/10$。一个大块与至多
$$
                             O((t'/t)^4)
$$
个小块相交。横格和斜率格各贡献 $O(t'/t)$。固定这两项，改用小块的斜率原点后，大块第三坐标在该横格内的变化仍为 $O((t'/m)^2)$，所以深度格贡献 $O((t'/t)^2)$。这里不要求切分嵌套。

在每个大块内，每个所用顶点任选一份它已经得到的小块读法，固定后供该大块中它的所有旗使用。其值与原标记相差可忽略，哪怕当前旗在另一个小块。每面旗检验两端所需的参数对至多 $O((t'/t)^8)<m^\zeta$ 种。这样可以在大块使用 1950。选取读法时没有给每个顶点增加自由实参数。

<a id="bounds"></a>

## 3　不能直接对标记大小作估计

取共同合格 $R$ 使 (1) 当前读数误差、原始传递误差及 $O(\tau)$ 均至多 $e^{-R}$。取合格 $R\gg_*T\gg_*S$。以下各次调用 [1950 的局部不变性](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#open) 时，可将有限个门槛加入公共参数，去掉有固定幂节省的旗。

在真实两坐标半径 $e^{-S}$ 的球上，(2) 中的 $\theta$ 解析且有界，$W$ 在所选输入处局部 $C^2$ 且一、二阶导数满足原来的统一温和界。这些都是在中心成立的短条件。也可同时固定 $\theta$ 各一阶偏导与 $\pm e^{2S}$ 比较、各二阶偏导与 $\pm e^{4S}$ 比较的真值。若一阶偏导在某处超过界，则同号超界遍及全球，沿该坐标贯穿球心的线段积分违反有界性。再对一阶偏导作同样论证。因此球上有
$$
          |\partial_j\theta|\le e^{2S},\qquad
          |\partial_j\partial_l\theta|\le e^{4S}.
$$
链式法则给 (2) 的所有一、二阶导数界 $e^{6S}$，仍未使用标记的绝对大小。这个估计依赖 [1953 第 4 节](1953_reading_the_opposite_mark_along_a_three_step_path.md#select) 选出的是有界中间变量，不能从单值性本身推出。

<a id="jet"></a>

## 4　恢复大块上的相容性

对每面余旗，令 $Z=(x,s,b)$，写
$$
             E(Z)=h_p(x,sx+b)-F_e(x,s,b,g_i(s,b)).
$$
在真实三坐标处，$|E|\le e^{-R/2}$。这里把 $y_p$ 改成 $s_ix_p+b_i$ 使用了第 3 节的界。半径 $2e^{-T}$ 内，所有代入仍在相应邻域，因为 $T\gg_* S$，且传递公式邻域的半径有温和下界。$E$ 的二阶导数至多 $e^{16S}$，由链式法则及固定维数得到。由 1950 对不等式 $|E|\le e^{-R/2}$ 的真值不变性，在半径 $e^{-T}$ 的球内仍有这个残差界。沿各轴取步长 $e^{-T}/2$ 得
$$
            \|DE\|\le O(e^{-R/2+T}+e^{16S-T})\le e^{-T/2}
$$
（用逐分量范数亦可）。将读数代回真实标记，求导点由精确关联换回实际坐标，所加误差至多 $e^{-R+O(S)}$。故 $U_p=Dh_p(x_p,y_p), V_i=Dg_i(s_i,b_i)$ 满足 [1952 式 (1)](1952_first_order_compatibility_from_two_discrete_affine_fits.md#main)，相容误差至多 $e^{-T/3}$，矩阵大小至多 $e^{7S}$。$T/3\gg_*7S$，正好可用 1953。

在大块内重新选一对参照标号。新读数沿三步路**只使用原始传递式**，不再输入小块的参照数据。于是每层的组数重新从一算起。固定有限次放大即到根块，合格门槛能逐次降低，得到 (1)。$\square$

层数可以很大，但由绝对常数决定。结论对局部稳定的可逆传递成立。只有一个双端关系而无法选择这样的传递分支时，本证明没有给出相同结论。

---

<a id="english"></a>

# Reading marks transported by reversible maps from the endpoint coordinates alone

Assume exponent $3/2$ for general planar weak nets and use the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Points and rows have arbitrary additional marks in a fixed-dimensional real space.

**Theorem.** Use the sequence budget of [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#english) with $D=m^{o(1)}$. On $m^{4-o(1)}$ flags choose short single-valued maps $F_e(x,s,b,v),G_e(x,s,b,u)$ separately on each flag with boundedly many common real parameters. Assume local inverses and negligible transfer errors as in [1951](1951_three_nearby_references_detect_noncollinear_rates.md#english), with $C^3$ regularity and moderate derivative bounds through order three in the indicated neighborhoods. Mark sizes are unrestricted.

Possibly passing to a subsequence, one can retain $m^{4-o(1)}$ flags and add boundedly many common real parameters so that
$$
                  u_p\simeq h_p(x_p,y_p),\qquad v_i\simeq g_i(s_i,b_i)
$$
with uniform negligible errors and a single short reading per surviving vertex. The added parameters need only be the coordinates and marks of one reference pair and boundedly many common thresholds. Different vertices may use different formulas. If initially there are $m^{o(1)}$ groups with boundedly many queries per flag, first fix the queried indices and retain full exponent.

For instance $D,H=m^{o(1)}$, errors at most $\exp(-m^c)$ for fixed $c>0$ and derivative bounds $\exp(m^{o(1)})$ fit the hypothesis after enlarging $H$ if necessary. The conclusion still has some fixed positive precision exponent.

**Proof.** Start with balanced boxes of parameter $t=m^{3/8}$. First-order compatibility follows from [1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md#english), then [1953](1953_reading_the_opposite_mark_along_a_three_step_path.md#english) gives one reference pair per box and readings $W(z,\theta(z))$ with $z$ the two endpoint coordinates, $\theta$ in a fixed bounded interval and $W$ locally $C^2$ at the selected input with moderate first and second derivative bounds.

Assume this assertion holds for $t=m^a$. Take $t'=m^{a'}$ with $0<a'-a\le\zeta/20$ for the absolute $\zeta$ of [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#english), reduced to at most $1/10$. A larger box meets $O((t'/t)^4)$ smaller boxes. Abscissae and slopes contribute one factor each. On each chosen abscissa interval the larger box still has depth variation $O((t'/m)^2)$ after changing the slope origin, contributing the other two factors. Nesting is unnecessary.

In each larger box choose one previously obtained reading for each used vertex and use it on all incident flags of the box. Its value still approximates the same mark even on flags from other smaller boxes. Testing both readings takes one of $O((t'/t)^8)<m^\zeta$ pairs of parameter groups, within the allowance of 1950.

Take admissible $R\gg_*T\gg_*S$ with current reading errors, original transfer errors and incidence errors at most $e^{-R}$. Include boundedly many thresholds as common parameters. By local constancy in 1950, off a power-saving family of flags, throughout the ball of radius $e^{-S}$ about each endpoint, $\theta$ is analytic and bounded and $W$ is locally $C^2$ at the selected input with the prescribed derivative bounds. Comparisons of first derivatives of $\theta$ with $\pm e^{2S}$ and second derivatives with $\pm e^{4S}$ also have constant truth there. If a first derivative exceeded the bound anywhere, the same signed violation would hold throughout, contradicting boundedness by integration on a central coordinate segment. Apply the argument again to the first derivatives. The chain rule now bounds all first and second derivatives of the readings by $e^{6S}$. This uses the bounded intermediate variable of 1953 and does not bound the marks themselves.

Write $Z=(x,s,b)$ and $E(Z)=h_p(x,sx+b)-F_e(x,s,b,g_i(s,b))$. Its value at the true triple is at most $e^{-R/2}$ in norm, using the derivative estimate when replacing the ordinate. On the ball of radius $2e^{-T}$ the inputs remain in the required neighborhoods by $T\gg_*S$ and the moderate lower bound on their radii. The chain rule gives second derivatives of $E$ bounded by $e^{16S}$. Local constancy applied to the residual inequality keeps $|E|\le e^{-R/2}$ throughout the ball of radius $e^{-T}$. Coordinate differences with step $e^{-T}/2$ give
$$
             \|DE\|\le O(e^{-R/2+T}+e^{16S-T})\le e^{-T/2}.
$$
Replacing readings by true marks and evaluating at the actual ordinate costs at most $e^{-R+O(S)}$. Thus $U_p=Dh_p(x_p,y_p),V_i=Dg_i(s_i,b_i)$ satisfy the compatibility condition of 1952 with error at most $e^{-T/3}$ and size at most $e^{7S}$. Since $T/3\gg_*7S$, apply 1953.

The new readings use only the original transfer maps along the new three-step paths. They discard the smaller reference pairs. Each level therefore starts afresh with just one pair per box. Finitely many enlargements reach the root, with admissible thresholds relaxed at each stage. $\square$

This conclusion requires locally stable reversible branches. A two-end relation without such branches is outside the argument.
