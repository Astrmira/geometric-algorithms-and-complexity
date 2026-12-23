# 997　从命中点走向一个角，局部抬升无需抽薄

2026-12-23 · [连续分隔面](985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md#main) · [三列凸包](984_balanced_boundary_triangulations_with_full_fiber_conflict_moments.md#main) · [同时删星](381_removing_lower_vertices_without_creating_tilted_maxima.md#star) · [English proof](#english)

<a id="main"></a>

## 1　一只旧三角形只备一份名单

固定三维 985 的上层，记为 $a\le z\le U$。对每只初始红三角形 $T\subset D_Q$，合并三类输入标签为 $I(T)$。

1. 闭片遇 984 的完整三列凸包 $C_Q(T)$。
2. 有一条原边进入 $Q^\circ$。
3. 投影原边与 $D_Q$ 的某条支撑边共线。

第三项每格至多常数个标签。第二项没有 $L$ 标签。以 $c_T$ 为这批标签的 $\mu$ 权，存在 $c>0$ 使
$$
                  \mathbb E\sum_T e^{c c_T}=O(N).                  \tag{1}
$$
确实 984 给第一项，983 给第二项按每格分点数计重的指数矩，红三角形数至多为分点数的常数倍。小常数下相加即可。

取在同一张连续单层上有直边实现的非退化三角形 $D$，以及满足 $a\le h\le U$ 的仿射函数 $h$。允许两者读过所有样本后任意选定。令 $\mathcal T(D)$ 为与开 $D$ 有正面积重叠的旧红三角形，按图册副本计。

**定理 1。** 若三个角均为旧红顶点，则逐样本有
$$
  \boxed{\displaystyle
   \{i:T_i\text{ 遇 }x\in D^\circ,\ a(x)<z<h(x)\}
          \ \subseteq\ \bigcup_{T\in\mathcal T(D)} I(T).}           \tag{2}
$$
上方可以有许多真折线。用另一张分片仿射图取代下面的 $a$，只要处处不低于它，(2) 不变。 若角 $v$ 不是旧红顶点，在右侧另加所有接触该处 $[a(v),U(v)]$ 闭列的标签。

<a id="proof"></a>

## 2　沿输入平面走，不能追踪延长线代替原片

取输入片相对内点处的一次严格命中 $x$，其仿射高度为 $H$。因为 $h-H$ 在 $x$ 为正，至少有一个角 $v$ 满足 $h(v)>H(v)$。沿 $[x,v]$ 走，在整条路上 $H<h\le U$。

若在真实输入片上遇到 $H=a$，此点在一只沿路红三角形的中间面上，由第一项记录。若到达 $v$ 仍在片上且 $H\ge a$，按角列计费即可。

<a id="corner"></a>

### 角列条件与一般版本

对 $v\in\operatorname{vert}D$ 令 $J(v)$ 为遇到 $[a(v),U(v)]$ 这根闭列的标签。一般版本在 (2) 右侧加 $\bigcup_v J(v)$。**不加这一项的 (2) 要求三个角都是旧红顶点**，或相应角列已由右侧名单覆盖。对旧红顶点，用沿路相邻的旧三角形，其在这个角的完整闭列包含 $[a(v),U(v)]$。因此所需的是上图册的旧顶点，不要求是某个固定格的原始拐角。

余下只可能先遇真实原边且此时 $a<H<U$。可从开命中片中选 $x$，使通向任一角的线不经过除终点以外的有限个特殊点，且不沿一条原边或剖分边。所避点包括投影原顶点、剖分顶点、原边与各格侧边的孤立交点。若原边终点就是 $v$，已由角列处理。若离开输入时投影在某 $D_Q^\circ$，则因 $a\ge L_Q$，真实原边进入 $Q^\circ$，由第二项记录。在侧边上时，只剩共线，由第三项记录。各处均可取沿路由开 $D$ 到达的红三角形。选点可行是因为输入片非竖直，严格命中的投影含开集，须避开的直线只有有限条。$\square$

<a id="round"></a>

## 3　任意预定轮数的同时删星有目标成本

用 381 在 985 的分隔面上逐轮删互不相邻的内星心及允许的半星心。每次星度至多固定 $b$，总轮数至多预先固定的 $k$。峰和边界按 381 处理。允许每轮重新选出全图所有剩余顶点的高度，不要求解法随删样保持。

**推论 2。** 全部这些抬升间的正体积可以用期望 $O_{b,k}(N)$ 只四面体分割，开部满足原题冲突配额并避开 $L$。新下层仍有 985 的内峰预算，边界等高不变。

**证明。** 每轮的片是一只所选星或一只未动三角形。新网只用原来的剩余顶点，在片内至多 $C_b$ 只三角形。新三角形所遇的旧三角形均在该片内，每只旧三角形也至多给 $C_b$ 只新三角形。迭代后每只新三角形与最初的正面积重叠数、反向重数均至多 $C_b^k$。可以在交集内部避开所有中间剖分边，故逐轮乘法有效。新三角形三角均为初始红顶点，可直接用 (2)。

在片内将新旧投影三角形相交，各正面积交多边形用常数只三角形分解。开部的冲突由**原新三角形**上的 (2) 支付，不把交多边形的新角当旧红顶点。两个仿射高度之间的柱体是常复杂度凸体。对各新三角形把名单权求和后取指数，按 Jensen 及反向重数，用 (1) 和缩小至 $c/C_b^k$ 的指数常数即可。各轮有限，用 994 §4 的局部切割结账。峰由 381 逐轮保持，边界已取真高。$\square$

这个证明不给任意增长的轮数以统一常数。更一般地，每个新三角形所用名单的并可能远小于全部触及的红三角形数。若能控制这些并的三次矩，也可以不再要求固定轮数。

<a id="english"></a>

## English proof

For each initial red triangle list the labels touching its full three-fiber hull, those with an edge entering its parent open cell, and those with an edge projected onto a parent side line. The latter have bounded multiplicity, the second have weight $p$ each, and Notes 983 and 984 yield (1). For (2) assume that the three new corners are old red vertices. Otherwise add the three lists of labels touching the new corner fibers from $a$ to $U$.

From an interior hit on the true input plane of height $H$, go to a corner where $h-H$ is strictly positive. It stays positive along this segment. A hit on the lower graph is charged to a three-fiber hull. Reaching the corner while still on the input is charged to its fiber, already covered by an incident old hull at an old vertex. If the input ends first at a point strictly between $a$ and $U$, its edge enters an open parent or projects along a side. Choose the initial hit generically to avoid projected vertices and isolated side intersections on the way, except at the destination. This proves the list inclusion with exactly the stated corner condition.

In a bounded number of independent bounded-degree star rounds of Note 381, every new triangle has at most $C_b^k$ original positive-area neighbors and conversely. All its corners are original vertices. Apply (2) to the entire new triangle, then overlay within each star to partition the intervening volume into bounded-size affine prisms. No new overlay corner is used in (2). Jensen's inequality and bounded reverse multiplicity give an exponential moment with a reduced exponent. Cutting the prisms locally proves the corollary. This argument is uniform in how the heights are chosen, but its constants still depend on the number of rounds.
