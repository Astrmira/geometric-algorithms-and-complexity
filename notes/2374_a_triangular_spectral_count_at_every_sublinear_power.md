# 2374　每个增长次数都能从原矩阵的谱上读出完整的三角数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2362](2362_simultaneous_approximation_of_products_on_the_point_side.md) · [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [有限核验](../experiments/handbook_20261223/growing_degree_partition_roots_and_triangular_dimensions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　留在点侧用最佳残差

用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的图。设 $1\le d\le m/K^{600}$，$\tau\le e^{-dK^{600}}$。记 $P_i^{(d)}$ 为行 $i$ 上次数至多 $d$ 的一元多项式求值空间的正交投影。用欧氏范数，把各行的输出依次排下，定义
$$
           (A_d w)_i=(1-P_i^{(d)})(w|_i),\qquad
     n_d=\binom{d+2}{2},\qquad V_d=\langle1,x,\ldots,x^d\rangle .
$$
$U_d$ 仍是全体二元总次数至多 $d$ 的多项式在点上的求值空间。按递增顺序记右奇异值为 $\sigma_1,\ldots,\sigma_{|P|}$，包括全部右核。则
$$
 \begin{split}
    &V_d\subset\ker A_d,\qquad \dim V_d=d+1,\\
    &\sigma_{n_d}\le e^{O_C(d\ln m)}\tau,\qquad
      \boxed{\quad \sigma_{n_d+1}\ge e^{-2dK^{500}}.\quad}           \tag{1}
 \end{split}
$$
记前 $n_d$ 个方向的张成为 $S_d$，则
$$
                  \|\Pi_{S_d}-\Pi_{U_d}\|_{\rm op}
                             \le e^{3dK^{500}}\tau .                \tag{2}
$$

**证明。** 第一行用任意一条行上的一元插值。对 $w\in U_d$ 用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的反向估计，把最大误差换成全部旗的欧氏范数，只损失多项式倍。得第 $n_d$ 个的上界。对任意 $w$，用正交投影本身给出的逐行拟合可取 $\epsilon\le\|A_d w\|_2$，故
$$
          \operatorname{dist}_2(w,U_d)
                \le\sqrt{|P|}\,e^{dK^{500}}
                            (\|A_d w\|_2+\tau\|w\|_2).              \tag{3}
$$
在 $U_d^\perp$ 吸收最后一项，得下界。在 $S_d$ 代入已知上界，可控制 $\|(1-\Pi_{U_d})\Pi_{S_d}\|$。反向限制用 $U_d$ 上的小残差除以 $\sigma_{n_d+1}$，两项相加就得 (2)。

<a id="s2"></a>

## 2　代回手册第二问

若一般平面达到 $3/2$，取 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的同一张图。任意固定 $\delta>0$，同时对 $1\le d\le m^{1-\delta}$，
$$
   \#\{\sigma_j(A_d)\le \exp(-m^{1-\delta/2})\}=\binom{d+2}2 .      \tag{4}
$$
这里 $0<\delta<1$。在 $d=m^{\theta+o(1)}$，$0<\theta<1$ 时计数主幂是 $2\theta$。[2362](2362_simultaneous_approximation_of_products_on_the_point_side.md#s1) 适用的图更多，在这一张图上则可把上界换成等式。一次时 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的全部三点读数同这里的 $A_1$ 范数相差至多多项式倍，故三个小方向中两个为零，一个严格正。对一般 $d$，(4) 只给出零与很小的正值的总数。

<a id="s3"></a>

## 3　把同一批局部拟合相乘

对给定的 $D\le m/K^{600}$ 与 $\tau\le e^{-DK^{600}}$，有界点值列 $w_j$ 满足 $\|w_j\|_\infty\le1$，在每行分别以次数 $d_j$ 拟合，误差至多 $\epsilon\le1/D$。若 $d_j\ge1$，任取可重复的一批，$\sum d_j\le D$，其逐点乘积距**显式空间** $U_D$ 的一致距离至多
$$
                           e^{DK^{500}}(3 D\epsilon+\tau).
$$
只需把各自行多项式相乘，在样本上逐项换因子，误差至多 $D\epsilon(1+\epsilon)^{D-1}$，再用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2)。与 [2362](2362_simultaneous_approximation_of_products_on_the_point_side.md#s2) 一样，估计不付给出的列数或可取乘积总数。这里的空间直接由平面坐标给出，毋须对乘积重新选基。
