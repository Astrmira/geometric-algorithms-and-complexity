# 1661　由后期弓高推出早期近似关联本身的对数幂损失

2026-12-26 UTC · 手册第 2 问 · [归一化尺度](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#main) · [七点约束](1659_a_logarithmic_loss_required_by_ordered_rows_with_a_later_height_gap.md#main) · [同时聚类](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) · [English proof](#english)

<a id="main"></a>
## 1　保留近似关联，允许局部重数是度数的低次幂

设 $m\to\infty$。取 [1659 §1](1659_a_logarithmic_loss_required_by_ordered_rows_with_a_later_height_gap.md#main) 的 $m^{3+o(1)}$ 个点标号与可移动半径 $\rho$。固定 $\delta>0,\lambda\ge1$，用其中 $N\ge m^{2+\delta}$ 个点与 $J$ 条直线标号。记
$$
 I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J),
 \quad d=1+\log\log(4a)+\log M/\log a .
$$
设 $M\le a^\lambda$。可先将各点在最大范数下移动至多 $\rho/2$。此后所有仿射坐标绝对值至多 $B$。在指定关联上 $|y-sx-b|\le\tau$，其中 $(s,b)$ 为斜率和截距。每行的邻点横坐标及每点的邻行斜率在任一长 $w\in(0,1]$ 的闭区间至多有 $a^{1/50}$ 项。任一侧两个不同标号的共同邻居也至多有这么多。

**定理。** 存在绝对常数 $c>0$ 与只依赖 $\lambda$ 的 $C_\lambda$，使充分大的 $m$ 下，若
$$
 B\ge8(N+J)/w,\qquad
 \tau\le B^{-2C_\lambda d},\qquad B^{C_\lambda d}\tau\le\rho/2 ,
 \tag{1}
$$
则指定关联数小于 $I/(\log(4M))^c$。

**证明。** 以 [1660](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) 的 $r_k$ 计，$k\le\lceil2000(1+\lambda)\rceil$ 且 $w\ge1/B$，故 $r_k\ge B^{-C'_\lambda}$。由 (1) 可取 $\tau\le r_k$，删去至多 $I a^{-1/8}$ 条关联后得到真间距 $w'=r_k^2$。用 $B'=B+8(N+J)/w'\le B^{C''_\lambda}$ 和 (1) 即满足 [1659 定理 1 第二项](1659_a_logarithmic_loss_required_by_ordered_rows_with_a_later_height_gap.md#main) 的条件。两项相加后略减该处的绝对指数即可。$\square$

## 2　代回平面弱网反设

若无任何固定正幂的上界改进 $O(R^{3/2-\xi})$，考虑 [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) 提取的真实行，沿 [954](954_simultaneous_power_spread_in_rows_and_pencils.md#main)、[1311](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#main) 的子表及尺度选取。则实际早期表本身满足
$$
               |E_{\rm early}| < (NJ)^{2/3}(\log m)^{-c}.           \tag{2}
$$
这里 $c$ 可再减小。事实上两行若有两个公共点，同一割线按 1462 定理 1 距两方向各至多对应高度的十倍，与方向分离矛盾。因此两侧共同邻居数至多一，对子表及公共仿射变换仍然如此。$a,M=m^{1+o(1)}$，可取 $\lambda=2$；$w=\omega$ 取 1311 的实际短区间长度，必要时缩短固定倍数。两侧局部重数为 $m^{o(1)}$。令 $B$ 为 $B_0=2n/\omega$ 的充分大固定倍数。取 $\rho=H_- B_0^{-10}$，由 1659 §1 有七点约束；由 1311 式 (3)、$\min_F H_i\le m^{O(1)}$ 及 $d=O(\log\log m)$ 得 (1)。这给出 (2)。

真实早期表已知的关联下界仅为 $m^{4-o(1)}$，可以满足 (2)。接下来的定量问题是从原弱网实例保留足够大的 $(NJ)^{-2/3}|E_{\rm early}|$；单独缩小允许误差不能弥补提取过程中的损失。

<a id="english"></a>
# A logarithmic deficit on the early table itself

**Theorem.** Use the hereditary point set of [Note 1659, Section 1](1659_a_logarithmic_loss_required_by_ordered_rows_with_a_later_height_gap.md#english) with movement radius $\rho$ and the notation $N,J,I,a,M,d$ there. Suppose $N\ge m^{2+\delta}$ and $M\le a^\lambda$ for fixed $\delta>0,\lambda\ge1$. In its approximate case allow up to $a^{1/50}$ neighbors in any closed interval of length $w$ in the abscissae on a row and the slopes at a point. Assume also that any two distinct labels on one side have at most $a^{1/50}$ common neighbors. Under $B\ge8(N+J)/w$, $\tau\le B^{-2C_\lambda d}$ and $B^{C_\lambda d}\tau\le\rho/2$ as in (1), with $C_\lambda$ sufficiently large, there are fewer than $I/(\log(4M))^c$ prescribed incidences for an absolute $c>0$ and sufficiently large $m$.

**Proof.** Since $k\le\lceil2000(1+\lambda)\rceil$ and $w\ge1/B$, the last radius of [Note 1660](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#english) satisfies $r_k\ge B^{-C'_\lambda}$. Thus (1) ensures $\tau\le r_k$, and at cost at most $Ia^{-1/8}$ we get genuine gaps $w'=r_k^2$. Apply Part 2 of Theorem 1 of Note 1659 with $B'=B+8(N+J)/w'\le B^{C''_\lambda}$. Both precision conditions follow from (1). Add the deletion cost and decrease the absolute exponent. $\square$

**Application.** If there is no fixed power improvement $O(R^{3/2-\xi})$ for planar convex weak nets, the actual early table extracted via [Note 1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english), [Note 954](954_simultaneous_power_spread_in_rows_and_pencils.md#english) and [Note 1311](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#english) satisfies $|E_{\rm early}|<(NJ)^{2/3}(\log m)^{-c}$ as in (2). A common pair in two rows would give a secant slope within ten times their respective heights of both directions, violating Theorem 1 of Note 1462. The codegree bound of one on both sides survives all restrictions and common affine changes. Here $a,M=m^{1+o(1)}$, so take $\lambda=2$. At the actual short interval scale $w=\omega$ of Note 1311, up to a fixed factor, both multiplicities are $m^{o(1)}$. Take $B$ a large constant times $B_0=2n/\omega$ and $\rho=H_-B_0^{-10}$. Note 1659 supplies the hereditary property. Both gaps in (3) of Note 1311, $\min_F H_i\le m^{O(1)}$ and $d=O(\log\log m)$ give (1). Decreasing $c$ once more proves (2).

The available lower bound $m^{4-o(1)}$ allows this loss. To exploit (2) one needs better retention of the normalized incidence count in the extraction from the original weak-net input.
