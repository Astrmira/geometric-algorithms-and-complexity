# 2383　全部 d(d+1)/2 个方向同时经过近 m/d 个倍增位置

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md) · [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md) · [2382](2382_one_equation_per_new_slope_on_the_old_row_labels.md) · [有限核验](../experiments/handbook_20261223/dual_differences_homogeneous_slopes_and_common_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　对偶面的计数

仍假设一般平面达到 $3/2$。记 $1\le d\le m^{1-\delta}$，$0<\delta<1$ 固定，
$$
                         n=\binom{d+2}2,\qquad l=\frac{d(d+1)}2.
$$
用 [2382](2382_one_equation_per_new_slope_on_the_old_row_labels.md#s1) 的早矩阵 $A$、后段方程 $B_j$ 和常数 $B_*$。[2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s3) 的 $N$ 已按 [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md#s2) 放大，取 $g=4 B_*$。按真实弦高排序得到 $J\ge m^{1-o(1)}/d$ 批，写 $[a_t,\beta_t]$ 为第 $t$ 批的弦高范围。每批只留 $l$ 条后段行，每行只留一条检验，选择用 [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md#s3)。

取 $D_t$ 为早矩阵后追加前 $t$ 批所留检验，取 $D_0=A$。有
$$
 \begin{split}
     &\quad \ker D_t=\langle1,s,\ldots,s^d\rangle \quad(1\le t\le J),\\
     &a_t e^{-dB_*}\le \sigma_{d+2}(D_t)\le
                           \sigma_n(D_t)\le \beta_t e^{dB_*},\\
     &\boxed{\qquad \sigma_{d+2}(D_t)>2\,\sigma_n(D_{t-1})
                                         \quad(1\le t\le J).\qquad} \tag{1}
 \end{split}
$$
事实上前两项由 [2382](2382_one_equation_per_new_slope_on_the_old_row_labels.md#s1) 直接给出。$a_{t+1}\ge e^{4dB_*}\beta_t$，且 $A$ 在二元多项式求值空间上的范数至多 $m^{O(d)}\tau$，$\tau/a_1\le \exp(-m^{1-o(1)})$，得第三项。每批检验数已不能再少，若某批只加 $l-1$ 条，在上一矩阵最小的 $n$ 个方向中至少有 $d+2$ 维不受这批影响，由极小极大原理就不可能有 (1)。

所以这一批的最小正值超过上一批全部小值的两倍。比 [2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md#s1) 的原平面多检出约 $d/2$ 倍的方向。两种矩阵的底坐标不同。单在对偶面计，每一有序下标的每一批算一次，共有至少 $d m^{1-o(1)}$ 次倍增。

<a id="s2"></a>

## 2　把每个后段行的未知数也放回去

若要使用通常的逐束最小二乘矩阵，可将每条所留后段行 $j$ 的值 $w'_j$ 作为一个新未知数。该批内可以接回该行全部保留点。对每个 $p$，用该处全部早行和已加入的后段行，投影到斜率的一元 $d$ 次求值空间的正交补，如 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1)。记合并的矩阵为 $D'_t$，包括只用早行的 $D'_0$。

这种矩阵的右核为全部斜率上的纯一元式，$t\ge1$。放大 $B_*$ 固定倍并据此先选 $g$，全部 (1) 仍成立，第 $n+1$ 个值也至少 $e^{-dB_*}$。证明如下。

令 $\eta=\|D'_t(w,w')\|_2$。每个 $p$ 上都有同一份拟合，使全部旧、新行值的逐项误差至多 $\eta$。它与用原 $d+1$ 条早行决定的 $q_p$，系数相差至多 $m^{O(d)}\eta$，故
$$
         \|D_tw\|_2\le m^{O(d)}\eta,\qquad
                    |w'_j-q_{u_j}(w;s_j)|\le m^{O(d)}\eta .
$$
用 (1) 得纯一元式 $f$，使 $\|w-f(s)\|_2\le e^{2dB_*}\eta/a_t$。逐个 $q_{u_j}$ 插值则 $\|w'-f(s')\|_2\le e^{3dB_*}\eta/a_t$。这给出了核和最小正值下界。

在全部标号上用二元多项式求值，系数由原早行控制，逐束误差至多 $m^{O(d)} \beta_t$ 乘列范数。给出第 $n$ 个的上界。反之，新旧全部读数到这个 $n$ 维空间的距离至多
$$
                e^{O(dK^{503})}\big(\eta+\beta_t\|(w,w')\|_2\big)
$$
由 [2382](2382_one_equation_per_new_slope_on_the_old_row_labels.md#s2) 的早行估计，把拟合在各 $u_j$ 处代入，再用 $\ell_{u_j}(s_j)=b_j$ 即得。这里 $b_j$ 指单条割线截距，$\beta_t$ 用作批次最大弦高。由正交补吸收误差得第 $n+1$ 个值的下界。$t=0$ 时用 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 即可。

<a id="s3"></a>

## 3　对早斜率的扰动

给定这些标号、检验与批次。若每个早斜率和每个后段测试斜率都改动至多 $h\exp(-m^\alpha)$，$d\le m^{\alpha-\beta}$，固定 $0<\beta<\alpha<1$，则第 1 节的矩阵仍有同样的计数和分离，允许把比较常数稍放大。确实早插值的各分母因子仍至少 $1/(2m)$，逐因子估计后矩阵变动至多 $m^{O(d)}h\exp(-m^\alpha)$，远小于 $h e^{-dB_*}$。逐个奇异值的变动不超过算子范数变动，且所有新矩阵仍精确消去新斜率的一元多项式。选批时预留的大于二倍的间隔也足够。

只看 $t=0$ 的真核可能会改变，这里只用了它的第 $n$ 个值相对于首批仍足够小。
