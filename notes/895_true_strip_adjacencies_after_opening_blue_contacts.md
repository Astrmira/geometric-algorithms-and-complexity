# 895　把真实行按两岸分带，每个交段上的带间邻接自然是森林

2026-12-19 · [English proof](#english) · [真面上的行](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [几何分组](885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#flat) · [删组费用](887_breaking_the_remaining_cycles_with_a_truncated_cost_near_linear_in_group_size.md#main) · [实际接触](888_mapping_direct_contacts_of_the_actual_columns_to_true_banks.md#main) · [排带](894_an_ordered_forest_of_strips_gives_a_planar_acyclic_column_graph.md#main)

<a id="main"></a>

## 1　红分隔也可一条都没有

取 888 的原极大行。称一行可用，若它是同一真面上的凸四边形，两条蓝边的相对内部各在一条真实三重交间隔内，使用 885 指定的一侧，且两间隔在不同直线上。要求四边形开部在该真面的相对内部，且不含其他真面的实交段点和 $L$ 原边的实际命中点。所有用到直接红接触的行都可用，见 888 引理 1。用不到直接分隔的行也可按本条件检验。

在每只可用行的每个小格中补一条从一岸到另一岸的直连线，取蓝边相对内部的点为端。补线开部取在格内。连同全部原直接连线，按 885 分组，称所得组为条带。以 $z_g$ 数带内的**原直接**连线。补线不计入 $z_g$。

**引理 1。** 一行只给一条带，原直接连线之间的分组不变。可用行的各小格在所属带内有同一张两岸共用的表，每行连排。对同一真实交段间隔的一岸，不同带所占的格子开区间按带连续分开。

**证明。** 各行的面内开部在同一真面上两两不交。补线相交的可能性由各格开部不交排除。补线的端点可取互异并避开原接点。同一行的这些线与直接连线两两之间都围出无障碍的四边形。不同旧组之间原有的障碍不会消失，故第一句由 885 成立。

同带各线在两岸有相应的次序。每一行在一岸有连续的开区间，别行在同一岸同侧的开区间不能与它重叠，否则两行在真面上有公共内点。故各行连排。把同一岸的各格按开区间列出，其补线端点顺序即为此序。由 885 第 2 节同组接点之间不会有异组接点，得最后一句。这里的连续分开允许中间有完全没有使用的空隙。$\square$

<a id="adj"></a>

## 2　带图与真实交段图不同

只在两岸行均可用的原蓝接触上作以下定义。在每个真实交段间隔 $I$ 上，以两侧所用的带为两部。一对带间只要有这样的接触，就取一条边 $\lambda$，同一对在同一 $I$ 的多次实际接触全记在这条边上。图点为带，把各间隔的边合在一起记为 $H$。在这个图中，每一带的两岸仍分开记。

**引理 2。** 固定 $I$ 的边形成森林。对任一子森林 $T\subseteq H$，若一批保留的蓝配对都来自 $T$ 的边，则保留后的列图满足 894 的结论。只保留某些接触的一部分也可以。

**证明。** 在 $I$ 上，两岸的格子各按真实位置排。每份配对使用相同的开线段并认同同一端点。因此左右两边的带编号都随位置不减。若出现简单圈，在圈中第一部最小编号的点有两个邻居。取其中编号较小的邻居，它在圈内的另一个邻点编号更大。这就有两条边在两部的次序严格相反，矛盾。

对每一带边，所有配对按上述位置次序一致，包括端点对应。不同邻带所占的序号段不会交错，由引理 1。每条蓝配对接在同一交段两张不同的真面上，不会是同一带自接。故可直接用 894。没有保留配对的行也可各作独立的带。$\square$

特别地，只保留 888 的 $\mathcal P$ 接触或其子段就足够。它们的带边在 887 路径的相邻边图内。引理 2 还允许保留分支和某些只有横侧分隔的接触。

<a id="cost"></a>

## 3　按带间横穿数求最大生成森林

给 $\lambda$ 权 $D_\lambda=\sum_{a\mapsto\lambda}d_a$，其中 $d_a$ 只数原直接横穿，按 888。依 $D_\lambda$ 从大到小保留不成圈的边，平局任选。以 $J$ 记未保留的带边。$N=r^2+m(r/n)^3$。

**定理 3。** 对以上同一选择和每个 $t\ge1$，有
$$
              \mathbb E\sum_{\lambda\in J}\min(D_\lambda,t)
                                   =O(N\mathcal A(t)).           \tag{1}
$$
若 $\epsilon>0$ 固定，$D(x)=\mathcal A(x)(1+\log\mathcal A(x))^{1+\epsilon}$，还有
$$
             \boxed{\displaystyle
              \mathbb E\sum_{\lambda\in J:\ D_\lambda>0}
                       D_\lambda/D(D_\lambda)=O_\epsilon(N) .}    \tag{2}
$$

**证明。** 先取 887 的删组集 $F$，只在原直接连线上计算。比较用的森林保留所有两头都在未删正权带上的带边。这些带边接 887 各条路径的相邻组，故不成圈。若其余带边权为正，则有一头在 $F$。对任一边的任一端带 $g$，有 $D_\lambda\le z_g$，因为在指定岸每根直接连线只有一个端点，至多给一次内部横穿。

固定 $I$，只看上述其余正权带边所成的森林。两部各至多有一只未删带。可把每条边分给它在 $F$ 中的一端，使每只删带在这一岸至多收两条。确实，一棵树有至多一只未删点时就以它为根，没有则任选根，把边分给子点。若有两只未删点，在两者间的路上暂去掉一条边，分别用两只未删点为根，再将所去边分给其任一已删端。该端存在，因为两头未删的边已不在所看森林中。

两岸合起来，比较森林所丢的截断总权至多 $4\sum_{g\in F}\min(z_g,t)$。按原权贪心也对每个截断权最优，因为截断不颠倒次序，在每一正门槛以上都保留了最大森林。应用 887 式 (1)，再对 $L,R$ 取期望即得 (1)。最后对 $2^j\le\mathcal A(D_\lambda)<2^{j+1}$ 取本档可能的最大截断值，在 (1) 中支付本档未截断权。除以 $c_\epsilon 2^j(1+j)^{1+\epsilon}$ 后求和得 (2)，同 889。$\square$

(2) 逐条带边使用自己的总横穿数。低于这个层级，还不能将每段实际接触分别拿来截断。留带森林也只是一份选择，实行时仍须支付打开蓝配对的费用。

<a id="english"></a>

## English proof

Use the original maximal rows of 888. Admit a row when it is a convex quadrilateral on a true plate, its two open blue sides lie on the prescribed banks of two actual triple-free intervals on distinct lines, and its interior lies inside that plate and avoids actual traces of other true plates and actual hits of original $L$ edges. All rows with direct red contacts qualify by 888. Other rows may also qualify.

Add one straight connector inside each cell of each admitted row, ending in the relative interiors of the two blue units. Group these together with the old direct connectors by 885. Call a group a strip, and count only old connectors in its size $z_g$. The added connectors can avoid all old endpoints and are disjoint inside a plate by the disjointness of the open cells. Connectors within a row bound empty quadrilaterals. Old obstructions between distinct groups persist. Thus a row uses one strip and the old grouping is unchanged. Along a fixed bank open intervals of rows on that side are disjoint since overlap would give common interior points. Ordering the new endpoints orders all cells with each row consecutive. The two banks of a strip have corresponding orders. On any bank, endpoints of another strip cannot intervene between two from the same strip by 885.

Form $H$ on strips. At each actual interval $I$ use one edge $\lambda$ for each pair of opposite strips having a blue contact there, collecting all contacts of that pair at $I$. The edges at $I$ form a bipartite forest. Indeed, on ordering the two banks by physical position, both strip indices are nondecreasing along the contacts. In a simple cycle the least first-part vertex has two neighbours. The smaller of these has another neighbour of larger first-part index, contradicting order. Moreover each matching respects the order up to reversal, including endpoints, and distinct neighbouring strips use disjoint index spans at a given bank. Hence keeping any blue units supported by a subforest of $H$ gives a planar acyclic side orientation of the column graph by 894. A row with no retained matching can be given its own isolated strip. This applies in particular to the $\mathcal P$ contacts of 888, but also admits branching and contacts without direct crossings.

Give $\lambda$ weight $D_\lambda=\sum_{a\mapsto\lambda}d_a$ counting only internal direct crossings of original contacts. Greedily keep a maximum spanning forest in decreasing order of these weights, and denote the omitted edges by $J$. Write $N=r^2+m(r/n)^3$. For this one choice and all $t\ge1$,
$$
    \mathbb E\sum_{\lambda\in J}\min(D_\lambda,t)=O(N\mathcal A(t)).
$$
For $D(x)=\mathcal A(x)(1+\log\mathcal A(x))^{1+\epsilon}$ and fixed $\epsilon>0$,
$$
    \mathbb E\sum_{\lambda\in J:\ D_\lambda>0}D_\lambda/D(D_\lambda)
        =O_\epsilon(N).
$$

For comparison use the discarded set $F$ of 887 on the original connectors. Keep all edges whose ends are both retained positive strips. They link consecutive edges of the paths in 887 and give a forest. Each other positive edge has an end in $F$. At either end $g$ we have $D_\lambda\le z_g$, since a direct connector has only one endpoint on this bank and it can supply at most one crossing.

At a fixed $I$ these other positive edges form a forest with at most one retained vertex per part. Assign each edge to a discarded endpoint with at most two assignments per vertex. In a tree with at most one retained vertex, root there or anywhere if none and assign each edge to its child. With two retained vertices, remove one edge of their joining path, root the two pieces at the retained vertices, then assign the removed edge to a discarded endpoint. Such an endpoint exists since edges between retained vertices are absent. Summing over both banks gives lost truncated weight at most $4\sum_{g\in F}\min(z_g,t)$. Greedy maximizes kept weight also after each truncation, since it keeps a maximum forest at every positive threshold. Apply 887 and take expectations. Finally group positive weights by $2^j\le\mathcal A(D_\lambda)<2^{j+1}$, truncate at the largest possible value in that class, divide by $c_\epsilon 2^j(1+j)^{1+\epsilon}$ and sum as in 889. This prices whole strip adjacencies. It neither pays separately for their fragments nor implements the required openings. $\square$
