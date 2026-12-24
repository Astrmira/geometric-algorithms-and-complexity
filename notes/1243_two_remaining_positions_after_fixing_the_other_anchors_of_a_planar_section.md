# 1243　固定其余锚点以后，平面截面只剩一对位置

2026-12-24 UTC · 手册第 2 问 · [逐位置删除](278_a_sharp_threshold_for_convex_sections_of_transversals.md#iterate) · [商坐标](1242_positive_denominators_on_a_dense_table_and_an_affine_shift_chosen_after_sampling.md#main) · [径向网](1239_an_almost_linear_planar_net_when_every_selected_label_can_move_toward_and_away_from_one_center.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许在看到重子集后再选归一化

取 $a=d-2\ge1$，投影 $\pi:\mathbb R^d\to\mathbb R^a$ 满秩，补坐标记为 $Y\in\mathbb R^2$。预给 $v\in\mathbb R^a$ 和截平面 $H=\pi^{-1}(v)$。给定 $n$ 个标号、$0<k\le n$、$r=n/k$、$0<\rho\le1/2$。写 $E(r)=\exp(\sqrt{\log(2r)})$。

**定理。** 固定 $\delta>0$。存在 $\epsilon=\epsilon(a,\delta)>0$，可在 $H$ 中预取
$$
                   O_{a,\delta}\left(
       r^{a+1} E(r)^C \rho^{-2}\log(2/\rho)\right)                 \tag{1}
$$
个点，击中下列全部凸集 $K$。存在 $K$ 中至少 $k$ 个输入标号组成的 $S$，满足两条条件。

1. 从 $S$ 独立均匀抽 $a+1$ 次，以至少 $\delta$ 的概率，投影张成一个内含 $v$ 的满维单形。
2. 在投影空间的某一可逆仿射坐标中，$\pi S$ 在闭单位球内，且任意超平面的闭 $\rho$ 邻域所含标号至多 $\epsilon|S|$。

下文只在证明存在合适的锚点时用这套坐标。它和 $S$ 均无需交给取网过程。

<a id="first"></a>

## 2　先放大 $a-1$ 个位置

写 $D=K\cap H$。在 [278 第 3 节](278_a_sharp_threshold_for_convex_sections_of_transversals.md#iterate) 取 $p=2,\ t=a+1$，各表均为 $S$，以全部横截元组开始。由凸性其截点都在 $D$ 中。只做 $a-1$ 轮删除就停止，此时离散位置恰余两个。照 [该篇第 4 节](278_a_sharp_threshold_for_convex_sections_of_transversals.md#cut) 在已放大的位置与剩余的有序对之间提取一次直积。由此有常数 $\gamma=\gamma(a,\delta)>0$，一只有界复杂度半代数集 $\mathcal U$ 含至少 $\gamma |S|^{a-1}$ 个锚元组，且有 $\mathcal V\subseteq S^2$ 含至少 $\gamma|S|^2$ 对。对**每个** $X\in\mathcal U$ 与 $(A,B)\in\mathcal V$，$(X,A,B)$ 横截且截点在 $D$ 内。$a=1$ 时直接用空锚元组和原好对。

将 $\mathcal U$ 再限于归一化后所有锚点投影在闭单位球内的情形，计数不变。用全输入的有序 $(a-1)$ 元组表预取强网，门槛 $\gamma k^{a-1}$，费用 $O_{a,\delta}(r^{a-1}\log(2r))$。半代数条件在原坐标下仍有界复杂度。故有一个预选的 $X$ 落在此集合内。它未必来自 $S^{a-1}$。其投影与 $v$ 仿射无关，因为能补足为横截元组。

<a id="quotient"></a>

## 3　消掉已经固定的坐标

在第二条件的坐标下，$a\ge2$ 时，取在 $X$ 的全部投影处为零的仿射函数 $M,L$，梯度为相互正交的单位向量，且 $M(v)=0,\ L(v)>0$。这只需在锚点仿射包的二维法空间中取正交标架。$a=1$ 时用 $M(z)=z-v,\ L=1$。二者在单位球上绝对值至多二。取仿射映射 $g:\mathbb R^a\to\mathbb R^2$，在锚点投影处给出它们的 $Y$，且 $g(v)=0$。写 $Z=Y-g\circ\pi$，省略 $L,M$ 后的 $\pi$。

横截对的 $M$ 值严格异号。去掉 $|M|\le\rho$ 的标号，再取好对较多的一种次序，记两侧为 $M(A)<-\rho$、$M(B)>\rho$。若 $\epsilon\le\gamma/4$，好对至少有 $\delta_1|S|^2$，$\delta_1=\gamma/4$。故各侧的表长均至少 $\delta_1|S|$，相对好密度也至少 $\delta_1$。

记 $h_P=|M(P)|$，在两侧都取
$$
                    s_P=L(P)/h_P,\qquad u_P=Z(P)/h_P.
$$
若截点系数为 $\lambda$，则
$$
 \lambda_A h_A=\lambda_B h_B,\qquad
 \lambda_A L(A)+\lambda_B L(B)=L(v).
$$
因而在 $Y$ 坐标中截点正是
$$
                L(v)\frac{u_A+u_B}{s_A+s_B},\qquad s_A+s_B>0.       \tag{2}
$$
对两侧任意一对，只要分母不为零，(2) 仍给仿射包与 $H$ 的唯一交点。确实，先解上面的两个等式，再解剩下的锚点系数。锚点的增广投影列 $(1,\pi X_i)$ 张成 $L,M$ 两个齐次化线性形式的共同核。这里没有要求这些系数非负。

<a id="nets"></a>

## 4　最后一个锚点和实际成表

有 $|s_P|\le2/\rho$。每一侧上 $|s_P-\zeta|\le\rho/4$ 蕴含 $|L(P)\mp\zeta M(P)|\le\rho/2$。$a\ge2$ 时该仿射函数的梯度长度至少一，故只占该侧至多 $\epsilon/\delta_1$ 比例。$a=1$ 时 $s_P=1/h_P$ 且 $0<h_P\le2$。若两个这样的 $s_P$ 相差至多 $\rho/2$，高度差至多 $2\rho$，仍被一条闭 $\rho$ 邻域覆盖。

取 $\epsilon$ 还满足 $\epsilon/\delta_1\le c(\delta_1)$，按 [1242](1242_positive_denominators_on_a_dense_table_and_an_affine_shift_chosen_after_sampling.md#main) 取 $U=2/\rho,\ h=\rho/4$，凸集取 $D$ 的平面坐标除以 $L(v)$。合格锚点的集合拉回原坐标并限于相应的开侧后，仍是有界复杂度半代数集，含至少 $c(\delta_1)\delta_1 k$ 个输入标号。故从原表强网的 $O_{a,\delta}(r\log(2r))$ 个候选中能选到最后一个锚点。对另一侧至少 $c(\delta_1)\delta_1 k$ 个标号，(2) 同时有关于某一中心的双向相对余量 $\rho^2/24$。乘回 $L(v)>0$ 保持此性质。

对每个预选的 $X$ 和最后一个锚点，遍历原表的每个标号，取全元组的仿射包与 $H$ 的交点，只保留交为单点者。表长至多 $n$。这个操作与归一化、$M,L,g$ 以及 1242 所用的平移全部无关。对每张表按 [1239](1239_an_almost_linear_planar_net_when_every_selected_label_can_move_toward_and_away_from_one_center.md#main) 以门槛 $c(\delta_1)\delta_1 k$ 和余量 $\rho^2/24$ 预取平面网，短表跳过。它会击中 $D$。相乘并吸收对数即得 (1)。$\square$

<a id="english"></a>

## English proof

Let $d=a+2$ with $a\ge1$, and write the coordinates as $(\pi,Y)\in\mathbb R^a\times\mathbb R^2$. Fix the plane $H=\pi^{-1}(v)$, $r=n/k$, $0<\rho\le1/2$ and $\delta>0$. The bound (1) suffices to hit every convex $K$ containing a set $S$ of at least $k$ labels with the following properties. Independent sampling of $a+1$ labels of $S$ gives a projected simplex containing $v$ in its full-dimensional interior with probability at least $\delta$. In some invertible affine coordinates the projection of $S$ lies in the unit ball and at most an $\epsilon$ fraction lies within distance $\rho$ of any hyperplane. Here $\epsilon>0$ is sufficiently small in terms of $a,\delta$. The normalization may depend on $S$.

Set $D=K\cap H$. Apply [278, Sections 3–4](278_a_sharp_threshold_for_convex_sections_of_transversals.md#iterate) with $p=2,t=a+1$ to the transverse tuples. Stop after $a-1$ deletions and extract the product between these positions and the two remaining positions. Thus some bounded-complexity semialgebraic $\mathcal U$ contains at least $\gamma |S|^{a-1}$ anchor tuples, while $\mathcal V\subseteq S^2$ contains at least $\gamma |S|^2$ pairs. Every combination is transverse with section point in $D$, for a constant $\gamma>0$. For $a=1$ simply take the empty anchor and the original good pairs. Intersect $\mathcal U$ with the condition that all projected anchors are in the normalized unit ball. No counted tuple is lost. A strong net on the full ordered tuple table at threshold $\gamma k^{a-1}$ supplies $X\in\mathcal U$ at cost $O_{a,\delta}(r^{a-1}\log(2r))$. The additional test has bounded complexity in the original coordinates. The projected anchors and $v$ are affinely independent by transversality.

For $a\ge2$ choose affine forms $M,L$ vanishing on the projected anchors, with orthonormal gradients, $M(v)=0$ and $L(v)>0$. For $a=1$ put $M(z)=z-v,L=1$. Both have absolute value at most two on the ball. Choose an affine map $g$ interpolating the $Y$ values of the anchors at their projections and vanishing at $v$. Put $Z=Y-g\circ\pi$. The two remaining projections have opposite strict signs under $M$. Drop labels with $|M|\le\rho$ and choose the more frequent order of signs. If $\epsilon\le\gamma/4$, at least $\delta_1|S|^2$ good pairs remain, $\delta_1=\gamma/4$. The two lists and their relative density of good pairs each retain at least this constant fraction.

Use $h_P=|M(P)|$, $s_P=L(P)/h_P$, $u_P=Z(P)/h_P$, suppressing projection in the notation. The two coefficient equations of Section 3 give exactly (2) with positive denominator on good pairs. Whenever the denominator is nonzero for opposite signs, (2) still computes the unique affine intersection. The augmented anchor columns span the common kernel of the two homogenized forms, so the remaining coefficients can be solved uniquely.

Now $|s_P|\le2/\rho$. A scalar interval of length $\rho/2$ pulls back on either side to a slab inside the $\rho$ neighborhood of a hyperplane. For $a\ge2$ use $|L\mp\zeta M|\le\rho/2$ at the interval center $\zeta$ and the gradient norm at least one. For $a=1$ use $s_P=1/h_P$ and $h_P\le2$, so the heights span at most $2\rho$. Choose $\epsilon/\delta_1\le c(\delta_1)$ in [1242](1242_positive_denominators_on_a_dense_table_and_an_affine_shift_chosen_after_sampling.md#main). Apply that lemma with $U=2/\rho$, $h=\rho/4$ and the planar set $D$ divided by $L(v)$. Its anchor range pulls back, on the prescribed side, to a bounded-complexity semialgebraic range containing at least $c(\delta_1)\delta_1 k$ input labels. A strong net of size $O_{a,\delta}(r\log(2r))$ supplies this last anchor. At least $c(\delta_1)\delta_1 k$ opposite labels yield points with two-sided relative allowance $\rho^2/24$ about a common center, also after scaling back.

For each preselected anchor tuple and last anchor, complete it by each input label, retaining all singleton intersections of the affine hull with $H$. These tables are independent of the normalization, all auxiliary forms and the shift in 1242. Apply [1239](1239_an_almost_linear_planar_net_when_every_selected_label_can_move_toward_and_away_from_one_center.md#main) on each table at the indicated threshold and allowance. Multiplying the costs proves (1). $\square$
