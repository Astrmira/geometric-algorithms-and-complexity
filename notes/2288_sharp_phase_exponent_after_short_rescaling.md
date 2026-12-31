# 2288　允许逐点短伸缩后，整行相位命中的指数可达到

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2287](2287_phase_small_ball_bound_for_arbitrary_sets_of_early_rows.md) · [2256](2256_many_matchings_at_separated_reading_scales.md) · [有限核验](../experiments/handbook_20261223/packed_inputs_rational_heights_and_torus_returns.py)

<a id="main"></a>

<a id="s1"></a>

## 1　与概率上界同阶

取 [2287](2287_phase_small_ball_bound_for_arbitrary_sets_of_early_rows.md#s1) 的模型。可以先把亚幂长的一份公共表并入 $\theta$，随后选余图。对任何 $1\le J\le m$ 条余行，令 $S$ 为这些行的余点的并。有一组允许的逐点伸缩 $z_p=a_p y_p$ 和一组相位中心，使
$$
       \Pr\{\|t z_p-\beta_p\|_{\mathbb T}\le m^{-10}
                      \text{ 对全部 }p\in S\}
                     \ \ge\ \exp(-Jm^{o(1)}) .                     \tag{1}
$$
这里 $t$ 在 $[0,T]$ 上均匀，$T=\tau^{-1}\exp(-m^{o(1)})$ 可对所有选择统一，满足 [2287](2287_phase_small_ball_bound_for_arbitrary_sets_of_early_rows.md) 的每个固定 $\epsilon$ 的时间长度条件。伸缩可以随所选行改变，但公式预算在删点以前固定。对 $J=m^{x+o(1)}$、$0<x\le1$，(1) 与该文合看，最有利的伸缩、中心下，负对数主幂恰为 $x$。

<a id="s2"></a>

## 2　同一行只需两个锚点的参数倍数

每条原行预选两个横坐标不同的真实锚点。对该行每个点作两点插值，误差不超过 $\tau\exp(m^{o(1)})$。乘共同分母以后是两个锚点纵坐标的线性组合。照 [2256 第 3 节](2256_many_matchings_at_separated_reading_scales.md#s3)，将分母按绝对值所在二进档 $[2^j,2^{j+1})$ 归一，并按符号调整。由 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)，所有行上需要的 $2^{-j}$ 合计只有 $m^{o(1)}$ 个，预先加入公共表。于是所有可能的点、行关系都满足
$$
                |a_{p,i}y_p-c_{p,i}\cdot Z_i|\le e^M\tau ,
        \qquad 1\le a_{p,i}<2,\qquad \|c_{p,i}\|_1\le e^M ,
$$
其中 $c_{p,i}$ 为整数行，$M=m^{o(1)}$。每行的 $Z_i$ 有 $m^{o(1)}$ 个实数，只须存两个锚点纵坐标乘公共参数的所需单项式及归一因子。伸缩本身是公共表的短多项式。锚点即使后来被删也能用于这一个上界构造。

现在将 $S$ 的每点只交给所选的一条行 $i$，取该行的 $a_{p,i}$。取统一的 $T=e^{-M}m^{-14}/\tau$。把所有所选行的 $t Z_i\bmod1$ 各分量按边长至多 $e^{-M}m^{-14}$ 作等分，所需盒数至多 $\exp(Jm^{o(1)})$。同一盒的两个时刻对每个 $z_p$ 给出的相位距离至多 $3m^{-14}$。选一个概率最大的盒及其中一个时刻作中心，即得 (1)。

若原横坐标是亚幂位有理数，以上也可只取整伸缩，允许的倍率上限相应改为 $\exp(m^{o(1)})$。一般情形用归一因子保留 $[1,2)$ 的倍率范围。这里没有假设一行内不同点的有理分母可用一个短整数同时清除。
