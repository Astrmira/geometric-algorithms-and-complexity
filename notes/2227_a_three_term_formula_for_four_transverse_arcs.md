# 2227　直线穿过四条弧，三点检验恰好读出三个二阶量之和

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2226](2226_mixed_logarithmic_derivatives_for_approximate_incidence_records.md) · [有限核验](../experiments/handbook_20261223/four_transverse_arcs_flattening_and_popular_differences.py)

<a id="main"></a>

<a id="s1"></a>

## 1　沿同一条直线计算

平面用 $(X,Y)$，直线写成 $Y=aX+b$。有四条正则 $C^2$ 弧 $\gamma_j(t)=(X_j(t),Y_j(t))$。在本次选取的四个交点处，弧都与直线横截，交点的横坐标两两不同。每个交点只在自己的小邻域中随 $(a,b)$ 变化，记
$$
 t_j=t_j(a,b),\quad r_j=X_j(t_j),\quad
 \lambda_j=\partial_b t_j=\frac1{Y'_j-aX'_j},\quad
 v_j=\partial_b r_j,\qquad w_j=\partial_b v_j.
$$
竖直切线也允许。由隐函数求导，
$$
 \begin{split}
     dt_j&=\lambda_j(db+r_j\,da),\qquad dr_j=v_j(db+r_j\,da),\\
     v_j&=X'_j\lambda_j,\qquad
     w_j=(X''_jY'_j-X'_jY''_j)\lambda_j^3.                        \tag{1}
 \end{split}
$$
令 $B_{ij}=(v_i-v_j)/(r_i-r_j)$。

把 $(t_1,t_2)$ 作局部坐标。给定这两个点便有唯一的直线，另两点的参数为 $t_3=f(t_1,t_2),t_4=g(t_1,t_2)$。记 $\partial_j=\partial/\partial t_j$，对这两个读数均用 [2226](2226_mixed_logarithmic_derivatives_for_approximate_incidence_records.md#s1) 的 $\phi$，即 $\phi_f=\partial_2\ln|\partial_1 f/\partial_2 f|$。

**公式。**
$$
 \boxed{\qquad
  \phi_f-\phi_g=\frac{B_{23}-B_{24}}{\lambda_2},
  \qquad
  \partial_1\phi_f=
   \frac{w_1+w_2+w_3}{(r_1-r_2)\lambda_1\lambda_2} .\qquad}       \tag{2}
$$
第一项在切线方向上比较三个点。若 $B_{23}=B_{24}$，则 $v_j=A+B r_j$ 在 $j=2,3,4$ 同时成立。以 $t=Y-aX-b$ 为新纵坐标，这三条切线分别为
$X=r_j+(A+B r_j)t$，因而共点或平行。第二项只用了前三条弧。

<a id="s2"></a>

## 2　直接求导

设 $D_i=\partial_a-r_i\partial_b$。对 $j\ne i$，
$$
 D_i r_j=(r_j-r_i)v_j,\qquad
 D_i v_j=v_j^2+(r_j-r_i)w_j,\qquad
 D_i\ln|\lambda_j|=v_j+(r_j-r_i)\partial_b\ln|\lambda_j|.
$$
后两式对 $i=j$ 也成立。这里用 $\partial_a r_j=r_j v_j$ 和 $\partial_a t_j=r_j\lambda_j$。于是
$$
 \partial_2=\frac{D_1}{(r_2-r_1)\lambda_2},\qquad
 \partial_1=\frac{D_2}{(r_1-r_2)\lambda_1},\qquad
 \frac{\partial_1 f}{\partial_2 f}
     =\frac{\lambda_2}{\lambda_1}\frac{r_2-r_3}{r_3-r_1}.
$$
对最后一式取绝对值的对数再求 $\partial_2$，得到
$$
        \phi_f=\frac{L_2+B_{21}+B_{23}}{\lambda_2},
                         \qquad L_2=\partial_b\ln|\lambda_2|.      \tag{3}
$$
将 $3$ 换为 $4$ 再相减就是第一式。对 (3) 用
$$
       D_2 L_2=w_2+v_2L_2,\qquad
       D_2 B_{2j}=w_j+v_2 B_{2j},\qquad
       D_2\lambda_2=v_2\lambda_2 .
$$
第二个恒等式直接对差商求导。第一个用
$[D_2,\partial_b]=v_2\partial_b$ 和 $D_2\ln|\lambda_2|=v_2$。
它对 $C^2$ 弧也成立，沿 $D_2$ 方向 $t_2$ 不变，直接对
$L_2=-(Y''_2-aX''_2)\lambda_2^2$ 中的 $a$ 求导即可。故无需三阶导数。去掉共同的 $v_2$ 项后即得 (2)。$\square$

<a id="s3"></a>

## 3　四个三项和

在四个交点上，对每种省掉一个点的三元组计算 (2) 第二式。若四个分子均不超过 $\epsilon$（取绝对值），则
$$
               |w_j|\le 7\epsilon/3 .
$$
确实四个分子相加是 $3\sum_j w_j$，再减去少 $j$ 的分子。特别是各弧写成一个坐标对另一个的图，图函数记为 $z_j$ 时，
$|z_j''(t_j)|=|w_j|/|\lambda_j|^3$。四个三元组的顺序可以不同。

若多个三元组最初只近似共线，可先用任一对定线，然后在每条弧上追到相近的交点。对曲线的前三阶导数有多项式上界、横截量和横距有负幂下界时，将各次直线改成同一条只放大多项式倍的误差。下一篇逐项处理这个精度。
