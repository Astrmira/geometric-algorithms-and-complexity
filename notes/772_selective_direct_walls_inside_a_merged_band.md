# 772　把有生效截点的直接墙留在带内

2026-12-19 · [English proof](#english) · [直接墙名单](771_the_first_filled_direct_wall_survives_joint_thinning.md#main) · [证据与余量](770_deletion_certificates_for_posts_with_unknown_sources.md#main) · [带格](616_compressing_parallel_chords_between_zero_thickness_sides.md#bands) · [成对查表](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main) · [开格费用](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main)

<a id="main"></a>

## 1　在整墙上先看截点，再决定哪些墙能撤

用 771 的名单，且作如下补充。带格原有的端线若从某条直接侧的分点产生，只在该侧报告。若来自这一侧的未配对红边，就用对岸的分点或特殊片报告该侧。后一种从对岸梯形外缘的小子弦开始即可，无须穿过带格。617、627、771 的读法都已包含这些报告。带格原有的零厚终端不要求入表。

限定名字 $v$ 的位置为 771 的普通位置。记空间点为 $(w_v,z_v)$，原边为 $e_v$。可事先在所有有限支撑选择中剔除无意重合。特别要求 $w_v$ 不在这条原边的任何可能固定站上。普通面面对的交线横穿另一条原边的投影时，若两面都不属于该边的面，且交点不在该边的实际高度，后一个条件由一般位置给出。此处若一张定义面就是本边面，实际交点必在该边高度，故不在所用名字中。

先看上端。沿 $e_v$ 的投影，在 $w_v$ 处取 611 填满直接带的开高度 $(a_v,b_v)$。在本边以外寻找 $A$ 障碍，故只依赖 $A$ 和本边。令
$$
  h_v=h_v(T)\ \text{如 770 式 (1)},\qquad
  n_v(z)=\#\{i\in R:z_i(w_v)\in
       [\min(z,z_v),\max(z,z_v)]\setminus\{z_v\}\}.
$$
只算实际高度，框计作常驻。给名字以 770 的独立几何余量 $K_v$，取固定 $0<\lambda<1/4$。在
$$
             a_v<z\le b_v,\qquad h_v+n_v(z)\le K_v               \tag{1}
$$
时生效。下端翻转另做。若 $h_v<\infty$，定义本边及真支撑的状态已经满足。原来 771 所报的端线在其实际高度必然生效。

先完成 620 的原分割。对每个生效的已观察高度，看紧靠高度内侧的短竖段。若它位于某个在 616 合并时撤掉的直接墙开部，**恢复这整道内墙**。在原墙的上下边界上，按指定一侧的极限认定间隙。上下端合并取并。原来没有撤掉的直接墙照旧。每次恢复只把一只带格分成两只较窄的带格。合并去重后记所得格族为 $\mathcal Q_1$。先前的梯形都不变。尚未重做原排的端线选择。

对每只新格 $Q$，仍取投影角及指定分点的完整竖列凸包 $K_Q^*$，以 $u_Q$ 计有原边进入开格的标号。记 $\omega$ 为 630 的非真面实际接触权，$N=r^2+mp^3$。

**定理 1。** 有绝对常数 $c>0$，使
$$
              \boxed{\displaystyle
       \mathbb E\sum_{Q\in\mathcal Q_1}
                  e^{c(pu_Q+\omega(K_Q^*))}=O(N).}                \tag{2}
$$
每个直接墙上实际使用的生效高度也可另付一次 $e^{cK_v}$，总期望为 $O(N)$。新增的带格沿两条零厚边有原来的直线支撑，内无上下界顶点。

<a id="tips"></a>

## 2　从一个被点到的高度找回两头

每个名字的已观察生效高度数至多 $O(1+K_v)$，故第二项由 770 式 (3) 给出。按 616，原来撤掉的每一道内墙在同一固定直接带内，两个收缩端都在站与站之间。它是整个凸格在这条竖直平面上的截面。带内各切口互不相交，共用原来的两条零厚边。因此新增格仍有该篇的带形，且不产生内点事件。

取一道刚恢复的内墙，指定一份使它恢复的名字、高度和方向。作 770 第 3 节的联合抽薄。保留以下常数份状态。

