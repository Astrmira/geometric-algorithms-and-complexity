# 2474　余下两种运动在每一条有弯曲的行上都付出弦高的平方

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2472](2472_three_internal_height_bands_for_a_quadratic_drawing.md) · [2473](2473_nine_flag_polynomials_surviving_all_first_order_bends.md) · [有限核验](../experiments/handbook_20261223/seven_motions_of_quadratic_incidence_drawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把行上误差写成一个二次式

用 [2472](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s3) 的坐标和 [2473](2473_nine_flag_polynomials_surviving_all_first_order_bends.md#s1) 的速度。$B$ 仍指可放大的 $\exp(m^{o(1)})$，写 $B_H$ 表示 $H$ 的 $S$ 系数。记一条行的弦为 $L=sX+b$，令
$$
         a=A(X,L),\qquad D=q_i-F(X,L),\qquad h_p=Y_p-L(x_p).
$$
每个位置精确满足
$$
                    D(x_p)=a(x_p)h_p+w h_p^2 .                      \tag{1}
$$
在窄行上写 $R=\tau$，在另外两批写 $R=R_i$。于是
$$
     |h_p|\le BR,\qquad |a(x_p)|\ge1/B,\qquad
                             \|D\|_{\rm coeff}\le BR .
$$
最后一项由三点插值给出。在两批较宽的行上还有
$$
                          \operatorname{dist}(D,a\Pi_1)\ge R/B .     \tag{2}
$$
确实，如果 $D$ 距某个 $a l$ 为 $e$，由 (1) 可得 $|y_p-L(x_p)-l(x_p)|\le B(e+\tau+R^2)$。两端的原弦差为零，故全行的 $|l(x_p)|$ 都不超过这个界。用最大弦差及 [2472 式 (3)](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s4) 吸收小项得 (2)。

以下记 $\|f\|_i$ 为行上各值到 $\Pi_2$ 求值列的欧氏距离。若 $f=N/a^2$，$\deg N\le5$，则
$$
  \|a^2\wedge Xa^2\wedge X^2a^2\wedge N\|\le B\|f\|_i .              \tag{3}
$$
减去最佳二次式乘 $a^2$ 后用六点插值即可。对一般 $H$，读数 $\delta-q'_i\alpha$ 在各位置等于
$$
        H(X,L,s)+\mathcal L(H,D)+O(BR^2\|H\|).                     \tag{4}
$$
由 $h_p=D(x_p)/a(x_p)+O(BR^2)$，以及
$$
       \frac{q'_i-F_X(X,Y_p)}{A(X,Y_p)}-s
           =\frac{D'-a'h_p}{a+2w h_p}
           =(D/a)'+O(BR^2)
$$
在 $X=x_p$ 代入即得。这里不需要在相邻样点之间取同一个实根。

<a id="s2"></a>

## 2　一次项消掉后精确剩下什么

对 [2473 式 (4)](2473_nine_flag_polynomials_surviving_all_first_order_bends.md#s2) 的 $l=l_0+l_1 X$，在 $\delta(X,L+h_p)-q'_i(X) l(X)(L+h_p)$ 中展开。减去零次的 $H(X,L,s)$ 和一次的 [2473 式 (5)](2473_nine_flag_polynomials_surviving_all_first_order_bends.md#s2)，精确余项为
$$
      \frac{3l_1 a+l a'}2 h_p^2-l h_p D'+2w l_1 h_p^3 .
$$
因此在行上，模去二次式后还剩
$$
        \mathcal Q(l,D)=
        \frac{(3l_1 a+l a')D^2-2l a D D'}{2a^2}                     \tag{5}
$$
以及至多 $BR^3\|l\|$ 的误差。特别地，窄行上的误差至多 $B\tau^2\|l\|$。

<a id="s3"></a>

## 3　即使极点在无穷远，两个参数也都能检出

记 (5) 的分子除以二为 $N$。把 $D$ 改成 $D+a e$，$\deg e\le1$，对 (5) 的改变属于 $\Pi_2$。与 $D$ 交叉的项为
$$
                       (3l_1 e-l e')D-l e D' ,
$$
三次项抵消。纯 $a e$ 项由同式取 $D=a e$ 再除以二得到。因此 (3) 的外积只依赖 $D$ 在 $\Pi_2/a\Pi_1$ 中的类，且关于该类二次齐次。

设 $D\notin a\Pi_1$。若 $a$ 有简单零点 $x_0$，则 $D(x_0)\ne0$。若 (5) 属于 $\Pi_2$，则 $N(x_0)=0$ 先给 $l(x_0)=0$。再由 $2N'(x_0)=4l_1a'D(x_0)^2=0$ 得 $l_1=0$。若 $a$ 是非零常数，可将 $D$ 换成非零倍的 $X^2$。此时 (5) 中的四次项、三次项依次迫使 $l_1,l_0$ 为零。

将 $a$ 归一，$D$ 先取到 $a\Pi_1$ 的正交余量再归一，$l$ 也归一。这些参数组成紧集，上述外积处处非零，故模有正下界。还原时按 $a$ 的七次、$D$ 的二次和 $l$ 的一次缩放，利用 (2)、(3) 得 $\|\mathcal Q(l,D)\|_i\ge R^2\|l\|/B$。吸收三次误差，得到对两批的**每条**行
$$
               R_i^2\|l\|/B\le \|\delta-q'_i\alpha\|_i
                                      \le B R_i^2\|l\| .             \tag{6}
$$

<a id="s4"></a>

## 4　另外六个方向按批检验

对九维核正交补中的 $H_6$，在每批里至少有一行使
$$
                         \|\delta-q'_i\alpha\|_i
                                  \ge R_i\|H_6\|/B .                \tag{7}
$$
由 [2473 第 4 节](2473_nine_flag_polynomials_surviving_all_first_order_bends.md#s4) 选一个系数足够大的外积分量多项式，再用 [2472 式 (4)](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s4) 选行。该行在 $D=1,X,X^2$ 中某一项上的外积至少为 $\|H_6\|/B$。由 [2473 式 (3)](2473_nine_flag_polynomials_surviving_all_first_order_bends.md#s1) 的一维商性质及 (2)，换成实际 $D$ 后至少为 $R_i\|H_6\|/B$。用 (3)、(4) 并吸收二次误差即可。反向上界 $BR_i\|H_6\|$ 则对每条行成立。
