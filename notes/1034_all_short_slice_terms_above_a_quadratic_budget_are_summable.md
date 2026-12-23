# 1034　三维的短截段不再需要逐格三次入边费

2026-12-23 UTC · [平面单面估计](167_colored_slice_criterion_and_local_sums.md#plane) · [变面数父体](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local) · [内框和副本](631_the_middle_cutting_can_avoid_all_marked_triangles.md#main) · [成批归并](936_counting_actual_pairs_once_in_a_whole_blue_merge.md#cost) · [事后选空多边形](1033_adaptive_exponential_load_for_disjoint_planar_ranges_after_sampling.md#variants) · [English proof](#english)

<a id="main"></a>

## 1　固定所有输入的切片方向

三维按 611 取一般位置，固定切片方向。取 $p=r/n$，$L$ 是独立标记，逐标签标记率介于 $p$ 与 $\min(1,2p)$。允许从 $L$ 中再决定谁是真面。按 631 令
$$
       \mu_i=p+{\bf1}_{i\in L},\quad W_0=\sum_i\mu_i,\qquad
       M=\sum_{\{i,j,k\}\text{ 有实际公共点}}\mu_i\mu_j\mu_k.
$$
在看过标记、真面和任意附加选择后，给出一族有限、开部两两不交的满维闭凸多胞体 $C$；要求**所有 $L$ 原边避开每个开部**。令

* $h_C$ 为该体面数，$x_C=p\#\{i:\partial_{\rm rel}T_i\cap C^\circ\ne\varnothing\}$；
* $a_C$ 为进入 $C^\circ$ 的标签权和，$I_C$ 为在 $C^\circ$ 实际相交的标签对权积和；
* $s_C$ 为所有入内标签的实际截面顶点数按 $\mu_i$ 加权之和。若需内缩扰动，则用足够小的一般内框及足够小的后续扰动下的统一上界。可以直接用 $O(h_C a_C)$，在 936 的场合可用该篇 §3 的逐叶上界。

**定理 1。** 存在一个只用标记和原输入的非负费用 $Z$，$\mathbb E Z=O(r^2)$，同时对所有上述选择有以下结论。所给父体可用
$$
 \boxed{\displaystyle O\left(Z+1+W_0^2+M+
   \sum_C\left[h_C(1+x_C^2)+s_C+
                      (1+x_C)a_C+I_C\right]\right)}                 \tag{1}
$$
只四面体分割，开部避开 $L$ 且各遇原输入至多 $1/p$ 张。无需在原边上再跑一轮立墙时钟，也无需所有父体事先给定。

<a id="planar"></a>

## 2　每条原边的一个二维试验

[595 式 (1)](595_short_traces_in_arbitrary_exact_sample_subdivisions.md#main) 对整张样本三角形不得入内的父格给出了短段矩。这里仅要求标记原边不得入内，允许标记真片贯穿，因而不用那里的开缝交点表。对变面数格要另作一次取小，避免把面数乘在全部短段二次矩上。

对输入的每条原边 $e$ 取竖平面 $P_e$。把其他标签的原边与 $P_e$ 的横交点列在面内，每个点随所属标签一同标记。分为三张表，按所属三角形的第几条边分。同一张表中每标签至多出现一次，故表内独立，表间无须独立。三表期望标记总数 $O(np)$。

对任何一份父体族，记 $b_{eC}$ 为出现在 $C^\circ$ 的这些点的总数。只要 $b_{eC}>0$，$P_e\cap C^\circ$ 是一只至多 $h_C$ 边的开凸多边形。它在各表上均为空，即没有被标记的点。对不同 $C$ 它们开部不交。按 1033 式 (3) 取每张表上同时成立的最坏超额，合计记 $Z_e$。有 $\mathbb E Z_e=O(np)$。取充分大的绝对常数 $A$ 后，
$$
         \sum_{C:\ p b_{eC}>A h_C^2}(p b_{eC})^2\le C_0 Z_e.      \tag{2}
$$
因为至少一张表内的质量 $z$ 不小于 $p b_{eC}/3$，并且该表达到 1033 式 (3) 的门槛。用实际切片边数或其上界 $h_C$ 都可以。令 $Z=p\sum_e Z_e$，则其期望为 $O(p^2n^2)$。这里即使 $e$ 自己不在几何样本中也预先计算该表。

## 3　只在短段过多时用二次估计

沿用 592 式 (3) 的单格证明。在 $P_e\cap C$ 上，开缝以前凡非完整弦都有一个来自其他原边的内部端点。故这类短段数至多 $b_{eC}$。这些段的标签都没有被标记。其余完整弦按该篇的直线区域估计。

写 $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$。由 167 式 (2) 后的另一取小及 592 §2，每次原边到访除
$O(p h_C+p a_C)$
外，短段额外费用至多
$$
        Cp\min\{(1+y)\mathcal A(1+y),\ y+y^2\},
                    \qquad y=p b_{eC}.                             \tag{3}
$$
具体而言，短段单列一组时可以支付其实际相交对数，也可用抽样线段的单面上界。完整弦先延长到一个大三角形，参考段仍只取原格内部分；外框真角和裁剪的截点按 $O(h_C)$ 和实际截段数处理。前者乘墙的入样率 $O(p)$，后者还乘截段标签的入样率或相应副本总率。两组叠加只用常数个组。$y$ 是原端点数的缩放值，未把在参考段处人为开缝的新端误作真实原边端点。

若 $y>A h_C^2$，用 (3) 第二项，按 (2) 在所有父体上共付 $O(Z)$。若 $y\le A h_C^2$，则 $\mathcal A(1+y)=O(h_C)$。又 $b_{eC}\le3x_C/p$，故 (3) 第一项至多 $O(p h_C(1+x_C))$。每父体至多有 $3x_C/p$ 条入内的原边，合计
$$
       O\left(h_C(x_C+x_C^2)+x_C a_C\right).
$$
其余费用是 592 的原体、截面、交对和全局真实三重交各项，即得 (1)。

对一般位置的使用顺序如下。先固定上述 $P_e$，只对**原父体开部**建立 (2)。在父体内取紧含于开部的一般内框，保留至多原面数的线性约束。采用 631 的标记平移副本与小扰动。一个标记原边和紧内框有正距离，不能产生新短段。未标记原片不复制。对每个原先未在父体开部出现的原边横截点，充分小的扰动后仍不能在紧内框出现；只用有限个原始横交点及一般位置下无交的紧线段与平面。允许再微动局部观察方向。故 $b_{eC}$ 始终由 (2) 使用的旧点表控制。输入截面和父体扰动按 $s_C$ 的约定。三重交在内缩前的各开父体最多计一次，同一标签平移副本仍取平行分离且扰动后在框内分离。其余空交用紧性保持，三重交总费 $O(M)$。最后取极限保开冲突和避标。$\square$

<a id="cost"></a>

## 4　两条便用式

还可在 (1) 中把 $h_C(1+x_C^2)$ 换成
$$
         h_C(1+x_C)+\mathcal A(1+A h_C^2)x_C^2 .
$$
确实，低档逐条保留 (3) 的 $\mathcal A(1+A h_C^2)$，只对其中的常数项放到 $O(h_C)$。以下只需 (1)。

1. 对常面数父体、实际接触权 $y_C$，局部只收 $O(1+y_C^2)$，因为 $x_C,a_C\le y_C$ 且 $I_C\le a_C^2/2$。这一步要求标记原边不入开部。
2. 对 936 引理 2 的各批子树，式 (4) 中的 $\sum_B x_B^3$ 可以完全删除，另加一次 $O(Z)$。按下图对角线至多两只父体，$h_C=O(h_B)$，$x_C\le x_B$，$a_C\le x_B+S_B$，$s_C=O(x_B+S_B)$，按 936 的逐叶裁剪及不等式
$$
             2x_BS_B\le h_B x_B^2+\sum_J\omega(V_J)^2
$$
即得。所有这些父体与第一条中同时使用的其余父体必须开部不交。若有多次重叠使用，不能重复引用一次 $Z$。

<a id="english"></a>

## English proof

Fix the global observation direction before marking. For every original edge $e$ list in its vertical plane all intersections with the other original edges. Split the list by edge number on the owner triangle, so each of the three lists has independent marks. On this plane every admissible open parent gives an empty open convex polygon with at most $h_C$ sides, disjoint from the others. Apply Note 1033 (3) simultaneously to all such collections. A largest list accounts for at least one third of the scaled count. This proves (2) with expected cost $O(np)$ per edge before multiplication by $p$.

In Note 592 the full chords cost linearly. The short segments before opening the reference slit each have an original endpoint inside the parent, unmarked by assumption. The two alternatives in Note 167 give (3) after paying the common charges for section size and full chords. Above $A h_C^2$ use the quadratic estimate and (2). Below it the inverse Ackermann factor is $O(h_C)$ and the scaled raw count is at most $3x_C$. At most $3x_C/p$ original edges visit the open parent. The sum gives (1) including the remaining costs of Note 592.

For variable complexity one can keep the inverse Ackermann factor on $x_C^2$ instead of $h_C$ by retaining (3) up to the threshold. For limiting arguments shrink inside the original open parents first. Marked copies have no rim in those smaller frames. Perturbations cannot create new raw endpoints inside a compact inner frame from an original point outside the open parent. Thus the original point tables work even if the local direction is subsequently perturbed. Actual triples are counted globally. For constant complexity this gives a quadratic local charge. For the merged bodies of Note 936 the same calculation using their actual leaf sections removes the cubic rim term.
