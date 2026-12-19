# 732　从两端决定的内部位置，可控制全部负号名单及本列接触

2026-12-19 · [English proof](#english) · [普通交段](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#edge) · [实际名单](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#price) · [移动反端](724_moving_the_opposite_fold_independently_in_two_clipped_trees.md#main) · [长度分档](728_paying_for_two_end_records_when_the_lookup_length_varies.md#main) · [全部列](730_normalizing_every_column_by_reading_the_zero_sides_of_merged_strips.md#main) · [配对权](731_arbitrary_weights_per_endpoint_pair_in_a_convex_polygon.md#main)

<a id="main"></a>

## 1　把延长线上的接触另列

用 730 允许的任一侧，在该侧内移的竖直平面上，记一条长列 $D$ 的两端为 $a,b$，沿所取方向的平面坐标是 $u$，高度是 $z$。用 $y$ 同时指内部折线及其截点。写 $e_D(y)$ 为原列两条红侧之间该折线的**真实闭段**。采用 710 的记号，记
$$
     F_D^{\rm loc}(y)=
              1+p u_Q+\omega(e_D(y))+
                          \sum_{j\in J_Q^*(y)}\mu_j .
$$
负号名单仍取完整原排，只有接触项由 $\widehat y$ 改成 $e_D(y)$。两者在本列以外的接触可能不同。

每一对端点可分别使用下列权重，或常数份之和。规则可用固定输入、$A$、有向侧支撑和岸、两端真定义对及端点坐标。两道端线的定义对已决定朝内的首末片，必要时试常数种局部次序。

* **方向。** 任取依这些资料而定的斜率概率律，允许原子。用 $y$ 两侧方向斜率间的严格开区间质量。可以先把概率限制到首末片斜率之间再归一化。特别地，对端点弦的斜率放单位质量，就是取高于端点弦最多的严格唯一内顶点。
* **位置。** 取任意依上述资料而定、支撑在 $(u_a,u_b)$ 的横坐标概率律。每道内折线收取其两旁相邻片投影开区间的一半质量，另收取自己坐标上的全部质量。每列总权至多一。要给最末或最初的开片指定唯一内部相邻点也可以。
* **两种同时比较。** 取 $(u,\lambda)$ 的任意联合概率。给 $y$ 的事件要求 $\lambda$ 在其斜率开区间中，同时 $u$ 在前、后相邻片所覆盖的闭区间中。方向项确保不重复。

写 $\pi_D(y)$ 为这些权重。允许在看数据以前另取独立随机参数，再按相应的预定规则取平均。

**定理 1。** 有
$$
       \boxed{\displaystyle
        \mathbb E\sum_{D,y}\pi_D(y)e^{c F_D^{\rm loc}(y)}
                           =O(r^2+mp^3).}                         \tag{1}
$$
可包括有界初次截短的所有版本。对依端点弦取最高点的规则，若一整片同高，可用其两端各半或固定一端。长列有严格换面，最高点不会在两条端线上。

<a id="stable"></a>

## 2　较一般的读法

用 728–730 的小表。按 722 在同一平移线的竖直平面中取固定凸格。对同一多边形上每对端点标记，在复原观察以前，可给其间各真顶点预定非负质量，和至多常数。在固定资料相同时，有限种端点记录可分别用常数份表。这里同一顶点的记录只取其相邻真片、端点坐标、朝向和侧入射，由几何点确定到常数重数。未使用的读法可以给零权。

要得到 (1)，只需满足以下条件。

1. 大表上每列总权至多常数。对大表每个内部折点，除了保留 728 中的支撑，还能加上有界张指定支撑，使保留时小表上该位置的质量不低于大表质量的常数倍。
2. 固定 $A,B$ 减半 $G$ 时，633 候选并在相同的两侧、端线和真实排上能列出大表使用的同一权重，总质量仍至多常数。允许常数种版本。

方向质量只须保留内部折线的两张支撑。若使用端点弦的平手规则，再保留被最大化的那片及两侧邻片。所保留的两支撑给出同一处严格折点，一张保留的仿射片在两已保留折点间不可能变化，故平手区间亦相同。位置质量需要邻接两片的另两端，再保留至多两张支撑即可。为判断某片是否紧靠端点，保留两端的定义对已经足够。因此第 1 节所列各法均满足两条要求。

<a id="proof"></a>

## 3　真实截面给出互不穿插

先只估计 $J_Q^*(y)$ 的纯标记部分。在 728 的第 $j$ 档，用 $k=2^j$ 的小表。取成功且附加保留也成功的 $(D,y)$。由 722、727，截点 $a,y,b$ 都为同一固定凸格上链的真顶点。没有恢复的标签分开其中任意两点，因为三条弦全在原闭格内，且保留了入射真支撑。一般内移排除无关顶点入射。

这三个顶点形成的开三角形在大样本原列的开截面内。三点高度在凹上界上，$y$ 严格高于 $a,b$ 的直弦，凸格的下界不高于该弦。开三角形中的每一点处在严格正的高度间隙中，投影在原列内部。给定这张固定平面格，不同列的开截面不交。若来自不同空间格，因开高度在空间格内；若来自同一格，因列的开投影不交。按同一岸、取向和一种截短版本分别用一次。端点的使用次数由 727 的同点唯一性控制。

取 $g\in J_Q^*(y)$ 为一张纯标记。若它在 $a$ 所在蓝端横线上取等，计入该端整段。若全负，用该端负号名单，因为同排仍有一整道正横线。其余在该端全正，故它分开 $a,y$，在小表凸格内有一条实际完整弦。于是只需原列端价加 $|c_{ay}|$。对这个最后的量用 731，表长期望 $O(2^j N)$。原列端价照 728 支付。每档成功使用的大表权和期望为 $O(2^{-j}N)$，由第 2 节可按原权使用小表估计。取 728 的 Hölder 参数小于 $1/2$，求和并转回大样本。

对全部实际负号名单，用第 2 节第 2 项和 723 第 3 节的减半补回。$p u_Q$ 按整列总权用 710。最后，在每道普通真交间隔 $I$ 上，本列闭段逐点重数有界，包括局部入射，见 630 第 4 节。每张非真面在 $I$ 上至多有一个交点。故
$$
        \sum_{D,y:\ e_D(y)\subset I}
               (e^{c\omega(e_D(y))}-1)
              \le e^{C c\omega(I)}-1 .
$$
用 615 式 (3)，对实际真定义对先乘 $O(p^2)$ 的入样概率，再对全部对求和，得期望 $O(N)$。常数项按每列总权支付。各部分缩小指数后合并，得到 (1)。$\square$

<a id="edge"></a>

## 4　用作移动反端时的区别

若 724 的节点 $X$ 用内部位置 $y$，以 $D\subset X$ 作证，写 $e_X(y)$ 为该节点宽度内的蓝端闭段。则该篇的图权上界仍成立，只须把内部价格换成
$$
                       F_D^{\rm loc}(y)+\omega(e_X(y)).
$$
确实 710 第 3 节最初只需排除本矩形的蓝边接触，随后沿负端横线延续只走到见证原列另一侧。正端仍用止块全价。这给内部线选择额外的自由，但节点蓝段被重复使用时须计 $\omega(e_X(y))$ 的重数。730 的全价估计无需加这一项。

<a id="english"></a>

## English proof

Take a side allowed by 730 and its fixed inward offset. In that vertical plane write $a,b$ for the terminal vertices of $D$, $y$ for an intermediate vertex and $u$ for the along-line coordinate. Let $e_D(y)$ be the crease restricted to the closed width of the column. Define
$$
 F_D^{\rm loc}(y)=1+p u_Q+\omega(e_D(y))
                                +\sum_{i\in J_Q^*(y)}\mu_i .
$$
Only the contact term is shortened. The negative list still uses the full original run.

**Theorem.** With $N=r^2+mp^3$, one has
$$
        \mathbb E\sum_{D,y}\pi_D(y)e^{cF_D^{\rm loc}(y)}=O(N)
$$
for the following choices. Each law may depend on the fixed input, $A$, the oriented side and bank, and both terminal support pairs and positions.

* Use any slope law and its mass in the open normal interval at the fold. It may be normalized first between the two inward terminal slopes. A point mass at the secant slope selects the unique strict maximizer of height above the terminal chord if there is one. For a flat maximum one may use either end of that edge, or split the mass equally.
* Use any law of $u$ between the ends. Credit a vertex the mass at that vertex and half the mass of each adjacent open edge projection. An edge abutting an end may send all its mass to its internal vertex.
* Use any joint law of position and slope. Require both the strict slope interval and membership of the position in the two closed adjacent edge projections.

Boundedly many variants, including bounded initial trims, may be added. Independent priors may be averaged.

More generally the total weight per column must be bounded. For each marked endpoint pair in one pilot polygon, preassign a bounded total weight to the intervening genuine vertices before restoration. Use boundedly many endpoint versions per geometric point. For each actual $(D,y)$, retaining boundedly many additional supports must guarantee at least a fixed fraction of its full weight in this pilot assignment. In the thinning of ghosts alone the actual weights must be reproducible on the unions of 633 with bounded total mass per candidate. These properties hold for the stated rules. Retaining neighboring supports preserves adjacent vertices. Between two preserved ends of a retained affine piece that piece cannot change. This also preserves a flat maximum and the cases next to an endpoint.

For the ghost part of the negative list apply 728 by classes $j$ of cost up to $2^j$. On successful retentions the three vertices $a,y,b$ are on the same pilot polygon by 722 and 727. Their three chords do not cross any restored label. Their open triangle is in the open section of the actual column. The middle vertex lies strictly above the secant, the lower boundary lies below or on the secant, and the true roof is concave. Different actual cells have disjoint open gaps. In a single cell the columns have disjoint open projections. Treat orientations, banks and bounded trim choices separately. The endpoint multiplicity is bounded by the local incidence argument of 727.

A ghost on the negative list touching the terminal crossbar at $a$ is paid by the terminal contact price. If negative throughout that crossbar, it belongs to its negative list because a full positive crossbar exists in the run. Otherwise it is positive throughout and separates $a,y$ in the fixed polygon. Use 731 on these labels. Their exponential cost is bounded by the expected list size $O(2^jN)$ plus the original terminal prices. The expected actual mass in the class is $O(2^{-j}N)$. As in 728 take a Hölder exponent less than $1/2$, sum and transfer. Apply the second thinning as in 723 to obtain the full negative list. The term $p u_Q$ is paid by 710 with bounded mass per column.

On an ordinary true intersection interval $I$ the local segments $e_D(y)$ have bounded pointwise multiplicity by 630. Each nonreal triangle hits the line at most once. Hence the sum of $e^{c\omega(e_D(y))}-1$ there is at most $e^{Cc\omega(I)}-1$. Sum by 615 (3), including the probability $O(p^2)$ for the two defining faces. Pay the constant term by the mass bound. This proves the estimate. $\square$

In 724 a witness column $D\subset X$ can use $F_D^{\rm loc}(y)+\omega(e_X(y))$, where $e_X$ is restricted to the width of the node. Indeed 710 first excludes contacts with the actual blue side and then extends the negative sign only across the witness column. The positive end keeps its full stopping price. Repeated use of the same blue segment must still be counted in this variant.
