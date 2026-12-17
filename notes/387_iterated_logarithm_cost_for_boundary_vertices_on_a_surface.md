# 387　两层之间的填充，边界只乘交叠密度的迭代对数

2026-12-17 · [English proof](#english) · [逐轮删除](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) · [深处删点](385_coarsening_the_interior_while_preserving_a_boundary_layer.md#main) · [浅层分片](386_cutting_a_surface_with_few_vertices_far_from_the_boundary.md#batch) · [三维应用](384_exact_spatial_cuttings_with_a_logarithm_only_on_true_pairs.md#main)

<a id="main"></a>

## 1　用交叠密度选择最后一批的目标

完全采用 [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) 的条件和记号。$M$ 为两图总三角形数加二，$P$ 为两图等高边界的指定直段数，$s$ 为内部保护点数，$\beta$ 为曲面第一同调秩。$Y$ 为 $M$ 加两图中开三角形在曲面上相遇的对数。置
$$
       L=\log_2(2+Y/M),\quad W=1+\log^*(2+L).
$$
这里 $\log^*$ 计反复取二进对数至不超过二的次数。

**定理 1。** 两层之间的正厚部分有内点不交的四面体填充，大小
$$
             \boxed{O\left(M+P W+(s+\beta)L\right).}           \tag{1}
$$
[336](336_separator_hierarchies_below_a_concave_roof.md#main) 中的迭代对数取决于全图规模，且另有亏格项。[382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) 去掉了额外的亏格项，边界项为 $P\log(2+L)$。本式同时保留局部交叠量和按同调秩计费。

<a id="schedule"></a>

## 2　每张图做多少批

令
$$
                D_0=1+s+\beta+M/L.
$$
先处理蓝图，再处理红图，每次另一图固定。以下始终使用起初的 $M,L,P,D_0$。以 $k$ 表当前自由点数，即这张图中除指定边界端点和 $s$ 个保护点外的顶点数。只须做到 $k=O(D_0)$。

**准备。** 用 [382 §2–3](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#select) 的独立星，至 $k\le\max(D_0,P/C_0)$，其中 $C_0$ 是足够大的绝对常数。直接在 $k>D_0$ 时按星度 $O(M/k)$ 选择。候选图简单，候选间边数为 $O(k+\beta)=O(k)$。故每轮将 $k$ 缩小固定比例，每轮费用 $O(k+P+s+\beta)$。总费用 $O(M)$，因为各轮的 $k$ 成几何级数且 $P+s+\beta=O(k)$。轮数 $O(\log(2+L))$，由 382 的开集计数，相遇对至多乘 $2^{O(\log^2(2+L))}$。

若已达目标则结束。否则 $P>0$，写
$$
                   Q=P/D_0,\qquad x=P/k,\qquad z=k/D_0 .
$$
有 $Q=xz=O(L)$ 及 $x\ge C_0$。$k$ 不增。以下使用 [386 定理 2](386_cutting_a_surface_with_few_vertices_far_from_the_boundary.md#batch) 作为一批。

**第一段。** 当 $x\le \tfrac12\log_2 Q$ 时，用 $D=P\,2^{-x}$。有 $k>D\ge\sqrt{P D_0}\ge D_0$，而 386 的 $d,v$ 都是 $O(x)$。这一批只付 $O(P+kx)=O(P)$。余点数满足
$$
       k_{\rm new}\le C(P\,2^{-x}+D_0 x)\le C'P\,2^{-x},
$$
因为 $2^x\le\sqrt Q$ 且 $\log_2 Q=O(\sqrt Q)$。若仍需继续，取大 $C_0$ 得 $x_{\rm new}\ge 2^{x/2}$。两批后至少达到 $2^x$，所以本段至多 $O(W)$ 批。

**第二段。** 余下 $x>\tfrac12\log_2 Q$。取 $D=D_0$。这时 $v=O(\log(2+Q))=O(x)$，一批仍只付 $O(P)$。新的 $z$ 满足
$$
                    z_{\rm new}\le C''\log_2(2+z).
$$
超过足够大常数时两次复合至多 $\log_2 z$。做到 $z$ 有界只用 $O(W)$ 批。每次都从上一次接回后的曲面重新选固定点以外的删点和切口。旧切口不会变成新的保护条件。

<a id="last"></a>

## 3　最后两图和三维入口

每批 $v=O(\log(2+L))$，所以两图合起来的最后相遇对数至多
$$
                  Y\,2^{O(W\log^2(2+L))}=Y\,2^{O(L)}.
$$
两图都只删点，总三角形数 $O(M)$。普通横穿数由相遇对数的常数倍控制，内部特殊点数 $O(s+D_0)$。用 [332](332_paths_between_marks_and_the_remaining_homology_rank.md#main) 及 [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main)，剩余秩 $h=O(D_0)$，末步费用
$$
      O\left(M+h\log_2(2+Y\,2^{O(L)}/h)\right)
                =O\left(M+(s+\beta)L\right).
$$
用到 $h\log_2(1+M/h)=O(M)$，$L=O(M)$，$h=0$ 时取零项。各批取走的开体积互不重叠。加上准备和两段费用得到 (1)。$\square$

**推论 2。** 回到 [384](384_exact_spatial_cuttings_with_a_logarithm_only_on_true_pairs.md#main) 的三维一般位置，记 $I$ 为真实相交对数，$m$ 为三重交数，$m_\partial$ 只数边界腔室闭包涉及的三重交点。现在 $N=1+n^2+m$，$X$ 为原同侧换面数，$\beta$ 为两张完整曲面的第一同调秩之和，$\Lambda=\log_2(2+X/N)$。则零冲突分割满足
$$
 \boxed{\displaystyle
 \tau_0=O\left(N+\beta\Lambda+
                (I+m_\partial)(1+\log^*(2+\Lambda))\right).}   \tag{2}
$$
用 [383](383_controlling_both_interpolation_meshes_before_coarsening.md#main) 在分隔后得到的两图，$M=O(N)$，$P=O(1+n+I+m_\partial)$，$s=O(n+N/(2+X/N)^2)$，$Y=O(N(2+X/N)^6)$。在定理 1 中可以直接把 $M$ 换成共同上界 $M_0\ge M$，同时用 $M_0$ 加实际相遇对数重定义 $Y$。证明只用 $M$ 控制初始点面数和 $P$，用实际相遇对数乘放大倍数，不需要补进任何虚构三角形。取 $M_0=\Theta(N)$ 后有 $L=O(\Lambda)$。由 [166](166_three_stage_cutting_with_ordered_vertical_gaps.md#result) 的单面界有 $\Lambda=O(\log(2+\alpha(n+2)))$，故 $sL+nW=O(N)$。代回 384 的组装即得 (2)。

令 $W_0=1+\log^*(2+\Lambda)$。由 [338](338_stopping_chambers_by_actual_lower_multiplicities.md#main) 的 $m_\partial=O(m^{1-\eta}(n+I)^\eta)$ 和加权算术几何均值不等式，还可写成
$$
                 \tau_0=O\left(N+\beta\Lambda+I W_0^{1/\eta}\right).
$$
若 $\beta=O(N/\Lambda)$，$I=O(N/W_0^{1/\eta})$，这给出目标阶。相交对很多且 $m=0$ 时 $\beta$ 仍可与 $I$ 同阶，此时主损失没有消失。任意 $r$ 的切割还要另控样本外冲突。

<a id="english"></a>

## English proof

Use [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) with total triangle count plus two $M$, $P$ prescribed straight affine boundary sections, $s$ protected interior vertices including all lower peaks, first Betti number $\beta$, and equal boundary heights. Let $Y$ be $M$ plus the number of pairs of open triangles meeting in the surface. Write $L=\log_2(2+Y/M)$ and $W=1+\log^*(2+L)$, iterating the binary logarithm until the argument is at most two.

**Theorem.** The positive thickness region has an interior disjoint tetrahedral filling of size
$$
                         O(M+PW+(s+\beta)L).
$$

**Proof.** Keep $D_0=1+s+\beta+M/L$ fixed. Reduce the upper triangulation and then the lower one, always keeping the other fixed. For each, reduce the number $k$ of free vertices to $O(D_0)$. First perform the independent star rounds of 382 until $k\le\max(D_0,P/C_0)$ for a sufficiently large absolute constant $C_0$. While $k>D_0$ the free graph has $O(k)$ edges. One may delete a constant fraction with stars of size $O(M/k)$. Each round costs $O(k+P+s+\beta)=O(k)$, hence $O(M)$ in total. The number of rounds is $O(\log(2+L))$. They multiply the number of meeting pairs by at most $2^{O(\log^2(2+L))}$.

If more reduction is needed set $Q=P/D_0$, $x=P/k$, $z=k/D_0$. Then $Q=xz=O(L)$ and $x\ge C_0$. Apply [386, Theorem 2](386_cutting_a_surface_with_few_vertices_far_from_the_boundary.md#batch) as follows.

While $x\le\frac12\log_2 Q$, use $D=P\,2^{-x}$. Then $k>D\ge\sqrt{P D_0}\ge D_0$. Both $d$ and $v$ in 386 are $O(x)$. Each batch costs $O(P+kx)=O(P)$ and leaves
$$
             k_{\rm new}=O(P\,2^{-x}+D_0 x)=O(P\,2^{-x}).
$$
Indeed $2^x\le\sqrt Q$ and $\log_2 Q=O(\sqrt Q)$. Thus $x_{\rm new}\ge2^{x/2}$ whenever another batch is needed, by the initial choice of $C_0$. Two steps give at least $2^x$, so there are $O(W)$ batches.

Once $x>\frac12\log_2 Q$ use $D=D_0$. Now $v=O(\log(2+Q))=O(x)$ and the cost is again $O(P)$ per batch. We obtain $z_{\rm new}\le C\log_2(2+z)$. Above an absolute threshold two steps give at most $\log_2 z$. Thus $O(W)$ further batches suffice. At each step remove the protection of all previous auxiliary cut endpoints.

In every batch $v=O(\log(2+L))$. The final number of meeting pairs is at most $Y\,2^{O(W\log^2(2+L))}=Y\,2^{O(L)}$. Both triangulations have $O(M)$ triangles in total. By 332 and 330 the remaining rank is $h=O(D_0)$ and the final cost is
$$
              O(M+h\log_2(2+Y\,2^{O(L)}/h))=O(M+(s+\beta)L).
$$
Here $h\log_2(1+M/h)=O(M)$, $L=O(M)$ and the rank term vanishes for $h=0$. The layers have disjoint interiors. Adding all costs proves the theorem. $\square$

**Spatial consequence.** In general position retain the notation of [384](384_exact_spatial_cuttings_with_a_logarithm_only_on_true_pairs.md#main), with $N=1+n^2+m$, $I$ intersecting pairs, $m_\partial$ true triple points in the closures of boundary chambers, $\beta$ the sum of the two first Betti numbers and $\Lambda=\log_2(2+X/N)$ for $X$ same side switches. Put $W_0=1+\log^*(2+\Lambda)$. Then
$$
       \tau_0=O(N+\beta\Lambda+(I+m_\partial)W_0)
             =O(N+\beta\Lambda+I W_0^{1/\eta}).
$$
The second estimate uses [338](338_stopping_chambers_by_actual_lower_multiplicities.md#main) and weighted arithmetic-geometric means. For the first, [383](383_controlling_both_interpolation_meshes_before_coarsening.md#main) gives $M=O(N)$, $P=O(1+n+I+m_\partial)$, $s=O(n+N/(2+X/N)^2)$ and $Y=O(N(2+X/N)^6)$. In the theorem use a common upper bound $M_0=\Theta(N)$ on $M$ and add $M_0$ to the actual pair count in defining $Y$. Every counting step still applies since only the actual intersections undergo the multiplicative increase. Thus $L=O(\Lambda)$ and the single face bound gives $\Lambda=O(\log(2+\alpha(n+2)))$. In particular $sL+nW=O(N)$. Apply the assembly in 384. This is an exact subdivision bound. It still allows an unbounded loss for dense pairs with no triples, and does not control general conflict budgets.