* 使 $h_v$ 不增加的一份下端证据，含原边及名字的定义对。
* 该生效高度的实际支撑、紧邻内侧的旧间隙两端支撑，及两个收缩端处给出收缩的两对支撑。
* 若需要，保留本固定带两端站的定义标签。

则 $h_v$ 和 $n_v$ 都不增，原高度仍可在小表列出。取该高度内侧的间隙，沿直接带向两头读开格，取两个收缩点。旧开格仍在，因真面只减。所保留的真支撑或固定边界迫使它在原来的两端闭合，凸性使它不能越过任一收缩位置。具体地，若投影向收缩点以外延长，收缩处会有正厚度。两个来自旧开部的支撑已在那里相等且仍限制该格，矛盾。直接带中本边自己的支撑依 611 忽略，内墙不含本边，读紧靠一侧的原间隙没有歧义。同理可在开带中预先用本边分开两侧。

在小表按全部生效高度列上述候选，每项带两个空间收缩点及其定义对。小表里不要求真的撤过再恢复这道墙。只要它有这样的闭合，便列入。表长期望 $O(N)$，因为可以在小表分布上再用一次 770 的 (2)、(3)。两份都用同一份余量，先固定余量作抽薄，计表长时再平均。

<a id="pair"></a>

## 3　只对两侧都是新墙的带格查相邻两项

原带的角列凸包包含各子带的角列凸包。事实上每个新角都在原来一条空间直零边上。故与原带外侧相邻的至多两只子带直接由 620、623 的原带费用支付，未切的带同样。对剩余每只子带，在一条零厚边上，以其两端作查表区间。轴取给出这条空间直线的有向真支撑对，局部扇区分开。

每道新墙在小表的一项给出两角。两道墙同时读到只须保留常数项，故有统一正概率。由两项可以重建四角凸包。固定一条轴，所有所用区间有界重叠。确实零厚边的一般点及开扇区只属一只原带的这一侧，分段后各子段内部不交。端点按两向极限计，同一真实交线上没有无关的整段重合。

现在为该凸包列名单，取与它实际横穿的非固定标签。要求相交点在三角形相对内部和凸包相对内部，且平面严格分隔凸包中两点。一般位置下除常数个定义标签外，闭接触都由此覆盖，见 618 第 3 节。若凸包降维，在其仿射包中使用同一检验；单点或重合支撑只需保留定义标签的一般位置例外。本名单中无大表真面，因为原格开部无真面，横穿可由移入开格的异侧点实现。小表项如与此矛盾，就没有成功恢复的可能。

给定小表及余量，尚未定真的每个标号独立以概率至少 $p/8$ 成真；入样而未定真的标号以 $1/3$ 成真。给名单中小表纯标记权一，小表未入样者权 $p$，总权记 $w$。它们全部不成真的概率至多 $e^{-w/8}$。补回后名单里新增的纯标记数记 $Z$。对足够小的 $c_1>0$，
$$
       \mathbb E\big[{\bf1}_{\text{无真面}}e^{c_1(2w+Z)}
                     \mid T_*,(K_v)_v\big]\le e^{-w/16}.           \tag{3}
$$
逐标签相乘即可。未入样者的分母为 $1-5p/8$，补真和补标的分子分别为 $p/8,p/4$。于是未含外部权时单项为
$1-[p/8-(e^{c_1}-1)p/4]/(1-5p/8)$。小表纯标记单项为 $2/3$。大表的非真面权至多 $2w+Z$，另计常数个定义标签。

以 634 的有序查找作尾估计。对阈值 $z$，小表长 $M$，闭区间内表项数超过 $h=\lceil e^{c_1 z/4}\rceil$ 的成功读法至多 $O(M/h)$。其余从首项向后试至多 $h$ 项，至多 $O(Mh)$ 个候选。每份给定的区间有界使用。由 (3) 和马尔可夫不等式，小区间的期望坏项数至多 $O(\mathbb E M\, h e^{-c_1 z})$，常数个例外吸收进系数。用成功概率转回并积分，得所有子带的 $\omega(K_Q^*)$ 指数和。

<a id="edge"></a>

## 4　带内的原边数

