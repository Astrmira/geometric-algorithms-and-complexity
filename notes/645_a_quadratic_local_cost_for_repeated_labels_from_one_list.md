# 645　许多小格共用同一张名单，只须逐格付二次项

2026-12-18 · [English proof](#english) · [短段分组](167_colored_slice_criterion_and_local_sums.md#local) · [截面端点](591_ordered_endpoint_lists_under_random_edge_cuts.md#main) · [权重副本](631_the_middle_cutting_can_avoid_all_marked_triangles.md#copies) · [需要重复使用的名单](644_only_edges_meeting_the_moving_side_can_invalidate_a_shorter_test.md#test)

<a id="main"></a>

## 1　把短截段的交点按来源分开

以下不需要四边形曲面。给一般位置的三维三角形及若干开内部不交的有界闭四面体 $C$，用同一参数 $0<p\le1$。将四面体分组，每组 $a$ 预备一张输入标签表 $B_a$。允许各表重复，表可在看到全部资料后选择。每个 $C$ 中，进入开部的输入任意分成两类，第一类必须取自 $B_a$，第二类无此限制。令
$$
 h_a=p|B_a|,\qquad x_C=p\#\{\text{第一类}\},\qquad
 y_C=1+p\#\{\text{第二类}\}.
$$
令 $m$ 计全局真实相交三元组。

**定理 1。** 在这些四面体内部各自满足开冲突数至多 $1/p$ 的切割，所需四面体总数至多
$$
            \boxed{\displaystyle
             O\left(p^3m+\sum_a h_a^3+
                         \sum_C (x_C^2+y_C^4)\right).}          \tag{1}
$$
第一类可在同一组的任意多个四面体中出现。整张名单的三次项每组只付一次。开部两两不交的常数面数凸多胞体同理，先逐只分成常数只四面体即可。允许沿格壁不对齐。

**证明。** 取同一公共一般竖直方向。在各 $C$ 用 167 式 (3)、(4)。$p^3m_C$ 合计至多 $p^3m$，真实三重交只有一点。费用 $1+pN_C+p^2(I_C+S_C)$ 至多 $O(x_C^2+y_C^2)$，因为每个入格标签至多三条原边，每条边的截段数至多为入格标签数。

只剩 $p^2\Phi_C$。在一条进入 $C^\circ$ 的原边 $e$ 所在竖面 $P_e$ 上，短段都来自另一个入格标签，至少有一个端点由该标签的原边与 $P_e$ 的交点给出，且在 $C^\circ$ 内。先看 $e$ 属于第一类。将短段按两类分组，各付组内相交对。组数至多二。线性部分已由 $S_C$ 的上界支付。第二类短段的相交对在本格所有这类 $e$ 上合计，乘上 $p^3$ 至多
$$
                        O(x_C y_C^2)=O(x_C^2+y_C^4).           \tag{2}
$$

第一类短段的相交对给出三份表内数据，即基边 $e$ 和两张短段标签 $i,j$。在全组固定这三份数据，一张 $T_i$ 的三条原边至多有三个与 $P_e$ 相遇的点。见 591 第 1 节。每点至多在一只四面体的开部。所以即使在很多四面体里都对 $e$ 作切片，这一对只有常数次同时以短段出现。所有三份数据共至多 $3|B_a|^3$ 种，乘 $p^3$ 得 $O(h_a^3)$。此步不要求两条短段的交点在 $e$ 上。

再看 $e$ 属于第二类。对所有短段直接用 167 式 (3) 的第一项。写 $\mathcal A(u)=1+\alpha(\lceil u\rceil+2)$，只用 $\mathcal A(u)=O((1+u)^{1/2})$。$p$ 倍短段数至多 $x_C+y_C$，第二类原边数至多 $3y_C/p$。故这部分总费用至多
$$
              O\big(y_C(x_C+y_C)^{3/2}\big)
                      =O(x_C^2+y_C^4).                         \tag{3}
$$
最后一步用指数 $4/3,4$ 的 Young 不等式和 $y_C\ge1$。这就证明 (1)。

若格壁有非一般相遇，先逐只取严格内缩四面体，再作足够小的扰动。保持内缩体仍在各自原开部，一开始未进入原开部的标签不会出现。公共竖直方向可同时选择，上述基边和原边的交点总数估计不变。最后取极限，见 631。$\square$

<a id="weights"></a>

## 2　同时禁入标记三角形

沿用 631 的 $L$ 与 $\mu_i=p+{\bf1}_{i\in L}$。在 (1) 中把 $h_a,x_C,y_C-1$ 的 $p$ 倍标签数换成相应的 $\mu$ 总重，把 $p^3m$ 换成
$$
                        M=\sum_{i,j,k\ {\rm 实交}}\mu_i\mu_j\mu_k
$$
（每无序三元组一次），即可额外要求开部避开全部标记三角形。确实保留每个标签，给标记者另加 $\lceil1/p\rceil$ 份。**全族用同一份**近邻平移及扰动，保持同组副本相互分离、没有新增不同标签的三重交。先内缩再作扰动，不使未进原开部的标签进入。每份副本沿用其原标签的局部归类，$p$ 倍份数至多两倍相应权重。近似体用 (1)，最后按 631 第 4 节取极限即可。

这里的指数四只用在无需重复预算的第二类。若每只格的第二类有可求和的指数矩，任意固定次幂都足够。

<a id="english"></a>

## English proof

Take bounded tetrahedra $C$ with disjoint interiors in three dimensions, a common $0<p\le1$ and triangles in general position. Assign each tetrahedron to a group $a$ with a list $B_a$ of labels. Split the labels entering $C^\circ$ into two classes. The first must come from $B_a$. Put $h_a=p|B_a|$, $x_C=p$ times the first class size and $y_C=1+p$ times the second class size.

**Theorem.** All the tetrahedra admit cuttings with open conflicts at most $1/p$, of combined size
$$
                  O\left(p^3m+\sum_a h_a^3+\sum_C(x_C^2+y_C^4)\right),
$$
where $m$ counts actual intersecting triples. A bounded number of faces per convex parent also suffices by triangulation.

Choose a common generic vertical direction. Use 167 (3) and (4). The actual triple count sums to at most $m$ since each triple meets at a single point. In each tetrahedron $1+pN_C+p^2(I_C+S_C)=O(x_C^2+y_C^2)$ by the number of labels and their edges.

For the remaining $p^2\Phi_C$ consider first a base edge $e$ from the first class entering $C^\circ$. Group the short segments on its vertical plane $P_e$ by the two classes, paying only within-class intersecting pairs. The linear term has already been allowed. Second-class pairs on all these base edges cost $O(x_Cy_C^2)=O(x_C^2+y_C^4)$ after scaling. A first-class pair gives a tuple $(e,i,j)$ from the common list. A short trace of $T_i$ has an endpoint in $C^\circ$ on one of the three original edges of $T_i$. The three intersections with $P_e$ supply at most three points throughout the group, each in at most one open tetrahedron. Thus each tuple contributes a bounded number of times, irrespective of the number of visits of $e$. The total scaled cost per group is $O(h_a^3)$.

For a base edge from the second class use the first choice in 167 (3). With $\mathcal A(u)=1+\alpha(\lceil u\rceil+2)=O((1+u)^{1/2})$, the scaled short count at most $x_C+y_C$ and at most $3y_C/p$ such edges, the cost is $O(y_C(x_C+y_C)^{3/2})=O(x_C^2+y_C^4)$ by Young's inequality. This proves the assertion. For nongeneric frame contacts take inner approximations inside the original interiors and pass to the limit. $\square$

With marks $L$, replace $p$ times label counts by sums of $\mu_i=p+{\bf1}_{i\in L}$ and $p^3m$ by the sum of weight products over intersecting triples. This additionally keeps the marks out of every open tetrahedron. As in 631 use one common system of nearby copies for the whole family, adding $\lceil1/p\rceil$ copies for each mark. Use disjoint copies of the same label and preserve the absence of new triples of different labels. Shrink parents before perturbing and inherit the classes from the original labels. The scaled multiplicities are within a factor two of the weights and the limiting open-conflict conclusion is as in 631 §4.
