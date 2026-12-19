# 663　一条公共行还不够，常规相交通路必须有两条相邻公共行

2026-12-19 · [English proof](#english) · [先断的蓝接触](656_shortening_horizontal_contacts_even_when_both_rows_continue.md#ends) · [四角符号](658_a_triangle_has_at_most_one_regular_continuation_across_each_side.md#cap) · [公共行](659_an_intersection_segment_cannot_change_all_rows_without_paying_at_both_ends.md#common)

<a id="main"></a>

## 1　把经过次数的要求换到两行的公共边上

取 658 的块。沿两条相邻行之间的公共蓝边向前，只要两条行都能过红侧且在下一列仍由同一蓝边相配，就继续。取这样的极大连续蓝接触 $F$，在边界点处停止。跨过红墙后两条行各自都能继续，不保证它们的公共边也能继续。用 $d(F)$ 记这段接触经过的块数。块内一次横过无论经过多少原列都计一次。

**定理 1。** 659 的逐样本界仍成立，只需假定每次蓝接触 $d(F)\le d$。个别行可以穿过任意多块。

**证明。** 按 659 第 3 节，只须加强公共行引理。取一串中 $i$ 处处常规的一段，所有块的对齐行区间已有公共单位。若公共部分恰为 $[a,a+1)$，必有一块 $A$ 以 $a$ 为下端，另有一块 $B$ 以 $a+1$ 为上端。两块不同，因为各块至少有两行。

公共行的下蓝线沿整条路径连续直通，从 $A$ 的下端发出；上蓝线从 $B$ 的上端发出。沿每条线，这张三角形的平面高度 $g_i$ 都严格高于真高度。事实上在出发块由两端角严格偏高，在其他位置若有等高，所在块上的 658 引理 2 保证是真实接触，便碰到了出发块端线的整段，违反常规性。沿两头都可检验。

一行内 $g_i-U$ 仿射，故在这条公共行的每一格上全都严格为正。于是实际相交段在投影中不能经过该行的闭带。可是在 $A$ 中它只能在公共行以上，在 $B$ 中只能在公共行以下。沿 $A,B$ 之间的相邻矩形，公共行的两条直边均在每道红墙上接续，连续路径不能换侧，矛盾。

故公共部分至少含两个相邻单位。它们在每个块内相接，两条行在每道墙都成对直通，公共蓝线在一段连续蓝接触内。到访次序不能在这条直线上折返，因而长度至多 $d$。659 第 4 节原样适用。$\square$

<a id="count"></a>

## 2　接触次数与块的总行数

在每块内的 $h_K-1$ 条内部蓝线各记一份。每份属于一个极大接触，恰好有
$$
                   \sum_K h_K=\#\{K\}+\sum_F d(F).              \tag{1}
$$
每段接触至少有一个端点，且有 656 第 2 节的旧记录。由局部扇区的常数界，每个记录只给常数个接触。故 $\mathbb E\#\{F\}=O(N)$。当 $d(F)\le d$ 时，$\mathbb E\sum_K h_K=O_d(N)$。

这还没有控制 661 中的行权平方和。长行切成许多段，不能给每段都记整条行的权。

<a id="english"></a>

## English proof

Take the blocks of 658. A maximal blue contact $F$ follows the common edge of two adjacent rows through red walls as long as both rows continue and are still paired across that edge in the next column. It stops at boundary vertices. Both rows may continue individually. Let $d(F)$ count traversed blocks, counting a full crossing of a block once regardless of its original width.

**Theorem.** The deterministic estimate of 659 still holds if only $d(F)\le d$ is required for each blue contact. Single rows may traverse arbitrarily many blocks.

It suffices to strengthen the common row lemma. Take a consecutive part of a string on which $i$ is regular throughout. By 659 the aligned row intervals have a common unit. If their intersection is exactly $[a,a+1)$, some block $A$ has lower end $a$ and some block $B$ has upper end $a+1$. They are distinct since every block has at least two rows.

The two blue sides of this row continue through the path, the lower one starting from the terminal line of $A$, the upper one from that of $B$. Along both, $g_i$ is strictly above the true height. It is strictly above on the starting block by the two corners. Equality anywhere else would be actual by Lemma 2 of 658 in the block of equality, contradicting regularity at the starting block because of the full real run. This works in both directions from the start.

On the common row in every block $g_i-U$ is affine and hence strictly positive throughout. The projected intersection segment cannot touch this closed strip. In $A$ it can only be above the row and in $B$ only below it. The two sides of the common row match at every wall in between, so a continuous path cannot switch sides. This is a contradiction.

There are therefore at least two consecutive common units. Their common blue edge continues through interior junctions at every red wall. There is no backtracking on this straight contact, so the path has at most $d$ visits. Section 4 of 659 now applies unchanged. $\square$

Counting one copy per internal fold in each block gives exactly
$$
                       \sum_K h_K=\#\{K\}+\sum_F d(F).
$$
Each contact has an endpoint with an old record by Section 2 of 656, and each record serves constantly many contacts by local incidence. Hence $\mathbb E\#\{F\}=O(N)$ and under the new hypothesis $\mathbb E\sum_K h_K=O_d(N)$. The squared row weights of 661 still need a separate argument because a long row may be cut into many parts.
