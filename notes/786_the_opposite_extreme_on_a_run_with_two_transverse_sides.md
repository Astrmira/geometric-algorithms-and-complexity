# 786　反端见证的两侧都是横切时，特殊片只能把费用送到三处

2026-12-19 · [English proof](#english) · [内部信号](785_which_roof_marks_force_a_signal_inside_the_expanded_run.md#main) · [出界](784_probes_leaving_their_cell_and_two_incompatible_height_intervals.md#separate) · [长侧线](783_an_interior_trace_and_a_distant_stop_on_one_probe.md#main) · [两先验表](782_two_independent_reserves_and_direct_signals_at_corners.md#two) · [未配对](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local) · [外缘](621_extreme_fold_chords_survive_parallel_subdivision.md#main) · [有界重](745_the_opposite_blue_side_is_free_on_paths_with_a_common_fold.md#depth)

<a id="main"></a>

## 1　要估计的名单

取 782 的 $\mathcal Q_3$ 和 776 第 1 节的两棵树。上树取 $t=\min_X b_i$，$s=\max_X a_i$，下树翻转。整条路径有一道公共严格内部折线。对节点 $X$ 在两头按 741 各借一排，从相应端线 $t$ 依 782 微移。在所借排有一横侧和一直接侧时**一律靠直接侧**。用 $D_1^+,D_2^+$ 表示 741 扩宽后两条实际红弦的正起步穿越名单。令
$$
              W_X=\sum_{i\in D_1^+\cap D_2^+}
                           (p+{\bf1}_{i\in G}).
$$
本篇用 776 的 $\mathcal X$，即达到 $s$ 的每一列所属排都以两条横侧为红侧。按 $2^j\le|\{i\in X:b_i=t\}|<2^{j+1}$ 分档，下树用相应端。

**定理 1。** 对每一档 $\mathcal X_j$ 和某个统一的 $\gamma>0$，
$$
                \mathbb E\sum_{X\in\mathcal X_j}e^{\gamma W_X}
                         =O(N).                                   \tag{1}
$$
本项没有把反端的逐列价格乘以该列在树中的出现次数。

<a id="own"></a>

## 2　先在见证格内走

选任一达到 $s$ 的列。记其格为 $Q$，两横侧 $x=a,b$，$a<b$。以下也用 $t,s$ 表示扩宽后的接线。定左右使 $t$ 在左探针处横标小于 $a$，在右探针处大于 $b$。这是因为接线直通并穿过 $Q$ 排的两个开红侧。直到 $s$ 的每道共同接线也如此。对左、右外探针，若为横侧的内移，横标就在 $[a,b]$ 外。若为直接侧的内移则 $x$ 严格单调。

在 $Q$ 内从 $t$ 开部穿过 $s$ 开部连向以下目标 $w$。它们都在 $s$ 后，经过的上片数有绝对上界。

* 若 $s$ 由 633 第 1 节的横侧分点选出，沿其产生方向从 $s$ 走回该分点，用先遇到的分点。它在 $s$ 后，因为闭红侧上没有分点。从 $s$ 到所用分点的开段没有共端标记。从同一横侧紧旁取起点靠近 $t$ 的端点。过 $s$ 后至多两次换面，末点处的其他接触不另计。具体地，侧上开段邻接的仿射片在紧内侧仍是原片。可能只在目标点接触侧的片不能横截趋向该点的最后小段，因为最后的侧段及一内侧点在末片闭包内，末片凸。若有共端，用相同的一侧极限。
* 若 $s$ 由 781 的原位置读数产生，恰在 $s$ 就用 785 第 3 节。否则被隔开的单格在 $s$ 后，用产生它的点，只经一片。
* 若 $s$ 是本排外缘，在另一面取邻接它的特殊片 $P$。在 $P$ 中取一处屋面标记，或零厚点，或一条外缘与直接侧的交点。必有一项可取。否则 $P$ 不能碰任何斜侧。确实接触直接侧的闭段的端点是角或外缘端，单点接触也在这些位置中。若只用横侧且无标记，每条折线边都贯穿两横侧，按次序夹住该片的只有两道，所得四边形常规，矛盾。$s$ 的两端都在本排开侧且没有屋面标记，因此所取点严格在另一方。沿直段穿过 $s$ 以后在凸片 $P$ 中只经一片。

所有从边界选目标的直段都可从 $t$ 开部的一个小区间起步，开段在开投影内，穿过 $s$ 的相对内部。第一项的有界片数也可直接将侧段分成每个真实换面之间的闭区间，在各段开部取一点。其紧内侧仍在同一片。依次通过这些片之间的共同横弦即可，末段用凸性。$Q$ 的开部没有真顶点。

若到达 $w$ 时还在两探针之间，按 785 的信号或零厚读法。否则在 $w$ 以前先穿出某条直接探针，按 784 引理 2。确实横侧探针在 $[a,b]$ 之外。穿出点可在 $Q$ 的开投影中取一般点。所穿探针对应的所借格不可能也是 $Q$，因为其起点在 $[a,b]$ 外。所有需固定的目标为有限种，微移事前避开它们。

<a id="other"></a>

## 3　从对岸特殊片借来的端线

余下的选择来自 628 的未配对红小边。若这条小边含本端分点，已用第 2 节。否则它在 $s$ 以后，否则长列内已有未配对小边。记另一端为 $g$。沿同一横侧，从 $t$ 经过 $s$ 到 $g$ 都在同一分点间隔内。故紧靠真实上高，对岸是同一只 $Q'$，在 $s,g$ 处都普通直通，$[s,g]$ 这条红小边正对 $Q'$ 的一张特殊片 $P$。从 $t$ 到 $s$ 在 $Q'$ 仍是同一排，$s$ 为该排外缘。

若 $X$ 在此处还含对岸列，则该列也达到 $s$，因为下一片已经特殊。本定理的假设要求这一排仍为两横侧。于是可改用它自身的外缘，已在第 2 节。以下设该侧在 $X$ 的外边界上，$Q'$ 就是外借探针的格。

若对岸排也是两横侧，用所取探针从 $s$ 反向扫到 $t$。$s$ 是外缘，从该排的任一横侧都可读回微移起步，见 742 及 780 第 5 节。原实际正起步穿越反向即为负起步，故 $W_X$ 不超过此起步的单侧负起步价。给定 $Q'$ 和这排的 $s$，$t$ 是该排的端线，依 781 只有常数种。每种 $t$ 的探针起点在同一档仅用有界次，见 745 第 2 节。这样逐单侧价格求和即可。这里特意使用 $s$ 自己的外缘身份。

<a id="mixed"></a>

## 4　一横一斜，下一道折线去哪里

只余 $Q'$ 的这一排一侧 $x=c$ 与 $Q$ 相接，另一侧在直接边 $e$ 上。必要时翻转坐标，令 $c=b$，$Q'$ 全在 $x\ge c$，并把 $e$ 的内移线叫右探针 $r$。$s$ 的另一端在 $e$ 的开侧。沿 $x=c$ 的红段从 $s$ 走到 $g$，令 $u$ 是 $Q'$ 中折线 $g$ 的另一端。$u$ 不能回到 $x=c$，它不在 $s$ 上。两道折线都是 $P$ 的边。分三种。

**一、$u$ 在 $e$ 上。** 此时 $P$ 是 $s,g$ 与两条红侧围住的四边形。四顶点都属于 $P$，而四条线都约束 $P$。若在两条红段上均无屋面标记，这就是常规片。若 $x=c$ 上沿这条红段含屋面标记，取该标记为 $w$。它与 $s$ 不同，因为 $s$ 的这一端接在一张常规片上。可从 $Q'$ 内 $t$ 的开部连向 $w$，过 $s$ 后只在 $P$ 中，按下段的内线处理。否则标记只能在 $e$ 上。直接侧开部没有 620 屋面标记，故 $u$ 是前方投影角。沿 $e$ 从 $s$ 到这个角都在 $P$ 上。右探针从 $s$ 到走出 $Q'$ 只用常数片。确实微移趋零时该段收敛到此侧段，除 $P$ 外只可能用到在两头入射的片，入射数有界。其余闭片均同这闭段不交。故用 784 第 3 节末句。

**二、$u$ 不在 $e$ 上，且是角、屋面标记或落在另一斜侧上。** 令 $w=u$。若属于零边就用零厚读法，否则用 785 引理 1。由凸性，选在 $Q'$ 内和右探针内侧的 $t$ 上小区间，直段穿过 $s$ 后只在 $P$ 中。目标不在 $e$ 上，可预先取微移足够小使它在右探针的严格内侧。第一种中 $x=c$ 上的目标同理。若直段先穿出，只能穿出左侧的直接探针。左横侧探针的横标小于 $a$；左探针的格也必不同于整个落在 $x\ge c$ 的 $Q'$。故仍由 784 引理 2。否则用 785 第 3 节。

**三、$u$ 在另一条横侧 $x=c'$ 的开部，$c'>c$，且未标记。** $P$ 在这一侧含正长边。否则有两条折线共端，已经有标记。在该边开部取一点 $w$，避开 $e$，按上一种作短内线。先从左探针走出仍按上段。设 $w$ 严格在两探针之间。

此时沿 $r$ 行进时 $x$ 增加。为证这一点，沿 $x=c$ 把从 $t$ 到 $g$ 的方向定为向上。折线 $g$ 贯穿左右横侧，把投影分成上下两块。$t,s$ 的另一端都在下块的斜侧链上，从左到右先 $t$ 后 $s$。否则两弦相交。凸投影的下侧链沿 $x$ 单调，$e$ 在这条链上，故微移后 $x$ 也增加。这个论证允许下侧链折转。先前每条接线在左探针处横标小于 $a$，在右探针处大于 $b$。右探针退出 $Q'$ 的横标至多 $c'=x(w)$。现在用 784 第 3 节。即使沿右探针从 $s$ 开始还要经过许多片，内线也只需一片。

以上穷尽了 $g$ 的另一端。应用提前穿出的论证时，所有内线均可微调起点，取穿出点在开投影中，避开 784 的有限禁点。

<a id="sum"></a>

## 5　按档求和

除第 3 节对岸两横侧的反向单侧价格外，所用量均为给定 782 对应先验表后有统一指数矩的固定探针估计。每次只用有限种方向、检验族和固定步数，分别取最大。这些估计不条件于原节点存在。按 745 的同档有界重及 782 第 4 节求和，得到 (1)。反向单侧价格已在第 3 节验证了相同的重数条件。$\square$

<a id="english"></a>

## English proof

### Statement

Use $\mathcal Q_3$ of 782 and the two trees of 776 Section 1 on a whole path with a common strictly interior fold. On the upper tree let $t=\min_X b_i$, $s=\max_X a_i$, reversing on the other tree. Borrow one run on each side as in 741 and take the probes at $t$ as in 782. In a mixed borrowed run always probe near the direct side. Let
$$
               W_X=\sum_{i\in D_1^+\cap D_2^+}(p+{\bf1}_{i\in G})
$$
use the positive-start crossing lists on the two expanded red chords of 741. Consider $\mathcal X$ of 776, where every column attaining $s$ belongs to a run with two transverse red sides. Group by $2^j\le|\{i\in X:b_i=t\}|<2^{j+1}$ with the corresponding endpoint on the lower tree.

**Theorem 1.** For each class and a uniform $\gamma>0$,
$$
                   \mathbb E\sum_{X\in\mathcal X_j}e^{\gamma W_X}
                            =O(N).                                 \tag{1}
$$

### Inside an attaining cell

Choose an attaining column in $Q$ with transverse sides $x=a,b$, $a<b$. Use $t,s$ also for the expanded joins. Order the ends so that the left probe has abscissa below $a$ on $t$, the right probe above $b$. Indeed the join continues straight across both open red sides of the run. Every common join through $s$ has the same property. A shifted transverse probe is thus outside $[a,b]$. A shifted direct side has strictly monotone abscissa.

In $Q$ join the open $t$ through the open $s$ to a position $w$ as follows.

* For a mark of 633 Section 1 selecting $s$ on a transverse side, use the first mark met going back from $s$ towards it. It is beyond $s$ since the closed red side of the long column has no mark. The intervening open segment contains no shared-endpoint mark. Start close to the corresponding endpoint of $t$. After $s$ at most two changes are needed, allowing other contacts at the endpoint. Open side intervals keep their incident panels a little inside. A panel touching only the target cannot cut the last short portion because the last side segment and a nearby interior point are in the same convex closed panel. Use one-sided limits for shared endpoints.
* For the extra primary selection of 781 use 785 Section 3 if exactly on $s$. Otherwise the isolated singleton is beyond $s$ and its source position is reached in one panel.
* For an outer chord $s$ of this run use the special panel $P$ across it. Take a roof mark in $P$, a zero-thickness point, or an endpoint of an outer chord on a direct side. One exists. Otherwise $P$ meets no slant, since a segment on a direct side ends in a corner or outer-chord endpoint, and a point contact is also such a position. With only transverse sides and no marks all fold edges cross between the two transverse sides, with just two bounding the panel in order. This makes it regular. Both endpoints of $s$ are unmarked on open sides of the run, so the chosen point lies strictly beyond it. After crossing $s$ the trace lies in the convex $P$.

For each boundary target one can start in a small open interval of $t$ and run in the open projection to the target through the relative interior of $s$. In the first case one can put a point inside every open side segment between changes. Nearby trace points stay in the corresponding panels and consecutive ones are joined across their common chords. Use convexity on the last piece. There are no internal roof vertices.

If $w$ stays between the probes use the signals or zero endpoint of 785. Otherwise the trace leaves through a direct probe before $w$, and Lemma 2 of 784 applies. A transverse probe has abscissa outside $[a,b]$. The crossing can be generic inside $Q$ and the probe belongs to a different cell since its start lies outside $[a,b]$. Preset offsets can avoid all fixed target choices.

### An endpoint borrowed across an unmatched edge

The remaining source is an unmatched red edge of 628. An edge containing a mark for this end was already handled. Otherwise it is beyond $s$ since the long column has no unmatched edge inside. Let $g$ denote its other end. On this transverse side the entire interval from $t$ through $s$ to $g$ lies between the same consecutive marks. Hence the opposite cell $Q'$ just inside the roof is fixed. At $s,g$ there are ordinary straight continuations, and the red segment between them faces a special panel $P$ of $Q'$. From $t$ to $s$ the opposite side uses one run with outer chord $s$.

If the opposite column there belongs to $X$, it also attains $s$ since the next panel is special. By hypothesis the run has two transverse sides. Apply the preceding argument to its own outer chord. Otherwise this is the outside of $X$ and $Q'$ is the borrowed cell.

If the borrowed run also has two transverse sides, reverse the chosen probe from $s$ to $t$. The outer chord $s$ supplies the offset start on either transverse side by 742 and 780 Section 5. Positive starts become negative starts, so the single reverse-start negative price bounds $W_X$. For fixed $Q'$ and this run's $s$, there are only boundedly many choices of $t$ by 781. Each corresponding start on $t$ has bounded use within the class by 745 Section 2. This pays the reverse price using the outer-chord status of $s$.

### The mixed case

The borrowed run now meets $Q$ along $x=c$ and has a direct side $e$. Reflect so that $c=b$, $Q'$ lies in $x\ge c$, and the right probe $r$ is near $e$. The other endpoint of $s$ is in the open side on $e$. Follow the red segment on $x=c$ to $g$ and let $u$ be the other endpoint of fold $g$ in $Q'$. It cannot return to $x=c$ and is not on $s$. Both folds bound $P$.

**Case 1.** If $u$ lies on $e$, the four lines of $s,g$ and the red sides support $P$, and all four corners belong to $P$. Thus it is this quadrilateral. Without a roof mark on either red segment it would be regular. For a mark on $x=c$ use the mark as $w$. It differs from the endpoint of $s$ which adjoins a regular panel. Join it from the open part of $t$ inside $Q'$, crossing $s$ into $P$, as in Case 2. Otherwise the mark is on $e$. The open direct side has no roof mark of 620. Thus $u$ is the forward corner. The whole side interval from $s$ to that corner is in $P$. The probe sees only boundedly many pieces from $s$ to exit. In the zero-offset limit this segment converges to the side interval. Apart from $P$ only panels incident to its two endpoints can be used, with bounded valence. All remaining closed panels miss that closed interval. Use the short case at the end of 784.

**Case 2.** Suppose $u$ is off $e$ and is a corner, a roof mark or a point on another slant. Take $w=u$. Use the zero case on a zero side and otherwise Lemma 1 of 785. By convexity, from a small interval of $t$ inside $Q'$ and inside the right probe the trace crosses $s$ and then uses only $P$. The target misses $e$ and is strictly inside the right probe for sufficiently small preset offsets. This also handles the mark on $x=c$ in Case 1. An earlier exit can only use a left direct probe. A left transverse probe has abscissa below $a$ and the left probe cell is different from $Q'$ which lies in $x\ge c$. Use Lemma 2 of 784 in this event and 785 Section 3 otherwise.

**Case 3.** The endpoint $u$ is unmarked in the open opposite transverse side $x=c'>c$. There is a positive side of $P$ there, for otherwise two folds share an endpoint, which would be marked. Take $w$ in that open side off $e$ and use the same short trace. An earlier exit through the left probe has just been handled. Suppose $w$ is strictly between the probes.

The abscissa increases along $r$. Orient the direction from $t$ to $g$ on $x=c$ upwards. Fold $g$ spans left to right, separating the domain into two parts. The other endpoints of $t,s$ lie on the lower slant chain in order $t$ then $s$ from the left, since otherwise the chords cross. This chain of the convex projection is monotone in $x$ and contains $e$. Thus $x$ increases also on the shifted line. This permits bends of the lower chain. Each earlier join has left abscissa below $a$ and right abscissa above $b$. The right probe exits $Q'$ by abscissa $c'=x(w)$ at the latest. Apply 784 Section 3. Only one panel is needed by the trace beyond $s$ whatever the length of the right scan.

These cases exhaust the other endpoint of $g$. For an early exit vary the starting point so the crossing is interior and avoids the finite exclusions of 784.

### Summation

Except for the single reverse price in the transverse borrowed run, these are uniform conditional exponential moments for a fixed probe pair given the appropriate prior of 782. Only boundedly many choices of direction, family and fixed number of steps are used. Take the maxima separately without conditioning on the actual node. Bounded overlap within the class by 745 and Section 4 of 782 give (1). The reverse price has the required multiplicity by the transverse case above. $\square$
