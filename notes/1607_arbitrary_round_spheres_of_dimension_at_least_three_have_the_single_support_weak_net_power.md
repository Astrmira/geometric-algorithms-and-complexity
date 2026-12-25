# 1607　各自更换任意圆球面时，支撑维数三起与单张球面的弱网主幂一致

2026-12-25 UTC · 手册第 2 问 · [局部剩余矩](1605_a_transfer_from_partition_crossings_and_local_residual_moments_to_hull_transversals.md#main) · [曲线支撑](1601_a_uniform_sub_five_thirds_bound_when_each_heavy_sublist_lies_on_its_own_curve.md#main) · [仿射支撑](1604_sharp_power_for_arbitrary_semialgebraic_images_on_individually_prescribed_affine_flats.md#main) · [English proof](#english)

<a id="main"></a>
## 1　球面可以在任意高维源空间里移动

这里的 $e$ 维球面指某个 $(e+1)$ 维仿射空间中的正半径圆球面。源空间维数可以任意大。标号点互异，每点有固定的 $d$ 维物理像。给任意多张 $e$ 维球面，只要求在每张球面的**所有输入点**上，物理像能由本球面自己的有界复杂度有限纤维半代数关系读出。球面之间只需在共同的输入点处一致。

每个测试可另选一张球面，任取其上原质量至少 $1/R$ 的标号，取物理像的凸包。总弱网大小上界为
$$
 \begin{cases}
      O(R^{25/11-\delta}), &e=2,\\
      O(R^e\log^C(2R)), &e\ge3 ,
 \end{cases}
$$
其中 $\delta>0$ 依赖物理维数与格式。$e\ge3$ 且物理维数和允许的格式足够时，仅用一张球面就能达到 $\Omega(R^e)$。上界的多对数因子仍在。

## 2　为什么三维开始不同

把每个源点附上平方范数，球面就成为一次仿射截取，行内特征空间维数为 $e+1$。再截一次，落在更小的球面上。$e=2$ 时用曲线支撑上界。$e=3$ 时只要已知二维球面的上界主幂小于 $7/3$，转换定理中的额外三笔费用就都能严格压到三次以下。此后递归不再增加主幂。

这些是球面支撑的子表的凸包弱网。这里没有处理以实心球作查询范围的强网问题。

<a id="english"></a>
# Varying round spheres have the single-support weak-net power from dimension three on

**Abstract.** Points in an arbitrary Euclidean space have fixed images in a fixed-dimensional physical space. On each of many round $e$-spheres the images can be read by that sphere's own bounded-complexity semialgebraic rule. For $e\ge3$ the images of heavy sublists on these spheres admit $O(R^e\log^C(2R))$ piercing points, with matching power already on one sphere in sufficiently large target dimension. The bound for $e=2$ is below the power $25/11$.

## 1. Assumptions

An $e$-sphere is a positive-radius round sphere in an affine $(e+1)$-flat, the latter allowed to vary. Give a finite set of distinct points in any Euclidean space probability weights, and assign to each point $x$ a fixed $y_x\in\mathbb R^d$. Take any collection of $e$-spheres. On each sphere require a semialgebraic relation of bounded complexity with finite output fibers in the coordinates on its affine span and the physical output coordinates. The relation must hold for every input point on that sphere. It suffices that fibers be finite on the sphere. A different relation can be used on each sphere. Only the actual output at a shared label must agree.

**Theorem 1.** For all sublists of mass at least $1/R$ on any one listed sphere, the convex hulls of their physical images have a common transversal of size
$$
 \begin{cases}
     O(R^{25/11-\delta}) & e=2,\\
     O(R^e\log^C(2R)) & e\ge3 .
 \end{cases}                                                       \tag{1}
$$
Here $\delta>0$ and all constants depend only on $e,d$ and the complexity bound. In particular they are independent of the source dimension. For $e\ge3$ the power $e$ is attained in sufficiently large physical dimension with fixed complexity.

## 2. The feature flats and the code partition

A finite family of spheres suffices since there are finitely many traces and the output at each label is fixed. For a sphere with center $c$, radius $r$ and affine span $A$, use the feature map $z_x=(x,\|x\|^2)$. Its trace is exactly the trace of the $(e+1)$-flat
$$
             F=\{(x,t):x\in A,\ t=2c^\top x+r^2-\|c\|^2\}.
$$
Distinct spheres give distinct flats. A proper subflat of $F$ projects into a proper subflat of $A$ because the first coordinate projection is an affine isomorphism there. Its restriction on the sphere lies on a smaller round sphere, is a singleton, or is empty.

Independently use a generic linear projection of the source into $\mathbb R^{e+1}$ which is injective on every $A$ and preserves the membership of the given finite labels in every sphere. Such a choice exists by the dimension count in [Note 1603, Lemma 1](1603_a_common_projection_and_a_bound_one_power_above_the_individual_support_dimension.md#english), or by imposing nonvanishing determinants on the directions of each $A$ and avoiding an additional equation for each outside point. On each $A$ the projection is invertible, so the projected sphere is an ellipsoid boundary with a quadratic equation. The code partition of [Note 1523](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#english) gives $O(v^{e+1})$ parts and $O(v^e)$ mixed parts per sphere, with constants independent of source dimension.

For any one sphere its physical images lie on a semialgebraic set of bounded complexity and dimension at most $e$, by finite fibers and projection. Thus the single-row cost is $O(t^e\log^C(2t))$ by Note 1603, Lemma 2, using physical coordinates directly when $d\le e$.

## 3. The lower-dimensional call

If $e=2$, all restrictions to proper feature subflats have images supported on individually chosen semialgebraic sets of dimension at most one. By [Note 1601](1601_a_uniform_sub_five_thirds_bound_when_each_heavy_sublist_lies_on_its_own_curve.md#english) they have a joint cost $O(t^b)$ for some $1\le b<5/3$. For $d=1$ use the ordinary linear interval bound. At $k=e+1=3$ the four powers in [Note 1605, Theorem 1](1605_a_transfer_from_partition_crossings_and_local_residual_moments_to_hull_transversals.md#english) are
$$
           2,\quad b+(3-b)a,\quad 3-2a,\quad (5-a)/2 .
$$
At $a=5/11$ the second is strictly less than $25/11$, the third is $23/11$, and the fourth is $25/11$. Increasing $a$ slightly makes all four strictly smaller than $25/11$. This saves a fixed power even after absorbing the subpower factor in that theorem. This case allows designation of arbitrary subsets on the different source spheres, as only the physical curve support was used in the lower-dimensional call.

For $e\ge3$ we use full traces. A smaller sphere arising from any proper subflat lies in the parent sphere, so **all** input labels on it satisfy the restriction of the parent's rule. If the same smaller sphere arises repeatedly, choose any one such parent. Restrictions still have bounded complexity in coordinates on the smaller span. Thus we can apply the bound inductively to all smaller spheres simultaneously, one family for each dimension. Singletons cost $O(R)$ after merging their labels. For circles use Note 1601 on the output curves.

When $e=3$ this gives $b=7/3$ as a valid upper exponent by the preceding case. Take $a=3/8$ and $k=4$. The three entries after $e$ in Note 1605 are
$$
                     71/24,\qquad 23/8,\qquad 45/16 ,
$$
all strictly less than three. For $e\ge4$ use $b=e-1$ allowing the inductive logarithmic factor and take $a=3/8$ again. The three entries are now
$$
                e-1+3/4,\qquad e+1-3e/8,\qquad (e+3-3/8)/2 ,
$$
all strictly less than $e$. The strict form of Note 1605 gives the second line of (1). It also shows that in these dimensions a single-row estimate $t^e L(t)$ transfers with only a constant factor and a constant change in the argument of $L$, for $L$ as in that theorem.

## 4. A matching power on one sphere

Use the quadratic map of [Note 1523, Theorem 2](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#english) from $\mathbb R^e$ to $\mathbb R^{\binom{e+2}2-2}$. Encode its finite input on one unit $e$-sphere by inverse stereographic projection. On this sphere, away from the omitted pole, use stereographic coordinates followed by that quadratic map. This is an allowed rule of bounded complexity and gives exactly the same physical list. Its heavy sublist hulls require $\Omega(R^e)$ points. An affine inclusion gives the same lower bound in larger dimensions. This concerns a class of maps of sufficient complexity, not the identity map on a single sphere. $\square$
