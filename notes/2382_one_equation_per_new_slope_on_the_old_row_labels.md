# 2382　只存早行的数，后段每行加一条线性方程就能分开全部小值

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) · [2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md) · [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md) · [有限核验](../experiments/handbook_20261223/dual_differences_homogeneous_slopes_and_common_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　矩阵只使用斜率和标号

用 [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md#s1) 的表。取 $1\le d\le m^{1-\delta}$，固定 $0<\delta<1$。所有实列 $w$ 只在早行标号 $I$ 上给出。对每个原点 $p$，从相接早行任选 $d+1$ 条固定下来，记 $q_p(w;S)$ 为用这些 $s_i,w_i$ 作的一元次数至多 $d$ 的插值式。按所有早旗排成矩阵
$$
                 (A w)_{pi}=w_i-q_p(w;s_i).
$$
给每个后段行 $j$ 取 [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md#s1) 的一对点，只加一条方程
$$
               B_j w=q_{v_j}(w;s_j)-q_{u_j}(w;s_j).
$$
选定横序、端点和内点以后，所有条目只用斜率做有理运算。读数不需要 $x,y$ 或截距，不需要任何后段的未知量。

设 $\mathcal J$ 是任一后段行集，含至少 $dN$ 条弦高不低于 $r$ 的行，$r\ge h/16$，全部弦高不高于 $R$。也可只在这些不低于 $r$ 的行中保留 [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md#s3) 的方阵所需的 $d(d+1)/2$ 条，余下较低者可全删。令
$$
          D=\begin{pmatrix}A\\(B_j)_{j\in\mathcal J}\end{pmatrix},
           \qquad V=\langle1,s,\ldots,s^d\rangle,\qquad
                          n=\binom{d+2}2 .
$$
记右奇异值由小至大，包括核。存在 $B_*=m^{o(1)}$，统一使
$$
 \boxed{\quad
      \ker D=V,\qquad
             r e^{-dB_*}\le\sigma_{d+2}(D)
                 \le\sigma_n(D)\le R e^{dB_*},\qquad
                     \sigma_{n+1}(D)\ge e^{-dB_*}.
        \quad}                                                     \tag{1}
$$
这里所有 $n-d-1=d(d+1)/2$ 个非平凡小值都严格为正。$B_*$ 可只看早图和尺度参数，不看各点选的插值位置及所加的批次。

<a id="s2"></a>

## 2　先给早行点值一份公共多项式

对偶后的早图仍满足 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的假设，取共同的 $K$ 充分大。下面记 $C_d=\exp(d K^{503})$，足以包括 $m^{O(d)}$ 及一次 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的开销。所有列、矩阵取欧氏范数，多项式系数取最大模。令 $\eta=\|A w\|_2$。应用该定理得二元总次数至多 $d$ 的 $F(S,B)$，系数至多 $C_d\|w\|_2$，且
$$
 \begin{split}
    \|w-F|_I\|_2 &\le C_d(\eta+\tau\|w\|_2),\\
    \max_p\|q_p(w;S)-F(S,\ell_p(S))\|_{\rm coeff}
                 &\le C_d(\eta+\tau\|w\|_2).                       \tag{2}
 \end{split}
$$
第二式由第一式和 $d+1$ 个固定位置的插值得出。早段误差 $O(\tau)$ 的常数已吸收。直接得到
$$
                  |B_jw-\Delta_j F|\le C_d^2(\eta+\tau\|w\|_2).    \tag{3}
$$
由 [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md#s1) 及其方阵版本，
$$
         r\|\partial_B F\|_{\rm coeff}
                            \le C_d^3(\|Dw\|_2+\tau\|w\|_2).
$$
把 $F(S,0)$ 从 $F$ 中减掉，余项系数至多 $\|\partial_B F\|_{\rm coeff}$。代回 (2) 得
$$
                 r\operatorname{dist}_2(w,V)
                          \le C_d^5(\|Dw\|_2+\tau\|w\|_2).
$$
由 $\tau/h\le\exp(-m^{1-o(1)})$，在 $V^\perp$ 可吸收末项。$V$ 的所有列都精确通过检验，$d+1$ 个不同的斜率给出 $\dim V=d+1$。这证明核与最小正值下界。

<a id="s3"></a>

## 3　上界与其余方向

在 $n$ 维空间 $U=\{F|_I:\deg F\le d\}$ 中，由 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 可用 $m^{O(d)}\|w\|_2$ 控制表示 $w$ 的系数。在每个早束中插值，实际值与 $F(S,\ell_p(S))$ 的系数比较只损失 $m^{O(d)}\tau\|w\|_2$。故早残差至多同阶，后段由 [2381](2381_dual_rows_test_every_nontrivial_polynomial_direction.md#s1) 的逐行上界至多 $m^{O(d)}R\|w\|_2$。总数只有多项式个，得 $\sigma_n$ 的上界。

在 $U^\perp$，由 (2) 第一式就有 $\|w\|_2\le2C_d\|Aw\|_2$。用极小极大原理，取 $B_*=10K^{503}$ 足够。这就证明 (1)。若把早行的插值残差换成最佳正交拟合残差，只需把 $q_p$ 也换成相应的最佳拟合多项式。所有逐束系数界仍可从任意 $d+1$ 个位置及行误差得到。

与 [2380](2380_nearly_d_singular_values_on_each_of_nearly_m_over_d_scales.md#s1) 的区别在于此处固定的量是斜率。原图固定横坐标时，一行内部可以吸收一整份多项式。此处后段行作为一个新点只可选一个数，甚至无需把这个数写进矩阵。
