# 595　任意样本精确分割中的短截段及开缝费用

2026-12-18 · [English proof](#english) · [样本精确分割](590_quadratic_plus_triples_exact_tetrahedral_subdivisions_for_triangles.md#main) · [凸截面](594_exponential_occupancy_of_adaptive_sample_empty_planar_cells.md#main) · [跨格公式](188_unbroken_traces_across_convex_cells.md#result)

<a id="main"></a>

## 1　同时给出开缝前后的估计

三维一般位置，$m$ 是 $n$ 张原三角形中相交的三元组数，$p=r/n$，$1\le r\le n$。先固定一个一般竖直方向。按标签独立以概率 $p$ 选 $R$。在外框内取任意四面体分割 $\mathcal Q$，其开格避开 $R$。允许看完 $R$ 和全部输入后再选分割。

对每条原边 $e$，在 $P_e$ 上登记所有其他标签 $i$ 的以下三个位置，凡不存在的略去。

* 原截段 $P_e\cap T_i$ 的两个真实端点。
* 该截段与 $e$ 的实际交点。

在开格 $C^\circ$ 内按出现数计这些位置为 $c_{C,e}$。无须 $e$ 进入本格。对任意固定 $a\ge1$，
$$
     \boxed{\displaystyle
       p\,\mathbb E\sup_{\mathcal Q}
        \sum_{e,C}(p c_{C,e})^a=O_a(r^2).}                         \tag{1}
$$
若改用任意凸多胞体分割，在左侧各项除以 $(s_{C,e}-2)^{a-1}$ 仍成立，$s_{C,e}$ 为过开格截面的边数。无开截面时整项取零。

**证明。** 每个登记点确实属于自己的真实三角形。固定 $e$ 后，开截面两两不交，没有任何一个选中的登记点能进入。对至多 $3n$ 个点用 [594 式 (5)](594_exponential_occupancy_of_adaptive_sample_empty_planar_cells.md#moments) 的同标签版本，四面体的开截面至多四边。取上确界与求和的次序按上界方向交换。在 $3n$ 条边上相加再乘 $p$ 即得。$\square$

在开缝前，每条短段用一个真实端点。在 $e$ 处开缝后，若用缝的临界位置记录端点，本格中有至少一个内端的每一条半段仍可用表中位置，一个缝端至多供两次使用。特别地，

* 对 592 式 (3) 的单格费用，短段数 $b_{C,e}\le c_{C,e}$，短段相交对数 $J_{C,e}\le c_{C,e}^2/2$；
* 对 188 式 (1) 的完整留存段 $U_e$，其每一对真交段都在同一开格内。一对段若分属不同开格便没有公共点。因此 $I(U_e)\le2\sum_C c_{C,e}^2$。

这两种费用取期望时分别为 $O(r^2)$，第二种含外乘的 $p^3$。这里不需要在 $R$ 以外加任何时钟，也不要求 $\mathcal Q$ 在减半后稳定。

<a id="criterion"></a>

## 2　两种剩余费用中取小

记 $N_C$ 为进入开格的输入数，$I_C$ 为在开格相遇的无序输入对数，$d_e$ 为原边 $e$ 进入的开格数。沿用 592 的 $a(C,e)$，它计同一截面里的全部其他真段。令
$$
 \begin{aligned}
   W_0 &=\sum_C(1+pN_C+p^2 I_C),\\
   F_1 &=p\sum_e d_e +p^2\sum_{C,e:\,e\text{ 进入 }C^\circ} a(C,e),\\
   F_2 &=p\sum_e d_e L_i(2+d_e),
 \end{aligned}                                                       \tag{2}
$$
其中 $i\ge1$ 固定，$L_i$ 如 183。则对任意上述随机选择的 $\mathcal Q$，
$$
       \tau(S,r)=O_i\left(r^2+mp^3+
             \mathbb E\left[W_0+\min(F_1,F_2)\right]\right).          \tag{3}
$$
对四面体，$d_e$ 之和至多 $3\sum_C N_C$。特别地，取 590 的分割时，$\mathbb E\#\mathcal Q=O(r^2+mp^3)$，故在 $W_0$ 内仅剩真实片数和真交线被切出的段数。

**证明。** 先固定 $R,\mathcal Q$。对每格用 167 式 (4)，短段只作一组，得到 $F_1$ 版本。另用 188 式 (1)，每个截面至多四边，$h_e\le4d_e$，得 $F_2$ 版本。四面体与真实三角形相截的多边形至多七边。$W_0$ 因而足够。两种估计可在取期望前比较，共同加上 $O(p^2\sum c+p^3\sum c^2)$，由 (1) 吸收。

若父格不在一般位置，逐格向内略缩、微动，取互不相交的闭内框，保留所有严格到访。原本没进入开格的原边、截段、真实交点或登记点不能进入新框。$P_e$ 和登记表先固定。188 的合并证明只用所选框互不相交，对这些框的并仍可用，随后逐格用有界大小的闭单形覆盖取极限。内部冲突上界与内部不交性在满维极限上保留。这也处理了父格面故意沿样本三角形放置的情形。$\square$

若把 $P_e$ 也交给分割任选，(1) 的点表就不再是抽样前固定的。本篇未作这种交换。式 (3) 未证明能选到其右侧达到手册预算的分割。

<a id="english"></a>

## English proof

Take $p=r/n$, a fixed generic vertical direction and an independent label sample $R$ of rate $p$. Allow any tetrahedral subdivision $\mathcal Q$ of the frame whose open cells miss $R$, even one chosen after seeing the entire input and the sample. For each original edge $e$, mark in its vertical plane $P_e$ the two endpoints of every other triangle's true trace and its actual crossing with $e$, when present. Write $c_{C,e}$ for the number of marks inside an open cell, counting multiplicities.

For every fixed $a\ge1$,
$$
                   p\,\mathbb E\sup_{\mathcal Q}
                     \sum_{e,C}(p c_{C,e})^a=O_a(r^2).
$$
Indeed, for fixed $e$ these are at most $3n$ fixed points with at most three per label. Each mark belongs to its triangle. The open sections are disjoint polygons missing all sampled marks and have at most four sides. Apply 594, take a separate supremum on each plane, sum over $3n$ edges and multiply by $p$. For arbitrary convex parents divide each summand by $(s_{C,e}-2)^{a-1}$ using the actual section side count, omitting empty sections.

Before slitting, each short trace uses an interior true endpoint. After slitting at $e$, a critical slit position can serve at most twice. Two intersecting traces retained in full in open cells must be in the same cell. Thus both the short-pair charge of 592 and the $p^3\sum_e I(U_e)$ term of 188 cost $O(r^2)$ in expectation.

For tetrahedra define $N_C,I_C,d_e$ as the number of triangles entering a cell, pairs intersecting inside it, and cells entered by an original edge. Let $a(C,e)$ count all other traces in the open section. With $L_i$ from 183, set
$$
 W_0=\sum_C(1+pN_C+p^2 I_C),\quad
 F_1=p\sum_e d_e+p^2\sum_{C,e:\,e\text{ enters }C^\circ}a(C,e),
 \qquad F_2=p\sum_e d_e L_i(2+d_e).
$$
Apply 167 with a single short group in each cell for $F_1$, or 188 with $h_e\le4d_e$ for $F_2$. A clipped triangle has at most seven vertices. Take the cheaper bound before averaging and absorb the common mark charges by the moment estimate. This gives (3).

For a nongeneric subdivision shrink and perturb each closed frame strictly inside its old open cell while retaining the strict visits. No new open incidence can occur for the fixed planes and marks. The merged-frame proof only needs interior disjointness. Take limits of the bounded-size coverings in each parent. For the subdivision of 590 the expected number of cells is $O(r^2+mp^3)$. The other terms of (3) still require control. The direction defining the mark lists must be fixed before sampling.
