# 661　以稀疏插值去掉原边负担与屋面大小的乘积

2026-12-19 · [English proof](#english) · [局部切割](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local) · [权重](631_the_middle_cutting_can_avoid_all_marked_triangles.md#copies) · [高面数项](636_the_whole_true_roof_over_every_rectangular_component.md#cost) · [粗屋面](660_transferring_chords_across_whole_blocks_and_reading_one_coarse_roof.md#coarse)

<a id="main"></a>

## 1　逐份样本的费用

取 658 的任意一批块，不要求行的经过次数有界。沿用 660 的 $Z_K,H_{K,q},C_{K,q},u_K,x_K$，其中 $x_K=p u_K$。对每块任取整数 $q_K\ge(1+x_K)^2$。$w_{K,j}$ 为第 $j$ 行在本块中的闭上沿实际接触的非真面总权。$I_K^\mu$ 只计在 $Z_K^\circ$ 内实际相交的非真面对。用 631 的总权 $W$ 和真实三重交的权积和 $M$。

**定理 1。** 从 $U$ 降到各块 $V_K$，合计可用
$$
 O\!\left(1+W^2+M+
     \sum_K\left[
      I_K^\mu+\sum_{j=1}^{h_K}(1+w_{K,j}^2)
          +(1+q_K+\omega(C_{K,q_K}))^4\right]\right)             \tag{1}
$$
只四面体。开部两两不交，避开 $L$ 且每只至多遇 $1/p$ 张实际输入。这里按逐块相接的竖直区间要求覆盖正厚部分的闭包，最后仍须由 $V_K$ 降到各整列的 $b$。

与 636 式 (4) 比较，(1) 中没有 $x_K h_K$，也没有 $x_K\sum_j w_{K,j}$。本篇不要求每阶矩在按行高加权后仍能求和。

<a id="two"></a>

## 2　任意直线至多进入两条上带

固定一块，省去下标 $K$。写 $H=H_{K,q}$。对每个等份行区间 $J$，取上带
$$
              A_J=[V_{K[J]},U]\quad\text{在 }K[J]\text{ 上}.
$$
用开投影和严格高度不等式记 $A_J^\circ$。不同上带在公共蓝边都没有厚度。全块 $U,H$ 都凹。

**引理 2。** 任一空间直段至多遇到两只不同的 $A_J^\circ$。每只上带按其下图的仿射片至多分成两只凸父体，故一条直段合计至多进入四只这样的开父体。

**证明。** 在直段参数上，投影在块的开部且高度严格低于 $U$ 是一个区间。其中高度不超过 $H$ 的部分仍是一个区间。差至多有两个分支。若在同一分支内经过两条上带，就有一点在蓝分界，那里 $U=H$，不可能。每只上带的投影为凸四边形，沿其下图对角线分开即可。$\square$

这同时适用于原边和实际相交对的公共段。用 $u_J$ 计有原边遇 $A_J^\circ$ 的标签，$x_J=p u_J$。每标签有三条原边，故
$$
   \sum_J x_J\le6x,\quad
   \sum_{J}\sum_{P\subset A_J} I_P^\mu\le4 I_K^\mu .             \tag{2}
$$
只计本次生成的满维凸父体 $P$。若 $q\ge h$，每只上带本来就没有开部。

<a id="upper"></a>

## 3　上带的费用

记 $l_J=|J|$ 为行数，$B_J=\sum_{j\in J} w_{K,j}$。进入上带开部的标签，若无原边进入该开部，就实际接触上带的真实屋面。确实在一个严格内点出发，在对应下图仿射片中朝一个角走，使平面高度在该角不低于上图。到第一次等高以前严格在下图以上，投影仍在带的开部。该路径在实际三角形上。于是入格标签总权至多 $x_J+B_J$。所有父体截面顶点的加权费用为 $O(x_J+B_J)$，因为非常数个的边界面只来自这些真实行，按实际接触计。原边属于 $L$ 以外的标签，见 629。

按 631 第 4 节，用不交副本、内框及 592 的局部式 (3)。每只父体的面和点数均为 $O(1+l_J)$。原边每次到访时，所在平面与父体的截面顶点数为 $O(1+l_J)$，其他标签截段的加权数为 $O(x_J+B_J)$。原边进入的标签没有额外副本，短段数为 $O(u_J)$，其相交对为 $O(u_J^2)$。在全局项和 (2) 之外，上带费用至多
$$
            C\sum_J\left[l_J+B_J+x_J(l_J+B_J)
                                      +x_J^2+x_J^3\right].       \tag{3}
$$
面数与截面接触在内框极限中按 631 保持上述上界。只须原边遇上带开部，内框都严格在其中。

若有非空开带，$q<h$，故 $\max l_J\le2h/q$。由 (2)，
$$
      \sum_J l_J(1+x_J^2)\le h+72h x^2/q\le73h,\qquad
      2\sum_J x_J B_J\le\sum_J l_J x_J^2+\sum_j w_{K,j}^2 .
$$
又 $\sum_J(x_J^2+x_J^3)\le C(x^2+x^3)$。连同 $x_J\le 1+x_J^2$，(3) 被 (1) 控制。若上带全空，直接略过这项费用。

<a id="core"></a>

## 4　中间只须一份平面表

$C_{K,q}=[V_K,H]$ 沿下图的一条对角线至多给两只凸体。每只上界至多 $2q$ 个仿射片，故可以用 $O(1+q)$ 只四面体分完。对实际遇到这个闭层的所有非真面标签，取支撑平面并按 631 加副本。按 635 第 4 节在每只四面体内切开，总费用
$$
        O\big((1+q)(1+\omega(C_{K,q}))^3\big).
$$
真实面不进开部。近似时可以先在每只四面体内求切割再取极限，避免全空间延长平面在不同父体中产生新的计数要求。上带和这一闭层的竖直区间首尾相接，零厚部分由闭覆盖处理，得 (1)。$\square$

<a id="english"></a>

## English proof

Take any collection of blocks of 658 with no row length restriction. Use $Z_K,H_{K,q},C_{K,q},u_K,x_K$ of 660, with $x_K=p u_K$. Choose any integer $q_K\ge(1+x_K)^2$. Let $w_{K,j}$ count the weight of nonreal labels actually touching the closed true roof of row $j$ in $K$. Use the actual pair weight $I_K^\mu$ in $Z_K^\circ$ and the global weight and triple sum $W,M$ of 631.

**Theorem.** For each sample the descent from $U$ to all the $V_K$ costs
$$
 O\!\left(1+W^2+M+
     \sum_K\left[
      I_K^\mu+\sum_{j=1}^{h_K}(1+w_{K,j}^2)
             +(1+q_K+\omega(C_{K,q_K}))^4\right]\right)
$$
tetrahedra with disjoint interiors avoiding $L$ and meeting at most $1/p$ inputs per interior. We cover closures of positive-thickness portions in the vertical allocation. The descent from $V_K$ to the individual $b$ remains separate. In particular the two products $x_K h_K$ and $x_K\sum_j w_{K,j}$ of the direct high-facet estimate are absent.

**Two strips per segment.** Fix $K$ and suppress its index. Put $H=H_{K,q}$ and $A_J=[V_{K[J]},U]$ on each row group $J$ of the balanced partition. Use open projection and strict heights for $A_J^\circ$. Every straight segment meets at most two distinct $A_J^\circ$. Indeed the part in the open projection below $U$ is an interval in the segment parameter. Within it the part at or below $H$ is an interval as well, by concavity. Each component of the difference is in a single strip since $H=U$ at divisions. Splitting each strip along the diagonal of its lower graph gives at most two convex parents. A segment thus enters at most four open parents.

This applies both to original edges and to actual pair segments. If $u_J$ counts labels with original edges meeting $A_J^\circ$ and $x_J=p u_J$, then
$$
         \sum_J x_J\le6x,\qquad
         \sum_{J}\sum_{P\subset A_J}I_P^\mu\le4 I_K^\mu .
$$
Here $P$ ranges over the resulting full-dimensional parents. For $q\ge h$ all upper strips have empty interiors.

**Upper cost.** Put $l_J=|J|$ and $B_J=\sum_{j\in J}w_{K,j}$. A label entering the open strip with no original edge there touches its true roof. From a strict interior point walk within the corresponding triangular lower piece towards a corner where the plane is at least as high as the roof. Up to the first equality the path is strictly above the lower graph and in the open projection, so it stays on the triangle. The entering weight is at most $x_J+B_J$. The weighted section vertices cost $O(x_J+B_J)$ too, since all but constantly many facets are on the true rows and can be counted by actual contacts. Entering edges do not belong to $L$ by 629.

Use the disjoint copies and inner limit of Section 4 of 631 with the local estimate (3) of 592. Each parent has $O(1+l_J)$ facets and vertices. At an edge visit the plane section has $O(1+l_J)$ vertices and the weighted count of other traces is $O(x_J+B_J)$. Labels with entering edges have no extra copies. Short traces number $O(u_J)$ with $O(u_J^2)$ pairs. Apart from global terms and the actual pair sum the resulting cost is at most
$$
         C\sum_J\left[l_J+B_J+x_J(l_J+B_J)+x_J^2+x_J^3\right].
$$
The inner approximations preserve these upper bounds as in 631 and stay strictly inside the open strips.

If there is a nonempty open strip then $q<h$, so $\max l_J\le2h/q$. The two-strip bound gives
$$
      \sum_J l_J(1+x_J^2)\le h+72h x^2/q\le73h,\qquad
      2\sum_J x_J B_J\le\sum_J l_J x_J^2+\sum_j w_{K,j}^2 .
$$
Also $\sum_J(x_J^2+x_J^3)\le C(x^2+x^3)$. Use $x_J\le1+x_J^2$. If all strips have empty interiors this cost is zero.

**Core.** Split $C_{K,q}=[V_K,H]$ along the lower diagonal into at most two convex bodies. Each has at most $2q$ upper pieces, giving $O(1+q)$ tetrahedra by coning. Use the supporting planes of all nonreal labels meeting this closed core with copies as in 631. Section 4 of 635 gives total cost $O((1+q)(1+\omega(C_{K,q}))^3)$ by cutting each of these tetrahedra separately. No real face enters the interior. The upper strips and the core fill consecutive vertical intervals. This proves the theorem. $\square$
