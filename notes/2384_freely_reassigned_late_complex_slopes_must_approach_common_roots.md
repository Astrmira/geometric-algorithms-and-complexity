# 2384　后段可以完全重选复斜率，只有把许多行挤向同一批根才能避开检验

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md) · [有限核验](../experiments/handbook_20261223/dual_differences_homogeneous_slopes_and_common_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　允许事后选参数

继续 [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md#s1) 的早图和后段行，$1\le d\le m^{1-\delta}$，固定 $0<\delta<1$。每个原点 $p$ 给一个复一元多项式 $q_p$，次数至多 $d$。定义
$$
       M=\max_{p,p'}\|q_p-q_{p'}\|_{\rm coeff},\qquad
       \epsilon=\max_{i\in I}\max_{p,p'\sim i}
                                       |q_p(s_i)-q_{p'}(s_i)|.
$$
早行集合 $I$ 上用实际斜率。用复射影直线上的单位代表 $z=(a,b)$，$\|z\|_2=1$，写 $q_p^h(a,b)=a^d q_p(b/a)$，在 $a=0$ 用齐次式取值。后段行 $j$ 的误差为
$$
            D_j(z)=\max_{p,p'\sim j}|q_p^h(z)-q_{p'}^h(z)|.
$$
模不依赖代表。点的范围是 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 的行内保留点。射影距离用单位代表间二阶行列式的模。

**定理。** 存在 $B_*=m^{o(1)}$ 和 $N=m^{2+o(1)}$，在选多项式以前即可固定。若 $M>0$，且
$$
                       \epsilon\le h\,e^{-d B_*} M ,
$$
则存在至多 $d-1$ 个复射影方向组成的集合 $Z$，使除不足 $dN$ 条后段行外，对**每一**条其余行、**每一**个复方向 $z$，
$$
 D_j(z)\le h\,e^{-d B_*} M
       \quad\Longrightarrow\quad
                   \operatorname{dist}(z,Z)\le h^{1/(2d)} .          \tag{1}
$$
空集时右侧永不成立。$Z$ 可以依赖 $q$，对整批后段行相同。因为 $h\le\exp(-m^{1-o(1)})$，半径至多 $\exp(-m^{\delta-o(1)})$。

<a id="s2"></a>

## 2　用一份归一化的二元式

减去其中一份公共多项式再除以 $M$，以下 $M=1$ 且各 $q_p$ 系数至多一。在每条早行任取一份 $q_p(s_i)$ 为 $w_i$，用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的对偶版。复系数可分别处理实虚部。取 $A=K^{504}$，$K$ 为早图的共同参数，$B_*=20 A$。得到二元总次数至多 $d$ 的 $F(S,B)$，满足
$$
          \max_p\|q_p(S)-F(S,\ell_p(S))\|_{\rm coeff}
                            \le e^{d A}(\epsilon+\tau) .            \tag{2}
$$
这里 $w$ 至多 $m^{O(d)}$，逐束的拟合正是给出的 $q_p$。由 $\tau/h\le e^{-m^{1-o(1)}}$，右边至多 $h e^{-18dA}$。设 $G=\partial_B F$，则
$$
                         \|G\|_{\rm coeff}\ge m^{-O(d)}.            \tag{3}
$$
否则 $F$ 的含 $B$ 部分在所有 $\ell_p$ 上的系数都很小，纯 $S$ 部分相同，违背 $M=1$。齐次化到 $d$ 次后，在任意单位代表上的 (2) 误差仍至多 $h e^{-17d A}$。

给 $G$ 用 [2369](2369_complex_polydiscs_from_separated_stars.md#s2) 的对偶证明，例外行数为 $O(d m^{2+o(1)})$，可把 $N$ 统一放大覆盖。所用的最小度和两种间距由 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s2) 保证。对其余每个后段标号 $j$，在以 $(s_j,b_j)$ 为心、半径 $m^{-C}$ 的复二重圆盘内，
$$
  |G(u)-G(s_j,b_j)|\le |G(s_j,b_j)|/2,\qquad
                       |G(s_j,b_j)|\ge m^{-O(d)} .                 \tag{4}
$$
$C$ 固定，$d=1$ 时可直接用常数。以下只看这些正常行。

<a id="s3"></a>

## 3　参数若接近本行斜率，不可能通过

写 $L_j(X)=s_j X+b_j$。取充分大的固定 $C'>C$。若 $|b-a s_j|<m^{-C'}$，则 $|a|$ 有正的常数下界，$t=b/a$ 满足 $|t-s_j|=O(m^{-C'})$。对所有 $p\sim j$，$(t,\ell_p(t))$ 都在 (4) 盘内。

无论这个复数 $t$ 如何选，总有两个点使 $|\ell_p(t)-\ell_{p'}(t)|\ge R_j/2$。确实取两端与达到 $R_j$ 的点，内点的值与两端值在其横坐标处的线性内插相差恰为原弦高，实插值权非负且和为一。沿这两值的复线段对第二变量积分，由 (4) 与反三角不等式得
$$
         |F(t,\ell_p(t))-F(t,\ell_{p'}(t))|
                            \ge R_j |G(s_j,b_j)|/4 .
$$
乘 $|a|^d$ 后仍至少 $h m^{-O(d)}$。扣掉 (2) 误差也大于 (1) 的门槛。

<a id="s4"></a>

## 4　参数若离本行斜率远，只能靠近公共根

其余情形 $|b-a s_j|\ge m^{-C'}$。此时
$$
         c_p=a y_p-b x_p=a b_j-(b-a s_j)x_p+a r_{pj}
$$
在该行两两相距至少 $m^{-C'-1}/2$，模有常数上界。用 $F^h(a,b,c)$ 记 $F$ 以总次数 $d$ 齐次化，写
$$
                       F^h(a,b,c)=\sum_{k=0}^d f_k(a,b)c^k .
$$
若 (1) 左侧成立，由 (2)，$F^h(a,b,c_p)$ 在所有这些点上相差至多 $h e^{-16 d A}$。减去一个常数，用任意 $d+1$ 个 $c_p$ 插值，得到
$$
                                  |f_k(a,b)|\le h
                                \qquad(1\le k\le d).               \tag{5}
$$

预先用 (3) 选一个 $k\ge1$ 使 $\|f_k\|_{\rm coeff}\ge m^{-O(d)}$。若 $f_k$ 为常数，(5) 不可能。否则分解成 $d-k$ 个单位系数范数的复一次式乘一个常数。此常数的模至少为 $2^{-d}\|f_k\|_{\rm coeff}$，一次式取系数欧氏范数为一后，其值的模就是到对应射影根的距离。若距每个根都大于 $h^{1/(2d)}$，则 (5) 左边大于 $m^{-O(d)}h^{1/2}>h$。这给出 (1)，根集只需取同一个 $f_k$ 的根。
