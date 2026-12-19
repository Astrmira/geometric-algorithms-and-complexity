# 700　一条例外截段的两个端点支付整墙混合相交对

2026-12-19 · [English proof](#english) · [根串](695_one_blocked_side_suffices_and_only_the_group_roots_can_repeat.md#chains) · [单位](698_testing_an_entire_seam_one_row_at_a_time.md#main) · [全墙例外](699_nested_residual_lists_and_a_single_exceptional_set_for_the_seam.md#sets)

<a id="main"></a>

## 1　墙上的确定性不等式

用墙上水平实际坐标 $x$，朝上的高度 $z$。设
$$
        W_*=\{(x,z): l\le x\le r,\ b(x)\le z\le U(x)\},
$$
其中 $b$ 仿射，$U$ 连续凹，$b\le U$。取任意首尾相接的闭子区间划分，称为单位。给一组非竖直直线段，各自裁到 $W_*$ 并赋非负权，允许点截段。任取总权为 $e$ 的一批例外。只要求其余各段满足下列继续条件。

> 在自己的直线上从任一实际点往任一头走，在 $[l,r]$ 内只要一直不高于 $U$，就能继续留在实际段内。

若其余段都不碰底弦，且未裁之前的两端均不落在 $W_*$ 内，这条性质成立。确实离开前须先遇到底弦、段端或真上沿以外的点。给单位 $y$，以 $s_y$ 记投影碰到它的非例外段总权。

**引理 1。** 以 $I$ 记相交无序对的权积和，每对只计一次。则
$$
       I\le \frac{e^2}2+\frac12\sum_y s_y^2+2e\max_y s_y
                      \le \frac32\left(e^2+\sum_y s_y^2\right).  \tag{1}
$$

**证明。** 两张都是例外时按全墙计，两张都常规时在交点所在单位计。固定一条例外截段 $A$。相交的一条常规截段 $B$ 在交点向某一侧的整条射线上，其直线都不高于 $A$ 所在直线。沿该向走到 $A$ 的端点横坐标，$B$ 始终不高于 $U$，故仍为实际截段。于是 $B$ 的投影含 $A$ 的至少一个端点的横坐标。每端预定一个含它的单位，即得混合项。重合直线可任选一向，交点在端点时结论也成立。末式用 $2e\max s_y\le e^2+\sum s_y^2$。$\square$

<a id="wall"></a>

## 2　用于真实三角形的连续横穿

在 698 选中组界 $j$ 上，取任一岸 $i=i(j)$ 的闭侧层，只截到两块公共行 $K_j=I_j\cap I_{j+1}$ 的闭包。$W_*$ 的底弦用这一岸整列底弦的限制。按实际红侧坐标划成闭单位，宽度可以不同。记 $Q_j$ 为在这个闭集内相遇的非真面无序对的权积和，权为 $\mu_\lambda=p+{\bf1}_{\lambda\in G}$。

用 699 的 $E_D$ 作例外。每张非真面三角形在墙上的截段是仿射图的一部分，裁到凸的 $W_*$ 后仍为一条闭截段或空集。常规段若碰到底弦，就是碰到 $V_D$。若在未裁时已有端点落入墙层，就是原边接触。二者都已归入 $E_D$，故可用引理 1，取 $s_y=\omega(H_{j,y}(k_D))$。按 699 式 (1)–(3)，
$$
       Q_j\le C\left(R_D^4+\sum_{y\in K_j}
               \big[Z_{j,y}^2+M_i(y)^2+M_i(y+1)^2\big]\right).  \tag{2}
$$
列端价格的四次方只出现一次。尤其跳幅很大的组界也没有一项 $|K_j|R_D^4$。

把 695 的根串在每次换组时切断。连接点严格在相邻根的底图与真高度之间，因而属于任一岸的上述 $W_*$。交线投影横穿这条直侧，一对标签在这条墙上最多给一个连接点。沿墙的交线没有这样的开到访切换。于是
$$
                   \sum_A I_A\le C\mathcal L+\sum_{j\in J} Q_j . \tag{3}
$$
这里用 695 式 (2) 付非根，式 (3) 付每串的第一项。式 (3) 不限制一条实际行能经过多少组，也不要求整串有公共行。

<a id="english"></a>

## English proof

Take a wall region $l\le x\le r$, $b(x)\le z\le U(x)$ with affine bottom $b$ and continuous concave top $U$. Partition $[l,r]$ into closed consecutive units. Clip weighted nonvertical straight segments to this region, allowing points. Set aside exceptional segments of total weight $e$. Each other segment must continue along its line in either direction from any actual point as long as it stays at or below $U$ within $[l,r]$. This holds if it avoids the bottom and neither original endpoint belongs to the region. Write $s_y$ for the weight of ordinary segments projecting to unit $y$, including contacts with its endpoints.

The total product weight of unordered intersecting pairs satisfies
$$
       I\le e^2/2+\tfrac12\sum_y s_y^2+2e\max_y s_y
                           \le\tfrac32(e^2+\sum_y s_y^2).
$$
Count exceptional pairs globally and ordinary pairs at the unit of intersection. At an intersection with a fixed exceptional segment $A$, the ordinary line stays below or on the line of $A$ in one direction. It thus stays below or on $U$ up to the abscissa of that endpoint of $A$. By continuation the ordinary projection covers this abscissa. Fix one unit for each endpoint to obtain the mixed term. The argument includes coincident lines and endpoint contacts.

Now restrict the chosen wall layer of Note 698 at a selected boundary $j$ to the closure of the common rows $K_j=I_j\cap I_{j+1}$, using the bottom chord of the chosen incident column $D$ in block $i$. The physical units can have unequal widths. Let $Q_j$ count actual intersecting nonreal pairs there with product weights for $\mu_\lambda=p+{\bf1}_{\lambda\in G}$. Each actual triangle clips to a single segment or the empty set by convexity. Use $E_D$ of Note 699 as exceptions. The other segments avoid the bottom since it lies in $V_D$, and their original endpoints are excluded by the original-edge test. Apply the inequality with $s_y=\omega(H_{j,y}(k_D))$. Equations (1)–(3) of Note 699 give
$$
       Q_j\le C\left(R_D^4+\sum_{y\in K_j}
               [Z_{j,y}^2+M_i(y)^2+M_i(y+1)^2]\right).
$$
The fourth power of the column-end price occurs only once, regardless of overlap length.

Every transition between groups in the strings of Note 695 is strictly between the root bottom and the true height on both sides. It belongs to this wall layer for either choice of side. The projected line crosses the straight side transversely, giving at most one transition there per pair. A line along the wall cannot switch between these open visits. Paying for nonroots and the first visit of each string by (2) and (3) of Note 695 gives
$$
                     \sum_A I_A\le C\mathcal L+\sum_{j\in J}Q_j
$$
without a bound on the number of groups per row or a common row along the string.
