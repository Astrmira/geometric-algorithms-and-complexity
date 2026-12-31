# 2419　两个额外旗读数不能在原有三个坐标上保持低次独立

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2418](2418_singular_counts_with_growing_flag_bidegrees.md) · [有限核验](../experiments/handbook_20261223/two_thresholds_contact_jets_and_implicit_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先说一对读数

用 [2418](2418_singular_counts_with_growing_flag_bidegrees.md#s2) 的图。每面旗给两个实数 $z,w$，绝对值至多一。每个读数在每条行上可用 $x$ 的 $d$ 次以下多项式拟合，在每个点上可用 $s$ 的 $e$ 次以下多项式拟合，误差至多 $\eta$。两端的拟合都在实际邻居处计算。令
$$
        h=\min(d+1,e+1),\qquad (d+1)(e+1)\le m^{1-\delta},
        \qquad \eta+\tau\le e^{-m^{1-o(1)}} .
$$
$\delta>0$ 固定。对任意固定 $0<\epsilon<\delta/4$，取
$$
     t=\lceil h m^\epsilon\rceil,\qquad
     D=2(d+1)t,\quad E=2(e+1)t,\quad T=1+D+E .
$$
有一份实多项式
$$
              F=\sum_{0\le i,j\le t} H_{ij}(X,Y,S,B)Z^i W^j,
                         \qquad H_{ij}\in\mathcal H_{D,E},
$$
最大系数模为一，至少有一个 $i+j>0$ 的系数块范数不小于 $m^{-O_C(T)}$。**在全部指定旗上**有
$$
           |F(x_p,y_p,s_i,b_i,z_{pi},w_{pi})|
                       \le e^{T m^{o(1)}}(\eta+\tau).              \tag{1}
$$
这里 $\mathcal H$ 沿用 [2418 第 3 节](2418_singular_counts_with_growing_flag_bidegrees.md#s3) 的代表，故 $F$ 在代入 $B=Y-SX$ 后仍是非零多项式。对 $d,e=m^{o(1)}$，让 $\epsilon$ 充分慢地趋零，所有次数都是亚幂。结论没有排除单独一个额外读数在这三个坐标上保持独立。

<a id="s2"></a>

## 2　只在种子处令系数消失

下面的版本允许多于两个读数。固定 $c\ge1$，第 $j$ 个变量的指数上限为 $t_j$，其两端拟合次数为 $d_j,e_j$。取正整数 $t_j$ 和正整数 $D,E$ 满足
$$
 D\ge\sum_j t_jd_j,\qquad E\ge\sum_j t_je_j,\qquad
 T=1+D+E+\sum_j t_j\le m^{1-\delta'}
$$
其中 $\delta'>0$ 固定。只要
$$
                 \prod_j(t_j+1)\ge m^{\epsilon'}\min(D,E)         \tag{2}
$$
对某个固定 $\epsilon'>0$ 成立，同样的结论就适用。第 1 节取两项相同的 $t$ 时，左边除以 $\min(D,E)=2ht$ 至少为 $m^\epsilon/2$，而 $T\le O(m^{1-\delta+\epsilon})$。

把 $F$ 的所有系数当成未知量。按每个单项式的指数，点端把额外变量代为该点的拟合多项式，原四个坐标代为 $(x_p,y_p,S,y_p-Sx_p)$。行端同样用自己的多项式和 $(X,s_iX+b_i,s_i,b_i)$。所得两端读数对 $F$ 的系数都是线性的，行内次数至多 $2D$，点内至多 $2E$。对最大系数模为一的输入，实际旗上两值分别距直接代入值至多
$$
                         m^{O_C(T)}(\eta+\tau).
$$
代入点处只有有界的读数和多项式大小的原坐标，不需要控制各个拟合式在远处的值。

用 [2418 式 (2)](2418_singular_counts_with_growing_flag_bidegrees.md#s1) 的生成清单，要求**两端新多项式在全部种子上的系数全为零**。条件总数至多 $m^{o(1)}D^2 E^2$。未知量有
$$
                \frac{(D+1)(E+1)(D+E+2)}2\prod_j(t_j+1)
$$
个，由 (2) 可取非零解并归一。按该篇式 (2) 传播，逆范数的对数只用 $O_C(T\ln m)$，故两端所有新多项式的系数都至多为 $e^{T m^{o(1)}}(\eta+\tau)$。再回到实际旗即得 (1)。

若常数块的范数小于一，则有正次数块的范数为一。否则由 [2418 式 (4)](2418_singular_counts_with_growing_flag_bidegrees.md#s3) 常数块在某面旗上的绝对值至少为 $m^{-O_C(T)}$，将末坐标换为 $b_i$ 的损失可略。由 (1) 及其余项的代入上界，必有正次数块的范数至少为 $m^{-O_C(T)}$。

<a id="s3"></a>

## 3　绝大多数行和点都看到非零方程

固定第 2 节选出的一个正次数块 $H$。考虑在行端代入原四个变量后它的 $X$ 系数。它们都是 $s_i,b_i$ 上次数至多 $D+E$ 的多项式，至少一个的系数范数不小于 $m^{-O_C(T)}$。这是因为先代 $Y=SX+B$ 在多项式环中是可逆的，换回 $B=Y-SX$ 所需的系数代价至多指数于 $T$，而从代入式回到代表只损失 [2418 第 3 节](2418_singular_counts_with_growing_flag_bidegrees.md#s3) 的倍数。点端同理。

在行坐标平面上用 [2369 式 (2)](2369_complex_polydiscs_from_separated_stars.md#s1)，取原图的对偶。除 $O(K^3 T m^2)$ 条行外，该系数在行参数处的模至少为 $m^{-O_C(T)}$，其中 $K=m^{o(1)}$ 是 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的图参数。点端也只例外这么多点。故对其余每一条行，形式上保留额外变量不动，原坐标限制到这条行，就得到一份有正次数项的方程。再代入该行的各个拟合多项式，整个式子的系数都在第 2 节的误差内。点端的结论相同。若 $\eta=\tau=0$，得到的是两类纤维上的多项式恒等式。

次数增长时，这一条共同方程比只说解空间有维数上界多给出局部信息。对任一固定的精确行或点，它允许许多组解，尚不能从一个读数唯一重建另一个读数。
