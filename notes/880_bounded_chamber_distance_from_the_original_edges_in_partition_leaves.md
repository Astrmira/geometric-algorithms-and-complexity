# 880　允许跨过固定张数的活跃板，原边附近的三重交仍少

2026-12-19 · [English proof](#english) · [树](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#shrink) · [边界腔室估计](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#main) · [室外点](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#trapped) · [直接墙的抽样](879_localizing_filled_direct_walls_after_two_colour_sampling.md#main)

<a id="main"></a>

## 1　把边界和原边一起作为起点

沿用 879 的 $L,R,u,k$ 及其叶室。各室的活跃标签按 $L$ 取，允许在其中任取一批真面作板，逐室不必相同。用 541 的约定，板为
$$
                   P_i=\overline{\operatorname{relint}(T_i)\cap C}.
$$
在整个三维空间中取这些闭板的补域分支称为腔室。在板的相对内部、避开其他板处过一次面可以换到另一只腔室，按这项邻接取图距离。标记以下腔室，距离从零算。

* 无界的，或闭包遇到任一所用板相对边界的。
* 闭包不全在 $C$ 内的。
* 闭包遇到 $C$ 内任一 $L$ 原边的，边的主人不必用作板。

在一只室内数距离至多 $h$ 的腔室闭包上的不同板三重交，逐室相加得 $V_h$。记全部所用板三重交合计为 $v$，$B_k=(1+k)^2 2^{-k}u^2$。每个所用三重交都在室开部，所以 $v\le m_R$，后者为 $R$ 中的三重交数。

**定理 1。** 取 541 的 $0<\eta<1$。对每个整数 $h\ge0$ 有
$$
       V_h\le C_h v^{\,1-\eta^{h+1}} B_k^{\,\eta^{h+1}} .             \tag{1}
$$
板的选择无须独立。标记时还可任加总计 $O(B_k)$ 只腔室。

<a id="marks"></a>

## 2　额外标记的总数

**证明。** 无板的室略去。第一项已包含在 541 的边界腔室中。第二项中其余的每室 $O(k)$ 只，见 541 第 2 节。第三项只需看活跃标签的原边。每条这样的边与室的交有 $O(1+k)$ 个区间，理由同 540 第 4 节。边本身所属板在此出现时已算入第一项。否则沿边遇到别的板至多 $s_C$ 次。相遇处只有有界条局部入射，开间隙各在一只腔室内。所以每室另有至多
$$
                         O((1+k)s_C+s_C^2)
$$
条标记。由 540 的平方和，这两项与 541 式 (4) 的总量之和为 $O(B_k)$。用 541 式 (2) 并按室作 Hölder，得 $h=0$。

<a id="step"></a>

## 3　只用新腔室的一个面

从第 $h$ 层走到第 $h+1$ 层。每只新到腔室有界且闭包避开全部板边界，故为开凸多胞体。它有一面接触前一层的腔室。该面的相对内部全邻接同一只对岸腔室。事实上沿面内部没有其他板，若有横穿则相应开半邻域会遇板，若有板终止则闭包会遇板边界。这也给出对岸沿整面内部的连通。取这面的任一顶点，必是三重交且在前一层腔室的闭包上。每个顶点邻接至多八只新腔室。

因此可以把距离一至 $h+1$ 的全部腔室作为额外标记，数目合计至多 $8V_h$。再用一次 541，得到
$$
                  V_{h+1}\le C v^{1-\eta}(B_k+V_h)^\eta .             \tag{2}
$$
若 $0<v\le B_k$，用 $V_j\le v$ 即可。若 $v>B_k$，把 (1) 代回 (2)，利用 $B_k\le v^{1-\eta^{h+1}}B_k^{\eta^{h+1}}$ 完成归纳。零的情形直接成立。$\square$

我们只要固定 $h$。逐层的指数按 $\eta^{h+1}$ 下降，不能从此得到对任意远的腔室同样的衰减。

<a id="english"></a>

## English proof

In each leaf $C$ of 879 use any subset of its active real labels as closed plates $P_i=\overline{\operatorname{relint}(T_i)\cap C}$ as in 541. Chambers are the components of their complement in space. Adjacency crosses one plate in its relative interior away from all others. Mark every unbounded chamber, every chamber whose closure meets any plate boundary, every chamber whose closure is not contained in $C$, and every chamber whose closure meets an original edge of $L$ in $C$. The owner of the edge need not be a plate. A further $O(B_k)$ marks in total are allowed, where $B_k=(1+k)^2 2^{-k}u^2$.

Let $V_h$ count distinct plate triple points on closures of chambers at graph distance at most $h$ from marks, summed over leaves. The total number $v$ of plate triple points is at most $m_R$, since the points lie in open leaves. With $\eta$ from 541,
$$
                       V_h\le C_h v^{1-\eta^{h+1}}B_k^{\eta^{h+1}}.
$$
Omit leaves without plates. Beyond the boundary chambers, closures escaping the leaf cost $O(k)$ marks per leaf by 541 §2. Only edges of active labels meet the leaf. Each lies in the leaf in $O(1+k)$ intervals by the line argument of 540 §4. If the owner is used, the corresponding contacts are boundary contacts. Otherwise at most $s_C$ other plates cross the edge with bounded local incidence. Thus these marks cost $O((1+k)s_C+s_C^2)$ per leaf. Together with 541 (4) the total is $O(B_k)$. Apply 541 (2) and Hölder for $h=0$.

Every newly reached chamber is a bounded open convex polytope avoiding all plate boundaries even on its closure. A facet facing the previous layer has the same opposite chamber along its relative interior. Another plate crossing there would enter the polytope and a terminating plate would give a boundary contact. Any vertex of this facet is a triple point on the previous chamber's closure. It is incident to at most eight chambers. Consequently the whole set at distances one through $h+1$ can be marked with at most $8V_h$ additional marks. Reapplying 541 gives
$$
                         V_{h+1}\le C v^{1-\eta}(B_k+V_h)^\eta.
$$
If $v\le B_k$ use $V_j\le v$. Otherwise substitution gives the claimed induction. The exponent is for fixed distance.
