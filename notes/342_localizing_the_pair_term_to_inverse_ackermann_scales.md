# 342　三维精确切割，相交对的对数只需看到反 Ackermann 尺度

2026-12-17 · [English proof](#english) · [相交对参数](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#main) · [两端独立切开](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) · [先切大图](341_separating_the_full_overlay_before_filling.md#main) · [三重交加法项](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact)

<a id="main"></a>

## 1　三种几何量

给 $n\ge1$ 张三维闭三角形。实际相交对数为 $I$，真实三重交数为 $m$，记 $R=1+n^2$，$N=R+m$。$\tau_0$ 仍数全空间、内部两两不交、开内部不遇任何输入的单形分割。置
$$
                  A=2+\alpha(n+2),\qquad
                  L=\log_2 A,\quad W=1+\log^* A .
$$

**定理 1。** 任意输入有
$$
            \boxed{\displaystyle
            \tau_0=O\left(N+ W\sqrt{I R A}\right).}             \tag{1}
$$
在一般位置下，对任一一般竖直方向，以 $\gamma$ 记上下两张完整图册的总亏格，更细地有
$$
            \boxed{\displaystyle
            \tau_0=O\left(N+I L+W\sqrt{\gamma R A}\right).}    \tag{2}
$$
在 (2) 中也可以改用 $A=2+X/N$ 并相应重算 $L,W$，$X$ 为 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的同侧换面点数。此时根号内先用 $N$ 代替 $R$。若只处理边界腔室的图册，$\gamma$ 也可以只数其保留分支。

特别地，以下每一项都足以达到精确端的 $O(N)$。

- $I=O(R/(A W^2))$，允许有把手。
- $I=O(N/L)$ 且 $\gamma=O(N^2/(R A W^2))$。当两张图册均无把手时只需前一条件。
- $m\gtrsim R L$。这一项直接用 309。

第一项放宽了 [339](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#main) 的相交对门槛。更一般地，(1) 给充分条件 $I R A W^2=O(N^2)$。此处不要求同侧换面总次数线性。若 $I,\gamma$ 都有二次量级而 $m=O(R)$，仍应与 309 的 $O(N+R L)$ 取小，尚未消掉一般情形的 $L$。

<a id="proof"></a>

## 2　只用反 Ackermann 大小的片作递归

先用一般位置。按 [339 §3](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#assembly) 只在边界腔室中用完整格，其他腔室费用 $O(m)$。执行 335 的有序插值。以下估计两张图合计的量。原格边数 $O(N)$，内部严格极大点数 $O(n)$，第一同调维数至多 $4I$，内在屋面规模
$$
                   H=O(1+n+I+m_\partial) .
$$
撤去格内插值的对角线，仅用格边与真屋面叠加。严格在格内部的屋面折点、沿格边的特殊点、边界和所有非横穿的接头都由 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 与 [191](191_gluing_caps_after_shortening_vertical_walls.md#sides) 的计数支付，普通横穿只来自同侧换面。每个格内的仿射片为凸集，故可补三角化，得到完整交叠
$$
                    F=O(N+X),\qquad X=O(R\alpha(n+2)).         \tag{3}
$$
后一项见 [166](166_three_stage_cutting_with_ordered_vertical_gaps.md#zone) 的单面界。对 $A=2+X/N$ 或 $A=2+\alpha(n+2)$ 均有 $F=O(NA)$。

取 $q=\lceil A^8\rceil$。由 [341](341_separating_the_full_overlay_before_filling.md#main)
$$
 \begin{aligned}
     D&=O(\sqrt{\gamma F}+N/A^3),\qquad F/q=O(N/A^7),\\
     \tau_0&=O\left(N+(H+D)W+
            (n+I+N/A^7+\sqrt{\gamma(N+D)})L\right).            \tag{4}
 \end{aligned}
$$
两端切口可以在投影里交叉。实际拼合只需在每个旧格内取一次凸体，由 340 保证。每个小片用的剖分规模是 $O(q^2)$，所以这里取 $L$ 而非 $\log N$。

<a id="estimate"></a>

## 3　参数求和

由 [338](338_stopping_chambers_by_actual_lower_multiplicities.md#main) 及 339 的加权算术几何平均，$H W=O(N+I L)$。确实对固定 $c$ 有 $W^c=O_c(L)$，且 $nL=O(N)$。再用 $\gamma\le 2I\le R$，
$$
             \sqrt{\gamma(N+D)}\,L
       =O\left(\sqrt{\gamma N}\,(1+A^{1/4})L\right)
       =O(\sqrt{\gamma NA}).
$$
这已给 (2) 采用实际 $X$ 并在根号内用 $N$ 的版本。

现在取 $A=2+\alpha(n+2)$。要把根号中的 $N$ 换为 $R$，不能直接把 $m$ 忽略。由 (3) 保留
$$
       D=O\left(\sqrt{\gamma R A}+\sqrt{\gamma m}+N/A^3\right).
$$
其中 $W\sqrt{\gamma m}=O(m+\gamma W^2)=O(N+I L)$。在 (4) 的另一根号中，
$$
 \begin{aligned}
       L\sqrt{\gamma N}&\le L\sqrt{\gamma R}+L\sqrt{\gamma m},\\
       L\sqrt{\gamma D}&=O\left(L\sqrt{\gamma N}
                     +L\gamma^{3/4}(R A)^{1/4}\right).
 \end{aligned}
$$
由 $L\sqrt{\gamma m}\le (m+\gamma L^2)/2$，且 $\gamma L^2=O(\sqrt{\gamma R A})$，两行都为 $O(N+\sqrt{\gamma R A})$。这里用 $L=O(A^{1/4})$。得 (2)。用 $\gamma\le 2I$ 和 $I L=O(\sqrt{I R A})$ 得 (1)。对退化输入按 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) 保持空二元组、空三元组取极限。$\square$

**余下问题。** 若一般位置零冲突分割与 $N$ 的比值无界并沿一列趋于无穷，必有
$$
           \frac{I R A W^2}{N^2}\longrightarrow\infty ,
       \qquad
           \frac{I L+W\sqrt{\gamma R A}}{N}\longrightarrow\infty
$$
对任意一般方向成立。以上均为必要条件。没有证明这样的输入存在，也没有把本构造用于 $n/r$ 无界的抽样冲突门槛。

<a id="english"></a>

## English proof

**Theorem.** For $n\ge1$ labeled closed triangles in space with $I$ intersecting pairs and $m$ intersecting triples write $R=1+n^2$, $N=R+m$, $A=2+\alpha(n+2)$, $L=\log_2 A$, $W=1+\log^* A$. For the minimum size of a full-space subdivision into interior-disjoint simplices whose open interiors avoid all inputs,
$$
               \tau_0=O\left(N+W\sqrt{I R A}\right).
$$
In general position, let $\gamma$ be the combined genus of the two full atlases, or just their components in boundary chambers. Then
$$
               \tau_0=O\left(N+I L+W\sqrt{\gamma R A}\right).
$$
The latter bound also holds with $A=2+X/N$, $L,W$ recomputed and $R$ under the radical replaced by $N$, using the actual same-side switches of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result).

In particular $I=O(R/(A W^2))$ suffices for $O(N)$ with arbitrary genus. If $\gamma=0$, then $I=O(N/L)$ suffices. For dense pairs and many handles still take the minimum with $O(N+R L)$ from [309](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact).

**Proof.** Use the boundary chamber restriction of [339 §3](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#assembly) and the simultaneous interpolation of 335. Original polygon sides number $O(N)$, the strict interior maxima $O(n)$, total first Betti number at most $4I$, and the intrinsic roofs have size $H=O(1+n+I+m_\partial)$. Discard interpolation diagonals. Overlay the actual polygon sides with the true roof pieces. By 190 and 191 all special incidences cost $O(N)$, and ordinary crossings come from same-side switches. Each affine region within a polygon is convex. Triangulation and the single-face bound of [166](166_three_stage_cutting_with_ordered_vertical_gaps.md#zone) give
$$
                 F=O(N+X),\qquad X=O(R\alpha(n+2)).
$$
For either choice of $A$ this implies $F=O(NA)$. Use $q=\lceil A^8\rceil$ in [341](341_separating_the_full_overlay_before_filling.md#main) to get
$$
 \begin{aligned}
 D&=O(\sqrt{\gamma F}+N/A^3),\\
 \tau_0&=O\left(N+(H+D)W+
             (n+I+N/A^7+\sqrt{\gamma(N+D)})L\right).
 \end{aligned}
$$
The two systems of cuts need no common refinement by 340. Each group has meshes of size $O(q^2)$, accounting for the logarithm of $A$.

By [338](338_stopping_chambers_by_actual_lower_multiplicities.md#main) and weighted arithmetic-geometric mean as in 339, $HW=O(N+I L)$ since $W^c=O_c(L)$ for every fixed $c$ and $nL=O(N)$. Also $\gamma\le 2I\le R$ implies
$$
       L\sqrt{\gamma(N+D)}=O\left(L\sqrt{\gamma N}(1+A^{1/4})\right)
                           =O(\sqrt{\gamma N A}).
$$
This gives the actual-switch version.

For $A=2+\alpha(n+2)$ retain $D=O(\sqrt{\gamma R A}+\sqrt{\gamma m}+N/A^3)$. Then $W\sqrt{\gamma m}=O(m+\gamma W^2)=O(N+I L)$. Since $\gamma\le R$, we also have
$$
 L\sqrt{\gamma(N+D)}
   =O\left(L\sqrt{\gamma R}+L\sqrt{\gamma m}
                            +L\gamma^{3/4}(R A)^{1/4}\right)
   =O(N+\sqrt{\gamma R A}).
$$
Here $2L\sqrt{\gamma m}\le m+\gamma L^2$ and $L=O(A^{1/4})$. This proves the genus bound. Use $\gamma\le2I$ and $I L=O(\sqrt{I R A})$ and then take the limit of [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) while preserving all empty pairs and triples. $\square$

No stability under sampling for unbounded $n/r$ is asserted.
