# 2257　区分许多刻度，会同时给出长字母的两位置读法和无法消去的低次费用

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2256](2256_many_matchings_at_separated_reading_scales.md) · [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md) · [2166](2166_deducting_integer_relations_common_to_all_scales.md) · [有限核验](../experiments/handbook_20261223/early_batches_marginals_and_torus_decoding.py)

<a id="main"></a>

<a id="s1"></a>

## 1　每个位置存模一的向量

取 [2256](2256_many_matchings_at_separated_reading_scales.md#s1) 的数据，固定 $0<\delta<1/4$，只取 $k=m^{1-o(1)}$ 层，$k\le m$。按区间从小到大编号，即 $l_{i+1}\ge e^g u_i$。取正整数 $H$ 使
$$
                 M+\log(bm)=o(H),\qquad H=o(g),
                 \qquad B=2^H .
$$
有一张编码表，消息是 $x\in\{0,\ldots,B-1\}^k$，每个位置只需 $O(bH)$ 位。对每个 $i$，有至少 $Nm^{-\delta}/2$ 对互不相交的位置，已知 $x_1,\ldots,x_{i-1}$ 时，任一对都能无误读出 $x_i$。允许读法依赖位置对和编号。每个位置只须按照下式保存一个向量的近似值
$$
             C_p(x)=Y_p\sum_{i=1}^k t_i x_i \pmod{\mathbb Z^b}.
$$
这里的 $t_i$ 与全部位置共同使用。

**证明。** 设一条边的实差为 $D_e$。在 $[0,1/l_i]$ 均匀抽 $t_i$。对每个 $1\le r<B$，有
$$
      \Pr\big(\|r t_iD_e\|_{\mathbb R/\mathbb Z}<1/(16B)\big)
              \le 1/(4B)
$$
因为 $|rD_e|/l_i\ge1$，用整周期覆盖即可。对 $r$ 作并，再对匹配取平均，可固定一个 $t_i$ 使至少半数边的 $B$ 个候选值两两间隔至少 $1/(16B)$。

在保留边上，用两端的整系数读出 $a_e\cdot C_p-b_e\cdot C_q$。减掉已知前缀的贡献后，后续字母总误差至多
$$
            B\sum_{j>i} u_i/l_j\le B/(e^g-1)<1/(128B).
$$
每个分量在圆上按 $B^{-3}$ 的步长舍入，读出误差至多 $2\sqrt b e^M B^{-3}<1/(128B)$。取最近候选即可。每个位置用 $3bH$ 位。整数系数保证模一读出良定义，实常数与最近候选规则可在固定消息长度下制成有限译码表。

这里不能直接套 [1908](1908_two_queries_to_vector_symbols_with_the_entire_suffix_known.md#main) 的域上线性结论。编码的取模和有限位舍入均须计入，前缀已知也不使这两步消失。

<a id="s2"></a>

## 2　若按格费用计数，至少哪一项必须很大

在每个位置上，对一个整系数列 $a$ 取 $u_j=a^{\otimes j}$，放进该位置在第 $j$ 级的独立坐标块。第零级为公共的一维。映射 $A_j$ 用该块的 $Y_p$ 在一个因子上作收缩，$j=1$ 时再跨块求和。于是
$$
               A_j u_j=(a\cdot Y_p)u_{j-1}.
$$
固定截断阶数 $d$，每个位置每一级的张成维数至多 $b^d=m^{o(1)}$，列长对数至多 $dM$。用 $[l_i e^{-g/2},u_i]$ 作 [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md#s1) 的不交区间，间隔参数取 $g/2$。取位置总数 $n=2N$，$Q=n^{1/d}$，$t_j=Q^j/n$，此处的 $t_j$ 专指抽样比例。令 $B_{i,j}$ 为按 [2166](2166_deducting_integer_relations_common_to_all_scales.md#s1) 的任一许可方案先扣除后的低次费用差。

对任意固定 $0<\eta<1-\delta$，固定充分大的 $d$ 使 $Q\le m^\eta$。无论怎样预先扣除，均有
$$
          \sum_{j=2}^d t_j^{-1}\sum_{i=1}^k B_{i,j}
                     \ \ge\ n m^{1-\delta-\eta-o(1)} .             \tag{1}
$$
直接将至少 $knm^{-\delta}$ 个匹配端点代入计数式，维数项 $n m^{o(1)}$ 可吸收。故必有一个固定级别在子列上满足
$$
      \frac1k\sum_{i=1}^k \frac{B_{i,j}}{t_j n}\ge
                      m^{-\delta-\eta-o(1)} .
$$
这同时给出两条可检验的必要条件。前者容许位置上存任意大实数并只取有限位，后者要求即使扣去静态关系仍有大量费用反复出现。两者均未排除 [2256](2256_many_matchings_at_separated_reading_scales.md) 的数据。
