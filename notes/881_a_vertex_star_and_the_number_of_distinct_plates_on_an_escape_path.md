# 881　三重交的八个扇区和任意折返路径遇到的不同标号数

2026-12-19 · [English proof](#english) · [板与标记](880_bounded_chamber_distance_from_the_original_edges_in_partition_leaves.md#main) · [停止抽样](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#main) · [两色分布](879_localizing_filled_direct_walls_after_two_colour_sampling.md#main)

<a id="star"></a>

## 1　通往室外时可以略去三张定义面

固定 880 的叶室和一批所用板。允许给定一张固定点表，总长 $O(B_k)$，将闭包含表中点的腔室也标记。局部入射至多八重。这里的目标集为
$$
  Z_C=(\mathbb R^3\setminus C)\ \cup\
        \bigcup_{e\ {\rm 为}\ L\ {\rm 原边}}e\ \cup\
               \{\text{本室所给的点}\}.
$$
目标不随本室所用板的删减而变。用 $I(y)$ 记一个板三重交 $y$ 的三张定义面。

**引理 1。** 若从 $y$ 到 $Z_C$ 有连续路径不碰 $I(y)$ 以外的任何所用板，则 $y$ 在一只标记腔室的闭包上。路径允许任意接触、沿行或反复穿过三张定义板。

**证明。** 反设紧邻 $y$ 的腔室全未标记。它们的闭包都是有界凸多胞体，装在 $C$ 中，避开 $Z_C$ 和所用板的一切相对边界。记这八个闭扇区所给的多胞体之并为 $K$。它含 $y$ 的一个邻域。

若某一面的支撑平面通过 $y$，由凸性该闭面含 $y$。整面相对内部的对岸相同，理由如 880 第 3 节。对岸腔室的闭包也含 $y$，故该面的相对内部在 $K$ 内部。其余面在非定义板上。有限个满维多胞体之并的边界在外露面片的闭包内。具体地，在任意边界点附近取一内一外两点，用避开棱和顶点的短段相连，其离开处落在面相对内部。因此
$$
                       \partial K\subseteq\bigcup_{i\notin I(y)}P_i .
$$
任何到目标的路必离开 $K$，矛盾。$\square$

<a id="main"></a>

## 2　先取存在量词，再抽样

固定 $L,R$ 与 879 的叶室。每室用 $R$ 中活跃的全体板作底表。按标签独立以概率 $\theta\ge\theta_0>0$ 选 $A\subseteq R$。点表在抽 $A$ 前固定。对所有底表三重交，定义
$$
 d_A(y)=\min_{\gamma:y\to Z_C}
          \#\{i\in A\setminus I(y): i\text{ 在本室活跃且 }
                                      P_i\cap\gamma([0,1))\ne\varnothing\}.
$$
只数到达目标前碰到的不同标签。引理 1 同样只需检验到达之前，因为 $K$ 与目标不交。路径为任意连续路径，允许由 $A$ 及全部后续选择决定。$y$ 不必是 $A$ 的三重交。

**定理 2。** 令 $v$ 为底表三重交总数，$Y_h=\#\{y:d_A(y)\le h\}$，$h\ge0$ 为整数。对 541 的同一个 $\eta$，
$$
       \boxed{\displaystyle
       \mathbb E[Y_h\mid L,R]
          \le C_{\theta_0} v^{1-\eta}\big((1+h)^3 B_k\big)^\eta .} \tag{1}
$$

**证明。** 固定一个 $y$，事件 $d_A(y)\le h$ 不读三张定义面的颜色。再将 $A$ 中各标签独立以概率 $\rho=1/(2+h)$ 留下，得 $A'$。给定 $A$ 在三张定义面以外的结果，当事件成立时，选一条实现路径。只要求这条路上的至多 $h$ 张其他在场板都不留，并要求三张定义面都入 $A'$。条件成功概率至少
$$
             (\theta\rho)^3(1-\rho)^h\ge e^{-1}(\theta\rho)^3 .
$$
可按标签子集的有限次序选路径所需的名单。无须为所有路径同时安排成功。由引理 1，成功时 $y$ 在 $A'$ 的标记腔室闭包上。

