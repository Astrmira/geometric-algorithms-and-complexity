# 1171　平行截面逐层插值，每层只看被测截面的原顶点

2026-12-24 UTC · [保留旧分界的判别](1169_remembering_ancestor_sections_gives_polylogarithmic_line_stabbing_in_every_fixed_dimension.md#sections) · [指定旧面上的截面](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#main) · [English proof](#english)

<a id="main"></a>

## 1　凸包之间的一层差

设 $P$ 是紧满维凸多胞体，取一个仿射高度函数 $z$ 在不同顶点上有不同值。写 $P_t=P\cap\{z=t\}$。在高度的整个值域 $[a_0,b_0]$ 内考虑区间 $I=[a,b]$，记
$$
    P_I=P\cap\{a\le z\le b\},\qquad
    K_I=\operatorname{conv}(P_a\cup P_b).
$$
在 $a<c<b$ 处切开成 $I_1,I_2$。新增部分为
$$
 \begin{aligned}
       C_I&=\operatorname{conv}(P_a\cup P_c\cup P_b),\\
       D_I&=C_I\setminus K_I .
 \end{aligned}                                                     \tag{1}
$$

**引理 1。** 有 $C_I=K_{I_1}\cup K_{I_2}$。若 $P$ 在 $a<z<b$ 没有顶点，则 $K_I=P_I$。

**证明。** 取 (1) 中三截面点的一个凸组合。先合并 $P_a,P_b$ 的项。两者间线段在高度 $c$ 的点属于 $P_c$。因此得到的两端组合落在左侧时，可写成 $P_a,P_c$ 的组合，右侧同理。再合并原有的 $P_c$ 项即可。第二断言因为 $P_I$ 的顶点若不在两端，就必是 $P$ 在开高度带中的顶点。$\square$

<a id="tree"></a>

## 2　同时对每一张被测平面成立

在根区间开始，只在开高度带有原顶点时细分。若开带中有 $m$ 个，选 $c$ 为它们的一个中位高度。两孩子各至多 $\lfloor m/2\rfloor$ 个开带顶点。最多 $O(\log(2+v))$ 层，$v$ 为 $P$ 的顶点数。

**定理 2。** 根的 $K_{[a_0,b_0]}$ 与各个内结点的 $D_I$ 盖住 $P$，开部两两不交。对任意维数的仿射平面 $L$，每层有
$$
        \boxed{\#\{I:D_I\cap L\ne\varnothing\}
                                 \le v(P\cap L).}                 \tag{2}
$$
按差集本身计，不把其闭包上原有的点算进来。可把每个 $D_I$ 换成其中任意一批内部不交的满维开单形，取这些单形的闭包作划分时，(2) 继续控制被访问的结点数。

**证明。** 每细分一步都由引理 1 把当前的凸包换成左右孩子的凸包并集，新添的正是 (1) 的差集。不同区间共有端点时，该端点截面已全部包含在旧凸包内。叶端得到整个 $P$。根凸包只是一条线段，可不必单独填充。只要各差集的满维部分已填到稠密，有限个闭包就能补全所有较低维部分。

考虑 $P\cap L$。若它在 $a<z<b$ 没有顶点，则其限于 $[a,b]$ 的每个顶点都在端截面上。于是
$$
              P_I\cap L\subseteq
              \operatorname{conv}\big((P_a\cap L)\cup(P_b\cap L)\big)
                                    \subseteq K_I .
$$
空交、常高度、低维截面也满足这个推理。因此每次遇到 $D_I$，都可在截面中指出一个对应的开带顶点。同层开带两两不交，得 (2)。$\square$

<a id="cost"></a>

## 3　计数上的用处

1. 对直线，每一层至多两次。对只遇 $g$ 张指定面的 $k$ 维截面，若进入 $P^\circ$，则每一层至多 $\binom{g}{k}$ 次。后者只用截面顶点处有 $k$ 个独立紧约束。
2. 若每个差集 $D_I$ 都可用 $C m_I^p$ 只单形填充，$m_I$ 为其开带内原顶点数，$p\ge1$，则总数为 $O(v\log(2+v))$（$p=1$）或 $O_p(v^p)$（$p>1$）。因为同层 $\sum m_I\le v$，深度 $j$ 处 $\max m_I\le v/2^j$。
3. 各差集的填充不必求共同细分。若它们的 $k$ 维穿越数均不超过 $A$，则最终不超过 $O(A v(P\cap L)\log(2+v))$。这条估计只把费用从整棵树降为少数结点。差集内部的 $A$ 仍须证明。

<a id="english"></a>

## English proof

Order the vertices by a generic height and recurse on the interval of heights, splitting at the median interior vertex. The convex hull of three parallel sections at the two ends and the split is the union of the two consecutive two-section hulls. Interpolating the two outer sections at the middle height proves this identity. At a leaf there is no vertex strictly between the ends, so the endpoint hull fills the slab.

Keep only the gain over the endpoint hull at each split. These gains have disjoint interiors. If a test section has no vertex strictly in the slab, all vertices of the clipped section lie at the two ends, and the entire clipped section was already in the endpoint hull. Each visited gain therefore uses an original vertex of the test section, once per depth. This argument works for sections of every dimension. The bound on the sum of powers follows from median splitting.
