# 739　有限截段也能同步扫描，端点竖切只加不撤

2026-12-19 · [English proof](#english) · [固定竖切](722_pricing_retained_folds_in_one_fixed_planar_gap_by_the_ratio_of_counts.md#gap) · [差集](737_exponential_agreement_of_chord_lists_at_every_common_fold.md#main) · [短尾](738_one_short_terminal_controls_every_chord_in_a_common_scan.md#main) · [删除](735_recovering_insertions_at_the_first_disagreement_of_many_scans.md#moment)

<a id="main"></a>

## 1　截段可以在通道内部突然结束

每张图给一个固定凸多边形 $P$，左右以横标表示，$t$ 是预定的起始上沿点，向右有正厚度。每个随机标签给一条非竖直线段，也可不给。各标签独立入选，观察率至少 $\theta>0$。同一标签在各张图中共用一次观察。采用一般位置，除固定的起步关联外，竖切横标不同，不与普通换面重合，无三段交点，所用顶点不在其他待选段上。

放入一条线段时，在其每个自由端的横标画穿过 $P$ 的**整列**。还允许一个标签携带固定的额外竖切。支撑线与原多边形边的截断不必画竖切。竖切只要通过开部，就必须在 $P$ 内贯穿。当取点处原来已有竖切时，指定向右的起始扇区，新竖切不通过起点。

给定观察结果，在紧接起点的开格中，沿上沿读到格的右投影端。可在事前固定的较早横标停止。保留右端来源。所有非竖直上片在一张图中使用不同的支撑标号。记共同折点 $l$、横标处的真高点 $s_i$ 和短尾 $k_l$ 如 737、738。

这里 $D_i(l)$ **只计实际段**横穿相应开弦的标签。竖切本身不计。要求横穿在段的相对内部，忽略与开弦共线的情形，假设所检段端点不在开弦上。后一要求也可只在每个所用 $i,l$ 上剔除这种标签，见下节。$D_i^-$ 按仿射延长线在起点严格较低的方向计。

**定理 1。** 对
$$
  M=\max_{l,i,j}|D_i(l)\setminus D_j(l)|,\qquad
  B=\max_{l,i}|D_i^-(l)|,\qquad T_k=\max_{l:\,k_l\le k}\max_i |D_i(l)|
$$
有
$$
       \boxed{\displaystyle
        \mathbb E{Z\choose q}\le
              \left[d_Z(1-\theta)/\theta\right]^q,\quad
        \mathbb E e^{\theta Z/(4d_Z)}\le 2,}                       \tag{1}
$$
其中 $q\ge0$ 为整数，可分别取 $d_M=d_B=5,\ d_{T_k}=k+6$。

<a id="clip"></a>

## 2　一条实际线段怎样使旧格缩小

在起点以右，直到第一道已画竖切或 $P$ 的右端，每张已选段如果进入开部就给出一条完整弦。因为在这个开条中没有它的自由端。取每个相应的起点侧半平面与开条相交，闭包就是所读格。在新标签加入时，竖切只能使开条变窄。缩窄以后旧约束仍按同样的侧起作用，故新闭格包含在旧闭格内。

固定一个原共同折点。设在某张图中加入了非空一批 $J$。

* 只要其中一段实际横穿开弦，就不再能保留 $s_i$。若横标到不了，结论立即成立。若能到达，这条段在所用开条中给出完整直线约束，该约束在 $s_i$ 严格违反。
* 若未横穿，且新竖切没有在此前截停，则所有新增直线约束在 $s_i$ 严格满足，因而原来 $p_l,p_{l+1}$ 仍相邻。若某个自由端恰在开弦上，则它的竖切先截停。这解释了即使按每个位置剔除端点接触，未横穿一侧的论证仍适用。共线的情况由顶点一般位置及段端竖切排除，或整段不进入开条。
* 若所有加入的段都在 $D_i^-(l)$ 中，未受新竖切阻挡而会到达 $s_i$ 时，新增下约束已严格高于旧上沿，矛盾。故此图一定提前结束。

即使开弦恰在原上片上，第一项仍成立。闭格中的那段原上边不能横跨约束直线。上述三项均未使用原上沿之外的无穷延长部分来判定实际接触。

<a id="read"></a>

## 3　封口也可能由一条竖切造成

对实现 $M$ 的一对图和位置，放回差集的任一非空子集。第 2 节保证失去折点的图仍无法读到 $p_l,p_{l+1}$ 相邻。在未横穿的图，或仍有这两片相邻，或扫描在此前就已结束。因此最长公共前缀的字母仍只来自原前 $l$ 片和 $J$。对 $B$ 用第 2 节末项。

若最长公共前缀以原前 $l$ 片之一结束，有一张图恰好读完，按 737 的论证它提前结束。若因竖切而终止，则这道竖切一定来自 $J$，列出它的标签即可。若因上下相遇，仍用最后的下支撑。其余情况依 737 取末项和两个不同后继。若原上片仍保留，它在新图中的区间必包含于旧区间，因为旧上约束在缩窄后的开条上仍有效。

对 $T_k$，若公共前缀已经读到原前 $l$ 片及 $J$ 以外的符号，所有图都已越过相应旧折点的横标。在任何图中，若原换面还在，则前缀不能读到这种符号，因为至少有一图已失去该换面。故在旧折点的横标处，所有图都使用新增上片。于是由 738 的短尾论证，前缀最后 $k+1$ 项即可读出一张。

候选数均不超过 (1) 所用的 $d_Z$。照 735 反复删除，得 (1)。$\square$

<a id="rate"></a>

## 4　让观察率与切割参数一起变

固定 $A$。在同一竖直截面中放入 $A$ 的全部真段。从其自由端及另一些固定点沿竖直方向切至第一张其他 $A$ 面，取一只开格的闭包 $P$。它是凸多边形，见 722。再放入新标签的真段，新增竖切仍走到第一张其他 $A$ 面。一个自由端的竖切只要经过 $P^\circ$ 就穿过该横标处整个开截面，因为里面没有 $A$ 面。正是第 1 节的模型。

对 612 的抽样，可先把 $B$ 中每张面以概率 $1/2$ 留在 $B_0$。把 $S\setminus B_0$ 独立各以概率 $1/2$ 留作固定原边，记这批为 $E$。给定 $A,B_0,E$，各个还可能成为真面的标签条件独立。$E$ 中的标签以概率 $1/3$ 成为真面，在 $A\cup B_0\cup E$ 外的概率为
$$
                 \frac{p/8}{1-p+3p/8}\ \ge\ p/8.               \tag{2}
$$
事实上在 $A$ 外，入 $B_0$ 的概率为 $p/4$，余下属于 $S$ 的概率为 $3p/4$，其中一半保留原边。用 $A,B_0$ 的真段及 $A\cup B_0\cup E$ 的端点竖切作固定格，观察到新真面时加入段及其端点竖切。固定格内新竖切仍贯穿。因而 (1) 可直接给 $p$ 倍的未观察**原输入**个数定价。

原构造还有未入 $E$ 的纯标记原边。读字时可以忽略这些额外竖切，若几何上已知某段真实开截面躲开了全部竖切，该开截面仍在所读格中。若要用某一条额外竖切作短尾见证，则应把其标签留在 $E$，再按保留率转回。另一方面，计纯标记数本身时可固定 $A,S,B_0$，用全部端点竖切及 $1/3$ 恢复率。不得在 (2) 上直接把 $\theta$ 当常数。

<a id="english"></a>

## English proof

In each of the fixed convex charts of 737 allow a label to supply at most one nonvertical segment, possibly absent. When revealed, it also supplies a full vertical cut at each free endpoint in the polygon. Additional fixed vertical cuts may travel with the label. Require the cuts to span the entire open cross section whenever they enter the polygon. Use ordinary general position, with distinct cut coordinates away from ordinary upper switches, no triple crossings and no other segments through the vertices under consideration. Fix the initial upper point and its outgoing sector. A new cut cannot pass through this point.

Reveal labels independently at rates at least $\theta>0$, sharing observations across charts. Read the upper boundary of the cell just to the right of the start until the end of its projection or an earlier fixed stop. Record the cause of termination. Use distinct names for the upper supports within each chart. At a common fold of rank $l$ the first $l+1$ supports are identical across charts. Write $s_i$ for the switch between $l$ and $l+1$ in chart $i$, and $k_l$ for the shortest remaining upper word after this switch.

Count in $D_i(l)$ only the unrevealed segments crossing the open chord from the start to $s_i$ transversally in their relative interiors. The vertical cuts themselves do not count. For $D_i^-$ take the segments whose supporting lines start below. Define $M,B,T_k$ as in (1) above, using zero for empty maxima. The factorial and exponential bounds (1) hold with $d_M=d_B=5$ and $d_{T_k}=k+6$.

**Proof.** To the right of the initial point up to the first vertical cut or polygon end, each revealed segment entering the open strip restricts it by a whole half-plane. No free endpoint lies inside. Further observations only narrow this strip and add half-plane constraints there. Old upper pieces can only shrink, each to a single interval or the empty set.

Insert a nonempty subset $J$ of a maximizing list. In any chart with an actual crossing the fold point disappears. Either the strip ends earlier or the crossing gives a strict violation there. In a chart with no crossing, either a new vertical cut stops the scan earlier or all inserted half-planes are strict at the fold and its two pieces stay consecutive. A free endpoint on the open chord also produces an earlier vertical cut. Collinear contacts are excluded by general position or clipped off by cuts. In the case of a list counted by $B$, the scan in its chart necessarily ends early since otherwise a new lower constraint exceeds the old upper height at the fold.

For $M$ or $B$ the longest common prefix of the new words therefore contains only inserted labels and the old first $l$ supports. For $M$ use the chart without crossings. If it keeps the fold, the prefix cannot include its next support since the crossing chart lost the consecutive pair. Otherwise this chart itself ends early. For $B$ use the early end directly.

If the last common support is old and among these first $l$, and some word ends there, take one ending chart. Its stop precedes any old stop and occurs while the old cell is open. Record the cut label in case of a vertical stop, or the last lower support in case of closure. This reads an insertion. When no chart ends, among any two distinct successors at least one is inserted, as in 737. Also list the last common support.

For $T_k$ use the same choices and the last $k+1$ common supports. If the prefix has reached a symbol outside $J$ and the first $l$ old supports, all charts have passed the old switch coordinate. None retained the old switch, since one chart lost it. Hence each chart has an inserted upper support at the old coordinate. In the chart with shortest old tail, at most $k$ old supports can follow this one. Thus the list again reads a member of $J$. Iterated deletion and the binomial expansion of 735 give (1). $\square$

**Two observation rates.** In a vertical section first draw the $A$ segments and endpoint cuts to the first other $A$ surface. Within an open gap of 722 a new endpoint vertical drawn to the first $A$ surfaces crosses the entire open column if it enters. The same holds in any fixed subcell. In the sampling of 612 retain half of $B$ independently as $B_0$, then retain half of $S\setminus B_0$ independently as edge labels $E$. Conditional on $A,B_0,E$, the remaining face indicators are independent, with probability $1/3$ in $E$ and (2) outside the three sets. Indeed conditional on absence from $A$, the masses of $B_0$, $S\setminus B_0$ and the unmarked set are $p/4,3p/4,1-p$. Use fixed faces $A,B_0$ and fixed endpoint cuts of $A\cup B_0\cup E$, adding each observed face with its endpoint cuts. This bounds $p$ times a count of unobserved input labels.

Extra cuts of pure marks outside $E$ can be ignored in reading the words. A true open strip avoiding them all is preserved. If a particular extra cut witnesses a short tail, retain its label in $E$ and account for that probability. For the count of pure marks themselves fix $A,S,B_0$ instead, using all endpoint cuts and restoration rate $1/3$.
