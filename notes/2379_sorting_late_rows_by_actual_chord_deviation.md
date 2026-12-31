# 2379　将后段按真实弦高分批，每批能同时避开许多条窄带

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [1833](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md) · [1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md) · [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) · [2369](2369_complex_polydiscs_from_separated_stars.md) · [有限核验](../experiments/handbook_20261223/three_column_cancellation_and_late_polynomial_pivots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　用真实弦高重新排序

一般平面弱网若达到 $3/2$，取 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的早图，以下只用它的点集 $P$。早段误差至多 $O(\tau)$，后段宽度在 $[h,H_*]$ 内，$\tau/h,H_*\le \exp(-m^{1-o(1)})$。每点在后段的出现次数为 $m^{1+o(1)}$，同行横距与同点割线斜率差大于 $1/m$。使用 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 的原宽度与历史条件。

**结论。** 能在后段取 $m^{3+o(1)}$ 条行，每行保留 $P$ 中 $m^{1+o(1)}$ 个点。用这条行保留点中两端的割线 $L_i=s_i X+b_i$，记
$$
           R_i=\max_{p\text{ 保留在 } i}|y_p-L_i(x_p)|.
$$
有 $h/16<R_i\le H_i/50$。存在固定 $C$ 和共同的 $N=m^{2+o(1)}$，使

1. 每个系数最大模为一的仿射式 $l(S,B)$，满足 $|l(s_i,b_i)|\le m^{-C}$ 的行至多 $N$ 条。
2. 每个 $a>0$，满足 $a\le R_i\le 2a$ 的行至多 $N$ 条。

计数在任何子批次仍然成立，用原来的绝对上界 $N$。下文的选行只作一次，不依赖之后测试的次数。

<a id="s2"></a>

## 2　取行与两项计数

在后段只计 $P$ 的出现，仍有 $m^{4+o(1)}$ 面旗。由 [1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#raw) 第 3 节的去头办法，也可直接先从每点略去最初 $t=m^{o(1)}$ 次出现，但保留其历史。取 $t$ 充分大，使 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 式 (2) 对 $b=t$ 的上界小于保留行长的一半。具体先以原总旗数除以八倍原总行数规定最短行长，再选 $t$，因为删掉 $t|P|$ 面旗仍是低阶。剥去行长或点度不足原总旗数除以八倍原相应侧标号数的顶点，合计损失至多原总旗数的四分之一。最后才用各行留下的两端取割线。每个余点在本行之前已有 $t$ 次高度至少 $h$ 的历史，所以不能都在割线半宽 $h/16$ 的带内。上界 $H_i/50$ 由原带半宽 $H_i/100$ 及两端内插给出。

对第一项把各行视作对偶点 $(s_i,b_i)$，对应每个原点的对偶直线为 $B=y_p-x_p S$。旗上误差至多 $H_*/50$。由 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 式 (2) 对一次多项式的证明得第一项。那里只用两侧度数、横距、斜率差、坐标界与近似误差，无需作用于矩形的假设。即使原点中不同横坐标可很近，此处同一对偶点的各条对偶行斜率之间仍相距至少 $1/m$。

对第二项，在 $[a,2a]$ 的行中按原时序计数。每次先前的本档出现，其宽度至少 $50a$。因而在本行宽为 $2a$ 的半宽带内，用 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 式 (2) 对 $v=2a$ 及充分大的同一 $t=m^{o(1)}$，已有至少 $t$ 次本档历史的点至多占一半。其余点合计至多 $t|P|$ 次，除以最短行长的一半即得第二项。取两上界的较大者。

<a id="s3"></a>

## 3　相邻两批之间空出指定对数间隔

给任意 $1\le d\le m^{1-\delta}$，固定 $\delta>0$，以及 $g\ge1$，$g=m^{o(1)}$。可取至少 $m^{1-o(1)}/d$ 个依次增大的非空批次 $\mathcal B_j$，记本批最小、最大弦高为 $r_j,R_j$，满足
$$
          r_{j+1}\ge e^{dg}R_j,\qquad
                |\mathcal B_j|\ge 4d(N+1).                       \tag{1}
$$
按实际 $R_i$ 排序，每连续 $\lceil 20dg(N+1)\rceil$ 条一批，去掉末尾不足者，再只取奇数批。任何比值至多 $e^{dg}$ 的一段都只覆盖至多 $2+dg/\ln 2$ 个倍增档，因此容不下被隔开的整批。得 (1)。这一步可以改变后段行的次序，历史条件已经在原时序中使用完。
