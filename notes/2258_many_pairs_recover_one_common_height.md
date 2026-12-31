# 2258　每个匹配都能恢复同一根弦，每条边允许有自己的倍数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2256](2256_many_matchings_at_separated_reading_scales.md) · [有限核验](../experiments/handbook_20261223/common_heights_phase_synchronization_and_modular_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　共同真值

[2256](2256_many_matchings_at_separated_reading_scales.md) 可以多留一项数据。固定 $0<\delta<1$。仍用其两侧各 $N=m^{O_\delta(1)}$ 个位置，每个位置存 $b=m^{o(1)}$ 个实数 $Y_p$。有 $k=m^{1-o(1)}$ 个正数
$$
       z_1<\cdots< z_k,\qquad z_{i+1}\ge e^G z_i .
$$
每个 $i$ 有至少 $Nm^{-\delta}$ 对位置组成的匹配，边 $e=pq$ 满足
$$
 \left|a_e\cdot Y_p-b_e\cdot Y_q-\lambda_e z_i\right|
       \le e^{-G}z_1,\qquad 1\le\lambda_e\le e^M .                 \tag{1}
$$
所有 $a_e,b_e$ 都是范数至多 $e^M$ 的整向量。另有共同的 $s=m^{o(1)}$ 个实数 $\rho$，使
$$
                    \lambda_e=c_e\cdot\rho,
       \qquad c_e\in\mathbb Z^s,\quad\|c_e\|\le e^M .               \tag{2}
$$
$M=m^{o(1)}$，可以取 $G=m^{o(1)}$ 超过 $M+b+s+\ln m$ 的每个固定次幂。若原横坐标是亚幂位有理数，可取 $\rho=(1)$，$b$ 仅依赖 $\delta$。一般情形可令所有 $\lambda_e<2$。

这里的误差以最小弦高为单位。即使真值相差许多数量级，各层所得的精度也是同一个绝对精度。

<a id="s2"></a>

## 2　不平均三元组

只用 [2256 第 2 节](2256_many_matchings_at_separated_reading_scales.md#s2) 每层的一组三元组，令 $z_i$ 为其真实弦高的绝对值。把符号改成使真值为正。只抽这三个点的恢复树，两个完整名单的各自边际上界对这一个三元组仍成立。所得插值差与真值的误差至多 $\exp(m^{o(1)})\tau$。

若横坐标是有理数，一起清分母后把两读数都乘适当符号，(1) 中的 $\lambda_e$ 就是正整数公分母。一般时用 [2256 第 3 节](2256_many_matchings_at_separated_reading_scales.md#s3) 的分母档 $[2^j,2^{j+1})$，取 $\lambda_e=2^{-j}|D|$。共同表 $\rho$ 存所有分母单项式乘各个占用档的 $2^{-j}$，故 (2) 成立。所有可能的放大倍数、误差系数与共同表长度在取晚层前均有统一估计。先取 $G$，再用至少 $4G$ 的间隔取晚层，便得 (1) 的误差和所需间隔。

按 [2256 第 4 节](2256_many_matchings_at_separated_reading_scales.md#s4) 复制、取匹配。每选一对复制件就固定一份能产生它们的成功树。全部边仍指向同一真值。若层数超过 $m$，保留任意 $m$ 层即可。
