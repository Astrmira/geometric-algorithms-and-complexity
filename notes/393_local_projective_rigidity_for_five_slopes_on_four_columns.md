# 393　四列网格中的五个方向，从整数秩到局部误差界

2026-12-17 · [English proof](#english) · [方向分离的匹配](379_reduction_to_linear_matchings_and_separated_directions.md#main) · [共同凸变形](392_separated_matchings_on_grids_with_a_common_convex_perturbation.md#sum) · [整数复算](../experiments/verify_layered_matching_models.py)

<a id="main"></a>

## 1　五层误差可以控制其余所有方向

取 $m\ge12$，标号 $(r,u)$ 的基准位置为 $(r,u)$，$r=0,1,2,3$，$u=0,\ldots,m-1$。对整数 $s,c$ 取所有没有回绕的四元组
$$
                T_{s,c}=((r,c+rs))_{r=0}^3 ,
         \qquad 0\le c,c+3s<m .
$$
将各点实际位置记为 $P_{r,u}$。令 $e(T)$ 为四元组中四个三点组的最大绝对竖直内插误差。令 $E$ 为 $|s|\le2$ 的五个方向中全部 $e(T)$ 的最大值。

**定理 1。** 存在绝对常数 $\epsilon_0>0,C<\infty$，使得若每个点在基准位置的 $\epsilon_0$ 邻域内，则
$$
                 \boxed{e(T_{s,c})\le C(1+|s|)^3 E.}             \tag{1}
$$
$\epsilon_0$ 不随 $m$ 缩小。特别地，若五个方向的全部四元组都在较小误差的层中，不能有一条余下方向的边以超过 $C(1+m)^3$ 倍的误差单独落在更高层。统一改变纵坐标单位或给高度加一份共同仿射函数不影响这个比值结论。

<a id="rank"></a>

## 2　四列十二行的一个方阵

用四元组中的前、后连续三点的有向面积行列式作两个约束。按 $(1,x,y)$ 排列行。在标准位置，微分为
$$
           \sum_{i=0}^2 w_i(\dot y_{r+i,c+(r+i)s}
                            -s\dot x_{r+i,c+(r+i)s}),
 \qquad w=(1,-2,1),\qquad r=0,1.                               \tag{2}
$$
当 $m=12$，五个方向有 $12+2\cdot9+2\cdot6=42$ 条边。保留四只角点 $(0,0),(3,0),(0,11),(3,11)$ 的八个坐标，另保留 $(1,0),(2,0),(1,11),(2,11)$ 的四个横坐标，把这十二列从雅可比矩阵中删去。所得 $84\times84$ 整数方阵的行列式绝对值为
$$
                         73429102497890304 .                      \tag{3}
$$
[随附程序](../experiments/verify_layered_matching_models.py)逐行按 (2) 填数，用整除消元核对 (3)。只需非零性。

把这十二个坐标与 84 个约束一起视为局部坐标。由逆函数定理，在固定小邻域内，其逆映射在较小的凸坐标邻域内有界导数。将 84 个约束同时置零，保持十二个坐标，所有实际点最多移动 $C_0 E$。这里每个有向行列式是竖直误差乘首末横距，后者有常数上界。

**零点分支为何真是射影网格。** 四角构成射影标架，它们的实际位置唯一确定一个接近恒等的射影变换。先用这个变换移动全网格，再将上下边界的四个中间点沿对应像直线移动到所保留的横坐标。这四点只参加 $s=0$ 的边。因此全部约束为零。变换及滑动随十二个坐标光滑变化，由局部唯一性正是刚找到的零点。故除这四点外，所有点都在同一射影像的 $C_0 E$ 范围内。这里需要局部可逆和显式零点族，只知道某条约束的一阶微分被其余微分张成还不够。

<a id="overlap"></a>

## 3　重叠短表上的误差只按多项式放大

只需看 $|s|\ge3$。包含该元组的一段连续 $h=\max(12,3|s|+1)$ 行一定可选到。平移到行号 $0,\ldots,h-1$。用 $S_j$ 表示齐次坐标 $(x,y,1)$ 中将 $y$ 加 $j$ 的矩阵。对第 $j$ 行开始的每个十二行表，在减去 $j$ 的坐标中取上一节的射影矩阵 $H_j$。取行列式为一的代表，均在恒等附近。置 $K_j=S_j H_j S_j^{-1}$。

在第 $j+1$ 行开始的坐标中，相邻两个射影矩阵在 $r=0,3$、行号 $0,10$ 组成的四只角上，像点分别只差 $O(E)$。这些点都不是滑动点。由四点标架到行列式为一的矩阵在固定非退化邻域内光滑，得
$$
          K_{j+1}-K_j=S_{j+1} B_j S_{j+1}^{-1},
                                  \qquad \|B_j\|=O(E).             \tag{4}
$$
这里矩阵的选择消除了逐窗传递任意比例因子的风险。

取所查三点组中首末实际点的连线，以纵坐标系数一写为线性形式 $\ell$。其余两系数是 $O(h)$，因为横距有固定下界、横坐标有界，纵坐标为 $O(h)$。对这三只标准齐次点 $v$ 各有
$$
        \|\ell S_{j+1}\|=O(h),\qquad \|S_{j+1}^{-1}v\|=O(h).
$$
故 $|\ell(K_j-K_0)v|=O(h^3 E)$，由 (4) 逐项相加。每个点都可选一只包含它的短表，其中它不是滑动点。确实中间两列的行号在整段行号的严格内部，可放在短表的内部，外侧两列永不滑动。以 $\bar P$ 记对应实际点的齐次坐标，则
$$
                   \ell K_0 v=\lambda_v \ell\bar P+O(h^3E),
                         \qquad 1/2<\lambda_v<2 .
$$
这里 $\lambda_v$ 为所选短表的齐次分母，在该表的局部坐标中有统一界。两个首末点的 $\ell\bar P$ 为零，中间的标准点是首末标准点的凸组合。对 $\ell K_0$ 用线性性，得中间点的竖直误差 $O(h^3E)$。四组三点均适用，证明 (1)。$\square$

<a id="small"></a>

## 4　十一行的逐边删除

当 $m=11$ 时取**所有**整数方向，合计 41 条边，雅可比秩为 $76=88-12$。删去一条边的两行后，33 种删除仍有秩 76。八个例外 $(s,c)$ 是
$$
 (-1,3),\ (-1,10),\ (0,0),\ (0,1),\ (0,9),\ (0,10),\ (1,0),\ (1,7).
$$
对其余每一种删除，固定同样的十二个坐标后仍有 76 个独立约束，[整数复算](../experiments/verify_layered_matching_models.py)直接检查这件事。取其中一组方阵应用第 2 节，射影像和滑动点仍给出零点族。因此在标准位置的固定邻域内，被删边的最大误差至多为其余边中最大误差的常数倍。在四列、连续行、全整数方向的子类中，$4\le m\le10$ 时逐边删除都降秩。这里没有主张对所有构型的最小性。

十六行按 $s=0,1,-1,2,-2,3,-3,4,-4$ 逐层加入，秩依次是 $32,58,84,104,116,116,116,116,116$。这是精确整数秩。若施加固定非退化射影变换且相关点均有限、三点横距非零，秩不变，因为三点齐次行列式只乘非零因子，取微分时原行列式为零，坐标变换的导数可逆。局部误差常数则可依赖变换。任意分层匹配未必有这样的共同参考网格或有界条件数。

<a id="english"></a>

## English proof

For $m\ge12$ take the grid $(r,u)$, $0\le r\le3$, $0\le u<m$. For integer $s,c$ with $0\le c,c+3s<m$ take the four labels $T_{s,c}=((r,c+rs))_{r=0}^3$. Let $P_{r,u}$ be their actual perturbed positions, $e(T)$ the maximum absolute vertical interpolation error over all four triples and $E$ the maximum of $e(T)$ on the five directions $|s|\le2$.

**Theorem 1.** There are absolute $\epsilon_0,C>0$ such that if every point is within $\epsilon_0$ of its grid location then
$$
                     e(T_{s,c})\le C(1+|s|)^3 E .
$$
The neighbourhood size is independent of $m$. The error ratio is invariant under a change of vertical units or the addition of a common affine function of the horizontal coordinate.

**A square matrix.** For each four-tuple take the signed determinants with rows $(1,x,y)$ on the first three and last three points. At the grid their differentials are
$$
          \sum_{i=0}^2 w_i(\dot y_{r+i,c+(r+i)s}
                              -s\dot x_{r+i,c+(r+i)s}),\qquad
                      w=(1,-2,1),\quad r=0,1.
$$
For $m=12$ the five directions give 42 tuples. Fix both coordinates of the four corners and the horizontal coordinates of the four other points on the extreme rows $u=0,11$. Omitting these twelve columns gives an $84\times84$ integer matrix with absolute determinant $73429102497890304$, checked by [integer elimination](../experiments/verify_layered_matching_models.py).

Use the twelve fixed coordinates and 84 determinants as local coordinates. The inverse function theorem gives a smooth inverse with bounded derivative on a smaller convex coordinate neighbourhood. Setting the determinants to zero while keeping the twelve coordinates moves all points by at most $C_0 E$, since the end-to-end horizontal distances are bounded. The actual corners determine a unique projectivity close to the identity. Apply it to the grid, then slide the two noncorner points on each extreme row along the image line to their prescribed abscissae. These four points belong only to horizontal tuples. All constraints thus vanish, and local uniqueness identifies this explicit configuration with the one obtained from the inverse function theorem. Except at the four sliding points the actual positions are within $C_0 E$ of one projective image. This step supplies both a regular coordinate system and a family of actual zeros.

**Overlapping blocks.** For $|s|\ge3$ restrict to $h=\max(12,3|s|+1)$ consecutive rows containing the tuple, translating their indices to start at zero. Let $S_j$ translate the second coordinate by $j$ on homogeneous columns $(x,y,1)$. On each twelve-row block starting at $j$, write the fitted projectivity in local coordinates as $H_j$, normalized to determinant one near the identity, and put $K_j=S_j H_j S_j^{-1}$.

In coordinates based at row $j+1$, the two adjacent fits agree to $O(E)$ on the four points with $r=0,3$ and local rows $0,10$. None is sliding. Reconstruction of a determinant-one projectivity from this fixed frame is smooth with bounded derivative nearby. Thus
$$
             K_{j+1}-K_j=S_{j+1} B_j S_{j+1}^{-1},
                              \qquad \|B_j\|=O(E).
$$
This normalization avoids multiplying unspecified scale factors along the chain.

For any triple in the tuple let $\ell$ be the equation of the line through its two actual end points, normalized to have vertical coefficient one. The other coefficients are $O(h)$ since horizontal distances are bounded below and heights are $O(h)$. For each of the three standard homogeneous points $v$ one has $\|\ell S_{j+1}\|=O(h)$ and $\|S_{j+1}^{-1}v\|=O(h)$. Telescoping gives $|\ell(K_j-K_0)v|=O(h^3 E)$. For each point choose a block in which it is not sliding. The two inner columns have strictly interior row indices in the full range and can be kept interior to such a block. The outer columns never slide. With $\bar P$ the actual homogeneous point, this gives
$$
                  \ell K_0v=\lambda_v \ell\bar P+O(h^3E),
                              \qquad 1/2<\lambda_v<2,
$$
where $\lambda_v$ is the homogeneous denominator in the chosen local block. The two actual end points have $\ell\bar P=0$. The standard middle point is a convex combination of the standard end points. Apply linearity of $\ell K_0$ to conclude that the actual middle point has vertical error $O(h^3E)$. This holds for every triple. $\square$

**Eleven rows.** With all integer directions, the 41 tuples have rank $76=88-12$. Removing both rows of one tuple retains rank 76 in 33 cases. The eight exceptions $(s,c)$ are
$$
 (-1,3),\ (-1,10),\ (0,0),\ (0,1),\ (0,9),\ (0,10),\ (1,0),\ (1,7).
$$
In each of the 33 cases the same twelve pinned coordinates still leave 76 independent constraints, checked by the [exact computation](../experiments/verify_layered_matching_models.py). Select a square subsystem and repeat the first argument. The projective image with four slides solves it, so locally the deleted tuple has error at most a constant times the maximum on the others. For this particular family with four columns, consecutive rows and all integer directions, every deletion lowers rank at $4\le m\le10$. This does not assert minimality among arbitrary configurations.

For sixteen rows adding $s=0,1,-1,2,-2,3,-3,4,-4$ gives the exact ranks $32,58,84,104,116,116,116,116,116$. A fixed nonsingular projectivity keeping the points finite and relevant horizontal gaps nonzero preserves these ranks. The determinants are multiplied by nonzero factors, their original values vanish when differentiating, and the coordinate changes have invertible derivatives. Local error constants may depend on the transformation. General separated matchings need not come with such a common grid or uniform conditioning.
