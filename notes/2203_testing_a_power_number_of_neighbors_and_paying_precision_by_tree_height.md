# 2203　一次可以检验正幂个邻居，树很高时按层记精度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2138](2138_logarithmic_parameter_groups_and_growing_random_trees.md) · [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) · [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md) · [有限核验](../experiments/handbook_20261223/forest_marginals_normals_and_taylor_coefficients_by_height.py)

<a id="main"></a>

<a id="s1"></a>

## 1　随机森林

用 [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1) 的固定早图和 $h$。固定整数 $D\ge1$、$0\le\rho,\theta<1$、$0<\kappa<1/3$，写
$$
                              r=h\exp(m^\theta).
$$
给有限有根森林，各根落在哪一侧预先选定。每个根独立按度数占本侧总度的比例抽取。每条边从已选父亲向其均匀随机邻居走，各次使用独立随机数。允许重复。记边数为 $k\ge1$，最大根到叶距离为 $l$。所有非根顶点的第一坐标列成 $T$，即点取 $x$，行取 $s$。

**定理。** 存在 $\sigma>0$，令 $k\le m^\sigma$。对每种根标号组合给至多 $m^{1/3-\kappa}$ 组，每组至多 $m^\sigma$ 个任意实数。可另用非孤立根的真实坐标。以至少 $1-m^{-\sigma}$ 的概率，以下结论对所选记录同时成立。任选一组并全部使用，任选整式，原总次数至多 $D$，对数系数和至多 $m^\rho$。代入参数后若多项式 $P$ 关于自由变量不恒为零，则
$$
       |P(T)|> r^{Dl}\|P\|_\infty,\qquad
       \operatorname{dist}_\infty(T,Z_{\mathbb R}(P))
                                      > r^{1+D(l-1)} .             \tag{1}
$$
第一式用代参后的最大系数模。孤立根可用来选表，不额外提供实数。结论对每份给定的表成立，组号和多项式可在抽完后选。

特别是同一中心均匀独立抽取 $m^\sigma$ 个邻居时，距离仍是 $r$。不同中心的星也一样。固定大小森林取 [2201](2201_avoiding_short_hypersurfaces_on_all_free_coordinates_of_a_forest.md) 可使距离与高度无关。这里的优势是允许正幂个变量。与 [2138](2138_logarithmic_parameter_groups_and_growing_random_trees.md#s2) 比较，所需精度依赖后段高度。

<a id="s2"></a>

## 2　一次排除所有末端预测

取 $\theta<\theta'<1$，写 $R_0=h\exp(m^{\theta'})$。由 [2194 第三节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s3) 有如下统一形式。对固定的次数和局部量词上界，对数系数和至多 $m^{\rho'}$，$\rho<\rho'<1$，存在 $\gamma>0$，使每中心至多 $m^{1/3-\kappa}$ 组、每组至多 $m^\gamma$ 个实数时，用任意一组读邻居第一坐标到误差 $C_D R_0$ 的旗，在全图中的比例至多 $m^{-\gamma}$。这里 $C_D$ 可取任意预定的只依赖次数的常数。否则取 $\gamma\downarrow0$ 的反例子列，并略增 $\theta'$ 应用该篇。

固定一个非根位置 $v$。给出除 $v$ 和它的全部后代以外的真实标号。条件于这份记录，$v$ 仍从其父亲的邻居中均匀选取。父亲的边际分布是本侧按度抽样，逐边相乘求和即知。即使读法能用这份记录内的所有非孤立根坐标、其他已知第一坐标和一个组，成功概率也至多 $m^{-\gamma}$。事实上逐个实际父亲挑选一种使成功邻居最多的外部记录，每组只增加 $3k$ 个数，取 $\sigma<\gamma/4$ 即够。此时无条件成功率上界就是上述旗比例。

现在只考虑不使用 $v$ 的严格后代变量的短整式 $F$。除了概率至多 $m^{-\gamma}$，同时有
$$
                       R_0|\partial_v F(T)|\le |F(T)| .             \tag{2}
$$
否则代入已知变量后一元式 $f$ 满足 $|f(t)|<R_0|f'(t)|$。若 $f(t)\ne0$，由 $f'/f$ 的一次因子展开有一颗复根离 $t$ 至多 $D R_0$。若 $f(t)=0$ 即用该根。实部可由短单值式给出，用实虚部方程消去虚部，所得实部集合有限，再用边界多项式和导数符号指定。见 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md#s2)、[2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s1)。次数与量词预算只依赖 $D$，原变量个数不进入指数。可使 (2) 同时适用于原式的各阶偏导和按部分变量展开后的各系数及其偏导，因为这些整式的位数只增加 $O_D(1)$，可在 $\rho,\rho'$ 之间预留余量。逐次取系数与求偏导混用时，每个原单项式上的求导总阶数仍不超过 $D$，故同一余量足够。

对 $k$ 个位置取并，失败概率至多 $k m^{-\gamma}\le m^{-\sigma}$。以下在同一成功事件上计算。若事后删叶，(2) 对已成叶子的各位置仍适用。

<a id="s3"></a>

## 3　第一层只付一次精度

对任一剩余森林，把所有非根叶坐标写成 $z$，其它非根坐标写成 $U$。展开
$$
                            F(U,z)=\sum_\alpha F_\alpha(U)z^\alpha .
$$
在真值处，由 (2) 反复用于各偏导，$|\partial_z^\beta F|\le R_0^{-|\beta|}|F|$。从真值的 Taylor 展开改回原点，因坐标模至多二、总次数固定，取 $A=(C_D(1+k))^{2D}$ 足够大，有
$$
                \sum_\alpha 2^{|\alpha|}|F_\alpha(U)|
                               \le A R_0^{-D}|F(U,z)|.              \tag{3}
$$
每次同时去掉全部非根叶，$l$ 次后得到原来的系数，故 $\|P\|_\infty\le (A R_0^{-D})^l |P(T)|$，这就给出 (1) 第一式，因 $R_0/r$ 超过任意固定幂。

还可把任意单个一阶偏导估成
$$
              |\partial_j F|\le A^{l-1} R_0^{-1-D(l-1)} |F| .       \tag{4}
$$
叶位置直接用 (2)。若是 $U$ 中的位置，对每个 $F_\alpha$ 用高度 $l-1$ 的归纳界，相加用 (3) 即得。此处高度可取上界。式 (4) 也适用于各阶偏导。记其右侧的倍率为 $K$。若每个坐标移动至多 $r^{1+D(l-1)}$，按 Taylor 展开，值的改变量至多
$$
                 |P(T)|\big(\exp(k K r^{1+D(l-1)})-1\big).
$$
括号小于一，对所有允许的 $l,k$ 一致，因为
$$
      k K r^{1+D(l-1)}=k(r/R_0)\big(A(r/R_0)^D\big)^{l-1}=o(1).
$$
这就给出距离界。证明不需要均匀抽样在很高的树上与均匀计数相近。