对 $u_Q$ 只需按原带的 $u$ 作上界。对每道新墙保留其生效记录及所在原带，改用只减半 $G$。原带用 617、620 保持不变。保留下端证据后 $h_v$ 不增，竖列秩不变。原位置和内侧高度仍在同一原带，故可按这个小表记录和格列出原边名单。每份记录按固定位置和方向只有常数个入射。给定小表，这份几何名单如含已标记原边就不可能成功。否则每个标号独立以至少 $p/4$ 的概率补作纯标记，原带开部无标记边。因此逐记录用 619 的保留计数即得
$$
             \mathbb E\sum_{\text{新墙}}e^{c_2 p u_{\rm 原带}}=O(N).
$$
每只原带只有一份基础费用，每多一道墙只多一格。合并两项并减小指数即得 (2)。$\square$

同样的原边计数也适用于上、下两端所有取到的生效高度，所用原格可以是梯形。此时若要另乘 $e^{cK_v}$，由两份指数和及柯西不等式即可。

<a id="english"></a>

## English proof

### 1. Keeping a wall if a post reaches an observed height

Use the list in 771. For a band report an old terminal obtained from a side mark only on the producing side. For an unmatched red edge report it on that side using the opposite mark or special face. In the latter case the short exposed chord belongs to an opposite trapezoid. The rules of 617, 627 and 771 include these reports. The original zero ends of the band need no report here.

Use only ordinary names of 771. Write $(w_v,z_v)$ for their point and $e_v$ for their edge. Impose general position for all finitely many possible supports. In particular $w_v$ misses all possible fixed stations on this edge. A transverse crossing of an actual fold with the projection of an unrelated edge away from its own height has this property. If one defining face belongs to the edge itself, the intersection necessarily has the edge height and is excluded.

Consider the top. At $w_v$ let $(a_v,b_v)$ be the open filled belt of 611, using the first other $A$ obstacles, so determined by $A$ and the edge. Use $h_v(T)$ of 770 (1) and put
$$
 n_v(z)=\#\{i\in R:z_i(w_v)\in
 [\min(z,z_v),\max(z,z_v)]\setminus\{z_v\}\}.
$$
Count actual heights, with frame faces permanent. Give each name an independent geometric reserve as in 770 with fixed $0<\lambda<1/4$. Activate it when
$$
             a_v<z\le b_v,\qquad h_v+n_v(z)\le K_v .              \tag{1}
$$
Reflect the rule at the bottom. A finite cost requires the edge and defining true faces. Thus every original report of 771 is active at its own height.

Start with the partition of 620. At every active observed height inspect the short vertical interval immediately on the specified inner side. If this is in an open direct wall discarded in a merger of 616, **restore that entire internal wall**. Use one-sided limits for heights on the boundary. Take the union for the two orientations. Leave all previously retained walls in place. Each restoration divides a band into two narrower bands. Denote the refined family by $\mathcal Q_1$. Trapezoids are unchanged. No new run terminals have yet been selected.

Use the hull $K_Q^*$ of the full corner and prescribed columns, $u_Q$ labels with an edge entering the open cell, actual nontrue contact weight $\omega$ of 630, and $N=r^2+mp^3$.

**Theorem 1.** For an absolute $c>0$,
$$
              \mathbb E\sum_{Q\in\mathcal Q_1}
                  e^{c(pu_Q+\omega(K_Q^*))}=O(N).                \tag{2}
$$
One may also charge $e^{cK_v}$ per active observed height used on a direct wall, with the same expected order. Each new band has the original straight zero sides and no interior vertex of either roof.

### 2. Recovering both tips from a single height

There are $O(1+K_v)$ active observed heights per qualifying name. Apply 770 (3). Each discarded wall of 616 has its two collapsed tips between stations in one fixed direct belt. It cuts an entire convex cell in its vertical plane. The cuts in one band are disjoint and all join its two zero sides. Thus the new cells are again bands with no new interior events.

For each restored wall specify one responsible name, height and orientation. Use the joint thinning of 770 Section 3. Retain the following bounded number of states.

* A lower certificate keeping $h_v$ from increasing, including the edge and defining pair.
* The actual support of the height, the two supports of the immediately adjacent old gap, and the two closing pairs at its tips.
* When needed the defining labels of the two end stations of the fixed belt.

