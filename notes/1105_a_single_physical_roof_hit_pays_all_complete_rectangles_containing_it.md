# 1105　上表面的一处物理命中，可以给所有经过它的完整矩形同时定价

2026-12-23 UTC · [保住一列](1066_only_marks_of_the_facing_gaps_are_needed_to_keep_a_long_column.md#keep) · [每列三段](1067_three_intervals_survive_and_a_moving_side_never_crosses_an_old_seam.md#main) · [移动两端](1071_one_interior_crease_tests_both_unknown_blue_ends.md#main) · [长行的实际端点](1080_long_actual_traces_on_a_long_row_are_ordered_across_the_whole_row.md#main) · [按横穿收费](1084_averaging_the_rim_cost_over_every_internal_wall_of_a_wide_rectangle.md#names) · [English proof](#english)

<a id="main"></a>

## 1　将固定的实际原边与真面交点用作名字

取 1066 的图册和局部选线。完整矩形 $K$ 的投影有两条红侧、两条蓝端，内部的蓝线和红墙全贯通。宽度 $w(K)$ 计原列数，高度计原行数。仍记
$$
        Y_K=[V_K,U],\qquad
        x_K=p\,\#\{i:\partial_{\rm rel} T_i\cap Y_K\ne\varnothing\},
        \qquad N=r^2+mp^3 .
$$
只考虑高度至少二。按原边、被穿过的真面及上或下端取实际交点 $\xi$，只取在某一原单位真实面上的点。若原边属于 $L$，由闭层回避没有这种点。其余由一般位置必在一只原单位的开面内，既不在真折线上，也不在标记墙平面上。具有该水平位置和真实高度的这一侧只有一个紧邻的开隙。

设 $m_\xi$ 为该原单位所在极大行的列数。$X_\xi$ 是上图包含 $\xi$ 的所有完整矩形的 $x_K$ 最大值，空时取零。没有条件要求矩形之间互不相交。

**定理 1。** 每个固定 $0\le\delta<1$ 都有常数 $c_\delta>0$，使
$$
                 \boxed{\displaystyle
       \mathbb E\sum_\xi p\,m_\xi^\delta
                              \exp(c_\delta X_\xi)=O_\delta(N).}  \tag{1}
$$
这给出逐交点的共同价格。与 1084 中一次位置按一个横穿计相比，这里连位于任意宽度的同一实际点也只列一次。

<a id="width"></a>

## 2　固定交点后，备选墙数只看所在行的宽度

给二进数 $W\ge1$，对 $W\le m_\xi<2W$ 的点计权 $p$。不加 $X_\xi$ 门槛时，按 1080 的 $F_t$ 及每标号至多三条边，对任意 $\gamma<1$ 有
$$
        \mathbb E\sum_{\xi:\ W\le m_\xi<2W}p
                         \le C_\gamma N W^{-\gamma}.            \tag{2}
$$
$W=1$ 用原边与真面交点总数。以下另证对 $u>0$ 有
$$
        \mathbb E\sum_{\xi:\ W\le m_\xi<2W,\ X_\xi\ge u}p
                         \le Cr^2 W^2 e^{-u/8}.                 \tag{3}
$$

在大表中给每个达到门槛的点任选一只作证矩形。保持真面，独立删半数纯标记。保住点所在原列和两道外墙所在的原列、相应正侧及主人。由 1066 定理 2，成功概率有绝对正下界。**不要求把待测的未标原边加入小样本。** 小表枚举每个真面和所有其他输入原边的实际交点，按每个 $p$ 计。两端合计的期望总权至多 $Cpn\,\mathbb E(1+|R|)=O(r^2)$。即使按全部原输入枚举，也没有给定补回位。

在成功事件上，按小表从这点紧贴真面的一侧读。旧列所在常规四边形仍是小表的一张常规片，故读到两条邻接真折线和它们在该片的两端。点在片的相对内部，固定真面、端向和位置决定该片。向作证矩形内部取其中一道蓝折线，高度至少二保证有一种读法可行。枚举两种即可。

在该折线上向两边走到矩形两侧，各遇不到 $2W$ 个原列。原列在这一行和相邻行的对齐，保证所读的正是同一条直通的真折线。由 1067 引理 1，在小表读紧邻这条线的间隙时，各向至多 $6W$ 个格区间，限于折线所在的真间隔。两道原外墙都保住，故在这些区间端点的正侧中。一般位置使内点普通过墙时只有有界多个可选侧别。可从已知片开始在这条真折线上顺次读，不必事先知道旧行在哪里停止。于是给定小表，一个交点只有 $O(W^2)$ 个可能的两外墙和横贯折线名字。

对每个名字应用 1071。只有原真面、出发资料和小表纯标记给定，补回位仍独立。不把未标边在大表中仍未标，或者读回成功，作为此时的条件。该名字的任一兼容矩形达到门槛的条件概率至多 $2e^{-u/8}$。同一交点在一次大小表实现中至多用一次。取并后除以保留的正概率，得到 (3)。

<a id="moment"></a>

## 3　求和

选 $\delta<\gamma<1$，再选 $\theta>0$ 足够小使 $\gamma(1-\theta)-2\theta>\delta$。用 (2)、(3) 的最小值不超过两者的 $1-\theta,\theta$ 次幂之积，得到
$$
       \mathbb E\sum_{\xi:\ X_\xi\ge u}p\,m_\xi^\delta
                   \le C_\delta N e^{-\theta u/8}.
$$
常数项按 (2) 相加，再取 $0<c_\delta<\theta/8$ 即得 (1)。$\square$

特别地，令 $u_K$ 是 $K$ 的上表面含有的实际交点数乘 $p$。对任何事后给出的完整矩形族，若每个这种交点至多被 $b$ 只矩形覆盖，就有
$$
             \mathbb E\sum_K w(K)^\delta u_K e^{c_\delta x_K}
                              \le C_\delta b N .                \tag{4}
$$
只要求在实际交点处有这个重数界。式 (4) 不能以任意竖直投影交点替代实际交点。

<a id="english"></a>

## English proof

For each physical intersection of a nonmarked edge with an original true unit let $m$ be the width of its maximal row. Maximize the entire rim load over all complete rectangles of height at least two whose roof contains this point. The expected sum of the resulting exponential prices with weights $p m^\delta$ is $O_\delta(N)$ for every $\delta<1$.

At $W\le m<2W$, the first estimate (2) follows from Note 1080. For (3), choose a witnessing rectangle and retain the column at the point and the columns and walls at the two sides under pure deletion. The small data can enumerate every input edge against every real face at total expected weight $O(r^2)$. No absence bit is revealed. The retained unit gives two ordinary folds, one of which is internal to the rectangle. Walking along it in either direction reads at most $6W$ small cells by Note 1067. Apply Note 1071 to the $O(W^2)$ candidate names before conditioning on successful recovery. Interpolating (2) and (3) and summing proves (1). Bounded multiplicity at the physical hits gives (4).
