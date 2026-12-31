# 2364　短横坐标的临界表在几乎每个后段前缀都要有极小的正奇异值

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md) · [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md) · [2362](2362_simultaneous_approximation_of_products_on_the_point_side.md) · [2363](2363_prefix_volumes_on_one_small_singular_subspace.md) · [有限核验](../experiments/handbook_20261223/critical_rectangles_weights_and_vertical_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只用纵坐标作变量

假定 [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 的短横坐标情形达到 $5/4$。用 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 的早图 $G$。还允许换成其中任意非空子图，只要求两侧最小度仍为 $m^{1-o(1)}$。由 [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s2) 两侧规模都是 $m^{5+o(1)}$。

在这张图的点侧用未知列 $Y$，在每一行中按真实横坐标取 $x_p<x_q<x_r$，用
$$
        T_{pqr}Y=Y_q-\frac{x_r-x_q}{x_r-x_p}Y_p
                         -\frac{x_q-x_p}{x_r-x_p}Y_r .              \tag{1}
$$
早行的全部这种三点读数排成实矩阵 $A$，包含每行用最左、最右两点作端点的全部读数。行向量范数至多二。真实纵坐标列记作 $Y^0$，各早读数模至多 $O(\tau)$，其中 $\tau$ 为原早前缀的最高宽度。

取 [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early) 的后段分层，使用当前点集作该文的 $U$，分离参数 $g_0=m^{o(1)}$ 稍后指定。共有 $L\ge m^{1-o(1)}$ 个非空层，各层都从本层内取 (1) 的一批读数排成 $B_j$，要求至少有一个所取读数在 $Y^0$ 上模超过 $h_j$。可以只取这一条，也可把各行全部读数都取上。用该文的 $B_j$ 上界时改记为 $b_j$。因端点在中间点两旁，所有读数模至多 $b_j$。于是
$$
                     h_1\ge e^{g_0}\tau,\qquad
                     h_{j+1}\ge e^{g_0} b_j .
$$
记 $A_j$ 为早矩阵追加前 $j$ 批后的矩阵，$A_0=A$。

**定理。** 可以选 $g_0$ 使对任何上述读数选择，除 $o(L)$ 个下标外，都有
$$
             0<\sigma_{\min}^+(A_j)\le \exp(-m^{1-o(1)}).           \tag{2}
$$
这里 $\sigma_{\min}^+$ 为最小的严格正奇异值。另对每个固定 $\rho>0$，所有前缀在 $\exp(-m^\rho)$ 以下的右奇异值个数（含核）均为 $m^{o(1)}$ 以内。例外下标可以依赖读数选择。

<a id="s2"></a>

## 2　早矩阵的小方向数

行内将横坐标各自平移缩放到 $[0,1]$，最小间距至少 $\exp(-m^{o(1)})$。对一个满足 $\|AY\|\le e^{-m^\rho}\|Y\|$ 的子空间，在每条行上用左右两端读数拟合一次式，逐点误差至多 $e^{-m^\rho}\|Y\|$。由 [2362](2362_simultaneous_approximation_of_products_on_the_point_side.md#s1) 的齐次版和 [2359](2359_rectangle_expansion_for_any_superlinear_critical_depth_table.md#s1)，有一个维数至多 $m^{o(1)}$ 的共同空间，任一这样的列到它的距离至多 $\exp(-m^{\rho/2})\|Y\|$。故正交投影在该子空间上单射，维数也至多 $m^{o(1)}$。追加任何读数都只会使这个计数变小。

取固定 $\rho=1,1/2,1/3,\ldots$ 的结论，沿原序列让 $\rho_m\downarrow0$ 充分慢，得
$$
 \epsilon=\exp(-m^{\rho_m}),\qquad
                   r=\#\{\sigma_{\rm 右}(A)\le\epsilon\}\le m^{o(1)} .
$$
此处先选早表与 $\epsilon$，再作后段分层。

<a id="s3"></a>

## 3　同时处理很多后段选择

总读数条数是 $m^{O(1)}$，各行范数有固定界，可预取 $M=m^{O(1)}$ 作为所有矩阵的范数界，并把读数条数及固定常数也包括在内。取 $g_0=m^{o(1)}$ 远大于 $m^{\rho_m}+\ln M+\ln m$，使 $g_0/\ln m\to\infty$。用 [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early) 得到第 1 节的层。因 $\|A_{j-1}Y^0\|\le O(M)\max(\tau,b_{j-1})$（首层只用 $\tau$）而 $\|B_jY^0\|>h_j$，满足 [2363](2363_prefix_volumes_on_one_small_singular_subspace.md#s1) 式 (1)，可取 $g=g_0/2$。

用 [2363](2363_prefix_volumes_on_one_small_singular_subspace.md#s2) 及
$$
                          s=\left\lfloor\frac{L}{(r+1)\ln m}\right\rfloor .
$$
则 $s\ge m^{1-o(1)}$，最多例外 $(r+1)s=o(L)$ 个下标，且 $s/r\ge m^{1-o(1)}$。这就给出 (2)。所有长宽、次数和层数预算在选择各批读数以前已经固定。

因此若能对这样的早图与后段读数证明，在正比例的前缀上每个正奇异值均至少为 $\exp(-m^{1-\delta})$，某个固定 $\delta>0$，就能排除短横坐标达到 $5/4$。只给出右核很小或至多有固定多个极小方向，都不足以产生这个矛盾。
