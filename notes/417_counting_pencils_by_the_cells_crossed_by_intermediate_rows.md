# 417　按中间行穿过的块计数，控制过同一标号的行束

2026-12-17 · [English proof](#english) · [折线分区](380_crossings_and_partitions_for_separated_affine_rows.md#cells) · [不平衡关联界](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) · [先前的单块门槛](401_sampling_blocks_for_two_evaluation_points_on_earlier_rows.md#bound)

<a id="main"></a>

## 1　同一侧、同一块

给 $J$ 行，每行 $m$ 个标号，每行内横坐标互异，割线斜率都落在该行的闭区间内。有公共标号的两条不同行要求斜率区间不交。因而两行至多共有一个标号。

如 380，把标号作充分小的一般位置扰动，使全部横坐标互异，行内次序不变，共用标号处各行的斜率区间仍两两不交且次序不变。把行连成折线，两端沿首末段延长成连续函数图 $\gamma_i$。给定两两不交的标号块 $D$，不必用尽标号。每块的扰动点都在某个连通集 $C_D$ 内。定义
$$
   X_j=\bigcup_{D:\,\gamma_j\cap C_D\ne\varnothing}D,\qquad
   V=\sum_j |X_j|,\qquad L=\lceil\log_2(2J)\rceil .
$$
这里计入行穿过的**整个块**，即使行在块内没有标号。定义 $d_\pm(u,D)$ 为经过 $u$ 且在 $D$ 内有一项严格位于 $u$ 右侧或左侧的不同行数，分别取正负号。

**定理 1。** 对任意整数 $h\ge1$，数三元组 $(u,i,v)$，其中 $u,v$ 是第 $i$ 行的不同项，$v$ 有块 $D(v)$，取 $\sigma=\operatorname{sgn}(x_v-x_u)$。满足 $d_\sigma(u,D(v))\ge2h$ 的三元组数至多
$$
       O\left(Jm+\frac{LV}{h}
                +\frac{L^{1/3}V^{2/3}J^{1/3}m^{2/3}}{h^{1/3}}\right).
                                                                  \tag{1}
$$
只用扰动后的图来计数。行内左右、行的身份和三元组的计数在原表中完全相同。

<a id="proof"></a>

## 2　中间行无需在块内有项

固定 $u$，将过 $u$ 的行按斜率区间排序。若 $i,k$ 都在上述同侧有项落入同一块 $D$，则夹在它们之间的每条行 $j$ 都穿过 $C_D$。事实上，共用标号的行在 $u$ 两侧分别有固定的竖直顺序，因为任意两条的函数差严格单调。在 $i,k$ 的这两项处，连续函数 $(x,y)\mapsto y-\gamma_j(x)$ 符号相反。用 $C_D$ 的连通性即得结论。$i,k$ 的这两项不必具有相同横坐标。

对每份被计三元组，按该侧在此块有项的行中，$i$ 的前方或后方至少有 $h$ 行。于是从 $i$ 向那一方，取**全体过 $u$ 的行**中接下来的 $h$ 行 $j$。每条要么在两端之间，要么就是有项的远端，均满足 $v\in X_j$。给各 $j$ 记一次。

反过来固定 $j$。对 $j$ 上每个 $u$，只收集其斜率秩前后各 $h$ 位内的其他行，共至多 $2hm$ 行，记为 $\mathcal R_j$。同一 $i\in\mathcal R_j$ 与 $j$ 相交的标号 $u$ 唯一。因此每份记在 $j$ 上的三元组都对应 $\mathcal R_j$ 与 $X_j$ 的一份不同关联。由 397 定理 1，其数至多
$$
     O\left(hm+L|X_j|+L^{1/3}(|X_j|hm)^{2/3}\right).
$$
用 $\sum_j |X_j|^{2/3}\le J^{1/3} V^{2/3}$，再除以 $h$，得到 (1)。$\square$

<a id="use"></a>

## 3　接近关联上界时的结论

取 [400 第 2 节](400_recovery_inside_cells_near_the_incidence_exponent.md#partition) 的表和块，$N,J=m^{3+o(1)}$，$J\ge N$，$s=\lfloor m/\log^4(2m)\rfloor$。用 380 证明中竖直分解的开单元，若按横序分小块，也用不经过标号的竖线切开该单元。每片仍连通，每片被至多 $O((J/s)L)$ 条曲线穿过。故
$$
                 V\le O(N(J/s)L)=Jm^{2+o(1)}.                      \tag{2}
$$
这里使用的是 380 证明中对穿过开单元的全部曲线的控制，仅数有项的行不能直接推出 (2)。

取趋于无穷的 $q=m^{o(1)}$ 支配 $L$ 和 $V/(Jm^2)$，令 $h=\lceil q^8\rceil$。由 (1)，除 $o(Jm^2)$ 份三元组外，所在侧的块只被经过 $u$ 的 $m^{o(1)}$ 条行使用。横向分侧很重要，以下抽样时可对两侧分别加总。

<a id="english"></a>

## English proof

Let $J$ rows have $m$ labels each. Within each row the abscissae are distinct and all secant slopes lie in a closed interval assigned to that row. Intervals of two distinct rows sharing a label are disjoint. Draw the rows as in 380, perturbing the labels to distinct abscissae, preserving within-row orders and the separation and order of slope intervals at every shared label. Extend each polygonal path to a graph $\gamma_i$ on the real axis along its end segments.

Let $D$ be disjoint blocks of labels, possibly omitting some labels. For each block take a connected set $C_D$ containing its perturbed points. Put $X_j=\bigcup\{D:\gamma_j\cap C_D\ne\varnothing\}$, $V=\sum_j |X_j|$ and $L=\lceil\log_2(2J)\rceil$. For $\sigma\in\{+,-\}$ let $d_\sigma(u,D)$ count distinct rows through $u$ having a label in $D$ strictly to the right or left of $u$, respectively.

**Theorem.** For $h\ge1$ integral, consider triples $(u,i,v)$ of distinct entries $u,v$ on row $i$ with $v$ in some block $D(v)$. The number satisfying $d_{\operatorname{sgn}(x_v-x_u)}(u,D(v))\ge2h$ is
$$
       O\left(Jm+\frac{LV}{h}
                +\frac{L^{1/3}V^{2/3}J^{1/3}m^{2/3}}{h^{1/3}}\right).
$$

Order the rows through $u$ by slope interval. If two of them have labels in the same block on the same side of $u$, every intervening row $j$ crosses $C_D$. Indeed, differences of the respective graphs are strictly monotone and vanish at $u$. At the two specified points the continuous function $y-\gamma_j(x)$ has opposite signs. The points may have different abscissae.

In each counted triple at least $h$ other qualifying rows precede $i$ or at least $h$ follow it. Charge the next $h$ rows $j$ in that direction in the **full** order at $u$. They lie between the two extreme witnesses or equal the far witness, so $v\in X_j$. For fixed $j$ collect its neighbors within $h$ ranks on either side at each of its $m$ labels. This gives at most $2hm$ rows. Each such $i$ shares at most one label $u$ with $j$, so charges to $j$ inject into incidences between those rows and $X_j$. By 397 their number is $O(hm+L|X_j|+L^{1/3}(|X_j|hm)^{2/3})$. Sum over $j$, use $\sum |X_j|^{2/3}\le J^{1/3}V^{2/3}$ and divide by $h$.

For the partition of 400 §2, use the open cells in the proof of 380, splitting them into connected pieces by vertical lines avoiding labels when subdividing in horizontal order. Each piece meets $O((J/s)L)$ graphs, including graphs without labels in that piece. For $s=\lfloor m/\log^4(2m)\rfloor$, $N,J=m^{3+o(1)}$, $J\ge N$, this gives $V=O(N(J/s)L)\le Jm^{2+o(1)}$. Take $q=m^{o(1)}$ tending to infinity and dominating $L,V/(Jm^2)$, and $h=\lceil q^8\rceil$. Only $o(Jm^2)$ triples have side multiplicity at least $2h$. The side of each triple is unchanged by the drawing perturbation.
