# 2201　任意固定的森林都可检验，精度只用一次后段高度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) · [2138](2138_logarithmic_parameter_groups_and_growing_random_trees.md) · [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) · [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) · [2200](2200_using_more_sensitive_records_to_remove_a_leaf_from_less_sensitive_ones.md) · [有限核验](../experiments/handbook_20261223/forest_marginals_normals_and_taylor_coefficients_by_height.py)

<a id="main"></a>

<a id="s1"></a>

## 1　哪些坐标可以进入同一个方程

假设平面一般凸集弱网的上极限主幂为 $3/2$，取 [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1) 的固定早图及 $h,\tau$。固定有 $c\ge1$ 个分量、$e$ 条边的有根森林，每个分量指定根落在哪一侧。保边映射共有 $m^{3c+e+o(1)}$ 份，允许标号重复。

* 对每个非根顶点，把它的第一坐标放入向量 $V$。实际点和行的第一坐标分别是 $x$ 和 $s$。
* 每个根可自由选为公开或给定。公开根的两个坐标都放入 $V$，用 $(x,y)$ 或 $(s,-b)$。给定根的坐标不放入 $V$。
* 对每种给定根标号的组合，各给一张有至多 $m^{1/3-\kappa}$ 组的表，$0<\kappa<1/3$ 固定。没有给定根时只有一张表。各组可附上所有给定根的真值。另允许全图共用一组。每组满足 [2194 式 (1)](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1)，$0\le\rho<1$ 固定。

逐份映射任取表中的一组，加上共用组，允许用到这些组里的全部参数。用短整式代参，所得关于 $V$ 的多项式 $P$ 要求非零。固定 $0\le\theta<1$，记
$$
                           r=h\exp(m^\theta).
$$
**定理。** 满足 $\operatorname{dist}_\infty(V,Z_{\mathbb R}(P))\le r$ 的映射不能达到 $m^{3c+e-o(1)}$ 份。特别地，若原整式总次数 $D$ 固定，则存在固定 $\sigma>0$，使每组有至多 $m^\sigma$ 个实数、原整式对数系数和至多 $m^\rho$ 时，命中数至多 $m^{3c+e-\sigma}$。全部公式可各自选取，不限制候选总数。

在 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) 及 [2138](2138_logarithmic_parameter_groups_and_growing_random_trees.md) 中，根坐标可以给定，精度与每次调用的参数个数有关。这里容许固定次数时每式使用长度为 $m^{o(1)}$ 的整组，且公开根可进入方程。代价是精度要参照实际的 $h$，它可能比任何预先指定的误差都小。

<a id="s2"></a>

## 2　删去叶子，再处理孤立的根

若存在满幂反例，用 [2200](2200_using_more_sensitive_records_to_remove_a_leaf_from_less_sensitive_ones.md) 逐次删掉非根叶。对森林只须在该篇改动两处计数。固定叶的父亲后，前缀数上界是 $m^{3c+e-4+o(1)}$。固定实际叶标号后，完整记录数上界是 $m^{3c+e-3+o(1)}$。这是从一个指定顶点向外生长并任意选其余分量的根。第一个上界保证选前缀后仍有 $m^{4-o(1)}$ 面不同的末旗，第二个保证读数传递后取回低端仍有满幂。前缀含全部给定根，故逐父亲只用一张表。末尾新增的是固定个组的并，可附入共用组。

每删一片叶只须把 $\theta$ 换成稍大的固定数，有限次后仍小于一。只剩根时若 $V$ 为空，非零常数式无零点。否则取邻近零点及在该处有非零梯度的短方程，办法同 [2195](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md#s2)。单位法向至少在一个公开根的两个坐标上有模长 $\ge 1/\sqrt c$ 的投影。先固定是哪一个根，再固定其余全部根的实际标号，仍可留下这个公开根 $p$ 的 $m^{3-o(1)}$ 种选择。所有剩余记录现在用同一张表。

记上述两个法向分量为 $(A,B)$。对 $p$ 的邻居 $i$，除至多一个外，都有
$$
                         |A+t_i B|\ge (20\sqrt c\,m)^{-1}.
$$
因若两个不合格，用 $t_i$ 间距至少 $1/m$ 即得 $|B|\le 1/(10\sqrt c)$，进而 $|A|<1/(3\sqrt c)$。用已知邻居读 $p$，将这两个位置改写成
$$
                            (t,t_i t-u_i+\eta).
$$
在见证处 $|\eta|\le 10r$，此处 $r$ 按删叶后的指数取值。其余公开根的位置也只需在固定真值附近动 $r$。用 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) 保留 $t$，变化率界 $O_c(m)$，得到离 $t_p$ 至多 $m^{O(1)}r$ 的指定实根。这里 $i$ 是读取的中心，它自己的表由共同的那张表加上已固定的根和自身坐标即可。合计有 $m^{4-o(1)}$ 面可读旗，违反 [2194 第三节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s3)。

这就给出序列形式。固定次数结论若不成立，取 $\sigma\downarrow0$ 的反例子列，表长为 $m^{o(1)}$，序列形式适用。

<a id="s3"></a>

## 3　按各阶导数分别检验小值

还可用下式代替距离检验。取任意多重指标 $\alpha$，$1\le|\alpha|\le D$，只要求
$$
       \partial^\alpha P(V)\ne0,\qquad
       |P(V)|\le r^{|\alpha|}\,|\partial^\alpha P(V)| .            \tag{1}
$$
特别是简单的第一阶检验只付一次 $r$，与次数无关。

令 $k=|\alpha|$，记 $P(V+W)$ 的 $k$ 次齐次部分为 $H_k(W)$。它的一个系数模至少为 $|\partial^\alpha P(V)|/k!$。由 [2195 第四节](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md#s4) 的格点插值，在 $[0,1]^{\dim V}$ 内可选分母为 $k$ 的有理方向 $w$，使
$$
                     |H_k(w)|\ge (C k)^{-k}|\partial^\alpha P(V)|
$$
其中 $C$ 只依赖维数。将 $P(V+tw)$ 分解为一次复因子。若常数项非零，$t^k$ 项与常数项之比是各根倒数的 $k$ 阶初等对称式，差一个符号。故至少一颗复根模至多
$$
                \binom{D}{k}^{1/k} C k r\le 3C D r ,
$$
用了 $k!\ge(k/3)^k$。常数项为零时直接用原零点。

取上述复根的实部 $t_0$。在集合
$$
       \{U:\ P(U+tw)\text{ 关于 }t\text{ 非恒零，且 }
                       \exists b\in\mathbb R,\ P(U+\mathrm i b w)=0\}
$$
中有 $V+t_0w$。此集合在每条平行 $w$ 的直线上至多 $D$ 点，因为只允许取有限个复根的实部，故无内点。实虚部分开后消去 $b$，该处必有一条代参后非零的短整式为零，见 [2196 第二节](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md#s2)。所用位数只增加 $D^{O(1)}$，因 $w$ 的分母至多 $D$。$O(D)r$ 可吸收入稍大指数，(1) 即证。

也可检验 $|P(V)|\le (r/C')^D\|P\|_\infty$，按 [2195 第四节](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md#s4) 的固定维插值即可。若要允许整式系数中出现固定个由单值短式给出的数，按同样的无内点和边界论证将这些数消去。
