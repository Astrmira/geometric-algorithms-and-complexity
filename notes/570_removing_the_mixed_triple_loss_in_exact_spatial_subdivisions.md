# 570　三维精确端的全部三重交只付线性费用

2026-12-18 · [English proof](#english) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [先前界](558_fixed_degree_linear_zones_and_a_smaller_spatial_subdivision_bound.md#spatial) · [扇形填充](569_linear_filling_with_no_interior_peaks_or_roof_vertices_on_a_disk.md#main)

<a id="main"></a>

## 1　一次分隔后再截扇形

取 563 的曲面、上下界和记号。真实上界局部凹，真折棱为一批在内部互不相交、两端到边界的直段，没有内端点。下界逐红三角形仿射，上界沿每条红边界边仿射，真折棱端点均为红边界顶点。记 $M$ 为红三角形数加真折棱数再加二，$X'$ 为红边横穿真折棱的次数，$s$ 为下层允许仿射倾斜的内部峰数，$\gamma$ 为总亏格，$j=\sum_U(\beta_1(U)-1)_+$。

**定理 1。** 写 $L'=\log_2(2+X'/M)$。填充费用为
$$
               \boxed{O\big(M+(s+j)L'+\gamma (L')^2\big).}       \tag{1}
$$
这里不再需要选择直链，边界顶点只收一次。

