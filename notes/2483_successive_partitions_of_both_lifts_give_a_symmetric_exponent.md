# 2483　先分提升点再分提升行，得到对称的关联指数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md) · [1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md) · [2446](2446_one_long_variable_in_elimination_and_sign_crossings.md) · [2482](2482_logarithmic_derivatives_for_all_suffixes_at_a_partition_boundary.md) · [有限核验](../experiments/handbook_20261223/brackets_partitions_and_merging_of_flag_potentials.py)

<a id="main"></a>

<a id="s1"></a>

## 1　分离表上的界

设 [2482](2482_logarithmic_derivatives_for_all_suffixes_at_a_partition_boundary.md#s1) 的图有点、行、旗数分别为
$$
        N=m^{A+o(1)},\quad L=m^{B+o(1)},\quad E=m^{C+o(1)},
                 \qquad C>\max(A,B).
$$
三个指数固定，$D=r+2$。则
$$
                    (2D-1)C\le D(A+B).                            \tag{1}
$$
这是在极高精度、次数 $m^{o(1)}$ 及两侧参数分离下的结论。

平面投影先给出遗传界。每行各割线斜率都在 $s_i$ 左右 $2e^W e^{-Wm^\rho}$ 内。共点行的这些闭区间不交，故 [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) 适用。任意子图用其点、行数 $n,l$ 计，有
$$
                      O((nl)^{2/3}+n+l)                            \tag{2}
$$
面旗。

<a id="s2"></a>

## 2　每层只用低次分割

选 $0<h<C-B,\ 0<g<C-A$。固定足够小的 $0<c<\rho/8$，使
$$
               B+h+(D+1)c<C,\qquad A+g+(D+1)c<C.
$$
先对点分割，总参数为 $h$。把 $h$ 写成固定个不超过 $c$ 的正数之和。每步参数为 $t$ 时，对当前子图的点按 [2446](2446_one_long_variable_in_elimination_and_sign_crossings.md#s3) 作严格符号平分，各坐标取同一个次数尺度 $\lceil m^t\rceil$。乘积 $F$ 归一到最大系数模一，次数至多 $m^{t+o(1)}$。每类至多容纳原点数的 $m^{-Dt}$ 倍。去掉 [2482](2482_logarithmic_derivatives_for_all_suffixes_at_a_partition_boundary.md#s1) 式 (1) 的小值点及其旗。

在每面余旗上，曲线上的对应位置与实际点的严格符号相同。否则两点的连线段中有 $F$ 的零点，由归一化后的梯度界 $\exp(Wm^{c+o(1)})$ 和旗误差，实际点本应被去掉。每行曲线上的乘积次数至多 $m^{t+o(1)}$，故每行仅在至多 $m^{t+o(1)}$ 个子类有余旗。若限制恒零就没有余旗。

每层点数之和至多 $N$，行副本数之和至多 $Lm^{h+o(1)}$。用 [2482](2482_logarithmic_derivatives_for_all_suffixes_at_a_partition_boundary.md#s1) 式 (2) 求和，所有层删去的总旗数为 $o(E)$。所得子图以 $j$ 标号，规模 $n_j,l_j$ 满足
$$
     \sum_j n_j\le N,\qquad \max_j n_j\le Nm^{-Dh},\qquad
                         \sum_j l_j\le Lm^{h+o(1)}.                \tag{3}
$$

在每个 $j$ 内对行作相同操作，总参数为 $g$，使用对偶曲线。此时每层行数之和至多 $Lm^{h+o(1)}$，点副本数之和至多 $Nm^{g+o(1)}$，删除量仍为 $o(E)$。最终在每个 $j$ 内有
$$
     \sum_k l_{jk}\le l_j,\qquad \max_k l_{jk}\le l_jm^{-Dg},
              \qquad\sum_k n_{jk}\le n_jm^{g+o(1)}.              \tag{4}
$$
只复制有旗可接的顶点，每面余旗始终只落在一份子图中。

<a id="s3"></a>

## 3　按分割的逆序求和

对 (2) 中的乘积项，由 (4)
$$
 \begin{aligned}
   \sum_k(n_{jk}l_{jk})^{2/3}
     &\le (\sum_k n_{jk})^{2/3}(\sum_k l_{jk}^2)^{1/3}\\
     &\le m^{-(D-2)g/3+o(1)} (n_jl_j)^{2/3}.
 \end{aligned}
$$
再由 (3) 对 $j$ 求和，这次对 $n_j$ 取平方和。所得至多
$$
                  m^{-(D-2)(h+g)/3+o(1)}(NL)^{2/3}.
$$
两线性项之和为 $o(E)$。故 $3C\le2(A+B)-(D-2)(h+g)$。让 $h,g$ 分别趋于 $C-B,C-A$ 即得 (1)。$\square$