各点求和。对 $A'$ 用 880 的零层界，板三重交数 $v'$ 的期望为 $(\theta\rho)^3v$。由凹性，
$$
       e^{-1}(\theta\rho)^3\mathbb E Y_h
            \le C\mathbb E[(v')^{1-\eta}]B_k^\eta
            \le C((\theta\rho)^3v)^{1-\eta} B_k^\eta .
$$
整理得 (1)。从头到尾没有按目标的条数、路径数、弯折数或同一板的重复出现计费。$\square$

<a id="distance"></a>

## 3　对腔室图的加强

在 880 中固定所用板作底表，取 $\theta=1$。额外标记每只任选一个内部点加入点表。若 $y$ 在距离至多 $h$ 的腔室闭包上，从 $y$ 进入这只腔室，沿图路跨至多 $h$ 张板，再走到标记处。命中板边界时，该边界在室外或原边上。对每只有板的叶室，再给其唯一的无界腔室标一个内点即可，合计 $O(B_k)$。故 (1) 给出
$$
                   V_h\le C v^{1-\eta}((1+h)^3 B_k)^\eta .        \tag{2}
$$
现在 $h$ 可以增长。例如 $h\le 2^{k/6}$ 时，仍有
$V_h=O(v^{1-\eta}((1+k)^2 2^{-k/2}u^2)^\eta)$。

这里三张板必须都在底表中。结论不把两张活跃板和一张被动板的三重交混入 $v$。

<a id="english"></a>

## English proof

Use the leaves of 879 and the marks of 880, allowing a fixed list of $O(B_k)$ extra points in total. Mark all chambers whose closures contain such a point, with at most eight local incidences. The targets $Z_C$ are the complement of the open leaf, all original edges of $L$, and the listed points for this leaf. They stay fixed under deletion of plates.

**Star lemma.** Let $y$ be a triple point of the plates in use. If a path from $y$ to the targets meets only its three defining plates before reaching the target, some marked chamber has $y$ on its closure.

Indeed, otherwise the incident chambers have bounded convex polytope closures avoiding all targets and all plate boundaries. Their union $K$ contains a neighborhood of $y$. Any facet on a plane through $y$ contains $y$ by convexity. It faces one opposite chamber along its relative interior as in 880 §3, so this opposite chamber also has $y$ on its closure. The relative interior of that facet is internal to $K$. Every boundary point of the union is a limit of exposed facet points, by joining nearby interior and exterior points with a segment missing edges and vertices. Hence the boundary of $K$ is covered by the other closed plates. The path must leave $K$ before reaching its target.

**Depth theorem.** Use all active real plates as the base family with $v$ triple points over the leaves. Select $A\subseteq R$ independently by label at rate $\theta\ge\theta_0>0$. Fix the point list before selection. Count a base triple point $y$ in $Y_h$ when some continuous path from it to $Z_C$ meets at most $h$ distinct selected active plates other than its three definers before the final point. The defining labels need not be selected. With $\eta$ from 541,
$$
            \mathbb E[Y_h\mid L,R]\le C_{\theta_0}v^{1-\eta}
                                                ((1+h)^3B_k)^\eta .
$$

For each $y$ this event ignores the three defining colours. Thin $A$ independently at rate $\rho=1/(2+h)$, obtaining $A'$. Conditional on the original colours outside the defining triple, choose a witnessing list of at most $h$ labels when possible. The chance of retaining all three defining labels and none of the list is at least $(\theta\rho)^3(1-\rho)^h\ge e^{-1}(\theta\rho)^3$. The star lemma then charges the vertex to the marked chambers of $A'$. Sum over vertices and apply the zero layer of 880. The number $v'$ of triples of $A'$ has expectation $(\theta\rho)^3 v$, whence
$$
      e^{-1}(\theta\rho)^3\mathbb E Y_h
             \le C\mathbb E[(v')^{1-\eta}] B_k^\eta
             \le C((\theta\rho)^3v)^{1-\eta} B_k^\eta.
$$
This proves the theorem even for arbitrarily many turns and repeated meetings with the same label.

For any fixed base subfamily use $\theta=1$. Add one point in each additionally marked chamber and one in the unique unbounded chamber per nonempty plate arrangement, within the stated budget. The graph path in 880 can be followed from the vertex through chamber interiors, crossing at most $h$ plates and ending at a target. A plate boundary lies outside the leaf or on an original edge. Contact at the final point is free. Thus $V_h\le C v^{1-\eta}((1+h)^3B_k)^\eta$ even for growing $h$. For $h\le2^{k/6}$ the factor inside the power is $O((1+k)^2 2^{-k/2}u^2)$. A triple involving a passive label is not a base triple.
