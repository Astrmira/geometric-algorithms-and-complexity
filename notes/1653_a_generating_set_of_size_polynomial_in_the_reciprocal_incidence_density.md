# 1653　临界关联图有大小仅为密度倒数多项式的共同生成集

2026-12-26 UTC · 手册第 2 问 · [同时切分](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [割线关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english) · [逐层返回](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md#english) · [English proof](#english)

<a id="main"></a>
## 1　结论

两侧各至多 $m^3$ 个顶点的简单二分图有两向割线区间表示，定义见第 1652 篇。旗数至少 $\Delta m^4$，$0<\Delta\le1$。给定整数 $g\ge1$。从已知顶点出发，每轮同时加入在上一轮末已有超过 $g$ 个已知邻居的全部顶点。下文的常数均绝对，$\ell=1+\log\log(4m)$。

**定理 1。** 存在绝对常数 $C>1$。写 $M=(Cg/\Delta)^C$。若 $m\ge M$，则有一张诱导子图 $G$，两侧各至少 $(\Delta/C)^C m^3$ 个顶点，至少 $(\Delta/C)^C m^4$ 条旗。至多 $M^4$ 个种子在 $C\ell$ 轮内生成整个 $G$。

更精确地，对任意 $M\le T\le m$，在同一张 $G$ 中可取一列按边集嵌套的非空子图，尺度为
$$
                   T,\ T^{5/4},\ T^{(5/4)^2},\ \ldots,\ m .            \tag{1}
$$
保留不超过 $m$ 的幂项，最后附加尺度 $m$ 的根。在尺度 $t$，两侧各至多 $t^{3.01}$ 个顶点，最小度至少 $t^{0.99}$。底层另有 $O(T^3)$ 的两侧规模上界及 $(\Delta/C)^C T$ 的最小度下界。从最小子图任一侧任意至少 $T^{2.7}$ 个已知顶点出发，同样轮数足够。可将各级规模与度数的 $0.01$ 换成任意较小固定正数，常数相应调整。图、种子和各次更新只依赖带标号的图及参数。

在点线的单射射影画法中取 $g=1$，每次只需一次连线或求交。若每个顶点的邻居参数在任一给定半径的盘中至多有 $g$ 个，则每次可取两个相隔超过该半径的输入。更新所需的邻居集合与实际画法无关，最后选用的两个输入可以随画法变化。

## 2　只在最上面选一次扩张图

用 [割线关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english)，任意两侧大小为 $u,v$ 的子表至多有
$$
                       C_1((uv)^{2/3}+u+v)                            \tag{2}
$$
条旗。先去掉度超过 $Hm$ 的顶点，$H=(C_2/\Delta)^3$，$C_2$ 足够大。每侧这样的顶点数至多 $C_3m^3/H$，损失至多 $O(m^4/H^{2/3}+m^3)$，两侧合计可压至 $\Delta m^4/2$。

用 $m^3$ 归一化两侧大小，$m^4$ 归一化边数。在余图中，大小 $x\le y$ 的非空两侧的归一化边数 $e$ 至多
$$
           C_4 H\big((xy)^{2/3}+\min\{x,y/m\}\big)
                         \le C_5 H(xy)^{3/5}.
$$
第二项用 $x^{2/5}(y/m)^{3/5}$ 和 $x\ge m^{-3}$。交换两侧同理。令 $p=11/20$，选使 $e/(xy)^p$ 最大的非空矩形，取其诱导子图为 $G$。最大值至少 $\Delta/2$，故 $xy,e\ge\delta$，其中 $\delta=(\Delta/C_6)^{C_6}$，$C_6$ 足够大。相对于 $G$ 的两侧，比例 $a,b$ 的矩形占旗数的比例至多 $(ab)^p$。删去单个顶点可知其度至少为本侧平均度的 $p$ 倍。

## 3　每级只用两轮

对 $G$ 用第 1652 篇推论 2，密度取 $\delta$。任选一条保留旗，取包含该旗的各级块。若尺度 $t$ 的块两侧大小 $u,v$，则 $t^{0.99}\max(u,v)\le C_1((uv)^{2/3}+u+v)$，故 $\min(u,v)\ge c t^{2.97}$。例如 $u\le v$ 时，吸收线性项给出 $u\ge c t^{1.485}\sqrt v$，再用 $v\ge u$。因此底部有足够多种子。

在尺度 $t$ 的父块内，从子块带回的已知顶点在一侧至少有 $t^{(4/5)2.7}=t^{2.16}$ 个。设该侧已知数为 $u$，对侧超过 $g$ 个已知邻居的顶点数为 $v$。这两组顶点之间的旗数至少
$$
                      u t^{0.99}-g t^{3.01}\ge u t^{0.99}/2 .
$$
这里 $g\le t^{0.01}$。式 (2) 的线性项仍可吸收，得 $v\ge c\sqrt u\,t^{1.485}$。两次使用依次给出常数乘 $t^{2.565}$、$t^{2.7675}$，足够在下一次过渡时使用 $t^{2.7}$。共 $O(\ell)$ 轮可在根的一侧知道至少 $m^{2.7}$ 个顶点。

## 4　从根返回整个诱导图

在 $G$ 中已知一侧比例 $x\ge m^{-0.3}$ 时，其旗比例至少 $px$，至多有 $g m^3$ 条旗终止于已知邻居不够多的顶点，比例小于 $px/2$。故对侧更新后比例 $y$ 满足 $y\ge c x^{(1-p)/p}$。由 $(1-p)/p=9/11$，两侧均在 $O(\ell)$ 轮内达到固定正比例。

两侧已知比例为 $x,y$ 时，两端同为已知或同为未知的旗比例合计至多 $(xy)^p+((1-x)(1-y))^p$。已知比例均有正下界、最大未知比例未降至某个小常数前，此式由紧致性严格小于一且有固定余量，因为 $\sqrt{xy}+\sqrt{(1-x)(1-y)}\le1$。去掉至多 $2gm^3$ 条不能促成更新的跨边，余边至少使一侧比例增加固定量，仍用矩形界。这只花常数轮。

若最大未知比例为 $z$，某侧下轮仍未知的比例为 $w$，则 $(p/2)w\le(wz)^p$，因为该侧最小度至少 $2g$。所以最大未知比例收缩至至多 $C_7 z^{11/9}$。从足够小的常数降至 $m^{-3}$ 以下只需 $O(\ell)$ 轮，至此全部生成。最后取 $T=M$，把底部一侧全部顶点作为种子。所有存在性选择都能在满足所述组合性质的有限清单中按固定顺序作出。$\square$

<a id="english"></a>
# A generating set of size polynomial in the reciprocal incidence density

**Abstract.** On a common induced subgraph of a balanced table with two real secant representations, the number of seeds is polynomial in the reciprocal density. The number of rounds is doubly logarithmic in the ambient degree scale. Each transition between consecutive scales takes only two rounds, using the incidence bound and minimum degree.

## 1. Statement

Consider a simple bipartite graph with a [secant interval representation in each orientation](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english), at most $m^3$ labels per side and at least $\Delta m^4$ edges, $0<\Delta\le1$. For an integer $g\ge1$ add in each round every vertex with more than $g$ already known neighbors, using the previous round for all decisions. Write $\ell=1+\log\log(4m)$.

**Theorem 1.** For an absolute $C>1$ put $M=(Cg/\Delta)^C$. If $m\ge M$, there is an induced graph $G$ with both side sizes at least $(\Delta/C)^C m^3$ and at least $(\Delta/C)^C m^4$ edges, generated in $C\ell$ rounds from at most $M^4$ seeds.

More precisely for each $M\le T\le m$, inside the same $G$ there is a chain of nonempty subgraphs nested by edge inclusion at scales
$$
                   T,\ T^{5/4},\ T^{(5/4)^2},\ \ldots,\ m .            \tag{1}
$$
Use the powers through $m$ and append a root at $m$. At scale $t$, side sizes are at most $t^{3.01}$ and minimum degree at least $t^{0.99}$. The bottom additionally has side sizes $O(T^3)$ and minimum degree at least $(\Delta/C)^C T$. Any set of at least $T^{2.7}$ known vertices on either side of the bottom subgraph generates $G$ within the same round bound. The tolerance $0.01$ in these exponents can be replaced by any smaller fixed positive number with corresponding changes in constants. All choices can use just the graph and parameters.

For sidewise injective projective drawings, $g=1$ makes each update a join or meet. With at most $g$ incident parameters per disk of a given radius one can use inputs separated by more than this radius. The neighbor sets can be fixed before seeing the drawing. The two inputs used within such a set may depend on it.

## 2. Selecting the expanding graph only at the top

Every submatrix with side sizes $u,v$ has edge count at most
$$
                       C_1((uv)^{2/3}+u+v)                            \tag{2}
$$
by the [secant incidence bound](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english). Trim degrees above $Hm$ with $H=(C_2/\Delta)^3$ for a sufficiently large absolute $C_2$. There are at most $C_3m^3/H$ offending vertices per side, so (2) bounds the combined loss by $O(m^4/H^{2/3}+m^3)\le\Delta m^4/2$.

Normalize side sizes by $m^3$ and edge counts by $m^4$. For nonempty side sets of sizes $x\le y$ in these units, the remaining normalized count satisfies
$$
         e\le C_4 H\big((xy)^{2/3}+\min\{x,y/m\}\big)
                         \le C_5 H(xy)^{3/5}.
$$
Use $\min\{x,y/m\}\le x^{2/5}(y/m)^{3/5}$ and $x\ge m^{-3}$. The other order is symmetric. Take $p=11/20$ and let $G$ be the subgraph induced by a rectangle maximizing $e/(xy)^p$. Its value is at least $\Delta/2$, hence $xy,e\ge\delta$ for $\delta=(\Delta/C_6)^{C_6}$ with $C_6$ sufficiently large. Every rectangle with side fractions $a,b$ relative to $G$ carries edge fraction at most $(ab)^p$. Deleting one vertex shows that its degree is at least $p$ times the average on its side.

## 3. Two rounds per transition

Use [Corollary 2](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english) on $G$ with density $\delta$. Follow the groups containing any one retained edge. At scale $t$ the side sizes $u,v$ satisfy $t^{0.99}\max(u,v)\le C_1((uv)^{2/3}+u+v)$. If $u\le v$, absorb the linear terms to get $u\ge c t^{1.485}\sqrt v$, hence $u\ge c' t^{2.97}$. The opposite order gives the same lower bound on the smaller side. In particular the bottom graph has enough seeds.

In a parent at scale $t$ the child contributes at least $t^{(4/5)2.7}=t^{2.16}$ known vertices on one side. Let $u$ be the known count there, and $v$ the number of vertices on the other side with more than $g$ known neighbors. Between these sets there are at least
$$
                     u t^{0.99}-g t^{3.01}\ge u t^{0.99}/2
$$
edges since $g\le t^{0.01}$. The linear terms in (2) are negligible, so $v\ge c\sqrt u\,t^{1.485}$. Two successive applications give constant multiples of $t^{2.565}$ and $t^{2.7675}$. Thus the invariant $t^{2.7}$ is restored within two rounds. After $O(\ell)$ rounds at least $m^{2.7}$ vertices on a side of the root are known.

## 4. Finishing in the induced graph

If a known side fraction in $G$ is $x\ge m^{-0.3}$, its edge fraction is at least $px$. At most $g m^3$ of these edges reach a vertex with too few known neighbors, less than a $px/2$ fraction of all edges. The updated opposite fraction therefore satisfies $y\ge c x^{(1-p)/p}$. Since $(1-p)/p=9/11$, this gives a positive constant fraction on both sides in $O(\ell)$ rounds.

For known fractions $x,y$ the total fraction with both ends known or both unknown is at most $(xy)^p+((1-x)(1-y))^p$. With both known fractions bounded below and the larger unknown fraction above a fixed small constant, this is bounded away from one by compactness, using $\sqrt{xy}+\sqrt{(1-x)(1-y)}\le1$. Remove at most $2gm^3$ crossing edges that need not effect an update. The rectangle bound gives a constant increase on at least one side. This stage takes a bounded number of rounds.

If the larger unknown fraction is $z$ and a fraction $w$ on one side remains unknown after the next round, then $(p/2)w\le(wz)^p$ by minimum degree at least $2g$. The new maximum is at most $C_7 z^{11/9}$. From a sufficiently small constant to below $m^{-3}$ takes $O(\ell)$ more rounds. This proves generation. Set $T=M$ and use a whole side at the bottom for the seed assertion. Existence of the stated combinatorial data suffices to choose them by a fixed order on finite lists. $\square$
