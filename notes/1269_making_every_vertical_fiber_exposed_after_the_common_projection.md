# 1269　一般投影后先暴露整根竖列，再在列内逐点暴露

2026-12-24 UTC · 手册第 2 问 · [新下界](1268_a_polynomial_improvement_one_dimension_before_each_triangular_number.md#main) · [定量投影与空交余量](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#projection) · [English proof](#english)

<a id="main"></a>

## 1　新下界的整数、凸位置与一般位置版本

**定理 1。** 固定 $s\ge1$，$d\ge\binom{s+3}2-1$，$R$ 充分大。[1268 定理 1](1268_a_polynomial_improvement_one_dimension_before_each_triangular_number.md#main) 的下界 $\Omega_s(R^{1+s/2+1/6})$ 可以同时满足

* 样本数 $\Theta_s(R^{1+s/2+1/6})$，整数坐标绝对值均为 $R^{O_d(1)}$；
* 样本处于凸位置，且每 $d+1$ 项仿射无关；
* 每个查询是满维凸多胞体，指定的半数子集严格在内部，其余样本严格在外部。

在 [部分矩提升](1267_charging_all_integer_slope_choices_by_one_partial_covariance_matrix.md#main) 中，固定 $X$ 后，$J$ 也固定，整根 $Y$ 列在一条直线上。不能直接套用完整二次矩的平方范数暴露。本篇在保留所有空交的扰动范围内处理这些列。

<a id="proof"></a>

## 2　暴露原来的线段

沿用 1268 的 $u$。先取最低维 $d_0=\binom{s+3}2-1$。在提升空间上选取整数线性映射
$$
                     T_0 p=(X,Y,\|X\|^2,0,\ldots,0)
                                      \in\mathbb R^{d_0}.
$$
对所有表的仿射包和样本单点同时用 [1006 第 1 节](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#projection)，选 $T$ 为有共同分母 $u^{O_s(1)}$ 的投影，在任意指定的逆多项式误差内逼近 $T_0$。表数、样本数及全部坐标界都为 $u^{O_s(1)}$。在 $T$ 投影下，1268 的横截数估计已经成立。嵌入到给定的 $d$ 维，以下用 $e_y,e_h$ 表示 $Y,\|X\|^2$ 对应的输出坐标向量。

固定一列 $X=X_0$。其投影后对 $Y$ 的方向向量 $v_0$ 与 $e_y$ 相差任意指定的逆多项式量，因为原方向向量是多项式大小。记线性式
$$
      \ell_0(p)=p_h-2X_0\cdot(p_1,\ldots,p_s),\qquad
      \ell(p)=\ell_0(p)-\frac{\ell_0(v_0)}{(v_0)_y}\,p_y .
$$
则 $\ell(v_0)=0$，$\ell(e_h)=1$。在 $T_0$ 下，$\ell_0$ 在任一异列与本列之差为 $\|X-X_0\|^2\ge1$。取投影误差充分小，$|(v_0)_y|\ge1/2$，且在 $T$ 下 $\ell$ 仍在任一异列比本列大至少 $1/2$。这些选择可以一次对所有列完成，仅需固定次幂的精度。每列成为一条暴露线段。

<a id="bend"></a>

## 3　沿固定坐标略微弯曲

清投影分母后用 [1006 第 2 节](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#clearance) 并换回原单位，得到所有旧查询空交共用的逆多项式扰动余量。把每个投影样本 $p$（原纵坐标为 $Y$）改为
$$
                            p+\delta Y^2 e_h
$$
其中正有理数 $\delta$ 是充分大的固定次幂 $u^C$ 的倒数。所有空交保持。对本列中 $Y=Y_0$ 的目标项取
$$
                   \ell'(p)=\ell(p)-\frac{2\delta Y_0}{(v_0)_y}p_y .
$$
本列中两点相对目标的差值现在为 $\delta(Y-Y_0)^2$，异列仍至少为 $1/4$。因此每点都被分别暴露，且暴露余量及各线性式系数界的倒数均有逆多项式保障。

最后按 [1007 第 4 节](1007_polynomial_grids_in_convex_and_general_position_at_the_higher_dimensional_thresholds.md#second) 的整格避零方法，在更小的逆多项式盒内取一般位置有理点。具体地，每 $d+1$ 个标号的仿射行列式是各自独立扰动量上的非零多项式，所有这些多项式相乘的总次数仅 $u^{O_d(1)}$。在每一变量上取超过总次数个允许的格值就能同时避零，可用共同多项式分母。扰动保留各暴露余量的一半以及全部空交。清分母得到所需整点。将每个指定凸包加一个足够小的闭立方体，原来空交的子族仍空交，原子集严格在内部，未选样本由各自暴露式排除。任何新刺点可由旧的公共点代替。$\square$

<a id="english"></a>

## English proof

For fixed $s\ge1$ and $d\ge d_0=\binom{s+3}2-1$, the lower bound $\Omega_s(R^{1+s/2+1/6})$ in [1268](1268_a_polynomial_improvement_one_dimension_before_each_triangular_number.md#main) holds simultaneously with the same order of sample size, integer coordinates of magnitude $R^{O_d(1)}$, convex position, general position and full-dimensional polytope queries containing exactly their prescribed labels strictly inside. The partial lift lacks $Y^2$, so initially whole vertical fibers are collinear.

Use the integer map $T_0$ reading $(X,Y,\|X\|^2,0,\ldots,0)$ in dimension $d_0$. By [1006 §1](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#projection) choose a simultaneous projection $T$ for all table spans and singletons arbitrarily inverse-polynomially close to $T_0$ with a common polynomial denominator in $u$. All counts and coordinates are polynomial in $u$. The piercing bound already holds after projection. Embed into $d$ dimensions. Denote the output directions for $Y,\|X\|^2$ by $e_y,e_h$.

For the fiber $X=X_0$ the direction $v_0$ per unit $Y$ is inverse-polynomially close to $e_y$. Take the forms $\ell_0,\ell$ in Section 2. Then $\ell(v_0)=0$, $\ell(e_h)=1$. At $T_0$ the excess of $\ell_0$ on any other fiber is $\|X-X_0\|^2\ge1$. Sufficient polynomial precision ensures $|(v_0)_y|\ge1/2$ and excess of $\ell$ at least $1/2$ on other fibers, uniformly.

By [1006 §2](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#clearance) after clearing and rescaling denominators, all empty intersections persist in a common inverse-polynomial neighborhood. Bend each projected point by adding $\delta Y^2e_h$ for $\delta=u^{-C}$ with $C$ sufficiently large and fixed. For target $Y_0$ in this fiber use $\ell'=\ell-2\delta Y_0 p_y/(v_0)_y$. The excess in the fiber is exactly $\delta(Y-Y_0)^2$, and outside it at least $1/4$. Every point is now exposed with inverse-polynomial margin.

In still smaller boxes avoid the product of affine determinants over all $(d+1)$-tuples. It is a nonzero polynomial of polynomial degree in independent perturbations, so a fine grid of common polynomial denominator suffices. Preserve exposure and all prior empty intersections. Clear denominators and thicken each query hull by a sufficiently small cube. The designated labels are interior and outside labels are excluded by their exposing forms. Every new piercing point has an old common replacement. $\square$
