# 738　共同扫描中有一处很快停下，就能给每一条弦定价

2026-12-19 · [English proof](#english) · [读回](735_recovering_insertions_at_the_first_disagreement_of_many_scans.md#moment) · [共同符号](736_a_simultaneous_fold_before_the_first_of_many_wall_targets.md#main) · [首次不同步](737_exponential_agreement_of_chord_lists_at_every_common_fold.md#read)

<a id="main"></a>

## 1　还可以选哪面墙来收取全部费用

用 737 的固定扫描族。令 $k_l$ 为所有图在共同折点 $l$ 之后所余上片数的最小值。允许图数任意大。对 $k\ge1$ 记
$$
           T_k=\max_{l:\, k_l\le k}\max_i |D_i(l)| .
$$
在同一位置，只要有一张图很快停止，**任意**一张图上切开弦的标签都算。每张标签在别的图中可从反向穿过，可只经过一部分图，也可只在这一张出现。

**定理 1。** 对整数 $q\ge0$ 有
$$
       \mathbb E{T_k\choose q}
                 \le [(k+5)(1-\theta)/\theta]^q,\qquad
         \mathbb E\exp\left(\frac{\theta T_k}{4(k+5)}\right)\le2 . \tag{1}
$$
可以让候选位置依赖恢复结果。$T_k$ 计一张图的整份名单，不能把 737 的两两差界对所有其他图简单求和。

<a id="proof"></a>

## 2　把失去公共换面的方式分开

取实现 $T_k$ 的位置 $l$ 及图 $i$。原公共片为 $p_1,\ldots,p_{l+1}$。把 $D_i(l)$ 的任一非空子集 $J$ 放回，读全部新字的最长公共前缀 $C$。第 $i$ 张图的原折点一定不再可用。列出如下候选。

* $C$ 末尾的至多 $k+1$ 项。
* 若有字恰在此结束，取其中一张图最后的下支撑，否则取两种不同后继。

所有图从同一真上片起步，$C$ 非空。若它的末项属于 $J$，已经取到。若末项属于 $p_1,\ldots,p_l$，按 737 第 3 节至少取到一张放回者。

最后设末项在上述两类之外。任何一张图若还能到达原折点且在此取原上沿，$p_l,p_{l+1}$ 仍连续，737 第 2 节证明 $C$ 不会到达这样的末项。任何一张图若在原折点以前封口，其字也只用原前 $l$ 项和 $J$。因此**每一张图**都到达其原折点的横标，且在该处用严格低于原上沿的新增上片。在第 $l$ 处恰好提前封口也按前一类封口处理。

取原来只剩至多 $k$ 个后续上片的图。在 $C$ 的这个末项以前，已读过该处的新增上片。此后到 $C$ 的末项只可能有至多 $k$ 个非新增符号，因为各原尾片同新格的交为区间。故最后 $k+1$ 项里已有 $J$。整个读法至多给 $k+5$ 项，逐次删除，照 735 第 3 节求和。$\square$

<a id="rank"></a>

## 3　终点有多种选择时怎样收费

另给每条扫描预定若干可用停止横标，或多套事前规定的图族。每一**套**给定全部图及各自一条停止规则，按正整数 $j$ 排序。对第 $j$ 套和整数 $k\ge1$ 写 $T_{j,k}$。不要求不同套的观察位独立。存在有统一指数尾的 $Z$，使所有 $j,k$ 同时有
$$
 T_{j,k}\le C\theta^{-1}(k+5)
        \big(1+\log j+\log(1+\log k)+Z\big).                     \tag{2}
$$
照 736 第 3 节，对 $k$ 取二次幂，对套号减 $2\log j$ 即可。没有为一套中墙的数目乘上费用。多套也可按事前次概率 $\pi_j$ 把 $\log j$ 换成 $\log(1/\pi_j)$，只对正权项。这里的不同规则均为固定截断或原格的投影端。

例如，沿每条扫描先定一串物理位置，各图均在第 $j$ 个位置与实际封口的较早者停止，位置不足时读到封口。若一个共同折点前每张图都经过了至少 $j$ 个位置，就不能用第 $j$ 套。适用的情形是**最多**经过了 $j-1$ 个，且第 $j$ 个位置或封口在某面墙上很快就到。位置与折点重合时可向后作固定的充分小扰动，以保留紧接着的一片。

<a id="english"></a>

## English proof

Use the fixed charts and common folds of 737. Let $k_l$ be the minimum number of remaining upper pieces after fold $l$ among all charts. For $k\ge1$ put
$$
       T_k=\max_{l:\,k_l\le k}\max_i |D_i(l)|.
$$
This counts all chords cut in one chart, even if they are absent in other charts or cross in different directions.

**Theorem.** For every integer $q\ge0$,
$$
       \mathbb E{T_k\choose q}\le [(k+5)(1-\theta)/\theta]^q,\qquad
       \mathbb E\exp\left(\frac{\theta T_k}{4(k+5)}\right)\le 2.
$$

**Proof.** Reinsert any nonempty subset $J$ at a maximizing fold $l$ and chart $i$. Its old fold point disappears in chart $i$. Read the longest common prefix $C$ of the new words. List its last $k+1$ symbols or all available symbols. If any chart ends here, add the last lower support of one ending chart. Otherwise add two distinct successors.

All words start with the same permanent upper support. If the last symbol of $C$ belongs to $J$ or the first $l$ old supports, the list succeeds by 737. In the remaining case, no chart can still contain the old fold point. Such a chart would preserve the two consecutive pieces, forcing the prefix to end earlier since chart $i$ lost the point. Nor can any chart close at or before the old abscissa, since its entire word would use only $J$ and the first $l$ supports.

Every chart thus has a strictly lower inserted upper piece at the old abscissa. In the chart with at most $k$ remaining old pieces this inserted piece has been read before the last symbol of $C$. Each old tail piece can supply at most one interval of the new boundary. Hence the last $k+1$ symbols include an insertion. Apply iterated deletion with at most $k+5$ choices and sum as in 735. $\square$

For a sequence of chart collections and fixed stops prepared before observation, a union bound over the index $j$ and powers of two in $k$ gives (2) with a single exponentially tailed $Z$. The index penalty may use $\log(1/\pi_j)$ for any fixed subprobability on the collections with positive weights on the ones used. For example, stop every chart at its $j$-th specified physical mark or closure, whichever is earlier. To use this collection the common fold must still be reached in every chart with a succeeding piece, and one chart must have a short tail.
