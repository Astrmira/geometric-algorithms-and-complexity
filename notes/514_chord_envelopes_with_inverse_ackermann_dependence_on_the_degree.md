# 514　代数弧的弦下包络只需付次数的反 Ackermann 因子

2026-12-18 · [English proof](#english) · [加法合并](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#add) · [幂区间上的比较](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#active) · [代数弧](513_linear_lower_envelopes_of_chords_on_algebraic_curves.md#main)

<a id="main"></a>

## 1　按次数计费

沿用 [326 式 (1)](326_balanced_groups_and_unavoidable_envelope_switches.md#main) 的归一化 $\alpha(z)$，记 $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$。

**定理 1。** 总次数至多 $D$ 的非零实多项式零集中的同一张连续严格凸函数图，上面任意 $n\ge1$ 条弦的下包络复杂度满足
$$
                     O\big(n\mathcal A(\min(n,D))\big).            \tag{1}
$$
常数绝对。对 [511](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#main) 的幂区间，相应的界为 $O(n\mathcal A(\min(n,T)))$。

这里只需 $\mathcal A(z^{O(1)})=O(\mathcal A(z))$，$z\ge 2$。若 $A_i(3)\ge z$，则 $A_{i+1}(3)=A_i(4)=A_{i-1}(A_i(3))$。当 $i\ge 3$ 时这至少为 $2^z$，足以覆盖任何固定多项式的大参数部分。其余有限范围调整常数即可。

下包络按横坐标顺序读严格获胜者，相邻同号合并。该字是三阶 Davenport–Schinzel 序列，因为 $ababa$ 的中间三处要求在公共定义域内两次翻转。由 [347 定理 3](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#add)，字母分成 $g$ 组，逐组取子序列并合并相邻同号，所得长度为 $C_j$，则原长度至多
$$
                         \sum_j C_j+O(n\mathcal A(g)).              \tag{2}
$$
删去其他组时，原组内的严格见证都在，故单组包络的长度控制 $C_j$。端点、空隙、合并时略去的同号分隔额外只需 $O(n)$。由一般三阶界始终可取 $O(n\mathcal A(n))$。

<a id="phase"></a>

## 2　每条长弦只换一次计费端

沿用 511 的 $q=p+2,\ \delta=1+1/T$。短弦的全部费用为 $O(n)$。只取 $b/a>\delta^2$ 的长弦，$A,B$ 仍为当前在场长弦中最晚的起点与最早的终点。给每条长弦在自己的区间上分配两个可能的标记。

| 条件 | 用起点标记的区间 | 其余区间 |
| --- | --- | --- |
| $q>1$ | $t<2a$ | 用终点 |
| $q<0$ | $t\le b/2$ | 用终点 |
| $0<q<1$ | $a^q\ge t b^{q-1}$ | 用终点 |

每条弦只有两个连续阶段，允许有空段。由 [511 §4](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#active)，获胜时**指定的那一端**必满足
$$
     a\ge 4^{-T} A\quad\text{或相应地}\quad b\le 4^T B .           \tag{3}
$$
第三行中，指定项至少为两项和的一半，所以最大值至少为 $c\max(A^q,tB^{q-1})$、至多为指定项的 $4c$ 倍，确实给出 (3)。

以弦及其阶段为字母，仍为三阶，因同一弦的两个阶段区间开部不交。分组键为指定端的种类及其 $\delta$ 进档号模
$$
                         h=3+\left\lceil T\log 4/\log\delta\right\rceil .
$$
有 $2h=O(T^2)$ 个可能的组。不同档若同余，其中任取两个数的大者与小者的比严格超过 $4^T$。

<a id="piece"></a>

## 3　同组内按预先算好的包络片重命名

按起点和终点分别建表。每张表中，每一个**完整档号**各自取其中原长弦的完整包络，不裁掉另一阶段。组内弦经过公共竖线，故两张表的仿射片合计 $O(n)$，见 [511 §3](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#short)。

固定一个模数组。给每次出现选一个避开分点的严格见证，把它改写为相应表、相应档上包含见证的那一片的编号。合并相邻相同编号。编号确定弦，固定组也确定阶段，故改写后长度至少为原来该组的压缩长度。

改写后的字不含 $uvuv$。同档的两个片内部不交。异档若有这种次序，两条原弦在中间两处都在场。起点组中，起点较小者获胜时较大的起点也在场，违背 (3)。终点组中，终点较大者获胜时较小的终点也在场，同样矛盾。用二阶界，所有组压缩长度总和为 $O(n)$。代入 (2)，再并入短弦，得幂区间结论。

最后按 [512 定理 1](512_power_intervals_and_the_two_logarithmic_exceptions_on_algebraic_graphs.md#main) 分段。两端在同一开段内的弦合成一组，各段只需相加，$T\le (D+1)^{O(1)}$，二阶导数比有界时直接用 510。其余弦按所跨的一个分点各列一组，包络长度之和线性。用 (2) 合并 $(D+1)^{O(1)}$ 组，得 (1)。退化按 [510 §5](510_linear_lower_envelopes_of_parabola_chords.md#limits) 保持严格见证处理。$\square$

[有理数核验](../experiments/verify_power_chord_lists.py)复算 252 份表，在 4,211 份非空在场名单上比较 31,551 个位置，其中 12,726 个在生成名单的原间隔之外。还按本篇指定的阶段分别检查了 14,983 个起点见证与 19,108 个终点见证。式 (2) 和任意次数结论由证明给出。

<a id="english"></a>

## English proof

### Dependence on the algebraic degree

**Theorem.** For $n\ge 1$ chords of one continuous strictly convex graph on the zero set of a nonzero real polynomial of total degree at most $D$, the lower envelope has complexity $O(n\mathcal A(\min(n,D)))$ with an absolute constant. Here $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$ as in [326](326_balanced_groups_and_unavoidable_envelope_switches.md#english). The power hypothesis of [511](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#english) gives the same statement with $T$ in place of $D$.

For this normalization $\mathcal A(z^{O(1)})=O(\mathcal A(z))$. Indeed if $A_i(3)\ge z$ and $i\ge 3$, then $A_{i+1}(3)=A_i(4)=A_{i-1}(A_i(3))\ge 2^z$. Bounded cases cost a constant.

Read strict envelope winners in order and compress adjacent repetitions. The resulting word has order three, since the middle three positions of $ababa$ require two changes in the order of two affine functions on their common domain. Endpoints and gaps add $O(n)$, and the ordinary bound is $O(n\mathcal A(n))$. If the alphabet splits into $g$ groups and the compressed restrictions have lengths $C_j$, [347](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#english) bounds the word length by
$$
                   \sum_j C_j+O(n\mathcal A(g)).
$$
Strict witnesses in a group survive deletion of all other groups.

**Phases.** In the notation of 511, use $q=p+2,\ \delta=1+1/T$. Short chords cost $O(n)$. For the remaining chords $b/a>\delta^2$, denote the latest active start and the earliest active finish by $A,B$. Specify the start of a chord on the following part of its domain and its finish on the rest.
$$
    t<2a\quad(q>1),\qquad t\le b/2\quad(q<0),\qquad
                  a^q\ge t b^{q-1}\quad(0<q<1).
$$
These are consecutive phases. Whenever a chord wins, its specified endpoint satisfies $a\ge 4^{-T}A$ for a start or $b\le 4^TB$ for a finish. This follows directly from the three estimates of 511. In the last case the negated winning height is at least $c\max(A^q,t B^{q-1})$ and at most $4c$ times the designated term.

Use a chord and its phase as a letter. The word still has order three and at most $2n$ letters. Group by endpoint type and index of its multiplicative bin modulo $h=3+\lceil T\log 4/\log\delta\rceil$. There are $O(T^2)$ groups. Endpoints in distinct bins of equal residue are separated by a factor greater than $4^T$.

**Piece identifiers.** For each endpoint type and each individual bin, precompute the envelope of its original long chords on their full domains. All chords in a bin span a common abscissa, so both tables together have $O(n)$ affine pieces by 511. In one residue group, take strict witnesses off all breakpoints and rename each occurrence by its piece identifier in the corresponding table and bin. Compress adjacent repetitions. The result bounds the compressed restriction from above, since the identifier and endpoint type determine the phased chord.

No $uvuv$ is possible. Pieces in the same bin have disjoint interiors. For different bins, both original chords are active at both middle witnesses. A winning smaller start in the presence of the larger start, or a winning larger finish in the presence of the smaller finish, violates the designated estimate. The order-two bound gives total compressed length $O(n)$ over all groups. The additive estimate above gives $O(n\mathcal A(T))$, including the short chords after a final merge.

Use [512](512_power_intervals_and_the_two_logarithmic_exceptions_on_algebraic_graphs.md#english) to split the graph. All chords internal to individual open pieces form one group with disjoint contributions, where $T\le(D+1)^{O(1)}$ or the second derivative ratio is bounded. Group each remaining chord by a split point it spans. These groups have linear total envelope size. Apply the additive estimate to the $(D+1)^{O(1)}$ groups. The strict-witness argument of [510](510_linear_lower_envelopes_of_parabola_chords.md#english) handles degeneracies. $\square$

The [rational check](../experiments/verify_power_chord_lists.py) makes 31,551 comparisons on 4,211 nonempty lists from 252 inputs, including 12,726 positions outside the original gaps. It also checks 14,983 start witnesses and 19,108 finish witnesses for the designated phases.
