# 352　三维切割的分数截线判据，精确端只须检查反复出现的相交

2026-12-17 · [English proof](#english) · [手册问题](151_handbook47_cuttings_and_exact_subdivisions.md#sources) · [剥离](290_degree_profiles_and_peeling_for_spatial_cuttings.md#one) · [权重](291_weighting_the_layers_of_a_single_face.md#cost) · [秩](333_a_topological_obstruction_for_exact_spatial_cuttings.md#main)

<a id="main"></a>

## 1　可任意重叠的截线子族

用 [290](290_degree_profiles_and_peeling_for_spatial_cuttings.md#one) 的三维一般位置、固定竖直方向和开缝截线表 $S_e$。给 $1\le r\le n$，置 $p=r/n,\ t=p/2$，$m$ 为实际相交的三元组数。每张表的参考点在 $e$ 上。对 $H\subseteq S_e$ 定义
$$
             f_e(H)=t^{-1}\mathbb E c(H_t),
$$
其中按原标签独立以 $t$ 的概率抽样，一张标签的两个半段共用同一结果。记 $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$。

**定理 1。** 对每条原边，任选非负权的截线子族 $(H_{ej},\lambda_{ej})$，只要求每条实际截段的覆盖权至少为一。写 $W_e=\sum_j\lambda_{ej}$。存在单形切割，开内部至多遇到 $1/p$ 张原片，大小为
$$
 \boxed{\displaystyle O\left(r^2+mp^3+
     p^2\sum_e\left[\sum_j\lambda_{ej} f_e(H_{ej})
                          + |S_e|\mathcal A(W_e)\right]\right).} \tag{1}
$$
$p=1$ 可取零冲突。给定的组若只按一次计费，各段分别指派给包含它的一组，每组得到 $a_{ej}$ 条段，则方括号可换成
$$
              \sum_j f_e(H_{ej})+\sum_j a_{ej}\mathcal A(j).     \tag{2}
$$
编号可逐边任选。还可用每个组自身的 $O_i(P(H))$ 代替 $f_e(H)$，其中 $P(H)$ 为 290 定理 1 的度数费用。**度数估计的损失不再乘组数的反 Ackermann 函数。**

**证明。** 对每个样本，所选子族限制到样本后仍覆盖各条样本段。用 [348](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main)，取期望并除以 $t$。段数期望为 $t|S_e|$，受指派段数期望为 $t a_{ej}$。再用 [166 的传递](166_three_stage_cutting_with_ordered_vertical_gaps.md#transfer)与 [184 的开缝](184_harmonic_single_faces_and_all_visible_edges.md#slit)，即在 $r^2+mp^3$ 以外只付 $O(p^2\sum_e f_e(S_e))$。组内上界见 290 定理 1 的单组证明。空表直接跳过。$\square$

<a id="peel"></a>

## 2　原剥离中只用一次反 Ackermann

按 290 式 (3) 在每份开缝截线表的相交图各分支 $C$ 内分别剥离，各层实际取走 $v_j$ 条段。置 $N_C=|C|$。则 [291 式 (3)](291_weighting_the_layers_of_a_single_face.md#cost) 中的 $E(C)$ 可换为
$$
                         \sum_j v_j\mathcal A(N_C/v_j).           \tag{3}
$$
原式在此另乘 $\mathcal A(\mathcal A(N_C/v_j))^{1+\delta}$。

**证明。** 用 291 §2 的随机借用组。与 (2) 不同，这里组在抽样之后选定，直接在每个样本上使用 348。各层面费用的期望之和已是 $O_i(tN_C)$。按 291 的权重
$$
 w_j=c_0\left(v_j/N_C+\mathbf 1_{\{B_j>b_i\}}/B_j\right)
$$
使用 348 式 (1) 的权重形式。第 $j$ 层的段数期望至多 $t(v_j+N_C q_j)$，其中非末小组的借用率取 $q_j=1/B_j^2$，$B_j\le b_i$ 时取零。因此新增费用除以 $t$ 至多为 (3) 的常数倍加
$$
                      O_i\left(N_C\sum_{j:B_j>b_i}
                                      \mathcal A(B_j)/B_j^2\right).
$$
后者为 $O_i(N_C)$，因为 $B_j$ 逐次至少折半。各分支独立求和。$\square$

这里还得到一个方向明确的跨尺度估计。对同一条 $e$ 和同一份 $H$，令 $f_{e,u}$ 表示以 $u$ 代替 $t$。由 [349 式 (5)](349_sharp_loss_of_single_face_complexity_under_thinning.md#scales)，对 $u\le t$ 有
$$
            f_{e,t}(H)\le f_{e,u}(H)+C |H|(1-u/t)\mathcal A(t/u).
$$
每条原边可以独立选向下检查的抽样率。此处比较的是平面参考面。

<a id="exact"></a>

## 3　从已画出的真实空间换面中选一个子图

仅以三维零冲突为目标。写 $R=1+n^2$，$N=R+m$，$L=\lceil\log_2(2+\alpha(n+2))\rceil$。固定两个正整数 $k,b$，以及固定等级 $i$。对 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 中由 $P_e$ 产生的每个同侧换面，在 $S_e$ 中把相交的两条开缝截段连边。同一对段只可能给一个交点。在同一交点有两处局部配对时合并记录，空间中重数有常数界。开缝可保留全部这些点，它们贴着共同参考面，见 184 §3。只选这些真实换面，其他面边界交点不用入图。

对每条 $e$ 的图用 [351 定理 1](351_sparse_recurrent_crossings_on_a_single_face.md#main)，记保留图为 $G'_e$。每张非空表中 $B_e=L_i(2+J(S_e)/|S_e|)$，$J$ 数开缝后的交点。于是

- 在每个 $G'_e$ 中，非孤立点度数至少 $k$，在原表中总度数小于 $B_e$。任意一条原截段的闭邻域内，保留度数和为 $O_i(B_e)$。
- 在保留图选 $a$ 个非孤立点。不论原表的其他段如何去留，只要这 $a$ 条还在，它们的参考面有向边侧数至少为 $(k/2-5)a-8|S_e|/b$。原交点的支撑可以有一张被删除，所以这项结论只指边侧。

在 [333](333_a_topological_obstruction_for_exact_spatial_cuttings.md#main) 的两份**直接**交叠中，将保留图以外的同侧换面全部另标为特殊点。不要先换成经过删点的新屋面。照 333 定义 $B_t'$ 为两张图在删除特殊点及再剥 $t$ 层之后的第一同调维数之和。

**定理 2。** 有
$$
 \boxed{\displaystyle
     \tau_0=O_i\left(N+R(k+\mathcal A(b))
                            +\sum_{0\le t<L/2}B_t'\right).}       \tag{4}
$$
这里 $k,b$ 可随输入变化。

**证明。** 由 351 和 $\sum_e|S_e|=O(R)$，增标总数 $O_i(R(k+\mathcal A(b)))$。每个增标点原为普通横穿，只有常数个角。两份直接交叠的特殊角预算现在为 $M=O_i(N+R(k+\mathcal A(b)))$。由 [332](332_paths_between_marks_and_the_remaining_homology_rank.md#main) 及 330 的角计数，初始秩 $O(M)$。对照 333 式 (3)，直接交叠的普通横穿数仍为 $O(R\mathcal A(n))$。若末秩为 $d$，则
$$
       d\log_2(2+O(R\mathcal A(n))/d)
                           \le dL+O(d+R).
$$
$d=0$ 时取零。故沿 333 同一证明得 (4)，增标开销只付一次。$\square$

<a id="inverse"></a>

## 4　对无界序列的限制

若一般位置零冲突分割有 $\tau_0/N\to\infty$，可取 $k\to\infty$，再取 $b$ 满足 $\mathcal A(b)=O(k)$ 且 $Rk=o(\tau_0)$。例如先取 $k$ 为 $\sqrt{\tau_0/N}$ 的整数部分，取 [326](326_balanced_groups_and_unavoidable_envelope_switches.md#main) 的 $b=A_k(3)$。对任意逐份选择的方向和加墙次序，由 (4) 必有
$$
                        \sum_{0\le t<L/2} B_t'=\Omega_i(\tau_0).
$$
即使先删掉触及高次数截段的真实换面，再要求余下每条段反复参与、且成批删段后仍保留大量可辨认的边侧，仍须留下足够多的独立回路。本结论只给必要条件。尚未证明这些约束能控制此秩和。

<a id="english"></a>

## English proof

Use the slit tables $S_e$ of [290](290_degree_profiles_and_peeling_for_spatial_cuttings.md#one) for $n$ triangles with $m$ intersecting triples. Put $p=r/n$, $t=p/2$, and $f_e(H)=\mathbb E c(H_t)/t$ for independent label sampling at rate $t$ with a common reference point on $e$. For each $e$ choose subfamilies $H_{ej}$ with nonnegative weights $\lambda_{ej}$ covering each segment to weight at least one. Write $W_e=\sum_j\lambda_{ej}$. The cutting size is at most
$$
 O\left(r^2+mp^3+p^2\sum_e
       \left(\sum_j\lambda_{ej} f_e(H_{ej})+|S_e|\mathcal A(W_e)\right)\right).
$$
At $p=1$ zero conflicts are possible. For unweighted covers assigning $a_{ej}$ segments to group $j$ the parenthesis can be replaced by $\sum_j f_e(H_{ej})+\sum_j a_{ej}\mathcal A(j)$. Restrict the cover to each sample, apply [348](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main) and take expectations. Use the transfer of 166 and the slit argument of 184. The single-group degree bound $O_i(P(H))$ from 290 can replace $f_e(H)$.

For the actual removal sizes $v_j$ in a component of size $N_C$ in [291](291_weighting_the_layers_of_a_single_face.md#cost), its charge improves to $\sum_j v_j\mathcal A(N_C/v_j)$. Use its random groups, applying 348 after sampling. Their total expected face size is already $O_i(tN_C)$. The weight of each layer dominates a constant times $v_j/N_C$, and also $1/B_j$ up to a constant on borrowing layers. Expected assigned size is at most $t(v_j+N_C/B_j^2)$ there. The extra normalized borrowing term is $O_i(N_C\sum\mathcal A(B_j)/B_j^2)=O_i(N_C)$ by geometric decrease. The comparison in [349](349_sharp_loss_of_single_face_complexity_under_thinning.md#scales) also applies separately on every subfamily and slice.

For exact subdivisions, let $R=1+n^2$, $N=R+m$ and $L=\lceil\log_2(2+\alpha(n+2))\rceil$. On each slice use only the actual same-side switches of 190 as edges between slit segments. The common reference face sees all of them. Apply [351](351_sparse_recurrent_crossings_on_a_single_face.md#main) with integers $b,k$. The retained graph has minimum positive degree $k$ or larger, full degrees below $B_e=L_i(2+J(S_e)/|S_e|)$ on its support, and retained degree sum $O_i(B_e)$ in every original closed neighborhood. Any $a$ supported segments have at least $(k/2-5)a-8|S_e|/b$ directed reference sides in every subfamily retaining them.

Mark all discarded switches in both direct overlays of [333](333_a_topological_obstruction_for_exact_spatial_cuttings.md#main), before any roof simplification. Let $B_t'$ be their total first homology rank after deleting the marks and peeling $t$ more layers. Then
$$
      \tau_0=O_i\left(N+R(k+\mathcal A(b))+\sum_{0\le t<L/2}B_t'\right).
$$
Indeed $\sum_e|S_e|=O(R)$ and each extra mark adds a bounded number of special corners. Initial rank stays within the enlarged budget. Ordinary crossings still number $O(R\mathcal A(n))$, so the terminal contribution of rank $d$ in 333 is at most $dL+O(d+R)$. This proves the estimate, uniformly in $b,k$. If $\tau_0/N$ tends to infinity, take $k=\lfloor\sqrt{\tau_0/N}\rfloor$ and $b=A_k(3)$ of 326. The rank sum must still be $\Omega_i(\tau_0)$ for every choice of direction and wall order. No bound on this sum sufficient for the full question is asserted.
