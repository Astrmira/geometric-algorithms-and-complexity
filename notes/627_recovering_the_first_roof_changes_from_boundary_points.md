# 627　从边界一点沿实际真面读回前几次换面

2026-12-18 · [English proof](#english) · [两次抽薄](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer) · [出发角和带端](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#tip) · [整列可以很重](625_linear_depth_even_at_a_prescribed_rank_on_a_sampled_roof.md#main) · [只从一端计费](626_cost_of_any_number_of_additional_crossbars_with_one_priced_end.md#main)

<a id="main"></a>

## 1　允许从邻格给出出发点

在 620 的分割 $\mathcal Q^*$ 中，沿一条正厚投影边的开部，单独取上沿或下沿。按边上顺序记录分段仿射高度的变化点。以下起点表中的元素均为**空间点**，重合的合并。

1. 各格投影角列以及 620 新分点列的两个端点。
2. $L=A\cup S$ 的原顶点，原边和另一张 $L$ 三角形的实际交点，两条 $L$ 原边投影相交时各自原边的实际高度点。

对每只格 $Q$ 的每条正边，取表中落在该边闭侧面上的所有点。从任一个这样的点出发，取本边上下沿各自沿两个方向的前 $b$ 个变化点。起点处的变化也计，端点处只取闭边内可见的变化。$b\ge1$。

取 [626](626_cost_of_any_number_of_additional_crossbars_with_one_priced_end.md#main) 的横线选择，允许选任何在其中一端这样取到的排内折线 $f$。以取到的一端作 $a_f$。若两端均可用可任选一端。仍以 $d_f$ 计在此端接触整列、进入开格且无原边进入的三角形数，以 $u_Q$ 计有原边进入开格的标签数。写 $p=r/n$，$N=r^2+mp^3$。

**定理 1。** 有绝对常数 $c,C>0$，使
$$
           \mathbb E\sum_Q\sum_{f\ {\rm 可选}}
                \exp\!\big(cp(u_Q+d_f)\big)\le C e^{Cb}N.       \tag{1}
$$
同时取所有可选横线时，根数期望为 $O(bN)$，且
$$
       \mathbb E\sum_Q\sum_{f\ {\rm 可选}}
                  \big((1+p u_Q)^2+(1+p d_f)^2\big)=O(b^3 N).
                                                                  \tag{2}
$$
特别地对固定的 $b$，626 的全部费用为 $O(N)$。起点不用来自本格，同一侧面上也没有起点个数的常数限制。

同一估计还适用于全部出发记录 $(Q,\text{边},w)$，用 $d_{Q,w}$ 计起点投影处的同类整列接触。此时取 $b=1$ 的界就够，与该处是否换面无关。

<a id="lists"></a>

## 2　只减真面，怎样找回起点

固定 $A,S$，令 $M_*=1+|L|^2+H+m_L$，沿用 [618](618_charging_new_projection_cuts_by_thinning_the_real_faces.md#lists) 的记号和 $\mathbb E M_*=O(N)$。大表长 $O(M_*)$。一点至多入射常数个闭格。在空间一点附近，真面、通过该投影的实际原边支撑都只有常数张，平行补墙和后来的平行切口至多用同一平面。取一般方向，算入所有强制关联。故可选的带端记录 $(Q,f,a_f)$ 数为 $O(bM_*)$，即便两个端点都记。

把 $B$ 独立减半，删掉的只作边标记。小表中仍列第 2 类。第 1 类按下列规则加点。

* 对每只新非条格每个投影角，在同横标取整个截面，列两端的完整列端点。包含极端横标和截面本来就是侧面的情形。对内点事件按 [620 第 3 节](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#price) 另列三列端点。
* 对启用的直接间隙和外露内墙，将其收缩端全部加入。

这张表仍长 $O(M_*)$。对每个旧起点，只须保留常数张 $B$ 标签，小表就有原点。梯形的投影角来自原角或同横标切口，由 617、620 的端列保留给出。带格的角在直接墙与零边相交处。若不是直接间隙自身收缩，就是本边真面与对岸相遇，或直接带在站处改变。后一类中，若本边不在收缩高度，则在该点是另外两真面等高。这样的横标不能恰好是无关的原边站，故仍是本间隙收缩。涉及本边的实际相交已经列在第 2 类。

对外露内墙的收缩端用 617 第 3 节。对已启用的间隙，保留使两支撑相遇的真面，另保留启用来源。固定站和本边仍在，从横带到达的旧开部在减 $B$ 时只会扩大，故接到的这一份仍启用。若收缩在直接带自身的端，原约束同样保留。这里只找回一个点，无须保持同一只带格。

<a id="read"></a>

## 3　小样本中的有界分支读法

在小表中取一点 $w$，试过它的平行切片方向及在该投影实际通过的全部 $L$ 原边方向。只有常数个选择，涵盖正边的一切可能。取一个行进方向，以上沿为例，竖列从 $w$ 向上读，包含起始高度的并列者。在大样本中直到 $U_Q$ 之前，除投影落在原边上的面外，没有真实截高。否则那张面以相对内点进入 $Q^\circ$。在一列上只有常数个这样的例外。保留起始处向前的真实上支撑，它必在小样本的前常数项之内。收缩端、框支撑和多面同高也可这样取。

沿已选支撑在此竖平面中的直线走。找它与**实际**小真面相遇的位置，只试前常数次横穿和相应新支撑。旧上沿在下一次变化以前就在此线上。任何另一张穿过直线的真面，若交点在那张面的相对内部、在所走开段中，就在交点一侧低于该上沿而高于下沿。由内侧逼近将进入旧开格，矛盾。落在原边上的例外也只有常数次。具体地说，在平行切片上这要求有原边与当前真支撑的实际交点恰在该横标。不同此类位置可取横标不同。在直接平面上，一条无关原边同当前面相交的点不能恰投到所走原边上。所走原边本身与当前面至多有一次相交，若它属于当前面，则只须算它的两端及其他面在本边上的变化。交于另一张面的边界仍由前述一般位置排除，强制的顶点关联至多常数次。外框没有额外输入相交。

因此保留依次用到的至多 $O(1+b)$ 张真支撑后，每次正确变化及新支撑均在所试选项内。若在起点本身有变化，另试起点，并保留其入射支撑。将上述有界分支过程作到深度 $b$。另把出发处向上、下读到的前常数个真实高度也列入候选，覆盖出发记录的整列。每个表点给出至多 $e^{O(b)}$ 个候选空间端点。不要求沿途能在小分割中实际走通，特别是新出现的横墙和新的梯形切口全部忽略。给定大样本，每个所计端点以至少 $e^{-O(b)}$ 的概率被这样列出。

<a id="cost"></a>

## 4　两种恢复

给定小真面样本，被抽掉的身份在 $S\setminus B'$ 上独立以概率 $1/3$ 恢复。从一个候选端点向下看实际截高。旧上沿与旧下沿之间无真面内部截高。两端并列及原边例外仍只有常数个。所以若该候选用于某个大样本记录，则接触相应闭列的纯标记数 $g_f$ 至多为遇到常数个恢复成功以前所见的失败数再加常数。只看可恢复的标签，每张三角形至多贡献一个截高，按高度排好并在末尾截断。该随机上界有统一指数矩。下沿反向读。一点在大样本中只供常数个不同的 $(Q,f,a_f)$ 使用。乘上上节的列出概率的倒数，得到
$$
                 \mathbb E\sum_{Q,f,a_f}e^{c_0g_f}
                             \le e^{O(b)} N.                    \tag{3}
$$
这里可以把 $g_f$ 限于 $d_f$ 名单中的纯标记。

现在不动 $A,B$ 而独立减半 $G$。按 617、620 保留整只 $Q$，另保留某个使记录可选的起点。在第 1 类保留来源格，在第 2 类保留定义标签。一共只用常数张，不依赖 $b$。整条旧边及其换面次序不变。故给定大样本，每个可选的带端记录以常数概率在小样本中仍可选。小样本的此类记录数期望仍为 $O(bN)$。

给定闭格和指定端点，$d_f$ 的名单与 $u_Q$ 的名单只依赖几何及不动资料。两表不交，后一表中没有纯标记。对两表之并照 [619 式 (3)](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer) 用二项下尾，结合 (3) 即得 (1)。这个论证从头对带端记录作，避免任意的择端规则影响删除。将 $p(u_Q+d_f)$ 在 $C_1 b$ 处分开，以下用记录总数，以上用 (1) 和 $x^2\le C_2e^{cx/2}$，取足够大的 $C_1$ 得 (2)。$\square$

<a id="english"></a>

## English proof

Use $\mathcal Q^*$ of 620. Form a set of spatial points from both ends of all corner and marked fibers of these cells, all original vertices of $L$, intersections of original edges with other actual triangles of $L$, and both actual edge points at projected crossings of original edges of $L$. For every point on a closed positive side of any $Q$, read the first $b$ changes of its upper contour and likewise of its lower contour in both directions along the side, including changes at the starting position. An internal fold in a chain is eligible at any endpoint reached this way. An internal fold ends transversely on the side, away from branching marks, so its endpoint is indeed a change.

**Theorem.** Use $p=r/n$, $N=r^2+mp^3$ and the counts of 626. Count records $(Q,f,a_f)$ at all eligible ends, with no repetition from different starting points. For absolute $c,C>0$,
$$
   \mathbb E\sum_{Q,f,a_f}e^{cp(u_Q+d_f)}\le Ce^{Cb}N,\qquad
   \mathbb E\sum_{Q,f,a_f}\big((1+pu_Q)^2+(1+pd_f)^2\big)=O(b^3 N).
$$
Any one eligible end suffices for 626. In particular one may select all such folds at fixed $b$ at expected cost $O(N)$.

**Proof.** Set $M_*=1+|L|^2+H+m_L$ as in 618. The list has size $O(M_*)$ and $\mathbb E M_*=O(N)$. Local incidence at one spatial point is bounded, since there are boundedly many incident real faces and actual projected edges and at most one parallel plane there. Thus the number of records is $O(bM_*)$.

Fix $A,S$ and thin $B$ by half. Keep the original edge events on the smaller list. Add endpoints of the two extreme fibers of the section at each corner of each new ordinary cell, even at extreme abscissas, and of the three fibers for each interior event as in 620. Add all tips of active direct gaps and exposed dormant gaps. Size stays $O(M_*)$. Any old starting point occurs on this smaller list if a bounded number of specified real identities survive. For trapezoids this follows from 617 and 620. A band corner pinches on a direct wall. If the wall's own triangle participates, this is an actual edge intersection. Otherwise two other faces pinch there, which cannot happen at an unrelated station by general position. This is a tip of the gap itself. Use 617 for an exposed dormant gap. For an active one keep the pinch supports. Station and own-edge sources persist, and an incoming transverse open gap can only expand with fewer real faces. Thus activation persists at the enlarged gap. No whole band needs to survive.

From a smaller list point try the parallel direction and all actual projected $L$ edge carriers there, in either direction. For the upper contour look up from the point, including ties. Before the old upper limit no real triangle can cut the fiber in its relative interior, since then it would enter the open cell by approximation. There are boundedly many free-edge exceptions on the fiber. Thus the first forward support, if retained, is among a bounded number of choices, including the frame.

Walk along the straight trace of this support, trying its first boundedly many intersections with actual smaller real triangles and their new supports. Before the next old change no crossing in the relative interior of another real triangle is possible. On one side that triangle would lie strictly between the old limits, giving an interior conflict. A crossing on another original edge requires an edge-face intersection on the walking plane. In a parallel plane distinct such positions have distinct abscissas by the generic choice of direction. In a direct plane no unrelated edge-face intersection projects onto the carrier edge. The carrier itself meets the current support at most once unless it belongs to that support. In the latter case allow the ends of the carrier, with crossings in the interior of another face subject to the same conflict argument. Other free-edge coincidences are excluded except for bounded forced incidences. At a starting change try the point itself as well.

The very same bounds apply to all starting records (a cell, a side and a source point) with the analogous whole-fiber count at the start, using $b=1$. Include the bounded initial height choices as candidates even when no change occurs.

Keep the $O(1+b)$ supports encountered. Bounded branching up to depth $b$ lists any specified old endpoint with probability at least $e^{-O(b)}$, using at most $e^{O(b)}M_*$ candidates. Newly inserted walls and subdivision cuts need never be followed.

Condition on the small real sample. Identities on $S\setminus B'$ are restored independently with probability $1/3$. At a candidate upper endpoint scan actual heights downward. If this is an old record, only boundedly many restored successes can occur in its closed fiber, by the free-edge and tie bounds. The number of ghosts meeting it is dominated on that event by the failures before a fixed number of successes, plus a constant, with a uniform exponential moment. Read upward at a lower endpoint. Each candidate supports boundedly many large-sample records at once. Accounting for listing probability gives $\mathbb E\sum e^{c_0g_f}\le e^{O(b)}N$, where $g_f$ counts ghosts on the $d_f$ list.

Finally fix $A,B$ and thin $G$ by half. Keep $Q$ exactly by 617 and 620 and preserve one source point by keeping its source cell or its defining labels. The number of required identities is bounded independently of $b$, and the order of changes on the side is unchanged. The smaller expected record count is $O(bN)$. The lists defining $d_f$ and $u_Q$ are disjoint and determined by the cell, the end, and fixed data. The latter has no ghosts. Apply the binomial lower-tail transfer of 619 to their union, proving the exponential estimate. Count both ends before any choice of end. For the second moments split $p(u_Q+d_f)$ at a sufficiently large constant times $b$. Use the count below and $x^2\le C'e^{cx/2}$ with the exponential estimate above. $\square$
