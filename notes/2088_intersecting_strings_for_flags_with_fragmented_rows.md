# 2088　按关联画任意平面曲线，同一行可断开的次数与相交对数

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [局部关联](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#main) · [局部弧](1304_routing_partial_crossings_along_disjoint_subarcs.md#main) · [Lee 的分隔定理](https://arxiv.org/pdf/1608.01612#page=2) · [English proof](#english)

<a id="main"></a>

## 1　可以在另一张平面上作图

在 [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#main) 的母表里任取 $A=m^{4+o(1)}$ 面旗，涉及 $N=m^{3+o(1)}$ 个点。仍记 $Q=N_0J_0/A_0,\ L=\ln m$。令
$$
          T=\frac{\sqrt L\,A^{3/2}}N,\qquad
          1\le r\le\min\left(\frac A{T L^{K+2}},\,\frac T{Q L^2}\right),  \tag{1}
$$
其中 $K$ 取 2087 的常数，必要时加大到三。两个上限都是 $m^{1+o(1)}$。

任给每面旗一条平面连续曲线，常值也可。要求同一点的各旗曲线两两相遇。每一行选一片以本行各旗为顶点的生成森林，只许在两条相遇的曲线之间连边。最大度至多 $b\ge1$，所有森林共 $D$ 个分支，孤点计一支。令 $X$ 为全部曲线中有公共点的无序对数，重复相交、共用一段都只计一对。

**定理。** 在 (1) 范围内有绝对常数 $c>0$ 使
$$
                   \boxed{D+b r\sqrt X\ge c r T.}                  \tag{2}
$$
可交换点和行。特别地，$b$ 有界且 $D=o(rT)$ 时
$$
                         X\gtrsim_b L A^3/N^2.                     \tag{3}
$$
曲线不必经过母表的实际坐标。证明中曲线只用来为关联分组，算术条件始终用在原表的标号上。

<a id="recursion"></a>

## 2　按旗数递归

将 $A$ 条曲线的相交图递归切到每块至多 $A/r^2$ 个顶点。由 [Lee 定理 1.1](https://arxiv.org/pdf/1608.01612#page=2)，有 $e$ 条边的平面曲线相交图可删去 $O(\sqrt e)$ 个顶点，使每个余分支的顶点数至多为原来的 $2/3$。此处只对顶点数大于 $A/r^2\gg1$ 的块使用定理。

共删去 $s\le C r\sqrt X$ 面旗。事实上按块大小落入
$$
           ((3/2)^j A/r^2,(3/2)^{j+1} A/r^2],\qquad j\ge0
$$
分层。同层块不可能互为祖先，所以顶点不交，其数至多 $r^2(2/3)^j$，内部边数和至多 $X$。用 Cauchy 不等式再求几何级数即可。将终块贪心合并为至多 $r^2+1$ 组，每组至多有 $2A/r^2$ 面旗。

第 $i$ 组涉及 $u_i$ 个点、$v_i$ 条行。由于同点旗组成团，未删的同点旗都在一组。每行森林删一顶点至多多出 $b$ 个分支，每个存活的分支都在一组。故
$$
                        \sum_i u_i\le N,\qquad \sum_i v_i\le D+bs.     \tag{4}
$$

<a id="count"></a>

## 3　一边按点数付费，另一边按分支数付费

假设 $D+bs\le\eta rT$，其中 $\eta$ 是充分小的固定数。由 (1)，$s\le\eta A$。舍去 $u_i>32 N/r^2$ 或 $v_i>32\eta T/r$ 的组。由 (4) 和每组旗数上限，损失至多 $A/8$。其余各组可统一补到
$$
                  U=\lceil32 N/r^2\rceil,\quad V=\lceil32\eta T/r\rceil .
$$
两者都趋于无穷且低于 $m^4$，并有 $V\gg_\eta Q L^2$。两种度数尺度为
$$
 \left(\frac{U^2}V\right)^{1/3}
       \asymp_\eta\frac N{\sqrt A\,L^{1/6}r}\gg_\eta L^{K+2},\qquad
 \left(\frac{V^2}U\right)^{1/3}
       \asymp_\eta L^{1/3}A/N=m^{1+o(1)}.
$$
所以能用 [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#model)。保留的旗数至多
$$
                 C r^2(UV)^{2/3} L^{-1/3}
                       \le C'\eta^{2/3}A ,
$$
其中 $C'$ 与 $\eta$ 无关。取小 $\eta$ 即矛盾。故 $D+bs>\eta r T$，结合删旗上界得到 (2)。$\square$

(3) 下的对数增益来自每一组都能使用母表的七点条件。只对原表估计一次关联数，无法由这段计算得出 (3)。

---

<a id="english"></a>

# Intersections of planar strings assigned to flags and the cost of breaking rows

## 1. Drawing the flags in another plane

Choose $A=m^{4+o(1)}$ flags on $N=m^{3+o(1)}$ points in the parent of [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#english). Retain $Q=N_0J_0/A_0,\ L=\ln m$. Put
$$
       T=\frac{\sqrt L\,A^{3/2}}N,\qquad
       1\le r\le\min\left(\frac A{T L^{K+2}},\,\frac T{Q L^2}\right),     \tag{1}
$$
where $K$ is large enough for 2087 and at least three. Both upper limits are $m^{1+o(1)}$.

Assign a continuous planar string to each flag, allowing constant strings. The strings at each point must meet pairwise. On the flags in each row choose a spanning forest of maximum degree at most $b\ge1$, joining only intersecting strings. Write $D$ for the total number of forest components, counting isolates. Let $X$ count unordered intersecting pairs of strings, just once even for overlaps.

**Theorem.** There is an absolute $c>0$ such that
$$
                         D+br\sqrt X\ge crT.                         \tag{2}
$$
The two sides can be exchanged. In particular, if $b$ is bounded and $D=o(rT)$, then $X\gtrsim_b L A^3/N^2$. The strings need not pass through the parent coordinates. They partition flags while all arithmetic tests concern the original labels.

## 2. Recursion by flag counts

Recursively separate the intersection graph until each piece has at most $A/r^2$ vertices. By [Lee's Theorem 1.1](https://arxiv.org/pdf/1608.01612#page=2), a string graph with $e$ edges can be separated by deleting $O(\sqrt e)$ vertices so that each remaining component has at most two thirds of the original vertex count. We apply this only above $A/r^2\gg1$.

At most $s\le Cr\sqrt X$ flags are deleted. Indeed group processed pieces into size ranges
$$
              ((3/2)^j A/r^2,(3/2)^{j+1} A/r^2],\qquad j\ge0.
$$
No two pieces in a range are ancestor and descendant. They are disjoint, number at most $r^2(2/3)^j$, and have at most $X$ edges in total. Apply Cauchy and sum geometrically. Greedily pack terminal pieces into at most $r^2+1$ groups of at most $2A/r^2$ flags each.

Let group $i$ involve $u_i$ points and $v_i$ rows. Surviving flags at a point form a clique, hence belong to one group. Deleting a forest vertex increases the number of components by at most $b$, and each surviving component stays in one group. Consequently
$$
                   \sum_i u_i\le N,\qquad \sum_i v_i\le D+bs.          \tag{3}
$$

## 3. Counting the surviving flags

Suppose $D+bs\le\eta rT$ for a sufficiently small fixed $\eta$. By (1), $s\le\eta A$. Discard groups with $u_i>32 N/r^2$ or $v_i>32\eta T/r$. By (3) and the flag cap this costs at most $A/8$. Pad the rest to
$$
                U=\lceil32 N/r^2\rceil,\qquad V=\lceil32\eta T/r\rceil .
$$
Both tend to infinity and are below $m^4$, with $V\gg_\eta Q L^2$. Their degree scales satisfy
$$
 (U^2/V)^{1/3}\asymp_\eta \frac N{\sqrt A\,L^{1/6}r}\gg_\eta L^{K+2},
 \qquad (V^2/U)^{1/3}\asymp_\eta L^{1/3}A/N=m^{1+o(1)}.
$$
Thus [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#english) bounds the remaining flag count by
$$
                   C r^2(UV)^{2/3} L^{-1/3}\le C'\eta^{2/3}A
$$
with $C'$ independent of $\eta$, a contradiction. This proves $D+bs>\eta rT$, giving (2). $\square$

The logarithmic gain comes from using the parent test separately on every surviving group.
