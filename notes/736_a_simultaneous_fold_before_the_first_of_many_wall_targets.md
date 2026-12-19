# 736　多面墙上的上沿同时换面，只须其中一面靠近终点

2026-12-19 · [English proof](#english) · [凸格](722_pricing_retained_folds_in_one_fixed_planar_gap_by_the_ratio_of_counts.md#gap) · [整墙弦](676_shortening_a_chord_once_at_its_positive_end.md#local) · [两个方向](716_a_square_root_bound_for_intermediate_depth_by_subtracting_scans.md#main) · [第一次不同步](735_recovering_insertions_at_the_first_disagreement_of_many_scans.md#decode)

<a id="main"></a>

## 1　已知起步和各墙的截断规则

给任意多张固定平面凸多边形 $P_i$，每张有自己的横标 $x_i$ 和高度 $z$，从 $x_i=0$ 向右读。每张的初始上片有给定的标号。还有公共的一批标签，每张标签在每个多边形开部至多给一条完整非竖直直弦，也可以没有。各弦和起点无关联。每个多边形里的直线处于一般位置，标签也标在直线上，同一标号在一张图里只能用一次，包含原多边形的上边。不同图间允许共享标号与恢复位。

按至少 $\theta>0$ 独立观察各标签。取邻接指定上片起始点的内侧小开段所在的格。其闭包 $C_i$ 是 $P_i$ 与已观察弦相应闭半平面的交。从起点到其右投影端读上沿仿射片，每片给一个标号。可预先在 $P_i$ 内用一条竖线规定更早停止。允许用起点右极限定起步。只读正长度的片。

允许更一般的停止规则。加观察后，对第 2 节所检标签的任意非空子集放回后，截到的右端横标只许不变或左移，而且若在所检位置以前提前停下，最后读到的上片必须来自本次放回。规则自身只用可见资料。下文实际用到的放回只含在每面墙都从上方加入的弦，所以起步不会改变。

<a id="main"></a>

## 2　共同折点处的名单

观察以后，可选任意一个正整数 $l$。要求各图的前 $l$ 片标号依次相同，各自第 $l$ 片的右端为 $s_i$，既可真正换面也可在此结束。不要求第 $l+1$ 片相同。称一张未观察标签通过检验，若在每张图中它都有弦，起点严格高于上沿，在 $s_i$ 处严格低于上沿。比较用仿射延长线。写 $Z_l$ 为通过检验的标签数。

记 $k_l$ 为所有图中从 $s_i$ 以后到停止的**最小**片数。对每个整数 $k\ge0$，
$$
       \boxed{\displaystyle
        \mathbb E\exp\left(\frac{\theta}{4(k+3)}
                          \max_{l:\ k_l\le k} Z_l\right)\le2.}   \tag{1}
$$
空最大值取零。可以事后看完全部观察位选择共同位置和提供短尾的墙。未要求其中某一面提前指定的墙在 $l$ 之后只剩常数片。

**证明。** 取任一可用 $l$，把其通过者中的非空子集 $J$ 放回。原格在每面墙都被新的上约束截切。在新投影上，新上沿等于旧上沿与各新增仿射高度的逐点最小值。右端只会提前。

在每张图中，只读到 $s_i$ 或新的终点，两者取早，称这段上沿为前段。若新终点因新增上约束封住原间隙而提前，封口附近的新上片来自 $J$。若读至 $s_i$，新上片在该处左邻域必来自 $J$。采用固定竖线或原格右端时，这已涵盖所有情形。对其余规则用第 1 节的提前停止条件。

因此前段有正长，以 $J$ 结束。前段其余标号只能是原公共前缀 $P$ 的标号。若两相邻片均非新增，前后也在旧图相邻，因为它们中间若原有正长第三片，该段上只能换入新增片。后段不会有 $P$ 的标号。原上沿是凸格上界，同一支撑不能在 $s_i$ 后再占正长。后段上未被新增片取代的每片仍在原片上，原来的一片不可能给出两段新的同号片，由凸性其保留部分是区间。因此给出最少尾片的那面墙，后段仍至多有 $k$ 个非新增片。

把前后段的标号各写为一字。如果分界处同一新增片跨两边，只在前段末尾记一次。上述性质正是 735 的三项条件，对 $J$ 的所有非空选择均成立。在原观察结果上取最大的一批，代入 735 式 (1)。$\square$

<a id="tails"></a>

## 3　一次给出所有尾长的界

令 $M_k=\max_{l:\ k_l\le k} Z_l$。由 (1) 对 $k=2^j$ 求并，有统一指数尾的非负量 $Z$，使所有可用 $l$ 同时满足
$$
       Z_l\le C\theta^{-1}(1+k_l)
           \big(1+\log(1+\log(1+k_l))+Z\big).                   \tag{2}
$$
具体地取 $Z$ 为 $\theta M_{2^j}/(4(2^j+3))-2\log(1+j)$ 的正部对 $j\ge0$ 的上确界。由 (1) 其正尾至多 $2 e^{-z}\sum_j(1+j)^{-2}$。当 $k_l$ 有统一常数上界时直接用 (1)。

若第 $l$ 处是贯穿各截面的同一条蓝线，可对所有由该蓝线一负、起步蓝线一正给出的标签使用 (1)。须核实标签在**每一份所列截面**给实际直弦，需要至少一个截面在共同线后不久停止。若只在恢复后才任意选参加的墙，或停止横标在放回后会延后，均不能直接引用这一结论。

<a id="english"></a>

## English proof

Fix a nonempty finite collection of convex polygons, each with a local horizontal coordinate starting at zero and a specified initial upper edge. Each label cuts each polygon by at most one nonvertical line. Use ordinary general position, no incidence with the starting point and distinct names for the lines and upper supports in one chart. Labels and observations may be shared arbitrarily across charts. Reveal labels independently with probabilities at least $\theta>0$. In each chart use the closed cell adjacent to the initial upper point from inside. Read the positive-length pieces of its upper boundary towards the right end of its projection. An earlier vertical stop can be fixed in advance.

Let $l\ge1$ be any common prefix length in the sequences of support names. Put $s_i$ at the right end of piece $l$ in chart $i$, possibly the end of the scan. Let $k_l$ be the minimum number of pieces after $s_i$ in any chart. Let $Z_l$ count unrevealed labels cutting every polygon, with affine height in each chart strictly above the upper chain at the start and strictly below at $s_i$. In addition to the stops above, allow a rule determined by the revealed data if, after inserting any nonempty subset of these labels, stops can only move earlier and any scan stopped before $s_i$ ends on an inserted support.

**Theorem.** For every integer $k\ge0$,
$$
        \mathbb E\exp\left(\frac{\theta}{4(k+3)}
                          \max_{l:\ k_l\le k} Z_l\right)\le2
$$
with empty maximum zero. Neither the prefix length nor a chart attaining the minimum tail length has to be fixed in advance.

**Proof.** For fixed eligible $l$ insert a nonempty subset $J$ of the counted labels. Every new constraint bounds the upper chain from above and preserves the start. On the new projection the chain is the minimum of the old chain and the inserted heights. In each chart read up to $s_i$ or the new stop, whichever is earlier. At $s_i$ an inserted label is strictly lower. At an earlier closure the old cell had positive thickness, so an inserted label supplies the last upper piece. This also follows from the hypothesis for any other early stop.

Up to this position the sequence ends on $J$ and otherwise uses only the old common prefix $P$. Two successive old pieces must have been consecutive before insertion. A lost intervening interval would contain a positive-length inserted piece. After this position no old prefix symbol can recur. By convexity each old tail support supplies at most one surviving interval. In a chart with shortest original tail at most $k$ symbols outside $J$ thus occur in the remaining word. If an inserted piece straddles the chosen position, list it only in the first word. This gives all three conditions of 735 for every $J$. Apply its moment bound. $\square$

Writing $M_k$ for the maximum, take the supremum over $j\ge0$ of the positive parts of $\theta M_{2^j}/(4(2^j+3))-2\log(1+j)$. The resulting $Z$ has tail at most $2 e^{-z}\sum_j(1+j)^{-2}$. Thus (2) holds simultaneously. In applications all listed charts must see the actual chords. Selecting the chart collection after observation or moving a stop later can invalidate the proof.
