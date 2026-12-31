# 2265　直接在早段点上指定独立相位，还能同时钉住一批已知数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2259](2259_prescribing_separated_phases_with_one_real_parameter.md) · [2260](2260_simultaneous_prime_alphabet_without_a_known_prefix.md) · [2264](2264_short_relations_on_a_random_sample_of_early_points.md) · [有限核验](../experiments/handbook_20261223/random_early_points_pinned_inputs_and_reversible_groups.py)

<a id="main"></a>

<a id="s1"></a>

## 1　每一点只给一个数

给 $G$ 的每个点 $v$ 一份非空有限表，项为
$$
        \lambda_{v,a}=c_{v,a}\cdot\rho,\qquad
        c_{v,a}\in\mathbb Z^s,\quad
        \|c_{v,a}\|_\infty\le e^M,\quad
                  1\le|\lambda_{v,a}|\le e^M .
$$
这里 $M,s=m^{o(1)}$，$\rho$ 是公共实数表。可添入一和倍数为一的版本。总项数至多 $m^{O(1)}$。另有不超过 $m^{1-\gamma}$ 个任意预给实数 $w_j$。取固定 $0<\gamma,\eta<1$，$k\le m^{1-\gamma}$，取 $H=m^{o(1)}$，$M+\ln m=o(H)$。

如 [2264](2264_short_relations_on_a_random_sample_of_early_points.md#s1) 先选余集再抽 $k$ 个点 $S$。以至少 $1-k m^{-3+\eta+o(1)}$ 的概率，任给每点一个 $|\theta_v|\le1$，就能用一个实数 $t$ 同时做到
$$
 \begin{split}
       \|\lambda_{v,a}(t y_v-\theta_v)\|_{\mathbb T}&<e^{-H}
                      \qquad(v\in S,\ \text{全部 }a),\\
       \|t w_j\|_{\mathbb T}&<e^{-H}\qquad(\text{全部 }j),\\
                        |t|\tau&\le e^{-3H}.
 \end{split}                                                       \tag{1}
$$
不必先取晚层或选择互不抵消的刻度。

**证明。** 将一添入 $\rho$。在 [2264 第 2 节](2264_short_relations_on_a_random_sample_of_early_points.md#s2) 中用位数及误差上限 $10H$，小系数阈值指数 $J=40(s+1)H$。以下只要这一次抽样满足该节的结论。

在 [2259 第 1 节](2259_prescribing_separated_phases_with_one_real_parameter.md#s1) 取频率列表为 $\lambda_{v,a} y_v$ 与 $w_j$，目标分别是 $\lambda_{v,a}\theta_v$ 与零，$T=e^{-8H}/\tau$。若 $\tau=0$，取 $T$ 大到被查的有限频率组合里只有严格为零的落在所查区间。每个受检整数组合在每点的系数行为 $u_v=\sum_a n_{v,a} c_{v,a}$，其项和附加输入的系数都在 $e^{10H}$ 以内。若相应频率组合的绝对值至多 $e^{-H}/T$，则每个 $|u_v\cdot\rho|< e^{-J}$，故对应目标组合绝对值至多 $k e^{-J}<1/6$。同步引理就给出 (1)，其中 $8D e^{3H}\tau T\le e^{-3H}$，$D$ 为列表长度。

<a id="s2"></a>

## 2　同一次抽样还允许改用素数字母

存在一个 $e^{H/10}\le p\le e^{H/5}$ 的素数和每个版本的非零 $\gamma_{v,a}\in\mathbb F_p$，使对任意独立指定的 $x_v\in\mathbb F_p$，可将 (1) 第一行改成
$$
       \|t\lambda_{v,a}y_v-\gamma_{v,a}x_v/p\|_{\mathbb T}<e^{-H}.   \tag{2}
$$
还可令 $\gamma_{v,a}=1$ 对所有倍数为一且系数行为所添单位行的版本成立。

取所有满足 $\|u\|_\infty\le e^{10H}$ 且 $|u\cdot\rho|\le e^{-J}$ 的整数行的有理张成。由 $J=40(s+1)H$，每个 $c_{v,a}$ 都不在该空间内。若一是在末尾才添入，$s$ 可在指定 $J$ 前增一。用 [2260 第 2 节](2260_simultaneous_prime_alphabet_without_a_known_prefix.md#s2) 的小式选素数和公共零空间中的一个向量 $w'$，由乘非零常数可令所添单位行取值一，再令 $\gamma_{v,a}=c_{v,a}\cdot w'$。所用小式、素数和这些倍数均可在抽样前按全表选定。前节所有受检的近零组合在每个点的系数行都消去 $w'$，因此对 (2) 的目标相位组合恰为整数。再用同一条同步引理即可。

在两项结论中，$w_j$ 可以事先选成某些位置上实际存的数。若有整系数的短读法试图只从这些位置读出所抽点，指定非零相位即可检查它。
