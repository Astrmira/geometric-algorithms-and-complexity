# 502　平面共线子集的任意半代数变形，以及幂次下界的必要条件

2026-12-18 · [English proof](#english) · [两参数横截定理](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main) · [数位构造](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#main) · [四指标下界](293_four_direction_indices_in_planar_weak_nets.md#main)

<a id="main"></a>

## 1　输入线有两自由参数

令 $P$ 为平面上的 $n$ 个标号，$F$ 为从包含 $P$ 的半代数域到平面的单值半代数映射，图像的描述复杂度至多 $D$。允许随点表改变全部实系数，无需单射、连续性或小变形。给定 $1\le k\le n$，$R=n/k,\ L=\log(2R),\ E=\exp\sqrt{(\log2)L}$。

**推论 1。** 对每个原来共线的 $k$ 元标号子集 $S$ 取 $\operatorname{conv} F(S)$。全部这些查询有一份大小至多
$$
                              C_D R E L^{C_D}                       \tag{1}
$$
的横截集。特别适用于任意固定次数的平面多项式或有理映射，有理映射只在其定义域上使用。

**证明。** 分别取 $y=ax+b$ 和 $x=a$。参数空间维数至多二，输入线上映射有定义的部分的像维数至多一。输出族由投影消去输入点坐标得到，描述复杂度只依赖 $D$，见 [498](498_a_polynomial_relation_for_position_slope_and_second_derivative.md#main)。对输出标号表用 [501](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main) 即得。映射若把若干标号合并，仍按重数计。$\square$

这把 [491](491_small_quadratic_bends_of_every_planar_line_table.md#main) 与 [493](493_planar_homogeneous_quadratics_on_arbitrary_collinear_subsets.md#main) 的两种平面二次情形同时扩到任意系数与任意固定次数，代价是将多对数放宽至 (1)。特别是给 [482](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#main) 的平面数位表作共同的固定复杂度半代数变形，不能据此得到 $R^{1+\delta}$ 的固定幂次下界。该结论仍允许超多对数增长。

源点所在空间的维数也可更高，只需所用源曲线族整体至多两自由参数且描述复杂度有界。若允许任意高维直线，参数维数条件不再自动满足。[496](496_arbitrary_supports_for_factored_direction_determinants.md#four) 对一种高维情形另有多对数估计。

<a id="necessary"></a>

## 2　怎样检验一个声称有幂次增益的构造

设有 $n$ 个平面标号和一族待刺凸集 $\mathcal Q$。给定有限多块，每块 $i$ 包括一个标号子表 $P_i$ 和一份曲线族或分段清单，满足 501 的条件，统一复杂度至多 $D$。各块的共同多项式可以不同。设每个 $Q\in\mathcal Q$ 都能在某块 $i$ 中找到至少 $\theta k$ 个属于 $Q$ 的标号，同落在该块某条曲线上。写
$$
               \kappa=\frac1n\sum_i |P_i|,\qquad 0<\theta\le1 .
$$
每块使用门槛 $\lceil\theta k\rceil$，不足门槛的块略过。由 501 逐块求和，
$$
 \tau(\mathcal Q)
   \le C_D\frac{\kappa R}{\theta}
       \exp\sqrt{(\log2)\log(2R/\theta)}
                                  (\log(2R/\theta))^{C_D}.         \tag{2}
$$
因每个被取凸包都在对应 $Q$ 内，无需 $Q$ 本身由曲线生成。

因此若 $\theta=R^{-o(1)}$ 且 $\tau(\mathcal Q)\ge R^{1+\delta}$，$\delta>0$ 固定，则每份这种分块均有 $\kappa\ge R^{\delta-o(1)}$。这里限制的是各块所用子表项数之和，块数本身可以很大。

对一份固定复杂度的半代数曲线族，若其图像弧的 $(x,f,f',f'')$ 集合没有内点，则 [498 §2](498_a_polynomial_relation_for_position_slope_and_second_derivative.md#scope) 给出一份共同多项式。故要用单一这样的族支持上述幂次下界，必须出现有内点的四元组集合。所有抛物线 $y=ax^2+bx+c$ 是一个最简单的未排除族。有内点只说明这里的充分条件失效，不能证明有幂次下界。若只给每个查询临时配一条曲线，列出有限多条后再相乘，次数或描述复杂度可随输入发散，(2) 的固定复杂度结论不适用。

<a id="english"></a>

## English proof

For $n$ labelled planar points let $F$ be a single-valued semialgebraic map into the plane on a semialgebraic domain containing them, with graph of format bounded by $D$. Coefficients may vary with the table. No injectivity, continuity or smallness is assumed. Put $R=n/k$, $L=\log(2R)$ and $E=\exp\sqrt{(\log 2)L}$.

All hulls $\operatorname{conv} F(S)$ of originally collinear $k$-subsets have a common piercing set of size $C_D R E L^{C_D}$. Indeed use the two families $y=ax+b$ and $x=a$. Their parameter dimensions are at most two. The image of the part of each line in the domain has dimension at most one. Projecting out the input point gives bounded format by [498](498_a_polynomial_relation_for_position_slope_and_second_derivative.md#english). Apply [501](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#english) to the output table with multiplicities. $\square$

This includes polynomial and rational maps of any fixed degree on their domains. The bounds in [491](491_small_quadratic_bends_of_every_planar_line_table.md#english) and [493](493_planar_homogeneous_quadratics_on_arbitrary_collinear_subsets.md#english) are sharper on their respective quadratic classes. A common bounded-format semialgebraic change of the planar digit table of [482](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#english) therefore cannot give a fixed power gain over $R$ by taking these hulls. Superpolylogarithmic gains are still possible under this estimate. Higher source dimensions are allowed for source curves of bounded format with parameter dimension at most two. All high-dimensional lines no longer automatically qualify. See [496](496_arbitrary_supports_for_factored_direction_determinants.md#english) for a separate high-dimensional condition.

More generally, give finitely many blocks, each a subtable $P_i$ and a family or list satisfying 501 with uniform bound $D$. Different blocks may use different polynomials. Suppose every convex query $Q$ contains at least $\theta k$ labels of some $P_i$ on a single curve in that block, $0<\theta\le1$. With $\kappa=n^{-1}\sum_i|P_i|$, summing 501 at threshold $\lceil\theta k\rceil$ over sufficiently large blocks gives
$$
        \tau(\mathcal Q)\le C_D(\kappa R/\theta)
          \exp\sqrt{(\log2)\log(2R/\theta)}
                                  (\log(2R/\theta))^{C_D}.
$$
Every selected hull is inside the corresponding query. If $\theta=R^{-o(1)}$ and $\tau\ge R^{1+\delta}$ for fixed $\delta>0$, every such cover costs $\kappa\ge R^{\delta-o(1)}$ irrespective of the number of blocks.

For a single bounded-format semialgebraic family, empty interior of the set of $(x,f,f',f'')$ on its graph arcs supplies the common polynomial by 498. Thus a fixed power gain from such a family requires interior in four-space. All parabolas $y=ax^2+bx+c$ pass this necessary test. Interior alone gives no lower bound. Simply multiplying equations of finitely many separately assigned curves need not keep degree or format bounded.
