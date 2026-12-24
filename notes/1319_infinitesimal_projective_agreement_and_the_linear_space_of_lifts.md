# 1319　交比的一阶相容与固定齐次因子后的精确维数

2026-12-24 UTC · 手册第 2 问 · [低次延拓](1318_polynomial_extension_from_rich_real_or_complex_line_samples.md#main) · [交比相容](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只在各行上固定交比的一阶变化

在 1318 的同一张子表、任一复单射实现上，给各个点和直线一个一阶运动。要求每个指定关联保留到一阶，还要求每条行的指定四点交比均保留到一阶。后一条在运动的直线上计算。若两点只在原表同一行、在子表中没有这种指定关系，就不检查它们。

**定理 1。** 全部这样的运动恰为八维平面射影运动。这个证明不使用实极限、代数数域或 982。单独要求保留关联的实刚性仍需另一份证明。

**证明。** 取使全部点有限、指定直线非竖直的仿射坐标。每行写作 $y=sx+b$，点、行的速度分别为 $(X,Y),(u,v)$。在本行有
$$
                          Y=sX+ux+v .                              \tag{1}
$$
横坐标是运动直线上的射影坐标。选三个指定横坐标 $x_1,x_2,x_3$，以二次以下多项式 $q$ 插值其速度。任一 $q(t)=\alpha+\beta t+\gamma t^2$ 都是射影运动
$$
              t\longmapsto\frac{(1+\beta z)t+\alpha z}{1-\gamma zt}
$$
在 $z=0$ 的导数。减去此运动，前三点速度为零。固定前三点时，交比是第四点的非退化分式线性函数，导数处处非零。因此全部点都满足 $X=q(x)$。由 (1)，$Y$ 亦在每行上为次数至多二的多项式。

对 $X,Y$ 分别用 1318，得到整个平面上的两个二次以下多项式。把它们的二次齐次部分合记为 $Q$。由 (1)，$\det(w,Q(w))$ 在每条行的方向 $w$ 处为零。经过任一点就有超过三个方向，故三次式恒为零，即 $Q(w)=\ell(w)w$，$\ell$ 为线性式。整个场因而为
$$
                      c+Bp+\ell(p)p ,
$$
它是 $p\mapsto ((I+zB)p+zc)/(1-z\ell(p))$ 的导数。每条线的速度由其上两点唯一确定，故亦相符。反向显然。四点标架存在，故八个无穷小参数无核。$\square$

<a id="lift"></a>

## 2　固定每次出现的齐次因子后，全部线性解只有三维

为每条行 $i$ 给定指定点的一份二元齐次参数 $t_{iv}\in\mathbb C^2\setminus\{0\}$。每行参数两两不成比例。设有一组三维非零点向量 $p_v$、秩二矩阵 $M_i$、非零数 $\lambda_{iv}$ 使
$$
                          p_v=\lambda_{iv}M_i t_{iv}.              \tag{2}
$$
其射影化为同一张子表的单射实现。考虑只含一份标量 $b_v$ 和每行一个二元线性式 $B_i$ 的线性系统
$$
                           b_v=\lambda_{iv} B_i t_{iv}.             \tag{3}
$$

**定理 2。** (3) 的解空间恰为三维。对每个解存在唯一的三元线性式 $L$，使 $b_v=Lp_v$ 且 $B_i=LM_i$。更一般地，若右侧改为 $\lambda_{iv}^d B_i(t_{iv})$，$B_i$ 为二元 $d$ 次齐次式，且 $d$ 在 1318 的范围内，则解空间恰为 $\binom{d+2}2$ 维，由三元 $d$ 次齐次式的全局限制给出。

**证明。** 取不消去任何 $p_v$ 的线性式 $H$。在 $H=1$ 的仿射图中，
$$
     \frac{b_v}{H(p_v)^d}=
     B_i\left(\frac{t_{iv}}{H(M_i t_{iv})}\right).
$$
括号内是仿射行参数的仿射函数，因为 $M_i$ 在其像空间上有线性左逆。用 1318 后按 $H$ 齐次化，得到所需全局式。每条行有多于 $d$ 个互异参数，逐行等式自动成为二元式恒等式。$\square$

若能独立取得 (2) 的因子，就可用线性方程恢复齐次坐标。但逐行交比本身只指定各点在一条射影线上的位置，未给出 $\lambda_{iv}$。一条行整体乘常数及一个点的所有出现整体乘常数都可调整。不同出现之间的相对因子仍需控制。

<a id="english"></a>

## English proof

On the same selected subtable as in 1318, take a sidewise injective complex projective realization. The infinitesimal motions preserving designated incidences and all designated row cross-ratios are precisely the eight-dimensional projective motions. This statement includes cross-ratios as constraints and does not require 982.

Choose affine coordinates with all points finite and lines nonvertical. Linearizing $y=sx+b$ gives (1) for point velocity $(X,Y)$ and line velocity $(u,v)$. On a row the abscissa is a projective parameter. Interpolate the $X$-velocities of three entries by a quadratic $\alpha+\beta t+\gamma t^2$. This is the derivative at zero of the fractional linear map in Section 1. Subtract it. The other velocities in this parameter vanish because the cross-ratio with three fixed entries is a nondegenerate fractional linear function of the fourth. Thus $X$ and, by (1), $Y$ are polynomial of degree at most two on each row. Apply 1318 to both. Their homogeneous quadratic part $Q$ satisfies $\det(w,Q(w))=0$ in every row direction by (1). There are more than three such directions, so $Q(w)=\ell(w)w$. This gives precisely a projective vector field. Each line velocity is determined by two point velocities, and a frame detects all eight parameters.

For a second consequence take nonzero homogeneous parameters $t_{iv}$ and a lift (2) with rank-two matrices $M_i$. Fix all the nonzero scalars $\lambda_{iv}$. The scalar system $b_v=\lambda_{iv}^d B_i(t_{iv})$ with a binary form of degree $d$ for each row has solution space of dimension exactly $\binom{d+2}2$ throughout the degree range in 1318. Indeed choose $H$ nonzero at all point vectors and divide by $H(p_v)^d$. On the affine chart $H=1$ this yields a polynomial in each affine line parameter of degree at most $d$, since $M_i$ has a left inverse on its image. Apply 1318 and homogenize. More than $d$ distinct samples determine each binary form. In particular at $d=1$ all solutions of (3) come from a common linear functional on the three-dimensional point vectors. The row cross-ratios alone do not supply the scalars in (2). $\square$
