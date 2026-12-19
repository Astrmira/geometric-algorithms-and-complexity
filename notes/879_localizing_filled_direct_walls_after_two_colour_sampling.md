# 879　填满直接墙以后，按原边作的空间分割仍能定位横穿

2026-12-19 · [English proof](#english) · [完整直接带](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#direct) · [抽样](618_charging_new_projection_cuts_by_thinning_the_real_faces.md#main) · [填满](616_compressing_parallel_chords_between_zero_thickness_sides.md#main) · [直接换面](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#list) · [叶室](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#tree) · [后续选墙](782_two_independent_reserves_and_direct_signals_at_corners.md#direct)

<a id="main"></a>

## 1　对整条带的计数

在 611 的三维一般位置下，固定 $L$ 及真面子集 $R\subset L$，写 $u=|L|$。在 $R$ 中独立以概率 $\theta\ge\theta_0>0$ 选 $A$。这包括 618 中给定 $L,R$ 后的条件分布，此时 $\theta=1/(1+(1-p)q)\ge2/3$。不另行给定哪些墙出现。

取 $L$ 的任意原边 $e$ 及其竖平面 $P_e$，略去本标签。在 $e$ 的开投影内，两张其他真面在截痕开部的普通横穿 $v$，若它和同列 $e$ 之间的开竖段不遇 $A$ 的其他面，就称为带内横穿。要求高度不同于本边，避开 611 的固定站。按 $e$ 和无序定义对计。定义面可以属于 $A$，也可以不属于。616 填满的直接带上的普通横穿全在此表中。

给整数 $k\ge1$，按 540 对 $L$ 的全部原边取树和多项式乘积 $F$，次数至多 $c^k$。若对两张定义面都能从 $v$ 沿各自的真实截段走到一个原端点，所走的两条闭段都不遇 $Z(F)$，称 $v$ 为近点。用完整截段作判定，不要求两条路留在直接带内。记 $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$。

**定理 1。** 记带内非近点数为 $E_k$。有
$$
          \mathbb E[E_k\mid L,R]\le
                    C_{\theta_0} u^2\mathcal A(\min\{u,c^k\}).       \tag{1}
$$
所有近点及其两条路可以同时留在 540 的叶室内。每个近点的两定义面均在其室活跃。写 $s_C$ 为活跃标签数，仍有 $\sum_C s_C^2\le 2^{-k}u^2$。

**证明。** 先列所有几何候选，不查是否带内。在一个候选处，设开竖段内有 $h$ 张 $R$ 面，仍略去本标签。带内的概率是 $(1-\theta)^h$，约定 $0^0=1$。再要求两张定义面入 $A$，概率正好乘 $\theta^2$。非近点判定只用 $L$ 和几何。故带内非近点数的期望等于加上两项要求后计数的期望乘 $\theta^{-2}$。

加过要求后，两张定义面就是 $A$ 中从 $e$ 直接看见的换面。这里观察边未必属于 $A$。逐张 $P_e$ 用 516 第 2 节，仅将被观察的截段换为 $A$ 的截段，条数至多 $u$。裁剪后能到原端点必能在完整截段上到达，故非近点全在该节的遗漏表内。每张非恒零切片的贡献为 $O(u\mathcal A(\min\{u,c^k\}))$。至多 $\min\{3u,c^k\}$ 张恒零切片用 516 第 3 节的合计界。求和即得 (1)。540 收缩时先保护全部候选近点的道路，表有限，无需先看 $A$。$\square$

<a id="segments"></a>

## 2　事后取的长直段

在 $T_i\cap P_e$ 上，取两端均为带内横穿的非退化闭子段，称为横段。两端都使用定义面 $i$，不要求是相邻换面。允许在同一张表中事后选许多段，要求每个 $(i,e)$ 的开段覆盖重数至多 $b$。称一段为好段，若两端均为近点，且全段留在同一叶室。

**推论 2。** 对所有这样的选择同时有
$$
                  \#\{\text{非好段}\}\le 4b E_k+3bu^2.             \tag{2}
$$

**证明。** 每个非近点可用两张定义面，每张在两个方向各至多 $b$ 次。余下段的两端，能走到截段左端者分给左端，其余分给右端。前一类必是前缀。两端分配不同时横段跨同一道缝，每个 $(i,e)$ 至多 $b$ 段。分配相同者全段在较长的一条路上。$\square$

<a id="pairs"></a>

## 3　直接推论

在全部带内横穿中，有至少 $t\ge1$ 次出现的不同定义对数 $H_t$ 满足
$$
            \mathbb E[H_t\mid L,R]
                   \le C_{\theta_0}\,u^2\,\mathcal A(t)/t .       \tag{3}
$$
确实，有近点的对至多 $\sum_C\binom{s_C}{2}$ 个，其他对按 $E_k/t$ 计。取 $k=\lceil\log_2(2+t)\rceil$，用 516 第 3 节中的固定次幂比较即可。

(3) 按标签对合并了同一交线上的所有位置。若三重交把一对分成许多段，或端线在段内反复停止，不能按每个停止各收一次 (3)。以上都没有把 $x=$ 常数的横墙当成原边墙。

<a id="english"></a>

## English proof

Condition on the edge labels $L$ and real faces $R\subseteq L$, with $u=|L|$. Select $A$ independently within $R$ at rate $\theta\ge\theta_0>0$. In Note 618 the conditional rate is $1/(1+(1-p)q)\ge2/3$. For any original edge $e$ of $L$ omit its owner on the vertical plane $P_e$. Count an ordinary interior crossing of two other real traces over the open projection of $e$, off the stations of 611 and at a height different from $e$, when the open vertical interval to $e$ meets no other member of $A$. This includes crossings on the closed sides of the filled direct strips of 616. Count once per edge and unordered defining pair.

Build the depth-$k$ tree of 540 on all edges of $L$, with polynomial product $F$ of degree at most $c^k$. A crossing is near when each of its two full traces offers a closed path to a physical endpoint avoiding $Z(F)$. The paths may exit the strip. Protect the finitely many such paths in the shrinking step of 540 before revealing $A$. Both labels are active in the common leaf, and $\sum_C s_C^2\le 2^{-k}u^2$ for the active list sizes.

**Theorem.** The conditional expected number $E_k$ of counted crossings that are not near is at most $C_{\theta_0}u^2\mathcal A(\min\{u,c^k\})$, with $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$.

For a geometric candidate with $h$ real blockers, the counting probability is $(1-\theta)^h$. Requiring both defining labels in $A$ multiplies it by $\theta^2$, including when $\theta=1$ with $0^0=1$. Nearness is already fixed. With both labels present the crossing is directly visible from $e$ among the traces of $A$. Apply 516 §2 separately on the at most $3u$ planes, with at most $u$ observed traces on each. The observer need not belong to $A$. Reachability on a clipped trace implies reachability on its full trace. The exceptional planes on which the product vanishes identically number at most $\min\{3u,c^k\}$ and satisfy the aggregate bound of 516 §3. This gives the claim upon division by $\theta^2$.

For each $(i,e)$ select nontrivial intervals of the trace of $T_i$ whose endpoints are counted crossings involving $i$. The crossings need not be consecutive. If open multiplicity is at most $b$ on each trace, at most $4bE_k+3bu^2$ intervals fail to have near endpoints and lie entirely in one leaf. Each missed crossing pays for two faces and two directions. Assign all remaining endpoints to the left physical endpoint if reachable and to the right otherwise. Left assignments form a prefix. At most $b$ intervals per trace span its transition, and every other interval lies on one protected path. This estimate holds simultaneously for all choices after sampling.

Finally at most $\sum_C\binom{s_C}{2}$ distinct defining pairs admit any near occurrence. For pairs counted at least $t\ge1$ times without one, use $E_k/t$. At $k=\lceil\log_2(2+t)\rceil$ this gives conditional expectation $O_{\theta_0}(u^2\mathcal A(t)/t)$ by the fixed-power comparison of 516 §3. This last count merges all stops and all triple-separated pieces of one pair. Parallel auxiliary walls are outside the assertion.
