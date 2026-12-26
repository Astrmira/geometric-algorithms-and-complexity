# 1732　射影整数像接近维数门槛时，分母对数的差集与能量必须同时很大

2026-12-26 UTC · 手册第 2 问 · [上一门槛](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#main) · [交替链](1731_displacement_support_energy_and_distinct_shifts_in_alternating_chains.md#main) · [有限核对](../experiments/handbook_20261223/denominator_walk_energy.py) · [English proof](#english)

<a id="main"></a>

## 1　两个方向的限制

用 [1730](1730_spatial_mixing_of_projective_denominators_and_original_weak_nets.md#main) 的有限支撑概率、表示和质量至多 $R^{-\delta}$ 的例外。下文允许任意高度 $H\ge1$，取
$$
  V=\lceil\log_2(32RqH)\rceil,\quad
  \mathcal D=\{\lfloor\log_2 |d_p|/V\rfloor:p\text{ 可用}\},
                 \quad n=\sqrt R/V .
$$
不要求空间混合，也不限制横距。$S_k,E_k$ 分别记 $\mathcal D$ 中 $k$ 项交替和的取值个数、两个有序 $k$ 项和相等的解数。[1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) 给 $|\mathcal D|=O(q)$。

**定理 1。** 若 $f(\mu,R)\ge R^{3/2-o(1)}$，则沿这列输入有下表各式，$\lessapprox$ 略去 $R^{o(1)}$。因此只要把任一式中的左端提高到比右端多一个固定正幂 $R^\epsilon$，就有 $f(\mu,R)=O(R^{3/2-c})$，其中 $c>0$。

| 项数 | 交替和支撑限制 | 加法能量限制 |
|---:|---|---|
| $2$ | $n^4\lessapprox q^{17/2}S_2$ | $n^9\lessapprox q^{20}E_2$，$n^{40}\lessapprox q^{96}E_2$ |
| $3$ | $n^{10}\lessapprox q^{23}S_3$ | $n^{34}\lessapprox q^{159/2}E_3$ |
| $4$ | $n^{18}\lessapprox q^{85/2}S_4$ | $n^{26}\lessapprox q^{58}E_4$ |

特别地，$V=R^{o(1)}$ 时下列各行单独就足以使全部凸集的弱网有幂次节省，均假定 $q\le R^{\beta-\epsilon}$，$\epsilon>0$ 固定。

| 分母对数分组的条件 | 维数指数 $\beta$ |
|---|---:|
| $|\mathcal D-\mathcal D|\le q R^{o(1)}$ | $4/19$ |
| $E_2\le q^2 R^{o(1)}$ | $9/44$ |
| 任意两个三项和相等必同多重集 | $51/236$ |
| 任意两个四项和相等必同多重集 | $21/94$ |

第一行包括组号落在长度 $qR^{o(1)}$ 的任一等差数列中。第二行包括所有 Sidon 组号集。若 $\mathcal D$ 是 $B_k$ 集，固定 $k\ge2$，更一般地有必要条件
$$
                 n\lessapprox q^{2+4(k+1)/(k(4k+5))}.              \tag{1}
$$
因而若对每个固定 $k$ 最终都有这一唯一性，$V=R^{o(1)}$ 时可用到 $q\le R^{1/4-\epsilon}$。这里要求的是**分组后的整数**具有相应性质。

**定理 2。** 若 $V=R^{o(1)}$ 且 $q=R^{44/217+o(1)}$，仍需 $R^{3/2-o(1)}$ 个网点，则
$$
\begin{array}{c|ccc}
 k & 2 & 3 & 4\\ \hline
 \log_q S_k\ \ge &15/11&73/44&83/44\\
 \log_q E_k\ \ge &29/11&191/44&269/44
\end{array}                                                        \tag{2}
$$
各项均允许减去 $o(1)$。这两个下界来自同一个交替链。以 $\log q$ 为熵单位，它的前 $k$ 个移位联合熵为 $k+o(1)$，相应交替和的熵恰为上表支撑一行的数加 $o(1)$。这里没有断言移位串在全集上均匀。

## 2　取出同一张图

只需考虑 $q\le R^{1/4}$ 且 $n$ 至少为 $R$ 的一个固定正幂的子列，其余所需不等式平凡。由 [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) 抽取 $m=R^{1/2+o(1)}$ 的有序表。按 [1729，第 2 节](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#main) 进入 [1726](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 的后段，用上面的 $V$ 分组，再按组大小、行组交大小分档。这里只做第 2 节的取块，不用该篇的集中定理。所需条件是 $q=o(m^{1-\epsilon'})$ 对某个固定 $\epsilon'>0$ 成立，以便舍弃各组单点和分组关联界的一次项，这里满足。

所取 $b\ll q$ 个组的行组交至多有 $2s$ 个位置，$m/s\gtrapprox\sqrt b$。按 [1722，第 3 节](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#main) 取块，前驱数用 $m^{o(1)}$ 趋于无穷得足够快，等价于让该节固定的 $\epsilon'$ 充分慢地趋于零。后段每个点在长 $O(\log m)$ 的对数高度窗口至多有 $m^{o(1)}$ 次出现。故跳过长 $20V$ 窗口的代价至多为 $R^{o(1)} V$，即使 $V$ 很大也成立。于是得到 [1731](1731_displacement_support_energy_and_distinct_shifts_in_alternating_chains.md#main) 的标号和图，参数满足
$$
       N\gtrapprox n,\qquad t\gtrapprox\sqrt b,\qquad
       M\ll q^2,\qquad P=Nt .                                      \tag{3}
$$
移位来自所取组号的同一平移。交替和数和能量不因平移而变，且不超过原 $\mathcal D$ 的相应值。

在 1731 的 (1) 第一式中用 $t\gtrapprox\sqrt b$，得
$$
 n^{k^2+k-2}\lessapprox q^{2(k^2+k-2)} b^{(k^2-3)/2} S_k .
$$
在该篇 (1) 第二式中取 $k=2$，$b$ 的指数恰好抵消，得 $n^9\lessapprox q^{20}E_2$。在其 (2) 中分别取 $k=2,3,4$，$b$ 的指数依次为 $14,19/2,4$。这就给出定理 1 的表。若 $(1)$ 所需的唯一性成立，1731 定理 2 给
$$
            n\sqrt b\lessapprox q^{2+2/k},\qquad
            n^{3k+3}\lessapprox q^{6k+8} b^{(k+2)/2}.
$$
将第一式取 $k+2$ 次幂乘入第二式即可消去 $b$，得到 (1)。

## 3　临界情形

定理 2 中 $n=q^{217/88+o(1)}$。由 [1723](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#main) 的 $N^{44}t^{39}\ll q^{90}b^{38}$ 及 (3)，强制 $b=q^{1+o(1)}, t=q^{1/2+o(1)}, N=q^{217/88+o(1)}$。代入定理 1 的表得 (2)。

为看清同一个链，在 1731 的记号下用 $\log q$ 为单位。均匀取边，$m_0=\log_q M\le2+o(1)$，$l=1+o(1)$，$a\ge217/88-o(1)$，$J=261/88+o(1)$。由 1723 定理 1，$5a+39J\le45m_0+38l$，故这些上、下界同时取等到 $o(1)$，$c=3/88+o(1)$。对 $k=2,3,4$，1731 的 (6) 和其证明中
$$
        h_k\le m_0-(6-k)(a-m_0)+(40-k^2-2k)c+2e_k,\qquad e_k\le kc
$$
给出的两端相等到 $o(1)$。故位移熵如表所示且 $e_k=kc+o(1)$。由该篇 (3)，移位串熵为 $k+o(1)$。$\square$

这些算术条件与 [1730](1730_spatial_mixing_of_projective_denominators_and_original_weak_nets.md#main) 的空间限制可同时要求。对不带表示假设的输入，仍用 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。

<a id="english"></a>

# Additive constraints on projective denominators near the dimension threshold

Use the finite planar probability, representation and exceptions of mass at most $R^{-\delta}$ in [1730](1730_spatial_mixing_of_projective_denominators_and_original_weak_nets.md#english). Here allow any height $H\ge1$ and put
$$
  V=\lceil\log_2(32RqH)\rceil,\quad
  \mathcal D=\{\lfloor\log_2 |d_p|/V\rfloor:p\text{ available}\},
                  \qquad n=\sqrt R/V .
$$
There is no spatial mixing or abscissa span hypothesis. Write $S_k$ for the number of values of an alternating $k$-term sum in $\mathcal D$, and $E_k$ for the number of equal pairs of ordered $k$-term positive sums. By [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) we have $|\mathcal D|=O(q)$.

**Theorem 1.** If $f(\mu,R)\ge R^{3/2-o(1)}$ the following inequalities hold, up to $R^{o(1)}$ factors. Consequently exceeding any right side by a fixed power of $R$ implies $f(\mu,R)=O(R^{3/2-c})$ for some $c>0$.

| Terms | Support | Energy |
|---:|---|---|
| $2$ | $n^4\lessapprox q^{17/2} S_2$ | $n^9\lessapprox q^{20} E_2$ and $n^{40}\lessapprox q^{96}E_2$ |
| $3$ | $n^{10}\lessapprox q^{23} S_3$ | $n^{34}\lessapprox q^{159/2} E_3$ |
| $4$ | $n^{18}\lessapprox q^{85/2} S_4$ | $n^{26}\lessapprox q^{58} E_4$ |

For $V=R^{o(1)}$ and $q\le R^{\beta-\epsilon}$ with fixed $\epsilon>0$, each of the following suffices separately for a power saving against all convex sets.

| Hypothesis on the integer bins | Exponent $\beta$ |
|---|---:|
| $|\mathcal D-\mathcal D|\le q R^{o(1)}$ | $4/19$ |
| $E_2\le q^2 R^{o(1)}$ | $9/44$ |
| Equal three-term sums require the same multiset | $51/236$ |
| Equal four-term sums require the same multiset | $21/94$ |

The first applies to bins in any arithmetic progression of length $qR^{o(1)}$. The second includes all Sidon sets of bins. More generally if $\mathcal D$ is a $B_k$ set with fixed $k\ge2$, the necessary condition is
$$
                 n\lessapprox q^{2+4(k+1)/(k(4k+5))}.              \tag{1}
$$
Thus if this uniqueness holds eventually for every fixed $k$, with $V=R^{o(1)}$, we can reach $q\le R^{1/4-\epsilon}$. These assumptions concern the integers after binning.

**Theorem 2.** Suppose $V=R^{o(1)}$, $q=R^{44/217+o(1)}$ and $f(\mu,R)\ge R^{3/2-o(1)}$. Up to $o(1)$ subtractions,
$$
\begin{array}{c|ccc}
 k & 2 & 3 & 4\\ \hline
 \log_q S_k\ \ge &15/11&73/44&83/44\\
 \log_q E_k\ \ge &29/11&191/44&269/44
\end{array}                                                        \tag{2}
$$
The same alternating chain witnesses these conditions. In units of $\log q$ its first $k$ shifts have joint entropy $k+o(1)$ and their alternating sum has entropy equal to the corresponding support entry up to $o(1)$. Uniformity on the whole set of strings is not asserted.

**Extracting the graph.** It suffices to consider subsequences with $q\le R^{1/4}$ and $n$ at least a fixed positive power of $R$, since the remaining inequalities are immediate. Extract the ordered table of [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) with $m=R^{1/2+o(1)}$. Follow the proof of (1) in [1729](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#english) on the later stage of [1726](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english), binning with the present $V$ and sorting by class size and row and class intersection size. Only this initial counting step is used. The linear incidence terms and the singleton classes are negligible since $q=o(m^{1-\epsilon'})$ for some fixed $\epsilon'>0$.

For the chosen $b\ll q$ groups, row and class intersections have at most $2s$ entries with $m/s\gtrapprox\sqrt b$. Use [1722, Section 3](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#english) with a sufficiently rapidly growing subpower number of predecessors, equivalently letting the fixed positive exponent there tend to zero slowly. For each point there are $m^{o(1)}$ later appearances in any log height window of length $O(\log m)$. Hence skipping a window of length $20V$ costs at most $R^{o(1)}V$ even for large $V$. This gives precisely the labels and graph of [1731](1731_displacement_support_energy_and_distinct_shifts_in_alternating_chains.md#english), with
$$
       N\gtrapprox n,\qquad t\gtrapprox\sqrt b,\qquad
       M\ll q^2,\qquad P=Nt .                                      \tag{3}
$$
The shifts belong to a common translate of the chosen bins. Translation preserves support sizes and energies, bounded by those of the original $\mathcal D$.

In the first inequality of 1731 (1) use $t\gtrapprox\sqrt b$ to get
$$
 n^{k^2+k-2}\lessapprox q^{2(k^2+k-2)} b^{(k^2-3)/2} S_k .
$$
In the second take $k=2$. The power of $b$ cancels, giving $n^9\lessapprox q^{20} E_2$. In 1731 (2) the powers of $b$ for $k=2,3,4$ are respectively $14,19/2,4$. This proves the first table. For a $B_k$ set, Theorem 2 of 1731 gives
$$
            n\sqrt b\lessapprox q^{2+2/k},\qquad
            n^{3k+3}\lessapprox q^{6k+8} b^{(k+2)/2}.
$$
Multiply the second by the $(k+2)$-nd power of the first to eliminate $b$ and obtain (1).

**At the threshold.** In Theorem 2 we have $n=q^{217/88+o(1)}$. By [1723](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#english), $N^{44}t^{39}\ll q^{90}b^{38}$, which together with (3) forces $b=q^{1+o(1)},t=q^{1/2+o(1)},N=q^{217/88+o(1)}$. Substitution in the first table proves (2).

For the chain, use the notation of 1731 in units of $\log q$. Under the uniform edge law $m_0=\log_q M\le2+o(1)$, $l=1+o(1)$, $a\ge217/88-o(1)$ and $J=261/88+o(1)$. By 1723, $5a+39J\le45m_0+38l$. All these bounds are tight up to $o(1)$, with $c=3/88+o(1)$. For $k=2,3,4$ the lower bound in 1731 (6) agrees up to $o(1)$ with the upper bound from the same proof
$$
        h_k\le m_0-(6-k)(a-m_0)+(40-k^2-2k)c+2e_k,\qquad e_k\le kc .
$$
Thus the displacement entropy is as claimed, and $e_k=kc+o(1)$. By 1731 (3) the string entropy is $k+o(1)$. $\square$

These arithmetic constraints may be imposed alongside [the spatial restrictions](1730_spatial_mixing_of_projective_denominators_and_original_weak_nets.md#english). The unrestricted upper bound remains [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).