Both $h_v$ and $n_v$ can only decrease at this record. Read the gap on its inner side and follow the open cell in the belt to the two tips. The old open cell remains since true faces only disappear. The retained supports or fixed boundaries force closure at the same two ends. An extension in projection past either end would give positive thickness there by convexity. The two supports from the old opening still agree there and bound it, a contradiction. Ignore the edge itself as in 611. The discarded wall did not contain it. Equivalently separate the two sides by the edge inside the belt.

List these candidates with both spatial tips and their defining pairs at all active observed heights of the smaller table. Only closure is required, regardless of how its cells would be merged. The expected list length is $O(N)$ by applying 770 (2) and (3) to the smaller distribution too. Keep reserves fixed during thinning and average them for the size bound.

### 3. A pair of records for a band with two new sides

The original corner hull contains each subband corner hull, since new corners are on the old straight spatial zero edges. Charge the at most two subbands next to the two old sides directly by 620 and 623. Include an unsplit band in this charge. For every other subband take its interval on one zero edge. Use the oriented true pair as axis and separate local sectors.

The two wall reports recover all four spatial corners with uniformly positive probability. On each axis the intervals have bounded overlap. A general point of a zero edge with a given open sector belongs to just one original band on that side, and the resulting subintervals have disjoint interiors. Take limits in both directions at endpoints. Unrelated lines do not coincide on intervals.

Form the list of nonpermanent labels crossing the recovered hull, requiring intersection of the two relative interiors and strict separation of two hull points by the triangle plane. Apart from constantly many defining labels, this covers closed contacts in general position as in 618 Section 3. Work in the affine hull when dimension drops. A singleton or coincident support has just the defining exceptions. There are no true labels on the list on successful recovery. Points of opposite signs can be moved into the open cell while keeping the crossing inside the triangle. Inconsistent candidates cannot succeed.

Given the smaller table and reserves, labels still undetermined become true independently with probabilities at least $p/8$, and smaller ghosts become true with probability $1/3$. Give smaller ghosts weight one and smaller absentees weight $p$, of total $w$. Avoiding all true faces has probability at most $e^{-w/8}$. Write $Z$ for new ghosts on the list from smaller absentees. For sufficiently small $c_1>0$,
$$
       \mathbb E[{\bf1}_{\rm no\ true\ face}e^{c_1(2w+Z)}
                     \mid T_*,(K_v)_v]\le e^{-w/16}.              \tag{3}
$$
Indeed the denominator for an absentee is $1-5p/8$, with true and ghost numerators $p/8,p/4$. Before the factor for $2w$ the individual expectation is
$1-[p/8-(e^{c_1}-1)p/4]/(1-5p/8)$. A smaller ghost gives $2/3$. The final nontrue weight is at most $2w+Z$ up to the bounded exceptions.

For threshold $z$ and smaller list size $M$, the sorted lookup of 634 gives $O(M/h)$ successful intervals containing more than $h=\lceil e^{c_1 z/4}\rceil$ records. Try at most $h$ successors per starting item for the others, giving $O(Mh)$ candidates. Each fixed interval has bounded use. By (3) and Markov's inequality, short bad lookups have expected count $O(\mathbb E M\,h e^{-c_1 z})$, absorbing bounded exceptions. Transfer by the uniform success probability and integrate to obtain the exponential sum for $\omega(K_Q^*)$.

### 4. Edges inside the band

Bound $u_Q$ by its original band count. For each new wall retain the activating record and its original band while thinning only $G$ by half. Keep the band by 617 and 620. Retaining the lower certificate prevents $h_v$ from increasing and vertical ranks are unchanged. The position and inward height are still in that band. The geometric edge list is determined by the smaller record and cell, with bounded incidences per position and direction. If it already contains a marked edge the read cannot succeed. Otherwise each label independently returns as a ghost with probability at least $p/4$, while the old open band contains no marked edge. The retention count of 619 gives
$$
             \mathbb E\sum_{\rm new\ walls} e^{c_2 p u_{\rm old\ band}}=O(N).
$$
Each original band has one base charge and each additional wall adds just one cell. Combine the two exponential estimates at a smaller exponent to get (2). $\square$

The same edge estimate holds for all active observed heights of either orientation used by the construction, also in original trapezoids. An extra factor $e^{cK_v}$ is allowed by Cauchy–Schwarz at a smaller exponent.
