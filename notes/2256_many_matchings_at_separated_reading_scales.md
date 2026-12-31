# 2256　短横坐标达到 $5/4$ 就能让两个位置各读一个数来区分许多刻度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md) · [2255](2255_two_marginals_of_a_binary_interpolation_tree.md) · [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md) · [有限核验](../experiments/handbook_20261223/early_batches_marginals_and_torus_decoding.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只保留位置和刻度

假设 [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 的短横坐标输入达到 $5/4$。沿该文的参数 $m$，任给固定 $\delta>0$，就有如下数据。

* 两边各 $N=m^{O_\delta(1)}$ 个位置，每个位置 $p$ 存一个实向量 $Y_p$，维数 $b=m^{o(1)}$。
* 有至少 $m^{1-o(1)}$ 层，每层有一个二部匹配，至少 $Nm^{-\delta}$ 条边。边 $pq$ 各给两个整向量 $a_e,b_e$，范数至多 $e^M$，$M=m^{o(1)}$。
* 第 $i$ 层有 $0<l_i\le u_i$，且
$$
            l_{i+1}\ge e^g u_i,\qquad
            l_i\le|a_e\cdot Y_p-b_e\cdot Y_q|\le u_i .             \tag{1}
$$
这里 $g=m^{o(1)}$，可以使 $g$ 大于 $M+b+\log m$ 的每个固定次幂。若横坐标本身为亚幂位有理数，$b$ 可取为只依赖 $\delta$ 的常数。

这是必要条件。它把早段与晚段、点与行的关系消去，只留下 [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md#main) 一类读数。若能对这样的匹配总边数证出 $Nm^{o(1)}$ 上界，就能排除短横坐标的 $5/4$。一般的平面输入仍不在假设中。

<a id="s2"></a>

## 2　每个刻度给出一份二部概率

用 [2255](2255_two_marginals_of_a_binary_interpolation_tree.md#s1)，取 $\epsilon<\delta/6$，固定相应深度 $d$。删去失败概率超过一半的根点，余下 $m^{5-o(1)}$ 个点记为 $U$。对每个根点只抽成功的树，一侧的完整名单有概率上界 $2m^\epsilon\pi_\alpha$。

对这个 $U$ 用 [1929 第 4 节](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#early)，其中间隔参数 $g_0=m^{o(1)}$ 稍后选定。第 $i$ 层取所有该文保证的三元组，弦高落在 $[h_i,B_i]$。每层在每点至多使用 $m^{o(1)}$ 条行，每行至多 $m^{1+o(1)}$ 点，故每层三元组至多 $m^{7+o(1)}$ 个，合计至少 $m^{8-o(1)}$ 个。只须用层数至少 $m^{1-o(1)}$ 这一结论。

在一层内任取一个这样的三元组。三点各自独立取成功树，按弦高公式合并三个插值。把来自左边的全部项放在一个位置，把来自右边的全部项变号后放在另一个位置。位置标号只是三个根分别给出的有序名单的拼接。叶行的两个预存纵坐标由行名确定。记两边线性形式为 $s,t$，则
$$
                         h_i/2\le|s-t|\le2 B_i                    \tag{2}
$$
只要 $g_0$ 足够大。因为弦高的误差至多 $\exp(m^{o(1)})\tau$，且 $h_i\ge e^{g_0}\tau$。在每一侧，对该侧三个参考分布的乘积 $\Pi$，任何位置 $\alpha$ 的边际概率至多 $8m^{3\epsilon}\Pi_\alpha$。两侧可以有任意相关性。

<a id="s3"></a>

## 3　每个位置预存的数与一同清除的分母

每个位置涉及 $6\cdot2^{d-1}$ 个真实纵坐标，允许重复。所有可能读数对的系数都能用同一个非零分母清除，这个分母可以**逐对**选择。具体说，对一条边，令
$$
                         s=P(Y)/D,\qquad t=Q(Y')/D .
$$
$P,Q$ 分别线性于两端的真实纵坐标，系数和 $D$ 都是公共参数的整系数多项式，有界次，位数 $m^{o(1)}$。这是因为每次插值由三个横坐标用固定次四则运算给出，每棵树的大小有界。若原横坐标为亚幂位有理数，直接清除各自有理分母，$1\le |D|\le\exp(m^{o(1)})$ 即可，不需增加维数。

一般情形下，实际 $D$ 未必有绝对下界。由 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) 应用于公共参数的有界次单项式表，全部可能的 $|D|$ 只落在 $m^{o(1)}$ 个二进档。确实，每隔一个非空档取值便给出倍增列。对于每个占用档 $[2^j,2^{j+1})$，在每个位置存该位置各真实纵坐标乘各所需单项式再乘 $2^{-j}$ 的数。于是两端可以各用整系数读出 $2^{-j}P,2^{-j}Q$，(2) 中的差的绝对值只放大 $[1,2)$ 倍。此处 $j$ 可以任意大，模型没有限制位置上实数的大小。

这些维数、位长和误差倍率的对数都可在抽取晚层之前用全部可能的插值与三点统一估计，记其共同上界连同 $\log m$ 为 $D_0=m^{o(1)}$。取 $g=m^{o(1)}$ 超过 $D_0$ 的每个固定次幂，再取 $g_0=4g$ 即可，(2) 变为 (1)。

<a id="s4"></a>

## 4　从概率到匹配

每侧可能位置数至多 $m^{C_d}$。取 $T=\lceil m^{C_d+1}\rceil$，把每个位置 $\alpha$ 复制 $\lceil T\Pi_\alpha\rceil$ 次，少的一侧补空位置，得到 $T\le N\le 2T$。每份概率在对应复制件间均分，边上的版本仍按原样。逐层得到总重一的二部边表，每个顶点负载至多 $8m^{3\epsilon}/T$。每取一条正权边删去它的两个端点，删去的总权至多 $16m^{3\epsilon}/T$，故可取至少 $T/(16m^{3\epsilon})\ge Nm^{-\delta}$ 条。各层共用同一套复制件，完成证明。
