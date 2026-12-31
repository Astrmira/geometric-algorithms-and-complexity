# 2405　每行可另加一次式，一份共同的弯曲仍只能照顾平方多行

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [2404](2404_attaching_late_rows_detects_a_quarter_square_of_directions.md) · [有限核验](../experiments/handbook_20261223/height_quantiles_and_affine_widths_of_algebraic_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只用历史条件与横距

给 [2404](2404_attaching_late_rows_detects_a_quarter_square_of_directions.md#s1) 的附加行中的任意一批。每行可任选 $m^{1-o(1)}$ 个位置，记作 $S_i$。在这些位置上要求 $|x|\le1$，同行横距至少 $1/m$。若有复数 $\gamma$ 与共同的 $g$，使
$$
              |y_p-a_i x_p-b_i-\gamma g(x_p)|\le\eta
                        \qquad (p\in S_i),\qquad \eta=o(\rho),       \tag{1}
$$
其中 $a_i,b_i$ 逐行任取，$g(X)=X^2$ 或 $g(X)=1/(X-z)$，则这一批只有 $m^{2+o(1)}$ 条行。$z$ 可为复数，允许依赖整张表。只要求分母在所列项不为零。

对有限极点，先去掉每行距极点小于 $1/(3m)$ 的至多一项。以下都按去掉后的 $S_i$。定义
$$
                \Gamma_i=\inf_{a,b\in\mathbb C}
                            \max_{p\in S_i}|y_p-a x_p-b|.
$$
最小值可取，且取实部即知可用实数达到。$\Gamma_i\le H_i/100$。对 $u>0$，$\Gamma_i\in[u,2u]$ 的行至多 $m^{2+o(1)}$ 条。事实上各行高度至少 $100u$，同档的全部以前出现均可付宽 $2u$ 的历史。在 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 式 (2) 取 $b=m^{o(1)}$ 足够大，每行至少一半位置的本档历史少于 $b$ 次。每点至多支付 $b$ 次，故结论成立。$\Gamma_i\le\rho/16$ 的行也可合计一次，所用带宽为 $\rho/16$，历史所需高度为 $\rho$。这些论证只在所选位置上计次数，不要求选法在遇到该行时已经确定。

<a id="s2"></a>

## 2　商的尺度与极点位置无关

令 $D_i(g)$ 为 $g$ 在这些位置上到复仿射式的最大模距离。存在绝对常数 $C$ 使
$$
                    m^{-C}u_g\le D_i(g)\le m^C u_g,\qquad
    u_{X^2}=1,\quad u_{1/(X-z)}=(1+|z|)^{-3}.                       \tag{2}
$$
任取三个位置。二次式的二阶差商为一，倒数的二阶差商为 $\prod_{j=1}^3(x_j-z)^{-1}$，模至少 $u_g$。减去仿射式后不变，差商系数的绝对值和至多 $3m^2$，得到下界。二次式的上界直接成立。倒数在 $|z|\le2$ 时用去掉最近项后的 $3m$ 上界。$|z|>2$ 时减去 $-1/z-X/z^2$，余项为 $X^2/(z^2(X-z))$，也有 (2) 的上界。

由距离的三角不等式，
$$
                    |\Gamma_i-|\gamma|D_i(g)|\le\eta .
$$
低于 $\rho/16$ 的已一次计过。在其余行上，$\eta$ 可吸收，$\Gamma_i$ 都在 $|\gamma|u_g$ 的固定多项式倍范围内，只有 $O(\log m)$ 个二进档。若 $\gamma=0$ 则没有其余行。与第 1 节合并即得结论。

<a id="s3"></a>

## 3　一个不需要逐行指定最低高度的用法

取完整后段，每行可以另选 $m^{1-o(1)}$ 个位置。对每一行以所选位置定义 $\Gamma_i$。任何 $\Gamma_i\ge v$ 的行本来就有 $H_i\ge 100v$。因此在 [2404](2404_attaching_late_rows_detects_a_quarter_square_of_directions.md#s1) 中，若 $v\ge\tau e^{m^\xi}$，且至少 $m^{2+\epsilon}$ 条行在所选位置上 $\Gamma_i\ge v$，则对全部所列行追加后的矩阵有
$$
                         \sigma_{b_d+1}\ge v^{\exp((d+1)^C)} .
$$
只接入这些行、取 $\rho=v$ 即可，余行靠奇异值单调性补回。也可直接用 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 的实际弦高 $R_i$ 作 $v$ 的筛选条件，因为 $R_i\le H_i/50$。这里用的是筛选前后的原宽度。改取子集后的 $\Gamma_i$ 未必仍与原弦高接近。
