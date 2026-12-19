# 903　一只极小透镜的每一侧至多有两份内侧入射

2026-12-19 · [English proof](#english) · [极小透镜](901_intersecting_directed_lenses_and_minimal_witnesses_in_a_monotone_drawing.md#witness) · [外侧计数](902_a_two_per_point_bound_for_external_witnesses.md#exterior) · [装填](904_a_six_factor_packing_bound_for_deleting_arcs_to_unique_directed_paths.md#main)

<a id="main"></a>

## 1　三道切口可以绕开中间一道

用 901 的记号。$F$ 击中每只透镜。固定一只极小透镜 $M$。把所有 $e\in F\cap\partial_E M$ 中满足 $M\subseteq W_e$ 的边列出。

**定理 1。** 这些边在 $M$ 的上路、下路各至多两条。

**证明。** 若上路有三条，按从左到右记为 $e_1,e_2,e_3$，在其相对内部各取一个横坐标 $x_1<x_2<x_3$。写 $U_i$ 为 $W_{e_i}$ 的上路高度。各 $U_i$ 在 $M$ 的横向范围内均有定义且不低于 $u_M$。在 $x_i$ 处有
$$
           U_i(x_i)=u_M(x_i)<U_j(x_i)\qquad(j\ne i).              \tag{1}
$$
确实，$e_i$ 与 $M$ 的上路同边，含有 $M$ 的见证在此只能以上路为界。其余见证的边界不能用 $e_i$，也不能在该边内部与之相交。

我们在 $W_{e_2}$ 的上路中替换一段，首尾保持不变。新路避开 $F$，并在 $x_2$ 处严格高于 $U_2$。它与 $W_{e_2}$ 原来的下路就给出余图中的两条不同有向路，导致矛盾。

由 (1)，存在 $x_1<y<x_3$ 使 $U_1(y)=U_3(y)$。分三种情形。

1. 若 $U_2(y)\le U_1(y)$，可在 $(x_1,\min(y,x_2)]$ 找 $U_2=U_1$ 的位置 $a$。当 $y\ge x_2$ 时在 $x_2$ 用 (1)，否则用 $y$ 处的不等式。同理在 $[\max(y,x_2),x_3)$ 找 $U_2=U_3$ 的位置 $b$。有 $a<x_2<b$。从 $a$ 到 $y$ 走 $U_1$，从 $y$ 到 $b$ 走 $U_3$。
2. 若 $U_2(y)>U_1(y)$ 且 $y<x_2$，则 $U_2-U_3$ 在 $y,x_2,x_3$ 处依次为正、负、正。各取一次中间相等位置，在这两点间走 $U_3$。
3. 若 $U_2(y)>U_1(y)$ 且 $y>x_2$，则 $U_2-U_1$ 在 $x_1,x_2,y$ 处依次为正、负、正。在两次相等之间走 $U_1$。由 (1) 没有第四种情形。

三个替换都包含 $x_2$，在该处严格高于原路。用到的 $U_1$ 部分在 $x_1$ 之后，$U_3$ 部分在 $x_3$ 之前。各换路点不能在所涉任一见证的唯一切边开部，因为另一边界避开该边。所以替换拿掉了整条 $e_2$，也不会用到 $e_1,e_3$ 的任何开段。两路若在边内部相等，所经的是同一条边，从此处拼接仍是图上的整边路径。由见证定义没有其他切边。矛盾成立。反转纵坐标得到下路结论。$\square$

证明只用 $M$ 被三份见证包含、各见证的边界只中一条切边。$W_{e_i}$ 的包含极小性在本篇不需要。

<a id="count"></a>

## 2　全部边界入射

写 $q=|\mathcal M|$。对于按包含极小的删边集 $F$，
$$
       \boxed{\displaystyle
            \sum_{M\in\mathcal M}|F\cap\partial_E M|
                     \le 4q+2(q-1)_+ .}                         \tag{2}
$$
由本篇上、下路合计每盘至多四份，外侧用 902 定理 2。若 $q=0$ 则 $F$ 为空。一道边同时在两只极小透镜的边界上时按两次入射计。

<a id="english"></a>

## English proof

Use the witnesses of 901. Let $M$ be a minimal lens. At most two edges $e$ on its upper path can have $M\subseteq W_e$, and the same holds on its lower path.

Suppose three such edges $e_1,e_2,e_3$ occur in order on the upper path. Pick horizontal coordinates $x_1<x_2<x_3$ in their open edges. The upper paths $U_i$ of $W_{e_i}$ are defined over the interval of $M$ and lie at or above $u_M$. At the chosen positions
$$
                    U_i(x_i)=u_M(x_i)<U_j(x_i)\quad(j\ne i).
$$
Indeed containment forces the shared edge to be on the upper side, and no other witness boundary uses it or crosses its interior.

We replace a portion of $U_2$ to obtain an uncut path with the same ends, strictly above $U_2$ at $x_2$. Together with the uncut lower path of $W_{e_2}$ this contradicts uniqueness in the remaining graph. Choose $x_1<y<x_3$ with $U_1(y)=U_3(y)$.

* If $U_2(y)\le U_1(y)$, take an equality $U_2(a)=U_1(a)$ in $(x_1,\min(y,x_2)]$ and $U_2(b)=U_3(b)$ in $[\max(y,x_2),x_3)$. These follow from continuity, using the strict inequalities at the marked coordinates when needed. Then $a<x_2<b$. Use $U_1$ from $a$ to $y$ and $U_3$ from $y$ to $b$.
* If $U_2(y)>U_1(y)$ and $y<x_2$, then $U_2-U_3$ has signs positive, negative, positive at $y,x_2,x_3$. Use $U_3$ between the two intermediate equalities.
* If $U_2(y)>U_1(y)$ and $y>x_2$, use $U_1$ between the two equalities given by the signs positive, negative, positive of $U_2-U_1$ at $x_1,x_2,y$. The strict case at $y=x_2$ is excluded.

All replacements cover $x_2$ and are strictly higher there. They use $U_1$ only after $x_1$ and $U_3$ only before $x_3$. No switch can be inside either participating witness's unique cut edge because the other boundary avoids that edge. Thus all of $e_2$ is removed and none of $e_1,e_3$ is used. At a switch interior to a shared edge the two paths follow the very same edge, so the concatenation is a graph path. The lower side follows by reflection. This argument needs only containment and the single boundary hit for each witness.

With $q=|\mathcal M|$, summing the internal incidences and using 902 for the external ones gives
$$
             \sum_{M\in\mathcal M}|F\cap\partial_E M|
                           \le4q+2(q-1)_+ .
$$
A cut edge on two minimal boundaries contributes twice. $\square$
