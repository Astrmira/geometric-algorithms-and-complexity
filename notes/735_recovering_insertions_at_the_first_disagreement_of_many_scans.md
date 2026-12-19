# 735　任意多条扫描第一次不同步时，只查常数个符号

2026-12-19 · [English proof](#english) · [自选位置的困难](625_linear_depth_even_at_a_prescribed_rank_on_a_sampled_roof.md#tree) · [首次封口](670_decoding_below_floor_ghosts_from_a_one_sided_wall_trace.md#moment) · [相反扫描](716_a_square_root_bound_for_intermediate_depth_by_subtracting_scans.md#counts) · [同类配对](733_decreasing_prices_at_pairs_of_small_rank_in_observed_classes.md#main)

<a id="main"></a>

## 1　从哪条扫描收尾可以事后才知道

同一条真折线可以遇到很多墙。每面墙上的上支撑依次相同，某一处先到达分点。直接为所有可能的分点开价，会给一处被反复用到的分点很高的负载。下面允许不知道哪个位置先结束，也不知道各条扫描共有多少步。唯一要能执行的是在放回一些标签以后，按约定读出一族字符串。

在固定资料下独立观察有限标签，每张入选率至少为 $\theta>0$，观察集为 $R$。另有常驻符号。每个结果给一族有限字 $W(R)$，只用观察到的标签和常驻符号。允许空族，允许某个字为空。对非负整数 $k$，称一批未观察标签 $Y$ 合用，若下述条件对每个非空 $J\subseteq Y$ 成立。

在结果 $R\cup J$ 上，字族非空。存在一列互异符号 $P=(p_1,\ldots,p_l)$，均在 $J$ 外。所读的**每个字**有一个分解
$$
                          W=A\,D
$$
满足以下规则。

1. $A$ 只含 $P$ 和 $J$ 的符号，以 $J$ 中的符号结束。首符号为 $p_1$ 或在 $J$ 中。$A$ 中紧接 $p_i$ 的只能是 $p_{i+1}$ 或 $J$ 中的符号，$i=l$ 时只能是后者。$P$ 空时 $A$ 只用 $J$。
2. $D$ 中不含 $P$ 的符号。
3. 至少一个字的 $D$ 中，属于 $J$ 以外的符号总数至多 $k$。

$P$、分解和第 3 项的字都可依赖 $R,J$，无需能从结果中计算。字的条数和身份也可改变。$Z_k(R)$ 记最大合用批量，空批合用。

**定理 1。** 记 $d=k+3$，则
$$
 \boxed{\displaystyle
 \mathbb E{Z_k\choose q}\le
              \left(\frac{d(1-\theta)}{\theta}\right)^q,\qquad
 \mathbb E \exp\left(\frac{\theta Z_k}{4d}\right)\le 2 .}       \tag{1}
$$
第一个不等式对一切整数 $q\ge 0$，第零阶取一。$k$ 固定时，指数率与字数、公共步数和总字长都无关。

<a id="decode"></a>

## 2　最长公共前缀的末尾和接下来的两个方向

给出放回后的字族，取全部字的最长公共前缀 $C$。列出

* $C$ 的最后 $k+1$ 个符号，不够则全列。
* 紧接 $C$ 的任意两个不同符号，只有一个时列它。一个字恰在这里结束时用另一个结束符号参加选择。

固定次序消除任意性。结束符号和常驻符号最后可丢弃。至少有一个所列符号在 $J$ 中。

证明如下。若 $C$ 为空，则每个字有首符号，所有首符号中只有 $p_1$ 可能不在 $J$。至少有两种首符号，结论成立。若 $C$ 末符号在 $J$ 中，已找到。若末符号为 $p_i$，由规则 2，它在每个字的 $A$ 中，且不可能是字尾。于是各个后继中只有 $p_{i+1}$ 可能不在 $J$，最长性又给出至少两种后继。

最后设末符号既不在 $J$ 也不在 $P$。在规则 3 的字里，此处已经进了 $D$。在 $C$ 中从末尾往前直到最后一次出现 $J$，途经的非 $J$ 符号至多 $k$ 个，因为 $A$ 的末符号在 $J$ 中。得证。$\square$

<a id="moment"></a>

## 3　逐次删除，不乘排列数

给每份 $R$ 固定一个最大的 $Y$。任选 $q$ 张组成 $J$ 加入。给定结果和 $q$，用第 2 节至多 $d$ 个选项之一删回一张。其余仍是原 $Y$ 的子集，所以同样规则可重复。给每一步固定使用首个正确选项，记录其序号。于是每份结果最多有 $d^q$ 种原像，原像包括原观察集和无序子集。原概率至多为新概率乘 $((1-\theta)/\theta)^q$，求和给第一个界。

取 $u=\exp(\theta/(4d))-1\le\theta/(2d)$，把 $(1+u)^{Z_k}$ 展开，几何级数给第二个界。$\square$

若各个输入记录各用一族字，允许跨记录共享观察位。先固定一张独立于后次恢复的小表，(1) 逐项相加即可。只有实际使用的记录中至少一个共同终点附近有上述短尾才够。譬如只从一端往前走到给定的第 $l$ 处，插入可能把整片旧折线遮掉，使原来第 $l$ 处以后又有任意长的旧串进入新名单，不能用小的 $k$。见 625。

<a id="english"></a>

## English proof

Reveal finitely many labels independently with probabilities at least $\theta>0$, obtaining $R$. A fixed procedure reads a finite family of finite words using revealed labels and permanent symbols. Fix $k\ge0$. Call a subset $Y$ of unrevealed labels admissible if for every nonempty $J\subseteq Y$ the words read on $R\cup J$ form a nonempty family with the following properties for some common list $P=(p_1,\ldots,p_l)$ of distinct symbols outside $J$.

* Each word factors as $AD$. The prefix $A$ uses only $P$ and $J$, ends in $J$, starts in $J$ or at $p_1$, and each $p_i$ is followed by $p_{i+1}$ or a member of $J$. At $p_l$ only the latter is allowed. For $l=0$ use only $J$ in $A$.
* $D$ contains no symbol of $P$.
* In at least one word, $D$ has at most $k$ symbols outside $J$.

No factorization, list or witness word needs to be computable from the revealed set. All may depend on $R,J$. The family read by the procedure may also change as labels are added.

**Theorem.** With $Z$ the maximum admissible cardinality and $d=k+3$,
$$
       \mathbb E{Z\choose q}\le [d(1-\theta)/\theta]^q,\qquad
       \mathbb E\exp(\theta Z/(4d))\le 2.
$$

**Proof.** Read the longest common prefix $C$ on the enlarged set. List its last $k+1$ symbols, or all of it if shorter. Add any two distinct immediate successors across the words, counting termination as a distinct symbol. Use all available choices when fewer than two exist. Fix all orders.

If $C$ is empty, all words are nonempty and their first symbols differ, with at most one choice outside $J$. If $C$ ends in $J$, one such symbol is already listed. If it ends at $p_i$, this occurs in the prefix $A$ of every word, so termination is impossible. Among the at least two successors, only $p_{i+1}$ can lie outside $J$. In the last case $C$ ends outside $P\cup J$. In the word with the specified short tail this position is in $D$. As $A$ ends in $J$, the last $k+1$ positions of $C$ include a member of $J$.

Fix a maximum $Y$ at each original outcome. Insert any unordered $q$-subset. With the enlarged set and $q$ given, delete the first correct option, specifying only its index among at most $d$ candidates. Iterate since every remaining subset satisfies the same hypotheses. Thus at most $d^q$ original pairs give any one outcome. Their probabilities relative to the enlarged outcome are at most $((1-\theta)/\theta)^q$. Sum to get the first bound. Expand $(1+u)^Z$ with $u=\exp(\theta/(4d))-1\le\theta/(2d)$ to obtain the second. $\square$

The estimate can be summed over a fixed table of starting records with arbitrary dependence across records. A stop at a prescribed rank in a single scan can fail the short-tail requirement when the new labels conceal a long block of the old prefix.
