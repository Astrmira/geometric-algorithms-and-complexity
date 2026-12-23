# 1022　允许任意亏格，一次压缩同时控制抬出体和下一轮的名单

2026-12-23 UTC · [曲面标记](1021_a_nested_guard_for_all_future_straight_triangles_in_a_surface_patch.md#main) · [删星计数](1020_removing_unprotected_interior_vertices_at_a_subquadratic_price.md#protect) · [保持严格峰](381_removing_lower_vertices_without_creating_tilted_maxima.md#main) · [向角追踪](997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md#main) · [English proof](#english)

<a id="main"></a>

## 1　名单可以跨轮传递

在 1020 的带边界红曲面上，保留全部几何条件，去掉分隔条件。记 $m$ 为本轮开始的三角形数，$H=1+P+\beta+z$ 包含边界边数、第一 Betti 数和指定内点数。用 $b$ 表示当前下层，$a$ 表示最初下层，$a\le b\le U$。各次都保持 $b$ 的严格峰只在原指定集内。每个当前三角形 $T$ 携带一份名单 $I_T$，包含与它有正面积交的所有**最初**三角形的 997 名单之并。置
$$
 d_T=1+\mu(I_T),\qquad L_s=\sum_T d_T^s,\qquad \bar d=L_1/m .
$$
初始时取原名单即可。若从这一轮开始的网换到新网，对新三角形 $D$ 可直接取
$$
        I'_D=\bigcup_{T\in\mathcal T(D)} I_T,                       \tag{1}
$$
$\mathcal T(D)$ 始终相对**本轮开始**的网计算。若 $D$ 与一只最初三角形有正面积交，在交内取一个避开本轮开始时所有边的内点，即证传递条件。可随时删去冗余标签，保持所需包含即可。

凡在 $D$ 上抬到仿射高度 $f$，$b\le f\le U$，新增加的正体积只会遇到 (1) 中的标签，指四面体开部计费。确实 $D$ 各角始终为最初红顶点，且 $a\le b$，所以 997 直接用于最初图，不要求中间网继续从那些凸格产生。

<a id="step"></a>

## 2　一次压缩的两个输出

**定理 1。** 存在绝对常数 $c_0>0$。只要二的幂 $k$ 满足
$$
                      2\le k\le c_0\sqrt{m/H},
$$
就能保持曲面、原边界剖分和指定集不变，把下层抬到 $b'\le U$，用 $m/(2k)\le m'\le m/k$ 只三角形。对 $1\le s\le3$ 同时有
$$
 \begin{aligned}
     L'_s=\sum_D(1+\mu(I'_D))^s
                   &\le C k^{s-1}\log^s(2k)L_s,\\
     \sum_{\sigma}(1+w_\sigma)^s
                   &\le C k^{s-1}\log^{s+1}(2k)L_s .              \tag{2}
 \end{aligned}
$$
第二行取本次 $b$ 到 $b'$ 间补切前的正体积四面体，$w_\sigma$ 为开部命中权。对 $2\le s\le3$，第二行的 $\log^{s+1}$ 可换成 $\log^s$。两条界为逐网的确定性估计。

取 1021 的标记。指定一个足够大的绝对数 $A$，使当前网规模 $q$ 满足
$$
                     q>A(H+|F_h|)
$$
时，1020 的独立星选择能移去至少 $\gamma q$ 个内点，不动标记三角形上的角，也不删峰的指定点。选出的星度数有绝对上界。这里允许把标记边两侧的高度放在一起调整。

因 $g\le\beta\le H$，用 1021 中的扩大余片版本，先把 $m/k$ 项系数取得足够小，再取该引理的 $a$ 参数足够大，最后将 $c_0$ 取得足够小。可使
$$
           A(H+|F_h|)<m/(4h)\qquad(1\le h\le k).                  \tag{3}
