# 2243　每个点各带一张私表，仍能把局部平衡式中的读数合到一张表

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2231](2231_pruning_local_directions_in_block_design_matrices.md) · [2232](2232_a_common_coefficient_table_with_unknown_vertex_scalings.md) · [有限核验](../experiments/handbook_20261223/private_balance_tables_and_additive_energy_of_ratios.py)

<a id="main"></a>

<a id="s1"></a>

## 1　读数本身也能换方向

设有 $m^{a+o(1)}$ 个标号、$m^{2a+o(1)}$ 条记录，$a>0$ 固定。每条记录 $e$ 含至多 $s$ 个不同标号，$s\le m^{o(1)}$，每对不同标号同现至多 $m^{o(1)}$ 次。给每个标号 $p$ 一张独立的任意实向量表
$$
             v_{p,1},\ldots,v_{p,k_p}\in\mathbb R^d,\qquad
             k_p\le m^{o(1)}.
$$
$d$ 固定。记录中每个标号分别给出非零向量
$$
 V_{ep}=\sum_j n_{ep,j}v_{p,j},\qquad
 n_{ep,j}\in\mathbb Z,\quad \sum_j|n_{ep,j}|\le\exp(m^{\rho+o(1)}).
$$
可在看见所有数据后选择系数。设 $0\le\rho<1-a$，$0\le\theta<1$，$0<h\le\exp(-m^{1-o(1)})$，
$r=h\exp(m^\theta)$。只假定
$$
     \bigg\|\sum_{p\in e} V_{ep}\bigg\|_\infty
                       \le r\max_{p\in e}\|V_{ep}\|_\infty .          \tag{1}
$$
每条记录内各项绝对大小之比不设上界。

**定理。** 给定 $0\le\gamma<1$ 及 $\max(\theta,a+\rho,\gamma)<\theta'<1$。可留下 $m^{2a+o(1)}$ 条记录，另给一张长度 $m^{o(1)}$ 的共同实数表。在每条余记录中，凡
$$
           \|V_{ep}\|_\infty\ge e^{-m^\gamma}
                                \max_{q\in e}\|V_{eq}\|_\infty       \tag{2}
$$
的项，$[V_{ep}]$ 都能由此表的整数线性组合组成的齐次向量读出。系数绝对值和的对数至多 $m^{a+\rho+o(1)}$，射影正弦误差至多 $h\exp(m^{\theta'})$。达到最大值的项至少用到 $m^{a+o(1)}$ 个不同标号。

特别地，$V_{ep}$ 可以取 $c_{ep}P_p$，其中 $P_p$ 是任意固定向量，$c_{ep}$ 从每个 $p$ 自己的数表整数线性读出。[2232](2232_a_common_coefficient_table_with_unknown_vertex_scalings.md) 只给每个点一个任意比例，其他参数共用。这里所有私表之间都不必有任何关系。

<a id="s2"></a>

## 2　只看最大的两项

在每个 $p$ 单独对各分量用 [2232 第二节](2232_a_common_coefficient_table_with_unknown_vertex_scalings.md#s2) 的整数行体积估计。结果是
$\ln\|V_{ep}\|_\infty$ 的值落在至多 $m^{o(1)}$ 个长度 $m^{\rho+o(1)}$ 的区间内。因为可在最大分量上作估计，向量表不必非退化。

记 $b_e=\ln\max_{p\in e}\|V_{ep}\|_\infty$，选
$\rho<\gamma'<\theta'$。按半开区间
$$
             [j m^{\gamma'},(j+1)m^{\gamma'}),\qquad j\in\mathbb Z
$$
给所有记录编号。任取一项最大项，再取余项中的最大者。由 (1)，后者至少为前者的 $1/(2s)$。每个标号能作为这两者之一的编号数至多 $m^{o(1)}$。记在编号 $j$ 的这两项出现过的标号数为 $n_j$，记录数为 $M_j$。于是
$$
       M_j\le m^{o(1)} n_j^2,\qquad
       \sum_j n_j\le m^{a+o(1)},\qquad \sum_j M_j=m^{2a+o(1)}.
$$
取 $M_j/n_j$ 最大的一组，必有 $M_j/n_j\ge m^{a-o(1)}$，故 $M_j=m^{2a+o(1)}$。把这一组的所有向量同时乘 $\exp(-j m^{\gamma'})$。私表也作此变换。此后每条记录的最大模在 $[1,\exp(m^{\gamma'})]$ 内。小项全部保留在方程中。

<a id="s3"></a>

## 3　一次整数消元

把 $n_{ep,j}$ 写成矩阵，按标号分列块，未用块填零。用 [2231 第一节](2231_pruning_local_directions_in_block_design_matrices.md#s1) 及该篇第四节保留至少一半记录。这里允许 $s=m^{o(1)}$，因为用 $b=\lfloor M_j/(2n\max k_p)\rfloor$ 时，$n$ 是所有标号数，$b=m^{a+o(1)}$，秩亏上界 $Ls\sum k_p/b$ 仍为 $m^{o(1)}$，$L$ 为共现上界。剩下的矩阵里，每条单块行，即只保留一个非零块的行，都能由整行基和额外 $m^{o(1)}$ 条单块行线性表示。系数有共同整数分母，分子和分母的绝对值至多 $\exp(m^{a+\rho+o(1)})$。

矩阵每列放相应私表向量。完整行给出的向量由 (1) 至多为 $r\exp(m^{\gamma'})$。只公布额外单块行给出的 $d$ 维向量。计算任一余单块行时，用上述展开并把整行基部分设成零。按行数及系数界，得到 $V_{ep}$ 的误差至多
$$
                    r\exp(m^{\gamma'}+m^{a+\rho+o(1)}).
$$
若 (2) 成立，向量模至少为 $\exp(-m^\gamma)$，所以改看射影方向仍有要求的精度。最后约掉共同分母。任一标号因共现限制至多在 $m^{a+o(1)}$ 条记录中出现，故最大项用到的标号数也够。证毕。
