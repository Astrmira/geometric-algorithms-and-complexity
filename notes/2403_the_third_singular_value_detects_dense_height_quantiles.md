# 2403　一次小奇异值压不住任一稠密行段的实际高度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) · [2397](2397_a_robust_floor_for_the_positive_small_singular_values.md) · [有限核验](../experiments/handbook_20261223/height_quantiles_and_affine_widths_of_algebraic_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把读数与原来给出的高度比较

仍用 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的最大化早图 $G$，以及 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 的原始时序、带宽参数 $H_i$ 与历史条件。共同换图时把 $H_i$ 一起换，见 [1720](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md)、[1726](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md)。点集、读数均用换图后的坐标。置 $Q=m^{1+\ln\ln(4m)}$。

**结论。** 取任意 $\rho>0$，只要 $G$ 中 $H_i\ge\rho$ 的旗有 $m^{4-o(1)}$ 面，则
$$
                   \boxed{\quad \sigma_3(A_1(G))\ge Q^{-C}\rho .\quad}       \tag{1}
$$
$C$ 固定。特别地，可取任何仍有完整旗数主幂的上分位高度。右端用的是给定高度，即使某一条行的实际弦高比 $H_i$ 小得多，也可以把它计在内。左端为 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 的最小二乘投影版本。

<a id="s2"></a>

## 2　在指定高行中再切开一次

只看这些高行上的指定旗。先说明一段 $H_i\in[a,2a]$ 的旗至多 $m^{3+o(1)}$ 面。这里按 $G$ 的**整条**高行，每条有 $m^{1-o(1)}$ 项。用 $v=2a/100$，该行全部点在相应半宽的带内。该档以前的每次出现都可付 $16v$。按历史条件取 $b=m^{o(1)}$ 足够大，使每行至少一半位置的本档历史少于 $b$ 次。总共至多 $2b|P|$ 面。子集也可沿用这个上界。

按高度将高行均分为 $D=m^{o(1)}$ 个连续段，$D$ 取充分大的次幂量。每段至多 $2|I|/D$ 条行。每点指定在这些高行中出现次数最多的一段，平局任取。若第 $j$ 段分到 $u_j$ 个点，则落在各自指定段内的旗合计至多
$$
     K\sum_{j=1}^D\{(2u_j |I|/D)^{2/3}+u_j+2|I|/D\}
                \le K\{2(|P||I|)^{2/3}D^{-1/3}+|P|+2|I|\}.
$$
固定原图的次幂因子与高行旗数后再取 $D$，可使此量低于高行旗数的一半。对每点，将指定段外的每次出现配给一个隔开它与指定段的边界。对一个固定边界，若该点指定段在左边，则配给此边界的次数至多为右边次数，也至多为 $D$ 倍的左边次数。反向同理。故某一边界处，两边次数取小再对点求和，仍有 $m^{4-o(1)}$。

取分界高度，删去与之相差在 $e^{\sqrt m}$ 倍内的整行。用单档界只损失 $m^{7/2+o(1)}$ 面。于是存在 $m^{3+o(1)}$ 个点，每个在两边均有 $m^{1+o(1)}$ 次出现。确实可按上述取小之和除以 $2|P|$ 作门槛。令早侧的最大高度为 $\tau_0$，晚侧最小高度为 $h_0$，有
$$
                        h_0\ge\rho,\qquad \tau_0/h_0\le e^{-\sqrt m}.
$$

在这些点与早侧的指定旗中按 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 再取一次最大化图 $G_0$，点集记作 $P_0$。它仍有 $m^{3+o(1)}$ 个点。仅在 $P_0$ 上计晚侧，仍有 $m^{4-o(1)}$ 面旗。故有一条晚行在 $P_0$ 上有 $m^{1-o(1)}$ 项，不能全在任何半宽 $h_0/16$ 的仿射带内。每项在此行前已有 $m^{1-o(1)}$ 次高度至少 $h_0$ 的出现。因此若该带覆盖全部项，就违反历史条件。

<a id="s3"></a>

## 3　先保证限制到早侧以后这个方向还在

记 $s=\sigma_3(A_1(G))$。若 $s\ge\rho$ 即可。否则在 $\langle1,x\rangle^\perp$ 取对应单位向量 $w$。由 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1)，在 $G$ 上它与某个
$$
                      a+bx+cy,\qquad |c|\ge m^{-O(1)}
$$
的距离至多 $Q^{O(1)}\max_i H_i$。系数下界来自单位范数、正交性及 $\|y\|_2\le m^{O(1)}$。这里及下文用三点矩阵时，每行减去最佳拟合的仿射式后再取三点，范数只多 $m^{O(1)}$ 倍。

$P_0$ 内有面积行列式模至少 $m^{-O(1)}$ 的三点，在一点处取两条行分别再取一点即可。因此 $w|_{P_0}$ 距纯横坐标仿射列至少 $m^{-O(1)}$。对 $G_0$ 重用 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s2) 的竖直速度估计，代入这批旗自己的关联残差 $O(\tau_0)$。得
$$
            w|_{P_0}=a'+b'x+c'y+O(Q^{O(1)}(s+\tau_0)),
                    \qquad |c'|\ge m^{-O(1)} .
$$
在上节最后一条晚行上，$w$ 又以误差至多 $s$ 拟合一个横坐标仿射式。解出 $y$ 就得到半宽 $Q^{O(1)}(s+\tau_0)$ 的带，故 $h_0/16\le Q^{O(1)}(s+\tau_0)$。吸收 $\tau_0$ 后即得 (1)。此处第一次拟合只证明方向在 $P_0$ 上未丢失，精度取自第二次拟合。

<a id="s4"></a>

## 4　内部的高次下限

在同一假设下，任意 $d=m^{o(1)}$ 均有
$$
          \boxed{\quad \sigma_{b_d+1}(A_d(G))
                                  \ge \rho^{\exp((d+1)^{C'})} .\quad}   \tag{2}
$$
对 [2397](2397_a_robust_floor_for_the_positive_small_singular_values.md#s2) 取 $r=b_d+1,L=2\ln(1/\rho)$。若达到该篇式 (2) 的小值门槛，去掉的点行合计只损失 $m^{3+o(1)}$ 面旗。故某一组中，仅在 $H_i\ge\rho$ 的行上就有 $m^{4-o(1)}$ 面余旗。只对此处余旗取最大化图。按 [2402](2402_normalizing_three_numerators_on_the_original_points.md#s3)，它的第三个一次奇异值至多 $\exp(m^{o(1)})\rho^2$，而本篇 (1) 给出 $Q^{-C}\rho$。因 $\rho\le\exp(-m^{1-o(1)})$ 得矛盾。把常数二吸入 $C'$ 即可。
