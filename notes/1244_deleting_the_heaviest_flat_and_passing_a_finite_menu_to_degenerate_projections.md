# 1244　先删去最重的低维平面，再给退化投影选截值

2026-12-24 UTC · 手册第 2 问 · [截值选择](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu) · [有厚度的投影](1243_two_remaining_positions_after_fixing_the_other_anchors_of_a_planar_section.md#main) · [English proof](#english)

<a id="flat"></a>

## 1　投影不满维的全部重子集

取 $d=a+2\ge3$，给定满秩投影 $\pi:\mathbb R^d\to\mathbb R^a$，$n$ 个标号和 $0<k\le n$。写 $r=n/k$。

**引理 1。** 用 $O_a(r^{a+1})$ 个点，可命中每个含至少 $k$ 个标号且这些标号的投影落在某个真仿射子空间中的凸集。子空间未知，输入可有重数。

**证明。** 对每个由输入投影张成的 $b$ 维仿射子空间 $F$，$0\le b<a$，记 $P_F$ 为投影在 $F$ 上的输入。删去 $F$ 内含最多投影标号的一张相对超平面上的全部标号，余下 $m_F$ 个。$b=0$ 时不删。则
$$
                         \sum_{\dim F=b}m_F^{b+1}\le n^{b+1}.        \tag{1}
$$
事实上，在原 $P_F$ 中顺次选取投影仿射无关的 $b+1$ 个标号，每步至少有 $m_F$ 个选择。前面已选项的仿射包若非空，包含在某一相对超平面内。最终每个有序元组只张成一个 $F$。

从给定凸集内的标号开始。若其投影张成 $F$，但至少一半标号在所删超平面上，就只留这一半或更多，维数严格下降。至多下降 $a-1$ 次后，在某个 $F$ 的剩余表中至少有 $k/2^a$ 个该凸集标号。对各剩余表在 $\pi^{-1}(F)$ 内做门槛 $k/2^a$ 的弱网，表长不足跳过。由 [1102](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md#main) 和 [279](279_planar_transfer_for_weak_nets_in_every_dimension.md#main) 在维数 $b+2$ 的界，至多花 $O_a((m_F/k)^{b+2})$。用 (1) 以及 $m_F\le n$ 即得 $O_a(r^{b+2})$。对 $b<a$ 求和。$\square$

<a id="menu"></a>

## 2　无需真的移动输入

**引理 2。** 给定固定维数 $a$，可取常数 $B,L,\delta,\epsilon_0$，满足
$$
              h=B/(4L)\ge2,\qquad B h^{-(a+1)}\le1/2 .
$$
对任意有重数的 $n\ge B$ 个投影，预选至多 $B$ 个标号子表，每个至多 $4n/B$ 项，另预选常数个截值 $v\in\mathbb R^a$。对任意 $s\ge4a(a+1)$ 个标号 $S$，若每张超平面都只含至多 $\epsilon_0 s$ 个投影，则至少一条成立。

* 有一个子表含至少 $s/L$ 个 $S$ 标号。
* 有一个 $v$ 使 $S$ 中独立均匀抽 $a+1$ 次，投影张成内含 $v$ 的满维单形的概率至少为 $\delta$。

**证明。** 取 [279 第 2 节](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu) 的固定分块参数 $B$ 充分大。那里 $L=O_a(B^{1-1/a})$，允许所列两项不等式。对趋于原投影的一列一般位置扰动，取该节的子表及截值。排列并补齐列表。子表只有有限种，截值可取在有界区域内，因为中心点在代表凸包内且微扰可以任意小。过到子列使全部子表固定、全部截值收敛。

若第一条失败，对每份这样固定的 $S$，扰动时至少有一个列表位置被至少 $\delta_a=1/(2\binom{u(a)}{a+1})$ 比例的元组严格包住。取无限次有效的同一位置。元组有限，极限中至少该比例的投影凸包包含极限截值 $v$，允许边界。

对独立抽出的任意指定 $a$ 个位置，向量 $\pi(P)-v$ 线性相关的概率至多 $a\epsilon_0$。依次曝光，首次失去独立性时必落在过 $v$ 的某张已确定超平面上。若 $a+1$ 点凸包含 $v$，却不是在满维单形内部，必有至多 $a$ 点的凸包已含 $v$。因此损失至多 $(a+1)a\epsilon_0$。取 $\epsilon_0\le\delta_a/(2a(a+1))$、$\delta=\delta_a/2$ 即得。截值和子表已同时确定，最后选用的位置允许依赖 $S$。$\square$

<a id="english"></a>

## English proof

Let $\pi:\mathbb R^{a+2}\to\mathbb R^a$ be a full-rank projection. For $n$ labels and threshold $k$ put $r=n/k$.

**Lemma 1.** All convex sets containing $k$ labels projecting into a common proper flat can be hit with $O_a(r^{a+1})$ points. For each spanned $b$-flat $F$, $0\le b<a$, delete the labels projecting into a heaviest relative hyperplane of $F$, leaving $m_F$ labels. For $b=0$ delete none. From the original table over $F$ one can choose $b+1$ affinely independent projected labels in order, in at least $m_F^{b+1}$ ways. Each tuple spans only one flat, proving (1). Starting with the heavy subset, whenever at least half its labels are deleted in its current span, pass to those labels and decrease dimension. Eventually some remaining table contains at least $k/2^a$ labels of the convex set. On each remaining table above this threshold use a weak net in dimension $b+2$, costing $O_a((m_F/k)^{b+2})$ by [1102](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md#main) and [279](279_planar_transfer_for_weak_nets_in_every_dimension.md#main). Sum by (1) and $m_F\le n$, then sum over $b<a$.

**Lemma 2.** Fix $B$ large enough in [279, Section 2](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu) so that $h=B/(4L)\ge2$ and $Bh^{-(a+1)}\le1/2$, possible since $L=O_a(B^{1-1/a})$. For arbitrary projected labels with $n\ge B$ the same finite list of alternatives works for every subset $S$ of size $s\ge4a(a+1)$ with at most $\epsilon_0 s$ labels on any hyperplane, at half the former transverse probability. The first alternative is a subtable of size at most $4n/B$ containing at least $s/L$ labels of $S$, among at most $B$ preselected subtables.

Indeed take projections in general position converging to the original ones. Pass to a subsequence with all subtable lists fixed and all the bounded lists of candidate centers converging. The centers can be kept bounded since each is an arbitrarily small perturbation of a point in the hull of representatives. If the first alternative fails for a given $S$, some fixed list position works infinitely often. At least a $\delta_a$ fraction of the projected tuples contain its limit $v$ in their closed convex hulls by finiteness. For any $a$ specified positions the vectors from $v$ are dependent with probability at most $a\epsilon_0$ by exposing them in order. If the hull of $a+1$ labels contains $v$ without containing it in a full-dimensional simplex interior, a subtuple of at most $a$ already contains it. Hence the loss is at most $(a+1)a\epsilon_0$. Take $\epsilon_0\le\delta_a/(2a(a+1))$ and $\delta=\delta_a/2$. No perturbation is used to compute the final sections. $\square$
