# 2465　从许多方向的小残差同时延续多列，保住一份非零子式

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [2463](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md) · [2464](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md) · [有限核验](../experiments/handbook_20261223/rotating_abscissae_minor_continuation_and_row_reversion.py)

<a id="main"></a>

<a id="s1"></a>

## 1　反设与锚点读数

用 [2463](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s2)、[2464](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s1) 的记号。固定 $1\le k\le d\le D$，允许它们随表变化。写
$$
        l=T_d-T_k+1,\qquad \epsilon=r^k e^{-m^\gamma},\quad\gamma>0 .
$$
假设有足够多个两两相隔至少 $e^{-w}$ 的 $t\in[3,4]$，在每个这样的 $t$ 都有
$$
                     \sigma_{d+1+l}(M_d(t))\le\epsilon .             \tag{1}
$$
足够多的含义是多于第 3 节所用矩阵的次数上界，只需 $m^{o(1)}$ 个，与 $\gamma$ 和 $r$ 无关。最终会得到矛盾。

每个这样的方向有一个 $l$ 维点列空间，所有列在 [2464 第 4 节](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s4) 的 $S$ 上为零，且残差至多 $\epsilon$ 乘列范数。只须在前 $d+1+l$ 个奇异向量上加 $d+1$ 个齐次条件。对单位列，用全早图在 $(U(t),x)$ 坐标下的插值定理，得总次数至多 $d$ 的平面式，误差至多 $B(\tau+\epsilon)$。因全列范数为一，平面式的系数范数至少为 $1/B$。在 $C_d$ 上的读数范数也至少为 $1/B$，误差可吸收。传到种子和生成式时，[2464 式 (2)](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s3) 只损失 $B\epsilon$。

<a id="s2"></a>

## 2　只把种子当变量

仍写 $z_p=N_p a/L_p$。令 $L_*=\prod_{p\in C_d}L_p$，取多项式矩阵 $C$ 使
$$
                           Ca=L_* (z_p)_{p\in C_d}.
$$
取多项式矩阵 $J$ 施加下列约束。

1. 取 $C$ 在 $S$ 上的行。
2. 在 $G_0$ 的每条行和每条检测行上，对任意 $d+2$ 个不同位置取行列式
$$
                \det[\,1,U(t),\ldots,U(t)^d,z\,] .                  \tag{2}
$$
将它乘以这 $d+2$ 个位置的 $L_p$ 之积，作为作用在 $a$ 上的一行。

总行数至多 $B$，列数是 $m^{o(1)}$，次数 $m^{o(1)}$，系数至多 $B$。第 1 节给出一个 $l$ 维种子空间，其上
$$
                   \|Ja\|+\epsilon\|a\|\le B\epsilon\|Ca\|.         \tag{3}
$$
这里 (2) 在原拟合列上先减去拟合式，剩下一列只有 $O(\epsilon)$，换用生成值后至多 $B\epsilon$。若检测行是原早行的子列，也有同样上界。

<a id="s3"></a>

## 3　选取子式时同时控制其余各项

令
$$
        G=J^\top J+\epsilon^2 I,\qquad K=C\,\operatorname{adj}(G)C^\top .
$$
对每份 $l$ 元锚点集 $H\subset C_d$，记 $w_H=\det K_{HH}$。这些实多项式在实轴上非负。令
$$
             W=\max_{H,\ |t|\le 5} w_H(t),
$$
固定一个能达到最大值的 $H$。由 (3) 知 $W>0$。定义
$$
   V=\operatorname{adj}(G)C_H^\top\operatorname{adj}(K_{HH})/W,
                 \qquad \omega=w_H/W .
$$
由乘法公式和半正定矩阵的子式不等式，$|t|\le5$ 时
$$
     C_H V=\omega I,\qquad \|CV\|_{\max}\le1,\qquad
     V^\top G V=(\det G)\,w_H\,\operatorname{adj}(K_{HH})/W^2 .      \tag{4}
$$
确实，$CV$ 的每项是换掉一行后的混合子式除以 $W$，分子模至多两个对应主子式的几何平均。即使 $w_H(t)=0$，这些公式也成立。

在满足 (1) 的位置，按递减次序记 $K$ 的特征值为 $\lambda_1,\lambda_2,\ldots$。由 (3) 对 $C G^{-1/2}$ 用极小极大原理，有 $\lambda_l\ge(\det G)/(B\epsilon^2)$。另一方面
$$
       \|\operatorname{adj}(K_{HH})\|
          \le \prod_{j<l}\lambda_j,\qquad
           \prod_{j\le l}\lambda_j\le \sum_{|H'|=l}w_{H'}\le BW .
$$
故 $\|JV\|\le B\epsilon$。$JV$ 是次数 $m^{o(1)}$ 的多项式矩阵。只要第 1 节的方向数超过其次数，就能用一元插值把系数也界在 $B\epsilon$ 内。插值损失包含 $e^{w\cdot m^{o(1)}}$，仍在 $B$ 内。$CV$ 和 $\omega$ 的系数由 (4) 直接界在 $B$ 内，$\omega$ 又至少有一个系数的模达到 $1/B$。

<a id="s4"></a>

## 4　延续得到什么

把各种子列取成 $L_* V$，用 [2464 式 (1)](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s3) 得到各点的 $l$ 列读数 $Z_p(t)$。锚点矩阵就是 $CV$。用固定的二元插值矩阵读回 $l$ 份
$$
                         F_j(t,X,Y),\qquad 1\le j\le l .
$$
它们关于 $t$ 是次数 $m^{o(1)}$ 的多项式，关于 $X,Y$ 的总次数至多 $d$，系数至多 $B$。在 $S$ 上的各值系数至多 $B\epsilon$，在 $H$ 上的求值矩阵是 $\omega I$。

在每个检测斜率的 [2464 第 4 节](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s4) 邻域内，(2) 对 $Z$ 的每列都至多 $B\epsilon$。在 $G_0$ 的每条行上选 $d+1$ 个位置插值，Vandermonde 行列式有 $1/B$ 下界，因而其余位置的残差也至多 $B\epsilon$。由 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 和锚点逆估计，
$$
   \|Z-F|_{P_0}\|\le B(\epsilon+\tau\|Z\|),\qquad
              \|Z\|\le B,\qquad \|Z-F|_{P_0}\|\le B(\epsilon+\tau). \tag{5}
$$
中间一步用锚点界并吸收 $B\tau$ 项。每个 $Z_p$ 的分母仍为 $L_p$，在该邻域内模至少 $1/B$。分子次数 $m^{o(1)}$，在此固定负幂长度的区间上由 (5) 有界，故系数至多 $B$。行列式 (2) 清分母后的系数则至多 $B\epsilon$。因此 $Z_p$ 在检测斜率处的任意 $m^{o(1)}$ 阶 Taylor 系数至多 $B$，(2) 的相应系数至多 $B\epsilon$。分母的倒数可按常数项逐次递推，所有阶合计仍只花 $B$。
