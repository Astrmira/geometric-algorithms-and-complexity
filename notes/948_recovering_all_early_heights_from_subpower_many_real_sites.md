# 948　横坐标给定时，用次幂小量的真实高度恢复整个早期表

2026-12-23 · [原表的关联界](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#main) · [横距与时间间隔](750_one_horizontal_width_for_early_recovery_and_middle_growth.md#main) · [归一化](758_retaining_two_spread_parameters_and_the_five_time_intervals.md#main) · [原四读构造](../experiments/handbook_20261223/sources/Q4541.md) · [算术推论](949_a_near_linear_arithmetic_threshold_for_true_early_ratios.md#main) · [核验](../experiments/handbook_20261223/anchored_growth.py) · [English proof](#english)

<a id="main"></a>

## 1　目标和代价

设 $E\subset U\times V$ 是标号与行的关联，$m\to\infty$。两侧大小都是 $m^{3+o(1)}$，两侧各点的度都在 $m^{1-o(1)}$ 与 $m^{1+o(1)}$ 之间。假设下列三条。

1. 不同行至多共用一个标号。
2. 对两侧任意大小为 $a,b$ 的子集，其间的关联数至多
   $$
           m^{o(1)}\big((ab)^{2/3}+a+b\big).                       \tag{1}
   $$
   余量对全部子集统一。
3. 给定横坐标 $x_u\in[0,1]$ 与 $0<w\le1$。任意一行中落在横向跨度严格小于 $w$ 的区间内的标号数至多是本行度的 $\rho=o(1)$ 倍。

这三条适用于 750、758 最后保留的真早期表。第一条由共标号时的割线方向分离得到，第二条用 749 式 (1) 的带线性项形式，第三条只用行端的分散性。这里不需要斜率端的分散性。

称一步读取为在一条真行中，用两个已知位置 $a,b$ 的值恢复本行任意位置 $z$，用
$$
        (1-\theta)y_a+\theta y_b,\qquad
        \theta=(x_z-x_a)/(x_b-x_a),\qquad |x_b-x_a|\ge w .          \tag{2}
$$
允许外推。种子只用真实标号的原始值。深度沿最长依赖链计。横坐标和关联先给定，选择不看纵坐标。

**定理 1。** 有一组 $m^{o(1)}$ 个种子，使每个标号都有深度 $O((1+\log\log m)^2)$ 的二输入读取式。还可同时选择 $m^{3-o(1)}$ 套种子两两不交的方案。每个式子展开后的叶数仍是 $m^{o(1)}$。对任意固定 $\varepsilon>0$，若允许至多 $m^\varepsilon$ 个种子，则深度和每个式子的叶数均可取仅依赖 $\varepsilon$ 的常数。

对 $Q=8/w$，若真实 $Y$ 在每行与某个仿射函数相差至多 $\tau$，则深度 $D$ 的式子误差至多 $(2Q)^{D+1}\tau$，精确重现 $1,x$。种子自身可用恒等式。与 Q4541 的 $m^{5/8+o(1)}$ 比，此处放宽了固定四次读取的要求。**并未从少数点恢复未知的横坐标。**

证明有两个增长过程。先在每条已有一个已知点的行上，只用远离它的关联。此时沿交替路走一步就有第二个已知点。再把走到的整批标号交给所有未参加行作已知点，不要求这些新行已知道两点。

<a id="expansion"></a>

## 2　记账参数与单步增长

取 $h\ge\log(2m)$ 趋于无穷，足够支配 (1) 的因子、两侧大小相对于 $m^3$ 的双向因子及所有度相对于 $m$ 的双向因子。先取 $h=m^{o(1)}$，也允许增至 $m^{1/5000}$。以下只需 $h^{4000}\le m$，取充分大的 $m$。令
$$
           k=\min\{j\ge1:m^{8/2^j}\le h\},\qquad H=h^{20}.
$$
有 $k=O(1+\log\log m)$。下文给出至多 $h^{1600}$ 个种子及深度至多 $(k+1)^2+2$ 的方案，允许预先禁用至多 $m^3/h^{16}$ 个标号作为种子。禁用者仍是最终需要恢复的目标。

**引理 2。** 若 (1) 的因子至多 $L\ge16$，一侧有 $a$ 个点，每点在所看的子图中至少有 $D\ge4L$ 条关联，则另一侧的邻点数满足
$$
       b\ge L^{-3}\min\{Da,\ D^{3/2}\sqrt a\}.                     \tag{3}
$$
确实，$Da\le L((ab)^{2/3}+a+b)$，吸收 $La$ 后，另外两项之一至少为 $Da/4$。

## 3　一批尚未恢复的位置在哪里

记 $K$ 为已用**互不依赖的各批方案**直接恢复的标号集。一开始为空。试作 $k+1$ 轮闭包，每轮将含有两个已知且横距至少 $w$ 的行全部读出，记 $X_j$ 为第 $j$ 轮后的未知标号。$X_0=U\setminus K$。试作的新结果仅在全部完成时采用。

若 $X_{k+1}\ne\varnothing$，从它向前走。$Y_j$ 表示所有接触 $X_j$ 的行，$j\ge1$。每条这样的行至少 $(1-\rho)$ 比例属于 $X_{j-1}$，否则旧已知标号有足够跨度，就能恢复整行。故从 $X_j$ 到 $Y_j$、再到 $X_{j-1}$，每次都能以 $D=m/(2h)$ 用 (3)。记每次出发数为 $a$，到达数至少为
$$
             h^{-5}\min\{ma,\ m^{3/2}\sqrt a\}.                   \tag{4}
$$
从一点出发，两步后至少 $m^{3/2}/h^8\ge m$。以后一直至少为 $m$，按第二项迭代。到 $Y_1$ 用了 $2k+1$ 步，故
$$
       |Y_1|\ge h^{-10}m^{3-2/2^{2k-1}}\ge m^3/h^{11}.             \tag{5}
$$

在 $Y_1$ 及 $X_0$ 间保留关联，排除禁用标号。不断删去当前度小于 $m/h^{16}$ 的标号、或当前度小于原始整行度一半的行。禁用与低度标号损失各至多 $m^4/h^{15}$。行损失至多 $Y_1$ 原关联总量的一半，而该总量至少 $m^4/h^{12}$，最初还只缺至多 $\rho$ 比例。留下至少原总量的三分之一。所得图记为 $G$。两侧大小在 $[m^3/H,Hm^3]$ 中，度在 $[m/H,Hm]$ 中，且每条保留行还有它在 $E$ 中至少一半的标号。**这一批的全部计算均只用 $G$。**

<a id="grow"></a>

## 4　只需给许多行各买到一个已知点

在 $G$ 中，两行以有公共标号为邻，不含自身。每行邻行数在 $[m^2/(2H^2),H^2m^2]$ 中，因为不同公共点给出的邻行不重复。可选 $\lceil H^{16}\rceil$ 条行，使它们合计至少有 $m^2 H^{13}$ 条不同邻行。逐条选时，已覆盖行至多 $2H^{18}m^2$。平均每条候选行与这批已覆盖行相邻的数目至多 $2H^{21}m$，小于 $m^2/(4H^2)$。总能找到至少 $m^2/(4H^2)$ 个新邻居的一条行。

每条所选行取两个最外标号作种子。因 $G$ 每行仍有原来一半，横距达 $w$。一步恢复这些行。于是已有 $a\ge m^2 H^{13}$ 条行，各自有一个读出的标号作为锚点。后续取全部已有锚点的行，故 $a$ 不减。锚点可任取。

从这些行中只取到锚点的横距至少 $w$ 的关联。被删者位于两个长度 $w$ 的半开区间内，有限点在每个这样的区间中的跨度严格小于 $w$，合计不超过原行度的 $2\rho$，故剩余至少 $G$ 行度的一半。现在反复去掉度小于 $m/(8H)$ 的行和度小于
$$
                            t=a/(16H^2m^2)
$$
的标号。前者至多损失 $am/(8H)$ 条边，后者至多损失 $Hm^3t=am/(16H)$ 条边。最初至少有 $am/(2H)$ 条边，故有非空子图。这里 $t\ge H^8$ 且 $t\le m/(16H)$。即使一个锚点已在这次删点中消失，仍可使用它原先已知的值。

**只添一个种子。** 取这只子图中任意一个标号。一个已知标号可使邻行通过它和原有锚点读出整行。只在这个子图上交替扩张。从 $u$ 个已知标号到 $b$ 条行再到 $u'$ 个标号，由 (3)
$$
 b\ge H^{-3}\min(tu,t^{3/2}\sqrt u),\qquad
 u'\ge H^{-6}\min(mb,m^{3/2}\sqrt b).
$$
写 $P=m^2t$。合并得到
$$
                  u'\ge H^{-10}\min(P,\sqrt{Pu}).                 \tag{6}
$$
展开后除去 $H$ 的公共损失，四项依次为
$$
       mtu,\quad mt^{3/2}\sqrt u,\quad
       m^{3/2}\sqrt{tu},\quad m^{3/2}t^{3/4}u^{1/4}.
$$
前三项均至少为 $\sqrt{Pu}$，末项是 $P^{3/4}u^{1/4}$。迭代 $k$ 次，从一个新标号至少得到
$$
                   H^{-20}P^{1-2^{-k}}
                   \ge P/H^{21}\ge a/H^{24}                     \tag{7}
$$
个已读标号。这里 $P\le m^3$。子图可以不连通，整个论证只对所选种子走得到的部分作增长估计。

## 5　再把标号交给所有邻行

(7) 中的标号不少于 $m$ 个。在整个 $G$ 中找它们的全部邻行，由 (3)，新锚行数满足
$$
                         a'\ge H^{-18}m^{3/2}\sqrt a.              \tag{8}
$$
用 (7) 和 (8) 共做 $k$ 次，得到 $a\ge m^3/H^{37}$，最后再作一次 (7)。这一批共读出至少 $m^3/H^{61}$ 个标号，全部在 $X_0$ 中，未依赖早先任何一批。所用种子至多 $2\lceil H^{16}\rceil+k+1\le H^{18}$，深度至多 $1+k(k+1)$。

把本批读出的标号加入 $K$，回到第 3 节。批数至多 $H^{62}$，因为每批新读的位置不重叠。一旦试作的 $k+1$ 轮闭包读完全部，就只加上这最后一段的依赖。不把每次试作的深度累积。合计种子至多 $H^{80}=h^{1600}$，深度不超过 $(k+1)^2+2$。每一批在禁用集外，故不断禁用已有种子即可取至少 $\lfloor m^3/h^{1616}\rfloor$ 套方案。

对固定 $\varepsilon$，取 $h=m^\delta$，其中 $0<\delta<\min(1/5000,\varepsilon/1600)$，则 $k$ 有界，得固定深度结论。对次幂小量的 $h$，每个二输入式展开后至多有 $2^{O((1+\log\log m)^2)}=m^{o(1)}$ 个叶。式 (2) 两系数绝对值之和不超过 $Q$。若已知值误差至多 $e$，则新误差至多 $Qe+(1+Q)\tau$。用几何级数即得定理误差界。每一步都保持仿射函数，故精确重现 $1,x$。$\square$

<a id="english"></a>

## English proof

Assume both parts have size $m^{3+o(1)}$, all degrees are $m^{1+o(1)}$, two rows share at most one site, the incidence bound (1) holds, and any horizontal span below $w$ contains only a vanishing fraction of any row. With the abscissas given, all heights can be reconstructed up to the propagated row error using $m^{o(1)}$ true heights and depth $O((1+\log\log m)^2)$. For a fixed arbitrarily small positive seed exponent the depth is bounded.

Take the parameters of Section 2. An incidence graph with minimum degree $D$ on a selected side expands according to (3). If $k+1$ simultaneous interpolation rounds from the current base fail, go backward from an unrecovered site. Every incident row has almost all its entries still unknown one round earlier. Repeating (4) gives (5). Remove forbidden seeds and prune to obtain a large graph entirely outside the base, keeping at least half of every retained original row.

Buy both ends of a small family of rows. Distinct common sites give distinct neighboring rows. Greedily one obtains at least $m^2H^{13}$ rows with one known site each. Retain only incidences distant from this known site. Pruning gives row degree at least $m/(8H)$ and site degree at least $t=a/(16H^2m^2)$ for $a$ such rows. A single extra seed now propagates along paths since the second input to each interpolation is already known. Two applications of (3) give (6), hence at least $a/H^{24}$ known sites in $k$ rounds. All neighbors of these sites have a known site. The new number of such rows obeys (8). Iterate $k$ times to recover at least $m^3/H^{61}$ new sites in one independent batch.

The number of independent batches is at most $H^{62}$. Only the final successful $k+1$ closure rounds contribute extra depth. This gives the asserted seed count, depth, and disjoint copies. All earlier choices use the incidence table and the abscissas alone.
