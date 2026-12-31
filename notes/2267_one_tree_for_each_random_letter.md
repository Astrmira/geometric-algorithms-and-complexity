# 2267　每个随机字母只用一棵树，还可以要求整张位置表少一批

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2255](2255_two_marginals_of_a_binary_interpolation_tree.md) · [2266](2266_systematic_and_zero_positions_in_one_modular_table.md) · [有限核验](../experiments/handbook_20261223/random_early_points_pinned_inputs_and_reversible_groups.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同时给出原表和两位置读法

假设短横坐标达到 $5/4$。固定 $0<\delta,\gamma,\eta<1$。有两个位置集合，各有 $N=m^{O_\delta(1)}$ 个位置，每个位置对应一份等长早行名单，长度 $2^{d-1}$，$d$ 只依赖 $\delta$。另有原点集合 $G$ 的位置。每个位置都存至多 $b=m^{o(1)}$ 个模 $p^3$ 的数，$p$ 为一个位数 $m^{o(1)}$ 且大于 $m$ 的每个固定次幂的素数。若横坐标是亚幂位有理数，$b$ 可取为只依赖 $\delta$ 的常数。

存在 $m^{5+o(1)}$ 个可选点。先指定至多 $m^{1-\gamma}$ 个原点位置或名单位置要求置零，再从可选点均匀无放回抽 $k\le m^{1-\gamma}$ 个。以至少 $1-k m^{-3+\eta+o(1)}$ 的概率，有 [2266](2266_systematic_and_zero_positions_in_one_modular_table.md#s1) 的同一张矩阵编码任意 $k$ 个字母。所抽位置各直接存自己的字母乘 $p^2$，预定的零位置照办。对每个字母，都可从下面这些集合中任选一份读出。

1. 在该点经过的任一条 $G$ 的行上，随便另取两个点。
2. 在两侧名单间至少有 $Nm^{-\delta}$ 条边组成一个匹配。其中任意一条边都能读出这个字母。每个端点按名单次序保存各叶行上所需的原点数据。重复出现的同一项存完全相同的数。

更准确地说，若一个名单位置被置零，名单中全部预存的原点数也都必须置零。这不会破坏结论。每条边按各自的两份整系数线性形式相减，舍入和模 $p$ 除法见 [2266](2266_systematic_and_zero_positions_in_one_modular_table.md)。抽样前已经可固定每个可选点的匹配和各读法。

<a id="s2"></a>

## 2　准备所有版本

用 [2255](2255_two_marginals_of_a_binary_interpolation_tree.md#s1) 取 $0<\epsilon<\delta/3$ 和固定深度 $d$。只留成功概率至少一半的根点。对任一个这种点，抽成功树时任一侧的名单概率至多为 $2m^\epsilon\pi_\alpha$。如今只用这一棵树。照 [2256 第 4 节](2256_many_matchings_at_separated_reading_scales.md#s4) 将每侧复制到共同大小，按权取匹配，仍能对每个根点得到所需的边数。每条边固定一份成功树。

在原点位置除真实纵坐标外，存 [2256 第 3 节](2256_many_matchings_at_separated_reading_scales.md#s3) 所需的单项式乘二进归一化因子再乘本点纵坐标的实数。共用一张单项式与因子表，把所有树及所有同行两点直接插值都包括进去。名单位置只取对应叶行的两个固定原点的上述实数，顺次拼接。所有读法均有 $|A Y-\lambda y_v|\le e^M\tau$，并具有 [2258 式 (2)](2258_many_pairs_recover_one_common_height.md#s1) 的倍数表示。树数为多项式量，固定深度下可取统一的 $M=m^{o(1)}$，还可计入读法的一范数。有理横坐标时只需真实纵坐标本身。

预定的零位置涉及的原点数至多 $O_d(m^{1-\gamma})$，只把它们交给 [2266](2266_systematic_and_zero_positions_in_one_modular_table.md) 的零位置要求，并把预算指数略减。该文的余集及素数可在给零位置之前确定，因为 [2264 第 2 节](2264_short_relations_on_a_random_sample_of_early_points.md#s2) 的删点对所有输入统一。[2266](2266_systematic_and_zero_positions_in_one_modular_table.md) 给原点编码，重复项直接复制，所有读法同时有效。

这比先按晚层抽一根弦多保留了原表的结构。现在只用一棵树，字母所在的点可以近乎均匀地选，名单中各项还有明确的重复规则。若把 $k$ 提到 $m$ 以上，或者要求抽样成功以后再任意改零位置，以上论证均未给出保证。
