# 909　逐盘只收最便宜的墙，且每只盘有自己的面

2026-12-19 · [English proof](#english) · [环秩积分](828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#main) · [有向路唯一](892_five_cuts_per_path_in_a_planar_dag_with_unique_directed_paths.md#main) · [实价](896_a_cutting_bound_from_serial_routes_in_the_column_graph.md#main) · [相交](901_intersecting_directed_lenses_and_minimal_witnesses_in_a_monotone_drawing.md#main) · [逐边装填](905_fractional_lens_packing_at_the_actual_column_prices.md#main) · [层流限制](908_two_ends_of_an_intersection_and_a_gap_for_laminar_lens_packings.md#gap)

<a id="main"></a>

## 1　不用在各盘之间分摊墙价

给有限有向无环图一份 900 的单调平面画法。边价 $l_e\ge0$，由总权 $W$ 的有向路表逐边精确还原。记 $B_*$ 为删至无向森林的最小费用。对 901 的透镜 $A$ 取
$$
                h(A)=\min_{e\in\partial_E A} l_e .
$$
给定层流透镜族，称一只有界面为 $A$ 的**私有面**，若它在 $A$ 内且不在族中任何严格小于 $A$ 的盘内。面总按原图取，允许面不单连通。私有面的选择必互异。

作如下操作。在余图尚有透镜时，任选其中一只按包含极小的透镜 $A_i$，只删去其边界上最便宜的一条边 $e_i$。令 $H_0=\sum_i h(A_i)$。另令 $H$ 是对所有层流且每只盘都有私有面的族取 $\sum_A h(A)$ 的最大值。**每盘只列一次。同一条边可被多只盘用作最便宜的墙，没有逐边总容量限制。**

**定理 1。** 每次这样的执行都有
$$
                 \boxed{H_0\le H\le B_*\le 6H_0+5W .}          \tag{1}
$$
可取 $W$ 为 907 的净流出总量。对给定的有理画法与边价，904 第 3 节给出多项式时间的实现。

<a id="proof"></a>

## 2　三角形矩阵与私有面

**证明。** 每只后来的透镜在先前的图中也存在，故由 901 与先前所选透镜开部不交或包含它。不同轮的盘不同。在以原图边为坐标的 $\mathbb F_2$ 向量空间中，取盘的边界示性向量。所选盘在 $e_1,e_2,\ldots$ 上的子矩阵为对角全一的三角形矩阵，因为 $A_i$ 使用 $e_i$，后来的盘都不用。故这些向量线性无关。

对任何层流族，以下两件事等价。

* 所有边界向量线性无关。
* 每只盘有私有面。

的确，每只盘的边界向量是其内全部面的边界向量之和，按模二计边的两侧。桥在同一面的边界上按两次计。所有有界面的向量无关，因为非空面集与无界面之间必有一道分界。可从所选一面内点出发沿普通射线走到无穷远，首次离开所选面集时的边恰算一次。因此可以改看各盘包含哪些面。若一只盘没有私有面，其面集等于它在族中各直属子盘的面集的不交并，给出线性关系。反向，在任一非空子族中取极大盘，其私有面不在子族任何其他盘内，关系不可能成立。由此得 $H_0\le H$。

给任一允许族和实数 $t\ge0$。所有 $h(A)>t$ 的盘在 $G_t=\{e:l_e>t\}$ 内有完整边界，向量仍无关。它们都是无向圈，数目至多为 $\beta(G_t)$。也可直接在 $G_t$ 的一份生成森林外取坐标，任何非零的偶度边集不可能只在森林里。由 828 积分即得 $H\le B_*$。

最后，所选切口的费用恰为 $H_0$，余图中同起讫的有向路唯一。将原路在切口处拆开，所得总权至多 $W+H_0$。用 892，每段至多再切五次。故
$$
                        B_*\le H_0+5(W+H_0).
$$
这给出 (1)。使用 907 的最小总权分解不改变任何边价。$\square$

若只给了普通平面可嵌入的有向无环图，仍可按任意顺序选两条内部不交的同起讫有向路，删去其中最便宜的边。三角形矩阵、积分与最后一步仍成立，故 $H_0\le B_*\le 6H_0+5W$。这一版本不保证层流性。层流性使下一步能逐盘指定一处真正不同的局部位置。

<a id="integer"></a>

## 3　只计超过固定整数的整份数

用 896 的各项约定。四种列图的独立环数 $\beta$ 都有 $\mathbb E\beta=O(N)$。原图按 835 第 3 节改从行图计，由 851 第 3 节蓝接触数为原周长的常数倍以内。整组开缝或从两端截短时见 857、872。单侧开缝时每道原蓝接触只从两端各去至多一组，后者之间的余段仍连通或为空。保留单行段时行图边数仍不增，再按 835 去掉单行段。删红边也不增加环秩。

令 $k\ge1$ 为任意固定整数，将 $H_0$ 换为同一串盘的
$$
                     J_k=\sum_i \lfloor h(A_i)/k\rfloor .
$$
因为盘数至多为 $\beta$，逐份样本有
$$
             kJ_k\le B_*\le 6k(J_k+\beta)+5W .                  \tag{2}
$$
当 $M=O(N)$ 且有合用的单调画法时，$\mathbb E B_*=O(N)$ 等价于 $\mathbb E J_k=O(N)$。这只需核对一趟删边得到的盘，允许忽略所有最便宜墙价低于 $k$ 的盘。若先删价为 $b$ 的一批红接触才有该画法，在余图用 (2)，原图右端加 $6b$ 即可，因为断路只使总权增加至多 $b$。

这里逐盘的份数不必构成 904 的可行装填。904 控制各边的总用量，本篇控制盘在各门槛的独立性。两者使用不同的证明。一般输入的 $M$ 及 $J_k$ 估计仍待给出。

<a id="english"></a>

## English proof

Take a strictly rightward plane drawing, with edge prices realized exactly by directed paths of total weight $W$. Let $B_*$ be the minimum price of deletion to an undirected forest. Give a lens $A$ the price $h(A)$ of its cheapest boundary edge. While lenses exist, pick any inclusion-minimal one $A_i$ in the remaining graph and remove a cheapest boundary edge $e_i$. Put $H_0=\sum_i h(A_i)$. In a laminar family a private face of a lens is a bounded face of the original drawing inside the lens and inside no proper sublens in the family. Let $H$ maximize the sum of prices over laminar families of distinct lenses having private faces. Shared edges have no joint load constraint. Then
$$
                       H_0\le H\le B_*\le6H_0+5W .
$$

By 901 the chosen lenses are laminar. Their boundary vectors over the binary field are independent since the columns $e_i$ give a triangular submatrix with unit diagonal. In a laminar family boundary independence is equivalent to every lens having a private face. Indeed each boundary is the mod-two sum of the boundaries of the faces inside it, counting both sides of a bridge. Bounded face boundaries are independent since a generic ray to infinity from any nonempty selection of bounded faces crosses an edge separating the selection from its complement. Thus use face sets as coordinates. A lens without a private face is the disjoint union in those coordinates of its immediate children. Conversely a maximal member of any nonempty subfamily has a private coordinate used by it alone in that subfamily. This proves the first inequality.

Above threshold $t$ all boundaries of price greater than $t$ remain independent cycles in $G_t$. There are at most $\beta(G_t)$ of them, by projection outside a spanning forest. Integrate using 828. For the last inequality the initial deletions cost $H_0$, leave unique directed paths and split the input paths into pieces of total weight at most $W+H_0$. Apply 892 to cut each piece at most five times. One may use the minimum total path weight from 907. On an abstract planar DAG one may choose any internally disjoint directed pair and delete a cheapest edge of it. Triangularity, integration and the final bound still apply, though laminarity is no longer guaranteed.

For the four constructions in 896, $\mathbb E\beta=O(N)$. Use the row graph count of 835 and the blue contact bound of 851. Whole openings and trimming are treated in 857 and 872. In the one-sided construction at most one group is removed at each end, leaving at most one interval per contact. Deleting the single-row vertices cannot raise cycle rank.

For fixed integer $k\ge1$ put $J_k=\sum_i\lfloor h(A_i)/k\rfloor$. The number of chosen lenses is at most $\beta$, so
$$
                 kJ_k\le B_*\le6k(J_k+\beta)+5W .
$$
With $M=O(N)$ and the required drawing, expected red cost $O(N)$ is equivalent to $\mathbb E J_k=O(N)$ for this one run. If preliminary red deletions of cost $b$ yield the drawing, use the residual graph and add $6b$ to the right side for the original graph. The integer counts need not be a feasible packing in 904. Bounds for the actual general inputs are still required.
