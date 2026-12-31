# 2472　在同一张早图内取出三档弦高，保持二次列与两端切向

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [2471](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md) · [有限核验](../experiments/handbook_20261223/seven_motions_of_quadratic_incidence_drawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先在原图上控制导数

用 [2471](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md#s1) 的假设。沿用 [2464 第 1 节](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s1) 的 $B=\exp(m^{o(1)})$。先使 $z$ 到纯一元二次式的最大模距离为一，且 $\|z\|_\infty=1$，可用最佳逼近后缩放。由 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 取总次数至多二的 $F_0$，有
$$
     |z_p-F_0(x_p,y_p)|,\quad
     \|q_i-F_0(X,s_iX+b_i)\|_{\rm coeff}\le B\tau_0 ,
$$
$\tau_0$ 是原早图的最大原带宽，$\tau_0\le\exp(-m^{1-o(1)})$。原行可用端弦。$F_0$ 的系数至多 $m^{O(1)}$，$\|(F_0)_Y\|_{\rm coeff}\ge m^{-O(1)}$，否则取 $F_0(X,0)$ 已足以逼近。由 [2369 式 (2)](2369_complex_polydiscs_from_separated_stars.md#s1)，除至多 $m^{2+o(1)}$ 个点外，
$$
     |(F_0)_Y(x_p,y_p)|\ge m^{-C},\qquad
            |q_i'(x_p)-q_j'(x_p)|\ge m^{-C-2}                       \tag{1}
$$
对同一点上不同的行成立。第二式用行上的导数估计和原斜率间距。

只保留这样的点，称为普通点。在其中可先任取 $m^{4-o(1)}$ 面旗，再按 [2366 第 1 节](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 取极大化子图 $K$。下文的七维结论适用于任何这样取得的 $K$。

<a id="s2"></a>

## 2　两半的公共点

在 $K$ 上照原行序按旗数切成两半，整行归在一边，误差至多最大行长。设切口前最后一行原宽度为 $h_*$。在后一半抛开宽度至多 $h_* e^{\sqrt m}$ 的行，只损失 $o(|E(K)|)$ 面旗。事实上，任一档 $a\le H_i\le 2a$ 至多有 $m^{2+o(1)}$ 条行。在 [1818 式 (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) 取带半宽 $a/50$ 和足够大的 $m^{o(1)}$ 次历史，每行至少一半位置此前的同档次数未到此数，按点计数即可。

取一个充分小的固定比例 $\theta>0$，则一定有正比例的点同时达到这个比例。反设无此常数，取子列使 $\theta\to0$ 且两边均达到的点占比趋零。由纯矩形比例界，这部分点所带的旗占比也趋零。将每个点指派给旗较多的一半，于是交叉旗共占 $o(1)$。若指派给前一半的点、前一半的行分别占 $x,y$，则对 $p=11/20$ 有
$$
                (xy)^p,\ ((1-x)(1-y))^p\ \ge 1/2-o(1).
$$
两项之积至多 $(1/16)^p<1/4$，矛盾。

在共同点及第一半的旗上再选一次极大化图 $G$，点集记作 $P$。各点都还有第二半的 $m^{1+o(1)}$ 次出现。记窄行的误差上界为 $\tau=h_*$，第二半余行的原宽度下界为 $h=h_* e^{\sqrt m}$。

<a id="s3"></a>

## 3　把点调到精确的二次方程上

在 $G$ 上再用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2)，得与原读数相差至多 $B\tau$ 的平面式。它和 $F_0$ 在 $P$ 上相差至多 $B\tau_0$，用 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 转到系数也是如此。减去纯 $X$ 项，再缩放，使新的平面式为
$$
      F(X,Y)=Y(u+vX+wY),\qquad u^2+v^2+w^2=1,\qquad A=F_Y .
$$
同时变换所有 $z,q_i$，仍用同一符号。变换和逆的系数至多 $m^{O(1)}$。这类变换保持 [2471 式 (2)](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md#s1) 的运动问题，速度按同一变换求导传送，且保持 [2471 式 (3)](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md#s1) 的空间。(1) 仍成立，允许增大常数。

在每个 $p\in P$ 有 $|A(x_p,y_p)|\ge m^{-C'}$。由一元二次式或中值定理，可选唯一的近根 $Y_p$，使
$$
         z_p=F(x_p,Y_p),\quad |Y_p-y_p|\le B\tau,\quad
                              |A(x_p,Y_p)|\ge m^{-C'}/2 .           \tag{2}
$$
这里近根可限定在 $|Y_p-y_p|\le m^{-C'-2}$ 内。新纵坐标只用于分析运动，弦和次序仍按原点计算。

<a id="s4"></a>

## 4　再从第二半取两档

在第二半的余行中只计 $P$ 上的出现，如 [2379 第 2 节](2379_sorting_late_rows_by_actual_chord_deviation.md#s2) 略去每点最初 $m^{o(1)}$ 次，保留历史，再剥到两侧最小度 $m^{1-o(1)}$。以每条留下的行的首末点作弦。所得 $m^{3+o(1)}$ 条行按实际弦高 $R_i$ 排序，最小和最大的各取三分之一，记两批为 $\mathcal L,\mathcal H$。写
$$
       R_i\in[r_1,R_1]\quad(i\in\mathcal L),\qquad
       R_i\in[r_2,R_2]\quad(i\in\mathcal H).
$$
上下端都取到。由 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 的两项计数及 $h$ 的选择，
$$
   \tau/r_1,\quad R_1/r_2,\quad R_2 \le \exp(-m^{1/3}).              \tag{3}
$$
确实两倍档至多有 $m^{2+o(1)}$ 条行，且 $r_1>h/16$。另由对偶 [2369](2369_complex_polydiscs_from_separated_stars.md#s1)，对每个固定次数的非零二元多项式 $f$，两批内分别都有一行的弦参数满足
$$
                         |f(s_i,b_i)|\ge m^{-C_f}\|f\|_{\rm coeff} .\tag{4}
$$
常数只依赖次数。可先在剥完的全体上用小值点计数，再限制到两批。
