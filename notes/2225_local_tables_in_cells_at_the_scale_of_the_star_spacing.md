# 2225　在行内最小间距的尺度，每格也要近三分之二次幂张表才能同时读两个坐标

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1728](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md) · [1948](1948_group_generation_and_two_inputs_in_either_orientation.md) · [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) · [有限核验](../experiments/handbook_20261223/four_transverse_arcs_flattening_and_popular_differences.py)

<a id="main"></a>

<a id="s1"></a>

## 1　微格与坐标

假设平面一般凸集弱网满足
$\limsup_{R\to\infty}\log f_2(R)/\log R=3/2$。取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图，按 [1728](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md) 保有两侧各自的全局间距。记点、行数均为 $m^{3+o(1)}$，各度为 $m^{1+o(1)}$，所有坐标模至多二，有遗传关联界。用真值 $(x,y),(s,b)$，旗上
$$
 |y-sx-b|\le O(\tau),\qquad
 \tau/h,\ h\le \exp(-m^{1-o(1)}),
$$
$h$ 为后段最小高度。不同点相距至少 $m^{-2}$，不同的行在参数平面也如此。同行的横距、共点的斜率差均至少 $1/m$。任一边可作为点侧，对偶变换取 $(s,-b),(x,-y)$。

在点侧切边长 $1/m$ 的半开方格，称为微格。每格至多 $m^{1+o(1)}$ 个点，见 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) 的球界。以下的计数只要求用固定大小的常数倍覆盖。取
$$
 0<\kappa<2/3,\qquad 0\le\theta,\rho<1,\qquad r=h\exp(m^\theta).
$$
每个微格给至多 $m^{2/3-\kappa}$ 张表，每张表符合 [2194 第一节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1)，系数对数预算取 $m^{\rho+o(1)}$。可给一张公共表。每个点任选本格一张表，任意另选短式读取两坐标，误差至多 $r$。次数有固定界时，一张表中可有 $m^{o(1)}$ 个任意实数，读一次可以全用。

**定理。** 不可能读出 $m^{3-o(1)}$ 个点。对于固定次数、固定局部量词数，存在 $\sigma>0$，把每张表的长度和公共表长度放到 $m^\sigma$，读出的点数仍至多 $m^{3-\sigma}$。对偶侧同时成立。

<a id="s2"></a>

## 2　放大一点就可以用分组引理

假设有满幂读数。取固定 $0<a<\min(1/2,\kappa)$，置 $A=\lceil m^a\rceil$。每 $A\times A$ 个微格拼成一块。只保留读出点及其旗。点不复制，每行在所碰的每块计一份。各份长至多 $O(A)$，因为同行横距有下界。行共碰 $O(m/A)$ 块，沿有界斜率的直线数横格，每一横格内纵向跨度至多 $O(A/m)$，实际残差可吸收。

反复删去点度低于 $m/K$、行副本度低于 $A/K$ 的顶点。取 $K=m^{o(1)}$ 充分大，因副本总数至多 $m^{4+o(1)}/A$，可使损失不到一半。块数至多 $O((m/A)^2)$，有一块留下至少 $A^2m^{2-o(1)}$ 面旗。它至多含 $A^2m^{1+o(1)}$ 点，故度数、两侧规模分别满足
$$
     B=m,\quad A,\qquad N=A^2B,\quad J=AB^2
$$
的次幂误差版本。块内各行副本来自不同母行，仍有遗传关联界。

按所选表分组，共有至多
$$
              A^2m^{2/3-\kappa}\le N^{2/3}m^{-\kappa/4}
$$
组。由 [1948 第一项](1948_group_generation_and_two_inputs_in_either_orientation.md#main)，取 $\eta=a/4$，从固定个组起经固定轮两邻居更新，能得到 $u\ge Nm^{-\eta}$ 个点。再更新一次得到 $v$ 条行。因
$u m/K\gg J$，只有一个已知点的行至多带走 $J$ 面旗。其余旗用关联界，
$$
  u m^{1-o(1)}\le m^{o(1)}((uv)^{2/3}+u+v),\qquad
  v\ge m^{3/2-o(1)}\sqrt u\ge m^{2+a/2}.
$$
两线性项确能略去，因为 $v\le Jm^{o(1)}$。

这些母行的坐标从固定张表合并所得的一份表都能读出。每轮加入的连线或交点只需两组数据，分母真值模至少 $1/m$，误差加 $O(\tau)$ 后乘 $m^{O(1)}$ 即够。固定轮后将 $\theta$ 稍增仍小于一，违反 [2194 第二节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s2)。最后的统一版本若不成立，沿 $\sigma\downarrow0$ 取子列即回到已排除的情形。$\square$

这里没有要求同一组的点本来就在一条早行上。后面会从微格内的几何条件给出线性组合表。