**证明。** 在 [563 第 2–3 节](563_exposing_interior_vertices_on_straight_cuts_with_a_chord_above_the_floor.md#roof) 取空直链图，
$$
 q=\min\{M,\lceil(2+L')^4\rceil\},\qquad l=\log_2(2+q),
 \qquad B=\sqrt{\gamma M}+M/\sqrt q.
$$
若 $q=M$ 则置 $B=0$。沿 $O(B)$ 条红小边分隔，得到每片至多 $q$ 只红三角形的连通片。保留各片红边界顶点与内部峰，在片内得到局部凹的中间面 $w$。两岸都取端点弦。接回后先填上层，费用为
$$
                        O\big(M+(s+j+B)(L'+l)\big).
$$
这一步用 563 的真实折棱横穿数估计，而非任意三角化产生的交点总数。

下层每片的上界变成 $w$，可能有内部顶点，已无须再满足 563 的真折棱条件。各片两图总规模合计 $O(M)$，逐片为 $O(q)$。切口只复制边界，$w$ 的内部顶点合计至多 $s$，下层仍在内部的峰也至多 $s$。[563 式 (4)](563_exposing_interior_vertices_on_straight_cuts_with_a_chord_above_the_floor.md#lower) 给超额同调秩合计至多 $j+O(B)$。逐片应用 569，费用为
$$
                        O\big(M+(s+j+B)l^2\big).
$$
由 $l+l^2=O(L')$ 和 $B L'=O(M+\gamma(L')^2)$ 得到 (1)。$\square$

<a id="spatial"></a>

## 2　一般位置下不再按混合三重交数计费

取固定的竖直方向与原边次序，三维 $n$ 张一般位置三角形有 $m$ 个三重交。用 $\tau_0$ 表示 [151](151_handbook47_cuttings_and_exact_subdivisions.md) 中开内部避开全部输入所需的四面体最少数。现在 $X$ 表示 190 的两端普通横穿总数。写
$$
 N=1+n^2+m,\quad A=2+X/N,\quad L=\log_2(4+X/N).
$$
在 540–542 的任一深度 $k$，用 $E$ 计遗漏的普通横穿，用 $D=B_k+v_*$ 计 [559](559_passive_plane_cuts_do_not_increase_total_branching_on_active_plates.md#spatial) 的活跃板费用。

**定理 2。** 有
$$
                  \boxed{\tau_0=O(N+E+D L^2).}                    \tag{2}
$$

**证明。** 取 [560](560_a_straight_subsurface_with_no_internal_fold_vertices_and_few_branches.md#main) 的两端区域，保留所有桥。按 [565 第 2–4 节](565_a_spatial_cutting_criterion_from_chains_in_the_original_wall_diagram.md#lift) 作永久与临时指定、重画等高区。无需指定任何选中直链。写 $M_0=N+E$。中间体积已付 $O(M_0)$，其余每一端符合本篇定理 1，而且
$$
 \begin{aligned}
     M&=O(M_0),& X'&=O(M_0 A^6),\\
     s&=O(1+n+N/A^2),& \gamma&\le j=O(D).
 \end{aligned}
$$
这里 $M$ 已含全部 $O(D+t)$ 条标记段，$t\le m$ 为所选叶室中的混合三重交数。它们对 $j$ 的贡献由 559–560 的分叉估计控制。由 $L'=O(L+\log_2(1+M_0/M))$ 及 $s+j+\gamma=O(M)$，在 (1) 中统一改用 $L$ 只需额外 $O(M_0)$。又 $sL=O(N)$，因为 $L=O(\log(2+n))$ 且 $L/A^2=O(1)$。相加即得 (2)。$\square$

<a id="all"></a>

## 3　任意输入的界

令 $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$，$L_n=1+\log_2(2+\mathcal A(n))$。

**推论 3。** 三维零冲突分割满足
$$
                  \boxed{\tau_0=O(m+n^2\mathcal A(L_n)).}         \tag{3}
$$

**证明。** 在一般位置由 [541](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#sum) 有 $D=O(B_k+m^{1-\eta}B_k^\eta)$，$B_k=(1+k)^2 2^{-k}n^2$，其中 $0<\eta<1$ 为绝对常数。取 $k=\lceil (8/\eta)\log_2(2+L)\rceil$，即有 $D L^2=O(N)$。由 [543 的分组估计](543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#degree) 和 [557](557_linear_inner_zones_of_circles_and_convex_graphs_with_bounded_curvature_ratio.md#main)，$E=O(n^2\mathcal A(L))$，这里 $c_1^k$ 只为 $2+L$ 的固定次幂。于是 (2) 给出 $O(m+n^2\mathcal A(L))$。用 $X=O(n^2\mathcal A(n))$ 及 [151 的扰动极限](151_handbook47_cuttings_and_exact_subdivisions.md#survival) 即得 (3)。$\square$

与 558 式 (3) 比较，原有的 $m W_n$ 项已经去除，特别是 $m\ge n^2\mathcal A(L_n)$ 时有 $O(m)$。当 $m=0$ 时此处只恢复 558 的界。若能在上述深度使 $E=O(N)$，(2) 就给出三维精确端目标。目前一般输入还有分组合并损失，三维任意冲突预算和更高维数也仍需各自的论证。

<a id="english"></a>

## English proof

**Local filling.** Use the setting of Note 563. All genuine creases of the locally concave roof are internally disjoint straight segments with both endpoints on the boundary. These endpoints are boundary vertices in the red floor triangulation, and the roof is affine on each red boundary edge. Write $M$ for two plus the number of red triangles and the number of genuine creases, $X'$ for proper crossings of red edges with these creases, $s$ for the number of interior floor peaks allowing an affine tilt, $\gamma$ for total genus, and $j=\sum_U(\beta_1(U)-1)_+$. Set $L'=\log_2(2+X'/M)$. The filling cost is
$$
                    O\big(M+(s+j)L'+\gamma(L')^2\big).
$$

Use the upper part of the proof of Note 563 with no chosen chains. Take $q=\min\{M,\lceil(2+L')^4\rceil\}$, $l=\log_2(2+q)$ and $B=\sqrt{\gamma M}+M/\sqrt q$, taking $B=0$ if $q=M$. Partition into connected pieces of at most $q$ red triangles by slitting $O(B)$ red edges. The intermediate roof retains the red boundary vertices of each piece and the interior peaks there. Both banks take the same endpoint chord. On regluing, the upper layer costs $O(M+(s+j+B)(L'+l))$ by Note 563, Sections 2–3, using crossings with genuine creases.

In the lower layer there may now be interior roof vertices. There are at most $s$ in total, and at most $s$ interior floor peaks. Total excess homology is at most $j+O(B)$ by Note 563, equation (4). Both triangulations together have size $O(M)$ over all pieces and $O(q)$ per piece. Apply Note 569 in each piece, for $O(M+(s+j+B)l^2)$ overall. Now $l+l^2=O(L')$ and $B L'=O(M+\gamma(L')^2)$, proving the local bound.

**Spatial consequence.** Let $\tau_0$ be the minimum size of a subdivision of three-space into tetrahedra with open interiors disjoint from all $n$ input triangles. Let $m$ count intersecting triples. In general position put $N=1+n^2+m$, $A=2+X/N$ and $L=\log_2(4+X/N)$, using the ordinary switches at both ends from Note 190. For any depth $k$ in Notes 540–542 let $E$ be the number of omitted switches and $D=B_k+v_*$ the active-plate charge of Note 559. Then
$$
                         \tau_0=O(N+E+D L^2).
$$
Indeed use the two subsurfaces of Note 560, retaining every bridge. Make the height prescriptions and redraw the zero-thickness regions as in Note 565, Sections 2–4, with no chosen chains. With $M_0=N+E$, the middle volume costs $O(M_0)$. At either end the local hypotheses hold with
$$
     M=O(M_0),\quad X'=O(M_0 A^6),\quad
     s=O(1+n+N/A^2),\qquad \gamma\le j=O(D).
$$
The $O(D+t)$ marked segments are included in $M$ with $t\le m$. Only the branching estimate of Notes 559–560 is needed for $j$. Since $L'=O(L+\log_2(1+M_0/M))$ and $s+j+\gamma=O(M)$, replacing $L'$ by $L$ in the bound costs an additional $O(M_0)$. Also $sL=O(N)$. This proves the estimate.

**Unrestricted input.** Put $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$ and $L_n=1+\log_2(2+\mathcal A(n))$. The result is
$$
                   \boxed{\tau_0=O(m+n^2\mathcal A(L_n)).}
$$
By Note 541, $D=O(B_k+m^{1-\eta}B_k^\eta)$ with $B_k=(1+k)^2 2^{-k}n^2$ and absolute $0<\eta<1$. Choose $k=\lceil (8/\eta)\log_2(2+L)\rceil$ to obtain $DL^2=O(N)$. Notes 543 and 557 give $E=O(n^2\mathcal A(L))$ since the group parameter is at most a fixed power of $2+L$. Finally $X=O(n^2\mathcal A(n))$, and the limiting argument of Note 151 transfers the bound to all inputs. $\square$

The mixed triples no longer carry an iterated logarithm. When $m=0$ this recovers Note 558. The cost of combining groups remains, as do the issues of arbitrary conflict budgets and higher dimensions in Handbook Problem 7.
