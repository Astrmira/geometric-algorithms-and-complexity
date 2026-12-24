# 1431　任意权重的前缀分割，只按到达批次数付对数

2026-12-24 UTC · 手册第 2 问 · [共同拐角](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#stairs) · [递增选择下界](1424_bit_reversal_forces_logarithmic_cost_even_for_increasing_selections.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个记号阻断哪些记录

有 $b$ 批记录。每条记录有时间 $i\in[ b ]$、序号 $a\in[ s ]$、正权，原始总权为 $U$。一个记号 $(j,t)$ 表示在第 $j$ 批加入后，按 $t$ 分开整个前缀的序号。对任意截止时间 $T$ 和锚序号 $x$，称一条 $i\le T,\ a\ne x$ 的记录被阻断，若存在记号满足
$$
                      i\le j\le T,\quad
                         \min(x,a)\le t<\max(x,a).
$$
若锚序号在该记录或更早的某批已被选取，那么选取已阻断的记录会被相应记号分开。不要求每个子时间表自身出现锚序号。

**定理。** 对任意 $w>0$，用
$$
                    O\left({U\over w}\log(2\min(b,s))\right)        \tag{1}
$$
个记号，可使对所有 $T,x$，尚未阻断的异序号前缀记录总权小于 $w$。$U<w$ 时无需记号。若只援引经典矩形强网，费用再乘 $O(\log\log(4\min(b,s)))$。

## 2　先以总权为参数

对 $a>x$ 的方向，将记录放在 $(i,a-1)$，锚点在 $(T,x)$。它们张成的闭矩形恰为全部可用阻断位置。对 $a<x$ 反转序号处理。在任一方向，若未阻断记录权达到 $w/2$，以同一锚点张成的全部相应矩形之并就是一个漏掉的阶梯区域。由 1430，用 $O((U/w)\log(2U/w))$ 个记号即可排除，$U\ge w$。端点全为整数，任意刺点的两坐标同时向下取整保留每次命中。去掉从未命中目标矩形的点后，所用分界均合法。

<a id="compress"></a>

## 3　一个坐标的有效长度

先按序号分块，目标块重 $bw$。将原始权超过它的单序号独立成块。在其间从左向右贪心装下尽量多的完整序号，每块至多 $bw$，包括零权序号。每段内相邻两块总权大于 $bw$。若分出一个以上的块，则 $U>bw$，块数 $O(U/(bw))$。所有块之间的分界在**每一批**都放一次，费用 $O(U/w)$。因此只有记录与锚序号同块时还要处理，单序号块无需处理。其余各块用第 2 节，费用合计 $O((U/w)\log(2b))$。

反过来按时间分块，目标块重 $sw$。同理让超重单批独立成块。在每个非末块的末批放入所有 $s-1$ 个分界，并在最后一块若为超重单批时也这样做，费用 $O(U/w)$。来自截止时间所在块以前的记录全部被阻断。只需处理截止时间所在的非超重块，其权至多 $sw$，得 $O((U/w)\log(2s))$。取较好的一种。$\square$

## 4　上界的阶

在 $b=N,\ s=N^2$ 的 1424 构造中，若未被分开的递增选择总权为 $q$，以其第一条记录的序号为锚，则至少 $q-1/N$ 的异序号权没有阻断。取 $w=q/2$，可见 (1) 中的对数在最坏情形下不能删去。

<a id="english"></a>

## English proof

There are $b$ batches of positive-weight records with labels in $[s]$, of total weight $U$. A mark $(j,t)$ blocks a record $(i,a)$ for a query $(T,x)$ if
$$
                  i\le j\le T,\qquad\min(a,x)\le t<\max(a,x).
$$
For every $w>0$ we can leave weight less than $w$ in unblocked records with $i\le T$ and $a\ne x$ for every query, using $O((U/w)\log(2\min(b,s)))$ marks.

For $a>x$ represent the record by $(i,a-1)$ and the query by $(T,x)$. The closed box on this pair is exactly the allowed region for a mark. Reverse the labels for the other direction. For each direction hit all unions of such boxes of weight at least $w/2$ with a common query corner, using Note 1430. Rounding downward on both axes preserves every hit by integrality of the endpoints. This gives cost $O((U/w)\log(2U/w))$ if $U\ge w$, with no cost otherwise.

To obtain the batch bound, split the labels into consecutive blocks of weight at most $bw$, isolating any heavier single label. Pack greedily in each intervening run. Two successive greedy blocks in a run have combined weight greater than $bw$. If there is more than one block, their number is $O(U/(bw))$. Mark every block boundary at every batch, at cost $O(U/w)$. A remaining record and its anchor must be in the same block. Singletons need no internal marks, and the preceding bound on all other blocks gives the required logarithm of $2b$.

Alternatively group consecutive batches with budget $sw$, isolating heavier batches. Use all cuts at the end of each nonfinal block and also at a heavy final singleton. This costs $O(U/w)$ and blocks all earlier blocks. Only the block containing the query time still matters, giving the logarithm of $2s$. The example of Note 1424 with the first selected label as anchor shows that the logarithm can be necessary.
