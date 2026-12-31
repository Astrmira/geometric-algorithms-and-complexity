# 2442　模四整词解码的单层费用，越过两档时还要用一次偏权估计

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2215](2215_overlap_through_one_intermediate_reading.md) · [2437](2437_nonuniform_prices_for_locally_identifiable_markers.md) · [2439](2439_few_active_positions_for_large_translation_overlaps.md) · [2441](2441_halving_the_norm_at_each_sparse_direction_threshold.md) · [有限核验](../experiments/handbook_20261223/section_spectra_and_balanced_prefix_cost.py)

<a id="main"></a>

<a id="s1"></a>

## 1　任意标记分布及两端权重

给标记 $J$ 一份参考律 $\mu$，记 $x_*=-\ln\max_j\mu(j)$。在实际联合律下，设
$$
                    W=B+g_J\quad\text{于 }(\mathbb Z/4)^V .
$$
$B$ 的支持是 [2440](2440_information_cost_of_conditional_fourier_peaks_on_sections.md#s1) 的截面，实际用到的各 $2g_j$ 互异，每个 $g_j$ 至多动 $k$ 位。允许有一种零平移。$W$ 的支持任意。于是 $W+g_J$ 确定 $(W,J)$。每个标记下可以删去任意配对。

令 $b=1+\min(H(W),H(B))$，给定固定 $a>0$，置
$$
        Q_t=t I(J;W)+(1-t)I(J;B)+aD_{\rm KL}(\nu_J\Vert\mu),
                           \qquad 0<t<1 ,
$$
其中 $\nu_J$ 是实际律。自然对数下写 $E_t=-t\ln t-(1-t)\ln(1-t)$。对任意 $0\le x\le x_*$ 有以下估计，常数只依赖固定参数，
$$
 \begin{aligned}
      Q_t&\ge c\min(1,x),\\
      Q_t&\ge E_t-C\,\frac{\ln(2+x)}{1+x},\\
      Q_{1/2}&\ge c(x-k\ln b)-C .                                    \tag{1}
 \end{aligned}
$$
若 $1\le h\le k$，$x\ge(h-1)\ln b+\epsilon\sqrt x$，$\epsilon>0$ 固定，则
$$
                    Q_{1/2}\ge h\ln2-C_\epsilon e^{-c_\epsilon\sqrt x}.       \tag{2}
$$

<a id="s2"></a>

## 2　外推唯一性给常数项

先证 (1) 第一行。两个不同的正概率标记 $i,j$ 下，记 $W$ 的两份条件律的全变差距离为 $u$，$B$ 的为 $v$。两份 $W$ 条件律分别平移 $g_i,g_j$ 后支撑不交。另一方面，在 $j$ 下把 $W$ 的条件律平移 $g_i-g_j$，它与原律距离至多 $v+u$，因为这正是把 $j$ 下的 $B$ 平移 $g_i$，可与 $i$ 下的 $W$ 先比较。因此 $1\le 2u+v$。按 [2437 第 3 节](2437_nonuniform_prices_for_locally_identifiable_markers.md#s3) 的两次独立抽样与改变参考权重，得到第一行。

第二行直接用 [2215](2215_overlap_through_one_intermediate_reading.md#s1)，取单个标记，尾部和旁信息为空，中间读数就是 $W$，外推歧义为零。只须考虑 $x$ 足够大且 $Q_t\le E_t$。此时两个互信息及实际标记与参考标记的散度有固定上界。取该篇的 $L=x/8$，$\delta=1/L$，第 4 节的坏质量为 $O(1/L)$。代入即证。

<a id="s3"></a>

## 3　用平方根重合量再收费

记 $\pi,\rho$ 是两端实际边缘，取 [2439](2439_few_active_positions_for_large_translation_overlaps.md#s1) 的
$z_j=\langle\sqrt\pi,T_{g_j}\sqrt\rho\rangle$，实际未用的标记置零。每个标记下两端互相决定。因此 [2437 式 (2)](2437_nonuniform_prices_for_locally_identifiable_markers.md#s2) 给出
$$
             Q_{1/2}\ge -a\ln\sum_j\mu(j)z_j^{1/a}.                   \tag{3}
$$
只计实际配对时的和不大于上述 $z_j$，故可直接用完整平移。由 [2439](2439_few_active_positions_for_large_translation_overlaps.md#s2)，$z_j\ge u>0$ 的标记至多 $C_k b^k u^{-4k}$ 个。若 $y=x-k\ln b>0$，取 $u=e^{-y/(8k)}$，则 (3) 中的和至多 $C_k e^{-y/2}+e^{-y/(8ka)}$，即 (1) 末行。

证明 (2) 时只须考虑充分大的 $x$。若 $x>k\ln b+C_1$，由上段取 $C_1$ 足够大即可。余下取任一批 $z_j\ge2^{-h}$ 的标记，设其参考质量至少为 $e^{-\epsilon\sqrt x/4}$。其中至少有 $\exp(x-\epsilon\sqrt x/4)$ 个标记。去掉可能的零平移后，仍至少有 $\exp(x-\epsilon\sqrt x/3)$ 个。

这些方向由 [2439 式 (1)](2439_few_active_positions_for_large_translation_overlaps.md#s1) 共同使用至多 $D=\lceil C_k b\rceil$ 个位置。$h\ge2$ 时，$\ln D$ 与 $x$ 同阶，且这批非零方向的数量 $N$ 满足
$$
                \ln N\ge(h-1)\ln D+\epsilon\sqrt x/2 .
$$
故 [2441 第 5 节](2441_halving_the_norm_at_each_sparse_direction_threshold.md#s5) 适用。$h=1$ 时若 $b$ 过大，可将 $D$ 再缩至至多 $kN$，因为只取了 $N$ 个支撑。此时 $N\le C_k D^k$ 仍给 $\ln D\gtrsim_k x$，可直接用固定 $\delta=1/2$。将 [2441 式 (1)](2441_halving_the_norm_at_each_sparse_direction_threshold.md#s1) 用于 $f=\sqrt\rho$，再与 $\sqrt\pi$ 作内积，得这批非零方向上的 $z_j$ 算术平均至多
$$
                       2^{-h}+C_\epsilon e^{-c_\epsilon\sqrt x}.
$$
所以严格超过此数的标记，其参考质量小于 $e^{-\epsilon\sqrt x/4}$。代入 (3) 即证 (2)。$\square$

<a id="s4"></a>

## 4　按原三列所用的偏权插值

取 $r=1-\beta_G/3$ 如 [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#main)，$\mathcal E=E_r$。$Q_t$ 是 $t$ 的仿射函数。满足 (2) 的前提时，
$$
 \begin{aligned}
  Q_r&\ge 2rh\ln2-O_\epsilon(e^{-c_\epsilon\sqrt x}),\\
  Q_r&\ge C_2-O_\epsilon\left(\frac{\ln(2+x)}{1+x}\right)
                                 &&(h=2),\\
  C_2&=2r\ln4-(1-2r)\ln\frac{2+\sqrt3}{4}
                      =0.99992063277\ldots .                          \tag{4}
 \end{aligned}
$$
第一行只用系数非负。第二行用 $s=(2-\sqrt3)/4$，$\theta=(r-s)/(1/2-s)$，写成 $Q_r=\theta Q_{1/2}+(1-\theta)Q_s$，对 $Q_s$ 用 (1) 第二行。由于 $s(1-s)=1/16$，常数正是 $C_2$。若只取第一行，$h=2$ 时得到 $0.9795\ldots$，尚不足以完成下面的三列估计。
