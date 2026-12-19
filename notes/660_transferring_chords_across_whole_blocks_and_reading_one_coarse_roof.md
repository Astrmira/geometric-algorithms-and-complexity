# 660　把一整块算作一步，许多子带合起来只读一份粗屋面

2026-12-19 · [English proof](#english) · [有序读法](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main) · [正号端可换](654_transporting_a_negative_chord_end_along_a_true_fold.md#step) · [块的四角](658_a_triangle_has_at_most_one_regular_continuation_across_each_side.md#main)

<a id="main"></a>

## 1　可以在许多原列上空走

取 658 的块。仍假定每条极大行至多经过 $d$ 块。$d$ 固定，一块宽度不限。闭区间 $J$ 由一块内的连续若干行构成，$K[J]$ 取这些行穿过该块的整个宽度，$V_{K[J]}$ 为其四角上壳。在每块任选若干开部不交的这样的带，不要求分点是选中端线。

**引理 1。** 对某个 $c_d>0$，
$$
       \mathbb E\sum_{K,J}\exp\big(c_d |G(V_{K[J]})|\big)
                                =O_d(N),\qquad N=r^2+mp^3 .       \tag{1}
$$
这里仅计实际接触图的纯标记。总带数的期望为 $O_d(N)$，因为 $\sum_K h_K$ 恰是对所有极大行各计经过的块数。

**证明。** 每块任取一条外红侧，在这条侧上用 $J$ 的直弦。每个端点可选带内紧贴它的那一行，沿该行的一边走向一端，至多过 $d$ 块就到外露红小边。对岸的已删单格给出 633、648 的端线记录。横线在同一真实交段上，中途没有三面点。对给定的一条外露小边，沿这一行反查，最多给 $O(d)$ 个区间端点作证，端点相接按入射计。故两条蓝外边的接触有可求和的纯标记指数矩。若未碰蓝边，按 637 第 2 节横贯到所取红侧。

现在用 654 的传送。具体地，取负号端 $a$，另一端 $b$，沿通往旧记录的方向前进。若这里已有一岸端点，用 648。否则在下一块只取共同覆盖的 $[a,c]$，$c$ 最远取到 $b$。若 $c<b$，它是下一块的真端。仍按 654 第 2 节，或付一条从 $c$ 出发的补弦，或付真交段，或得到 $[a,c]$ 的实际异号接触。

关键是下一步可跨**整块**。下一块中各整列从头到尾配对，因而从 $a$ 到 $c$ 的带在全宽上是一个矩形。直接取它的一张四角图，629 的逐列闭层比较适用。由 637，或遇到两条蓝线，或把接触一次传到另一道墙，负号端仍在原折线上。内部各道原列缝既不换正号端，也不检验其高度。

各步的备选区间都只缩不长。固定步数、到达的块侧和一个开单位，沿该单位的行反走同样多块可找回原出发位置，至多有常数种初始岸选择。在所选侧上原区间开部不交。故按步合计深度为 $O(d+1)$。只有非空单位区间才继续，端点按相邻单位计，补弦的深度由 648 第 4 节控制。每次换出的新端点有相同的局部重数界，且随后至多再用 $d$ 步。于是 640、633 和 654 第 4 节的有限名单相加给出 (1)。这里无须在小样本中重现横跨整块的每条原列。$\square$

<a id="coarse"></a>

## 2　一次以全部上带作同一个下层的顶面

对整数 $q\ge1$，从指定一头将 $K$ 的 $h_K$ 行分成 $\min(q,h_K)$ 个连续项，长度相差不超过一，长项放在前面。规定从哪头开始只用真实几何，或两头都列。将各 $V_{K[J]}$ 拼成 $H_{K,q}$，取
$$
                        C_{K,q}=[V_K,H_{K,q}] .
$$
沿分界，两个上壳均等于真实高度。每片不超过 $U$，故拼合后仍凹。可在任意直线上比较接点处的单侧斜率，左侧斜率不小于 $U$ 的左斜率，右侧不大于 $U$ 的右斜率。又因在四角与 $U$ 相等，$V_K\le H_{K,q}$。

令 $\omega(X)=\sum_{i\notin R:T_i\cap X\ne\varnothing}\mu_i$，采用 658 的权重。以下估计的常数与 $q$ 无关。

**定理 2。** 对固定 $q\ge1$，
$$
         \mathbb E\sum_K \exp\!\left(c_d\,\omega(C_{K,q})/q\right)
                                      =O_d(N).                    \tag{2}
$$

**证明。** 与 $C_{K,q}$ 接触的纯标记必接触一张上图。若接点不在上图，取它所在的 $V_K$ 的一个仿射三角片。至少有一角使 $g_i\ge V_K=H_{K,q}$。沿接点到该角，始终不低于 $V_K$，到第一次碰上图以前都不高于 $H_{K,q}$。整段在 $Z_K$ 内，实际三角形没有原边截停。于是
$$
                |G(C_{K,q})|\le\sum_J |G(V_{K[J]})|.
$$
以零补齐到 $q$ 项，按凸性和 (1)，$|G(C_{K,q})|/q$ 的指数矩之和为 $O_d(N)$。

用 658 引理 1 的两极端列读法。仅需两侧原列的首尾角、支撑与真实资料。由 636 恢复整个真实屋面，在两侧之间可以依次列出全部内部折线。于是 $h_K$、等份切口、$H_{K,q}$ 和整只 $C_{K,q}$ 的实际名单全已确定。即使 $q$ 很大，沿小表走的仍只是同一条外端真交段，读法和深度界都与 $q$ 无关。

对这份名单直接用 639 的尾估计。若 $p$ 倍名单长度至少 $q t$ 而纯标记数小于它的八分之一，用秩截断 $\lceil e^{t/(128a)}\rceil$，其中 $a$ 为读法步数上界。二项下尾为 $e^{-q t/32}$，不大于 $e^{-t/32}$，故原证明给出除以 $q$ 后的统一指数尾。其余情形用刚证的纯标记估计。合并得 (2)。$\square$

<a id="choose"></a>

## 3　切成几段可以取决于原边数

令 $u_K$ 是有一条原边遇到 $Z_K$ 的标签数，$x_K=p u_K$。令 $q_K$ 为不小于 $(1+x_K)^2$ 的最小二次幂。对任意固定 $b\ge1$，
$$
        \mathbb E\sum_K\big(1+q_K+\omega(C_{K,q_K})\big)^b
                                  =O_{d,b}(N).                    \tag{3}
$$
确实 $x_K\le e_K$。由 658，$q_K=q\ge2$ 的块数期望至多 $C N e^{-c\sqrt q}$，调大常数覆盖小档。用 (2) 的 $2b$ 次矩和柯西不等式，固定这一档的贡献为 $O_{d,b}(N q^b e^{-c\sqrt q/2})$。把二次幂各档及 $q=1$ 合计即得。这里先按每个固定 $q$ 估计所有块，未在给定 $q_K$ 后再假设独立性。

<a id="english"></a>

## English proof

Use the blocks of 658 and assume at most $d$ blocks per maximal row. The number of original columns in a block is unrestricted. Choose any collection of consecutive row intervals $J$ with disjoint interiors in each block, taking the full width $K[J]$. Their end folds need not be selected ends.

**Lemma 1.** For some $c_d>0$,
$$
              \mathbb E\sum_{K,J}e^{c_d |G(V_{K[J]})|}=O_d(N),
                        \qquad N=r^2+mp^3 .
$$
The expected count is $O_d(N)$ since $\sum_K h_K$ counts the blocks traversed by all maximal rows.

Choose one outer red side per block. For either endpoint of its chord on $J$, follow the incident row inside the strip to an exposed red unit in at most $d$ blocks. The omitted singleton opposite supplies an old record as in 633 and 648 on the same real run without a third real face. An exposed unit serves $O(d)$ ends by tracing this row backwards. Thus the blue contacts have summable exponential moments. Without a blue contact use the crossing of 637 to reach the selected red side.

Use the transport of 654 from the negative end $a$ towards its record, with other end $b$. At an old record use 648. Otherwise restrict to the common interval $[a,c]$ in the next block, stopping at $b$ at the latest. An earlier $c$ is its true end. Section 2 of 654 gives an extended chord charge from $c$, a real run charge, or actual contact with the new chord with strict opposite signs.

The whole next block counts as one step. Its columns are fully paired on identical intervals, so the strip from $a$ to $c$ across the entire width is a rectangle. Use a single four-corner graph and apply 629 and 637. Either one reaches a blue side or one crosses to the far wall with the same negative fold. No intermediate column requires a new positive end or a height test.

Intervals only shrink. At a fixed step a given open unit on the arriving side traces back through a fixed number of blocks along its row, with constantly many starting bank choices. The starting intervals have disjoint interiors there. Hence depth summed over steps is $O(d+1)$. Use incident units for endpoints and Section 4 of 648 for extensions. Replacement ends have the same local multiplicity bound and persist for at most $d$ more steps. Apply 640, 633 and the bounded-list argument of Section 4 of 654. This proves the lemma without recovering intermediate columns of the block in a smaller sample. $\square$

**One coarse roof.** Fix an integer $q\ge1$. Split the $h_K$ rows into $\min(q,h_K)$ consecutive groups, sizes differing by at most one, larger groups first. Start at a geometrically specified end or list both. Glue the four-corner graphs $V_{K[J]}$ into $H_{K,q}$ and put $C_{K,q}=[V_K,H_{K,q}]$. At every division both graphs meet the true roof from below. Restricted to a line the left slope there is at least the left slope of $U$ and the right slope is at most its right slope. Hence the glued roof is concave and dominates $V_K$ by the four corners.

**Theorem 2.** Write $\omega(X)$ for the total weight $\mu_i$ of nonreal labels actually meeting $X$. Uniformly in the fixed integer $q$,
$$
           \mathbb E\sum_K \exp(c_d\,\omega(C_{K,q})/q)=O_d(N).
$$
A pure mark touching $C_{K,q}$ reaches the top. Otherwise take a triangular affine piece of $V_K$ at the contact. At some corner $g_i\ge V_K=H_{K,q}$. Walk towards it until reaching the upper graph, remaining above or on $V_K$ and within $Z_K$, where no marked edge can stop the walk. Thus $|G(C_{K,q})|\le\sum_J|G(V_{K[J]})|$. Pad by zeros to $q$ terms and use convexity and Lemma 1.

Read just the two extreme columns as in Lemma 1 of 658. Section 2 of 636 recovers the real roof, hence every true fold in order. The row count, divisions, coarse roof and entire list are then determined. The number of walks, their depth and their success probability are independent of $q$. In 639, for list size times $p$ at least $qt$ and pure count below one eighth of this scaled size, use rank cutoff $\lceil e^{t/(128a)}\rceil$ with $a$ the walk bound. The binomial tail $e^{-qt/32}$ is at most $e^{-t/32}$. This gives a uniform tail after division by $q$. In the complementary case use the pure-mark estimate just proved. $\square$

**Adaptive choice.** Let $u_K$ count labels with original edges meeting $Z_K$, put $x_K=p u_K$ and take $q_K$ to be the smallest power of two at least $(1+x_K)^2$. For every fixed $b\ge1$,
$$
           \mathbb E\sum_K(1+q_K+\omega(C_{K,q_K}))^b=O_{d,b}(N).
$$
Indeed $x_K\le e_K$. By 658 the expected number with $q_K=q\ge2$ is at most $C N e^{-c\sqrt q}$ after adjusting constants for small $q$. Use the $2b$ moment of Theorem 2 and Cauchy–Schwarz to bound the contribution by $O_{d,b}(N q^b e^{-c\sqrt q/2})$. Sum the dyadic values and $q=1$. Theorem 2 was applied at fixed $q$ on all blocks, with no new independence assumption conditional on $q_K$.
