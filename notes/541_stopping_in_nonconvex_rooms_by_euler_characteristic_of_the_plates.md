# 541　用板并集的欧拉示性数，在非凸室内做停止抽样

2026-12-18 · [English proof](#english) · [分割树](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#tree) · [凸板版](536_triples_on_selected_chambers_of_arbitrary_convex_plates.md#stop) · [边界腔室与换面](539_convex_rooms_charge_the_logarithm_only_to_active_boundary_chambers.md#which)

<a id="main"></a>

## 1　从神经复形改到并集

取有限批紧半代数平面板 $P_i$，每张都是有限个两两分离的带分段光滑边界的闭平面域之并，允许有孔。一张板只有一个支撑平面，按整张板抽样。不同板的支撑一般。每对交集为空或若干两两分离的非退化闭段，交段开部在两板相对内部。三重交都在三板的相对内部，数目为 $v$。设
$$
         A=\sum_i b_0(\partial P_i)+
                    \sum_{i<j} b_0(P_i\cap P_j),                \tag{1}
$$
$\partial$ 取板在自己平面内的相对边界，$b_0$ 数连通分支。按 536 数全部边界腔室和任意另选 $b$ 只腔室闭包上的不同三重交数 $v_*$。则有绝对 $0<\eta<1$ 满足
$$
                      v_*=O\big(v^{1-\eta}(A+b)^\eta\big).       \tag{2}
$$

**证明。** 仍在每只另选腔室内标一点，好腔室的闭包避开全部标记和全部原板相对边界，且有界。只须重新证明任意样本有 $v'-O(A+b)$ 只好腔室，$v'$ 为样本三重交数，并核对抽样导数中用到的几何条件。

令 $B$ 为样本各板的并。空样本直接成立。对非空样本，有
$$
 \begin{aligned}
 \chi(B)&=\sum_{i\ {\rm 入样}}\chi(P_i)
              -\sum_{i<j\ {\rm 入样}}b_0(P_i\cap P_j)+v',\\
 b_2(B)&=\chi(B)-b_0(B)+b_1(B)\ \ge\ v'-A .
 \end{aligned}                                                   \tag{3}
$$
第一式在公共有限三角化上作容斥即可。也可沿交段和边界切开，在各板平面内逐块补成有限拓扑三角剖分，重合段上对齐顶点。第二式用了 $b_0(B)\le\sum b_0(P_i)$、$\chi(P_i)=b_0(P_i)-b_1(P_i)$ 和 $b_1(P_i)\le b_0(\partial P_i)$。由 [Alexander 对偶，Hatcher 推论 3.45](https://pi.math.cornell.edu/~Hatcher/AT/ATch3.pdf#page=71)，$b_2(B)$ 即有界腔室数。并集紧且局部可缩，取域系数，紧集外只有一个无界分支。

沿全部原板的边界圈走，每条相交小段只在端点给边界接触，按两板计至多四次。与 536 第 2 节一样，各开弧上局部相邻腔室不变，接触处重数有界。故边界排除 $O(A)$ 只，标记排除至多 $b$ 只。

好腔室的闭包上，每个点附近各样本板均为满平面截面或缺席。由 [153 的最短路论证](153_convex_extensions_with_crossing_chords.md#convex)，这样的有界腔室为开凸多胞体，侧面由实际板覆盖。尤其任何未选板若进入，整张开平面截面均在该板上，因为该截面连通且不碰相对边界。这是好腔室的性质，并不要求原板在其平面内凸或连通。选样后孩子的闭包缩小，仍然好。于是 [536 式 (3)–(4)](536_triples_on_selected_chambers_of_arbitrary_convex_plates.md#stop) 逐项适用，误差从 $s+I+b$ 换成 $A+b$，给出 (2)。$\square$

<a id="trapped"></a>

## 2　有界多胞体的顶点在室内，整个多胞体未必在室内

取 [540](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#main) 的一只叶室 $C$。对每个活跃标签用闭板
$$
                   P_i=\overline{(\operatorname{relint}T_i)\cap C}.
$$
所有这些板都在 $\overline C$ 中，板的相对内点在 $C$ 内。后者由单侧横截边界保证。真交段在室内裁出开区间后取闭包即可。确实在室边界的接触恰为一条水平的横截，沿交线有一侧同时进入两板。没有仅在曲边上孤立的交点。故第 1 节的条件满足。逐室有
$$
               A_C=O\big((1+k)^2s_C+(1+k)s_C^2\big).            \tag{4}
$$

在活跃板排列中除通常的边界腔室外，再标记所有**有界、闭包避开活跃板边界、但不整个包含在 $C$ 内**的腔室。这样的腔室至多 $O(k)$ 只。事实上每只 $U$ 都有 $\partial U\subset C$，因为整个边界由各板相对内点覆盖。若 $\overline U\not\subset C$，则 $U$ 内有 $\mathbb R^3\setminus C$ 的点。包含这点的整个补集分支都在 $U$ 内，因其连通且避开 $\partial U$。不同 $U$ 用不同分支。由 540 第 3 节得所称数量。只在 $s_C>0$ 的室里做此事。

<a id="sum"></a>

## 3　按叶室合计

每室只取活跃板的屋面。若某分支上有选定横穿，则它紧邻的活跃腔室必为边界腔室或刚才补标的腔室。确实其余腔室的闭包整个在 $C$ 内，按 539 第 2 节，墙角可以在真实自由间隙内趋于生成原边。这条路避开所有活跃板，迫使生成原边遇到该腔室闭包，因而它在室内活跃，产生矛盾。此处只用闭包的包含关系。

记 $v_*$ 为逐室选出的这两类腔室闭包上的三重交总数。置
$$
                          B_k=(1+k)^2\,2^{-k} n^2 .
$$
由 (4)、每室附加标记数和 540 的平方和，$\sum_C(A_C+b_C)=O(B_k)$。叶室开部互不相交，每个三重交最多在一只室中计入 $v_C$。对 (2) 求和并用 Hölder 不等式得
$$
                     \boxed{v_*=O(m^{1-\eta}B_k^\eta).}         \tag{5}
$$
这一步中用到的局部几何量只乘路径长度的多项式。既没有按全树总次数逐室切交段，也没有把同一个室外三重交复制给多份活跃名单。

<a id="english"></a>

## English proof

**Euler characteristic of plates in nonconvex rooms.** Let each compact semialgebraic plate $P_i$ be a finite union of separated closed planar regions with piecewise smooth boundary, possibly with holes, on one supporting plane. Sample whole labels. Assume generic supporting planes, pair intersections consisting of disjoint nondegenerate closed segments with open parts in both relative interiors, and $v$ triples in relative interiors. Put
$$
                  A=\sum_i b_0(\partial P_i)
                     +\sum_{i<j} b_0(P_i\cap P_j),
$$
using relative boundaries and component counts. Count $v_*$ distinct triples incident to unbounded chambers, chambers touching any relative boundary in closure or $b$ additional designated chambers as in [536](536_triples_on_selected_chambers_of_arbitrary_convex_plates.md#english). Then
$$
                     v_*=O\big(v^{1-\eta}(A+b)^\eta\big)          \tag{2}
$$
for an absolute $0<\eta<1$.

Mark a point in each additional chamber. A good sample chamber is bounded with closure avoiding the marks and all original relative boundaries. For a nonempty sample with union $B$ and $v'$ triples,
$$
 \begin{aligned}
 \chi(B)&=\sum_{i\ {\rm sampled}}\chi(P_i)
               -\sum_{i<j\ {\rm sampled}} b_0(P_i\cap P_j)+v',\\
 b_2(B)&=\chi(B)-b_0(B)+b_1(B)\ge v'-A.
 \end{aligned}
$$
Apply inclusion-exclusion on a common finite triangulation, obtainable by cutting the planar pieces along the boundary arcs and intersection segments and matching the subdivisions on shared segments. Use $b_0(B)\le\sum b_0(P_i)$, $\chi(P_i)=b_0(P_i)-b_1(P_i)$ and $b_1(P_i)\le b_0(\partial P_i)$. By [Alexander duality, Hatcher, Corollary 3.45](https://pi.math.cornell.edu/~Hatcher/AT/ATch3.pdf#page=71), over a field $b_2(B)$ counts bounded chambers since $B$ is compact and locally contractible. Only one unbounded component occurs. The empty sample is immediate.

Each pair segment contributes at most four boundary contacts counted on the two plates. Walking around the boundary loops as in 536 costs $O(A)$ chambers in total, and the marks cost at most $b$. Thus there are at least $v'-O(A+b)$ good chambers. Near every point of a good chamber closure the sampled plates are either absent or full plane sections. The [shortest-path argument of 153](153_convex_extensions_with_crossing_chords.md#convex) gives a convex polytope with facets covered by the plates. An unsampled plate entering the open chamber gives a full plane section by connectedness and avoidance of all relative boundaries. Good children inherit these conditions. The stopping argument of 536 now applies with $A+b$ in the error, giving (2). Convexity of the original plates has not been assumed.

**Trapped chambers.** For a leaf $C$ of [540](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#english) take $P_i=\overline{(\operatorname{relint}T_i)\cap C}$ for each active label. Plate relative interiors are inside $C$ by the one-sided regular cuts. Pair endpoints on the room boundary occur at a single transverse level. The intersection line enters both plates there on the same side, so no extra isolated intersection occurs. Consequently
$$
             A_C=O\big((1+k)^2s_C+(1+k)s_C^2\big).
$$
In addition to the usual boundary chambers mark the bounded chambers with closure missing the plate boundaries but not contained with closure in $C$. Each such $U$ has $\partial U\subset C$. A point of $U$ outside $C$ therefore belongs to a whole component of $\mathbb R^3\setminus C$ contained in $U$, by connectedness. Distinct chambers use distinct components. There are only $O(k)$ marks in each nonempty room.

Every active roof component with a retained crossing is adjacent to a boundary or marked chamber. Otherwise the containing closure lies in $C$, and the real wall gap reaches its generating edge as in [539](539_convex_rooms_charge_the_logarithm_only_to_active_boundary_chambers.md#english). That edge would belong to an active label and meet the closure, a contradiction.

Write $B_k=(1+k)^2 2^{-k}n^2$. The bound on $A_C$, the extra marks and the squared loads of 540 give $\sum_C(A_C+b_C)=O(B_k)$. The room interiors are disjoint, so $\sum_C v_C\le m$. Summing (2) by Hölder gives
$$
                     v_*=O(m^{1-\eta}B_k^\eta)                    \tag{5}
$$
for the total selected triples. Only path length enters the local complexity, and no outside triple is replicated among active lists. $\square$
