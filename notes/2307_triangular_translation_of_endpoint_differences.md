# 2307　将每条边的读数做成三角矩阵，端点给出的平移可同时消去

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2306](2306_maximum_rank_of_polynomial_matrices_under_translation.md) · [有限核验](../experiments/handbook_20261223/triangular_translations_first_order_rank_and_sampled_loss.py)

<a id="main"></a>

<a id="s1"></a>

## 1　局部整数读法

考虑一张任意有限的有向边表，允许平行边。每个站点 $p$ 的状态为 $z_p\in\mathbb R^{b_p}$。边 $e=pq$ 在两端分别给整数行 $a_e,b_e$，产生线性式
$$
                            X_e=a_e z_p-b_e z_q .
$$
把全部读法堆成矩阵 $A$，故 $X=Az$。以下多项式先把所有 $X_e$ 当独立变量。对某个端点版本 $a$，以 $u_j(a)$ 表示 $a^{\otimes j}$，放在所属站点的第 $j$ 级直和块里。第零级各站也各用一维，$u_0(a)$ 为本站标准基。令 $D_j$ 的第 $e$ 行是 $u_j(a_e)-u_j(b_e)$，$D_0$ 是通常的有向图关联矩阵。

固定最高次数 $d$。以 $(j,e)$ 为行，列按 $0\le l\le d$ 分级，写一个下三角多项式矩阵
$$
 \mathcal D(X)_{(j,e),l}=
   \mathbf1_{l=j} u_j(a_e)-
        \mathbf1_{l\le j}\binom jl X_e^{\,j-l}u_l(b_e).             \tag{1}
$$
第二项在 $l>j$ 时直接取零。对角块为 $D_j$，在 $X=0$ 时只有这些块。可只取任意指定的边集，或每条边截到自己的最高次数。

**平移公式。** 对所有 $X,z$ 都有
$$
                     \operatorname{rank}\mathcal D(X+Az)
                                  =\operatorname{rank}\mathcal D(X).
                                                                    \tag{2}
$$
具体地，两矩阵相差两侧各一次可逆的三角变换，适用于数值秩或形式秩。

<a id="s2"></a>

## 2　二项式的两次用法

对长度 $d+1$ 的列 $c$ 记
$$
               (T(t)c)_j=\sum_{l=0}^j\binom jl t^{j-l}c_l .
$$
则 $T(s)T(t)=T(s+t)$。本站各级的列向量 $w_{p,j}$ 在版本 $a$ 上给序列 $c_j=a^{\otimes j}w_{p,j}$。一次站点列变换可对每个版本同时将 $c$ 换成 $T(a z_p)c$。只须对各级作
$$
             w_{p,j}\longmapsto
                 \sum_{l=0}^j\binom jl z_p^{\otimes(j-l)}\otimes w_{p,l}.
$$
这里写的是本站坐标，变换下三角且对角为恒等。

在 (1) 中第 $e$ 条边的输出序列为 $c_p-T(X_e)c_q$，$c_p,c_q$ 用该边两端的指定版本。当读数变为 $X_e+a_e z_p-b_e z_q$，同时在输入处作上述列变换，新输出为
$$
              T(a_e z_p)\big(c_p-T(X_e)c_q\big).
$$
按边消去这个三角因子即得 (2)。

<a id="s3"></a>

## 3　对所有短关系都消失的平移

令 $V=\operatorname{col} A$。若 $x\in V_L$，即每根长度至多 $e^L$ 的整数左核向量均消去 $x$，用 [2306](2306_maximum_rank_of_polynomial_matrices_under_translation.md#s1) 取 $S=V+\mathbb R x$。置 $s=\max_{t\in\mathbb R}\operatorname{rank}\mathcal D(tx)$，若 $s>0$，则
$$
       0\le s-\sum_{j=0}^d\operatorname{rank} D_j
              \le \frac{s(K+d M_0+\ln s)}{B_0}.                   \tag{3}
$$
这里所有边取共同 $d$，$B_0=L-\ln(128n)$，$M_0=M+\ln(4n^2)$，$n$ 为边数，$e^M$ 控制 $A$ 的列长。可取
$$
                 K=\ln 2+d\ln\big(2\max(1,\|a_e\|_\infty,
                                             \|b_e\|_\infty:e)\big).
$$
这是 (1) 的系数界。左边不等式直接取 $t=0$。若有多个允许平移方向，也可以在其全体线性组合上取最大秩。第 2 节把 $V$ 本身的变量全部消去了。

当 $L=m^{\rho+o(1)}$，$M,K,d,\ln n,\ln s=m^{o(1)}$ 且端点位数亦为亚幂时，(3) 的相对误差为 $m^{-\rho+o(1)}$。式 (2) 本身不需要任何抽样，应用 [2301](2301_rational_rank_with_all_surviving_target_directions.md#s1) 时才用短关系的实际来源。
