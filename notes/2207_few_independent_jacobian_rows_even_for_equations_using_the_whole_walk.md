# 2207　方程可以用整条路，独立的一阶约束只占任意小的比例

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2205](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md) · [2206](2206_one_pivot_per_hidden_variable_for_many_small_residuals.md) · [有限核验](../experiments/handbook_20261223/local_pivots_incidence_normals_and_mixed_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　不删变量

沿用 [2205](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md#s1) 的假设、公开表、概率和 $r=h\exp(m^\theta)$。固定 $L\ge 3$ 和 $\theta<\zeta<1$，仍允许 $n\le m^\sigma$，$\sigma>0$ 可再减小。对开路取以下任一种完整变量列 $T$。

* 全部位置的第一坐标及某一位置的第二坐标。
* 全部点的两坐标以及端上属于行的第一坐标，或对偶选择。

闭路取全部第一坐标，或依次经过的点的两坐标，或全部行的两坐标。位置重复时变量仍按位置算。记
$$
             j=\begin{cases}
                   \lceil(n+3)/(L+3)\rceil-1 &\text{开路},\\
                   \lceil n/(L+3)\rceil &\text{闭路}.
                \end{cases}
$$

**定理。** 以至少 $1-m^{-\sigma}$ 的概率，有以下同时结论。任给有限多条有理函数 $F_i$，分子、分母各服从 [2205](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md#s1) 的原次数及位数上界，代参后分母在真实 $T$ 非零。每条可另选参数组，全部函数可在观察记录后选择。设 $J$ 是对完整变量列求的雅可比矩阵。

1. 若各 $F_i(T)=0$，则 $\operatorname{rank} J\le 2j$。
2. 若各 $|F_i(T)|\le r$，则存在秩至多 $2j$ 的矩阵 $J_0$ 使
$$
                      \|J-J_0\|_{\max}\le\exp(-m^\zeta).             \tag{1}
$$

每个 $F_i$ 可以同时涉及全部位置。行数没有上限，(1) 是逐项绝对误差。第一项没有数值条件数限制。令 $L$ 足够大、$n$ 趋于无穷，就能把比例压到任意预先指定的正常数以内。这里允许的长度幂次可随这个正常数减小。

<a id="s2"></a>

## 2　用两列负担一个缺口

把位置分成若干段，段间恰隔三步。闭路用 $j$ 段，共 $j$ 个缺口。各段边数之和为 $n-3j$，按定义可在这些段上分摊到每段至多 $L$。开路从指定第二坐标的位置向两端分开（若按点取，可指定起点）。长 $a$ 的一边先取 $a$ 除以 $L+3$ 的余数那么多条边，再重复 $\lfloor a/(L+3)\rfloor$ 次，每次走三步进入下一段并保留 $L$ 条边。把出发处的两小段合为一段，长至多 $2L+4$。两边缺口总数至多 $\lfloor n/(L+3)\rfloor\le j$。开路在 [2205](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md#s2) 只需将固定段长上限改成 $2L+4$，闭路仍用 $L$。

固定其中一段。它用到的 $T$ 分量取自 [2205](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md#s1) 允许的一列完整内段坐标 $V$。段外距至少三步的分量一律作为公共输入。相邻缺口的其余分量记为 $X$，每个缺口至多有两个。确实，按第一坐标取时直接计数。按点取时，缺口内一行一点，只用了点的两个坐标。端上用的行都在段内。

把全表合并使用，表长至多 $m^{2\sigma}$，固定外部的标号坐标总数为 $O(n+1)$。用 [2206](2206_one_pivot_per_hidden_variable_for_many_small_residuals.md) 取 $p=0$，$\lambda=\exp(-m^\zeta)$，各权一。该篇的第二项要求 $V$ 在某个非零短方程的
$$
                  O_{D,L}(r/\lambda)
$$
邻域内，精确情形直接在零集上。取 $\zeta<\theta_1<1$，这个距离低于 $h\exp(m^{\theta_1})$。公共表再加 $r,\lambda$ 和固定个常数即可。[2205 第二节](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md#s2) 允许固定整个外部，排除第二项时只需单段的估计。消元调用的变量数、原次数只依赖 $D,L$，对数系数和上界可换成 $m^{\rho'}$，$\rho<\rho'<1$。缩小 $\sigma$，以相同的高概率对所有段、所有上述选法同时成立。

所以对这段所用的全部列，$J$ 在这些列上的限制可由相邻缺口的列线性组合到误差 $\lambda$，精确情形没有误差。没用的内段坐标直接删列。保留全部缺口的至多 $2j$ 列，用上述组合替换段内列即得 $J_0$。每段组合可不同，全部都用真实缺口列，误差不累积。