$$
例如除以 $m/h$ 后，$H$ 的贡献至多 $A c_0^2$，平面化的贡献至多 $A C_0 c_0$。余片放大的常数固定后，(1) 的对数仍只需 $O(\log(2k))$，这里指 1021 的质量不等式。

<a id="cost"></a>

## 3　先多保护，后少保护

依次处理 $h=2,4,\ldots,k$。本时段只保护 $F_h$。由嵌套性，其中每个三角形仍是完整的一片。用 381 同时删去独立的有界度星，直至三角形数首次不超过 $m/h$。每个时段从至多 $2m/h$ 开始，若已不超过目标就跳过。由 (3) 每次可删固定比例，故每时段只用常数次操作。在一次删星中只取独立集的适当子集，令每次三角形数减少至多一半。这不损失固定比例，因为每删一颗星只少两个三角形，且本时段需要操作时规模充分大。故每时段结束时规模至少为 $m/(2h)$。381 的联合极小化保证全程不添严格峰。

一次操作用新旧网的相交多边形剖分两个仿射面之间的柱体。每颗星度有界，故每个新三角形只负责常数个四面体。令 $D$ 为这次的新三角形。若 $D\in F_h$ 就用 $d_D$ 付费，本次这部分总 $s$ 次矩至多 $C L_s$。否则 $D$ 与 $F_h$ 没有正面积交。由 1021 和 (1)，
$$
          1+\mu(I'_D)\le\sum_{T\in\mathcal T(D)}d_T
                       \le C h\bar d\log(2k).
$$
故本时段的全部开冲突矩至多
$$
   C\left[L_s+\frac mh (h\bar d\log(2k))^s\right]
           \le C' h^{s-1}\log^s(2k)L_s ,
$$
用的是 $m\bar d^s\le L_s$。最后一张网同样可按 $h=k$ 计，包括没有改变高度的三角形。对时段求和即为 (2)。两阶段分界只共端面，低维接缝不收冲突。$\square$

**为什么不每次都并入上一小步的全部名单。** 若两只初始三角形仅在不同部位碰到同一中间三角形，逐小步取并会把一边的负担送到另一边。这里每次相对于一轮的固定起点取交。是否进入下一轮只在选好末网后决定，下一轮可以重新平面化。

<a id="english"></a>

## English proof

Use the hypotheses of Note 1020 without the separator assumption. Each triangle of the current mesh carries at least the union of the original lists of its positive-area overlaps. This is invariant under (1) by taking a generic point in each original overlap. At every intermediate step use overlaps with the mesh at the start of the whole round. By Note 997 applied to the original mesh, the actual open hits in each lifted tetrahedron are in its new triangle's list, since the corners are original and the current floor never falls below the initial floor.

Let $H$ count boundary size, first Betti number, specified peaks and one. Use Note 1021 with masses $1+\mu(I_T)$. Enlarge the patch cutoff by a constant, use a large constant in the sampling denominator, and then choose $c_0$ small. Since $g\le H$, this gives (3) whenever $2\le k\le c_0\sqrt{m/H}$. Release the nested marks at scales $2,4,\ldots,k$. The remaining marked triangles are intact. Above the target size $m/h$, the Euler and independent-set argument of Note 1020 gives a linear number of bounded-degree interior stars disjoint from the protected vertices and specified peaks. Delete a suitable subcollection by Note 381, reducing size by a fixed fraction and by at most half. Each scale takes a bounded number of steps and ends between $m/(2h)$ and $m/h$.

Each new triangle pays for boundedly many tetrahedra in one step, by overlay inside bounded stars. Protected triangles pay at most a constant times $L_s$ together. Each other triangle has new mass at most $Ch\bar d\log(2k)$ by Note 1021. There are at most $2m/h$ of them. Apply Jensen and sum over dyadic $h$ to obtain the second bound of (2), using geometric summation for $s\ge2$. Applying just the last scale estimate to the terminal lists gives the first bound. All intermediate heights are chosen jointly without creating a new strict tilted peak.
