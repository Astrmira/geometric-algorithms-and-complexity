# 1880　用多份画法的行内坐标预测另一份，次数的乘积要达到行长的主幂

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [格盒](1879_counting_anisotropic_grid_boxes_meeting_polynomial_small_value_bands.md#main) · [联合熵](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) · [有误差的比较](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) · [早段](1881_comparing_real_drawings_using_only_relative_orders_on_individual_lines.md#main) · [有限核验](../experiments/handbook_20261223/grid_products_orders_and_local_generation.py) · [English proof](#english)

<a id="main"></a>

## 1　允许每行另选预测方程

取满足 [1862 第 1 节](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 图条件的 $G$。第零份是实画法，在每面指定旗 $(p,i)$ 上读 $x=x_p$，将点放到该行同横坐标的准确位置。画法可有 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的关联误差。设 $|x|\le B$，$B\ge2$，每行任一长度 $\omega$ 的区间内至多 $g=m^{o(1)}$ 项，$1/B\le\omega\le1$。

给另外固定 $k\ge1$ 份实或复画法，第 $j$ 份权 $e_j$ 分别为 $1,2$。沿用 [1867](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) 的参数及分离条件，补上每一复份的共轭后两两不相容。预测参数 $v_j$ 是该份同行同横坐标的准确位置在行内的一个射影参数。实份取实参数，复份取实、虚两项。可按行任意换分式线性坐标，在所计处取有限值。第零份的 $B$ 可取该份原参数上界。另一个适用输入是 [1867 第 4 节](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#fields) 的实际早段加任意固定多处嵌入，各用各的参数。

给 $0<\epsilon<1$。在**每一条行**独立给一个多项式
$$
            F_i(X,v)=\sum_{l=0}^{d_0}a_{il}(v)X^l,\qquad
           v=(v_1,\ldots,v_k).
$$
允许复系数。在第 $j$ 个参数组中总次数至多 $d_j$。取各 $d_j\ge1$，次数上界也可逐行另取，要求
$$
                \boxed{\quad d_0\prod_{j=1}^k d_j^{e_j}
                                            \le m^{1-\epsilon}.\quad} \tag{1}
$$

**定理。** 存在 $c>0$，一致地只有至多 $m^{4-c}$ 面旗满足
$$
          \|a_i(v)\|_2>0,\qquad
                   |F_i(x,v)|\le B^{-10 d_0}\|a_i(v)\|_2 .           \tag{2}
$$
按行独立取方程，计的是原图里的指定旗。可把点和线对换，预测同点线束里的实斜率。原画法的假设须在所用对偶坐标中成立。

例如另外只有一份实画法，取 $F_i(X,v)=XQ_i(v)-P_i(v)$。每行用至多 $m^{1-\epsilon}$ 次的任意有理函数预测，凡分母非零且绝对误差至多 $B^{-10}$ 都计入 (2)。任意固定多份实画法的多元有理函数只需各变量次数上界的乘积满足 (1)。没有对预测模型的系数高度或条件数作假设。

<a id="support"></a>

## 2　在被命中的旗上重选平衡标架

说明 [1867](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) 的使用方式。若有 $m^{4-o(1)}$ 面旗满足 (2)，先按所有 $d_j$ 的二进档分组，选一组仍有这么多旗。各次数按上端取整，乘积至多 $2^{1+\sum e_j}m^{1-\epsilon}$。放大 $d_0$ 时，(2) 的误差仍用本行原来的次数上界，分格才用组内最大值。

在这些旗上用 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 得保留集 $E_*$ 和权 $\pi$。旗数仍为 $m^{4+o(1)}$。在各份按这同一个 $\pi$ 取点平衡。对 $E_*$ 上均匀旗，[1867 式 (1)](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) 的给定行熵成立。这里所选集合可依赖于方程，所以特说明这一步。初始大小、最大度、遗传界在所取子集上仍满足 [1855 式 (1)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main)。[1862 第 2 节](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#record) 的观测证明只用 $\pi$ 的逐项界、尖锐配对和矩形界，且只在 [1858 第 2 节](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#path) 的末次传播用 $11/20$。从初始的 $m^{3-o(1)}$ 个标号开始，直接在原图 $G$ 传播。若是实际份与低次数精确份，照 [1863 第 2 节](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#actual) 只用实际份作基准。因而无需先保证一个与检验无关的固定保留集会遇到大量命中。

对每行每份，在平衡后直线取正交坐标，用绝对值较大的分量作分母，得到实区间或复单位盘。沿行把初始位置改成同横坐标的准确点，再作平衡，与平衡后正交投影到该行的读数相差至多 $B_j^{O(1)}\tau_j$ 的射影距离。这里 $(B_j,\tau_j)$ 为该份的原参数。由 [1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#balance) 的同类带外估计，点平衡的正逆范数都是 $B_j^{O(1)}$，且在原坐标内点与准确位置只差 $\tau_j$。故误差小于任意固定负幂的 $m$，精确份误差为零。行参数与上述准确点的正交坐标只差各行的分式线性变换。

<a id="grid"></a>

## 3　把一份精度分配给所有轴

置 $e_0=1,\ b=\sum_{j=0}^k e_j$，用所取组的次数上界定义
$$
          R_j=d_j m^{\epsilon/(3b)},\qquad
                         V=\prod_{j=0}^k R_j^{e_j}\le m^{1-\epsilon/2}
$$
于充分大时成立。过子列使 $\log_m R_j\to\alpha_j$，令 $A=\sum e_j\alpha_j<1$。在每一坐标片分边长 $1/R_j$ 的网格，允许各行单独微移。由上节每个格确定到有界多个同尺度角盒。换成 $m^{-\alpha_j}$ 的格至多多出 $m^{o(1)}$ 倍。由给定行熵，格号在给定行后至少有
$$
                             \log V-o(\log m)                       \tag{3}
$$
的信息。

但每一行按 [1879 第 2 节](1879_counting_anisotropic_grid_boxes_meeting_polynomial_small_value_bands.md#slice)，第一轴还原到原 $x$ 长度不足 $\omega$ 的段一共只能命中 $O(g R_0)$ 个标号。因 $k\ge1$，这至多为 $V m^{-\epsilon/(3b)+o(1)}$。其余被命中的盒都可用 [1879 式 (1)](1879_counting_anisotropic_grid_boxes_meeting_polynomial_small_value_bands.md#main)，参数组的每一实轴都对应次数 $O_b(d_j)$。命中盒数至多
$$
                    O_b\big(V m^{-\epsilon/(3b)}\big).
$$
片数有界，故每行候选格总数与 (3) 矛盾。若不存在一致的幂次节省，逐个把失败的指数取到零便得到刚被排除的子列。$\square$

在一份近似实画法和一份分离的近似实画法之间，各取相同次数便是 $m^{1/2-\epsilon}$ 量级的双变量检验。[1875](1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#main) 在精确时另给出密度的显式依赖，允许两份复画法，且两侧可很不平衡。

---

<a id="english"></a>

# Predicting one drawing along lines from several others requires a product of degrees on the scale of the line length

## 1. Different equations on different lines

Use the graph $G$ of [Note 1862, Section 1](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english). Drawing zero is real. For each prescribed flag $(p,i)$ read $x=x_p$ at the exact point of that abscissa on the line. Incidence errors as in [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english) are allowed. Suppose $|x|\le B$, $B\ge2$, and on any line at most $g=m^{o(1)}$ items belong to any interval of length $\omega$, with $1/B\le\omega\le1$.

Take a fixed $k\ge1$ additional drawings, real or complex with weights $e_j=1,2$ respectively. Use the parameters and separation hypotheses of [Note 1867](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#english), requiring pairwise incompatibility after adjoining the conjugate of each complex drawing. Parameter $v_j$ is a projective coordinate of the exact point of the indicated abscissa on the corresponding line in drawing $j$. Use a real parameter for a real drawing and real and imaginary parts for a complex one. Allow arbitrary line-specific fractional linear changes, with finite values where counted. For $B$ one can take the original bound for drawing zero. Another allowed input consists of the actual early stage and any fixed number of places as in Note 1867, Section 4, with their separate parameters.

Fix $0<\epsilon<1$. On **each line** independently choose a polynomial
$$
           F_i(X,v)=\sum_{l=0}^{d_0}a_{il}(v) X^l,\qquad
                      v=(v_1,\ldots,v_k).
$$
Complex coefficients are allowed. Bound the total degree in parameter group $j$ by $d_j$. All $d_j\ge1$ and even the degree bounds may depend on the line. Require
$$
                  \boxed{\quad d_0\prod_{j=1}^k d_j^{e_j}
                                             \le m^{1-\epsilon}.\quad} \tag{1}
$$

**Theorem.** Uniformly, for some $c>0$, at most $m^{4-c}$ flags satisfy
$$
           \|a_i(v)\|_2>0,\qquad
                    |F_i(x,v)|\le B^{-10d_0}\|a_i(v)\|_2.           \tag{2}
$$
This counts prescribed flags of the original graph. Interchanging points and lines gives predictions of real slopes in each pencil under the corresponding hypotheses in dual coordinates.

For example with one other real drawing take $F_i(X,v)=XQ_i(v)-P_i(v)$. Every prediction by a line-specific rational function of degree at most $m^{1-\epsilon}$ with nonzero denominator and absolute error at most $B^{-10}$ counts in (2). For a fixed number of real drawings use the product of the individual bounds in (1). Predictor coefficients need no height or conditioning assumption.

## 2. Rebalancing on the hits

Suppose $m^{4-o(1)}$ flags meet (2). Bin all $d_j$ dyadically and select a class retaining this many flags. Rounding up within a class bounds the product by $2^{1+\sum e_j}m^{1-\epsilon}$. Keep the original line-specific $d_0$ in the tolerance of (2), using the class upper bounds only for the grids.

Apply [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english) on these flags to select $E_*$ and $\pi$, still with $m^{4+o(1)}$ flags. Balance the points of each drawing using this same $\pi$. For uniform flags on $E_*$ the entropy conditional on the line in Note 1867, (1), holds. We detail this since selection may depend on the equations. The initial sizes, maximum degree and hereditary estimate on this subset still satisfy [Note 1855, (1)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#english). The observation proof in Note 1862, Section 2, only uses the individual bounds, sharp pairing and rectangle estimate of $\pi$. The $11/20$ condition enters only at the final propagation of Note 1858, Section 2. From the initial $m^{3-o(1)}$ labels propagate on $G$ itself. For the actual drawing paired with a low-degree exact drawing use just the actual one as reference as in [Note 1863, Section 2](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#english). Thus no advance intersection bound with a test-independent retained set is needed.

For each line in each balanced drawing take orthonormal coordinates, dividing by the component of larger modulus to get a bounded real interval or complex disk. Replacing the original point by the exact point of the same abscissa before balancing differs in projective distance from orthogonal projection onto the line after balancing by at most $B_j^{O(1)}\tau_j$. Here $(B_j,\tau_j)$ are that drawing's parameters. Indeed the strip estimate used in [Note 1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#english) bounds the norms of point balancing and its inverse by $B_j^{O(1)}$, and in the original chart the displacement costs at most $\tau_j$. Thus the discrepancy is below every fixed negative power of $m$ and is zero in exact drawings. The line parameters differ from the orthonormal coordinates of the corrected points by fractional linear changes on each line.

## 3. Distributing the resolution across all axes

Put $e_0=1,\ b=\sum_{j=0}^k e_j$. With the degree bounds of the chosen class let
$$
               R_j=d_j m^{\epsilon/(3b)},\qquad
                        V=\prod_{j=0}^kR_j^{e_j}\le m^{1-\epsilon/2}
$$
for sufficiently large $m$. Pass to a subsequence with $\log_m R_j\to\alpha_j$ and put $A=\sum e_j\alpha_j<1$. In each coordinate patch use cells of side $1/R_j$ with small shifts chosen per line. By Section 2 each cell determines boundedly many angular boxes at this resolution. Passing to the $m^{-\alpha_j}$ grid adds at most a factor $m^{o(1)}$. Thus the cell record conditional on the line has entropy at least
$$
                             \log V-o(\log m).                       \tag{3}
$$

But by [Note 1879, Section 2](1879_counting_anisotropic_grid_boxes_meeting_polynomial_small_value_bands.md#english), the first-axis intervals of image length less than $\omega$ in the original $x$ contain in total at most $O(gR_0)$ labels per line. Since $k\ge1$ this is at most $V m^{-\epsilon/(3b)+o(1)}$. All other hit boxes are counted by (1) of Note 1879 with degree $O_b(d_j)$ in each real axis of parameter group $j$. Their number is at most
$$
                         O_b\big(V m^{-\epsilon/(3b)}\big).
$$
The number of patches is bounded, so the total candidates per line contradict (3). Failure of a uniform power saving would give just such a subsequence by taking failing exponents tending to zero. $\square$

For two separated approximate real drawings, taking equal degrees gives tests of bivariate degree $m^{1/2-\epsilon}$. In the exact setting [Note 1875](1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#english) also gives explicit density dependence, allows two complex drawings and covers very unbalanced sides.
