# 611　平行补墙，只在原边墙上转一次

2026-12-18 · [English proof](#english) · [固定出发列](609_fixed_vertical_stations_before_a_second_sample_of_real_triangles.md#station) · [第一处失败](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#main) · [投影拐角](190_extrema_and_the_projected_size_of_sliced_cells.md#result)

<a id="main"></a>

## 1　把相遇的选择提前

在大四面体内给两组不相交的标签 $A,S$，写 $L=A\cup S$，$M=1+|L|^2$。先把 $A$ 当真面，使用 $L$ 的全部原边。以后给任意 $B\subset S$，真面改成 $R=A\cup B$。所有原边界都要封住。用一般位置，竖直方向为 $z$。取一般的水平坐标 $x,y$，使每条原边上 $x$ 严格单调。以下位置称为起始事件。

* $L$ 中每个原顶点。
* $L$ 的一条原边 $e$ 在另一张 $A$ 面相对内部的横穿点。

不同事件有不同 $x$。过它们作 $x=$ 常数的辅助竖平面。可要求在平面上除该事件的强制关联外，竖直切片中的端点、横穿、投影原边相交位置等无意外一致。先固定一般投影，再排除有限个水平方向即可。

**定理 1。** 有如下构造。只用 $A,S$ 就可给出原边上的直接带、辅助平面中的横带和出发高度。给定 $B$ 后，保留其中若干开凸格的闭包作墙。各横带在到达第一张直接墙以前互不相遇。每个到达的间隙只须在那张直接墙上再向两侧走一次。

设 $H$ 为下面的原边固定站及起始列中，所有 $S$ 截点的出现次数。所得凸格分割避开 $R$ 的全部真面和 $L$ 的全部原边，且
$$
 \begin{aligned}
    \#\{\text{保留的墙格、端和接合位置}\}&=O(M+H),\\
    \sum_C v(\pi C)&=O(M+H+m_R),                              \tag{1}
 \end{aligned}
$$
$m_R$ 为 $R$ 的真三重交数，$\pi$ 为竖直投影。接合处按所在高度区间计。没有对空间凸格的三维顶点数作同样估计。也没有要求初始间隙曲面为盘。

<a id="direct"></a>

## 2　原边墙只在原边的投影正下方或正上方

在每一条 $e$ 上以如下横标分段，保留实际在线段上的位置。

1. 两端及同其他 $L$ 面的横穿。
2. 与另一条 $L$ 原边的投影相交。用实际边即可。

在相邻两位置之间的竖平面 $P_e$ 内忽略自身面。取含 $e$ 的 $A$ 间隙。它的上下界没有内部自由端，故给出凸带。把整个间隙记为一条直接带。始终在本墙中略去自己的 $e$，即使其标签是真面。这样从一侧来的接合也会在原边另一侧留下同一高度列的位置。各端的完整闭列为固定站。收缩到一点的列无需种入出发高度。每带中的其他 $S$ 截痕都为完整直弦。

在 $R$ 给出的细分中，保留邻接任一正长固定站的全部开格，要求与站有正长公共段。还保留含 $e$ 的开格。这样的一格沿开段不变，因为 $e$ 同所有 $S$ 的实际横穿都已分段。所有保留均取格的全长，包括其另一端可能出现的收缩。抽取 $B$ 以前，在固定站上以所有 $S$ 高度分段，每段取一点，就能找齐上述站侧各格。在 $e$ 上可取开段的中点。原边内部遇到另一原边的墙时，两者均已在投影交点列站。

<a id="transverse"></a>

## 3　补起原边处本来会悬空的竖边

在起始事件 $o$ 的竖列上，取自事件高度向上、下直达首个**不经过该点**的 $A$ 面或外框的区间。在辅助平面中，以 $A$ 面的真截段作排列，从 $L$ 原边与本切片相遇的点向上下切到首个 $A$ 障碍。事件自身另作一道起始列。沿 $y$ 的两个方向，取每个以正长邻接所指区间的开通道，作为横带。起始列上按各个入射高度分开。这里取单侧极限。事件处有两张面时，它们之间从零长开始的扇区不靠这条列取得正长起点。

横带有如下性质。

* 每个事件只发出常数条。它们的开部在辅助平面上是凸的。原边引起的竖切保证 $S$ 截痕在开部为完整弦。不同事件的横带平行，同一事件的横带开部不交。
* 横带可以收缩到一点。若远端有正长，它由一条实际原边 $f$ 的截点所发的竖切给出。远端列在 $f$ 处的原间隙内，这里按忽略 $f$ 自身的方式读原间隙。若从 $f$ 所属的真面一侧走来，也可能只占该间隙的一半。远端落在 $f$ 的某一分段内部。开部没有其他直接墙穿过，因为那会先触发竖切。

仍在起始列上以全部 $S$ 的高度分段，各取一点。对给定 $B$，保留每条横带中在起始列有正长开截面的所有 $R$ 格。让每格走到自己的尽头。如果在远端仍有正长开截面，就转入 $f$ 的直接带。若要用 610，可先固定 $f$ 的身份。它自身的面在横带内可能是真障碍，在自己的直接带上则始终略去。门为旧横带远端与相应旧直接带的共同开高度区间，由 $A,S$ 决定。在直接带中保留接到这个开截面的**整个新格**，向左右都走到尽头。已保留的不再重复。把来处列在这个格上记作一道接合列。

只在实际到达的格内记列。远端未被到达的其他高度无需加起点。即使 $B$ 的一张新面使来处高度再也看不到 $f$，这个操作仍使 $P_f$ 在来处高度贯穿。新保留格若到直接带端还有正长，本来就已由固定站保留。否则它在到达端点以前或端点处收缩，不需要另一道补墙。

<a id="convex"></a>

## 4　检查每条可能悬空的边

讨论各交线的一般点。对竖线取不等于任何真实截高或原边高度的点。

* 真面遇真面时在内部均贯穿。真面在原边处终止，直接墙在紧邻原边的上下两侧都有，沿原边一般点贯穿。其余真面同墙的交线上有真面贯穿。
* 直接带在人工分段处若原间隙不变，站两边都有墙。若因另一条原边 $f$ 的自由端而改变，按 [268 第 2 节](268_cuttings_from_the_channels_met_by_input_edges.md#first) 的竖线检验，从所查高度朝造成分段的边走。若可直达 $f$，则 $f$ 的直接部分在这里贯穿。若中间只有被忽略的 $e$，则 $e$ 自己贯穿。两边均为固定站，后来增加的 $B$ 截高不取消站旁的任何新间隙。两条边之间的无关旧真面若确实隔断，该侧变化不会传到所查高度。
* 原边端点和横穿 $A$ 的位置，凡直接墙在所查高度可能截止，都在第 3 节的起始区间内。辅助平面在该高度向两侧都有墙。一个原顶点处允许两条相邻原边和一张横墙同列，仍有完整横墙。横穿 $S$ 中另一面的位置若没有改变初始间隙，两侧固定站本已贯穿。
* 横带的远端由所到直接带贯穿。只有一侧来到的竖线也一样。直接带内部新保留的格不会在正厚度处自行中止。收缩点附近若有沿交线的墙界，真实面就在该边上贯穿。外框按完整约束处理。

因此对每条一维边的一般横截，开扇区角均至多 $\pi$。这里可以不用顶点简单性。将全部墙与真面作有限公共细分，在一个开分支中取不在任何支撑平面上的点 $a$。能从 $a$ 沿开分支中的直段到达的点组成相对开集。若它不稠密，取一条开分支内部的折线，从此集通向其闭包以外。用微扰避开从 $a$ 过全部细分顶点的射线。第一次失去直达性时，从 $a$ 到对应位置的线段碰到了障碍。不能横穿面内部，因其为可见线段的极限。它经过一条边的内部，在法截面中给出相反两条射线，必须同在一个开扇区的闭包中。角至多 $\pi$，只能沿扇区边界，迫使 $a$ 在一个支撑平面上。若射线沿边本身也有同一矛盾。故直达点稠密。由一般点逼近，分支闭包凸。其内部不能含障碍，因为任一实际障碍片的内点附近都可从闭包内部选两只小球，使球间线段必横穿该片，与稠密直达性矛盾。于是开分支本身凸。

<a id="count"></a>

## 5　计数

原边段、固定站、起始列和横带共 $O(M)$。由站和起始列出发的格共 $O(M+H)$。每个到达横带远端的格至多给一个接合列和一个新直接格。各保留格只有两端。固定站同列的接合数按 $S$ 高度分段计。横带远端的一次接合只在实际接入的位置加分点，同一条竖列上与之无关的层不分开。

沿用 [190 的投影计数](190_extrema_and_the_projected_size_of_sliced_cells.md#result)。两竖墙的接头已数，一竖墙夹在两真面之间的尖点是已数墙格的端。两面在墙的同侧互换不产生投影拐角。无墙的真正拐角由真三重交或框给出，原边的强制关联在原边分段及起始事件之内。每点的局部支撑数有绝对上界。即得 (1)。$\square$

平行补墙可以重复经过同一批真折棱。这里没有把 585 中只针对原边支撑的过桥计数用于这些新平面。

<a id="english"></a>

## English proof

Work in a large tetrahedron in generic position with disjoint label sets $A,S$, $L=A\cup S$, $M=1+|L|^2$. Use the faces of $A$ and the edges of $L$ first. Then for an arbitrary $B\subset S$ use the real faces $R=A\cup B$. We construct a convex subdivision avoiding $R$ and every edge of $L$ in the open cells. If $H$ counts occurrences of $S$ heights on the fixed edge stations and launch columns below, then
$$
 \#\{\text{retained wall cells, ends and joints}\}=O(M+H),
 \qquad \sum_C v(\pi C)=O(M+H+m_R).
$$
Here $\pi$ denotes vertical projection and $m_R$ counts true triples. Count joints in their own height intervals. No three-dimensional vertex bound or disk hypothesis is made.

Choose generic horizontal axes. Launch events are vertices of $L$ and actual crossings of an edge of $L$ with the relative interior of another face of $A$. The events have distinct $x$ coordinates and all edges are $x$-monotone. Use the auxiliary vertical plane of constant $x$ through each event. Apart from forced incidences one can avoid coincidences in these slices, by avoiding finitely many directions after choosing the projection.

**Direct strips.** Split each actual edge $e$ at its endpoints, its crossings with other faces of $L$ and its projected crossings with other actual edges of $L$. In the vertical carrier $P_e$, ignore its own face. On each open piece take the initial $A$ gap containing $e$. It is convex since no trace has a free endpoint inside. Use the whole gap as one direct strip. Suppress $e$ itself in the carrier even when its own face is present, so an arrival on one side can record the common position on both sides. The end sections of the strips are the fixed stations. All other $S$ traces are full chords. In the refinement by $B$, retain the entire cells incident in positive length with either station, and the cell containing $e$. This last cell does not change along the open piece. To seed all possibilities before choosing $B$, use one height per open interval between successive $S$ heights at each station, and the midpoint on the open piece of $e$.

**Transverse strips.** On the vertical through a launch event take the intervals from its height up and down to the first $A$ face not through the event or to the frame. In the auxiliary plane draw the $A$ traces and cut vertically from all $L$ edge points to the first $A$ obstruction. Use the launch column as an additional cut. In both horizontal directions use the channels incident to the indicated intervals in positive length. Take one-sided limits. A sector opening from zero thickness between two incident faces does not require a positive seed.

There are constantly many such convex strips per event, carrying complete $S$ chords. The auxiliary planes are parallel and distinct, and strips of one event have disjoint interiors. If a far end has positive length, it is cut by the point of an actual edge $f$. It lies in the old gap at $f$ when its own face is ignored, possibly on just one side of $f$, at an interior position of an edge piece. An earlier direct wall in the open strip would have induced a vertical cut first.

Seed the launch interval between every pair of successive $S$ heights. Keep all refined cells there incident to the launch column in positive length. Run each to its own end. At a positive arrival on $f$ use its one direct strip. Fix the status of $f$ when applying 610. Its own face can bound the transverse cell but is ignored in the direct strip. Keep the **whole refined cell** of that direct strip incident to the overlap, in both directions, recording the arrival column on it. This is a turn as in [610](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#main), through the fixed intersection of the original far end with the direct strip. Retain duplicates only once. Other heights at the far end need no seeds. Even if a new face hides $f$, the direct wall now continues through the joint. If the new cell reaches a fixed station in positive length it was already seeded there. Otherwise it closes without needing any further wall.

**Convexity.** In a normal section at a generic point of each edge of the wall complex, one of the incident supports continues through. True faces do so away from their edges, where both sides of the direct wall meet. At artificial divisions of an unchanged direct gap the stations on both sides are fully covered. If a free endpoint of $f$ changes the gap on $e$, inspect the height in question as in [268](268_cuttings_from_the_channels_met_by_input_edges.md#first). If visible from $f$ in the old gap, the direct wall of $f$ continues through there. If only the ignored $e$ intervenes, its wall does. An unrelated old obstruction separating the height from the change prevents it from being affected. Later heights do not remove coverage next to the stations. At a vertex or a crossing with $A$, both directions of the transverse wall cover all heights where a direct wall can end, including the case of two incident edge carriers on the same column. Crossings with a face of $S$ alone have stations on both sides. At a remote positive end the newly covered direct cell continues through. A newly retained direct cell cannot end spontaneously at positive thickness. The frame gives full constraints.

For clarity, the resulting bound of $\pi$ on all open sector angles suffices even at nonsimple vertices. Take a finite common subdivision and a point $a$ of an open component off all support planes. Points reachable from $a$ by a segment in the component form a relatively open set. If it is not dense, take a path inside the component from it to outside its closure, avoiding the finitely many rays from $a$ through subdivision vertices. At first loss of visibility the segment meets an obstacle. It cannot cross a face interior transversely, by approximation by visible segments. At an interior point of an edge the two opposite projected directions would have to lie in the closure of the same sector, again by approximation. Its angle is at most $\pi$, so the directions would lie on the boundary, forcing $a$ into a support plane. A segment along the edge is excluded as well. Thus visibility is dense. Approximation by generic points gives convexity of the closure. An obstacle inside it would give two small balls in its interior whose joining segments all cross a face patch, contradicting dense visibility. The component is convex.

**Count.** Edge pieces, fixed stations, launches and transverse strips number $O(M)$. Stations and launches require $O(M+H)$ seeds. Each positive arrival creates at most one new cell and one joint column. Each retained cell has two ends. At fixed stations count by the $S$ intervals, and at a remote arrival subdivide only the layers actually reached. In [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result), corners at two walls are now accounted for, and a wall between two real faces ends at a counted tip. Same-side switches give no projected corner. True triples and the frame pay for corners away from the walls, with forced edge incidents accounted for at stations and launches. Local support multiplicities are bounded. This proves both estimates.

Many parallel walls may meet the same set of real folds. The bridge count from 585 for the original edge carriers has not been applied to the auxiliary planes.
