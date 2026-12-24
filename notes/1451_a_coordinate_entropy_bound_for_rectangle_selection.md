# 1451　矩形第二选择引理的坐标熵界

2026-12-24 UTC · 手册第 2 问 · [密度界](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#main) · [紧例](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md) · [English proof](#english)

<a id="main"></a>

## 1　允许稀少横坐标携带很多不同纵坐标

设 $\mu,\nu$ 是两份有限带权点表，各有总质量一。以点 $p,z$ 为对角的闭轴平行矩形记为 $[p,z]_\Box$。给每对分配权
$0\le w_{pz}\le\mu_p\nu_z$，设 $\alpha=\sum w_{pz}>0$，最大覆盖权为 $D$。允许重复位置和退化矩形。以 $H$ 表示二进 Shannon 熵，下标 $x,y$ 表示坐标边缘分布。

**定理。** 写
$$
 h=1+\tfrac12(H(\mu_x)+H(\nu_x)).
$$
则
$$
                    D\ge 2^{-25}\alpha^2/h .                       \tag{1}
$$
也可互换两轴，或用 1430 的 $\log_2(8/\alpha)$ 作分母。尤其两端横坐标的熵都有界时，边权可以任意小，仍有 $D=\Omega(\alpha^2)$。

例如一张表的横坐标概率是有限截断后归一化的 $2^{-i}$，另一张表也如此，任意一个横坐标上的纵向分布都可以任意复杂。反过来，取 1429 的 $N=2^a$ 个位逆序点，在各层留两位自由，使用两份等权表，把每条边只取一个方向。此时 $\alpha\asymp a/N$，$D=O(a/N^2)$，$h=1+a$。所以不能在一般情形把 (1) 的 $h$ 换成 $o(h)$。

## 2　把同一张表装入许多层

用到 [加权矩形选择引理](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#main)，其证明从 [交叉族计数](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md) 得到。构造一份新的有限表，让每对至多在一个层级被使用，且每层任一位置至多看到一个局部副本。

把两份表各乘 $1/2$ 合并。一个字母由横坐标和来源表共同确定，按横坐标排序，打平时第一表在前。字母律 $\rho$ 的熵为 $h$。去掉零质量项。选整数 $k$ 和 $\eta>0$，置
$$
                  M=\left\lceil 2^{(h+2\eta)k}\right\rceil .
$$
从一条长度 $M$ 的区间出发，纵坐标就是区间参数，初始横坐标是空字。进行 $k$ 轮。

在同一个现有前缀下，按原纵坐标把仍活动的部分每单位长度分成一组，零头永久搁置。允许一组由几个区间组成，因为前几轮已经按字母拆开。每组按原两表合并后的纵坐标次序分段，段长分别为 $\mu_p/2,\nu_z/2$。把相应字母接到每段的当前前缀后。没有被用完的段可以在后续任意切细，原纵序不变。

最终用完整的字典序给每个终止前缀安排横坐标。中途停止的前缀可补一个专用末尾符号。细分到有限个最终小段，用段中点给定纵坐标，质量取段长。每组原来属于 $p$ 的一段和属于 $z$ 的一段之间，取段长乘积的
$w_{pz}/(\mu_p\nu_z)$ 倍作有向边权，下放到最终小段也按长度乘积。每一组的总边权为 $\alpha/4$。

一对小段被使用时，它们在本轮新写的字母上必然不同，在此前所有字母上相同。因此不能重复使用，所有边权都在相应质量乘积之内。同一层不同前缀的横向跨度不交，同一前缀不同组的纵向跨度不交。某一点若在本组若干矩形中，横、纵坐标分别按局部字母和原纵序单调映回，就得到这些原矩形的公共点。等价地，两轴上的每个端点序列都只细分了平局。因此每层每点承受的权至多 $D/4$。

<a id="count"></a>

## 3　保留下来的质量

完整的 $\rho$ 乘积树中，深度 $j$ 的前缀 $u$ 的理想质量是 $M\rho(u)$，其中 $\rho(u)$ 是字母概率之积。实际质量至多为理想质量，差额之和等于此前丢弃的总量。

对 $j\le k$，理想概率小于 $2^{-(h+\eta)k}$ 的前缀的概率之和为 $o(1)$，且对所有层一致。事实上 $k$ 个独立字母的负对数概率之和均值为 $kh$，方差为 $O_\rho(k)$，它还大于等于任何前缀的相应和。更精确地，在所有层**首次**低于此阈值的前缀互不包含，理想质量合计 $o(M)$。把这些前缀及后代上全部零头都计入这项。其余前缀每层至多 $2^{(h+\eta)k}$ 个，每个零头小于一。全程损失至多
$$
                   o(M)+k2^{(h+\eta)k}=o(M).
$$
于是共使用 $(1-o(1))kM$ 个整组。

新表质量除以 $M$，边权除以 $M^2$，两端使用新表的两份拷贝。所得总边权 $\alpha'=(1-o(1))k\alpha/(4M)$，深度至多 $kD/(4M^2)$。由 1430，
$$
 \frac{kD}{4M^2}\ \ge\
 \frac{2^{-23}(\alpha')^2}{\log_2(8/\alpha')}.
$$
先令 $k\to\infty$，用 $\log_2(8/\alpha')/k\to h+2\eta$，再令 $\eta\downarrow0$，得 (1)。$\square$

此处是两端的横坐标熵。在 [参数树的批次处理](1432_summing_the_prefix_bounds_by_the_logarithmic_mass_drop_of_side_subtrees.md#classes) 中，记录到达时间的熵可以逐路相加，而查询截止时间由对手选取。要直接用此法去掉那里的额外因子，还需要控制后一项，或取得只涉及一端的估计。

<a id="english"></a>

# A coordinate entropy bound for rectangle selection

**Abstract.** If both endpoint lists are concentrated on a few vertical lines in the sense of Shannon entropy, the depth bound for selected rectangles improves even at very low edge density. We prove this by repeating the incidence table at many scales. The horizontal order records successive letters. The vertical order is subdivided afresh inside each prefix.

## 1. The bound

Let $\mu,\nu$ be two probability lists of planar points. Give each ordered pair a weight $0\le w_{pz}\le\mu_p\nu_z$, of total $\alpha>0$. Write $D$ for the maximum total weight of the closed axis-parallel rectangles with opposite corners $p,z$ containing a common point. Coordinates and sites can repeat. Let $H$ denote Shannon entropy in bits. Subscripts denote coordinate marginals.

**Theorem 1.** Put $h=1+(H(\mu_x)+H(\nu_x))/2$. Then
$$
                      D\ge 2^{-25}\alpha^2/h .                    \tag{1}
$$
The same holds with $y$ in place of $x$. One can also use $\log_2(8/\alpha)$ as denominator by the [density bound](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#main).

For example, on each list the horizontal probabilities may be proportional to $2^{-i}$ for $1\le i\le m$, with arbitrary conditional vertical distributions. Then $D=\Omega(\alpha^2)$ uniformly in $m$. The dependence on $h$ in (1) is sharp in general. On two uniform copies of the [bit-reversal example](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md) with $N=2^a$ points and two free bits at each level, orient each selected edge once and give it weight $1/N^2$. Then $\alpha\asymp a/N$, $D=O(a/N^2)$ and $h=1+a$.

## 2. Repeating the table in the same plane

We apply the [weighted selection lemma for rectangles](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#main), which follows from the [crossing-family count](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md). Combine the two lists with masses divided by two. A letter specifies the horizontal coordinate and the list, ordered first by coordinate and then by list. Its law $\rho$ has entropy $h$. Remove entries of zero weight. Fix an integer $k$ and $\eta>0$ and let
$$
                    M=\lceil 2^{(h+2\eta)k}\rceil .
$$

Begin with an interval of length $M$. Its parameter is the vertical coordinate, and every element initially has the empty horizontal word. Do the following for $k$ rounds.

Within each current prefix take consecutive groups of unit mass in the original vertical order among the still active elements, retiring the final remainder permanently. A group may be a union of intervals. Subdivide each group according to the vertical order in the combined table, with lengths $\mu_p/2$ and $\nu_z/2$ and any fixed tie breaking. Append to each piece the letter of its entry. Later subdivision preserves vertical order.

At the end assign horizontal coordinates in lexicographic order of the final words, using a special terminal symbol for early retirement. Subdivide into the finitely many final intervals and give each interval its midpoint as vertical coordinate and its length as mass. In every unit group join the part for $p$ to the part for $z$ with weight equal to the product of their lengths times $w_{pz}/(\mu_p\nu_z)$. Distribute this weight to their final subintervals by the same rule. The total edge weight in a group is $\alpha/4$.

Whenever a pair of final subintervals is used, its two words agree through all earlier rounds and differ at this round, since the two letters have different list tags. Thus no pair is used twice. All edge weights are bounded by the products of the corresponding masses.

Within a round different prefixes have disjoint horizontal spans, and different groups of the same prefix have disjoint vertical spans. If several rectangles in a group have a common point, their originals do too. In both coordinate orders every strict comparison in the original table is preserved, so disjoint original intervals on either axis remain disjoint. Consequently the depth contributed by a round is at most $D/4$.

## 3. The number of full groups

For a prefix $u$ let $\rho(u)$ be the product of its letter probabilities. Its mass in the construction is at most its ideal mass $M\rho(u)$, by induction. In the product tree take the first prefixes of probability less than $2^{-(h+\eta)k}$ up to depth $k$. These are disjoint events. Their total probability is $o(1)$ as $k$ tends to infinity. Indeed the sum of the negative logarithms of the probabilities of $k$ independent letters has mean $kh$ and variance $O_\rho(k)$. It dominates every prefix sum, so Chebyshev's inequality suffices.

All losses at these prefixes and below them cost at most $o(M)$. The other prefixes number at most $2^{(h+\eta)k}$ at each depth, and each remainder has mass less than one. Thus the total loss over all rounds is bounded by
$$
                       o(M)+k2^{(h+\eta)k}=o(M).
$$
The number of unit groups is therefore $(1-o(1))kM$.

Divide masses by $M$ and edge weights by $M^2$, using two copies of this new probability list. The total edge weight is $\alpha'=(1-o(1))k\alpha/(4M)$ and the depth is at most $kD/(4M^2)$. The density bound gives
$$
       \frac{kD}{4M^2}\ \ge\
              \frac{2^{-23}(\alpha')^2}{\log_2(8/\alpha')}.
$$
Let $k$ tend to infinity, using $\log_2(8/\alpha')/k\to h+2\eta$, and then let $\eta$ decrease to zero. This gives (1). $\square$

In the [application to paths in a parameter tree](1432_summing_the_prefix_bounds_by_the_logarithmic_mass_drop_of_side_subtrees.md#classes), the entropies of the record arrival times can be summed along paths. The query cutoff times are chosen by the adversary. Formula (1) charges for both, so a further step is needed for that application.
