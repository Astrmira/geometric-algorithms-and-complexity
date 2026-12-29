# 1877　复点线图在全部尺度上的共同切分，及从一张平衡子图的生成

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [实表生成](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#main) · [代数不集中](1876_algebraic_nonconcentration_up_to_square_root_degree_for_two_inequivalent_drawings.md#main) · [高度](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main) · [有限核验](../experiments/handbook_20261223/complex_curves_jets_and_nested_cuts.py) · [English proof](#english)

<a id="main"></a>

## 1　从小图向外生成

设一张标号图有单射复射影点线画法。必要时先对偶，使点数 $N$ 不小于线数 $J$。写
$$
     I=(NJ)^{2/3},\qquad a=I/N,\qquad M=I/J,\qquad
             N=a M^2,\quad J=a^2 M,\quad a\le M .
$$
设 $a\to\infty,\ a\ge(\log(4M))^{1000}$，旗数至少 $\Delta I$，其中 $0<\Delta\le1,\ \Delta=a^{-o(1)}$。一轮生成是加入上一轮已有至少两个已知邻居的所有顶点。

**定理。** 有一张子图 $H$，两侧各至多 $C a^3$ 个标号，至少 $(\Delta/C)^C a^4$ 面旗。从其线侧任意至少 $a^{2.8}$ 个标号出发，经至多
$$
                  C(1+\log\log(4a)+\log M/\log a)                  \tag{1}
$$
轮即可在原图两侧分别得到至少 $(\Delta/C)^C N,(\Delta/C)^C J$ 个标号，已知顶点间有至少 $(\Delta/C)^C I$ 面旗。$C$ 绝对。可以先用一份画法证存在，再只依赖图固定选择。生成不需要在别的画法中重做切分。

<a id="signs"></a>

## 2　平面上同时出现的符号串数

取一般仿射图，在 $\mathbb R^4$ 中看复点。对 $r\ge1$，可以选若干实多项式，总次数至多 $C\sqrt r$，使避开零点的每种严格符号串至多有 $N/r^2$ 个点。事实上作 $\lceil 2\log_2 r\rceil$ 次同时二分。在已有至多 $2^h$ 组时选次数 $O(2^{h/4})$，使多项式空间维数大于 $2^h$。对单位系数球面，逐组求 $\sum_p\tanh(TP(p))$，得到连续奇映射。由 [Borsuk–Ulam 定理，见 Guth 讲义第 3 页](https://math.mit.edu/~lguth/PolyMethod/lect18.pdf#page=3) 有零点。令 $T\to\infty$ 取收敛子列，极限多项式仍非零，每组严格正、严格负的点都不超过原组的一半。总次数由几何级数得到。$r=1$ 时可用空串。

对任意一批总次数 $D$ 的多项式，在任一条复直线即实二平面上，有指定点的严格符号串数至多 $(D+2)^2$。若某多项式在平面上恒为零，结论立即成立。否则在该平面坐标 $(x,y)$ 中取各限制的乘积 $P$。选半径 $R$ 使每种出现的严格符号串至少有一个代表在开圆盘内。对
$$
          (R^2-x^2-y^2)P(x,y)+\epsilon(x^{D+3}+y^{D+3})
$$
取充分小的非零 $\epsilon$。在每串对应区域与开圆盘之交的闭包上，模的最大值必在内部，因为未扰动项在边界为零、在代表处非零。不同串给不同临界点。两偏导最高次项分别是非零常数倍 $x^{D+2}, y^{D+2}$，没有非常数公因子，故由平面 Bézout 得界。该论证允许把多个尺度的多项式一次合起来计数。

<a id="wall"></a>

## 3　所有零点只处理一次

取 $u_j=a^{1+j/4}<M$，$j=0,1,\ldots$，另以 $M$ 为根。对每个非根尺度令 $r_j=M/u_j$，在原点集独立用第 2 节。取所有多项式的乘积，其次数至多
$$
                      C\sum_j\sqrt{M/u_j}\le C'\sqrt{M/a}.        \tag{2}
$$
若零点上的旗至少有 $\Delta I/2$ 面，就以给定画法和它的共轭用 [1876 第 1 节](1876_algebraic_nonconcentration_up_to_square_root_degree_for_two_inequivalent_drawings.md#main)。由 $\Delta=a^{-o(1)}$，(2) 在该篇次数范围内。得到一张有实画法的子图，有至少 $(\Delta/C)^C I$ 面旗。添回孤立标号到 $N,J$，在实图上取双向割线表示，直接用 [1657 定理 1](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#main)，$g=1$，该篇点侧为这里的线侧。孤立标号不参与非空底层和生成。所需结论成立。

否则去掉全部零点，保留至少 $\Delta I/2$ 面旗。按第 $j$ 层及其上所有更粗层的严格符号串合起来分组，每组至多 $a u_j^2$ 个点。层间嵌套。每点始终只在一组，线按所在组复制。同一条线在第 $j$ 层的副本数至多 $C M/u_j$，因为所有相关多项式的总次数是 $O(\sqrt{M/u_j})$。故该层总线副本数至多 $C I/u_j$。

## 4　同时删去低度标号并选定一条嵌套链

各层共用同一批旗。点的全局度数低于 $c\Delta a$、根的线度数低于 $c\Delta M$、或第 $j$ 层某个线副本度数低于
$$
                            c\Delta u_j/(2+j)^2                     \tag{3}
$$
时，在所有层同时删去相关的当前旗。反复至稳定。损失至多 $c\Delta I(2+C\sum_{j\ge0}(2+j)^{-2})$，取 $c$ 足够小。固定任一余旗，沿它取各层所在的组，每组包含所有仍存的组内旗。点的全部余旗均在本组，所以该组内点度仍至少 $c\Delta a$。

在一组中记 $u=u_j$，点数 $n\le a u^2$，线数 $b$，最小线度 $l$ 取 (3) 的右侧。由 [Tóth 定理 1](https://arxiv.org/pdf/math/0305283#page=1)，$lb\le C((nb)^{2/3}+n+b)$，故
$$
             b\le C'(n^2/l^3+n/l)
                       \le C''\Delta^{-3}(2+j)^6 a^2 u .            \tag{4}
$$
根直接取原规模上界。底层 $u=a$，最小度均至少 $c'\Delta a$，所以两侧规模均至少 $c''\Delta^3 a^3$，旗数至少 $c'''\Delta^4 a^4$。确实用较大一侧的最低出边数与关联界比较，吸收两个线性项后解出较小一侧下界。若底层线数大于 $a^3$，只在输出 $H$ 时取度数最大的 $\lfloor a^3\rfloor$ 条线，由 (4) 仍有 $(\Delta/C)^C a^4$ 面旗。后续生成仍可用原底层。$a=M$ 时只有根，同一论证直接适用。

## 5　返回根

在尺度 $u$ 以 $a u^2,a^2u$ 归一点数与线数。因 $j=O(\log(4M))$、$a\ge(\log(4M))^{1000}$ 与 (4)，归一规模均至多 $a^{0.01}$，最小度分别至少 $a^{-0.01}a,a^{-0.01}u$。若某侧已知归一数 $x\ge a^{-0.45}$，对侧至少有两个已知邻居的顶点归一数为 $y$，则按 $a^2u^2$ 归一，连边数满足
$$
          a^{-0.01}x-a^{-0.99}
                  \le C((xy)^{2/3}+2a^{-0.99}) .
$$
于是 $y\ge c_1 a^{-0.015}\sqrt x$。已知线数归一为至少 $a^{-0.2}$ 时，进父组仍至少 $a^{-0.45}$。两轮后损失指数至多 $0.45/4+0.015(1+1/2)+o(1)<0.2$。每一组内线的原标号互异，子组已知的线在父组仍是同一批。逐层两轮便回到根。在根用实际度数得到 $y\ge c_2\Delta^{3/2}\sqrt x$。迭代 $O(1+\log\log(4a))$ 轮两侧均达到 $c_3\Delta^3$，再多一轮从已知点计旗，至多 $J$ 面旗终止于少于两个已知邻居的线。所需三项规模与 (1) 均成立。$\square$

---

<a id="english"></a>

# Simultaneous cuts at all scales in complex incidence graphs and generation from one balanced subgraph

## 1. Generating outwards

Let a labeled graph admit an injective complex projective point-line drawing. Dualize if necessary so the number of points $N$ is at least the number of lines $J$. Write
$$
     I=(NJ)^{2/3},\qquad a=I/N,\qquad M=I/J,\qquad
             N=a M^2,\quad J=a^2 M,\quad a\le M.
$$
Suppose $a\to\infty,\ a\ge(\log(4M))^{1000}$ and there are at least $\Delta I$ flags, where $0<\Delta\le1,\ \Delta=a^{-o(1)}$. In one round add all vertices with at least two previously known neighbors.

**Theorem.** There exists a subgraph $H$ with at most $C a^3$ labels on each side and at least $(\Delta/C)^C a^4$ flags. Starting from any $a^{2.8}$ or more labels on its line side, at most
$$
                    C(1+\log\log(4a)+\log M/\log a)                 \tag{1}
$$
rounds in the original graph give at least $(\Delta/C)^C N,(\Delta/C)^C J$ labels on the two sides and at least $(\Delta/C)^C I$ flags between known vertices. The constant is absolute. One drawing certifies existence and the subgraph can then be fixed by the graph alone. Generation requires no further cuts in other drawings.

## 2. Counting simultaneous sign patterns on a plane

Use a generic affine chart and view complex points in $\mathbb R^4$. For $r\ge1$ take real polynomials of total combined degree at most $C\sqrt r$ such that each strict sign pattern off the zeros contains at most $N/r^2$ points. Indeed perform $\lceil2\log_2 r\rceil$ simultaneous bisections. Given at most $2^h$ groups, take degree $O(2^{h/4})$ so the space has dimension greater than $2^h$. On its unit coefficient sphere the group sums $\sum_p\tanh(TP(p))$ give a continuous odd map. By [Borsuk–Ulam, see Guth's notes, page 3](https://math.mit.edu/~lguth/PolyMethod/lect18.pdf#page=3) it has a zero. Take a convergent subsequence as $T\to\infty$. The limiting polynomial is nonzero with at most half of each group strictly positive and at most half strictly negative. Sum the geometric series of degrees. An empty string suffices at $r=1$.

For any collection of combined degree $D$, at most $(D+2)^2$ strict patterns have prescribed points on a given complex line, a real two-plane. If a polynomial vanishes identically there this is immediate. Otherwise write $P$ for the product of the restrictions in coordinates $(x,y)$ on the plane. Choose $R$ large enough to put one representative per occurring pattern inside the open disk. Consider
$$
          (R^2-x^2-y^2)P(x,y)+\epsilon(x^{D+3}+y^{D+3})
$$
for sufficiently small nonzero $\epsilon$. On the closure of the intersection of each pattern region with the open disk the absolute maximum occurs in the interior, since the unperturbed term vanishes on the boundary and is nonzero at the representative. Distinct patterns give distinct critical points. The partial derivatives have coprime leading forms proportional to $x^{D+2},y^{D+2}$, so plane Bézout proves the bound. This counts the combined patterns across several scales at once.

## 3. Handling all zeros once

Take $u_j=a^{1+j/4}<M$, $j=0,1,\ldots$, and append the root $M$. At each nonroot scale independently apply Section 2 on the original point set with $r_j=M/u_j$. The product over all scales has degree at most
$$
                         C\sum_j\sqrt{M/u_j}\le C'\sqrt{M/a}.        \tag{2}
$$
If the zeros carry at least $\Delta I/2$ flags, apply [Note 1876, Section 1](1876_algebraic_nonconcentration_up_to_square_root_degree_for_two_inequivalent_drawings.md#english) to the drawing and its conjugate. Since $\Delta=a^{-o(1)}$, (2) is in range. A subgraph with at least $(\Delta/C)^C I$ flags admits a real drawing. Pad with isolates to $N,J$, take two real secant orders and use [Note 1657, Theorem 1](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#english) with $g=1$ and the point side there corresponding to our line side. Isolates do not participate in the nonempty bottom block or generation. This gives the assertion.

Otherwise discard all zeros, leaving at least $\Delta I/2$ flags. Group points by the combined strict sign patterns at level $j$ and all coarser levels. Each group has at most $a u_j^2$ points and the groups nest. Each point belongs to just one group per level. Make copies of a line in the groups where needed. A line has at most $C M/u_j$ copies at level $j$ since the relevant degrees sum to $O(\sqrt{M/u_j})$. The total number of line copies there is at most $C I/u_j$.

## 4. Simultaneous pruning and a nested chain

Use the same flags on all levels. Whenever the global point degree falls below $c\Delta a$, a root line degree below $c\Delta M$, or a level-$j$ line copy degree below
$$
                         c\Delta u_j/(2+j)^2,                       \tag{3}
$$
delete the corresponding current flags on all levels. Repeat to stability. The loss is at most $c\Delta I(2+C\sum_{j\ge0}(2+j)^{-2})$. Take $c$ small. Fix one surviving flag and take its groups along the chain with all surviving flags inside each. All surviving flags at each point of a group remain in that group, so its point degree is still at least $c\Delta a$.

In one such group put $u=u_j$, let $n\le a u^2$ count points and $b$ count lines, and write $l$ for (3). By [Tóth's Theorem 1](https://arxiv.org/pdf/math/0305283#page=1), $lb\le C((nb)^{2/3}+n+b)$, hence
$$
            b\le C'(n^2/l^3+n/l)
                       \le C''\Delta^{-3}(2+j)^6 a^2 u.             \tag{4}
$$
At the root use the original upper bounds. At the bottom $u=a$, both minimum degrees are at least $c'\Delta a$, forcing at least $c''\Delta^3 a^3$ labels on each side and $c'''\Delta^4 a^4$ flags. Indeed count edges from the larger side, absorb the two linear terms and solve for the smaller side. If there are more than $a^3$ lines at the bottom, retain the $\lfloor a^3\rfloor$ highest degrees just for the output $H$. By (4) this leaves $(\Delta/C)^C a^4$ flags. Generation can still use the original bottom group. When $a=M$ only the root is needed.

## 5. Back to the root

At scale $u$ normalize point and line counts by $a u^2,a^2u$. Since $j=O(\log(4M))$, $a\ge(\log(4M))^{1000}$ and (4) holds, normalized sizes are at most $a^{0.01}$ and the minimum degrees are at least $a^{-0.01}a,a^{-0.01}u$ respectively. From a known normalized count $x\ge a^{-0.45}$ on either side let $y$ count, in normalized units, the opposite vertices with two or more known neighbors. Counting edges in units of $a^2u^2$ gives
$$
           a^{-0.01}x-a^{-0.99}\le C((xy)^{2/3}+2a^{-0.99}).
$$
Hence $y\ge c_1 a^{-0.015}\sqrt x$. A known normalized line count at least $a^{-0.2}$ remains at least $a^{-0.45}$ upon moving to the parent. Two rounds later the loss exponent is at most $0.45/4+0.015(1+1/2)+o(1)<0.2$. Line labels within a group are distinct and remain known in its parent. Two rounds per level therefore reach the root. There the actual degrees give $y\ge c_2\Delta^{3/2}\sqrt x$. In $O(1+\log\log(4a))$ rounds both sides reach $c_3\Delta^3$. One more round counts flags from known points, at most $J$ of which end at lines with fewer than two known neighbors. All three size bounds and (1) follow. $\square$
