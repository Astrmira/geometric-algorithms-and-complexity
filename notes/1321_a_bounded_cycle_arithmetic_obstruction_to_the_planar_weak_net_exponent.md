# 1321　平面弱网的算术障碍可由固定长度的射影回路检测

2026-12-24 UTC · 手册第 2 问 · [齐次插值](1320_bounded_lifts_and_short_cycle_products_for_early_interpolation.md#read) · [分离档](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [代数值的区间数](952_no_low_degree_algebraic_approximants_even_in_unrelated_fields.md#size) · [English proof](#english)

<a id="main"></a>

## 1　两种局部见证，大小有绝对尺度以外的固定上界

假设平面一般凸集的弱网没有任何固定幂改进 $O(R^{3/2-\xi})$。用 951 的同一张早期表 $\mathcal E$ 及 $Q=8/w,\ B=m^{1-o(1)},\ \tau=\max_E H_i$。给定 $0<\gamma<1$，写
$$
              H=Q^{m^{1-\gamma}},\qquad \eta=Q^{10B}\tau .
$$
称一个实数坏，若它与每个次数至多 $m^c$、系数绝对值至多 $H$ 的非零整系数多项式的实根都相距大于 $\eta$。每次数值比较允许使用不同的多项式。

**定理。** 存在 $c>0$ 和整数 $L$，只依赖 $\gamma$，使早期表有 $m^{4-o(1)}$ 个**关联互不重叠**的下列见证，且其中至少 $m^{3-o(1)}$ 个可取到连顶点也不重叠。

* 一条行选三个两两横距至少 $w$ 的基点。另有一个位置，使 1320 式 (1) 的行参数 $t$ 有一个坏分量。
* 二部图上一条长度至多 $L$ 的简单偶圈。圈上每行各选三个上述基点，允许基点就是圈上位置。按 1320 第 2 节计算的交替乘积为坏数，两个取向任取一个。

每份见证计入全部用到的基点关联。所有量在对横坐标同时作可逆分式线性变换时保持不变，基点可选性的横距条件在原图中检查。精确平面点线实现时它们也是平面射影不变量。第二类允许在每行各用不同的局部坐标，圈乘积负责比较相邻行共用的标号。

与 952 的区别是第一类在一条线上不需要知道无穷远点，第二类也不引用任何全局无穷远点。即使全部行交比都很好，仍须处理这些回路。这不是对全部输入的弱网指数改进。

<a id="forest"></a>

## 2　常数半径，少量任意实系数

任选固定 $\xi>0$，假设删去至多 $m^{4-\xi}$ 条早期关联后已无上述见证。按 1320 第 3 节修剪。其计数中只须把 $m^{4-\xi}$ 加给已删部分的关联上界，因它为 $o(sm/h)$，删除顶点界照旧。所得 $G$ 的最小度至少 $m/(2h)$。为精确使用 950，可把删掉的点仍列作孤立标号。度不足的标号少于 $m^3/h^{1699}$，用 $h'=h^2,A=700$ 即满足假设，行内短区间比例仍为 $o(1)$。于是 951 第 4–5 节对这张表上的读取方案照常给出 $B$ 个真实行列式档。该步骤未删除晚期行中的原角色。

任给固定 $\alpha>0$ 很小。由 1320 第 3 节的邻域增长，存在 $r=O(1+\log(1/\alpha))$，使任一点或行的图距离 $r$ 以内至少有 $m^{3-\alpha/2}$ 个顶点。确实前两轮至少到 $m$，以后规模的指数亏量每轮减半，损失固定次幂的 $h=m^{o(1)}$。取极大一批距离大于 $2r$ 的中心，其数至多 $m^\alpha$。多源广度优先搜索给出根树分划，每棵深度至多 $2r$。根为行时设相应 $h_i'=1$，根为点时设 $g_v=1$。如 1320 沿各树设 $\mu=1$。

每个有跨边的**有序**树对 $(A,B')$ 中，选一条点在 $A$、行在 $B'$ 的参考边，把它的真实 $\mu$ 值收入公共表。至多 $m^{2\alpha}$ 个数，绝对值及倒数至多 $Q^{O(r)}$。对同一有序树对的另一条边，其 $\mu$ 除以参考值正是一个交替乘积。用两棵树中各自的唯一路径闭合，路径可以有一条为空，得到长度至多 $8r+2$ 的简单偶圈。树内非树边只需一条树路。取
$$
                               L=8r+2 .                            \tag{1}
$$
因此每个实际 $\mu$ 或为一，或为一个圈乘积，或为一个公共表项乘一个圈乘积，乘积可为一。每次只用一个任意实参数。此处不把整棵树的参数展开到后面的有理式里。

<a id="count"></a>

## 3　先选深度，再选树半径及次数指数

取 $\delta=\gamma/100$，固定 950 的分批读取树。每组三个输出的有序叶表和树形至多有 $m^{6\delta+o(1)}$ 种，总节点数至多常数 $D_\delta'$。若所有见证都已消失，每个 $t$ 分量和每个所需圈乘积都可用上述整系数多项式的实根在误差 $\eta$ 内代替。由 951 的档间隔及有界坐标，$\eta\le 6Q^{-10B}$。对 $\mu$ 的误差至多 $Q^{O(r)}\eta$。

用 1320 式 (3) 在真实种子的三个齐次分量上执行同样的读取，结束再除以第二分量。即使某些输出只用种子不经插值也适用。由该篇式 (4)，所得三点行列式的绝对误差至多
$$
                           Q^{O_{\delta,r}(1)}(\tau+\eta).
$$
真实绝对值至少 $Q^{20B}\tau$，故相对误差趋零，若 $\tau=0$ 则无误差。每档取一例，估计所得绝对值两两依次相隔至少 $Q^3$。

给一组读取记录再写下所用的全部公共表下标。每个内部节点只涉三个 $\mu$，故记录数至多
$$
                         m^{6\delta+6\alpha D_\delta'+o(1)} .
$$
记录内固定任意实数只有叶子的真实 $q_v$ 分量和所选公共表项。每次解二阶方阵、读取、终点相除、算三点行列式都是固定复杂度运算。逐步通分，分子分母均为这些固定实数的有界次数多项式，系数由有界多个代数近似值经有界复杂度整系数多项式得到。**这里的复杂度只依赖 $\delta$，不依赖 $r$**，因为整个圈乘积只读一个代数数。叶子的三个实分量也不展开。

按 952 引理 4，将所有可能单项式值列为一个固定实列。对分子和分母分别使用该引理再两两相除，每份记录的非零绝对值至多落在 $C_\delta$ 个区间内，每个区间的 $\log_Q$ 长度至多
$$
                       C_\delta m^{c C_\delta}(1+m^{1-\gamma}).
$$
这里也可把不同的有限树形另记，代价为固定倍数。先取 $\alpha$ 使 $6\alpha D_\delta'<\gamma/4$，按此定 $r,L$，再取 $c C_\delta<\gamma/4$。记录及各自能给出的相隔值数相乘得
$$
           m^{\,6\delta+6\alpha D_\delta'+c C_\delta+1-\gamma+o(1)}
                                 =o(B),
$$
矛盾。所有选择都与 $\xi$ 无关。

最后取极大关联不交见证族。每份至多用了 $4L+4$ 个关联，若总量有固定幂亏损，删这些关联即与上证冲突。因此有 $m^{4-o(1)}$ 份。每顶点度最多 $m^{1+o(1)}$，每份顶点数有固定界，贪心去重即得第二个规模。$\square$

<a id="english"></a>

## English proof

Assume no fixed power improvement over $R^{3/2}$ for general planar weak nets. In the early table of 951 set $H=Q^{m^{1-\gamma}}$ and $\eta=Q^{10B}\tau$ for fixed $0<\gamma<1$. There are $c>0$ and an integer $L$ depending only on $\gamma$ with the following property. There are $m^{4-o(1)}$ edge-disjoint witnesses, including $m^{3-o(1)}$ vertex-disjoint ones. Each is either a row parameter entry in 1320 or an alternating product on a simple incidence cycle of length at most $L$, using three mutually $w$-separated row anchors on each row. The displayed value has distance greater than $\eta$ from every real root of every nonzero integer polynomial of degree at most $m^c$ and coefficients bounded in absolute value by $H$. Count all anchor incidences as used. These data are invariant under a common fractional linear change of the abscissas and under plane projectivities for exact line configurations.

Suppose deletion of at most $m^{4-\xi}$ edges for some fixed $\xi>0$ leaves no witness. Prune as in Section 3 of 1320. The extra edge cost is $o(sm/h)$ in that proof. The deleted point labels may be kept as isolated sites. Their number is below $m^3/h^{1699}$, so 950 with $h'=h^2$, $A=700$ and Sections 4–5 of 951 still give the separated determinant intervals for the recovered sites.

Fix a small $\alpha>0$. Neighborhood growth in 1320 gives radius $r=O(1+\log(1/\alpha))$ balls with at least $m^{3-\alpha/2}$ vertices, since the exponent deficit halves each step after the first two. A maximal set of centers at distances greater than $2r$ has size at most $m^\alpha$. A breadth-first forest from the centers has depth at most $2r$. Use unit root factors and normalize tree edges to one as in 1320. For each ordered pair of different trees with edges from points in the first to rows in the second, keep the true normalized value $\mu$ of one reference edge. These at most $m^{2\alpha}$ arbitrary reals and their reciprocals are bounded by $Q^{O(r)}$. Each other normalized edge value divided by its reference is the alternating product on the simple cycle obtained using the two tree paths and the reference. One path may be empty. An internal non-tree edge uses only one tree path. All cycles have length at most $L=8r+2$. Thus each normalized value uses at most one arbitrary dictionary entry and one cycle product.

Use the batches of 950 with $\delta=\gamma/100$. For a triple there are at most $m^{6\delta+o(1)}$ ordered leaf lists and tree shapes, and at most $D_\delta'$ nodes in total. Replace each row entry and cycle product by a root within $\eta\le6Q^{-10B}$. Normalized edge errors are at most $Q^{O(r)}\eta$. Read homogeneous triples by (3) of 1320, keeping the actual three seed components, then divide by the second component. The determinant error is at most $Q^{O_{\delta,r}(1)}(\tau+\eta)$. Relative to $Q^{20B}\tau$ this tends to zero, with exact agreement for zero error. Taking one example per interval yields $B$ absolute values successively separated by factors at least $Q^3$.

Record also all dictionary indices, at most three per internal node. There are at most $m^{6\delta+6\alpha D_\delta'+o(1)}$ records. Within each, clearing denominators gives a quotient of polynomials in fixed real seed components and dictionary entries. Their coefficients are bounded-complexity polynomials in boundedly many of the approximating algebraic numbers. The complexity depends only on $\delta$, since the entire cycle product is replaced by one root and seed components are kept unexpanded. Apply Lemma 4 of 952 to the vector of monomials, separately for numerator and denominator. After taking quotients there are at most $C_\delta$ intervals per record, each of base-$Q$ logarithmic length at most $C_\delta m^{c C_\delta}(1+m^{1-\gamma})$. Choose $\alpha$ so that $6\alpha D_\delta'<\gamma/4$, fix $r,L$, then choose $c C_\delta<\gamma/4$. The resulting capacity is $o(B)$, a contradiction independent of $\xi$. A maximal edge-disjoint family uses at most $4L+4$ edges per witness, so has size $m^{4-o(1)}$. Maximum degree $m^{1+o(1)}$ gives the vertex-disjoint subfamily. $\square$
