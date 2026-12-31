# 2339　参数线性规划里的大常数项只按一个右端列计费

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md) · [2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md) · [2338](2338_a_degree_sharp_gap_without_eliminating_the_error_variable.md) · [有限核验](../experiments/handbook_20261223/contact_elimination_limiting_bases_and_tuple_profiles.py)

<a id="main"></a>

<a id="s1"></a>

## 1　线性未知量和共同参数分开计数

给 $r$ 个实参数 $x$、$s$ 个线性未知量 $y$ 和 $t\in[0,1]$。$x$ 不受界。给任意有限批
$$
                    \sum_{j=1}^s a_{ij}(x,t)y_j\le b_i(x,t) ,
                                                                    \tag{1}
$$
等式也允许，另可给任意 $x,t$ 的严格或非严格符号条件。各式为整系数，关于 $x$ 总次数至多 $D\ge1$。各 $a_{ij}$ 的对数一范数至多 $H\ge1$，右端及另给的符号条件允许至多 $H+R$，$R\ge0$。要求 $y$ 可行集在每份可行的 $x,t$ 下有极点，例如已加有理盒。也可允许 $y$ 无界，先按各分量正负正交象限分支。非空的闭多面体在一个象限内总有极点，因为最小化各分量绝对值之和所得的非空面紧，面极点仍为原分支极点。

**参数线性规划界。** 设可行集上 $t$ 的下确界 $t_*>0$，则
$$
 \ln(1/t_*)\le \big(C(s+1)D\big)^r C
       \left[R+(s+1)(H+\ln(s+2))+r\ln(2(s+1)D)\right].            \tag{2}
$$
任意有限份这样的系统取并仍可。若右端均有同一额外正整分母 $Q$，可在 $R$ 中再加 $\ln Q$，不必在 $H$ 中加。

**证明。** 给极点选 $s$ 条独立约束。按 [2314](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md#s2) 列 Cramer 条件，保留主元行列式的严格符号。每条检验要么是系数行列式，要么是至多 $s+1$ 阶、只含一列右端的增广行列式。故新式关于 $x$ 次数至多 $(s+1)D$，对数一范数至多
$$
                  R+(s+1)H+\ln((s+1)!) .
$$
统一右端分母时在增广矩阵的末列乘一次即可。对每份用 [2338](2338_a_degree_sharp_gap_without_eliminating_the_error_variable.md#s1) 即得。若原系数为有理式，先在原条件中保留严格分母符号并逐行清分母，按清完的预算计。给未知量加宽度 $e^{-R}$ 附近的二进坐标盒时，如盒心和宽度统一有 $O(R)$ 位分母，则这笔费用只加 $O(R)$。

<a id="s2"></a>

## 2　共同参数中有一部分只用到固定次数

另有一种互补的估计。设公共参数为 $x\in\mathbb R^r$ 和任意固定个 $z$，还有误差 $t\in[0,1]$。每个子句可另用至多固定个局部量词，子句可任意多。公式中整式关于 $x$ 的总次数至多 $D$，关于其他全部变量的总次数至多固定的 $l$，对数一范数至多 $H$。也允许 [2318 第 3 节](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s3) 的有界嵌套深度。若 $t$ 的下确界为正，则
$$
                   \ln(1/t_*)\le (C_0D)^r C_0
                                         (H+1+r\ln(2D)).           \tag{3}
$$
这里 $C_0$ 可依赖 $l$、$z$ 的个数和局部深度界。它们不增加 $D$ 的幂次。

先按 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 投影局部量词和全部 $z$。每层取系数和 Sylvester 小式时，所消变量的次数只由上述固定量决定。故剩余式关于 $x$ 的总次数至多 $C_1D$，对数一范数至多 $C_1(H+1)$。每个投影表的连通符号分支上真值固定。代入 [2338](2338_a_degree_sharp_gap_without_eliminating_the_error_variable.md#s1) 的分支版本即得 (3)。只需用一份可行点所在的分支来排除正下确界，也可对实现最小下确界的分支使用。分支数有限见其柱状分解。

<a id="s3"></a>

## 3　平方门槛只在少数参数上付次数

在 [2318 第 1 节](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s1) 的一般临界早图上，用第 2 节的读数类型，各自单值。允许所有读数都用 $x,z$。若
$$
            \frac{\min(B,L)}
             {(C_2 D)^r C_2(H+\ln(2m)+r\ln(2D))}\longrightarrow\infty
                                                                    \tag{4}
$$
对任意固定 $C_2$ 都成立，则同时读出两个坐标到误差 $e^{-B}$ 的标号至多 $m^{2+o(1)}$ 个。确实，四轮传播只用固定个叶子。把读数作为局部变量，坐标有界、行内次序、同侧分离以及残差至多 $t$ 的子句都可用第 2 节，费用另加 $O(\ln(2m))$。由 (3) 可令 $t\downarrow0$，用 [2318 第 4 节](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s4) 的反证即可。此结论在 $r$ 固定而另给的 $z$ 很多时特别有用，这些 $z$ 的个数只需不随 $m$ 增长。
