# 774　内墙和端线一起选，长列仍至多被分成九列

2026-12-19 · [English proof](#english) · [免费减少](773_free_deletion_of_edge_marks_by_fractional_witness_counting.md#main) · [子带](772_selective_direct_walls_inside_a_merged_band.md#main) · [局部选择](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#marks) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [端价](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#ends) · [中间部分](631_the_middle_cutting_can_avoid_all_marked_triangles.md#weighted)

<a id="main"></a>

## 1　只从实际产生端线的一岸选择

取 772 的 $\mathcal Q_1$，门槛一律用 773 的 $h_v^0$。每个方向分别选择，以下说上端。保留原格资料以便区别原墙与恢复墙。

* 梯形格用 633 全部原选择。原带的两道外侧上，各自保留 633 由这一侧分点、未配对红边产生的选择，只用于接触该侧的子带。若同一根有两个来源，可在两处各用一次。零厚终端逐子带保留。
* 恢复墙上两端取收缩点。把它们作为新角，照 633 选前两次换面。墙两岸都做。
* 在每道直接红侧上，若上高有 772 式 (1) 的生效记录，就在该位置作以下选择。位置为排内真换面时，只选这条横线。位置在常规片的红小边开部时，选这只小格的两条蓝边。只加排内真折线，外缘和原终端随时已有。下端用自己的记录。

最后一条不把生效位置当作 633 的原分点。在长列的开红侧上将没有生效记录，但在端线上允许有。也不把从某一侧选出的横线传出本格。

用 623 的 $I_Q$、630 的 $Z_f$，其中可选端按下文指定，$u_Q$ 计原边进入开格。用 $\widehat f$ 表示含普通开部的真实交段间隔，遇到第三真面或实际终点停止。令 $\mathcal F_Q$ 为全部新增内部横线，指在原排上选入的所有横线，包括由旧规则取得的。$N=r^2+mp^3$。

**定理 1。** 有绝对常数 $c>0$，使
$$
 \mathbb E\sum_{Q\in\mathcal Q_1}
 \left(e^{c\omega(I_Q)}
       +\sum_{f\in\mathcal F_Q}
        e^{c(pu_Q+\omega(Z_f)+\omega(\widehat f))}\right)=O(N).     \tag{1}
$$
因而 629 的长列闭层、630 的两组端态、631 的中间切割及 632 的整体计数均保持。特别地，总边界小边数的期望为 $O(N)$，一切长列闭层均不碰 $L$ 的原边。

固定真面和余量，只减少纯标记。633 定理 2 的三项也都保持，包括**至多九列**及对岸单格两道端线的保证。另可保留长列两侧所接的原格或子带。

<a id="new"></a>

## 2　新角、截点和名单

原格不动者的第一项用 623。带格没有外缘，故新子带的第一项就是 772 的估计。每个恢复墙至多带来常数个角选择。按每一份生效的已观察高度也只选常数条，墙有两个方向、两岸，局部重数有界。772 第 4 节已按这些记录给出 $p u_Q$ 的指数和。

对每个新角或生效记录选出的 $f$，以产生选择的这一头作指定端。在 770 第 3 节的同时抽薄中，先保留截点的一份下端及所用真高度。若从收缩点出发，就用 772 第 2 节同时取回两头。再保留所用的常数张真实上片。按 627 第 3 节沿给定直接墙作至多两次变化的读法，包含出发处的变化。从小表的全部生效高度出发列举即可。总表长期望 $O(N)$，每一项原使用以统一正概率出现。这里不要求新格在同时抽薄后仍是一只格。

小表的候选给出一个空间点和一对真定义面。由此向内读实际截高，另沿真实交段向两头读实际交点。需要的闭竖列及交段间隔分别在遇到常数个真面之前。对竖列用 627 的开格论证和原边例外，对整段用 633 第 3 节。读到的空间点及入射方向在原表只有常数个局部使用。

说明这三种前缀的权重估计。每一方向上每标号只出现一次，固定者可以直接给出停止。给小表未入样者权 $p$，纯标记者权一。对一段确定的名单，在其间恢复为真的数目至多 $b$ 时，用
$$
       {\bf1}_{\{\#\text{补真}\le b\}}
                  \le 2^b\,2^{-\#\text{补真}} .
$$
若 $\Omega$ 是名单补回后的非真总权，则
$$
              \mathbb E\!\left[2^{-\#\text{补真}}
                            e^{c_0\Omega}\mid T_*,(K_v)_v\right]\le1
                                                                    \tag{2}
$$
对充分小的绝对 $c_0>0$ 成立。逐项看，补真的减量为其概率的一半，非真时指数增量的均值至多 $C c_0$ 乘同一概率，见 770 第 3 节。累积乘积因而是从一出发的非负超鞅。在第一次总权达到 $z$ 时停下，或到名单末尾，得到前述前缀权超过 $z$ 的概率至多 $2^b e^{-c_0z}$。定义标签另计常数。合并三个方向并按保留概率转回，得到 (1) 中新选择的全部费用。此证明用实际截线，不延长三角形。

<a id="old"></a>

## 3　只保留一岸时的旧费用

旧选择只在原来的产生侧使用。每一头的记录至多使用一次，若两头均有来源，原费用可依来源分开算两遍。特别是 628 第 3 节对岸特殊片的证明按产生端枚举。新格原边名单缩小，真实交段间隔未变。由 772 第 3 节，新角列凸包包含在原角列凸包内，故上端所用的截短名单下限 $l_Q^*$ 只会升高。若标签原来有原边进入大格，现在进入新格而原边不进入，则另记给大格的 $p u$，这些标号不在 $L$。所以旧的 627、628、630、633 估计足以给 (1) 中其余项付费。

在新墙开部，两岸共享原来整只带格的真上沿。沿整排每个常规片都直通，故所有红小边已配对。新墙也没有任何 $L$ 原边接触开侧，否则 616 不曾将它撤下。原外侧没有缩短，上沿的相邻关系不变。若原来对岸是一只带格，细分后整侧仍接在同一只邻接子带上。新墙的端点在原零厚边的相对内部。于是原来的分点、未配对处理、角列取等仍给出 628、629 的闭层结论。额外选择只缩短列。对一条开红侧，若其中有生效记录，按第 1 节该位置已是端线，或所在小格已成为单格列，矛盾。

现在 630 第 3、4 节只用 (1)、配对、闭层和真支撑的一般位置，故给出起态、终态及单格列的指数和。631 的满维证明仍适用，且其加权右端由 (1) 控制。所得凸体的内部及余部仍是原空间分割，632 所用的中间计数、行列和边界计数不变。

<a id="keep"></a>

## 4　纯标记减少时保住一只子带

按 617、620 保住原格，再按 773 第 4 节保住子带。原端线来源用 633 定理 2，若涉及对岸带格还保留其邻接子带。新选择若来自生效记录，保留一份下端即可。真屋面不变，所以换面次序不动。角选择随墙保留。一条已指定的端线及它所在的一只格只需常数项。

长列两头照此保留。沿闭红侧保住两只对应邻格或子带，原来的分点和配对仍按 633 第 2 节控制。纯标记减少不能增加生效记录，因此新增的截点选择不会向长列内再加端线。其余选择仍至多从两侧两头各伸入两道。故得到至多九个相邻列，外露红小边所需的对岸单格端线也能分别保留。$\square$

这个结论只对减少纯标记的实验保住整只子带。若同时减少真面，上节所用的点读法不提供一整只子带。

<a id="english"></a>

## English proof

### 1. Select on the producing side

Take $\mathcal Q_1$ of 772 with the cost $h_v^0$ of 773 throughout. Select for each orientation separately, described at the top. Keep the original cells on record to distinguish old and restored walls.

* Keep all choices of 633 in trapezoids. On each outer side of an original band, use the choices produced by marks and unmatched red edges there only in the subband touching that side. A fold with two sources may be used once at each. Keep the zero ends in every subband.
* At both tips of a restored wall treat the collapsed points as new corners. Select the first two changes as in 633, on both banks.
* Wherever the upper height on a direct red side has an active record in 772 (1), select just that fold for an internal switch. In the open red edge of a regular panel, select both blue edges of that panel. Add only internal folds, since outer edges and original ends are already present. Use the separate records at the bottom.

The last rule allows active records at endpoints of long columns but leaves none in their open red sides. No such choice is propagated outside its cell.

Use $I_Q$ of 623 and $Z_f$ of 630 with the designated end specified below. Write $u_Q$ for labels with an edge entering the open cell. Let $\widehat f$ be the true intersection interval containing the ordinary open part, stopping at another true face or an actual endpoint. Write $\mathcal F_Q$ for all selected internal folds of the original runs, including the old choices. Put $N=r^2+mp^3$.

**Theorem 1.** For an absolute $c>0$,
$$
 \mathbb E\sum_{Q\in\mathcal Q_1}
 \left(e^{c\omega(I_Q)}
       +\sum_{f\in\mathcal F_Q}
        e^{c(pu_Q+\omega(Z_f)+\omega(\widehat f))}\right)=O(N).     \tag{1}
$$
The closed layers of 629, both end states of 630, the middle cutting of 631 and the global counts of 632 keep their bounds. In particular the expected total elementary boundary size is $O(N)$ and the closed long layers avoid all edges of $L$.

Fix true faces and reserves, deleting only ghosts. All three conclusions of 633 Theorem 2 hold, including the **nine-column bound** and the two terminals of the opposite singleton. The neighboring original cells or subbands at the sides of the long column can also be retained.

### 2. New corners, posts and lists

For unchanged cells use 623 for the first term. Bands have no special outer folds, so 772 gives this term in the subbands. Each restored wall gives constantly many corner selections and each active observed height gives constantly many choices. Orientations, banks and local incidences have bounded multiplicity. Section 4 of 772 has already paid the exponential sum in $p u_Q$ at these records.

For each fold $f$ selected by a new corner or an active record designate the producing end. In the joint thinning of 770 Section 3 retain a lower certificate and the true height used. At a collapsed point read the tips by 772 Section 2. Retain also the bounded number of true panels used. Follow at most two changes along the specified direct wall as in 627 Section 3, including a change at the starting point. Enumerate from all smaller active heights. The list has expected size $O(N)$ and each required use appears with uniformly positive probability. This step does not require a whole new cell to persist.

A smaller candidate gives a spatial point and a true pair. Read actual heights inward, and actual intersections in both directions on the true segment. The closed column and the required interval end by a bounded number of true successes. For the column use the open cell argument and edge exceptions of 627, and for the interval use 633 Section 3. A spatial point with its incident direction has bounded local use.

Here are weight estimates for these three prefixes. Each label occurs once per direction. Permanent labels can stop the scan. Give smaller absentees weight $p$ and smaller ghosts weight one. On any fixed part of a list use
$$
       {\bf1}_{\{\#\rm\ restored\ true\le b\}}
                  \le 2^b\,2^{-\#\rm\ restored\ true}.
$$
For the final total nontrue weight $\Omega$ on it,
$$
              \mathbb E[2^{-\#\rm\ restored\ true}
                            e^{c_0\Omega}\mid T_*,(K_v)_v]\le1     \tag{2}
$$
for a sufficiently small absolute $c_0>0$. For each label the decrease on restoration to true is half its probability. The mean increase on nontrue outcomes is at most $C c_0$ times the same probability by 770 Section 3. Thus the cumulative product is a nonnegative supermartingale starting at one. Stop when the weight first reaches $z$ or the list ends. The prefix in question exceeds $z$ with probability at most $2^b e^{-c_0 z}$. Charge defining labels separately at constant cost. Combine directions and transfer by retention to obtain all new terms in (1). Only actual sections are used.

### 3. Old prices on just one bank

Use old choices only on their original producing sides. Each end record is used at most once. When both ends have sources, pay the old estimates twice, separately by source. In particular the opposite special face proof of 628 Section 3 enumerates by producing end. The new edge list shrinks and the true intersection interval is unchanged. The new corner hull lies inside the old one by 772 Section 3. Thus the cutoff $l_Q^*$ for the truncated top list can only rise. If an edge formerly entered the larger cell but no edge enters the new cell, charge this label separately to the large cell's $p u$. These labels are outside $L$. This gives the remaining terms of (1) by 627, 628, 630 and 633.

The two banks of a new wall have the same true upper boundary inherited from the old band. Every regular panel continues through it, so every red edge is paired. No edge of $L$ touches the open wall, since that would have prevented its removal in 616. Original outer sides are unshortened and their upper adjacency is unchanged. When the neighbor was a band, the entire side still touches one neighboring subband. The new tips lie inside the original zero edges. Thus the old marks, unmatched edges and corner equalities still give the closed layer conclusion of 628 and 629. Additional selections only shorten columns. An active record in an open red side would already be a terminal or its panel would be a singleton.

Now 630 Sections 3 and 4 use just (1), pairing, closed layers and general position of the true supports. They give the initial, terminal and singleton exponential sums. The full dimension proof of 631 applies and (1) bounds its weighted right hand side. The resulting cores and remainders still partition the original domain and the counts needed in 632 retain their bounds.

### 4. Keeping an entire subband under ghost deletion

Keep the original cell by 617 and 620 and the subband by 773 Section 4. For old choices use 633 Theorem 2, retaining the neighboring subband too if needed. For a new active choice retain one lower certificate. The true roof and switch order have not changed. Corner choices persist with their walls. A specified terminal and cell require bounded support.

Retain both ends of a long column this way. Keep both neighbors or subbands along its closed red sides. Marks and pairing are controlled as in 633 Section 2. Ghost deletion cannot add an active record, so the new selection rule cannot insert further terminals inside this column. Other choices still reach at most two folds from either end of either side. This gives at most nine consecutive columns. Retain the terminals of an opposite singleton separately for an exposed red edge. $\square$

Only the experiment deleting ghosts preserves a full subband here. Under joint thinning the point read in Section 2 supplies no such assertion.
