# 702　旁查结果对主扫描保密，同时控制任取子集的并邻域

2026-12-19 · [English proof](#english) · [逐步扫线](625_linear_depth_even_at_a_prescribed_rank_on_a_sampled_roof.md#scan) · [第一次失效](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#decode)

<a id="main"></a>

## 1　只计此前没有查过的标签

有限个互相独立的二元标签，各自成功概率至少为 $\gamma>0$。允许额外给定固定结果的标签。主算法分轮，每轮可依已见结果在线排查询次序，遇第一次成功本轮即停，也可提前停止。主算法不读取下述旁查结果。只计主算法自身第一次查询随机标签而得到的失败，按次序编号 $1,2,\ldots$。固定资料不计为失败。

在主算法的第 $i$ 次这种失败处，用主算法当时的记录规定另一次查找。仍可自适应，遇第一次成功即停，也可提前停止。令 $N_i$ 为这次查找中失败、且在这次出发时主算法还未问过的随机标签集合。各次查找可以问到相同的标签。主算法和查找都必须有限，未发生的轮和失败位置补空。若另有独立随机性可先固定。

**定理 1。** 存在 $C,c>0$ 及同一个 $Z\ge0$，$\mathbb E e^{cZ}\le C$，使下面两行同时对任意 $m\ge k\ge1$ 和任意 $k$ 元子集 $I\subseteq[1,m]$ 成立。记 $F_a$ 为主算法第 $a$ 轮中首次问出的失败数。常数只依赖 $\gamma$。
$$
 \begin{aligned}
      \sum_{a\in I} F_a &\le C k\log(\mathrm e m/k)+Z,\\
           \left|\bigcup_{i\in I}N_i\right|
                         &\le C k\log(\mathrm e m/k)+Z.          \tag{1}
 \end{aligned}
$$
第一行是按轮编号，第二行按失败编号。两行都允许从最终结果反选 $m,k,I$。

<a id="hidden"></a>

## 2　只模拟预定的一批旁查

固定 $m,k,I$。在一次按需揭示中，选中的至多 $k$ 个回合各自从头到第一次成功为止。每一回合中新揭示失败数的条件尾在 $b$ 处至多 $(1-\gamma)^b$。因为要有 $b$ 次，至少要把本回合头 $b$ 张新随机标签都问成失败。已知结果的查询不能增加这一概率。故对固定小 $\lambda>0$，选中回合的新失败总数 $M$ 满足
$$
                         \mathbb E e^{\lambda M}\le C_\gamma^k .
$$
用全揭示历史逐次取条件期望即可，缺少回合时以零补齐。对主算法直接按所选轮使用，得到第一行的固定子集估计。

对第二行，仅在主算法自身的第 $i\in I$ 个新失败出现时插入这次旁查。全局揭示表记录结果，但主算法的可见记录保持不变。以后主算法第一次问某个已由旁查询过的标签，按原值回答，主算法仍当它是自己的第一次询问。这样既不改变失败的编号，也不改变任何所选查找的结果。

看 $\bigcup_{i\in I}N_i$ 中一个标签，取首次将它计入的查找。在这时主算法尚未查过它。若更早的所选查找已揭示这个失败，它在当时也未被主算法查过，理应已被计入。因此它一定是某个所选回合新揭示的失败，并集大小至多 $M$。无需对不在 $I$ 中的旁查作任何揭示。

最后用 $\binom{m}{k}\le(\mathrm e m/k)^k$。在上式的指数尾中扣去 $C k\log(\mathrm e m/k)$，取 $C$ 足够大，则两种超额有一次超过 $t\ge0$ 的概率至多
$$
                  2e^{-\lambda t}
                     \sum_{m=1}^{\infty}\sum_{k=1}^m
                          e^{-4k\log(\mathrm e m/k)} .
$$
因 $k\log(\mathrm e m/k)\ge 1+\log m$，双和有限。取所有正超额的最大值为 $Z$，减小指数常数即得。$\square$

<a id="powers"></a>

## 3　主扫描的任意前缀

对前 $h$ 轮的 $F$ 递减重排，按 (1) 有
$$
       F_{(k)}\le C\log(\mathrm e h/k)+Z/k,\qquad
       \sum_{a\le h} F_a\le Ch+Z.
$$
故对固定 $s>1$，逐份结果有
$$
                  \sum_{a\le h} F_a^s\le C_s(h+Z^s).            \tag{2}
$$
这里用 $\sum_{k=1}^h\log^s(\mathrm e h/k)=O_s(h)$ 和 $\sum k^{-s}<\infty$。若允许在前 $h$ 轮给出的至多 $Ch+Z$ 个失败中任选 $k$ 个作旁查，(1) 中的 $m$ 可直接用实际失败数。

并集计数至关重要。例如许多次旁查都读取同一个长失败前缀，它们的长度之和可能很大。下一步用相交图两个方向的并邻域约束总边数。

<a id="english"></a>

## English proof

Let independent binary labels have success probabilities at least $\gamma>0$. Fixed answers are allowed in addition. A main procedure works in rounds of adaptive queries, stopping each round by its first success. Number the failures on random labels first queried by the main procedure, in their order of discovery. At failure $i$ the visible history specifies another adaptive search, again stopping by its first success. Write $N_i$ for its failing random labels that were unqueried by the main procedure when this search started. Auxiliary searches use the same answers. Their results are hidden from the main procedure. All procedures are finite, with missing indices padded by empty lists. Independent additional randomness can be fixed first.

Let $F_a$ count new failures in main round $a$. For constants depending only on $\gamma$ there is a single $Z\ge0$ with $\mathbb E e^{cZ}\le C$ such that simultaneously for all $m\ge k\ge1$ and all $k$-subsets $I$ of the first $m$ indices,
$$
     \sum_{a\in I} F_a\le C k\log(\mathrm e m/k)+Z,\qquad
     \left|\bigcup_{i\in I} N_i\right|\le C k\log(\mathrm e m/k)+Z.
$$
The indices refer to rounds in the first bound and to failures in the second.

Fix $m,k,I$. In each of up to $k$ selected rounds, conditional on the full exposure history at its start, the number of globally fresh failures has tail at most $(1-\gamma)^b$ at $b$. Reaching this count requires the first $b$ fresh random queries of the round to fail. Previously known answers cannot increase the bound. Thus their total $M$ satisfies $\mathbb E e^{\lambda M}\le C_\gamma^k$ for fixed small $\lambda>0$ by iterated conditioning. This directly applies to the chosen main rounds.

For the union bound simulate only the auxiliary searches with indices in $I$, as they arise. Store their answers globally while leaving the main history untouched. When the main procedure first requests a label previously revealed by an auxiliary search, return its true answer and count it as a first main query. This preserves all indices and selected searches. A label first counted in the union has yet to be queried by the main procedure. If an earlier selected search had revealed that failure, it would already have counted it. Thus the union size is at most the number $M$ of globally fresh failures in selected searches.

Use $\binom{m}{k}\le(\mathrm e m/k)^k$ and subtract $C k\log(\mathrm e m/k)$ for sufficiently large $C$. The probability of any excess above $t\ge0$ is bounded by
$$
                2e^{-\lambda t}\sum_{m\ge1}\sum_{k=1}^m
                                       e^{-4k\log(\mathrm e m/k)} .
$$
This sum converges since $k\log(\mathrm e m/k)\ge1+\log m$. Take $Z$ to be the maximum positive excess.

For every prefix of $h$ main rounds one has $\sum F_a\le Ch+Z$ and the decreasing rearrangement satisfies $F_{(k)}\le C\log(\mathrm e h/k)+Z/k$. Consequently $\sum_{a\le h} F_a^s\le C_s(h+Z^s)$ for any fixed $s>1$, by summing the two powers. Repeated auxiliary searches may share a long failed prefix. The second bound controls their union, which is the quantity used for neighborhoods below.
