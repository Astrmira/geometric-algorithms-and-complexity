# 1889　任意两份分离画法的普通格碰撞，严格越过三次幂门槛

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [联合熵](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) · [分层保留](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#masks) · [频带](1888_frequency_bounds_for_smoothed_line_integrals_in_two_drawings.md#main) · [画法计数](1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#main) · [有限核验](../experiments/handbook_20261223/paired_strips_and_frequency_bands.py) · [English proof](#english)

<a id="main"></a>

## 1　每份画法只选一次标号

取 [1887 第 1、2 节](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#main) 的图、画法表及每份画法各自的 $k_m$ 层合格标号。取原均匀旗在一端的边缘。每次取两份不同画法，令 $\rho$ 为这个边缘在两份最高层合格集交上的限制，**不再按这对画法删除任何例外**。记 $r=m^{-a/e}$，取两份的成对普通格 $D$。实份用 $e=1$，复份用 $e=2$。

**定理。** 固定 $0<a<1/2$，存在 $\epsilon>0$，在所给序列中一致地对两端及每一对不同画法都有
$$
                  \boxed{\qquad\sum_D\rho(D)^2
                                     \le m^{-3a-\epsilon} .\qquad} \tag{1}
$$
在任一份画法的单独合格集上，单份的相应界为 $m^{-2a+o(1)}$。这允许同时选任意有限多份画法。每份的损失为 $o(1)$，无需保证所有合格集的总交仍大。

由 [1867](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#main) 已知两格联合的 Shannon 熵为 $(4a+o(1))\log m$。单凭这种熵结论，少量大格仍可能主导碰撞。(1) 给出二阶 Rényi 熵超过 $(3a+\epsilon/2)\log m$，这里将 $\rho$ 除以其总质量。所需的三个幂来自下一篇的矩阵估计。

<a id="scale"></a>

## 2　相邻两层的整条曲线

反设有一列违规的画法对，某端碰撞至少 $m^{-3a-o(1)}$。在每一层 $j$ 对这对画法取合格集的交，以 $\rho_j$ 表示该端原边缘的限制。对 $0\le u\le a$，用两份射影距离的最大值定义
$$
      B_j(u)=\log_m\left(m^{4u}\iint
          \mathbf1_{\{d(z,z')\le m^{-u/e}\}}\,
                          d\rho_j(z)\,d\rho_j(z')\right).
$$
两端分别定义。与 [1888 第 1 节](1888_frequency_bounds_for_smoothed_line_integrals_in_two_drawings.md#main) 同样的覆盖比较表明，固定倍的半径只影响 $O(1/\log m)$。在有界坐标片上的任何限制测度，其对应的欧氏碰撞量也由这个量的真数乘常数控制。

层号增加时 $B_j$ 不增。$B_j(0)=o(1)$，对 $u\le v$，
$$
             -O(1/\log m)\le B_j(v)-B_j(u)\le 4(v-u).
$$
左边因一个半径 $m^{-u/e}$ 的格至多分到 $C m^{4(v-u)}$ 个细格，作 Cauchy 即可。所有层均有一致界。因 $k_m\to\infty$，可以取 $1\le j<k_m$，使第 $j,j+1$ 两层的曲线在两端分别相差 $o(1)$，对全区间一致。先在固定有限网上把层差对 $j$ 求和，再令网加密得足够慢即可。

过子列，使两端都一致收敛，分别取两端极限的逐点较大值 $B(u)$。这是连续非降函数，$B(0)=0$，且 $B(a)\ge a$，因为第 $j+1$ 层还包含最后的违规集合。令
$$
                  c=\min\{u:B(u)=B(a)\}>0 .
$$
则 $B(c)\ge c$。取达到 $B(c)$ 的一端，设为线侧，以下用第 $j+1$ 层的线和第 $j$ 层的点。点侧达到时以对偶平面作相同证明。

<a id="st"></a>

## 3　从线格质量到两条带

取半径 $t=m^{-c/e}$ 的线对格，某一格的线质量为 $p$。用 $q$ 记第 $j$ 层在两份中均落入对应中心线的 $Ct$ 带的点质量。所选线至少有 $4/5$ 的邻居可计入 $q$，因为关联误差为 $m^{-\omega(1)}$。由原图的遗传矩形界，及标号、旗的质量尺度，
$$
         p\le m^{o(1)}\big((pq)^{2/3}+m^{-1}(p+q)\big).
$$
吸收 $m^{-1+o(1)}p$，并用 $m^{-1}q\le q^2+m^{-2}$，得
$$
                          p\le m^{o(1)}(q^2+m^{-2}).               \tag{2}
$$
这一步允许带内标号极少。全体格有 $O(m^{4c})$ 个，$m^{4c}\sum p^2=m^{B(c)+o(1)}$，而 (2) 末项对这个量的贡献至多 $m^{8c-4+o(1)}=o(1)$。

在每份中可以用固定有限个有界仿射坐标片，使每对近关联的点与线在某一片中都在有界集内，线有式 $y=sx+b$。确实每个精确旗都可如此选片，取略小的开邻域，由旗空间紧性得到有限个，再取充分小的管邻域。坐标变换和局部逆的导数在所用紧集上一致有界。对两份独立选片，把 $q$ 以上述片中的带质量之和控制，各片只取点边缘的限制。在线参数中心的一个半径 $c_0t$ 的球内，所有这些带中的点都有 $|y-sx-b|\le C't$。故第 1888 篇的 $R_t\otimes R_t$ 在球内处处至少为该片带质量乘 $c_1t^{-2e}$。这些球在固定片内重叠有界，体积为常数乘 $t^{4e}$。取四次方积分并用 (2)，在某个固定片上得到
$$
                       \|(R_t\otimes R_t)\rho_j\|_4^4
                                     \ge m^{B(c)-o(1)}.             \tag{3}
$$
这里 $\rho_j$ 指点端在该片的限制。可以先把 $t$ 取到上邻二进尺度，格和算子仍用同一尺度，以上证明完全相同。

## 4　最早达到最大值的尺度

把 (3) 中两个算子各自写为 $R_1$ 加上二进差的和。共有 $O((1+\log m)^2)$ 项。由四范数的三角不等式，某一项仍满足 (3) 的指数下界。因 $B(c)>0$，由 [1888 第 2 节](1888_frequency_bounds_for_smoothed_line_integrals_in_two_drawings.md#level) 可排除含有 $R_1$ 的项。过子列并交换两份，余项的两尺度可以写成
$$
             m^{-u/e+o(1)},\quad m^{-w/e+o(1)},\qquad
                          0\le w\le u\le c .
$$
上一层的点碰撞归一化以后至多 $m^{B(u)+o(1)}$，包括尺度的次幂偏差。由 1888 式 (2) 必须
$$
                        B(c)\le B(u)-u+w\le B(u)\le B(c).
$$
由 $c$ 的最早性，$u=w=c$。但在这个位置 $B(c)\ge c$，且第 $j$ 层点已在第一层合格。1888 第 2 节在同尺度给出的严格节省与 (3) 矛盾。这就证明了 (1)。$\square$

---

<a id="english"></a>
# A strict improvement over the cubic threshold for ordinary cell collisions

## 1. Selecting labels once per drawing

Use the graph, list and level $k_m$ good labels chosen separately for each drawing in [Note 1887, Sections 1–2](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#english). On either side take the marginal of the original uniform flag. For two distinct drawings restrict this marginal to the intersection of their last good sets, obtaining $\rho$. **No further pair-dependent exceptions are removed.** Write $r=m^{-a/e}$ and let $D$ run over pairs of ordinary cells, with $e=1$ for real and $e=2$ for complex drawings.

**Theorem.** For fixed $0<a<1/2$ there is $\epsilon>0$ such that along the given sequence, uniformly on both sides and over pairs of distinct drawings,
$$
                  \boxed{\qquad\sum_D\rho(D)^2
                                     \le m^{-3a-\epsilon} .\qquad} \tag{1}
$$
The one-drawing bound on the individual good set is $m^{-2a+o(1)}$. There may be arbitrarily many drawings in a finite list. Each loses $o(1)$ mass, with no need for a large intersection over the entire list.

By [Note 1867](1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#english) the joint Shannon entropy of the two cells is $(4a+o(1))\log m$. Such entropy alone permits a few large cells to dominate collisions. After normalizing $\rho$ by its mass, (1) gives order-two Rényi entropy greater than $(3a+\epsilon/2)\log m$. The cubic threshold comes from the matrix estimate in the next note.

## 2. Two adjacent levels on the whole interval of scales

Suppose some sequence of pairs has collisions at least $m^{-3a-o(1)}$ on one side. At level $j$ intersect the good sets of these two drawings and denote the restricted original marginal by $\rho_j$. For $0\le u\le a$, using maximum projective distance on the product, put
$$
      B_j(u)=\log_m\left(m^{4u}\iint
          \mathbf1_{\{d(z,z')\le m^{-u/e}\}}\,
                          d\rho_j(z)\,d\rho_j(z')\right).
$$
Use this definition on each side. By the covering comparison in [Note 1888, Section 1](1888_frequency_bounds_for_smoothed_line_integrals_in_two_drawings.md#english), a constant factor in radius changes this by $O(1/\log m)$. For every restriction to a bounded coordinate chart, its Euclidean normalized collision quantity is at most a constant times the argument of this logarithm.

The functions are nonincreasing in the level $j$. We have $B_j(0)=o(1)$ and for $u\le v$
$$
             -O(1/\log m)\le B_j(v)-B_j(u)\le 4(v-u).
$$
For the lower bound a radius $m^{-u/e}$ cell meets at most $C m^{4(v-u)}$ finer cells. Apply Cauchy. The bounds are uniform in the levels. Since $k_m\to\infty$, choose $1\le j<k_m$ so the level $j$ and $j+1$ functions differ by $o(1)$ uniformly on the interval on both sides. Sum the level differences over $j$ first on a fixed finite grid, then refine the grid slowly.

Pass to a subsequence with uniform convergence on each side. Let $B(u)$ be the pointwise maximum of the two limits. It is continuous and nondecreasing, with $B(0)=0$ and $B(a)\ge a$ because level $j+1$ still contains the offending final set. Put
$$
                  c=\min\{u:B(u)=B(a)\}>0 .
$$
Then $B(c)\ge c$. Take a side attaining $B(c)$, say the lines. We use lines at level $j+1$ and points at level $j$. If the point side attains it, work in the dual plane.

## 3. From line cell mass to paired strips

Take paired line cells of radius $t=m^{-c/e}$, with $p$ the mass of one cell. Let $q$ be the point mass at level $j$ in both strips of width $Ct$ about the center lines. At least $4/5$ of the neighbors of each selected line count in $q$, as incidence errors are $m^{-\omega(1)}$. The hereditary rectangle bound of the original graph and the label and flag mass scales give
$$
         p\le m^{o(1)}\big((pq)^{2/3}+m^{-1}(p+q)\big).
$$
Absorb $m^{-1+o(1)}p$ and use $m^{-1}q\le q^2+m^{-2}$ to get
$$
                          p\le m^{o(1)}(q^2+m^{-2}).               \tag{2}
$$
This works even for sparse strips. There are $O(m^{4c})$ cells, $m^{4c}\sum p^2=m^{B(c)+o(1)}$, and the last term of (2) contributes at most $m^{8c-4+o(1)}=o(1)$ to this quantity.

In each copy a fixed finite collection of bounded affine charts suffices so that any nearly incident point and line lie together in bounded regions of some chart, with line equation $y=sx+b$. Indeed, choose such neighborhoods for exact flags and take slightly smaller open neighborhoods. Compactness gives a finite cover and then a sufficiently small tubular neighborhood. Coordinate changes and local inverses have uniformly bounded derivatives on the compact sets used. Choose charts independently, bounding $q$ by a sum over pairs of charts using only restrictions of the point measure. In a ball of radius $c_0t$ around the line parameters, points of the respective strips still have $|y-sx-b|\le C't$. Thus $R_t\otimes R_t$ from Note 1888 on that ball dominates the strip mass in the chart times $c_1t^{-2e}$. The balls have bounded overlap within each chart and volume comparable to $t^{4e}$. Integrating fourth powers and using (2) gives on some fixed chart
$$
                       \|(R_t\otimes R_t)\rho_j\|_4^4
                                     \ge m^{B(c)-o(1)}.             \tag{3}
$$
Here $\rho_j$ denotes the restricted point measure. One can take $t$ at the next larger dyadic scale from the start, using this scale throughout the cell and integral estimates.

## 4. The first scale attaining the maximum

Write each operator in (3) as $R_1$ plus a sum of dyadic differences. There are $O((1+\log m)^2)$ terms. The triangle inequality in $L^4$ yields a term still satisfying the exponent lower bound in (3). As $B(c)>0$, [Note 1888, Section 2](1888_frequency_bounds_for_smoothed_line_integrals_in_two_drawings.md#english) excludes the terms involving $R_1$. After passing to a subsequence and interchanging the drawings, write the two scales of the surviving term as
$$
             m^{-u/e+o(1)},\quad m^{-w/e+o(1)},\qquad
                          0\le w\le u\le c .
$$
The normalized point collision quantity at the preceding level is at most $m^{B(u)+o(1)}$, allowing the subpower change of scale. By Note 1888, (2), necessarily
$$
                        B(c)\le B(u)-u+w\le B(u)\le B(c).
$$
By the choice of the first scale, $u=w=c$. Here $B(c)\ge c$ and the points at level $j$ are good at level one. The strict saving at equal scales in Note 1888, Section 2, contradicts (3). This proves (1). $\square$
