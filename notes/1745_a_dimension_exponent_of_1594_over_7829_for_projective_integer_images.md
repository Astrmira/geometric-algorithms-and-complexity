# 1745　射影整数像的弱网维数门槛提高到 $1594/7829$

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [窗口计数](1739_counting_occurrences_across_height_windows_for_large_integer_coefficients.md#main) · [两步位移](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#main) · [移位调整](1744_resampling_a_displacement_from_the_two_strip_count.md#main) · [有限核验](../experiments/handbook_20261223/two_strip_displacement_smoothing.py) · [English proof](#english)

<a id="main"></a>

采用二进对数。设平面有限支撑概率在质量至多 $R^{-\delta}$ 的例外以外有共同表示
$$
 (p,1)=Tz_p/d_p,\qquad d_p\ne0,\quad z_p\in[-H,H]^q\cap\mathbb Z^q,\qquad q\ge2,\ H\ge1 .
$$
$T$ 为任意实矩阵。记 $V=\lceil\log(32RqH)\rceil$。

**定理。** 对固定 $\delta>0$，若
$$
       \max\{q^2V,\ q^{7829/3188}V^{1509/1594}\}\le R^{1/2-\delta},               \tag{1}
$$
则存在大小 $O_\delta(R^{3/2-c_\delta})$ 的弱 $1/R$-网，$c_\delta>0$。特别地，$H=R^{O(1)}$ 时可取 $q\le R^{1594/7829-\epsilon}$，$\epsilon>0$ 固定。相较 [1736](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#main)，指数提高
$$
                    \frac{1594}{7829}-\frac{34}{167}
                                 =\frac{12}{1307443}.
$$
在 [1739](1739_counting_occurrences_across_height_windows_for_large_integer_coefficients.md#main) 的取小式中可直接加入 (1) 的第二项。它在 $V=q^{v_0+o(1)}$、$0\le v_0<3/149$ 时改进该篇的结果。一般输入仍用 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。

## 1　保证每一行内的格心不过度集中

按 1739 反设有一列输入需要 $R^{3/2-o(1)}$ 个点。取该篇的有序表和共同坐标图，$m=R^{1/2+o(1)}$。写
$$
          k=m/(Vq^2),\quad D=m/q^2,\quad w=\log k,\quad R_0=\log D,
          \quad Q=\log q,\quad M=2Q .
$$
由 (1) 可假定 $k\ge m^\eta$，$\eta>0$ 固定。以下计数允许 $m^{o(1)}$ 倍，熵估计允许 $o(\log m)$ 加性误差。

在 1739 的定位后有 $b\lesssim q$ 种标号，参数 $\sqrt b\le t\le b$，$r=1/D$，$s=\log t,\ l=\log b$，及 [1744](1744_resampling_a_displacement_from_the_two_strip_count.md#main) 所需的全局格心和起点计数。每条原行只用了至多 $m^{o(1)}t$ 个组，每组至多 $2m/t$ 项，因最初按行组交大小在 $[m/t,2m/t)$ 的档中取旗。每行每组只用 $m^{o(1)}$ 个格子，见 [1729 第 3 节](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#main)。

在这些旗上按 [1737](1737_one_area_scale_for_all_pairs_on_two_pieces_of_a_concave_row.md#main) 选起点和行，仅用其中一个远段。该段仍有 $m^{1-o(1)}$ 个点。只取段内至少有 $m^{1-o(1)}/t$ 个点的组，门槛中的次幂因子取充分小，所删不超过一半。每组取点数最多的格子，仍各有 $m^{1-o(1)}/t$ 个点，并取该格心见证其移位。这些行上有 $t m^{-o(1)}$ 个移位。半径 $\rho\ge r$ 的球内的见证格心各自对应行内落在常数倍扩大球中的点，且互不重用。同行横距至少 $1/m$，故格心数至多 $m^{o(1)}t\rho$。这验证了 1744 额外的行内球条件。

实际标号为 $g(p)=\lfloor\log|d_p|/V\rfloor$。均匀抽起点 $P$，再均匀抽经过它的入选行 $A$ 及该行入选移位 $Y$。用 1737 的面积读数，$A$ 区分这些行，$Y+g(P)$ 是格心标号，$A+Y,A+2Y$ 都在每个起点的 $O(q^2)$ 元名单中。用 1744 的记号有
$$
             a\ge M+w,\quad J=a+s,\quad u,v\le M,\quad d\le l .
$$

## 2　合并

记 $c=l-w-s$。由 1736 式 (6) 及 $U\le2d$，
$$
 \begin{aligned}
 L+2U&\ge6l-M+3w-29c,\\
 L&\ge2l-M+3w-29c+4(l-d),\\
 \epsilon=12s-l-2R_0-L-2U
     &\le M+22l-17s-32w-2R_0 .                                   \tag{2}
 \end{aligned}
$$
条件熵在这里和 1744 一样先给定起点。各起点均可用同一对 $M,l$，各行移位数及各点可读行数也可先截成同一规模。另由 [1733 式 (3)](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#main) 的第一步，
$$
                   h+L\ge 4J-2v-2u-2d\ge4J-4M-2d .               \tag{3}
$$

在 1744 式 (1) 左边写 $h+9L=(h+L)+8L$，代入 (2)、(3)，再用 $J=a+s,\ a\ge M+w$。先保留 $l-d$，得到
$$
            298w+199s-217l-9M+25(l-d)\le85\epsilon .
$$
去掉非负项并用 (2) 得
$$
                3018w+170R_0+1644s\le2087l+94M .                  \tag{4}
$$
用 $2s\ge l,\ l\le Q+O(1),\ R_0=w+\log V$，得到
$$
          3188w+170\log V\le1453Q+o(\log m).
$$
故 $m\le q^{7829/3188}V^{1509/1594}m^{o(1)}$，与 (1) 矛盾。$\square$

<a id="english"></a>

# A dimension exponent of $1594/7829$ for weak nets of projective integer images

Use binary logs. Suppose that outside an exception of mass at most $R^{-\delta}$ a finitely supported probability in the plane has the common representation
$$
 (p,1)=Tz_p/d_p,\qquad d_p\ne0,\quad z_p\in[-H,H]^q\cap\mathbb Z^q,\qquad q\ge2,\ H\ge1 .
$$
Here $T$ is any real matrix. Put $V=\lceil\log(32RqH)\rceil$.

**Theorem.** For fixed $\delta>0$, if
$$
       \max\{q^2V,\ q^{7829/3188}V^{1509/1594}\}\le R^{1/2-\delta},               \tag{1}
$$
there is a weak $1/R$-net of size $O_\delta(R^{3/2-c_\delta})$, $c_\delta>0$. In particular for $H=R^{O(1)}$ one may take $q\le R^{1594/7829-\epsilon}$ for fixed $\epsilon>0$. The gain over [1736](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#english) is
$$
                    \frac{1594}{7829}-\frac{34}{167}
                                 =\frac{12}{1307443}.
$$
The second term of (1) may be added to the minimum of [1739](1739_counting_occurrences_across_height_windows_for_large_integer_coefficients.md#english). It improves that result when $V=q^{v_0+o(1)}$ with $0\le v_0<3/149$. For unrestricted inputs we still use [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).

## 1. Controlling the concentration of centers within each row

As in 1739, suppose a sequence of inputs needs $R^{3/2-o(1)}$ points. Use the ordered table and common chart there with $m=R^{1/2+o(1)}$. Put
$$
          k=m/(Vq^2),\quad D=m/q^2,\quad w=\log k,\quad R_0=\log D,
          \quad Q=\log q,\quad M=2Q .
$$
By (1) we can assume $k\ge m^\eta$ for some fixed $\eta>0$. Allow $m^{o(1)}$ factors in counts and additive $o(\log m)$ errors in entropy estimates.

After localization in 1739 we have $b\lesssim q$ labels, parameters $\sqrt b\le t\le b$, $r=1/D$, $s=\log t,\ l=\log b$, and the global center and anchor counts of [1744](1744_resampling_a_displacement_from_the_two_strip_count.md#english). Each original row used at most $m^{o(1)}t$ groups, with at most $2m/t$ entries per group, from the initial selection in the range $[m/t,2m/t)$. Each row uses only $m^{o(1)}$ cells per group by [1729, Section 3](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#english).

On these flags choose anchors and rows by [1737](1737_one_area_scale_for_all_pairs_on_two_pieces_of_a_concave_row.md#english), using just one far piece. This piece still has $m^{1-o(1)}$ points. Keep groups with at least $m^{1-o(1)}/t$ points there, choosing the subpower multiplier small enough to lose at most half. In each take a most populated cell, still with $m^{1-o(1)}/t$ points, and use its center to witness the shift. These rows have $t m^{-o(1)}$ shifts. For all witness centers in a ball of radius $\rho\ge r$, their disjoint sets of corresponding row points lie in a constant enlargement of that ball. The within-row horizontal spacing is at least $1/m$, giving at most $m^{o(1)}t\rho$ such centers. This proves the additional row ball hypothesis of 1744.

The actual labels are $g(p)=\lfloor\log|d_p|/V\rfloor$. Draw a uniform anchor $P$, then a uniform selected row $A$ through it and a uniform selected shift $Y$ on that row. By the area readings of 1737, $A$ distinguishes these rows, $Y+g(P)$ is the center label, and both $A+Y,A+2Y$ are in an $O(q^2)$-element list per anchor. In the notation of 1744,
$$
             a\ge M+w,\quad J=a+s,\quad u,v\le M,\quad d\le l .
$$

## 2. Combining the inequalities

Write $c=l-w-s$. By 1736 (6) and $U\le2d$,
$$
 \begin{aligned}
 L+2U&\ge6l-M+3w-29c,\\
 L&\ge2l-M+3w-29c+4(l-d),\\
 \epsilon=12s-l-2R_0-L-2U
     &\le M+22l-17s-32w-2R_0 .                                   \tag{2}
 \end{aligned}
$$
All these entropies are conditional on the anchor as in 1744. The same $M,l$ apply at each anchor, and the number of shifts per row and readable rows per anchor can first be trimmed to common sizes. Also the first step of [1733 (3)](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#english) gives
$$
                   h+L\ge 4J-2v-2u-2d\ge4J-4M-2d .               \tag{3}
$$

Write $h+9L=(h+L)+8L$ on the left of 1744 (1). Apply (2), (3) and then $J=a+s,\ a\ge M+w$. Keeping $l-d$ gives
$$
            298w+199s-217l-9M+25(l-d)\le85\epsilon .
$$
Drop the nonnegative term and use (2) to obtain
$$
                3018w+170R_0+1644s\le2087l+94M .                  \tag{4}
$$
Since $2s\ge l,\ l\le Q+O(1),\ R_0=w+\log V$, this gives
$$
          3188w+170\log V\le1453Q+o(\log m).
$$
Thus $m\le q^{7829/3188}V^{1509/1594}m^{o(1)}$, contradicting (1). $\square$
