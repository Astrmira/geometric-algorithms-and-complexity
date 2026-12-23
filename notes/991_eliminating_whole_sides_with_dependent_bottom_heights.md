# 991　按底高的自由度消去整条侧面的约束

2026-12-23 · [变高棱柱](987_three_free_heights_and_the_visible_constraints_of_an_empty_prism.md#visible) · [四面体的面偶](989_pricing_all_four_spatial_heights_by_four_upper_endpoints.md#overlay) · [最大名单](990_paying_only_a_logarithmic_moment_of_the_visible_constraints.md#lift) · [有理核验](../experiments/handbook_20261223/moving_prisms.py) · [English proof](#english)

<a id="main"></a>

## 1　只在两端都能独立变化的侧面计数

用 987 的投影三角形、上盖和三个底高。允许名字另给一个仿射子空间
$$
                         z=z^0+M t,\qquad t\in\mathbb R^k ,
$$
其中 $0\le k\le3$，$M$ 列独立。也可给常数个额外闭半空间。所有这些数据必须与盖名一起能在小表读回。将 $K_R$ 交上这些条件，得参数多面体 $K_R^0$，允许为空。记 $M_j$ 为第 $j$ 行。把 $b_R(h)$ 中下述记录保留，得 $b_R^0$。

* 仅保留投影严格在三角形内部的可见原顶点。
* 在侧边 $ij$ 的开段上，仅在 $\operatorname{rank}(M_i,M_j)=2$ 时保留可见原顶点和可见孤立交点。与侧边重合的投影原边只在端点判断。

**定理 1。** 每个可行底高的闭棱柱及开冲突名单可分别由同一批至多 $k+1$ 个极点的闭棱柱和开名单覆盖。每个极点只需保留至多 $k$ 张真面。并且
$$
                 |V(K_R^0)|\le C(1+b_R^0).                       \tag{1}
$$
若 $k\le1$，直接有 $|V(K_R^0)|\le2$，连内部顶点都不计。

**证明。** 在参数空间内用 987 的凸组合和独立紧约束证明。原盒约束保证有界。盖高等式产生的约束只需固定若干角高，同角约束仍只取最高者。其余只看在可行点取等的约束，987 的竖直可见性证明仍适用。开侧边上的法向量都是
$$
                   (1-v)M_i+v M_j,\qquad 0<v<1.
$$
若两行只张成一个方向，全部约束只给出这个方向的一个区间，至多两端有效。零法向量也不需要。若任一省去的约束在可行多面体上从不取等，则不会扩张可行集。否则从一个可行点走向新点，在首次退出时必遇一条被省去的紧约束。对只在角或侧边端点出现的标签照常按所在最小面处理。余下在三维以内用欧拉公式，退化成线段或点时直接数端点。$\square$

例如一个角高固定时，与它相接的两条侧边都无须读可见交点。其余两高度若有一条已知非平凡仿射关系，则整个名单的极点数有绝对上界。固定角高不必等于上盖的角高。

<a id="tetra"></a>

## 2　原四面体给定一条高度直线就够

在 989 上再作一项假设。大表所用的一份四元组给四个实高的仿射族 $z^0+M t$，维数至多一。小表能读回四个投影、四个真高以及这条直线或点。实高在族中的位置可以依赖整份输入。无须小表认出上下两面究竟是哪一对。

**推论 2。** 对每个大表名字，选定额外任意至多一张 $B$ 真面，若能以概率至少 $\delta$ 同时找回上述数据并使该面仍真，名字重数至多 $d$，则这批四面体满足
$$
          \mathbb E\sum_{\rm 大} e^{cY}
                    \le C(d/\delta)\,\mathbb E\#\{\text{小表名字}\}.   \tag{2}
$$
这里 $Y$ 可以是给定名字下所有实际允许四面体开冲突权的上确界。与 989 相同，要求每只实际四面体位于整张单层图册的指定层内。

**证明。** 逐个枚举面偶及其投影交上的小三角形。盖由三个真高给出。底面的三个新高度是原下端三高度的固定线性像，故像的仿射维数至多一。导出的集合若为一点就用零维版本。只限制每个小棱柱单独避开真面，不要求多面体内不同棱柱都能取同一个参数。这给上界。每张小盖最多两个候选名单，原四元组只有常数张小盖。保住最高权名单所用的至多一张面，再用 988 的条件指数不等式。$\square$

特别地，四个实高有三个随名字找回时可直接使用。只要实高之间的关系能找回，四个数也可以都未知。若只有两个独立自由量，可对小三角形上新生成的底高行向量用 (1)。不能仅凭某个原角固定就认为所有新截边也有固定端点。

<a id="english"></a>

## English proof

Restrict the prism of Note 987 to an affine space of heights $z=z^0+Mt$ of dimension $k$, with an optional bounded number of additional fixed inequalities. The name must recover the space and these inequalities. Empty restrictions are allowed. Each feasible prism and its open conflicts are covered by at most $k+1$ vertex prisms and their open conflicts, by taking a convex representation in parameter space and choosing the lowest summand separately at each projection. At a vertex retain $k$ independent tight rows. Only their sample labels need to survive.

For a nonempty feasible set, discard rows that cannot be tight there. The first exit along a segment would otherwise give a discarded tight row. Equality at the lid fixes the affected corner heights. At a corner keep just the strongest lower bound. Other active rows meet the vertical visibility test in Note 987. On the open side $ij$ their normals belong to the span of $M_i,M_j$. A span of dimension at most one contributes at most two bounds, including all input vertices on that side. Only count visible vertices strictly inside and visible vertex or edge events on sides of rank two, using endpoints for overlapping intervals. Euler's formula in dimension three and the lower dimensional cases give (1). In dimension at most one there are at most two vertices in total.

If the four spatial heights of Note 989 lie on a recoverable affine line, each projected face pair induces a constant list of triangular domains, and the lower heights on each form an affine image of this line. Test each separately, even if different parameters are then possible in different domains. Each contributes at most two extreme lists and needs at most one extra sample label. The true upper endpoints still give the lids. The largest list pays a constant fraction of the maximum open conflict weight. The conditional estimate of Note 988 proves (2). Three recovered spatial heights suffice. A fixed original height need not be an endpoint of a new side after clipping, so rank tests for larger spaces must be made on the resulting triangles.
