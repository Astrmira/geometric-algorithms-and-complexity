# 406　按每个字母参与的交替团估计三阶序列

2026-12-17 · [English proof](#english) · [分块界](183_dominating_segments_and_single_face_complexity.md#blocks) · [几何应用](407_single_faces_charged_by_actual_intersecting_cliques.md#main)

以下从 [347 §2](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#local) 的端位分段出发。这里增加交替图的局部团参数。式 (4) 给出一条简单的分部证明，更强的加法型叠加界见 [347 §3](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#add)。

<a id="main"></a>

## 1　按地点截短字母表

线性序列 $W$ 不含五次交替子序列 $ababa$，其中 $a\ne b$。在字母表上画图 $G$，只要求出现 $abab$ 或 $baba$ 就必须有边 $ab$。允许多画边。用 $s$ 表示字母数，$\omega$ 表示团数，$\omega_a$ 表示含 $a$ 的团的最大大小。置 $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$，$\alpha$ 为反 Ackermann 函数。用 [183 §1](183_dominating_segments_and_single_face_complexity.md#result) 的固定层函数 $L_i$。

**定理 1。** 若相邻字母不同，则
$$
               |W|=O\left(\sum_a\mathcal A(\omega_a)\right).             \tag{1}
$$
若只要求分成 $b$ 个连续块，每块内没有重复，则对每个固定 $i\ge1$，
$$
               |W|=O_i\big(s+bL_i(2+\min\{b,\omega\})\big).             \tag{2}
$$
第二式允许块间相邻重复。第一式中极大的团只影响参加相应大团的字母。还可在各子字母表上重新选图，见下文。

**截短。** 空序列无须考虑。在任意连续区间内，只看在此出现且区间前后也都出现的字母。它们构成一个团。确实，若区间内先读到 $a$ 再读到 $b$，前面补一个 $b$，后面补一个 $a$ 即可。

标出每个字母的首次和末次出现，重合只标一次。按每 $\omega$ 个标记为一组连续切开，至多 $1+2s/\omega$ 组。盖住整串，组与组之间的无标记部分归入相邻的一组。每组有标记的字母至多 $\omega$ 个，其余由上一段也至多 $\omega$ 个。因此整串各组的字母数之和为 $O(s)$。相邻不同时逐组用[三阶 Davenport–Schinzel 界](https://arxiv.org/abs/1204.1086)，得 $O(s\mathcal A(\omega))$。

为证 (2)，若 $b\le\omega$，直接用 [183 式 (4)](183_dominating_segments_and_single_face_complexity.md#blocks)。否则再把每块的第一位也列作标记，重作同样的分组。每组至多 $2\omega$ 个字母，至多 $\omega+1$ 块，组数 $g\le1+(2s+b)/\omega$，各组字母数之和 $O(s+b)$。各组块数之和至多 $b+g$。逐组代入同一分块界，因 $L_i(2+\omega)=O_i(\omega)$ 得 (2)。

<a id="weighted"></a>

## 2　保留大团部分的系数一

以下相邻字母不同。对字母集 $T$，用 $W_T$ 表示删去其他字母后把每串相邻重复压成一个所得序列。若字母分为 $A,B$，则
$$
                  |W|\le |W_A|+2|W_B|+4|A|.                              \tag{3}
$$
在只读 $B$ 时，任意一对成为相邻且相同的 $b$ 在原串中隔着非空的一串 $A$。其间任一 $a$ 若前后还有出现，就得到 $ababa$。故每一空隙消耗一个 $A$ 字母的首位或末位。这些开空隙互不相交，原来 $B$ 的出现次数至多 $|W_B|+2|A|$。只读 $A$ 时，每次压缩至少隔掉一个原来的 $B$，所以原来 $A$ 的出现次数至多 $|W_A|$ 加上原来 $B$ 的出现次数。相加得 (3)。

对任意有序分拆 $B_1,\ldots,B_h$，在剩余串上依次取出 $B_j$，其余为 $A$。连续两次投影压缩与直接投影压缩相同。每一步留给后面的串在 (3) 中系数为一。故
$$
      |W|\le 2\sum_{j=1}^h|W_{B_j}|+
                        4\sum_{j=1}^h(j-1)|B_j|.                           \tag{4}
$$
在每个 $B_j$ 内可以只管该部的四次交替。取 $B_j=\{a:\mathcal A(\omega_a)=j\}$，空部可以跳过。部内的团数不超过本部任何最大团中的字母在原图的局部团数，由 §1 的统一估计有 $|W_{B_j}|=O(j|B_j|)$。代入即得 (1)。$\square$

**推论。** 对任意 $B$，即使原图在其余部分有大团，原串中属于 $B$ 的出现次数也至多
$$
         2|A|+O\left(\sum_{a\in B}\mathcal A(\omega_a(G[B]))\right).         \tag{5}
$$
这是 (3) 证明的第一步与 (1) 的直接组合。对位置作分割时，跨区间的字母可能反复计入。对字母作分拆时，(5) 中留下的代价只是另一部的字母数。

<a id="english"></a>

## English proof

The endpoint decomposition comes from [347, §2](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#local). Here the parameter is the local clique size in the alternation graph. For a stronger additive combination inequality than the elementary partition argument below see [347, §3](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#add).

Consider a word $W$ without an alternating subsequence $ababa$ on distinct symbols. Let $G$ be any graph on its $s$ symbols containing every pair alternating four times. Write $\omega$ for its clique number and $\omega_a$ for the maximum size of a clique containing $a$. Set $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$ for the inverse Ackermann function. Use $L_i$ from [183](183_dominating_segments_and_single_face_complexity.md#result).

**Bounds.** With adjacent repetitions forbidden the length is $O(\sum_a\mathcal A(\omega_a))$. For $b$ consecutive blocks of distinct symbols with repetitions allowed across boundaries, the length is $O_i(s+b L_i(2+\min\{b,\omega\}))$ for each fixed $i$.

In an interval, the symbols occurring also strictly before and strictly after the interval form a clique. Given $a,b$ in that order inside, prepend $b$ and append $a$. Mark the first and last occurrence of each symbol and cut the word every $\omega$ marks. There are at most $1+2s/\omega$ pieces, each with at most $\omega$ marked symbols and at most $\omega$ other symbols by the clique observation. The ordinary [order-three bound](https://arxiv.org/abs/1204.1086) on each piece gives $O(s\mathcal A(\omega))$ when adjacent symbols differ.

For blocks, apply [183, (4)](183_dominating_segments_and_single_face_complexity.md#blocks) directly if $b\le\omega$. Otherwise mark also the start of every block. A piece uses at most $2\omega$ symbols and at most $\omega+1$ blocks. The total alphabet size summed over the $g\le1+(2s+b)/\omega$ pieces is $O(s+b)$, and the total number of blocks is at most $b+g$. The same blocked estimate on each piece and $L_i(2+\omega)=O_i(\omega)$ give the claim.

Now forbid adjacent repetitions. Denote by $W_T$ the projection onto $T$ with constant runs compressed. For any bipartition $A,B$, two consecutive equal occurrences of $b$ in the uncompressed projection onto $B$ enclose a nonempty string of $A$. Every intervening $a$ must have its first or last occurrence there, since an $a$ on each side gives $ababa$. These open gaps are disjoint. The original count of $B$ is at most $|W_B|+2|A|$. Every loss in compressing the projection onto $A$ consumes an original occurrence of $B$, giving $|W|\le |W_A|+2|W_B|+4|A|$.

Successive compressed projections onto nested alphabets equal direct compressed projection. Removing parts $B_j$ in order, the coefficient of the remaining word is one, so
$$
                 |W|\le 2\sum_j|W_{B_j}|+4\sum_j(j-1)|B_j|.
$$
Take $B_j=\{a:\mathcal A(\omega_a)=j\}$. In each nonempty induced graph the largest clique has weight at most $j$, by considering any member of that clique. The uniform bound above gives $|W_{B_j}|=O(j|B_j|)$, proving the weighted inequality. For any part $B$, including a part chosen independently of this partition, the argument also bounds its raw count by $2|A|+O(\sum_{a\in B}\mathcal A(\omega_a(G[B])))$.
