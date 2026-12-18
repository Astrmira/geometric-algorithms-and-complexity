# 546　先前的无向路可以任意换列，转向次数有固定上限时仍不能接通两个前驱

2026-12-18 · [English proof](#english) · [单个时刻](544_private_contact_times_for_intervals_of_repeated_chords.md#main) · [全部有向后代](545_all_descendants_of_one_contact_have_disjoint_windows.md#main) · [先前的间隔限制](529_the_active_starts_of_one_run_constrain_all_earlier_paths.md#turns)

<a id="main"></a>

## 1　一个时刻只挡一次向前走

仍用 544 中按接触合并的行。忽略箭头沿无向路行进。一段**正行**指极大连续的一批沿箭头走的边，反向走的边不计在其中。允许开头、结尾都逆行。

**定理 1。** 给定任意整数 $b\ge1$。设 525 删减后同一方向有 $R$ 条记录，原有 $n$ 条弦。可在至多 $2n+1$ 个接触时刻上取简单有向图，边数至少
$$
                        \frac{R}{32(2b+1)}-\frac n8 .                         \tag{1}
$$
每个顶点 $v$ 满足如下性质。只留时刻严格早于 $v$ 的点和边。从任一直接前驱 $u$ 出发，走至多 $b$ 段正行，不论途中如何逆行、如何换列，均到不了 $v$ 的任何较晚直接前驱。进而每个无向简单圈至少有 $b+1$ 个局部极大点，围长至少为 $2b+2$。

这里允许使用整个 $v$ 以前的图，包括 $[A_v,v)$ 内的点。529 的限制只用 $A_v$ 以前的图，而且用两个前驱在同一串内相隔多少个标号来计转向。现在即使只取相邻两个前驱也成立。

<a id="build"></a>

## 2　多留几个中间时刻

将 525 原来的四种颜色细分成原始序号模 $4(2b+1)$ 的颜色。取记录最多的一种颜色，逐中心连相继两次出现。只在这个子表里连边，故每列只少末项一次。所得图至少有 $R/(4(2b+1))-n$ 条边，仍有 544 的距离次序。

在每条边 $u\to v$ 的原始列 $j$ 上，标出 $u$ 之后第 $4,8,\ldots,8b$ 次原始接触。最后一次离 $v$ 至少还差四步。给各接触独立着黑白两色，保留两端黑、且 $2b$ 个标出时刻中至少 $b$ 个白的边。两端和这批时刻互异，每条边保留概率至少为 $1/8$，取达到期望的着色。这就给出 (1)。对保留边取其任意 $b$ 个白时刻 $g_1<\cdots<g_b$。置 $g_0=u,\ D_i=g_i-a_j$，则
$$
   d_{g_i}>129D_{i-1},\qquad D_i>d_{g_i},\qquad
                      d_v>129D_b .                                \tag{2}
$$
由 544，这些白时刻逐个满足私有时刻性质。全图仍满足 545 式 (4) 的有向路长度估计。颜色可在全图统一选择。没有按 $b$ 次独立筛选边而付指数损失。

<a id="walk"></a>

## 3　转向后还可能从多远的左边绕过来

固定 $u\to v$。从 $u$ 在严格早于 $v$ 的图中走。先走任意一段逆行，再反复走一段正行及任意一段逆行，其中逆行可以为空。断言在第 $i$ 次正行及其后的逆行结束时，所在点 $r$ 满足
$$
                a_j-4D_i\le r\le g_i,\qquad l_r\le 3D_i .         \tag{3}
$$
在本轮正行中也不会达到 $g_i$。在初始逆行后用 $i=0$。确实 $l_u\le D_0$，逆行时窗口长度递减，水平位移小于 $1.02l_u$。

设 (3) 已对上轮成立。若本轮正行越过 $g_i$，取首次越过的边 $p\to s$，有 $p<g_i<s<v$。当 $p\ge u$ 时与私有时刻性质矛盾。否则 $p<u$，且由上一轮终点 $r$ 到 $p$ 沿箭头走，故
$$
            p\ge a_j-4D_{i-1},\qquad l_p\le5D_{i-1}.
$$
第二项在 $p=r$ 时由 (3) 得到，在 $p>r$ 时用 $l_p<p-r$。令 $h$ 为 $p\to s$ 的中心，则 $h\ne j$，因为 $p<u<s<v$ 且同列只连相继记录。于是
$$
          a_j-10d_{g_i}<a_j-10D_{i-1}
                     <p-1.02l_p<a_h<g_i .
$$
这又违反 531 对 $j$ 在 $g_i,v$ 处的两次记录所给的空矩形。故正行终点 $w<g_i$。因正行非空，有
$$
             l_w<w-r\le D_i+4D_{i-1}<1.04D_i .
$$
若 $w\ge a_j$，后续逆行至多向左走 $1.02l_w$。若 $w<a_j$，则 $w\ge a_j-4D_{i-1}$，用同一位移界也够。窗口长度不增加，得到 (3)。

最后 $g_b-u<(A_v-u)/100$，而任何较晚直接前驱 $u'$ 都有 $A_v-u'<(A_v-u)/100$。故不能到达 $u'$。在一个无向简单圈上取最大时刻 $v$，沿圈中不经过 $v$ 的部分从较早邻点走到较晚邻点，至少有 $b+1$ 段正行。每段末端要么在圈内转为逆行，要么接着走向 $v$，贡献不同的局部极大点。因此围长至少为 $2b+2$。$\square$

这给出一个必要条件。若内区复杂度除以弦数无界，那么对任意预定的 $b$，在上述图中仍须有边数除以原弦数无界的例子。固定围长下稠密图本身可以存在，尚须利用接触坐标和同列结构。

<a id="english"></a>

## English proof

Walk in the underlying undirected graph. Count a maximal nonempty run along arrows as one forward run and allow arbitrary backward runs.

**Theorem.** From $R$ records in the trimmed table of 525 in one direction, for any integer $b\ge1$, one can extract a simple directed graph on at most $2n+1$ contacts with at least
$$
                     \frac{R}{32(2b+1)}-\frac n8
$$
edges. In the graph strictly before any vertex $v$, one cannot go from an immediate predecessor to a later immediate predecessor using at most $b$ forward runs. Every undirected simple cycle thus has at least $b+1$ local maxima and length at least $2b+2$. This includes the entire prefix before $v$, even $[A_v,v)$, and does not require the two predecessors to be many positions apart.

**Extraction.** Use the largest color class after refinement modulo $4(2b+1)$ in each original column of internal records. Only connect consecutive records in this class in each column. This loses at most $n$ edges from its size. For each edge $u\to v$ on center $j$ mark the original contacts at offsets $4,8,\ldots,8b$ after $u$. Independently color all contact times black or white with equal probability. Keep an edge if both endpoints are black and at least $b$ marked times are white. The probability is at least $1/8$ and we take a coloring attaining at least the expectation. Choose $b$ such white times $g_1<\cdots<g_b$. Put $g_0=u$, $D_i=g_i-a_j$. As in 544,
$$
           d_{g_i}>129D_{i-1},\qquad D_i>d_{g_i},\qquad d_v>129D_b .
$$
Each white time has the private-point property. The directed path estimate (4) of 545 holds.

**Walk.** Start at $u$ and stay strictly before $v$. After an optional initial backward run and $i$ forward runs each followed by an optional backward run, the current vertex $r$ satisfies
$$
                    a_j-4D_i\le r\le g_i,\qquad l_r\le 3D_i .
$$
The initial case follows from $l_u\le D_0$, decreasing lengths and backward displacement below $1.02l_u$. Assume the preceding case and consider forward run $i$. If an edge $p\to s$ first crosses $g_i$, then $p<g_i<s<v$. For $p\ge u$ this contradicts 544. Otherwise $p\ge a_j-4D_{i-1}$ and $l_p\le 5D_{i-1}$ by the preceding bounds if $p=r$ and by $l_p<p-r$ if $p>r$. The center $h$ of that edge differs from $j$ since $p<u<s<v$ with consecutive edges in the chosen column. Hence
$$
          a_j-10d_{g_i}<a_j-10D_{i-1}<p-1.02l_p<a_h<g_i .
$$
This contradicts the vacant rectangle of 531 at $g_i,v$. The forward run therefore ends at $w<g_i$ and $l_w<w-r\le D_i+4D_{i-1}<1.04D_i$. The backward part moves left by less than $1.02l_w$ and decreases lengths, proving the induction.

Now $g_b-u<(A_v-u)/100$, whereas every later predecessor $u'$ has $A_v-u'<(A_v-u)/100$. On any cycle use its largest contact as $v$ and walk between its two neighbors in increasing endpoint order, avoiding $v$. The required forward runs end at distinct local maxima or continue to $v$. This proves the cycle bound. $\square$

Thus unbounded inner-zone density would persist, relative to the original number of chords, in such graphs for every prescribed $b$. Girth alone gives no linear bound here.
