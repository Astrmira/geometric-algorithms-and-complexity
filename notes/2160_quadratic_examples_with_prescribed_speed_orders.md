# 2160　指定初始横向速度阶数的种类，二次行已经足够

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1530](1530_fourth_power_law_for_transverse_orders_on_rich_curves.md) · [2155](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md) · [2159](2159_the_number_of_horizontal_speed_orders_and_the_first_bend.md) · [有限核验](../experiments/handbook_20261223/moving_prefix_charts_speed_and_first_order.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只让最后一个方向有较少选择

给 [2159](2159_the_number_of_horizontal_speed_orders_and_the_first_bend.md) 的 $N,q,u$，写 $D=\ln N/\ln q$，令 $M=16q$。当 $D$ 有界时，为第一项取一条 $X=x,\ Y=Tx^2$ 的 $q$ 项行即可。其余情形取
$$
        h=\lfloor\ln(N/q)/(4\ln M)\rfloor,\qquad
        g=\min(u,h)
$$
并设 $D$ 足够大，则 $h\asymp D$。令 $u$ 为正整数。用一个 $q$ 项参数轴 $x=0,\ldots,q-1$，再取 $g+3h$ 个独立坐标轴
$$
          L_l,\ A_i,\ B_j,\ C_k\quad
           (0\le l<g,\ 0\le i,j,k<h)
$$
各跑遍 $0,\ldots,M-1$。点数不超过 $N$。在标号上放级数
$$
 \begin{split}
 X&=\sum_{l=0}^{g-1}T^l L_l+
       T^{2h}\left(\sum_{j=0}^{h-1}T^{h^2j}B_j\right)
             \left(\sum_{k=0}^{h-1}T^{h^3k}C_k\right),\\
 Y&=\sum_{i=0}^{h-1}T^{h(i+1)} A_i .
 \end{split}
$$
对每个四元组 $(l,i,j,k)$ 取全部完整的行，在行上随 $x$ 同步增加这四个坐标，其他坐标不动。每种方向内部不交，覆盖比例至少 $1-4(q-1)/M\ge3/4$。

取 $s_E$ 为沿行在 $x=0$ 处的 $Y'/X'$，取 $a_E$ 使差在零点消失。$X'$ 的首阶是 $l$，$s_E$ 的首阶是 $h(i+1)-l>0$，首系数为一。由于行上只有一个二次项，
$$
       Y-s_EX-a_E=-s_E T^{2h+h^2j+h^3k}\,x^2 .
$$
故 $d_E=l$，
$$
                  \ell_E=2h+h(i+1)+h^2j+h^3k-l .
$$
当前误差为 $-x^2$，按初始横坐标 $L_l$ 看仍为真二次式，相合至多两项。不同四元组的层号互异，先模 $h$ 得 $l$，再逐位得 $i,j,k$。于是
$$
             I/D_*\ge 3gh^3/4\ \gtrsim\ D^3\min(u,D).
$$
所有横向系数都是行参数的至多二次式。即使把一个方向的缺口算作整批标号的损失，仍有上述覆盖比例。此例是 [1530](1530_fourth_power_law_for_transverse_orders_on_rich_curves.md) 中四组坐标允许不等长的版本。

<a id="s2"></a>

## 2　一次前缀和相合比例

一次横向前缀取固定的 $X=x$。按 [2155 第二节](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md#s2) 用 $a=1$ 的格盒与齐次二次式，每层放一列 $Y$ 系数，从正阶开始。对每条行在截止以前用真实仿射式的斜率和截距作 $s_E,a_E$ 的系数，此后填零。当前系数是二次首项非零的多项式，相合至多两项，给出 $D^2$。

对所有 $a\ge1$ 的第二项，用 [2155 第三节](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md#s3) 的词和副本，取 $B=\lfloor\beta q\rfloor$。这次把每个标号指派一个全局固定的一般实数 $x$，令 $X=x$，令 $Y$ 的正阶系数依次为各字母。同行的先前列常值，当前列在任何直线上的点数至多 $B$。因为水平线受字母频数限制，任何字母不全相同的三项的共线式都是关于全体标号的非零多项式，可同时避开。故重数可达常数倍的 $\ln(N/q)/\ln(1/\beta)$ 或至少一。所有构造都可补孤立标号，行权均取一。

两项的较大者至少为和的一半。这证明 [2159 式 (1)](2159_the_number_of_horizontal_speed_orders_and_the_first_bend.md#s1) 的下界。它是首次误差阶数的例子，并没有给出这些标号的凸集弱网大小下界。
