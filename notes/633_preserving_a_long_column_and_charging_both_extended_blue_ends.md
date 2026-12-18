# 633　保留一整条长列，把两端横线延伸到下一个真实三重交

2026-12-18 · [English proof](#english) · [局部相邻](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local) · [柱端读法](627_recovering_the_first_roof_changes_from_boundary_points.md#read) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [端态费用](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#main)

<a id="marks"></a>

## 1　只保留确实会改变本端邻接的分点

本篇起在 628 的构造上少放一部分分点。上、下端分别选择，下面只说上端。每只 $Q$ 的正厚侧边保持以下分点。

1. 该格自己的角和 620 的分点。保留 627 第 2 类中落在本侧面上的所有记录。
2. 在两个前项位置之间，沿上沿的紧下方读对岸。或本端沿终止的原边，或有同一上沿的邻格。在后者中，保留邻格实际改变的分点，在两种情形间切换也保留。局部使用开段和单侧极限，忽略不改变两侧读数的孤立接触。

取距这些分点前两次换面内的排内横线，再按 628 处理未配对红边。两类读取都按该端进行。每个保留分点都由 627 的出发点给出。事实上沿 628 第 2 节的证明，读数只能在该处列出的位置改变。若三面点处有额外分支从本格经过，它是本格的角或 620 分点。若原边只在一点相遇，也已在第 1 项内。

**引理 1。** 采用这个选择，628–632 的结论仍成立。

逐处检查。628 只需要每个开区间内上沿终止在原边，或紧下方有邻格、共享上沿与同一普通换面。孤立读数不影响闭端的极限，也不影响真实侧边的配对。若对岸在某点有角、两边邻格却相同，由凸性它不会是这只邻格同一条直边的内部拐角。另一只格单点接触也不能破坏这条边。第 2 项因而足够。给原边用的分点在两端都已保留。其余证明只用到这些事实、选线从 627 的可选表中取得或正对特殊片，以及选中分点处有本端取等。629 的长列现在避开的是本端上述分点。若在其侧面有标记原边接触，接触区间的端点都是两端共用的第 1 类，仍给该篇的严格不等式。630 的蓝边接头处若是三面点，本格侧边上必有角或 620 分点。其余加权计数不变。$\square$

<a id="keep"></a>

## 2　固定真面，减半纯边标记

在一条排内，称 621 的原终端和当前被选中的横线为端线。包含单格列在内，相邻端线夹出一列。保留每列各自的两条红侧，按两岸分别列。每条红侧上的每一次**端线相遇**按空间点、红侧所在格及该侧方向记一次。总记录数期望为 $O(N)$。这里只列端线，经过该侧却未选的内部真折线不列。还允许把同一排内至多九个相邻列的首尾两道端线配成一条记录，仍只在首尾记红侧的四个端点。

**定理 2。** 固定 $A,B$，只删 $G$。以下每一项各可由保留绝对常数张纯标记保证。

* 指定一格中的某条端线，保住原格和它的端线身份。
* 指定一条长列，使它在新表中仍是同格同排中至多九个相邻新列的并，其四角及两条红侧不变。
* 指定 629 中的一条外露红小边。保留所在的长列为上项所述的并，并在对岸保留给出该小边的单格列的两道端线。

**证明。** 先按 617、620 保住 $Q$ 本身。真面不动，原来的排、外缘、标记和普通变化位置不变。对于第 1 类出发点，只需再保留定义标签。对实际读数切换，保留紧邻两侧的对岸格，或定义终止原边的标签。两只不同的邻格若均原样输出，不可能变为同一邻格。变化之前和之后的读数仍在原位置两侧。因此从该点计的前两次变化保留。因未配对而另选的端线，只须在对应特殊片上保留其来源格。若未配对红边本来含有一个所选分点，已经可用分点作证。带格与梯形格的原分类由格自身辨认。这证明第一项。

再保住长列的两端。在每条闭红侧上，本端没有分点，且有普通换面，所以上沿有一只共同的对岸格。额外保留这只邻格，左右各一只。保留后在原侧的开部不能出现新分点。实际 $L$ 事件只会减少，自己原有的标记不动，而对岸在紧靠上沿之下仍是同一格。原红小边是否在排之间相配由两格原屋面的相应仿射片决定，与其后端线选择无关。若在这条红侧上有未配对的小边，原来就会被截成单格列。故新的内部端线只能由闭侧以外的分点按前两次换面选到。每侧从每头至多进入两条，四头共至多八条，得第二项。最后，按 630 第 4 节，每道外露红小边原来配给一只被删单格列，对那只列的两道端线用第一项即可。$\square$

不要求整只四边形曲面保留。按定理 2，将 $G$ 独立减半时，一批固定常数项同时保留的条件概率有绝对正下界。小表的期望长度仍为 $O(N)$，见 627。

<a id="run"></a>

## 3　在端线上沿真实交段走到底

对长列的一条端线 $f$，用 $\widehat f$ 表示它所在的**整段**。具体沿两张定义真面之交，遇到原交段终点或第三张 $R$ 面为止，向两头都走，取闭包。因为长列避开角和本端分点，这里没有三面点在 $f$ 上。框不与输入相遇。记 $\omega$ 为 630 的双重计数。

**定理 3。** 按长列两端逐次计算，即使同一整段供应很多列，也有
$$
                    \mathbb E\sum_{D,\ f\text{ 为 }D\text{ 的端线}}
                            e^{c\omega(\widehat f)}=O(N).       \tag{1}
$$
所以任何共用这两道真实支撑的延长段，只要仍在相同三重交间隔内，就可按每一条所用长列分别付费。

**证明。** 先固定 $A,S$，将 $B$ 独立减半。按端线的来源，列以下小表。

* 梯形格原外缘用 622 的小子弦。每条列一个内部点及其真实定义对。
* 从出发点取到的横线用 627 的有界分支读法。列候选换面点与定义对。
* 因另一侧特殊片而选的横线，可用另一侧的 622 子弦。此时它在未配对红边端点直通对岸真实折线，那里没有分点。对岸是梯形格，在这一端普通换面，两侧是真折线，因此对岸这条折线是外缘。

可另列这些对象的局部入射。带格的原终端因含角而不会是长列端线。给定大样本，一份所需记录以常数概率在小表读到**同一真实交段间隔内的一点**。最后一种读到的子弦可在对岸，连接处没有第三真面。每个小表项对同一大样本只能服务常数次。在子弦情形，它只识别其所在的一条大外缘和入射格，而每条外缘至多经两个端点供应对岸。换面点记录则用空间局部重数。

给定小表的点及定义对，向两头按次序读实际交段上的其他 $S$ 三角形。遇常驻真面、小表真面或第一个恢复的真面即停。恢复概率为 $1/3$，按每个方向分别看，失败数有统一指数矩。端点上的定义关联至多常数个。每个读回事件上，整条 $\widehat f$ 中的纯标记数由这两项加常数控制。于是与 627 相同，先得纯标记指数矩的总和为 $O(N)$。这次柱端记录用小表比较，是为了计及同一长真交段作为很多列端线时的重数。

最后固定 $A,B$，对 $G$ 减半，按定理 2 保留 $Q$ 与端线。$\widehat f$ 只由原真面和该端线确定，同一条端线只需在小表按一格两侧付常数次，不必仍在一条长列上。619 的二项下尾转移即给 $p$ 倍原数的指数矩，用凸性合并得 (1)。$\square$

<a id="english"></a>

## English proof

**Choice of marks.** In 628 use fewer marks, separately for the upper and reflected lower ends. Keep the cell's own corners and marks of 620 and all original edge events of type 2 in 627 on the closed side. In between, keep changes of the actual opposite cell read immediately below the upper contour, including transitions to or from a terminating edge. Use one-sided readings and ignore isolated contacts which change neither reading. Select the first two changes from these marks and handle unmatched red edges as in 628.

The conclusions of 628–632 persist. By the local argument of 628 all reading changes are on the original source list. Only a constant opposite reading on the interval, or termination along an original edge, is needed there. A corner of the same opposite cell cannot be internal to its straight side by convexity. An isolated contact of another cell changes no pairing. Triple branching on the cell gives a corner or a mark of 620. Marks protecting actual edges are kept at both ends. A retained long side misses all the relevant marks, and the edge interval used in 629 still has both ends marked. All remaining pricing arguments use subsets of the same eligible records or the opposite special plates.

**Retention theorem.** With $A,B$ fixed and only ghosts deleted, each of the following can be guaranteed by retaining a bounded number of specified ghosts.

1. Preserve a specified cell and terminal crossbar in its chain, including the status of the bar.
2. Preserve a specified long column as a union of at most nine consecutive columns in the same cell and chain, with its four corners and lateral sides unchanged.
3. For an exposed red unit edge, do the second for its long column and keep both terminal bars of its deleted singleton neighbor.

Here terminal bars comprise the initial chain ends and all selected internal folds. Record all their red endpoints, with cell and side. Also list unions of up to nine consecutive columns in a chain, recording their four ends. Expected list size stays $O(N)$, including for the sample with half the ghosts.

**Proof.** Keep the whole cell by 617 and 620. The true contours, ordinary changes, original chains and outer chords are then fixed. Preserve defining labels of an edge event, or both adjacent readings by retaining the neighboring cells or terminating edge. Two distinct cells preserved exactly remain distinct. Thus the first two changes from the point still qualify. For a selection via a special plate keep its opposite source cell. Unmatched sides meeting a mark were already accounted for by that mark.

For the second assertion keep both ends and the opposite cell on each lateral side. There is one such cell throughout because the closed side is unmarked and has an ordinary change. Inside it no new mark is possible. Original edge events only decrease, own marks are fixed and the opposite reading persists. Red matching before terminal selection depends only on the original affine pieces in these two cells. No unmatched unit side was present on the column, since it would have been isolated as a singleton. New cuts can consequently enter only among the first two changes from each end of each side, at most eight. For the last assertion use 630 and the first assertion at the two ends of the deleted singleton. $\square$

**Extended segments.** For each terminal bar $f$ of a long column extend in both directions on the true pair until an actual pair endpoint or a third real triangle. Denote the closed result by $\widehat f$. No real triple lies on $f$, by mark avoidance. With the weights of 630,
$$
                 \mathbb E\sum_{D,f\ {\rm terminal\ in}\ D}
                                    e^{c\omega(\widehat f)}=O(N)
$$
over the long columns, counting every use of the extended segment.

**Proof.** Fix $A,S$ and thin $B$ by half. For an original outer bar take the smaller-sample subchord of 622, storing an interior point and the defining pair. For a bar from the first two changes use 627, storing the candidate point and pair. For an unmatched side facing a special plate one may use the other side's subchord of 622. Indeed this contact is a straight continuation at an ordinary change with no mark and the opposite fold borders a special plate. Original band terminals cannot occur on long columns.

A specified use is read with constant probability at some point of the same interval between real triples. For fixed samples a smaller item can serve only boundedly many uses. A subchord identifies its large outer chord and local cell, with only two ends to pass to the other side. At a change use local incidence. Scan the actual intersection in both directions from the stored point, stopping at a permanent real, a smaller real or a restored real. Each available label restores independently at rate $1/3$. Failures before a success have uniform exponential moments, with bounded exceptional ties. On each successful reading this pays all ghosts of the extended segment. The smaller list has expected length $O(N)$, giving the ghost estimate with multiplicities.

Finally fix $A,B$ and thin $G$ by half. Keep the cell and bar by the retention theorem. Its extension is determined by the real set. The smaller list need not require the bar to remain incident to a long column. A bar has bounded repetition within its specified cell. Apply the binomial lower-tail transfer of 619 and combine by convexity. $\square$
