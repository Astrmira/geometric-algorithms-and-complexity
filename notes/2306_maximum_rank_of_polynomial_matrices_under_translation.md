# 2306　对任何短多项式矩阵比较最大秩，矩阵大小只按对数付费

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2305](2305_order_of_vanishing_under_short_integral_extension.md) · [2301](2301_rational_rank_with_all_surviving_target_directions.md) · [有限核验](../experiments/handbook_20261223/short_relations_nearby_columns_and_determinant_orders.py)

<a id="main"></a>

<a id="s1"></a>

## 1　可带额外的自由参数

用 [2305](2305_order_of_vanishing_under_short_integral_extension.md#s1) 的 $V\subseteq V_L\subseteq V_+$ 和 $B_0,M_0$。取任意矩形矩阵 $F(X,U)$。各项是整系数多项式，在 $X\in\mathbb R^n$ 上的次数至多 $D$，在全部变量上的系数一范数至多 $e^K$。$U$ 是任意一组额外不定元，取值不受限制。对实子空间 $S$ 写
$$
               r(S)=\max_{x\in S,\ u}\operatorname{rank}F(x,u).
$$
等价地，可把 $x$ 写成一组基的形式线性组合，再对所有自由变量取有理函数域上的秩。

取 $V\subseteq S\subseteq V_+$，$s=r(S)>0$，则
$$
        \boxed{\quad
                s-r(V)\le\frac{s(K+D M_0)+\ln(s!)}{B_0}.
              \quad}                                               \tag{1}
$$
矩阵的两边都能很大，且没有因非零项总数多再付一份幂次。用 $K+D M_0+\ln s<B_0$ 时，右边也可改写成对 $r(V)$ 的相对估计。

**证明。** 取一份 $s$ 阶小式 $f(X,U)$ 在 $S$ 上不恒为零。其 $X$ 次数至多 $sD$，系数一范数至多 $s! e^{sK}$。在 $x\in V$ 处，把所取矩阵的各列分解成 $F(x,U)$ 的相应列与差列。按行列式多线性展开，取超过 $r(V)$ 根原列的项全为零，因而每个保留项至少取 $s-r(V)$ 根差列。每根差列在增量变量上至少一次。故在 $V$ 上的消失阶数至少 $s-r(V)$，对所有 $U$ 一致。

从 $f(X,U)$ 选一份在 $S$ 上不恒为零的 $U$ 单项式系数，不增加次数和一范数。用 [2305 式 (1)](2305_order_of_vanishing_under_short_integral_extension.md#s1) 的逆否命题就得 (1)。原秩为零时也适用。

<a id="s2"></a>

## 2　先限制到有理子空间

允许矩阵左乘或右乘固定有理基阵。准确地，取有理子空间 $E,F_0$，分别在行标号、列标号所在的坐标空间中。用
$$
               R(X,U)=B_E^\top F(X,U) B_{F_0}
$$
代替上述 $F$，其中 $B_E,B_{F_0}$ 为格基。若只需比较的是限制到这些方向的秩，式 (1) 中的 $\ln(s!)$ 可改为
$$
              \ln(s!)+H(E)+H(F_0)
                             +\tfrac12 \ln\binom{n_1}s
                             +\tfrac12 \ln\binom{n_2}s              \tag{2}
$$
这里 $n_1,n_2$ 分别为原矩阵的行数和列数。下面用坐标截面选取这份小式。

在使限制矩阵达到秩 $s$ 的取值处，先将 $E$ 与若干个坐标超平面取交，直到降为 $s$ 维且保留秩。具体在行侧零空间上选可逆的坐标组，将这些坐标设为零即可。对 $F_0$ 同样处理。这两个 $s$ 维子空间的高度都不增，见 [2300](2300_short_relations_and_the_height_of_the_restricted_kernel.md#s1)。对它们的整格基取整个限制行列式，按 Cauchy–Binet 展开。每边所有极大小式的二范数正是该子空间的余体积，一范数至多再乘相应组合数的平方根。因此系数预算至多增加 (2) 中列出的三类开销。第 1 节消失阶数的论证完全相同。只须对两个子空间的高度各付一次，无需控制所给基的最大项。

<a id="s3"></a>

## 3　作用于随机目标

在 [2305 第 3 节](2305_order_of_vanishing_under_short_integral_extension.md#s3) 取 $S=\operatorname{col}[A,P_B]$。于是 $r(V)$ 与 $s$ 分别是
$$
           F(AZ,U),\qquad F(AZ+P_B W,U)
$$
的形式秩。若 $K+D+\ln s\le m^{\alpha+o(1)}$，$0\le\alpha<\rho$，则
$$
                     s\le(1+m^{\alpha-\rho+o(1)})r(V).
$$
特别地，$s\le m^{\rho-\alpha-\delta}$，$\delta>0$ 固定时，两边精确相等。这包含式 (1) 中按实际秩取小式的用处，矩阵本身有多少行和列不影响这条小秩结论。

这个比较允许同一个变量反复出现在不同位置，亦允许多条读法先做乘积再线性合并。它是两个空间上的最大秩比较，没有对某一个给定数值代入的秩作逐点下界。
