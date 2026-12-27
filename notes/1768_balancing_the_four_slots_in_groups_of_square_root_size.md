# 1768　分组补齐四列，显式控制记录数的对数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [整数窄层](1767_integer_gram_shells_and_one_common_projection.md#main) · [补充律](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [直接时钟](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) · [English proof](#english)

<a id="main"></a>

沿用 1766 的自然对数参数及 1767 的 $K,L$。对每个充分大的 $n$，存在四个整数向量槽的表，主码 $b+c+z-a$ 区分 $S$ 条记录，每条有同样多个不同平移 $M$，八个读数各自的值数至多 $J$，满足
$$
 \begin{split}
 \ln M &= nD_0-2\ln n+O(1),\\
 4\ln J-\ln S &\le n\beta_G D_0+O(\sqrt n),\\
 n\ln n&\le\ln S\le \exp(O(\sqrt n)).
 \end{split}                                                        \tag{1}
$$
所有坐标绝对值小于 $S$。这里限制 $\ln S$ 的大小是为了下一步在数字位置上留出进位空间。

**证明。** 从 1767 的表出发，将记录数及每条平移数截到该篇 (1) 的下界向下取整。取
$$
 g=\lceil\sqrt n\rceil,\qquad m=\lceil\exp(nP_0/(3g))\rceil,\qquad
 T=\lceil\exp(nV_0)\rceil.
$$
每个正号槽轮流作特殊槽，各用 $g$ 个独立块。每块选 $i\in\{1,\ldots,m\}$ 及 $w\in\{0,1,2,3\}^m$，要求 $w_i\ge2$。特殊槽取 $w$，其余三槽及本块的唯一平移均取 $x=2\mathbf e_i$。本块主码 $w+x$ 唯一恢复 $i,w$。特殊槽原位与移后各至多 $4^m$ 种，其余各槽分别有 $m,1$ 种。每块记录数为 $m4^m/2$。

另用一个区间块，负号槽取 $-j$，其余三槽为零，$0\le j<T$。每条可用全部 $0,\ldots,T-1$ 为平移。主码为 $j$，负号槽原位与移后分别至多 $T,2T$ 种。全部块直接拼接。由于 $V_0>0$，平移数已满足 (1) 第一式。

记三个正号槽的初始原位预算依次为 $E_i=(K/L)^n,(K/L)^n,K^n$，初始移后预算与之相差因子 $y^{n/2}$。因
$$
               3g\ln m=nP_0+O(1),\qquad
               \ln T=2g\ln m-(n/2)\ln y+O(1),
$$
每槽取原位和移后较大的值数，四个上界可分别取为固定常数乘
$$
                         m^{3g}T,\qquad E_i\,4^{mg}m^{2g}
                                   \quad(i=1,2,3).                   \tag{2}
$$
设 $J_i$ 为这些常数倍向上取整，$J=\max J_i$。给每个槽各用一个新私有坐标，取 $\lfloor J/J_i\rfloor$ 种连续整数，平移在该处为零。主码分别读出各私有坐标，八个值数均至多 $J$。记录数增加的倍数至少为 $J^4/(16\prod J_i)$。故由 (2) 和初始记录数，
$$
\begin{aligned}
 4\ln J-\ln S
 &\le \sum_{i=1}^3\ln E_i -n\ln(K\sqrt{f_0})+6g\ln m+3g\ln2+O(\ln n)\\
 &= n\big(-\tfrac12\ln(f_0w_0)+2P_0\big)+O(\sqrt n)
  = n\beta_G D_0+O(\sqrt n).
\end{aligned}
$$
第一行中区间块的 $T$ 和特殊槽的 $4^{3mg}$ 完全相消。最后一步用 1766 式 (6)。

由 $m=\exp(O(\sqrt n))$ 得 $\ln J=\exp(O(\sqrt n))$ 作为上界，由主码单射知 $S\le J^4$。初始记录数已有对数至少 $n\ln n$。因此 $J^4\le S\exp(O(n))$ 给出 $J<S$。各私有坐标从零开始，其他坐标的绝对值也都小于 $S$。$\square$

若每槽只用一个特殊块，表的损失较小，但 $\ln S$ 中会有 $\exp(\Theta(n))$ 项。这里每块只付 $\ln2$，把块数取到 $\sqrt n$ 量级，使 $4\ln J-\ln S$ 中的额外损失与 $\ln\ln S$ 同为 $O(\sqrt n)$。

<a id="english"></a>

## Balancing the four slots in groups of square-root size

[中文证明](#main) · [Integer shells](1767_integer_gram_shells_and_one_common_projection.md#english)

For every sufficiently large $n$ there is a four-slot integer vector table with distinct codes $b+c+z-a$ on $S$ records, $M$ distinct translations per record and at most $J$ values of each of the eight readings. Its parameters satisfy (1), and all coordinate magnitudes are less than $S$.

**Proof.** Keep the floors of the two lower bounds in 1767. Use $g=\lceil\sqrt n\rceil$, $m=\lceil\exp(nP_0/(3g))\rceil$ and $T=\lceil\exp(nV_0)\rceil$. For each positive slot use $g$ independent blocks with that slot distinguished. Choose $1\le i\le m$ and $w\in\{0,1,2,3\}^m$ with $w_i\ge2$. Put $w$ in the distinguished slot and $x=2\mathbf e_i$ in the other three slots and as the unique translation. The code $w+x$ determines both choices. There are $m4^m/2$ records. Both readings of the distinguished slot have at most $4^m$ values. Each remaining slot has $m$ before and one after translation. In a further block put $-j$ in the negative slot and zero elsewhere, with $0\le j<T$ and all $T$ translations from this interval available for each record. Concatenation gives the first line of (1).

Let $E_i$ be the three original positive budgets $(K/L)^n,(K/L)^n,K^n$. The translated budgets are larger by the common factor $y^{n/2}$. Since $3g\ln m=nP_0+O(1)$ and $\ln T=2g\ln m-(n/2)\ln y+O(1)$, the larger of the two budgets per slot is bounded up to absolute factors by (2). Round these upper bounds up to $J_i$ and set $J=\max J_i$. Add a private coordinate with $\lfloor J/J_i\rfloor$ choices starting at zero for each slot, using zero translation there. The code recovers all four private coordinates. This multiplies the record count by at least $J^4/(16\prod J_i)$. In the resulting difference $4\ln J-\ln S$ both $T$ and $4^{3mg}$ cancel, leaving
$$
 \sum_{i=1}^3\ln E_i-n\ln(K\sqrt{f_0})+6g\ln m+3g\ln2+O(\ln n)
                 =n\beta_GD_0+O(\sqrt n)
$$
by (6) in 1766. Finally $\ln J\le\exp(O(\sqrt n))$ and $S\le J^4$. The initial record count already gives $\ln S\ge n\ln n$, hence $J^4\le S\exp(O(n))$ implies $J<S$. This also bounds the coordinates as claimed. $\square$
