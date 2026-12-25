# 1622　同一张格点截面表，原坐标线性刺穿，二次像却需要同阶于全部标号的刺点

2026-12-25 UTC · 手册第 2 问 · [平衡关联表](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md#main) · [直线的剩余类法](1442_planar_lattice_weak_nets_and_the_danzer_rogers_problem.md#english) · [非负仿射损失](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#english) · [English proof](#english)

<a id="main"></a>
## 1　同样的子表，映射造成幂次差异

固定 $d\ge2$。用第 1619 篇中的平衡格点及其超平面。每个测试可以任选一行，再任选其中至少 $n/R$ 个点取凸包。这里把 $R$ 乘了一个固定常数，使每行有至少 $2n/R$ 个点。两种坐标使用完全相同的标号、行、权重和测试子集。

* 在原 $\mathbb R^d$ 坐标中，刺穿数为 $\Theta_d(R)$。有一张强网就能达到上界。
* 有一个所有行共用的二次映射到 $\mathbb R^{d(d+1)/2}$，使弱网刺穿数变为 $\Theta_d(n)=\Theta_d(R^{(d+1)/2})$。

第一条在任何一个共同仿射映射后仍有线性上界。特别地，在四维取三维支撑，即使富支撑计数达到 $R^{5/2}$ 的临界规模，原坐标里的凸包仍然可以只花线性代价。这解释了第 1621 篇为什么只证明计数紧。第二条是同一关联表上的比较，不是相应目标维数下所有凸集弱网的新纪录。

## 2　一个推广到多维格切片的办法

把能沿格基容纳宽度 $q$ 的测试一次性处理，$q$ 取二次幂。在所有可能的 $k$ 元坐标组上，分别选最稀疏的一个联合剩余类。饱和秩 $k$ 格总有一份奇数子式，这份坐标的任一剩余类都能在切片内取得。于是只需 $\binom dk n/q^k$ 个点。在上面的超平面族中，法向量排除条件同时保证所有足够重的子表凸包确实能容纳所需的切片格点。

<a id="english"></a>
# Linear affine transversals and maximal quadratic cost on the same lattice table

**Abstract.** On one family of integer hyperplane slices, take every sufficiently large subset in each slice. In the original coordinates their hulls have linear-size strong nets. A single quadratic map changes the weak-net cost to the order of the entire point set, a power $(d+1)/2$ of the reciprocal threshold. The upper bound uses joint coordinate residues on saturated sublattices and short independent vectors. The lower bound uses the areas of complete incidence rectangles.

## 1. A joint residue selection

Let $P$ be any finite subset of $\mathbb Z^d$ of size $n$ and fix $1\le k\le d$. Let $q$ be a positive power of two, allowing $q=1$. Consider convex sets $K$ such that, for some integer translate $x_0+\Lambda$ of a rank $k$ saturated sublattice, $P\cap K$ contains a representative of every class in
$$
                         (x_0+\Lambda)/q\Lambda .
$$
Saturation means $\Lambda=(\operatorname{span}_{\mathbb R}\Lambda)\cap\mathbb Z^d$.

**Lemma 1.** There is a subset of $P$ of size at most $\binom dk n/q^k$ hitting all these sets simultaneously.

For every $k$-element subset of the coordinates, take all points of $P$ in a least populated joint residue class modulo $q$ on these coordinates. A basis of $\Lambda$ extends to a unimodular integer basis, so some $k$-row minor of its column matrix is odd. On those $k$ coordinates the basis map is invertible modulo $q$. Every residue class occurs among the required representatives, proving the assertion. $\square$

For $k=1$ this specializes to the selection in [Note 1442, Lemma 2](1442_planar_lattice_weak_nets_and_the_danzer_rogers_problem.md). A sufficient condition is that the test contain a translate, based at an integer point of the coset, of the box of coefficients $0,\ldots,q-1$ in any basis of $\Lambda$, with all these points in $P$. A Euclidean ball will also suffice below.

## 2. Dense subsets of separated slices

Use $P=[M]^d$, $n=M^d$, and the good normals $a$ of [Note 1619, (4)](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md). Write $k=d-1$, $h=L^{1/k}$, $W=M/h$, and let $R=A ML$ for a sufficiently large constant $A$ depending only on $d$. Assume first that $W$ is sufficiently large. On any integer slice $H=\{x:a\cdot x=b\}$ consider a set $S\subseteq P\cap H$ of size at least
$$
                          n/R=W^k/A .
$$
All constants below may depend on $A,d$.

**Lemma 2.** The hull of $S$ contains a $k$-dimensional ball in $H$ of radius $cM$. The direction lattice $\Lambda=a^\perp\cap\mathbb Z^d$ has covering radius at most $Ch$ in its span.

Indeed the points are separated by at least $c_d h$ and lie in a ball of radius $O_d(M)$. In a strip of width $\xi M$ about any hyperplane within $H$, disjoint small balls give at most
$$
                           C_d(\xi+1/W) W^k
$$
points. Choose $\xi$ small and then $W$ large so this is less than $W^k/A$. Starting from one point of $S$, extend the current affine span by a point at distance at least $c'M$ at each step, enclosing the current span in a hyperplane of $H$ when necessary. The resulting simplex has volume at least $c''M^k$ and all its facets have $(k-1)$-volume $O_d(M^{k-1})$. Its barycenter has distance at least $c M$ from every facet.

For the lattice assertion cover the enclosing ball in $H$ by at most $C_d(W/D)^k$ balls of radius $Dh$, with $D$ a sufficiently large constant and $W\ge D$. Some such ball contains at least $c_{d,A}D^k$ points of $S$. In any proper affine subspace of $H$ it contains at most $C_d' D^{k-1}$ by separation. Thus differences of these points supply $k$ independent lattice vectors of length at most $2Dh$. Rounding the coefficients in these vectors to the nearest integers gives covering radius at most $kDh$, even if they generate only a sublattice. $\square$

Take $q$ to be the largest power of two with $qCh\le cM/2$. It has order $W$. Each class of the coset of $H$ modulo $q\Lambda$ is a translate of a lattice of covering radius at most $qCh$. Hence each class meets the ball in Lemma 2, at an integer point of the cube since the ball lies in $\operatorname{conv}S$. Apply Lemma 1. The resulting number of points is
$$
                        O_d(n/W^k)=O_d(ML)=O_d(R).                  \tag{1}
$$
For bounded $W$ use the whole cube at this cost. This is a strong net for all the indicated subsets, using one residue selection independent of the normals and the offsets. The points need only belong to the original cube and the tested hull.

For one good normal, the construction in Note 1619 gives $\gg_d ML$ disjoint parallel slices each with at least $b_d W^k$ labels for a fixed $b_d>0$. Choose $A$ so large that $b_d W^k\ge2n/R$. Their hulls force $\Omega_d(R)$ points even for a weak net. This also specifies a family of retained rows with each row of size at least $2n/R$.

## 3. Changing the coordinates

**Theorem 3.** At $M=\lceil Lh^2\rceil$ use all retained rows from Note 1619 on the full cube, the value of $A$ above and the same tested subsets as in Section 2. In the original coordinates the strong and weak costs are $\Theta_d(R)$. For one quadratic map into $\mathbb R^{d(d+1)/2}$ the weak cost of these same subset hulls is $\Theta_d(R^{(d+1)/2})$.

Only the latter claim remains. Lift $x$ to the coordinates $x_i$ and $x_i x_j$ for $i\le j$. Every row is exposed by the nonnegative affine evaluation of $(a\cdot x-b)^2$ in the lifted coordinates. On a single hyperplane the restricted functions, including one, are polynomials of degree at most two in $d-1$ variables. Hence the affine dimension there is at most $D-1$ with $D=d(d+1)/2$. By [Note 1594, Proposition 2](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md), a common generic projection to dimension $D$ preserves the lower bound
$$
                    \tau_R\ge (I-mn/R)/(D B_0)
                              \ge I/(2D B_0),
$$
where $I$ is the incidence count, $m$ the number of rows and $B_0$ the largest rectangle area. By Note 1619, $I\asymp m L^d$ and $B_0\asymp L^d$, so $\tau_R\gg_d m\asymp n\asymp R^{(d+1)/2}$. Taking all image labels proves the reverse bound. The map is fixed across the rows of this table. $\square$

Multiplying $M$ by a fixed large constant in the balanced construction only changes the constants in the proof. In particular the separated four-dimensional slices giving the large-atom end of [Note 1621](1621_sharpness_of_the_three_flat_count_even_after_deleting_half_the_points.md) admit the linear upper bound in their original coordinates. The comparison concerns the same incidence tests. It does not improve the lower bounds of [Note 1301](1301_dimension_thresholds_for_rational_images_of_rounded_hyperplanes.md) for unrestricted convex sets in general target dimensions.
