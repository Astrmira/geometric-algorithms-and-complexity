# 2471　若指定横坐标有一根额外二次列，精确曲线画法的运动空间恰为七维

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) · [2386](2386_half_square_bound_for_exact_polynomial_kernels.md) · [2463](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md) · [有限核验](../experiments/handbook_20261223/seven_motions_of_quadratic_incidence_drawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　允许的七种变化

仍假设一般平面弱网的上极限主幂达到 $3/2$，取 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的早图，保留原横坐标。假设存在
$$
     z\notin\langle 1,x,x^2\rangle,\qquad
     z_p=q_i(x_p)\quad(p\sim i),\qquad \deg q_i\le2 .               \tag{1}
$$
[2386](2386_half_square_bound_for_exact_polynomial_kernels.md#s1) 说明这样的列若存在，模去纯一元式后只有一个方向。[2463](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s1) 说明一般投影方向不会出现它。这里研究例外本身。

现在允许 $x,z$ 与全部 $q_i$ 一起动。分别写点的速度为 $\alpha_p,\delta_p$，行的系数速度为次数至多二的 $D_i$。精确方程的线性化是
$$
                         \delta_p-q_i'(x_p)\alpha_p=D_i(x_p).       \tag{2}
$$
先列出总能取得的解。取
$$
     f(X)=f_0+f_1X+f_2X^2,\qquad \deg g\le2,\qquad c\in\mathbb R .
$$
令
$$
    \alpha_p=f(x_p),\qquad
    \delta_p=g(x_p)+(c+2 f_2 x_p)z_p,\qquad
    D_i=g+(c+2 f_2 X)q_i-f q_i' .                                  \tag{3}
$$
最后一式的三次项抵消。它们来自横坐标的分式线性变换、相应的二次齐次权、纵坐标的共同缩放和加一个共同二次式。参数共七个。

**定理。** 可取两侧各为 $m^{3+o(1)}$、各度为 $m^{1+o(1)}$ 的一张子图 $K$，仍有 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的矩形比例界。在这张图上，(2) 的解恰为 (3)。只在 $K$ 上要求 (2) 就够了。还可要求每个点处任意两条相接曲线的导数不同。因而约去 (3) 后，这份精确画法在复数上也是孤立正则解。特别是 $K$ 内各点横坐标的所有有定义交比都是代数数。下文还要估计公共域的次数。

<a id="s2"></a>

## 2　为什么第一步会多出八维

把 (1) 的读数先按一批窄行拟合。由 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2)，减去一元式并适当缩放后，读数非常接近
$$
          F(X,Y)=Y(u+vX+wY),\qquad A=F_Y=u+vX+2wY .
$$
可把点的纵坐标微调到满足 $F(x_p,Y_p)=z_p$。记 $S=(q_i'(x_p)-F_X)/A$，在这批行上 $S$ 接近原斜率。(2) 左边变为关于 $S$ 的一次式，右边是关于 $X$ 的二次式。[1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) 给出十五维的公共多项式空间。

接着用更宽的行检验这十五维。弦高的一次项刚好检出六维。还剩两维非自然变化，其误差到弦高的二次项才出现。若直接用窄行上的拟合误差，一次误差可能比宽行的二次项更大。下面给这两种变化各写一个明确的代表，在窄行上也只付二次误差。最后用两档分开的弦高阻止一、二次项互相抵消。
