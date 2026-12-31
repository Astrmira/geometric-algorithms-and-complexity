# 2459　三角数个小奇异值及其中最后一个的尺度，适用于四次以下的表

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) · [2375](2375_three_columns_squaring_the_local_affine_error.md) · [2376](2376_the_last_small_singular_value_at_every_degree.md) · [2452](2452_stable_row_interpolation_below_fourth_power_size.md) · [2458](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　从一致范数换到平方范数

用 [2452](2452_stable_row_interpolation_below_fourth_power_size.md#s2) 的假设，$1\le d=m^{o(1)}$。在每行把点列正交投影到次数至多 $d$ 的横坐标多项式求值空间的正交补，再依次叠放输出，得 $A_d$。[2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) 已在三次规模和更强间距下讨论过这个矩阵。写
$$
         n_d=\binom{d+2}2,\qquad V_d=\langle1,x,\ldots,x^d\rangle,
         \qquad s=\sigma_3(A_1),\qquad s_d=\sigma_{n_d}(A_d),
$$
右奇异值从小到大排列，包括全部右核。记 $S_d$ 为前 $n_d$ 个方向张成的空间。以下 $B$ 表示 $\exp(Wm^{o(1)})$ 量级的上界，允许放大，等价地，每个固定 $\xi>0$ 都可用 $\exp(Wm^\xi)$ 替代最后的 $B$。有
$$
 \begin{gathered}
 V_d\subseteq\ker A_d,\qquad \dim V_d=d+1,\qquad
        s_d\le B\tau,\qquad \sigma_{n_d+1}(A_d)\ge1/B,\\
        \|\Pi_{S_d}-\Pi_{U_d}\|_{\rm op}\le B\tau,\qquad
                         \boxed{\ B^{-1}s\le s_d\le B s.\ }         \tag{1}
 \end{gathered}
$$
在 [2458](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md#s1) 的 $a<4$ 早图上，取 $\eta<4-a$。尤其对每个固定 $0<\xi<\rho$，小于 $e^{-Wm^\xi}$ 的右奇异值恰有 $n_d$ 个。精确核能否达到 $n_d$，对所有这些 $d$ 等价于同一件事，即 $s=0$。端点有 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) 的另一个证明给出特定早图上 $s>0$。这里的一般假设没有排除 $s=0$。

由 [2452](2452_stable_row_interpolation_below_fourth_power_size.md#s2) 与单项式在旗上的直接比较，
$$
 \operatorname{dist}_2(v,U_d)\le B(\|A_d v\|_2+\tau\|v\|_2),
          \qquad \|A_d|_{U_d}\|_{\rm op}\le B\tau .                \tag{2}
$$
变换范数的代价至多为多项式。由极小极大原理，在 $U_d^\perp$ 上用第一式得第 $n_d+1$ 个值的下界，第二式给第 $n_d$ 个值的上界。在 $S_d$ 上用第一式，再在 $U_d$ 上用第二式和第 $n_d+1$ 个值的下界，即得两投影之差的估计。$V_d$ 的维数由一条行上有足够多的互异横坐标得到。

<a id="s2"></a>

## 2　让一次残差达到自身的量级

按 [2376](2376_the_last_small_singular_value_at_every_degree.md#s1) 先写 $y_0=y-\Pi_{V_1}y$，由 [2452 第 3 节](2452_stable_row_interpolation_below_fourth_power_size.md#s3) 的逆界有 $1/B\le\|y_0\|_2\le B$。取 $A_1$ 在 $V_1^\perp$ 上的最小单位方向 $v$，取符号使与 $y_0$ 的夹角为锐角或零。置 $z=\Pi_{V_1}y+\|y_0\|_2v$。上节给出
$$
                    \|z-y\|_2\le B\tau,\qquad
                    \|A_1 z\|_2=s\|y_0\|_2 .
$$
换成 $z$ 与逐行最佳仿射拟合 $L_i$，旗误差至多 $Bs$，各行参数只改变 $B\tau$ 以内，后者由同一行两个分开的横坐标给出。故 $W$ 换成 $2W$、$\rho$ 换成 $\rho/2$ 后仍符合 [2452](2452_stable_row_interpolation_below_fourth_power_size.md#s2)。各 $A_j$ 没有改变。用这份坐标的 (2) 给出 $s_d\le Bs$ 及相应的投影差至多 $Bs$。

<a id="s3"></a>

## 3　把较高次数的改进送回一次

设 $s>0,d\ge2$。将 $z,x^{d-1}z,z^d$ 投到 $S_d$，得到三列 $U,V,T$，改动均至多 $Bs$，三列逐行拟合误差至多 $B s_d$。用 [2375](2375_three_columns_squaring_the_local_affine_error.md#s2) 的三列相消。为说明新窗口下仍只用 $B$，列出关键几步。

设拟合为 $u_i,v_i,t_i$，$\Delta_i=u_i-L_i$ 系数模至多 $Bs$，记 $R=s_d+s^2$。点列 $V-x^{d-1}U,T-U^d$ 大小至多 $Bs$，逐行用
$$
     a_i=v_i-X^{d-1}u_i,\qquad b_i=t_i-L_i^d-d L_i^{d-1}\Delta_i
$$
拟合到 $BR$。由 [2452 式 (1)](2452_stable_row_interpolation_below_fourth_power_size.md#s2) 得总次数至多 $2d-1$ 的 $F,G$，系数至多 $Bs$，在各行限制与 $a_i,b_i$ 的系数差至多 $BR$，这里关联误差乘列大小只付 $Bs^2$。

$X^{d-1}b_i-d L_i^{d-1}a_i$ 的次数至多 $2d-1$。所以 $J=X^{d-1}G-dY^{d-1}F$ 的求值列逐行可拟合到 $BR$，次数取 $2d-1$。再用一次 [2452](2452_stable_row_interpolation_below_fourth_power_size.md) 和次数 $3d$ 的逆界，$J$ 高于 $2d-1$ 的系数均至多 $BR$。因而 $F$ 高于 $d$ 且 $X$ 指数低于 $d-1$ 的系数都至多 $BR$。把其余高于 $d$ 的项除以 $X^{d-1}$ 得 $Q$。于是
$$
                   X^{d-1}\big(u_i+Q(X,L_i)\big)
                     =v_i-F_{\le d}(X,L_i)+O_{\rm coeff}(BR).
$$
故 $z'=U+Q(x,z)$ 离 $z$ 至多 $Bs$，一次残差 $\|A_1z'\|_2\le BR$。由 $s$ 的定义，$s\,\operatorname{dist}_2(z',V_1)\le BR$，左边至少为 $s/B$。吸收平方项即得 (1)。以上次数始终为 $m^{o(1)}$，需要的各次同行插值都能贪心选足横距。
