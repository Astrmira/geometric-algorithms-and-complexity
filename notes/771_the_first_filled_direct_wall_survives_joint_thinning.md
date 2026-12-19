# 771　同时减少真面与原边，沿交线找第一道直接墙

2026-12-19 · [English proof](#english) · [投影保持](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#ordinary) · [外缘子弦](622_reading_one_subchord_on_the_smaller_real_sample.md#main) · [出处](742_reading_a_transversal_in_every_opposite_run_even_at_a_singleton.md#start) · [区间证据](770_deletion_certificates_for_posts_with_unknown_sources.md#main)

<a id="main"></a>

## 1　直接墙记录

固定 $A$，按 770 同时减少 $T$，允许一张 $B$ 真面直接消失、只留原边，或照旧。始终采用 620 的输出及 633 的端线，暂不作附加选择。说梯形格时只指非条格沿 $x=$ 常数切出的格，含三角形的退化。带格另行说明。

给一只梯形格的一排和它的一条端线 $f$。若排有一条红侧由一条 $L$ 原边 $e$ 的直接墙给出，称之为直接侧。设 $f$ 在这条侧上的点 $q$ 是普通的两真面换面。只用下列普通位置。

* $q$ 投在 $e$ 的投影开段，位于 611 两个固定站之间，且不在 $e$ 的实际高度上。$f$ 的两张定义面在 $q$ 均为相对内点。
* 紧靠该点真高度内侧的一小段竖线位于 $e$ 的填满直接带中。上界用紧下方，下界翻转。填满取 616 的规定，包括以后可能撤掉的内墙。

记一个名字为直接边、两张真支撑和上下方向。交线与墙的交点就是 $q$。取一般位置使交线不与墙重合。名字本身要求保留这条边和两张真面。

**定理 1。** 存在一张按 $T$ 构造的名单 $\mathcal B(T)$，逐份满足
$$
          |\mathcal B(T)|\le C(1+|L|^2+H+m_L) .                  \tag{1}
$$
对每个上述记录，770 式 (1) 的值为零，$a$ 取一个绝对常数即可。若一排有两条直接侧，满足条件的两侧分别成立。无需对端线经过的小梯形数收费。

<a id="joint"></a>

## 2　同时减少时保留的几何

先核对 617、620、622、627 在此所需的保持性质。所指定的有限张真面要求保留真面身份，所指定原边只要求保留到至少纯标记。每次只需常数张。

**整墙格。** 在 616 的 $\mathcal M$ 层面，留下的直接墙有原覆盖，其他直接墙只减，因为填满规则只用 $A$ 与这条边。真面只减。任何仍有出发事件的旧横墙开片不会缩短。其初始列由该事件和 $A$ 决定，原边端点的竖切只减，真截段只减。原先从起始列可到的开部仍能到。故在旧整墙格内部，只有平行的横墙可能新进入。任何一道新进入的横墙在旧开部内都不能中断。中断需要真障碍或填满的直接墙，它们都未增加。

对非条格保留 617 第 2 节的非条格见证。横墙侧保留来源，直接侧保留本边，收缩侧保留两面。切进的子格若只占旧格一部分就有横墙侧。若包含整个旧开格，保留的接触仍给出相同的侧约束。含内点事件的条格按 620 保住三真面，没有切进时同样有原内点事件。这些处理保证所用部分仍走非条格规则。

**梯形投影。** 对一只指定梯形格保住两条斜边的局部约束、两端横标的来源及该处各列端高支撑，依 622 第 2 节。角处的直接墙要明确保留其来源边。内点横标保持三面支撑，其他来源的横墙不能恰巧取得这个横标。原开截面只能被整片平行墙切。每个中间横标的两端在新格中仍由原来的直接墙或收缩面所限，故每一小条的纵向投影仍是原投影的限制。角横标若被横墙正好通过，取所用侧的单侧极限，角或切口仍在。原开高度在新开高度中。于是整个旧投影被小表梯形平行细分。保住特殊片及其邻片的支撑后，622 第 3 节逐片的等高证明不变。每道所用外缘可从小表的一道外缘开子弦读起。

**分点。** 627 第 2 节的小表同样能给出原空间点。角切口、内点切口及两头完整列由上一段及 620 的三列保留证明给出。原顶点、原边投影相交或边面实交保留定义标签即可。涉及带格收缩端时，保留本边、两收缩端真支撑和启用或外露见证。若靠近端部的分段站是必要的，也保留两端站的定义标签。更多原边撤掉只会使它们之间的固定带保持完整。启用由邻接站、含本边或横带实际接入给出，横带的旧开部仍在；外露由非条格见证给出，新接入时改由启用项提供。这是 617 第 3 节的收缩端读法。还要沿红侧读出前两次变化时，保留相应真支撑和所走的直接侧标签。627 第 3 节的列举只用真实截高与沿实际真线的交点，减少真面不会在途中增加其他真候选。若所走为横侧，其方向本来固定。以上均不要求中间小格仍按旧顺序相接。

<a id="wall"></a>

## 3　查墙时忽略横切

作如下基本表。

* 在全部 627 小表点列出该篇的常数步读法，记读到的空间点与相应真定义对。包含出发点自身的换面。
* 在各梯形每端每条外缘开部取一个中点，记其真定义对及端方向。

表长满足 (1)。以每个点为起点，沿两真面实际交线向两边分别试。从所用高度的内侧看，报告遇到的第一道填满直接墙。起点已在墙上时也报该墙，并可沿两向试下一道。只留普通位置。为避免与无关的延长线纠缠，可在看到实际交线用尽、第三真面或非普通的墙接触时停下；对起点处邻接的局部入射逐一试。这里的查找次数只计报告数，无运行时间结论。

解释为什么这一操作足够。沿所需普通交段，紧邻高度内侧的短竖段在原梯形开部内，因而途中没有填满直接墙。横切变多不影响这件事。减少原边后余下的直接带是旧带的子集，要求到达的那道墙通过保留本边仍在。一次查找可忽略任意多道横切。

<a id="cases"></a>

## 4　三种出处

按 742 第 2 节指定端线的一个出处。

1. 从分点在两次换面内取得的端线，由第 2 节给出一个端点和定义对。若在另一头，沿同一真交段向本排内部走，直至指定直接侧。
2. 本梯形外缘由小表开子弦给出。向指定直接侧走，只经过原梯形内部。
3. 若因未配对且不含分点的红小边取得，按 628、742 在这条小边的对岸取得一张特殊片。普通直通的端线在那边是外缘。所借格有特殊片，故是梯形格。由小表外缘开子弦走向公共侧。公共侧若为直接墙，先报它。若还须到本格另一条直接侧，就需要在该处**再越过一道直接墙**。公共侧若为横侧，沿原交线穿过它，继续到本格的指定直接侧，途中不用报告横侧位置。

因此基本表在第一道普通直接墙处再接一次同样读法即可，或者从一开始列两方向最先两道普通直接墙。局部方向、入射与两次报告都只有常数种，构成 (1) 的名单。保住所用公共侧及指定直接侧、交段真支撑和第 2 节的常数份见证后，查找在所有允许的较小表中成功。由 770 的定义即得结论。$\square$

本篇并未声称从子弦可以用常数项找出指定横切的位置。也没有在合并后的带格中把串内所有直接墙算成一道。

<a id="english"></a>

## English proof

### Records at a direct side

Fix $A$ and reduce the three states of Note 770 simultaneously. An observed label outside $A$ can disappear entirely or keep its edges only. Use the cells of Note 620 and the original end folds of Note 633. A trapezoid here is produced from a nonstrip cell by parallel cuts, allowing triangular degeneracy. Merged bands are separate.

In a trapezoid take an end fold $f$ of a regular row and a red side supported by the direct wall of an edge $e$ in $L$. Require the intersection $q$ to be an ordinary two-face switch. Its projection lies in the open edge between fixed stations, its height differs from that of $e$, and both defining faces contain $q$ in their relative interiors. The short vertical segment immediately on the inner side of the height lies in the filled direct strip of $e$ as in Note 616, before any internal walls are removed. Use the edge, the two observed supports and the choice of end as the name. Retain the edge and the two true supports in its lower certificate.

**Theorem 1.** There is a list $\mathcal B(T)$ of length
$$
                        O(1+|L|^2+H+m_L)
$$
on which every such name has threshold zero in Note 770 for an absolute source bound. If both sides are direct, each eligible side works. There is no factor for the number of intervening parallel cuts.

### Simultaneous reductions

Here are the needed retention details. A prescribed face keeps its true status and a prescribed edge keeps at least its marked status.

At the full wall stage of Note 616, direct walls that remain have unchanged coverage since filling uses only $A$ and the edge. Other direct walls and observed faces can disappear. An old transverse wall contact persists if its initial event is kept. Its launching column depends on the event and $A$. Vertical endpoint cuts and true segments can only be removed, so the old open region accessible from the column remains accessible. Only parallel transverse walls can newly enter the old full cell. Any such wall traverses the full old open section since neither a true obstacle nor a filled direct wall can newly occur there.

Retain the nonstrip witness of Note 617, Section 2. For a transverse side keep the launch, for a direct side its own edge, and for a collapsed side the defining pair. A new cell meeting only part of the old interior has a transverse side. A cell containing the whole old interior still has the retained side constraints. For a strip promoted by an interior event in Note 620 retain the three supports. If there is no entering cut, their vertex remains an interior event.

For a specified trapezoid keep the two oblique constraints, the origins of its bounding abscissae and the true heights of the relevant columns as in Note 622, Section 2. Explicitly keep the edges of the required direct walls. At an interior event keep the three true supports. An unrelated transverse wall cannot have that abscissa. Through each intermediate abscissa the two ends are still bounded by the old direct walls or collapsing faces. A new transverse wall through a corner leaves either the old corner or the cut on the required side by one-sided limits. Thus the smaller table gives a parallel subdivision of the entire old projection with the old open heights contained in the new ones. Retain a special panel and its neighboring supports. The equality argument of Note 622, Section 3, yields an open subchord of each required outer fold.

The small list of Note 627, Section 2, still supplies the old spatial starting points. Corners, internal cuts and their full endpoint columns use the preceding argument and the three columns of Note 620. Original vertices, projected edge crossings and actual edge-face intersections use their defining labels. For a collapsed tip of a band keep the edge, both collapsing support pairs and the activation or exposure witness. Keep the defining labels of the two bounding stations when necessary. Removing other edges leaves this intervening strip intact. Activation comes from a station, the edge itself or an actual transverse arrival, which persists on the old open part. Exposure uses the nonstrip witness and a new arrival can instead give activation. This is the tip argument of Note 617, Section 3. For the first two switches on a red side also keep the corresponding supports and any edge defining the side. The bounded enumeration of Note 627, Section 3, uses actual heights and crossings of actual supports. Deleting faces adds no candidates along these walks. A transverse side has a fixed direction.

### Locating a wall without reporting the transverse cuts

List the bounded walks of Note 627 from its small list, recording positions and true pairs, including switches at a starting position. Also list an interior midpoint and defining pair on each outer fold of each trapezoid at both ends. This base list has the claimed size.

From each position try both directions on the actual intersection line. On the inner side of the height report the first two filled direct walls, also trying the incident wall at the starting point itself. Use all bounded local incidences. One may stop at exhaustion of the actual intersection segment, a third true face or an irregular wall encounter away from the start. Only the number of reports matters.

Along the required open portion inside each old trapezoid, a short vertical segment just inside the height is in its interior. There is no filled direct wall there. The reduced set of direct walls is a subset of the old one. Keeping the desired edge preserves its wall. Thus a search passes arbitrarily many transverse cuts without reporting them.

Use the three origins in Note 742.

1. A marked position supplies an endpoint and true pair by the first two switches. From the opposite end one crosses the interior of the row to reach the desired side.
2. An outer fold of this trapezoid supplies a smaller open subchord. Walk toward the desired direct side.
3. An unpaired red edge without a mark has a special panel opposite it. The continuing fold is an outer fold there. The supplying cell is a trapezoid since it has a special panel. Start at the smaller open subchord and walk toward the shared side. If this side is direct, report it and, if needed, proceed to the next direct side of the original trapezoid. If the shared side is transverse it requires no report.

Only a constant number of supporting labels and witnesses were required. With these retained the list works for every reduction. This gives the lower certificate of Note 770. $\square$

The argument does not locate a specified transverse cut by a bounded number of reports. It does not collapse multiple internal direct walls of a merged band to one report.
