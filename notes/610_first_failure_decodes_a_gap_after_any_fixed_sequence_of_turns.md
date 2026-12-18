# 610　沿任意预定折线追踪间隙，第一次失败就能恢复一个标签

2026-12-18 · [English proof](#english) · [直带中的第一次封口](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#decode) · [端列凸包](604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#cap)

<a id="main"></a>

## 1　给路线，不给每次转弯的高度

给一列有界开凸多边形带，各用自己的横标和同一个高度坐标。每带上给定入列，除末带外再给出列。可以取带端的内侧极限。相继两带的出列和入列用一个固定的正长开高度区间 $J$ 相接，称为门。门在两列中，可严格小于其中任何一列。第一带的入列上给一个固定内点，或给一个无歧义的单侧起点。

有有限个标签。在每一带内，一个标签或者没有截痕，或者截痕为穿过开带的完整直弦。在每道门上，两侧同一标签的截点一致。允许同一标签在许多带内起作用。采用一般位置，起点、弦的交点、门的端点没有意外重合，固定门列的内侧读数无意外相等。固定障碍可先并入带界。

每个标签独立以概率 $q>0$ 入选，记为 $R$。在第一带中取起点所在的开格。每次在当前带中取这一格的出列，若其开截面与门无正长交则停止。否则取下一带中邻接这一段的格。确有唯一一格，因为门内有相同的已选高度表。入列在带中部也允许，此时下一格可向两边追踪。每格是凸的。**门和路线在抽样前给出，所到的高度层可依赖每个先前步骤。**

若到达末带，记所得格为 $D$，取其左右两端完整闭列和末带入列的完整闭截面作凸包 $K$，可再加固定的 $h$ 列在 $D$ 中的闭截面。只计到达的列。若没到，取空集。用 $w(K)$ 计在末带接触 $K$ 的未选标签。只在端列发生的接触按单侧极限计，固定的强制关联可另加常数。

**定理 1。** 有常数 $c_h,C_h>0$ 使
$$
                   \mathbb E\exp(c_h q w(K))\le C_h.             \tag{1}
$$
常数与路线长度、重复访问次数和各带边数无关。逐次所用的抽样是同一份。

<a id="decode"></a>

## 2　加回标签后如何认出第一处变化

考虑以下任一份末带名单 $B$。到达以前均不登记。

* 一条固定列在 $D$ 的开截面内的全部未选截点。截面为空时名单为空。
* 在末带入列右方，开弦在 $D$ 内从上界通到下界或反过来，两端都严格在入列右方且未到 $D$ 右端。左方同理。

对每份名单分别有
$$
                  \mathbb E\binom{|B|}{k}
                  \le \left(\frac{2(1-q)}q\right)^k .            \tag{2}
$$

固定 $R$，把非空 $F\subset B$ 一起加入，沿原路线重走。只要还能进到下一带，新格必包含在原格内。确实在第一带只增加了直弦，在门内所取的区间只会缩小，因而下一格仍在原格内。无须保存任何上次选择的转弯高度。

若首次在某一带没有通过门，从入列向出列追踪收缩的间隙。

1. 未到门就收缩为一点，读相遇的上下两支撑。旧格在此有正厚度，至少一个支撑出自 $F$。
2. 到了门列但不再有正长交，读新截面的上下两界。若在此恰好封口也读相遇支撑。旧截面曾与门有正长交，故至少有一界由 $F$ 给出。

若通过各门，对第一份名单在末带固定列使用同一规则。即使新截面仍非空，旧开截面内部新增的截点也使至少一界更换。对第二份名单沿入列向指定方向走。按 [603 第 2 节](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#decode)，新格在不晚于第一条这样的弦走到相反一界时封口。因为入列还在原格中而这条弦隔断了去路，封口严格早于旧端，至少一个相遇支撑是新加的。

只给扩大后的标签集和固定资料即可在上述**唯一位置**列出至多两个候选。删除其中一个再重走。只要删的是 $F$ 中的标签，余下的仍是原名单的子集，规则可以继续。故给定 $k$ 和扩大集，所有可能的 $F$ 至多 $2^k$ 份。按加回前后的概率比求和即得 (2)。没有在诸门中猜一个出错位置。

<a id="core"></a>

## 3　只需末带的常数份名单

末格在某个方向若到达正长端列，该列必在原带相应的固定端。若收缩，未抽弦不偶合收缩点。入列、正长端列和所给的其余列都用第一份名单。避开它们而遇凸包的弦，按 [604 第 3 节](604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#cap) 必穿过相反两界，且在入列的一侧。故只用 $h+5$ 份名单。将 (2) 乘 $(q/4)^k$ 后相加，每份名单有 $\mathbb E\exp(q|B|/5)\le2$。取最大项或用凸性，得 (1)。$\square$

**门外部分。** 末带入列可比最后一道门宽得多。(1) 计的是这条入列在新格中的整个截面。即使某些新增截点只在门外，它们也必须改变新格的一条界，或使路线更早失败。这个区别用于从一张单侧的辅助墙转到一张两面贯通的原边墙。

<a id="english"></a>

## English proof

Take a fixed sequence of bounded open convex polygonal strips with individual horizontal coordinates and a common height coordinate. Prescribe an entry column in each strip and an exit column in each but the last. At each turn prescribe a nonempty open interval of heights, the gate, contained in the outgoing and incoming columns. Use one-sided limits at ends. Each label cuts each open strip either in a complete straight chord or not at all. On every gate the traces agree label by label. Use general position, with no accidental ties on fixed columns or at gate endpoints. Absorb permanent sides in the strips.

Independently retain labels with probability $q>0$, using the same draw throughout. Start at a prescribed point of the first column or an unambiguous germ. Take its open cell, move to the prescribed exit, and enter the next strip through the open overlap of the cell with the gate. Stop on failure. On success the overlap determines one cell there, since both strips give identical sampled heights on the gate. Cells are convex. The entry may be interior to a strip.

In the final cell $D$ take the hull $K$ of the complete closed sections at its two ends and the entry, optionally adding sections at $h$ further prescribed columns that it reaches. On failure set $K=\varnothing$. For the number $w(K)$ of omitted labels meeting this hull in the final strip, with contacts on end columns read from the inside and bounded forced incidences charged separately,
$$
                     \mathbb E\exp(c_h q w(K))\le C_h .
$$
There is no dependence on the length of the route, repeated visits or the number of strip sides.

Use a list $B$ of omitted labels meeting an open section of $D$ at a prescribed column, or of omitted chords crossing between opposite boundaries strictly to one side of the entry and before the end. All lists are empty on failure. We claim separately for each list that
$$
                    \mathbb E\binom{|B|}{k}
                       \le (2(1-q)/q)^k .
$$
Restore a nonempty subset $F$ of the list. Until the first failure every new cell lies in the corresponding old cell. This holds first at the seed, then inductively by containment of gate overlaps and refinement in the next strip. At the first failed gate read the two supports at the first closure on the way there, or the two supports on the exit column if it is reached. At least one comes from $F$, since the old cell was thick along this route and had positive gate overlap.

If all gates pass, apply the same test on the way to the prescribed final column. Even when it is reached with positive thickness, some support has changed because a new crossing was interior to the old section. For the opposite-boundary list walk from the entry in the prescribed direction to the first closure. As in [603](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#decode), a restored chord separates the entry from positions beyond its far end. Closure occurs strictly before the old end, so some closing support is new.

With only the enlarged set, the route and the list type this supplies at most two candidates at one determined place. Delete one and repeat. A correct deletion leaves a subset of the same original list. Hence for a given enlargement there are at most $2^k$ possible restored sets of size $k$. The Bernoulli mass ratio gives the claim. A positive end section is at a fixed original strip end, and a collapsed end has no accidental contact. By the chord comparison in [604](604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#cap), a chord missing the indicated sections but meeting their hull must cross opposite boundaries. There are at most $h+5$ lists. Sum the binomial bound with weights $(q/4)^k$, then use convexity, to obtain the result.

In particular the **entire** new entry section in the last strip is covered even when the final gate occupies only a small part of the original entry column.
