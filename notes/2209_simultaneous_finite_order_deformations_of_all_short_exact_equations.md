# 2209　任意固定阶的变形，整路方程可同时保持

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2205](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md) · [2207](2207_few_independent_jacobian_rows_even_for_equations_using_the_whole_walk.md) · [有限核验](../experiments/handbook_20261223/local_pivots_incidence_normals_and_mixed_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　即使原方程的一阶导数全是零

用 [2207](2207_few_independent_jacobian_rows_even_for_equations_using_the_whole_walk.md) 的整路变量列 $T$，记 $k$ 为其长度。固定原次数 $D$、位数指数 $\rho<1$、任意 $0<\epsilon<1$ 和正整数 $s$。存在 $\sigma>0$，对 $n\le m^\sigma$ 的开路及 $n_0(\epsilon)\le n\le m^\sigma$ 的偶长闭路，给 [2205](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md#s1) 的表。以至少 $1-m^{-\sigma}$ 的概率有下述结论。

可以保留至少 $(1-\epsilon)k$ 个坐标，组成下标集 $I$。用形式变量 $w_i$，$i\in I$。存在一次选定的实系数多项式列 $T(w)$，总次数至多 $s$，满足
$$
 T(0)=T,\qquad T_i(w)=T_i+w_i\quad(i\in I),\qquad
            F(T(w))\equiv0\pmod{(w)^{s+1}}                        \tag{1}
$$
对**全部**预算内在 $T$ 处精确为零的有理函数 $F$ 同时成立。分母在 $T$ 处非零。末式意为从常数到 $s$ 次的各项全为零。各式可用整条路的所有变量。

(1) 给混合项，不只给每个坐标各自的一条曲线。结论没有把小残差换成零，也没有声称可取收敛的无穷级数。

<a id="s2"></a>

## 2　局部的秩只能跳四次

先取 $L$ 足够大，照 [2207 第二节](2207_few_independent_jacobian_rows_even_for_equations_using_the_whole_walk.md#s2) 分成 $q$ 段，缺口中总计至多 $2j$ 个变量，$2j\le\epsilon k/2$。闭路长度下限可取 $L+12$。开路用从根出发的两侧分法，此时实际缺口数至多 $\lfloor n/(L+3)\rfloor$，可按实际数计。各段所含整路变量不超过 $2L+6$ 个。整张公共表先合并。

取固定整数 $M$ 待选。取严格递增的固定次数上界 $D_0,\ldots,D_M$ 及对数系数和上界 $m^{\rho_0},\ldots,m^{\rho_M}$，其中 $D_0\ge D,\ \rho_0\ge\rho,\ \rho_M<1$。记 $\mathcal F_a$ 为第 $a$ 份预算内在 $T$ 处为零的整式，允许使用整个合并表。各预算都有限。由 [2207](2207_few_independent_jacobian_rows_even_for_equations_using_the_whole_walk.md) 证明的局部版本，可一次保证以下结论。

对每段 $B$，记 $C_B$ 为段内实际使用的坐标，$Z_B$ 为紧邻缺口用到的坐标，$|Z_B|\le4$。把 $\mathcal F_a$ 对 $(C_B,Z_B)$ 的偏导在 $T$ 处排成矩阵。段内列都在缺口列的张成内，故矩阵秩 $r_B(a)\le4$。只需对最大预算应用一次，子族自动满足。表长变为 $m^{2\sigma}$ 时预先减小 $\sigma$ 即可。

对任一段，$r_B(a+1)>r_B(a)$ 至多出现四次。把第 $a$ 步发生跳跃的段按 $|C_B|$ 计数，所有步的和至多 $4k$。取 $M\ge 8/\epsilon$，就有同一个 $a$，跳跃段的坐标总数至多 $\epsilon k/2$。去掉这些段及全部缺口，余下正是要保留的 $I$。

<a id="s3"></a>

## 3　每次求导只动五个坐标

在未跳跃段上，取 $\mathcal F_a$ 中线性无关的 $r_B(a)$ 行，再从 $Z_B$ 选同样多的列使对应子式非零。对每个 $i\in C_B$，按这几行的**符号偏导**解线性方程，得到有理系数的微分算子
$$
                 X_i=\partial_i+\sum_{z\in Z_B} c_{iz}\partial_z .
$$
只在所选列求系数，其他系数为零。各系数分母在 $T$ 处非零，所选行被 $X_i$ 恒等消去。秩没有跳跃，故
$$
                       (X_iG)(T)=0\quad(G\in\mathcal F_{a+1}).       \tag{2}
$$
当秩为零直接取 $X_i=\partial_i$。若有理函数 $G$ 在 $T$ 处为零、分母非零、分子在第 $a+1$ 份预算内，商法则仍给 (2)。

现在补足第 2 节的预算选择。固定 $s$ 后，从一个原式出发连续施加至多 $s$ 个这样的算子，每步至多求五个偏导，系数用阶至多四的子式之比。按分式直接运算，原分子分母次数至多 $C_s(1+D_a)$，对数系数和至多 $C_s(1+m^{\rho_a}+\ln(2D_a))$。这里按系数绝对值之和估计乘法，每次只对单个变量求导，代价与整路长度无关。可逐次预取 $D_{a+1}$ 超过次数上界，任取严格递增的位数指数。由 (2) 归纳，每个长度至多 $s$ 的算子串作用到原来的零式后，在 $T$ 处仍取零值。

<a id="s4"></a>

## 4　把所有混合项放到同一张表中

令 $X=\sum_{i\in I}w_i X_i$，对 $w$ 不求导。对有理函数 $G$ 定义
$$
               \Phi(G)=\sum_{\ell=0}^s (X^\ell G)(T)/\ell!
                                      \pmod{(w)^{s+1}}.
$$
由乘积法则迭代得到二项式系数，故 $\Phi$ 保乘法和加法，保持实常数，也保持在 $T$ 处分母非零的除法。把形式坐标变量通过 $\Phi$ 的所得列定义为 $T(w)$。在 $I$ 上有 $X T_i=w_i,\ X^2T_i=0$。由第 3 节逐串的结论，$\Phi(F)=0$。这就证明 (1)，无须假设不同的 $X_i$ 交换。
