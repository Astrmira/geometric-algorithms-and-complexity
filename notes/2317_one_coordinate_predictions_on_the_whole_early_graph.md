# 2317　共同参数的个数增长时，整张早段表能有多少单端预报

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2316](2316_predicting_either_coordinate_on_each_flag_of_a_critical_block.md) · [有限核验](../experiments/handbook_20261223/quadratic_stationarity_parametric_vertices_and_flag_predictions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　代价由成功旗自己的密度决定

假定一般平面主幂为 $3/2$，取 [2316](2316_predicting_either_coordinate_on_each_flag_of_a_critical_block.md#s1) 中的母图，即取小块以前的实际早段。记两侧较大的规模为 $M_0^3$，$M_0=m^{1+o(1)}$。固定 $0<\gamma<\delta\le1$。给整表 $r$ 个公共实数，允许如 [2316 式 (1)](2316_predicting_either_coordinate_on_each_flag_of_a_critical_block.md#s1) 在每面旗任选预报点横坐标或行斜率，各式次数至多 $D$，位数至多 $m^{\delta-\gamma}$，误差至多 $e^{-m^\delta}$。

存在常数 $c,c'>0$，只要
$$
                 r+1=o(\ln m),\qquad
                   (r+1)\ln(2D)\le c\ln m ,
$$
便有
$$
           \#\{\text{成功旗}\}
                     \le M_0^4\exp\big(-c'\ln m/(r+1)\big).          \tag{1}
$$
这里 $c$ 可按 [2316](2316_predicting_either_coordinate_on_each_flag_of_a_critical_block.md#s1) 的常数取足够小。$c'$ 按所用的临界序列取。严格地，对任何给定的 $r+1=o(\ln m)$ 的统一上限，有同一个 $c'$ 对其下各次选表有效。固定 $r$ 时给出固定幂次损失。$r$ 增长时请注意右边使用的是实际的 $M_0$，若母图本身的密度较低，(1) 可能不比真实总旗数更小。

<a id="s2"></a>

## 2　先删去所有未成功的旗

若 (1) 失败，沿子列取成功旗 $E'$，有
$$
           \ln(1/\Delta')=o\big(\ln m/(r+1)\big),\qquad
                  \Delta'=\min(1,|E'|/M_0^4).
$$
尤其 $|E'|=m^{4-o(1)}$ 或更大。取充分小的固定 $a>0$，
$$
                    T=\left\lfloor\exp(a\ln m/(r+1))\right\rfloor
$$
并在需要 $T=m^{o(1)}$ 时改取
$$
             \ln T=(1+o(1))
                    \sqrt{(1+\ln(1/\Delta'))\,a\ln m/(r+1)} .
$$
后一个选择总可用，且 $T\to\infty$、$\ln(1/\Delta')=o(\ln T)$，$(r+1)\ln T=o(\ln m)$。

在只留下 $E'$ 的表中重新取 [1882](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#propagate) 的底块。核对其输入如下。删旗不改母行已经选好的割线、角区间和实际参数，两个方向的割线条件、星上间距及上界都保留。以 $M_0^3$ 补齐规模，按 [1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 和 $\Delta'$ 生成的顶层子图两侧仍各有 $m^{3+o(1)}$ 个标号。该篇生成只走保留的邻居。由 [1882 第 2 节](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#propagate)，代数拟合传回这些点后用的七点结论针对母图的任意这样大小的点集，所以未删去的后段仍原样可用。从底块禁拟合到禁精确画法只用该块和两套次序，照 [1892 第 3 节](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#main) 即可。故 [2316](2316_predicting_either_coordinate_on_each_flag_of_a_critical_block.md) 可以用在按 $E'$ 另取的块上。

现在底块内所有旗都已成功，而 $(r+1)\ln(2TD)$ 在 [2316 式 (2)](2316_predicting_either_coordinate_on_each_flag_of_a_critical_block.md#s1) 的预算内。该块至少有 $T^{4-o(1)}$ 面旗，矛盾。

<a id="s3"></a>

## 3　先给精度预算的写法

若 $D=m^{o(1)}$、$H=m^{o(1)}$，且
$$
                    (r+1)\ln(2D)=o(\ln m),
$$
则任一固定 $\delta\in(0,1)$ 都可以在 (1) 的预报中使用精度 $e^{-m^\delta}$。若 $D$ 有固定上界，参数可增长到 $o(\ln m)$，每一份公式可用所有公共参数。这个范围与 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 中每份只从大表选固定多项的读法各有用途。
