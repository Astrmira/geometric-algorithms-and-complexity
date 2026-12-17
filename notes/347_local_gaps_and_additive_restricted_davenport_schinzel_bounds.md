# 347　三阶 Davenport–Schinzel 序列的局部间隔与加法叠加界

2026-12-17 · [English proof](#english) · [按组费用的界](346_sharp_weighted_combination_for_a_single_segment_face.md#main) · [按端点的分块](183_dominating_segments_and_single_face_complexity.md#blocks) · [原限制序列界](https://arxiv.org/pdf/2512.11445#page=6)

<a id="main"></a>

## 1　在同一个长序列里只数选定的间隔

令 $S$ 是三阶 Davenport–Schinzel 序列。相邻字母不同，任意不同的 $x,y$ 都不出现子序列 $xyxyx$。实际出现的字母数为 $n\ge1$。把每个字母第一次和最后一次出现的位置标为端位，重合只标一次，至多 $2n$ 处。一个间隔指同一字母相邻两次出现之间的开区间。任取这些间隔的一族 $\mathcal I$。记 $d(t)$ 为严格包含端位 $t$ 的所选间隔数，令
$$
              U=\sum_{t\text{ 为端位}}d(t),\qquad
              \mathcal A(z)=1+\alpha(\lceil z\rceil+2).
$$
反 Ackermann 函数采用 [326 式 (1)](326_balanced_groups_and_unavoidable_envelope_switches.md#main)。只计端位，不用在长序列的全部位置求和。

**定理 1。** 对任意整数 $b\ge1$，
$$
            |\mathcal I|\le C n \mathcal A(b)+U/b,\qquad
            |\mathcal I|=O\big(n\mathcal A(U/n)\big).             \tag{1}
$$
第二个界作为端位总负载预算的函数，在 $n\le U_0\le n^2$、$U\le U_0$ 的范围内紧到常数。若 $U_0$ 更小还可取 $|\mathcal I|\le U_0$，若更大则用 $O(n\mathcal A(n))$。

<a id="local"></a>

## 2　一个只看端位的局部界

**引理 2。** 任一连续子串中如有 $k$ 个全局端位，则两端都在该串内的间隔至多 $C k\mathcal A(k)$ 个。$k=0$ 时为零。这里允许子串远长于 $k$。

**证明。** 在本串出现却没有端位在本串的字母称为贯穿字母。每个贯穿字母既在本串之前出现，也在本串之后出现。其余称为本地字母，至多 $k$ 种。若本串中两次 $x$ 之间出现一个贯穿字母 $y\ne x$，则全序列含 $yxyxy$，矛盾。

把本串在每个贯穿字母处切断，留下仅用本地字母的连续段。不同非空段的字母表互不相交。故由[三阶序列长度界](https://arxiv.org/abs/0807.0484)，本地出现合计 $O(k\mathcal A(k))$ 次。本地字母的间隔至多同样多。一个贯穿字母的两次连续出现之间必须有本地字母，不能有其他贯穿字母。这样的开间隔两两不交，各至少含一次本地出现。再收一次本地出现数即够。$\square$

**证明定理 1。** 给端位从左到右编号，在编号模 $b$ 等于某一剩余类的端位**之后**切开。每块端位数不超过 $b$，引理 2 使块内费用合计 $O(n\mathcal A(b))$。间隔的左端恰好就是切开处的端位时可能漏算，所有这类间隔合计至多 $2n$ 个。对其他跨块间隔，每个至少含一个选中端位。对剩余类取均匀分布，所选端位负载期望为 $U/b$。得第一式，取 $b=\max(1,\lceil U/n\rceil)$ 得第二式。每个间隔内至少有一个端位。否则在两次出现之间任选字母 $y$，它在间隔两边也都出现，仍有五次交替。

取 $m=\max(1,\lfloor U_0/(2n)\rfloor)$，将 $n$ 个字母分成大小为 $m$ 的块及一个余块。各块取各自字母表上的三阶长序列，直接拼接，取全部间隔。每个端位的深度至多 $m$，故在 $U_0\ge2n$ 时不超预算。对充分大的 $m$，由 [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) 的换线序列给出 $\Omega(n\mathcal A(m))$ 个间隔。若 $U_0/n$ 有界，用互不共字母的 $xyx$ 接起来，每块一个间隔、负载一。于是对充分大的 $n$ 得到所述紧阶。$\square$

<a id="add"></a>

## 3　按原字母数而非限制序列长度付新增费用

将字母表分为 $g$ 个非空组 $T_j$。记 $n_j=|T_j|$。以 $S_j$ 表示只读第 $j$ 组并把相邻相同字母合并后的序列，记 $C_j=|S_j|$。

**定理 3。** 对任意编号、任意正权 $\sum w_j\le1$，均有
$$
 \boxed{\displaystyle
 |S|\le\sum_j C_j+O\left(\sum_j n_j\mathcal A(j)\right),\qquad
 |S|\le\sum_j C_j+O\left(\sum_j n_j\mathcal A(1/w_j)\right).}       \tag{2}
$$
尤其 $\sum C_j$ 的系数为一，统一的额外费用至多 $O(n\mathcal A(g))$。参见 [Har-Peled 定理 2.4](https://arxiv.org/pdf/2512.11445#page=6) 的 $O(\mathcal A(g)\sum C_j)$ 型界。这里专用三阶的五次交替禁制。

**证明。** 对每个组，选出限制后被压缩的间隔，即开间隔内没有同组字母。于是
$$
                |\mathcal I|=|S|-\sum_j C_j .
$$
在任意位置，同组这样的开间隔至多一个。故 $U\le 2ng$，由 (1) 得统一费用。这一步也允许把 $2ng$ 换成实际的 $U$。

按 $2^v\le\mathcal A(j)<2^{v+1}$ 分批。在任一批的限制序列中再对一组取限制，和从原序列直接取该组限制相同。故每批可先用统一费用，新增量为该批字母数的 $O(2^v)$ 倍。再从大 $v$ 到小 $v$ 合并，每次合两批用 $g=2$。因系数为一，每个第 $v$ 批字母只额外付 $O(v+1)$，得第一式。重排权重得第二式。$\square$

**新增量何时也达到这个阶。** 取降序 $n_j$。在 [346 §3](346_sharp_weighted_combination_for_a_single_segment_face.md#profile) 的各条带分别读三阶下包络序列，合并连续重复。若有的字母从未出现，可在该条带序列末尾把它们各附加一次。每条带每组只有一个字母，不同条带不共字母。拼接后 $C_j=n_j$。因此当 $\sum n_j\mathcal A(j)/n$ 无界并趋于无穷时，新增量本身就是 $\Theta(\sum n_j\mathcal A(j))$。若只有一组，新增量恒为零，故不对任意固定剖面声称这一差的同阶下界。

[有限核验](../experiments/verify_restricted_order_three_gaps.py)按初次出现次序重命名，穷举至多五个字母的全部 17,977 条非空三阶序列，最长 17。共核对 1,347,411 个非空连续子串、119,980 个间隔、548,125 个非空字母限制及 17,976 份 [348](348_fractional_face_combination_with_an_additive_cost_per_segment.md#fractional) 的分数覆盖。

<a id="english"></a>

## English proof

Let $S$ be an order-three Davenport–Schinzel sequence on $n$ used letters, with no adjacent duplicates. Mark the first and last occurrence of each letter, counting a singleton once. Select any family of open gaps between consecutive occurrences of a letter. Write $U$ for the number of incidences between marked positions and the selected open gaps. Use $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$.

**Local lemma.** A substring containing $k$ global marks contains both ends of at most $O(k\mathcal A(k))$ gaps. Call a letter occurring here without a mark here a through letter. It also occurs before and after the substring. No two occurrences of any $x$ in the substring surround a distinct through letter $y$, since that gives $yxyxy$. Cut out the through positions. The remaining contiguous runs use disjoint alphabets of total size at most $k$, so their total length is $O(k\mathcal A(k))$ by the [order-three bound](https://arxiv.org/abs/0807.0484). This pays for all gaps of the remaining letters. A gap of a through letter contains at least one remaining position and no other through position. These open gaps are pairwise disjoint, so charging the remaining positions once more suffices.

For an integer $b\ge1$ cut just after marks whose ranks belong to one uniformly chosen residue class modulo $b$. The lemma charges $O(n\mathcal A(b))$ within blocks. At most $2n$ crossing gaps have their left endpoint at a cut mark. Each other crossing gap contains a cut mark, giving expected charge at most $U/b$. Taking $b=\max(1,\lceil U/n\rceil)$ bounds the number of selected gaps by $O(n\mathcal A(U/n))$. Every gap contains a global mark, by the same forbidden alternation. For $n\le U_0\le n^2$ the worst case with $U\le U_0$ matches this bound at $U_0$ up to constants. Concatenate independent long order-three sequences on disjoint alphabets of size $\lfloor U_0/(2n)\rfloor$ plus a remainder when this size is sufficiently large. Select all gaps. Depth at each mark is at most the alphabet size in its block. Use [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) for the lower bound, and disjoint copies of $xyx$ with one gap of load one for bounded $U_0/n$.

**Additive combination.** Partition the alphabet into groups of sizes $n_j$. Let $C_j$ be the length of the restriction to group $j$ after contracting runs. Select exactly the gaps with no interior letter of the same group. Their number is $|S|-\sum C_j$, and at each mark at most one selected gap per group contributes. With $g$ groups this proves $|S|\le\sum C_j+O(n\mathcal A(g))$. Compare [Har-Peled, Theorem 2.4](https://arxiv.org/pdf/2512.11445#page=6).

Batch groups by $2^v\le\mathcal A(j)<2^{v+1}$. Restricting a compressed restriction further gives the direct compressed restriction. Apply the uniform bound inside each batch and merge from largest $v$ down by its two-group case. The coefficient one on the restricted lengths leaves just $O(2^v+v+1)$ per letter of batch $v$. Thus the extra cost is $O(\sum_j n_j\mathcal A(j))$ for any numbering. Ordering positive weights of sum at most one from largest to smallest also gives $O(\sum_j n_j\mathcal A(1/w_j))$.

With sizes in descending order, use the disjoint strips of [346](346_sharp_weighted_combination_for_a_single_segment_face.md#profile), reading a separate lower envelope word in each strip and appending any missing letters once in that strip. Each group has a single letter per participating strip. Thus $C_j=n_j$ and the extra cost itself matches the weighted bound whenever $\sum n_j\mathcal A(j)/n$ tends to infinity. No such difference bound from below holds for one group.
