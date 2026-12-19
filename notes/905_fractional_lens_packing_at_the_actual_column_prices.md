# 905　按原墙实价装填层流透镜，等价检验三维切割中的红切口预算

2026-12-19 · [English proof](#english) · [三维费用](896_a_cutting_bound_from_serial_routes_in_the_column_graph.md#main) · [平面单调画法](900_a_strictly_monotone_plane_drawing_for_ordered_strip_forests.md#main) · [六倍界](904_a_six_factor_packing_bound_for_deleting_arcs_to_unique_directed_paths.md#main) · [阈值图](828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#main)

<a id="main"></a>

## 1　只检验不相互穿插的区域

使用 896 的四种列图及其 $N,M,l,W$。先设每只图都给出了合用定向的单调平面画法。特别地，895 的带间森林用 900 即有这样的画法。在各分支上按 904 取
$$
   P_{\rm lam}(l)=
   \max \left\{\sum_A y_A:y_A\ge0,\quad
       \sum_{A:\,c\in\partial_E A}y_A\le l(c)\ \text{对每道接触 }c,\quad
                  \{A:y_A>0\}\ \text{层流}\right\}.
$$
取各分支的和。也可直接使用 904 第 2 节的那**一份**装填，记总量为 $P_{\rm alg}$，含零价时也适用。

**定理 1。** 给定原表，删至无向森林的最小实价 $B_*$ 满足
$$
       \boxed{P_{\rm alg}\le P_{\rm lam}(l)\le B_*
                          \le 36P_{\rm alg}+5W .}                \tag{1}
$$
因此对于满足 $M=O(N)$ 的这些选择，
$$
 \mathbb E B_*=O(N)\quad\Longleftrightarrow\quad
 \mathbb E P_{\rm lam}(l)=O(N)\quad\Longleftrightarrow\quad
 \mathbb E P_{\rm alg}=O(N).
$$
任一条件成立都得到手册第 7 问的三维目标阶切割。等价关系只指这份红切口预算。

**证明。** 删至无向森林一定击中所有透镜，故前两项由逐边求和。由 896 第 2 节，$B'_0$ 正是所给定向下删至有向路唯一的最小费用。依 904 有 $B'_0\le6P_{\rm alg}$。代入 896 式 (2) 得 (1)。用 $\mathbb EW=O(M)$ 即得所述期望关系。$\square$

若先删任意一批红边 $C$ 才有这种单调平面定向，记 $b=\sum_{c\in C}l(c)$。在余图按相同实价作装填。照 896 断开路径后，总权至多为 $W+b$。故原图有
$$
             B_*\le 6b+36P_{\rm alg}(G-C)+5W .                  \tag{2}
$$
无需在三维中重新生成任何真实列。预删红边是最后一并打开的候选，断开后的片段只作费用证明。

<a id="mass"></a>

## 2　竖截面上的总量

对层流装填固定一根不经过画法顶点的竖线 $x$。取内部遇这根线的透镜。每只的两条有向路各横过一次。于是
$$
             2\sum_{A:\ l_A(x)<u_A(x)}y_A
               \le \sum_{c:\,x\text{ 横过 }c} l(c)
               \le W .                                        \tag{3}
$$
求和只在 $x$ 落在透镜定义域时进行。第二个不等式用 896 的逐墙等式及有向路的单调性。若使用 (2) 就将 $W$ 换成 $W+b$。这里横坐标来自 900 的图画。

**推论 2。** 若每一分支的正权透镜横向开区间都能被至多 $s$ 个点刺穿，式 (1) 可用 $B_*\le(18s+5)W$。各分支可选不同的点。若各分支的任意两两不交横向开区间族至多有 $s$ 个，也有此结论。

**证明。** 各刺点可略移到普通位置同时保住所有命中。对 (3) 按刺点求和，分支用自己那部分路径权。最后一句取剩余区间中右端最小者，在它的右端略左取一点，击中所有左端严格小于该右端的剩余区间。每次留下的区间都与本次所选者不交。$\square$

(3) 本身不能将不同横坐标上的费用相加。即使有很多层层嵌套的绕行，它们只用一点即可计费。真正需要注意的是横向分离、可能先后使用同一批路径的区域。另一方面，没有被蓝开缝定理允许的配对不能仅为取得好画法而取消。

<a id="english"></a>

## English proof

Use the four column constructions of 896, with $N,M,l,W$ as there. Suppose each graph has a strictly rightward plane drawing of an admissible orientation, as supplied by 900 for the strip forests of 895. Use the actual contact capacities $l(c)$ in 904. Sum over components. Write $P_{\rm lam}(l)$ for the largest laminar packing and $P_{\rm alg}$ for the packing actually grown in 904. For the minimum cost $B_*$ of deletions leaving an undirected forest,
$$
              P_{\rm alg}\le P_{\rm lam}(l)\le B_*
                           \le36P_{\rm alg}+5W .
$$
Indeed every such deletion hits all lens boundaries. The cost $B'_0$ in 896 is exactly the minimum deletion cost for directed uniqueness with this orientation, since restrictions agree up to reversal in each component. Use $B'_0\le6P_{\rm alg}$ in 896. As $\mathbb EW=O(M)$, when $M=O(N)$ the three expectations of $B_*,P_{\rm lam},P_{\rm alg}$ are $O(N)$ simultaneously. Any one suffices for the requested three-dimensional cutting. The equivalence concerns the budget for the red cuts in this method.

If the drawing is obtained only after preliminarily removing a set $C$ costing $b$, split the paths as in 896. Their total weight on the remaining graph is at most $W+b$. Hence
$$
                 B_*\le6b+36P_{\rm alg}(G-C)+5W .
$$
All selected cuts can still be made together.

At a vertical line through no vertex of the drawing, both paths of a lens whose interior meets the line cross it once. The total weight of all such lenses, multiplied by two, is bounded by the sum of the crossing edge capacities, at most $W$ by the exact path decomposition. After preliminary deletions use $W+b$ instead. In particular if, in each component, the open horizontal projections of the positive lenses in the algorithm can be hit by at most $s$ points, then $B_*\le(18s+5)W$. Perturb each point to a regular one and sum within components. A bound $s$ on the number of pairwise disjoint open intervals suffices. Repeatedly choose the least remaining right endpoint and stab just to its left, hitting all remaining intervals starting strictly before this endpoint. The chosen intervals are pairwise disjoint.

The drawing's horizontal coordinate is auxiliary. Nested lenses can be charged together, but the same paths may serve many horizontally separated lenses. The drawing alone does not justify opening any otherwise unavailable blue matching.
