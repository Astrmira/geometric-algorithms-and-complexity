# 765　只看两侧扫描，找回落在条带内部的截点

2026-12-19 · [English proof](#english) · [同向穿越](740_red_side_parity_and_the_price_of_the_opposite_blue_edge.md#main) · [不同步](737_exponential_agreement_of_chord_lists_at_every_common_fold.md#decoder) · [余量](763_a_geometric_reserve_for_the_first_observed_stop.md#main) · [平面版本](764_chords_ending_near_the_first_active_post_in_a_planar_scan.md#main)

<a id="main"></a>

## 1　两条侧线之间的检测

在投影平面上固定一条起边 $t$，从两端沿两条直侧线同向前进。只用起边同一侧的射线，若相遇，在相遇前截停。固定起边上的真高度。在两条侧线的竖直平面内作 739 的读取，观察状态和放回规则同 764。标号在两图中表示同一张非竖直三角形，常驻支撑也用相同约定。两图从相同上片出发。若起始条件不满足则不取对象。取一般位置。

读两图的最长公共上片前缀。相邻两个相同次序的换面点在投影中用直线段相连。起边至第一条连线、相邻连线之间，依次得到**完整片**。前缀最后一张不算完整片。同一完整片在两侧都有正长，两条侧线尚未相遇，所以拼出凸四边形，内部不重叠。片上取共同支撑面的高度。它在四个角均为实际高度，整片就在相应三角形上。相邻两片在接线处等高。此构造在每次放回后重新进行。

取一组 763 的有名截点，每个有固定投影 $w_v$ 和高度 $z_v$，还有至多 $a$ 个来源标号。只列投影落在完整片上的截点，去掉起边和两条外侧线。换面接线上归前一片。先按片序，再按固定名字排序。门槛用 764 第 3 节的来源条件、删除代价与闭竖列计数。竖列从 $z_v$ 数到拼出片的高度，计实际真三角形和常驻支撑。允许无删除代价。写 $b_0$ 为各删除代价在放回一张时的总增长上界。

给定状态及首个生效的名字，设它在第 $j$ 个完整片。取公共换面 $l$，记其接线为 $s$，要求 $j\le l\le j+k$。前 $l$ 片拼成的图记为 $U$。要求以下两件事。

* 除起边和两条侧线外，图上每一点在实际真面中只属于该点的上片。接线处允许恰好相邻的两张，在 $s$ 处含第 $l+1$ 张。
* 从 $t$ 的相对内点至 $w_v$ 有一条直段，除起点外在两侧之间。沿该段存在连续底高 $F<U$，每处由某张实际真面或常驻边界给出。在终点，$F(w_v)$ 与 $U(w_v)$ 严格之间至多有 $e$ 个旧真截高，按标号计。底面和路径只作存在性证明，读取时无需提供。

以 $W_k$ 计这些 $l$ 中最大的如下权和。计入所有非真面，其实际截段在**两侧**都横穿从 $t$ 到 $s$ 的真高开弦，在起点严格较高，在终点严格较低。无合法选择取零。

**定理 1。** 置 $b=b_0+1+e$。按 763 的状态分布、权及独立余量，
$$
 \boxed{\displaystyle
        \mathbb E\exp\!\left(
         \frac{W_k}{2+2(k+a+16)D\lambda^{-b}}\right)\le2 .}           \tag{1}
$$
两面墙上都可以没有任何截点。条件只问**一个**截点下方的连续底高。

<a id="front"></a>

## 2　新公共前缀读到哪里

取达到最大值的 $l$，记旧上片为 $p_1,\ldots,p_{l+1}$。放回名单的非空子集 $J$，原首点满足 763 式 (2)。先照 737、739 报告新公共前缀的末项、提前结束时的最后下支撑或竖切来源、不同步时的两种不同后继，至多五项。

若新前缀只用 $p_1,\ldots,p_l$ 和 $J$，这份报告已有一张放回者。末项不在 $J$ 时，设为 $p_u$。若有一图到此为止，它提前封口或被新切口截住，因为 $p_u$ 在该图中的旧区间至迟在第 $l$ 次换面就结束了。否则两种后继中至多一种是旧的 $p_{u+1}$。这里用到缩小凸格不会让两个原不相邻的旧上片变成相邻上片。

于是只须考虑前缀读到第一个既不在 $J$ 又不在 $p_1,\ldots,p_l$ 中的标号。在两图中这张片都从旧 $s$ 之后开始。事实上每个保留的旧上片的区间缩短或不动，$s$ 在两图中都已被严格排除。读到这张片之前的所有新完整片已经盖过整条 $s$。其中每一张旧片 $p_i$ 的两侧区间都含在原区间内，故它的整个四边形都在原片上。它不碰 $s$，因为在两侧均严格止于 $s$ 之前。故经过 $s$ 的新片全部来自 $J$。

<a id="contact"></a>

## 3　把其他实际真面也当成停止信号

从起边依次检查新完整片。在以下两种情形中取最早一片，重合时任选一项，同片多个信号按固定方式选一份。

1. 该片上有一份生效记录。
2. 在该闭片上有一点被一张**不在该点给出拼图的**实际真面或常驻面接触。不查起边和两条外侧线。接线处两张支撑都算给出拼图，包括最后一条接线的下一支撑。

报告该片、本片前一片、后面至多 $k+3$ 片的支撑，若末接线还有公共末项也可用。另报所取记录的来源或所取接触面。和第 2 节合计至多 $k+a+16$ 个标号。规则不读旧图。

先证至迟在含原首点投影的新片就有信号，若在接线上取靠前一片。设没有第二类信号直到该处。沿第 1 节的直段，新图 $U'$ 连续，从 $U>F$ 出发。若降至 $F$，首次取等点由一张旧底面给出。它不能是该点的新拼图支撑。若支撑是旧面，第 2 节的包含关系使其高度仍为 $U>F$；若支撑是新增者，它不可能是旧底面。于是出现第二类信号，矛盾。故 $U'(w_v)>F(w_v)$。

在 $w_v$ 还须有 $U'\le U$。第 2 节中的每张新片在射线两端的高度都不高于原上沿，原 $U$ 在整个所用区域凹。若新片越过 $s$，在 $s$ 上该片来自 $J$，其仿射式沿整条 $s$ 严格低于旧高度，这是两端严格负号的线性插值。把每片截到 $s$ 以前，所有顶点都满足所需不等式。原 $U$ 的凹性由相邻两张平面沿接线取较低者得到。因此 $U'\le U$。

所以闭竖列计数至多增加 $|J|+e$，删除代价至多增加 $b_0|J|$。原首点仍生效，第一类信号一定出现。

最后检查最早信号。若所在片是新增片，已成功。若是旧片 $p_i$，它包含在原片中。第二类信号若由旧面给出，只能落在旧接线上。该处在新片边界，若紧邻两片仍是原来两片，就不属第二类。否则相邻片必为放回者，因为两张保留的旧上片相邻时仍循旧次序。故报告中有一张放回者。

若所取信号为第一类且来源无新增者，旧高度处门槛不减，故这份记录原来也生效。它在旧表至迟列在第 $i$ 片，因而 $i\ge j$。从这里到首次读到新增者，最多再经过 $l-i\le k$ 张旧片，因为整道 $s$ 已由新增片覆盖。候选够用。依 763 定理 1 得 (1)。$\square$

<a id="scope"></a>

## 4　对空间分割的限制

若首点在原矩形的一只列内，且起边到该点可在同一只凸格内走，便可取该格的实际下界为 $F$。在开投影内 $e=0$。这解释了为什么只在两侧读高度也能处理中间的截点。若在 741 中向外借了邻排，本篇要求连外加部分都参加首点排序。原矩形内的首点未必是扩宽后的首点。沿另一方向先越过 $s$ 才遇到的截点同样不在本篇 $j\le l$ 的条件内。

<a id="english"></a>

## English proof

### A test in the interior of a strip

Fix a projected starting segment $t$ with true heights and two straight rays going forward on the same side of $t$ from its endpoints. Stop short of their meeting if they converge. Use the two vertical charts of Note 739 with the states and insertion convention of Note 764. The same label always refers to the same nonvertical triangle, including fixed supports. Start with the same upper label. Assume general position and the specified initial incidences.

Read the longest common prefix of the two upper words. Join corresponding switches by straight segments. The area from $t$ to the first join and those between successive joins form the **complete panels**. The last letter alone gives no complete panel. The two sides of each panel have positive length and the rays have not met, so these are convex quadrilaterals with disjoint interiors. Each panel lifts to the actual triangle because all four corners are on it. The heights match at joins. Repeat the construction after every insertion.

Each name $v$ has a fixed projected position $w_v$, a height $z_v$ and at most $a$ source labels. Use positions on complete panels off $t$ and the lateral rays. A join belongs to the preceding panel. Order by panel, then by a fixed order of names. Use the source requirements, deletion costs and closed vertical count of Note 764, Section 3. Count the actual observed triangles and fixed supports between $z_v$ and the lifted height. Let $b_0$ bound the total increase of the deletion costs per insertion.

Suppose the first active post is on panel $j$. Take a common switch $l$ with $j\le l\le j+k$, join $s$ and graph $U$ of the first $l$ panels. Impose two conditions.

* Off $t$ and the lateral rays, only the supports giving the graph at a point touch it among observed and fixed faces. At a join allow the two consecutive supports, including the next one at $s$.
* A straight segment from the relative interior of $t$ to $w_v$ lies between the rays and has a continuous lower graph $F<U$ attained everywhere by observed or fixed faces. At $w_v$ at most $e$ old observed or fixed heights lie strictly between $F$ and $U$, counting multiplicity. Neither the segment nor the floor is given to the decoder.

Let $W_k$ be the maximum, over these choices of $l$, of the total weight of nonobserved labels whose actual segments properly cross **both** lateral chords from $t$ to $s$, strictly higher at the start and lower at the end. Empty choices have value zero.

**Theorem 1.** With $b=b_0+1+e$ and the independent reserves and states of Note 763,
$$
      \mathbb E\exp\!\left(
        \frac{W_k}{2+2(k+a+16)D\lambda^{-b}}\right)\le2 .
$$

### Reading the common prefix

Take a maximizing $l$ with old upper labels $p_1,\ldots,p_{l+1}$. Insert any nonempty subset $J$ of the selected list, giving the old first post the extra reserve in Note 763, formula (2). As in Notes 737 and 739 report the last common letter, a final lower support or the cause of a vertical cut in a terminating scan, and two distinct successors in case of disagreement. At most five labels suffice.

If the new prefix uses only $p_1,\ldots,p_l$ and $J$, this report contains an inserted label. Indeed if the last common letter is $p_u$, it cannot persist beyond its old interval. A scan ending there closed prematurely or met a new cut. Otherwise only $p_{u+1}$ can be an old successor since shrinking a cell cannot make nonconsecutive old upper supports consecutive.

Suppose the prefix reaches a first letter outside $J$ and $p_1,\ldots,p_l$. On both sides this piece starts strictly beyond the old join $s$. Old upper intervals can only shrink, and the old switch has been strictly excluded on both sides. The preceding complete panels therefore cover the entire strip through $s$. Each retained panel $p_i$ is contained in the original panel by the two lateral interval inclusions and convexity. It ends strictly before $s$ on both sides. Every new panel meeting $s$ consequently has a label in $J$.

### Stopping at another actual face

Read the new complete panels in order. Stop at the first panel with either an active post assigned to it or a contact on the closed panel, off $t$ and the lateral rays, with an observed or fixed face other than the supports giving the graph at that point. Both incident supports count as giving the graph at a join, including the one following the last complete panel. Resolve ties deterministically. Report the panel, its predecessor and up to $k+3$ following labels, including the last common letter when applicable. Also report the sources of the chosen post or the contacting face. Including the earlier candidates costs at most $k+a+16$ labels.

A signal occurs by the panel containing the old first projected position, taking the earlier panel at a join. To see this, assume no contact signal so far. The new graph $U'$ along the specified segment starts above $F$. At a first equality the old face giving $F$ cannot give the new graph there. A retained support still gives $U>F$ by containment and an inserted support cannot be the old floor. This would be a contact signal. Thus $U'(w_v)>F(w_v)$.

Also $U'\le U$ through $s$. Indeed $U$ is concave since each join takes the lower of its two planes locally. Clip each new panel to the strip ending at $s$. At lateral vertices the new height is at most the old one. On $s$ each inserted plane is strictly below the old height by linear interpolation of its endpoint signs. These vertex inequalities and concavity prove the comparison. The vertical count consequently rises by at most $|J|+e$ and the deletion costs by at most $b_0|J|$. The old first post is still active.

If the panel at the first signal is inserted, the report succeeds. Otherwise it is a retained $p_i$. A contact with an old face can only lie on an old join, hence on the boundary of the shortened panel. If both incident pieces are the original ones this does not qualify as an extra contact. Otherwise a neighboring piece is inserted, since consecutive retained supports still follow the old order. A contact with an inserted face is itself reported.

For a post with no inserted source, the threshold at an unchanged height could not have decreased. The same record was active in the old list no later than panel $i$, so $i\ge j$. At most $l-i\le k$ further old pieces can precede the first inserted one, as the whole join $s$ is now covered by inserted panels. Theorem 1 of Note 763 proves the bound. $\square$

If a column supplies the entire segment to the post inside one convex cell, its actual floor suffices and $e=0$ at an interior projection. When the strip is widened as in Note 741, posts in the added parts also enter the ordering. The theorem does not identify the first post of the original strip with that of the wider one. It also requires the first post to occur no later than the target join.
